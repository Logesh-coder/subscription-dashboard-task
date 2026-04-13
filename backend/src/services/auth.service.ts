import bcrypt from 'bcrypt';
import { AppDataSource } from '../database/data-source';
import { RefreshToken } from '../entities/RefreshToken';
import { User } from '../entities/User';
import { TokenPayload } from '../types/auth';
import { HttpError } from '../utils/httpError';
import { createAccessToken, createRefreshToken, verifyRefreshToken } from '../utils/jwt';

const REFRESH_TOKEN_DAYS = 7;

export class AuthService {
    private userRepository = AppDataSource.getRepository(User);
    private refreshRepository = AppDataSource.getRepository(RefreshToken);

    async register(name: string, email: string, password: string) {
        const existing = await this.userRepository.findOne({ where: { email } });
        if (existing) {
            throw new HttpError(409, 'Email already registered');
        }

        const hashedPassword = await bcrypt.hash(password, 12);
        const user = this.userRepository.create({ name, email, password: hashedPassword, role: 'user' });
        await this.userRepository.save(user);

        const payload: TokenPayload = { userId: user.id, role: user.role };
        const accessToken = createAccessToken(payload);
        const refreshToken = createRefreshToken(payload);

        await this.saveRefreshToken(refreshToken, user.id);

        return { user: this.sanitizeUser(user), accessToken, refreshToken };
    }

    async login(email: string, password: string) {
        const user = await this.userRepository.findOne({ where: { email } });
        if (!user) {
            throw new HttpError(401, 'Invalid credentials');
        }

        const passwordMatches = await bcrypt.compare(password, user.password);
        if (!passwordMatches) {
            throw new HttpError(401, 'Invalid credentials');
        }

        if (user.role === 'admin') {
            throw new HttpError(403, 'Admin users must use the admin login portal');
        }

        const payload: TokenPayload = { userId: user.id, role: user.role };
        const accessToken = createAccessToken(payload);
        const refreshToken = createRefreshToken(payload);

        await this.saveRefreshToken(refreshToken, user.id);

        return { user: this.sanitizeUser(user), accessToken, refreshToken };
    }

    async loginAsAdmin(email: string, password: string) {
        const user = await this.userRepository.findOne({ where: { email } });
        if (!user) {
            throw new HttpError(401, 'Invalid credentials');
        }

        const passwordMatches = await bcrypt.compare(password, user.password);
        if (!passwordMatches) {
            throw new HttpError(401, 'Invalid credentials');
        }

        if (user.role !== 'admin') {
            throw new HttpError(403, 'Access denied. Admin credentials required');
        }

        const payload: TokenPayload = { userId: user.id, role: user.role };
        const accessToken = createAccessToken(payload);
        const refreshToken = createRefreshToken(payload);

        await this.saveRefreshToken(refreshToken, user.id);

        return { user: this.sanitizeUser(user), accessToken, refreshToken };
    }

    async refreshToken(token: string) {
        try {
            const payload = verifyRefreshToken(token);
            const stored = await this.refreshRepository.findOne({ where: { token } });
            if (!stored || stored.expiresAt.getTime() < Date.now()) {
                throw new HttpError(401, 'Refresh token invalid or expired');
            }

            const user = await this.userRepository.findOne({ where: { id: payload.userId } });
            if (!user) {
                throw new HttpError(404, 'User not found');
            }

            await this.refreshRepository.delete({ token });
            const newPayload: TokenPayload = { userId: user.id, role: user.role };
            const accessToken = createAccessToken(newPayload);
            const refreshToken = createRefreshToken(newPayload);
            await this.saveRefreshToken(refreshToken, user.id);

            return { accessToken, refreshToken };
        } catch (error) {
            if (error instanceof HttpError) {
                throw error;
            }
            throw new HttpError(401, 'Invalid refresh token');
        }
    }

    async logout(token: string) {
        await this.refreshRepository.delete({ token });
    }

    private sanitizeUser(user: User) {
        const { password, ...sanitized } = user;
        return sanitized;
    }

    private async saveRefreshToken(token: string, userId: string) {
        const refreshToken = this.refreshRepository.create({
            token,
            userId,
            expiresAt: new Date(Date.now() + REFRESH_TOKEN_DAYS * 24 * 60 * 60 * 1000),
        });

        await this.refreshRepository.save(refreshToken);
    }
}

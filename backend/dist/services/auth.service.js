"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AuthService = void 0;
const bcrypt_1 = __importDefault(require("bcrypt"));
const data_source_1 = require("../database/data-source");
const RefreshToken_1 = require("../entities/RefreshToken");
const User_1 = require("../entities/User");
const httpError_1 = require("../utils/httpError");
const jwt_1 = require("../utils/jwt");
const REFRESH_TOKEN_DAYS = 7;
class AuthService {
    constructor() {
        this.userRepository = data_source_1.AppDataSource.getRepository(User_1.User);
        this.refreshRepository = data_source_1.AppDataSource.getRepository(RefreshToken_1.RefreshToken);
    }
    async register(name, email, password) {
        const existing = await this.userRepository.findOne({ where: { email } });
        if (existing) {
            throw new httpError_1.HttpError(409, 'Email already registered');
        }
        const hashedPassword = await bcrypt_1.default.hash(password, 12);
        const user = this.userRepository.create({ name, email, password: hashedPassword, role: 'user' });
        await this.userRepository.save(user);
        const payload = { userId: user.id, role: user.role };
        const accessToken = (0, jwt_1.createAccessToken)(payload);
        const refreshToken = (0, jwt_1.createRefreshToken)(payload);
        await this.saveRefreshToken(refreshToken, user.id);
        return { user: this.sanitizeUser(user), accessToken, refreshToken };
    }
    async login(email, password) {
        const user = await this.userRepository.findOne({ where: { email } });
        if (!user) {
            throw new httpError_1.HttpError(401, 'Invalid credentials');
        }
        const passwordMatches = await bcrypt_1.default.compare(password, user.password);
        if (!passwordMatches) {
            throw new httpError_1.HttpError(401, 'Invalid credentials');
        }
        if (user.role === 'admin') {
            throw new httpError_1.HttpError(403, 'Admin users must use the admin login portal');
        }
        const payload = { userId: user.id, role: user.role };
        const accessToken = (0, jwt_1.createAccessToken)(payload);
        const refreshToken = (0, jwt_1.createRefreshToken)(payload);
        await this.saveRefreshToken(refreshToken, user.id);
        return { user: this.sanitizeUser(user), accessToken, refreshToken };
    }
    async loginAsAdmin(email, password) {
        const user = await this.userRepository.findOne({ where: { email } });
        if (!user) {
            throw new httpError_1.HttpError(401, 'Invalid credentials');
        }
        const passwordMatches = await bcrypt_1.default.compare(password, user.password);
        if (!passwordMatches) {
            throw new httpError_1.HttpError(401, 'Invalid credentials');
        }
        if (user.role !== 'admin') {
            throw new httpError_1.HttpError(403, 'Access denied. Admin credentials required');
        }
        const payload = { userId: user.id, role: user.role };
        const accessToken = (0, jwt_1.createAccessToken)(payload);
        const refreshToken = (0, jwt_1.createRefreshToken)(payload);
        await this.saveRefreshToken(refreshToken, user.id);
        return { user: this.sanitizeUser(user), accessToken, refreshToken };
    }
    async refreshToken(token) {
        try {
            const payload = (0, jwt_1.verifyRefreshToken)(token);
            const stored = await this.refreshRepository.findOne({ where: { token } });
            if (!stored || stored.expiresAt.getTime() < Date.now()) {
                throw new httpError_1.HttpError(401, 'Refresh token invalid or expired');
            }
            const user = await this.userRepository.findOne({ where: { id: payload.userId } });
            if (!user) {
                throw new httpError_1.HttpError(404, 'User not found');
            }
            await this.refreshRepository.delete({ token });
            const newPayload = { userId: user.id, role: user.role };
            const accessToken = (0, jwt_1.createAccessToken)(newPayload);
            const refreshToken = (0, jwt_1.createRefreshToken)(newPayload);
            await this.saveRefreshToken(refreshToken, user.id);
            return { accessToken, refreshToken };
        }
        catch (error) {
            if (error instanceof httpError_1.HttpError) {
                throw error;
            }
            throw new httpError_1.HttpError(401, 'Invalid refresh token');
        }
    }
    async logout(token) {
        await this.refreshRepository.delete({ token });
    }
    sanitizeUser(user) {
        const { password, ...sanitized } = user;
        return sanitized;
    }
    async saveRefreshToken(token, userId) {
        const refreshToken = this.refreshRepository.create({
            token,
            userId,
            expiresAt: new Date(Date.now() + REFRESH_TOKEN_DAYS * 24 * 60 * 60 * 1000),
        });
        await this.refreshRepository.save(refreshToken);
    }
}
exports.AuthService = AuthService;

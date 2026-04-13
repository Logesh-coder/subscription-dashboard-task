import { NextFunction, Request, Response } from 'express';
import { AuthService } from '../services/auth.service';
import { successResponse } from '../utils/apiResponse';

const authService = new AuthService();

export class AuthController {
    static async register(req: Request, res: Response, next: NextFunction) {
        try {
            const { name, email, password } = req.body;
            const result = await authService.register(name, email, password);
            return res.status(201).json(successResponse(result, 'Registration successful'));
        } catch (error) {
            return next(error);
        }
    }

    static async login(req: Request, res: Response, next: NextFunction) {
        try {
            const { email, password } = req.body;
            const result = await authService.login(email, password);
            return res.status(200).json(successResponse(result, 'Login successful'));
        } catch (error) {
            return next(error);
        }
    }

    static async refresh(req: Request, res: Response, next: NextFunction) {
        try {
            const { refreshToken } = req.body;
            const result = await authService.refreshToken(refreshToken);
            return res.status(200).json(successResponse(result, 'Token refreshed'));
        } catch (error) {
            return next(error);
        }
    }

    static async logout(req: Request, res: Response, next: NextFunction) {
        try {
            const { refreshToken } = req.body;
            await authService.logout(refreshToken);
            return res.status(200).json(successResponse(null, 'Logged out successfully'));
        } catch (error) {
            return next(error);
        }
    }

    static async adminLogin(req: Request, res: Response, next: NextFunction) {
        try {
            const { email, password } = req.body;
            const result = await authService.loginAsAdmin(email, password);
            return res.status(200).json(successResponse(result, 'Admin login successful'));
        } catch (error) {
            return next(error);
        }
    }
}

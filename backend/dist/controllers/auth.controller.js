"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.AuthController = void 0;
const auth_service_1 = require("../services/auth.service");
const apiResponse_1 = require("../utils/apiResponse");
const authService = new auth_service_1.AuthService();
class AuthController {
    static async register(req, res, next) {
        try {
            const { name, email, password } = req.body;
            const result = await authService.register(name, email, password);
            return res.status(201).json((0, apiResponse_1.successResponse)(result, 'Registration successful'));
        }
        catch (error) {
            return next(error);
        }
    }
    static async login(req, res, next) {
        try {
            const { email, password } = req.body;
            const result = await authService.login(email, password);
            return res.status(200).json((0, apiResponse_1.successResponse)(result, 'Login successful'));
        }
        catch (error) {
            return next(error);
        }
    }
    static async refresh(req, res, next) {
        try {
            const { refreshToken } = req.body;
            const result = await authService.refreshToken(refreshToken);
            return res.status(200).json((0, apiResponse_1.successResponse)(result, 'Token refreshed'));
        }
        catch (error) {
            return next(error);
        }
    }
    static async logout(req, res, next) {
        try {
            const { refreshToken } = req.body;
            await authService.logout(refreshToken);
            return res.status(200).json((0, apiResponse_1.successResponse)(null, 'Logged out successfully'));
        }
        catch (error) {
            return next(error);
        }
    }
    static async adminLogin(req, res, next) {
        try {
            const { email, password } = req.body;
            const result = await authService.loginAsAdmin(email, password);
            return res.status(200).json((0, apiResponse_1.successResponse)(result, 'Admin login successful'));
        }
        catch (error) {
            return next(error);
        }
    }
}
exports.AuthController = AuthController;

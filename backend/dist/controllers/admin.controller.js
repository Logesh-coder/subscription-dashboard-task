"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.AdminController = void 0;
const admin_service_1 = require("../services/admin.service");
const apiResponse_1 = require("../utils/apiResponse");
const adminService = new admin_service_1.AdminService();
class AdminController {
    static async getSubscriptions(req, res, next) {
        try {
            const page = Number(req.query.page ?? 1);
            const limit = Number(req.query.limit ?? 10);
            const search = String(req.query.search ?? '');
            const result = await adminService.getAllSubscriptions(page, limit, search);
            return res.status(200).json((0, apiResponse_1.successResponse)(result, 'Admin subscriptions retrieved'));
        }
        catch (error) {
            return next(error);
        }
    }
}
exports.AdminController = AdminController;

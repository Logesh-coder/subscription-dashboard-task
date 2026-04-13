import { NextFunction, Request, Response } from 'express';
import { AdminService } from '../services/admin.service';
import { successResponse } from '../utils/apiResponse';

const adminService = new AdminService();

export class AdminController {
    static async getSubscriptions(req: Request, res: Response, next: NextFunction) {
        try {
            const page = Number(req.query.page ?? 1);
            const limit = Number(req.query.limit ?? 10);
            const search = String(req.query.search ?? '');

            const result = await adminService.getAllSubscriptions(page, limit, search);
            return res.status(200).json(successResponse(result, 'Admin subscriptions retrieved'));
        } catch (error) {
            return next(error);
        }
    }
}

import { NextFunction, Request, Response } from 'express';
import { PlanService } from '../services/plan.service';
import { successResponse } from '../utils/apiResponse';

const planService = new PlanService();

export class PlanController {
    static async getPlans(req: Request, res: Response, next: NextFunction) {
        try {
            const plans = await planService.getAllPlans();
            return res.status(200).json(successResponse(plans, 'Plans retrieved'));
        } catch (error) {
            return next(error);
        }
    }
}

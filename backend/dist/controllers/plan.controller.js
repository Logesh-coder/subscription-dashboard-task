"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.PlanController = void 0;
const plan_service_1 = require("../services/plan.service");
const apiResponse_1 = require("../utils/apiResponse");
const planService = new plan_service_1.PlanService();
class PlanController {
    static async getPlans(req, res, next) {
        try {
            const plans = await planService.getAllPlans();
            return res.status(200).json((0, apiResponse_1.successResponse)(plans, 'Plans retrieved'));
        }
        catch (error) {
            return next(error);
        }
    }
}
exports.PlanController = PlanController;

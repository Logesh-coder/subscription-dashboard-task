import { NextFunction, Response } from 'express';
import { SubscriptionService } from '../services/subscription.service';
import { AuthRequest } from '../types/auth';
import { successResponse } from '../utils/apiResponse';

const subscriptionService = new SubscriptionService();

export class SubscriptionController {
    static async subscribe(req: AuthRequest, res: Response, next: NextFunction) {
        try {
            const planId = req.params.planId;
            const user = req.user!;
            const subscription = await subscriptionService.subscribeToPlan(user.id, planId);
            return res.status(201).json(successResponse(subscription, 'Subscribed successfully'));
        } catch (error) {
            return next(error);
        }
    }

    static async getMySubscription(req: AuthRequest, res: Response, next: NextFunction) {
        try {
            const user = req.user!;
            const subscription = await subscriptionService.getUserSubscription(user.id);
            return res.status(200).json(successResponse(subscription, 'Subscription retrieved'));
        } catch (error) {
            return next(error);
        }
    }
}

"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.SubscriptionController = void 0;
const subscription_service_1 = require("../services/subscription.service");
const apiResponse_1 = require("../utils/apiResponse");
const subscriptionService = new subscription_service_1.SubscriptionService();
class SubscriptionController {
    static async subscribe(req, res, next) {
        try {
            const planId = req.params.planId;
            const user = req.user;
            const subscription = await subscriptionService.subscribeToPlan(user.id, planId);
            return res.status(201).json((0, apiResponse_1.successResponse)(subscription, 'Subscribed successfully'));
        }
        catch (error) {
            return next(error);
        }
    }
    static async getMySubscription(req, res, next) {
        try {
            const user = req.user;
            const subscription = await subscriptionService.getUserSubscription(user.id);
            return res.status(200).json((0, apiResponse_1.successResponse)(subscription, 'Subscription retrieved'));
        }
        catch (error) {
            return next(error);
        }
    }
}
exports.SubscriptionController = SubscriptionController;

"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.SubscriptionService = void 0;
const data_source_1 = require("../database/data-source");
const Plan_1 = require("../entities/Plan");
const Subscription_1 = require("../entities/Subscription");
const date_1 = require("../utils/date");
const httpError_1 = require("../utils/httpError");
class SubscriptionService {
    constructor() {
        this.subscriptionRepository = data_source_1.AppDataSource.getRepository(Subscription_1.Subscription);
        this.planRepository = data_source_1.AppDataSource.getRepository(Plan_1.Plan);
    }
    async markExpiredSubscriptions() {
        const activeSubscriptions = await this.subscriptionRepository.find({ where: { status: 'active' } });
        const expiredIds = activeSubscriptions
            .filter((subscription) => (0, date_1.isExpired)(subscription.endDate))
            .map((subscription) => subscription.id);
        if (expiredIds.length > 0) {
            await this.subscriptionRepository.update(expiredIds, { status: 'expired' });
        }
    }
    async getUserSubscription(userId) {
        await this.markExpiredSubscriptions();
        const subscription = await this.subscriptionRepository.findOne({ where: { userId, status: 'active' } });
        return subscription ?? null;
    }
    async subscribeToPlan(userId, planId) {
        await this.markExpiredSubscriptions();
        const existingActive = await this.subscriptionRepository.findOne({ where: { userId, status: 'active' } });
        if (existingActive) {
            throw new httpError_1.HttpError(409, 'You already have an active subscription');
        }
        const plan = await this.planRepository.findOne({ where: { id: planId } });
        if (!plan) {
            throw new httpError_1.HttpError(404, 'Plan not found');
        }
        const startDate = new Date();
        const endDate = (0, date_1.addDays)(startDate, plan.durationInDays);
        const subscription = this.subscriptionRepository.create({
            userId,
            planId: plan.id,
            startDate,
            endDate,
            status: 'active',
        });
        return this.subscriptionRepository.save(subscription);
    }
}
exports.SubscriptionService = SubscriptionService;

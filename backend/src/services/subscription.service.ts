import { AppDataSource } from '../database/data-source';
import { Plan } from '../entities/Plan';
import { Subscription } from '../entities/Subscription';
import { addDays, isExpired } from '../utils/date';
import { HttpError } from '../utils/httpError';

export class SubscriptionService {
    private subscriptionRepository = AppDataSource.getRepository(Subscription);
    private planRepository = AppDataSource.getRepository(Plan);

    async markExpiredSubscriptions() {
        const activeSubscriptions = await this.subscriptionRepository.find({ where: { status: 'active' } });
        const expiredIds = activeSubscriptions
            .filter((subscription) => isExpired(subscription.endDate))
            .map((subscription) => subscription.id);

        if (expiredIds.length > 0) {
            await this.subscriptionRepository.update(expiredIds, { status: 'expired' });
        }
    }

    async getUserSubscription(userId: string) {
        await this.markExpiredSubscriptions();
        const subscription = await this.subscriptionRepository.findOne({ where: { userId, status: 'active' } });
        return subscription ?? null;
    }

    async subscribeToPlan(userId: string, planId: string) {
        await this.markExpiredSubscriptions();

        const existingActive = await this.subscriptionRepository.findOne({ where: { userId, status: 'active' } });
        if (existingActive) {
            throw new HttpError(409, 'You already have an active subscription');
        }

        const plan = await this.planRepository.findOne({ where: { id: planId } });
        if (!plan) {
            throw new HttpError(404, 'Plan not found');
        }

        const startDate = new Date();
        const endDate = addDays(startDate, plan.durationInDays);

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

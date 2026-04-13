import { AppDataSource } from '../database/data-source';
import { Plan } from '../entities/Plan';

export class PlanService {
    private planRepository = AppDataSource.getRepository(Plan);

    async getAllPlans() {
        return this.planRepository.find({ order: { price: 'ASC' } });
    }
}

"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.PlanService = void 0;
const data_source_1 = require("../database/data-source");
const Plan_1 = require("../entities/Plan");
class PlanService {
    constructor() {
        this.planRepository = data_source_1.AppDataSource.getRepository(Plan_1.Plan);
    }
    async getAllPlans() {
        return this.planRepository.find({ order: { price: 'ASC' } });
    }
}
exports.PlanService = PlanService;

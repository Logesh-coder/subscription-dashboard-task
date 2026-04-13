"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.AdminService = void 0;
const data_source_1 = require("../database/data-source");
const Subscription_1 = require("../entities/Subscription");
const pagination_1 = require("../utils/pagination");
class AdminService {
    constructor() {
        this.subscriptionRepository = data_source_1.AppDataSource.getRepository(Subscription_1.Subscription);
    }
    async getAllSubscriptions(page = 1, limit = 10, search = '') {
        const { skip, take, page: currentPage, limit: currentLimit } = (0, pagination_1.buildPagination)(page, limit);
        const query = this.subscriptionRepository.createQueryBuilder('subscription')
            .leftJoinAndSelect('subscription.user', 'user')
            .leftJoinAndSelect('subscription.plan', 'plan')
            .orderBy('subscription.createdAt', 'DESC');
        if (search.trim()) {
            query.andWhere('LOWER(user.email) LIKE LOWER(:search)', { search: `%${search}%` });
        }
        const [items, total] = await query.skip(skip).take(take).getManyAndCount();
        const pages = Math.ceil(total / currentLimit);
        return {
            items,
            page: currentPage,
            limit: currentLimit,
            total,
            pages,
        };
    }
}
exports.AdminService = AdminService;

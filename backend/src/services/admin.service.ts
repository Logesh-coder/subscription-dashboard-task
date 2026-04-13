import { AppDataSource } from '../database/data-source';
import { Subscription } from '../entities/Subscription';
import { buildPagination } from '../utils/pagination';

export class AdminService {
    private subscriptionRepository = AppDataSource.getRepository(Subscription);

    async getAllSubscriptions(page = 1, limit = 10, search = '') {
        const { skip, take, page: currentPage, limit: currentLimit } = buildPagination(page, limit);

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

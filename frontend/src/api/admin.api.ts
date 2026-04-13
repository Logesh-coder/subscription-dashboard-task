import { ApiResponse, PaginatedResult, Subscription } from '../types';
import api from './axios';

export const fetchSubscriptions = async (page = 1, limit = 10, search = '') => {
    const response = await api.get<ApiResponse<PaginatedResult<Subscription>>>('/admin/subscriptions', {
        params: { page, limit, search },
    });
    return response.data.data;
};

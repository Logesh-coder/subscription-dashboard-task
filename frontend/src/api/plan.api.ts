import { ApiResponse, Plan } from '../types';
import api from './axios';

export const fetchPlans = async () => {
    const response = await api.get<ApiResponse<Plan[]>>('/plans');
    return response.data.data;
};

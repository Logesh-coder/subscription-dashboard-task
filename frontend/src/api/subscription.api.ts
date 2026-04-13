import { ApiResponse, Subscription } from '../types';
import api from './axios';

export const subscribeToPlan = async (planId: string) => {
    const response = await api.post<ApiResponse<Subscription>>(`/subscribe/${planId}`);
    return response.data.data;
};

export const getMySubscription = async () => {
    const response = await api.get<ApiResponse<Subscription | null>>('/my-subscription');
    return response.data.data;
};

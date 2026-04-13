import { ApiResponse, User } from '../types';
import api from './axios';

interface AuthResult {
    user: User;
    accessToken: string;
    refreshToken: string;
}

export const register = async (name: string, email: string, password: string) => {
    const response = await api.post<ApiResponse<AuthResult>>('/auth/register', { name, email, password });
    return response.data.data;
};

export const login = async (email: string, password: string) => {
    const response = await api.post<ApiResponse<AuthResult>>('/auth/login', { email, password });
    return response.data.data;
};

export const adminLogin = async (email: string, password: string) => {
    const response = await api.post<ApiResponse<AuthResult>>('/admin/login', { email, password });
    return response.data.data;
};

export const logoutRequest = async (refreshToken: string) => {
    await api.post<ApiResponse<null>>('/auth/logout', { refreshToken });
};

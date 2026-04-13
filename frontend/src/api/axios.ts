import axios, { AxiosError } from 'axios';
import { store } from '../store';
import { logout, setCredentials } from '../store/authSlice';

const API_URL = import.meta.env.VITE_API_URL ?? 'http://localhost:4000/api';

const api = axios.create({
    baseURL: API_URL,
    headers: {
        'Content-Type': 'application/json',
    },
});

let refreshPromise: Promise<string | null> | null = null;

const refreshToken = async (): Promise<string | null> => {
    const token = localStorage.getItem('dashboard_refresh_token');
    if (!token) {
        throw new Error('No refresh token');
    }

    const response = await axios.post(`${API_URL}/auth/refresh`, { refreshToken: token });
    const data = response.data?.data;
    if (!data) {
        throw new Error('Invalid refresh response');
    }

    localStorage.setItem('dashboard_access_token', data.accessToken);
    localStorage.setItem('dashboard_refresh_token', data.refreshToken);
    const user = JSON.parse(localStorage.getItem('dashboard_user') || 'null');
    store.dispatch(setCredentials({ user, accessToken: data.accessToken, refreshToken: data.refreshToken }));
    return data.accessToken;
};

api.interceptors.request.use((config) => {
    const token = localStorage.getItem('dashboard_access_token');
    if (token && config.headers) {
        config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
});

api.interceptors.response.use(
    (response) => response,
    async (error: AxiosError) => {
        const originalRequest = error.config as any;

        if (error.response?.status === 401 && !originalRequest?._retry && !originalRequest?.url?.includes('/auth/refresh') && !originalRequest?.url?.includes('/auth/login') && !originalRequest?.url?.includes('/admin/login') && !originalRequest?.url?.includes('/auth/register')) {
            originalRequest._retry = true;

            if (!refreshPromise) {
                refreshPromise = refreshToken().finally(() => {
                    refreshPromise = null;
                });
            }

            try {
                const newToken = await refreshPromise;
                if (newToken && originalRequest.headers) {
                    originalRequest.headers.Authorization = `Bearer ${newToken}`;
                }
                return api(originalRequest);
            } catch {
                const storedUser = JSON.parse(localStorage.getItem('dashboard_user') || 'null');
                localStorage.removeItem('dashboard_access_token');
                localStorage.removeItem('dashboard_refresh_token');
                localStorage.removeItem('dashboard_user');
                store.dispatch(logout());
                window.location.href = storedUser?.role === 'admin' ? '/admin/login' : '/login';
            }
        }

        return Promise.reject(error);
    }
);

export default api;

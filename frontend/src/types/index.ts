export interface User {
    id: string;
    name: string;
    email: string;
    role: 'admin' | 'user';
}

export interface Plan {
    id: string;
    name: string;
    price: number;
    features: string[];
    durationInDays: number;
}

export interface Subscription {
    id: string;
    userId: string;
    user?: User;
    planId: string;
    plan: Plan;
    startDate: string;
    endDate: string;
    status: 'active' | 'expired';
}

export interface ApiResponse<T> {
    success: boolean;
    message: string;
    data: T;
}

export interface PaginatedResult<T> {
    items: T[];
    page: number;
    limit: number;
    total: number;
    pages: number;
}

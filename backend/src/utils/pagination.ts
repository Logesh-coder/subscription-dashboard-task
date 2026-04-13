export interface PaginationOptions {
    page?: number;
    limit?: number;
}

export interface PaginationResult<T> {
    items: T[];
    page: number;
    limit: number;
    total: number;
    pages: number;
}

export const buildPagination = (page = 1, limit = 10) => {
    const normalizedPage = page < 1 ? 1 : page;
    const normalizedLimit = limit < 1 ? 10 : limit;

    return {
        skip: (normalizedPage - 1) * normalizedLimit,
        take: normalizedLimit,
        page: normalizedPage,
        limit: normalizedLimit,
    };
};

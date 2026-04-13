"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.buildPagination = void 0;
const buildPagination = (page = 1, limit = 10) => {
    const normalizedPage = page < 1 ? 1 : page;
    const normalizedLimit = limit < 1 ? 10 : limit;
    return {
        skip: (normalizedPage - 1) * normalizedLimit,
        take: normalizedLimit,
        page: normalizedPage,
        limit: normalizedLimit,
    };
};
exports.buildPagination = buildPagination;

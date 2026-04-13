"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.errorHandler = void 0;
const apiResponse_1 = require("../utils/apiResponse");
const errorHandler = (err, _req, res, next) => {
    if (res.headersSent) {
        return next(err);
    }
    let status = err.status || 500;
    // Handle gRPC errors if status is not already set
    if (!err.status && err.code) {
        switch (err.code) {
            case 3: // INVALID_ARGUMENT
                status = 400;
                break;
            case 5: // NOT_FOUND
                status = 404;
                break;
            case 7: // PERMISSION_DENIED
                status = 403;
                break;
            case 16: // UNAUTHENTICATED
                status = 401;
                break;
        }
    }
    const message = err.message || 'Internal Server Error';
    const stack = process.env.NODE_ENV === 'development' ? err.stack : undefined;
    console.error('Request error', { err, status });
    return res.status(status).json((0, apiResponse_1.errorResponse)(message, stack));
};
exports.errorHandler = errorHandler;

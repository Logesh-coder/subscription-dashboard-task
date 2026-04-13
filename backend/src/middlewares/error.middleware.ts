import { NextFunction, Request, Response } from 'express';
import { errorResponse } from '../utils/apiResponse';
import { HttpError } from '../utils/httpError';

export const errorHandler = (
    err: Error | HttpError | any,
    _req: Request,
    res: Response,
    next: NextFunction
) => {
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

    return res.status(status).json(errorResponse(message, stack));
};

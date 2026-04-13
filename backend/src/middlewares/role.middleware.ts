import { NextFunction, Response } from 'express';
import { AuthRequest } from '../types/auth';
import { errorResponse } from '../utils/apiResponse';

export const adminMiddleware = (req: AuthRequest, res: Response, next: NextFunction) => {
    if (!req.user || req.user.role !== 'admin') {
        return res.status(403).json(errorResponse('Admin access required'));
    }

    return next();
};

// Factory for role-based access control — use when a route needs a specific role (or set of roles)
export const requireRole = (...roles: Array<'admin' | 'user'>) => {
    return (req: AuthRequest, res: Response, next: NextFunction) => {
        if (!req.user || !roles.includes(req.user.role)) {
            return res.status(403).json(errorResponse(`Access denied. Required role: ${roles.join(' or ')}`));
        }
        return next();
    };
};

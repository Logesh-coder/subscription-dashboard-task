import { NextFunction, Response } from 'express';
import { AppDataSource } from '../database/data-source';
import { User } from '../entities/User';
import { AuthRequest } from '../types/auth';
import { errorResponse } from '../utils/apiResponse';
import { verifyAccessToken } from '../utils/jwt';

export const authMiddleware = async (req: AuthRequest, res: Response, next: NextFunction) => {
    const authorization = req.headers.authorization;
    if (!authorization?.startsWith('Bearer ')) {
        return res.status(401).json(errorResponse('Authorization header missing'));
    }

    const token = authorization.replace('Bearer ', '').trim();

    try {
        const payload = verifyAccessToken(token);
        const userRepository = AppDataSource.getRepository(User);
        const user = await userRepository.findOne({ where: { id: payload.userId } });

        if (!user) {
            return res.status(401).json(errorResponse('User not found'));
        }

        req.user = user;
        return next();
    } catch (err) {
        return res.status(401).json(errorResponse('Invalid or expired access token'));
    }
};

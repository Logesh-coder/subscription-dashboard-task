import { Request } from 'express';
import { User } from '../entities/User';

export interface TokenPayload {
    userId: string;
    role: string;
}

export interface AuthRequest extends Request {
    user?: User;
}

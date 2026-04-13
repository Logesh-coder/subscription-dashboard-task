import { NextFunction, Request, Response } from 'express';
import { AnyZodObject } from 'zod';
import { errorResponse } from '../utils/apiResponse';

export const validateRequest = (schema: AnyZodObject) => {
    return (req: Request, res: Response, next: NextFunction) => {
        const parseResult = schema.safeParse(req.body);

        if (!parseResult.success) {
            const errors = parseResult.error.format();
            return res.status(400).json(errorResponse('Validation failed', errors));
        }

        return next();
    };
};

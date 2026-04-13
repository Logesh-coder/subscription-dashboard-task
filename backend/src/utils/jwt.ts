import * as jwt from 'jsonwebtoken';
import { config } from '../config';
import { TokenPayload } from '../types/auth';

const accessSecret = config.jwtAccessSecret as jwt.Secret;
const refreshSecret = config.jwtRefreshSecret as jwt.Secret;
const options: jwt.SignOptions = {
    expiresIn: config.accessTokenExpiresIn as jwt.SignOptions['expiresIn'],
};
const refreshOptions: jwt.SignOptions = {
    expiresIn: config.refreshTokenExpiresIn as jwt.SignOptions['expiresIn'],
};

export const createAccessToken = (payload: TokenPayload) => {
    return jwt.sign(payload, accessSecret, options);
};

export const createRefreshToken = (payload: TokenPayload) => {
    return jwt.sign(payload, refreshSecret, refreshOptions);
};

export const verifyAccessToken = (token: string) => {
    return jwt.verify(token, config.jwtAccessSecret) as TokenPayload;
};

export const verifyRefreshToken = (token: string) => {
    return jwt.verify(token, config.jwtRefreshSecret) as TokenPayload;
};

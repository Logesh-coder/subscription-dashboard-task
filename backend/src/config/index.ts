import dotenv from 'dotenv';
import path from 'path';

dotenv.config({ path: path.resolve(process.cwd(), '.env') });

const toNumber = (value: string | undefined, fallback: number) => {
    const parsed = Number(value);
    return Number.isNaN(parsed) ? fallback : parsed;
};

export const config = {
    port: toNumber(process.env.PORT, 4000),
    databaseUrl: process.env.DATABASE_URL ?? 'postgres://postgres:password@localhost:5432/subscription_dashboard',
    jwtAccessSecret: process.env.JWT_ACCESS_SECRET ?? 'access-secret',
    jwtRefreshSecret: process.env.JWT_REFRESH_SECRET ?? 'refresh-secret',
    accessTokenExpiresIn: process.env.ACCESS_TOKEN_EXPIRES_IN ?? '15m',
    refreshTokenExpiresIn: process.env.REFRESH_TOKEN_EXPIRES_IN ?? '7d',
    nodeEnv: process.env.NODE_ENV ?? 'development'
};

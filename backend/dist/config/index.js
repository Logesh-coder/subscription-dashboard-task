"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.config = void 0;
const dotenv_1 = __importDefault(require("dotenv"));
const path_1 = __importDefault(require("path"));
dotenv_1.default.config({ path: path_1.default.resolve(process.cwd(), '.env') });
const toNumber = (value, fallback) => {
    const parsed = Number(value);
    return Number.isNaN(parsed) ? fallback : parsed;
};
exports.config = {
    port: toNumber(process.env.PORT, 4000),
    databaseUrl: process.env.DATABASE_URL ?? 'postgres://postgres:password@localhost:5432/subscription_dashboard',
    jwtAccessSecret: process.env.JWT_ACCESS_SECRET ?? 'access-secret',
    jwtRefreshSecret: process.env.JWT_REFRESH_SECRET ?? 'refresh-secret',
    accessTokenExpiresIn: process.env.ACCESS_TOKEN_EXPIRES_IN ?? '15m',
    refreshTokenExpiresIn: process.env.REFRESH_TOKEN_EXPIRES_IN ?? '7d',
    nodeEnv: process.env.NODE_ENV ?? 'development'
};

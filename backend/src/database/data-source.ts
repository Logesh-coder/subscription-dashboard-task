import 'reflect-metadata';
import { DataSource } from 'typeorm';
import { config } from '../config';
import { Plan } from '../entities/Plan';
import { RefreshToken } from '../entities/RefreshToken';
import { Subscription } from '../entities/Subscription';
import { User } from '../entities/User';

export const AppDataSource = new DataSource({
    type: 'postgres',
    url: config.databaseUrl,
    synchronize: config.nodeEnv !== 'production',
    logging: false,
    entities: [User, Plan, Subscription, RefreshToken],
    migrations: [],
});

"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.AppDataSource = void 0;
require("reflect-metadata");
const typeorm_1 = require("typeorm");
const config_1 = require("../config");
const Plan_1 = require("../entities/Plan");
const RefreshToken_1 = require("../entities/RefreshToken");
const Subscription_1 = require("../entities/Subscription");
const User_1 = require("../entities/User");
exports.AppDataSource = new typeorm_1.DataSource({
    type: 'postgres',
    url: config_1.config.databaseUrl,
    synchronize: config_1.config.nodeEnv !== 'production',
    logging: false,
    entities: [User_1.User, Plan_1.Plan, Subscription_1.Subscription, RefreshToken_1.RefreshToken],
    migrations: [],
});

"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const app_1 = __importDefault(require("./app"));
const config_1 = require("./config");
const data_source_1 = require("./database/data-source");
const seed_1 = require("./database/seed");
const startServer = async () => {
    try {
        await data_source_1.AppDataSource.initialize();
        await (0, seed_1.seedDatabase)();
        app_1.default.listen(config_1.config.port, () => {
            console.log(`Backend server running on http://localhost:${config_1.config.port}`);
        });
    }
    catch (error) {
        console.error('Failed to start server', error);
        process.exit(1);
    }
};
startServer();

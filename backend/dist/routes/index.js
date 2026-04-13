"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const admin_route_1 = __importDefault(require("./admin.route"));
const auth_route_1 = __importDefault(require("./auth.route"));
const plan_route_1 = __importDefault(require("./plan.route"));
const subscription_route_1 = __importDefault(require("./subscription.route"));
const router = (0, express_1.Router)();
router.use('/auth', auth_route_1.default);
router.use('/plans', plan_route_1.default);
router.use('/', subscription_route_1.default);
router.use('/admin', admin_route_1.default);
exports.default = router;

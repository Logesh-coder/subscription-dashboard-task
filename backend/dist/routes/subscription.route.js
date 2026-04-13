"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const subscription_controller_1 = require("../controllers/subscription.controller");
const auth_middleware_1 = require("../middlewares/auth.middleware");
const router = (0, express_1.Router)();
router.post('/subscribe/:planId', auth_middleware_1.authMiddleware, subscription_controller_1.SubscriptionController.subscribe);
router.get('/my-subscription', auth_middleware_1.authMiddleware, subscription_controller_1.SubscriptionController.getMySubscription);
exports.default = router;

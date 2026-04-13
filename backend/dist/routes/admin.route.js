"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const admin_controller_1 = require("../controllers/admin.controller");
const auth_controller_1 = require("../controllers/auth.controller");
const auth_dto_1 = require("../dtos/auth.dto");
const auth_middleware_1 = require("../middlewares/auth.middleware");
const role_middleware_1 = require("../middlewares/role.middleware");
const validate_middleware_1 = require("../middlewares/validate.middleware");
const router = (0, express_1.Router)();
// Separate admin login — only accepts role=admin
router.post('/login', (0, validate_middleware_1.validateRequest)(auth_dto_1.loginSchema), auth_controller_1.AuthController.adminLogin);
// Admin-protected routes
router.get('/subscriptions', auth_middleware_1.authMiddleware, role_middleware_1.adminMiddleware, admin_controller_1.AdminController.getSubscriptions);
exports.default = router;

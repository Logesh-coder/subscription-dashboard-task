"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.requireRole = exports.adminMiddleware = void 0;
const apiResponse_1 = require("../utils/apiResponse");
const adminMiddleware = (req, res, next) => {
    if (!req.user || req.user.role !== 'admin') {
        return res.status(403).json((0, apiResponse_1.errorResponse)('Admin access required'));
    }
    return next();
};
exports.adminMiddleware = adminMiddleware;
// Factory for role-based access control — use when a route needs a specific role (or set of roles)
const requireRole = (...roles) => {
    return (req, res, next) => {
        if (!req.user || !roles.includes(req.user.role)) {
            return res.status(403).json((0, apiResponse_1.errorResponse)(`Access denied. Required role: ${roles.join(' or ')}`));
        }
        return next();
    };
};
exports.requireRole = requireRole;

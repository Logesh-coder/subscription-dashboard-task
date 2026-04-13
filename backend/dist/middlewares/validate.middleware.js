"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.validateRequest = void 0;
const apiResponse_1 = require("../utils/apiResponse");
const validateRequest = (schema) => {
    return (req, res, next) => {
        const parseResult = schema.safeParse(req.body);
        if (!parseResult.success) {
            const errors = parseResult.error.format();
            return res.status(400).json((0, apiResponse_1.errorResponse)('Validation failed', errors));
        }
        return next();
    };
};
exports.validateRequest = validateRequest;

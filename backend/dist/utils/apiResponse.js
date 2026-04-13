"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.successResponse = successResponse;
exports.errorResponse = errorResponse;
function successResponse(data, message = 'Success') {
    return {
        success: true,
        message,
        data,
    };
}
function errorResponse(message, errors = null) {
    return {
        success: false,
        message,
        errors,
    };
}

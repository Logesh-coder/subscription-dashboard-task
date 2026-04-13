"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.authMiddleware = void 0;
const data_source_1 = require("../database/data-source");
const User_1 = require("../entities/User");
const apiResponse_1 = require("../utils/apiResponse");
const jwt_1 = require("../utils/jwt");
const authMiddleware = async (req, res, next) => {
    const authorization = req.headers.authorization;
    if (!authorization?.startsWith('Bearer ')) {
        return res.status(401).json((0, apiResponse_1.errorResponse)('Authorization header missing'));
    }
    const token = authorization.replace('Bearer ', '').trim();
    try {
        const payload = (0, jwt_1.verifyAccessToken)(token);
        const userRepository = data_source_1.AppDataSource.getRepository(User_1.User);
        const user = await userRepository.findOne({ where: { id: payload.userId } });
        if (!user) {
            return res.status(401).json((0, apiResponse_1.errorResponse)('User not found'));
        }
        req.user = user;
        return next();
    }
    catch (err) {
        return res.status(401).json((0, apiResponse_1.errorResponse)('Invalid or expired access token'));
    }
};
exports.authMiddleware = authMiddleware;

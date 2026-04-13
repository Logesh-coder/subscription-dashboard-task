import { Router } from 'express';
import { AdminController } from '../controllers/admin.controller';
import { AuthController } from '../controllers/auth.controller';
import { loginSchema } from '../dtos/auth.dto';
import { authMiddleware } from '../middlewares/auth.middleware';
import { adminMiddleware } from '../middlewares/role.middleware';
import { validateRequest } from '../middlewares/validate.middleware';

const router = Router();

// Separate admin login — only accepts role=admin
router.post('/login', validateRequest(loginSchema), AuthController.adminLogin);

// Admin-protected routes
router.get('/subscriptions', authMiddleware, adminMiddleware, AdminController.getSubscriptions);

export default router;

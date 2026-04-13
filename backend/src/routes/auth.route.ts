import { Router } from 'express';
import { AuthController } from '../controllers/auth.controller';
import { loginSchema, refreshSchema, registerSchema } from '../dtos/auth.dto';
import { validateRequest } from '../middlewares/validate.middleware';

const router = Router();

router.post('/register', validateRequest(registerSchema), AuthController.register);
router.post('/login', validateRequest(loginSchema), AuthController.login);
router.post('/refresh', validateRequest(refreshSchema), AuthController.refresh);
router.post('/logout', validateRequest(refreshSchema), AuthController.logout);

export default router;

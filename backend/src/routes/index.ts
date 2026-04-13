import { Router } from 'express';
import adminRoutes from './admin.route';
import authRoutes from './auth.route';
import planRoutes from './plan.route';
import subscriptionRoutes from './subscription.route';

const router = Router();

router.use('/auth', authRoutes);
router.use('/plans', planRoutes);
router.use('/', subscriptionRoutes);
router.use('/admin', adminRoutes);

export default router;

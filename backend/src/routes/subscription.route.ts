import { Router } from 'express';
import { SubscriptionController } from '../controllers/subscription.controller';
import { authMiddleware } from '../middlewares/auth.middleware';

const router = Router();

router.post('/subscribe/:planId', authMiddleware, SubscriptionController.subscribe);
router.get('/my-subscription', authMiddleware, SubscriptionController.getMySubscription);

export default router;

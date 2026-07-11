import { Router } from 'express';
import { getDashboardStats } from './dashboard.controller';
import { requireAdmin } from '../../middlewares/admin.middleware';
import { authenticate } from '../../middlewares/auth.middleware';

const router = Router();

router.use(authenticate);
router.use(requireAdmin);

router.get('/stats', getDashboardStats);

export default router;

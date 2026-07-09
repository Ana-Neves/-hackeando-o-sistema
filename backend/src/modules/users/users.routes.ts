import { Router } from 'express';
import { getProfile, submitOnboarding } from './users.controller';
import { authenticate } from '../../middlewares/auth.middleware';

const router = Router();

// All user routes should be protected
router.use(authenticate);

router.get('/profile', getProfile);
router.post('/onboarding', submitOnboarding);

export default router;

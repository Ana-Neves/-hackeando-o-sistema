import { Router } from 'express';
import { getProfile, submitOnboarding, getUsers, updateUser, deleteUser } from './users.controller';
import { authenticate } from '../../middlewares/auth.middleware';
import { requireAdmin } from '../../middlewares/admin.middleware';

const router = Router();
const adminRouter = Router();

// Student routes
router.use(authenticate);
router.get('/profile', getProfile);
router.post('/onboarding', submitOnboarding);

// Admin routes
adminRouter.use(authenticate);
adminRouter.use(requireAdmin);
adminRouter.get('/', getUsers);
adminRouter.put('/:id', updateUser);
adminRouter.delete('/:id', deleteUser);

export default { student: router, admin: adminRouter };

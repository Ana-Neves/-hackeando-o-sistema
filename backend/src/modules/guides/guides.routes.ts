import { Router } from 'express';
import { authenticate } from '../../middlewares/auth.middleware';
import { requireAdmin } from '../../middlewares/admin.middleware';
import {
  getGuides,
  getGuideById,
  createGuide,
  updateGuide,
  deleteGuide,
  markCompleted,
  getCompletedGuides,
} from './guides.controller';

const studentRouter = Router();
const adminRouter = Router();

studentRouter.use(authenticate);
adminRouter.use(authenticate);
adminRouter.use(requireAdmin);

// Student
studentRouter.get('/completed', getCompletedGuides);
studentRouter.get('/', getGuides);
studentRouter.get('/:id', getGuideById);
studentRouter.post('/:id/complete', markCompleted);

// Admin
adminRouter.get('/', getGuides);
adminRouter.get('/:id', getGuideById);
adminRouter.post('/', createGuide);
adminRouter.put('/:id', updateGuide);
adminRouter.delete('/:id', deleteGuide);

export default {
  student: studentRouter,
  admin: adminRouter,
};

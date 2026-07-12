import { Router } from 'express';
import { authenticate } from '../../middlewares/auth.middleware';
import { requireAdmin } from '../../middlewares/admin.middleware';
import {
  getMissions,
  getUserMissions,
  getMissionById,
  startMission,
  completeStep,
  completeMission,
  createMission,
  updateMission,
  deleteMission,
} from './missions.controller';

const studentRouter = Router();
const adminRouter = Router();

// All routes require authentication
studentRouter.use(authenticate);
adminRouter.use(authenticate);
adminRouter.use(requireAdmin);

// Student gamification routes
studentRouter.get('/', getMissions);
studentRouter.get('/me', getUserMissions);
studentRouter.get('/:id', getMissionById);
studentRouter.post('/:id/start', startMission);
studentRouter.post('/:id/steps/:stepId/complete', completeStep);
studentRouter.post('/:id/complete', completeMission);

// Admin CRUD
adminRouter.get('/', getMissions);
adminRouter.get('/:id', getMissionById);
adminRouter.post('/', createMission);
adminRouter.put('/:id', updateMission);
adminRouter.delete('/:id', deleteMission);

export default {
  student: studentRouter,
  admin: adminRouter
};

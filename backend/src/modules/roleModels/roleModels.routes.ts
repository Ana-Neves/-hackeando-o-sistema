import { Router } from 'express';
import { authenticate } from '../../middlewares/auth.middleware';
import { requireAdmin } from '../../middlewares/admin.middleware';
import {
  getRoleModels,
  getRoleModelById,
  createRoleModel,
  updateRoleModel,
  deleteRoleModel,
} from './roleModels.controller';

const studentRouter = Router();
const adminRouter = Router();

studentRouter.use(authenticate);
adminRouter.use(authenticate);
adminRouter.use(requireAdmin);

// Student
studentRouter.get('/', getRoleModels);
studentRouter.get('/:id', getRoleModelById);

// Admin
adminRouter.get('/', getRoleModels);
adminRouter.get('/:id', getRoleModelById);
adminRouter.post('/', createRoleModel);
adminRouter.put('/:id', updateRoleModel);
adminRouter.delete('/:id', deleteRoleModel);

export default {
  student: studentRouter,
  admin: adminRouter,
};

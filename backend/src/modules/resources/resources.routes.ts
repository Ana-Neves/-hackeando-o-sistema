import { Router } from 'express';
import { authenticate } from '../../middlewares/auth.middleware';
import { requireAdmin } from '../../middlewares/admin.middleware';
import {
  getResources,
  getResourceById,
  createResource,
  updateResource,
  deleteResource,
  saveResource,
  removeSavedResource,
  getSavedResources,
} from './resources.controller';

const studentRouter = Router();
const adminRouter = Router();

studentRouter.use(authenticate);
adminRouter.use(authenticate);
adminRouter.use(requireAdmin);

// Student
studentRouter.get('/saved', getSavedResources);
studentRouter.get('/', getResources);
studentRouter.get('/:id', getResourceById);
studentRouter.post('/:id/save', saveResource);
studentRouter.delete('/:id/save', removeSavedResource);

// Admin
adminRouter.get('/', getResources);
adminRouter.get('/:id', getResourceById);
adminRouter.post('/', createResource);
adminRouter.put('/:id', updateResource);
adminRouter.delete('/:id', deleteResource);

export default {
  student: studentRouter,
  admin: adminRouter,
};

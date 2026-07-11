import { Router } from 'express';
import { getCapitals, createCapital, updateCapital, deleteCapital } from './capitals.controller';
import { requireAdmin } from '../../middlewares/admin.middleware';
import { authenticate } from '../../middlewares/auth.middleware';

const adminRouter = Router();

adminRouter.use(authenticate);
adminRouter.use(requireAdmin);

adminRouter.get('/', getCapitals);
adminRouter.post('/', createCapital);
adminRouter.put('/:id', updateCapital);
adminRouter.delete('/:id', deleteCapital);

export default { admin: adminRouter };

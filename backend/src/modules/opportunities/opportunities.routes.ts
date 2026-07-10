import { Router } from 'express';
import {
  getOpportunities,
  getRecommendedOpportunities,
  getOpportunityById,
  createOpportunity,
  updateOpportunity,
  deleteOpportunity,
} from './opportunities.controller';
import { authenticate } from '../../middlewares/auth.middleware';
import { requireAdmin } from '../../middlewares/admin.middleware';

const router = Router();

// All routes require authentication
router.use(authenticate);

// Public (Authenticated) routes
router.get('/', getOpportunities);
router.get('/recommended', getRecommendedOpportunities);
router.get('/:id', getOpportunityById);

// Admin-only routes
router.post('/', requireAdmin, createOpportunity);
router.put('/:id', requireAdmin, updateOpportunity);
router.delete('/:id', requireAdmin, deleteOpportunity);

export default router;

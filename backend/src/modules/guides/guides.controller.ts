import { Request, Response } from 'express';
import { guidesService } from './guides.service';
import { AuthRequest } from '../../middlewares/auth.middleware';

export const getGuides = async (req: Request, res: Response): Promise<void> => {
  try {
    const { search, category } = req.query;
    const guides = await guidesService.getGuides({
      search: search as string,
      category: category as string,
    });
    res.json({ data: guides });
  } catch (error) {
    res.status(500).json({ error: 'Internal server error' });
  }
};

export const getGuideById = async (req: Request, res: Response): Promise<void> => {
  try {
    const guide = await guidesService.getGuideById(req.params.id as string);
    if (!guide) {
      res.status(404).json({ error: 'Guide not found' });
      return;
    }
    res.json({ data: guide });
  } catch (error) {
    res.status(500).json({ error: 'Internal server error' });
  }
};

// Admin
export const createGuide = async (req: Request, res: Response): Promise<void> => {
  try {
    const guide = await guidesService.createGuide(req.body);
    res.status(201).json({ data: guide });
  } catch (error) {
    res.status(400).json({ error: 'Failed to create guide' });
  }
};

export const updateGuide = async (req: Request, res: Response): Promise<void> => {
  try {
    const guide = await guidesService.updateGuide(req.params.id as string, req.body);
    res.json({ data: guide });
  } catch (error) {
    res.status(400).json({ error: 'Failed to update guide' });
  }
};

export const deleteGuide = async (req: Request, res: Response): Promise<void> => {
  try {
    await guidesService.deleteGuide(req.params.id as string);
    res.json({ message: 'Guide deleted' });
  } catch (error) {
    res.status(400).json({ error: 'Failed to delete guide' });
  }
};

// Student Actions
export const markCompleted = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    if (!req.user) { res.status(401).json({ error: 'Unauthorized' }); return; }
    await guidesService.markGuideAsCompleted(req.user.id, req.params.id as string);
    res.json({ message: 'Guide marked as completed' });
  } catch (error: any) {
    res.status(400).json({ error: error.message });
  }
};

export const getCompletedGuides = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    if (!req.user) { res.status(401).json({ error: 'Unauthorized' }); return; }
    const completed = await guidesService.getCompletedGuides(req.user.id);
    res.json({ data: completed });
  } catch (error) {
    res.status(500).json({ error: 'Internal server error' });
  }
};

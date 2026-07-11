import { Request, Response } from 'express';
import { resourcesService } from './resources.service';
import { AuthRequest } from '../../middlewares/auth.middleware';
import { ResourceType } from '@prisma/client';

export const getResources = async (req: Request, res: Response): Promise<void> => {
  try {
    const { type, category, state, search, featured, online } = req.query;
    
    const filters = {
      type: type as ResourceType,
      category: category as string,
      state: state as string,
      search: search as string,
      featured: featured ? featured === 'true' : undefined,
      online: online ? online === 'true' : undefined,
    };

    const resources = await resourcesService.getResources(filters);
    res.json({ data: resources });
  } catch (error: any) {
    res.status(500).json({ error: 'Internal server error' });
  }
};

export const getResourceById = async (req: Request, res: Response): Promise<void> => {
  try {
    const resource = await resourcesService.getResourceById(req.params.id as string);
    if (!resource) {
      res.status(404).json({ error: 'Resource not found' });
      return;
    }
    res.json({ data: resource });
  } catch (error) {
    res.status(500).json({ error: 'Internal server error' });
  }
};

// Admin
export const createResource = async (req: Request, res: Response): Promise<void> => {
  try {
    const resource = await resourcesService.createResource(req.body);
    res.status(201).json({ data: resource });
  } catch (error) {
    res.status(400).json({ error: 'Failed to create resource' });
  }
};

export const updateResource = async (req: Request, res: Response): Promise<void> => {
  try {
    const resource = await resourcesService.updateResource(req.params.id as string, req.body);
    res.json({ data: resource });
  } catch (error) {
    res.status(400).json({ error: 'Failed to update resource' });
  }
};

export const deleteResource = async (req: Request, res: Response): Promise<void> => {
  try {
    await resourcesService.deleteResource(req.params.id as string);
    res.json({ message: 'Resource deleted' });
  } catch (error) {
    res.status(400).json({ error: 'Failed to delete resource' });
  }
};

// Student Actions
export const saveResource = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    if (!req.user) { res.status(401).json({ error: 'Unauthorized' }); return; }
    await resourcesService.saveResource(req.user.id, req.params.id as string);
    res.json({ message: 'Resource saved' });
  } catch (error: any) {
    res.status(400).json({ error: error.message });
  }
};

export const removeSavedResource = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    if (!req.user) { res.status(401).json({ error: 'Unauthorized' }); return; }
    await resourcesService.removeSavedResource(req.user.id, req.params.id as string);
    res.json({ message: 'Resource removed' });
  } catch (error) {
    res.status(400).json({ error: 'Failed to remove saved resource' });
  }
};

export const getSavedResources = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    if (!req.user) { res.status(401).json({ error: 'Unauthorized' }); return; }
    const saved = await resourcesService.getSavedResources(req.user.id);
    res.json({ data: saved });
  } catch (error) {
    res.status(500).json({ error: 'Internal server error' });
  }
};

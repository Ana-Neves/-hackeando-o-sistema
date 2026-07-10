import { Request, Response } from 'express';
import { roleModelsService } from './roleModels.service';

export const getRoleModels = async (req: Request, res: Response): Promise<void> => {
  try {
    const roleModels = await roleModelsService.getRoleModels();
    res.json({ data: roleModels });
  } catch (error) {
    res.status(500).json({ error: 'Internal server error' });
  }
};

export const getRoleModelById = async (req: Request, res: Response): Promise<void> => {
  try {
    const roleModel = await roleModelsService.getRoleModelById(req.params.id as string);
    if (!roleModel) {
      res.status(404).json({ error: 'Role Model not found' });
      return;
    }
    res.json({ data: roleModel });
  } catch (error) {
    res.status(500).json({ error: 'Internal server error' });
  }
};

// Admin
export const createRoleModel = async (req: Request, res: Response): Promise<void> => {
  try {
    const roleModel = await roleModelsService.createRoleModel(req.body);
    res.status(201).json({ data: roleModel });
  } catch (error) {
    res.status(400).json({ error: 'Failed to create role model' });
  }
};

export const updateRoleModel = async (req: Request, res: Response): Promise<void> => {
  try {
    const roleModel = await roleModelsService.updateRoleModel(req.params.id as string, req.body);
    res.json({ data: roleModel });
  } catch (error) {
    res.status(400).json({ error: 'Failed to update role model' });
  }
};

export const deleteRoleModel = async (req: Request, res: Response): Promise<void> => {
  try {
    await roleModelsService.deleteRoleModel(req.params.id as string);
    res.json({ message: 'Role Model deleted' });
  } catch (error) {
    res.status(400).json({ error: 'Failed to delete role model' });
  }
};

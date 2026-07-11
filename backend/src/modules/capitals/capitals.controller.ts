import { Response } from 'express';
import prisma from '../../config/prisma';
import { AuthRequest } from '../../middlewares/auth.middleware';

export const getCapitals = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const capitals = await prisma.capitalType.findMany({
      orderBy: { name: 'asc' }
    });
    res.json(capitals);
  } catch (error) {
    console.error('Error fetching capitals:', error);
    res.status(500).json({ error: 'Internal server error fetching capitals.' });
  }
};

export const createCapital = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { name, description, icon } = req.body;

    if (!name) {
      res.status(400).json({ error: 'Name is required.' });
      return;
    }

    const capital = await prisma.capitalType.create({
      data: {
        name,
        description,
        icon
      }
    });

    res.status(201).json(capital);
  } catch (error) {
    console.error('Error creating capital:', error);
    res.status(500).json({ error: 'Internal server error creating capital.' });
  }
};

export const updateCapital = async (req: any, res: Response) => {
  try {
    const id = req.params.id as string;
    const { name, description, icon } = req.body;

    const capital = await prisma.capitalType.update({
      where: { id },
      data: {
        name: name !== undefined ? name : undefined,
        description: description !== undefined ? description : undefined,
        icon: icon !== undefined ? icon : undefined,
      }
    });

    res.json(capital);
  } catch (error) {
    console.error('Error updating capital:', error);
    res.status(500).json({ error: 'Internal server error updating capital.' });
  }
};

export const deleteCapital = async (req: any, res: Response) => {
  try {
    const id = req.params.id as string;

    await prisma.capitalType.delete({
      where: { id }
    });

    res.json({ message: 'Capital deleted successfully.' });
  } catch (error) {
    console.error('Error deleting capital:', error);
    res.status(500).json({ error: 'Internal server error deleting capital.' });
  }
};

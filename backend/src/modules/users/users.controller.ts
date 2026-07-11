import { Response } from 'express';
import prisma from '../../config/prisma';
import { AuthRequest } from '../../middlewares/auth.middleware';

/**
 * Responsabilidade:
 * Este módulo gerencia as operações sobre o User e Profile.
 * Abrange tanto as rotas restritas ao próprio usuário (ex: getProfile, submitOnboarding),
 * quanto o CRUD administrativo (getUsers, updateUser, deleteUser) utilizado no painel de controle.
 */

/**
 * Retorna os dados do perfil do estudante.
 * Inclui também o mapeamento do array de Capitais, que detalha os pontos do usuário.
 */
export const getProfile = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const userId = req.user?.id;
    if (!userId) {
      res.status(401).json({ error: 'Unauthorized.' });
      return;
    }

    const user = await prisma.user.findUnique({
      where: { id: userId },
      select: {
        id: true,
        name: true,
        email: true,
        role: true,
        avatarUrl: true,
        location: true,
        profile: true,
        capitals: {
          include: {
            capitalType: true,
          },
        },
      },
    });

    if (!user) {
      res.status(404).json({ error: 'User not found.' });
      return;
    }

    // Map the response to the expected format
    const formattedCapitals = user.capitals.map((uc) => ({
      type: uc.capitalType.name,
      points: uc.currentPoints,
    }));

    const responseData = {
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
        role: user.role,
        avatarUrl: user.avatarUrl,
        location: user.location,
        createdAt: (user as any).createdAt,
      },
      profile: user.profile || null,
      capitals: formattedCapitals,
    };

    res.json(responseData);
  } catch (error) {
    console.error('Get profile error:', error);
    res.status(500).json({ error: 'Internal server error fetching profile.' });
  }
};

export const submitOnboarding = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const userId = req.user?.id;
    if (!userId) {
      res.status(401).json({ error: 'Unauthorized.' });
      return;
    }

    const {
      age,
      city,
      state,
      educationLevel,
      schoolType,
      interests,
      shortTermGoals,
      challenges,
      socioeconomicCtx,
    } = req.body;

    // Create or update the student profile
    const profile = await prisma.studentProfile.upsert({
      where: { userId },
      update: {
        age,
        city,
        state,
        educationLevel,
        schoolType,
        interests: interests || [],
        shortTermGoals: shortTermGoals || [],
        challenges: challenges || [],
        socioeconomicCtx: socioeconomicCtx || null,
      },
      create: {
        userId,
        age,
        city,
        state,
        educationLevel,
        schoolType,
        interests: interests || [],
        shortTermGoals: shortTermGoals || [],
        challenges: challenges || [],
        socioeconomicCtx: socioeconomicCtx || null,
      },
    });

    // Optionally update user's location based on city/state
    if (city && state) {
      await prisma.user.update({
        where: { id: userId },
        data: { location: `${city}, ${state}` },
      });
    }

    res.status(200).json({
      message: 'Onboarding completed successfully',
      profile,
    });
  } catch (error) {
    console.error('Onboarding error:', error);
    res.status(500).json({ error: 'Internal server error saving onboarding data.' });
  }
};

// Admin endpoints

export const getUsers = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const users = await prisma.user.findMany({
      select: {
        id: true,
        name: true,
        email: true,
        role: true,
        isActive: true,
        createdAt: true,
      },
      orderBy: { createdAt: 'desc' }
    });
    res.json(users);
  } catch (error) {
    console.error('Error fetching users:', error);
    res.status(500).json({ error: 'Internal server error fetching users.' });
  }
};

export const updateUser = async (req: any, res: Response) => {
  try {
    const id = req.params.id as string;
    const { role, isActive } = req.body;

    const user = await prisma.user.update({
      where: { id },
      data: {
        role: role !== undefined ? role : undefined,
        isActive: isActive !== undefined ? isActive : undefined,
      },
      select: {
        id: true,
        name: true,
        email: true,
        role: true,
        isActive: true,
      }
    });

    res.json(user);
  } catch (error) {
    console.error('Error updating user:', error);
    res.status(500).json({ error: 'Internal server error updating user.' });
  }
};

export const deleteUser = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const id = req.params.id as string;

    // Prevent deleting oneself
    if (req.user?.id === id) {
      res.status(400).json({ error: 'Cannot delete your own account.' });
      return;
    }

    await prisma.user.delete({
      where: { id }
    });

    res.json({ message: 'User deleted successfully.' });
  } catch (error) {
    console.error('Error deleting user:', error);
    res.status(500).json({ error: 'Internal server error deleting user.' });
  }
};

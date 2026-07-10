import { Response } from 'express';
import prisma from '../../config/prisma';
import { AuthRequest } from '../../middlewares/auth.middleware';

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

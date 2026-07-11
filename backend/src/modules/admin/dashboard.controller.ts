import { Request, Response } from 'express';
import prisma from '../../config/prisma';

export const getDashboardStats = async (req: Request, res: Response): Promise<void> => {
  try {
    const [
      totalUsers,
      activeUsers,
      adminUsers,
      totalOpportunities,
      totalMissions,
      totalResources,
      totalGuides,
      totalRoleModels
    ] = await Promise.all([
      prisma.user.count(),
      prisma.user.count({ where: { isActive: true } }),
      prisma.user.count({ where: { role: 'ADMIN' } }),
      prisma.opportunity.count(),
      prisma.mission.count(),
      prisma.resource.count(),
      prisma.guide.count(),
      prisma.roleModel.count()
    ]);

    res.json({
      totalUsers,
      activeUsers,
      adminUsers,
      totalOpportunities,
      totalMissions,
      totalResources,
      totalGuides,
      totalRoleModels
    });
  } catch (error) {
    console.error('Error fetching dashboard stats:', error);
    res.status(500).json({ error: 'Internal server error fetching dashboard stats.' });
  }
};

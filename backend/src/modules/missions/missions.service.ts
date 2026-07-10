import prisma from '../../config/prisma';

export class MissionsService {
  // Utility: Simple leveling logic
  private calculateLevel(points: number): number {
    return Math.floor(points / 100) + 1;
  }

  public async getUserMissions(userId: string) {
    const userMissions = await prisma.userMission.findMany({
      where: { userId },
      include: {
        mission: {
          include: {
            steps: { orderBy: { order: 'asc' } },
            rewards: { include: { capitalType: true } },
          },
        },
      },
      orderBy: { startedAt: 'desc' },
    });

    const completedSteps = await prisma.userMissionStep.findMany({
      where: { userId },
    });

    const completedStepIds = new Set(completedSteps.map((s) => s.stepId));

    return userMissions.map((um) => {
      const steps = um.mission.steps.map((step) => ({
        ...step,
        isCompleted: completedStepIds.has(step.id),
      }));

      const totalSteps = steps.length;
      const completedCount = steps.filter((s) => s.isCompleted).length;
      const progressPercentage = totalSteps === 0 ? 0 : Math.round((completedCount / totalSteps) * 100);

      return {
        id: um.id,
        userId: um.userId,
        missionId: um.missionId,
        status: um.status,
        startedAt: um.startedAt,
        completedAt: um.completedAt,
        mission: {
          id: um.mission.id,
          title: um.mission.title,
          description: um.mission.description,
          difficulty: um.mission.difficulty,
          rewards: um.mission.rewards,
          steps,
        },
        progress: {
          completedSteps: completedCount,
          totalSteps,
          percentage: progressPercentage,
        },
      };
    });
  }

  public async startMission(userId: string, missionId: string) {
    const mission = await prisma.mission.findUnique({ where: { id: missionId } });
    if (!mission) throw new Error('Mission not found');

    const existing = await prisma.userMission.findUnique({
      where: { userId_missionId: { userId, missionId } },
    });

    if (existing) throw new Error('Mission already started');

    return prisma.userMission.create({
      data: {
        userId,
        missionId,
        status: 'IN_PROGRESS',
      },
    });
  }

  public async completeStep(userId: string, missionId: string, stepId: string) {
    const userMission = await prisma.userMission.findUnique({
      where: { userId_missionId: { userId, missionId } },
    });

    if (!userMission) throw new Error('Mission not started');

    const existingStep = await prisma.userMissionStep.findUnique({
      where: { userId_stepId: { userId, stepId } },
    });

    if (existingStep) throw new Error('Step already completed');

    return prisma.userMissionStep.create({
      data: {
        userId,
        stepId,
      },
    });
  }

  public async completeMission(userId: string, missionId: string) {
    // Start an interactive transaction to ensure gamification consistency
    return prisma.$transaction(async (tx) => {
      // 1. Validate UserMission
      const userMission = await tx.userMission.findUnique({
        where: { userId_missionId: { userId, missionId } },
      });

      if (!userMission) throw new Error('Mission not started');
      if (userMission.status === 'COMPLETED') throw new Error('Mission already completed');

      // 2. Validate all steps are completed
      const mission = await tx.mission.findUnique({
        where: { id: missionId },
        include: {
          steps: true,
          rewards: {
            include: { capitalType: true },
          },
        },
      });

      if (!mission) throw new Error('Mission not found');

      const completedStepsCount = await tx.userMissionStep.count({
        where: {
          userId,
          stepId: { in: mission.steps.map((s) => s.id) },
        },
      });

      if (completedStepsCount < mission.steps.length) {
        throw new Error('Not all steps are completed yet');
      }

      // 3. Mark Mission as COMPLETED
      await tx.userMission.update({
        where: { id: userMission.id },
        data: {
          status: 'COMPLETED',
          completedAt: new Date(),
        },
      });

      // 4. Grant Rewards & Update Capitals
      for (const reward of mission.rewards) {
        // Find existing capital for the user
        let userCap = await tx.userCapital.findUnique({
          where: {
            userId_capitalTypeId: { userId, capitalTypeId: reward.capitalTypeId },
          },
        });

        if (!userCap) {
          // Fallback if not initialized
          userCap = await tx.userCapital.create({
            data: {
              userId,
              capitalTypeId: reward.capitalTypeId,
              level: 1,
              currentPoints: 0,
            },
          });
        }

        const newPoints = userCap.currentPoints + reward.points;
        const newLevel = this.calculateLevel(newPoints);

        await tx.userCapital.update({
          where: { id: userCap.id },
          data: {
            currentPoints: newPoints,
            level: newLevel,
          },
        });

        // 5. Register CapitalHistory
        await tx.capitalHistory.create({
          data: {
            userId,
            capitalTypeId: reward.capitalTypeId,
            pointsGained: reward.points,
            reason: `Conclusão da missão: ${mission.title}`,
          },
        });
      }

      // 6. Create Notification
      await tx.notification.create({
        data: {
          userId,
          type: 'MISSION_UPDATE',
          title: 'Missão Concluída! 🚀',
          message: `Você completou a missão "${mission.title}" e resgatou suas recompensas!`,
        },
      });

      return {
        message: 'Mission completed and rewards granted',
        mission,
      };
    });
  }
}

export const missionsService = new MissionsService();

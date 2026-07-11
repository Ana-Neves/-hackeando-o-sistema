import { Request, Response } from 'express';
import prisma from '../../config/prisma';
import { AuthRequest } from '../../middlewares/auth.middleware';
import { missionsService } from './missions.service';

/**
 * Responsabilidade:
 * Orquestrar as rotas do ciclo de vida das Missões (Mission).
 * Inclui a listagem para o usuário, controle de progresso local (startMission, completeStep)
 * e o gerenciamento administrativo do catálogo de Missões e suas recompensas (CRUD).
 */

// --- STUDENT ENDPOINTS ---

/**
 * Retorna a lista completa de Missões disponíveis no banco.
 * As missões englobam todas as "steps" sequenciais e "rewards" do Capital associado.
 */
export const getMissions = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const missions = await prisma.mission.findMany({
      include: {
        steps: { orderBy: { order: 'asc' } },
        rewards: { include: { capitalType: true } },
      },
    });
    res.json({ data: missions });
  } catch (error) {
    console.error('Error fetching missions:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};

export const getUserMissions = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const userId = req.user?.id;
    if (!userId) {
      res.status(401).json({ error: 'Unauthorized' });
      return;
    }
    const data = await missionsService.getUserMissions(userId);
    res.json({ data });
  } catch (error) {
    console.error('Error fetching user missions:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};

export const getMissionById = async (req: Request, res: Response): Promise<void> => {
  try {
    const id = req.params.id as string;
    const mission = await prisma.mission.findUnique({
      where: { id },
      include: {
        steps: { orderBy: { order: 'asc' } },
        rewards: { include: { capitalType: true } },
      },
    });

    if (!mission) {
      res.status(404).json({ error: 'Mission not found' });
      return;
    }

    res.json({ data: mission });
  } catch (error) {
    console.error('Error fetching mission by ID:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};

export const startMission = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const userId = req.user?.id;
    const missionId = req.params.id as string;

    if (!userId) {
      res.status(401).json({ error: 'Unauthorized' });
      return;
    }

    const userMission = await missionsService.startMission(userId, missionId);
    res.status(201).json({ message: 'Mission started successfully', data: userMission });
  } catch (error: any) {
    if (error.message === 'Mission already started' || error.message === 'Mission not found') {
      res.status(400).json({ error: error.message });
      return;
    }
    console.error('Error starting mission:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};

export const completeStep = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const userId = req.user?.id;
    const missionId = req.params.id as string;
    const stepId = req.params.stepId as string;

    if (!userId) {
      res.status(401).json({ error: 'Unauthorized' });
      return;
    }

    const step = await missionsService.completeStep(userId, missionId, stepId);
    res.status(200).json({ message: 'Step completed successfully', data: step });
  } catch (error: any) {
    if (error.message.includes('already') || error.message.includes('not started')) {
      res.status(400).json({ error: error.message });
      return;
    }
    console.error('Error completing step:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};

export const completeMission = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const userId = req.user?.id;
    const missionId = req.params.id as string;

    if (!userId) {
      res.status(401).json({ error: 'Unauthorized' });
      return;
    }

    const result = await missionsService.completeMission(userId, missionId);
    res.status(200).json(result);
  } catch (error: any) {
    if (error.message.includes('completed') || error.message.includes('not started') || error.message.includes('not found')) {
      res.status(400).json({ error: error.message });
      return;
    }
    console.error('Error completing mission:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};

// --- ADMIN ENDPOINTS ---

export const createMission = async (req: Request, res: Response): Promise<void> => {
  try {
    const { title, description, difficulty, steps, rewards } = req.body;

    // Convert capitalType names to IDs for rewards
    let formattedRewards: any[] = [];
    if (rewards && Array.isArray(rewards)) {
      const capitalTypes = await prisma.capitalType.findMany({
        where: { name: { in: rewards.map((r) => r.capital.toUpperCase()) } },
      });
      
      formattedRewards = rewards.map((r) => {
        const ct = capitalTypes.find((c) => c.name === r.capital.toUpperCase());
        if (!ct) throw new Error(`CapitalType ${r.capital} not found`);
        return {
          capitalTypeId: ct.id,
          points: r.points,
        };
      });
    }

    const mission = await prisma.mission.create({
      data: {
        title,
        description,
        difficulty,
        steps: {
          create: steps.map((s: any, index: number) => ({
            title: s.title,
            description: s.description,
            order: index + 1,
          })),
        },
        rewards: {
          create: formattedRewards,
        },
      },
      include: { steps: true, rewards: true },
    });

    res.status(201).json({ message: 'Mission created successfully', data: mission });
  } catch (error: any) {
    console.error('Error creating mission:', error);
    res.status(400).json({ error: error.message || 'Internal server error' });
  }
};

export const updateMission = async (req: Request, res: Response): Promise<void> => {
  try {
    const id = req.params.id as string;
    const { title, description, difficulty } = req.body;
    // For simplicity, updating nested steps/rewards requires full deletion/recreation in a real app
    // Here we just update the root properties for demonstration
    const mission = await prisma.mission.update({
      where: { id },
      data: { title, description, difficulty },
    });

    res.json({ message: 'Mission updated successfully', data: mission });
  } catch (error) {
    console.error('Error updating mission:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};

export const deleteMission = async (req: Request, res: Response): Promise<void> => {
  try {
    const id = req.params.id as string;
    
    await prisma.$transaction([
      prisma.userMissionStep.deleteMany({ where: { missionStep: { missionId: id } } }),
      prisma.missionStep.deleteMany({ where: { missionId: id } }),
      prisma.missionReward.deleteMany({ where: { missionId: id } }),
      prisma.userMission.deleteMany({ where: { missionId: id } }),
      prisma.mission.delete({ where: { id } }),
    ]);

    res.json({ message: 'Mission deleted successfully' });
  } catch (error) {
    console.error('Error deleting mission:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};

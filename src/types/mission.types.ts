import { Capital } from './user.types';

export interface MissionStep {
  id: string;
  missionId: string;
  order: number;
  title: string;
  description: string;
  isCompleted?: boolean; // Added dynamically by the backend for user missions
}

export interface MissionReward {
  id: string;
  missionId: string;
  capitalTypeId: string;
  points: number;
  capitalType?: Capital;
}

export interface Mission {
  id: string;
  title: string;
  description: string;
  difficulty: 'EASY' | 'MEDIUM' | 'HARD';
  steps: MissionStep[];
  rewards: MissionReward[];
}

export interface MissionProgress {
  completedSteps: number;
  totalSteps: number;
  percentage: number;
}

export interface UserMission {
  id: string;
  userId: string;
  missionId: string;
  status: 'IN_PROGRESS' | 'COMPLETED';
  startedAt: string;
  completedAt: string | null;
  mission: Mission;
  progress: MissionProgress;
}

import { api } from './api';
import { UserMission, Mission } from '../types/mission.types';

export const missionService = {
  getAvailableMissions: async (): Promise<Mission[]> => {
    const response = await api.get('/missions');
    return response.data.data;
  },

  getMyMissions: async (): Promise<UserMission[]> => {
    const response = await api.get('/missions/me');
    return response.data.data;
  },

  startMission: async (missionId: string): Promise<UserMission> => {
    const response = await api.post(`/missions/${missionId}/start`);
    return response.data.data;
  },

  completeMissionStep: async (missionId: string, stepId: string): Promise<void> => {
    const response = await api.post(`/missions/${missionId}/steps/${stepId}/complete`);
    return response.data.data;
  },

  completeMission: async (missionId: string): Promise<any> => {
    const response = await api.post(`/missions/${missionId}/complete`);
    return response.data;
  }
};

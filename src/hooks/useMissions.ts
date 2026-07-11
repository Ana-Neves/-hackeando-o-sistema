import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { missionService } from '../services/mission.service';

export function useAvailableMissions() {
  return useQuery({
    queryKey: ['missions', 'available'],
    queryFn: missionService.getAvailableMissions,
  });
}

export function useMyMissions() {
  return useQuery({
    queryKey: ['missions', 'my'],
    queryFn: missionService.getMyMissions,
  });
}

export function useStartMission() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (missionId: string) => missionService.startMission(missionId),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['missions', 'my'] });
      queryClient.invalidateQueries({ queryKey: ['missions', 'available'] });
      queryClient.invalidateQueries({ queryKey: ['auth', 'me'] });
    },
  });
}

export function useCompleteMissionStep() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ missionId, stepId }: { missionId: string; stepId: string }) => 
      missionService.completeMissionStep(missionId, stepId),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['missions', 'my'] });
    },
  });
}

export function useCompleteMission() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (missionId: string) => missionService.completeMission(missionId),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['missions', 'my'] });
      // Completing a mission updates capitals, so we should invalidate auth profile
      queryClient.invalidateQueries({ queryKey: ['auth', 'me'] });
    },
  });
}

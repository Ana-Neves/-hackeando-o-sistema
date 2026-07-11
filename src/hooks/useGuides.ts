import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { guideService } from '../services/guide.service';

export function useGuides(filters: { search?: string; category?: string } = {}) {
  return useQuery({
    queryKey: ['guides', filters],
    queryFn: () => guideService.getGuides(filters),
    staleTime: 1000 * 60 * 60, // 1 hour
  });
}

export function useGuide(id: string) {
  return useQuery({
    queryKey: ['guides', id],
    queryFn: () => guideService.getGuideById(id),
    staleTime: 1000 * 60 * 60, // 1 hour
    enabled: !!id,
  });
}

export function useCompletedGuides() {
  return useQuery({
    queryKey: ['guides', 'completed'],
    queryFn: guideService.getCompletedGuides,
  });
}

export function useMarkGuideCompleted() {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: (id: string) => guideService.markAsCompleted(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['guides', 'completed'] });
    },
  });
}

import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { resourceService, ResourceFilters } from '../services/resource.service';

export function useResources(filters: ResourceFilters = {}) {
  return useQuery({
    queryKey: ['resources', filters],
    queryFn: () => resourceService.getResources(filters),
    staleTime: 1000 * 60 * 60, // 1 hour
  });
}

export function useResource(id: string) {
  return useQuery({
    queryKey: ['resources', id],
    queryFn: () => resourceService.getResourceById(id),
    staleTime: 1000 * 60 * 60, // 1 hour
    enabled: !!id,
  });
}

export function useSavedResources() {
  return useQuery({
    queryKey: ['resources', 'saved'],
    queryFn: resourceService.getSavedResources,
  });
}

export function useSaveResource() {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: (id: string) => resourceService.saveResource(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['resources', 'saved'] });
    },
  });
}

export function useRemoveSavedResource() {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: (id: string) => resourceService.removeSavedResource(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['resources', 'saved'] });
    },
  });
}

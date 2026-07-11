import { useQuery } from '@tanstack/react-query';
import { roleModelService } from '../services/roleModel.service';

export function useRoleModels() {
  return useQuery({
    queryKey: ['role-models'],
    queryFn: () => roleModelService.getRoleModels(),
    staleTime: 1000 * 60 * 60, // 1 hour (role models rarely change)
  });
}

export function useRoleModel(id: string) {
  return useQuery({
    queryKey: ['role-models', id],
    queryFn: () => roleModelService.getRoleModelById(id),
    enabled: !!id,
    staleTime: 1000 * 60 * 60,
  });
}

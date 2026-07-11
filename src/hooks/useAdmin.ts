import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { adminService } from '../services/admin.service';
import { toast } from 'sonner';

/**
 * Responsabilidade:
 * Centralizar os React Query Hooks (queries e mutations) utilizados nas telas do painel administrativo.
 * Abstrai a comunicação assíncrona, faz invalidação inteligente do cache global da aplicação e 
 * exibe toasts automáticos de sucesso ou erro.
 */

export const useAdminDashboardStats = () => {
  return useQuery({
    queryKey: ['adminDashboardStats'],
    queryFn: adminService.getDashboardStats,
  });
};

export const useAdminUsers = () => {
  const queryClient = useQueryClient();

  const usersQuery = useQuery({
    queryKey: ['adminUsers'],
    queryFn: adminService.getAdminUsers,
  });

  const updateUserMutation = useMutation({
    mutationFn: ({ id, payload }: { id: string; payload: any }) => adminService.updateAdminUser(id, payload),
    onSuccess: () => {
      toast.success('Usuário atualizado com sucesso!');
      queryClient.invalidateQueries({ queryKey: ['adminUsers'] });
    },
    onError: () => {
      toast.error('Erro ao atualizar usuário.');
    },
  });

  const deleteUserMutation = useMutation({
    mutationFn: (id: string) => adminService.deleteAdminUser(id),
    onSuccess: () => {
      toast.success('Usuário excluído com sucesso!');
      queryClient.invalidateQueries({ queryKey: ['adminUsers'] });
    },
    onError: () => {
      toast.error('Erro ao excluir usuário.');
    },
  });

  return {
    usersQuery,
    updateUser: updateUserMutation.mutateAsync,
    deleteUser: deleteUserMutation.mutateAsync,
  };
};

export const useAdminCapitals = () => {
  const queryClient = useQueryClient();

  const capitalsQuery = useQuery({
    queryKey: ['adminCapitals'],
    queryFn: adminService.getAdminCapitals,
  });

  const createCapitalMutation = useMutation({
    mutationFn: (payload: any) => adminService.createCapital(payload),
    onSuccess: () => {
      toast.success('Capital criado com sucesso!');
      queryClient.invalidateQueries({ queryKey: ['adminCapitals'] });
    },
    onError: () => {
      toast.error('Erro ao criar capital.');
    },
  });

  const updateCapitalMutation = useMutation({
    mutationFn: ({ id, payload }: { id: string; payload: any }) => adminService.updateCapital(id, payload),
    onSuccess: () => {
      toast.success('Capital atualizado com sucesso!');
      queryClient.invalidateQueries({ queryKey: ['adminCapitals'] });
    },
    onError: () => {
      toast.error('Erro ao atualizar capital.');
    },
  });

  const deleteCapitalMutation = useMutation({
    mutationFn: (id: string) => adminService.deleteCapital(id),
    onSuccess: () => {
      toast.success('Capital excluído com sucesso!');
      queryClient.invalidateQueries({ queryKey: ['adminCapitals'] });
    },
    onError: () => {
      toast.error('Erro ao excluir capital.');
    },
  });

  return {
    capitalsQuery,
    createCapital: createCapitalMutation.mutateAsync,
    updateCapital: updateCapitalMutation.mutateAsync,
    deleteCapital: deleteCapitalMutation.mutateAsync,
  };
};

/**
 * Hook Mutation Genérico:
 * Utilizado por componentes como AdminCulture, AdminMissions, etc.
 * Após o sucesso, invalida automaticamente a lista baseando-se no `queryKeyName`
 * fornecido, garantindo que a UI se atualize com os dados do PostgreSQL.
 */
export const useAdminEntity = <T>(endpoint: string, queryKeyName: string) => {
  const queryClient = useQueryClient();

  const createMutation = useMutation({
    mutationFn: (payload: any) => adminService.createEntity<T>(endpoint, payload),
    onSuccess: () => {
      toast.success('Registro criado com sucesso!');
      queryClient.invalidateQueries({ queryKey: [queryKeyName] });
    },
    onError: () => {
      toast.error('Erro ao criar registro.');
    },
  });

  const updateMutation = useMutation({
    mutationFn: ({ id, payload }: { id: string; payload: any }) => adminService.updateEntity<T>(endpoint, id, payload),
    onSuccess: () => {
      toast.success('Registro atualizado com sucesso!');
      queryClient.invalidateQueries({ queryKey: [queryKeyName] });
    },
    onError: () => {
      toast.error('Erro ao atualizar registro.');
    },
  });

  const deleteMutation = useMutation({
    mutationFn: (id: string) => adminService.deleteEntity(endpoint, id),
    onSuccess: () => {
      toast.success('Registro excluído com sucesso!');
      queryClient.invalidateQueries({ queryKey: [queryKeyName] });
    },
    onError: () => {
      toast.error('Erro ao excluir registro.');
    },
  });

  return {
    createEntity: createMutation.mutateAsync,
    updateEntity: updateMutation.mutateAsync,
    deleteEntity: deleteMutation.mutateAsync,
  };
};

export const useAdminQuery = <T>(endpoint: string, queryKeyName: string) => {
  return useQuery({
    queryKey: [queryKeyName],
    queryFn: () => adminService.getEntities<T>(endpoint),
  });
};

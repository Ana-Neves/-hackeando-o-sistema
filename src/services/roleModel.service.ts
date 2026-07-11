import { api } from './api';
import { RoleModel } from '../types/roleModel.types';

export const roleModelService = {
  getRoleModels: async (): Promise<RoleModel[]> => {
    const response = await api.get('/role-models');
    return response.data.data;
  },

  getRoleModelById: async (id: string): Promise<RoleModel> => {
    const response = await api.get(`/role-models/${id}`);
    return response.data.data;
  }
};

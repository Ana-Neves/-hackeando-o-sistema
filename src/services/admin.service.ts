import { api } from './api';
import { DashboardStats, AdminUser, AdminCapital } from '../types/admin.types';

/**
 * Responsabilidade:
 * Camada de comunicação (Axios) estrita para as rotas HTTP restritas ao painel administrativo.
 * Define o contrato das requisições, endpoints consumidos e mapeia os formatos de retorno esperados.
 * Não deve armazenar estado.
 */
export const adminService = {
  // Dashboard
  getDashboardStats: async (): Promise<DashboardStats> => {
    const { data } = await api.get<DashboardStats>('/admin/dashboard/stats');
    return data;
  },

  // Users
  getAdminUsers: async (): Promise<AdminUser[]> => {
    const { data } = await api.get<AdminUser[]>('/admin/users');
    return data;
  },

  updateAdminUser: async (id: string, payload: Partial<AdminUser>): Promise<AdminUser> => {
    const { data } = await api.put<AdminUser>(`/admin/users/${id}`, payload);
    return data;
  },

  deleteAdminUser: async (id: string): Promise<void> => {
    await api.delete(`/admin/users/${id}`);
  },

  // Capitals
  getAdminCapitals: async (): Promise<AdminCapital[]> => {
    const { data } = await api.get<AdminCapital[]>('/admin/capitals');
    return data;
  },

  createCapital: async (payload: Partial<AdminCapital>): Promise<AdminCapital> => {
    const { data } = await api.post<AdminCapital>('/admin/capitals', payload);
    return data;
  },

  updateCapital: async (id: string, payload: Partial<AdminCapital>): Promise<AdminCapital> => {
    const { data } = await api.put<AdminCapital>(`/admin/capitals/${id}`, payload);
    return data;
  },

  deleteCapital: async (id: string): Promise<void> => {
    await api.delete(`/admin/capitals/${id}`);
  },

  // Generic Admin CRUD operations for other entities
  getEntities: async <T>(endpoint: string): Promise<T[]> => {
    const { data } = await api.get<T[]>(`/admin/${endpoint}`);
    return data;
  },

  createEntity: async <T>(endpoint: string, payload: any): Promise<T> => {
    const { data } = await api.post<T>(`/admin/${endpoint}`, payload);
    return data;
  },

  updateEntity: async <T>(endpoint: string, id: string, payload: any): Promise<T> => {
    const { data } = await api.put<T>(`/admin/${endpoint}/${id}`, payload);
    return data;
  },

  deleteEntity: async (endpoint: string, id: string): Promise<void> => {
    await api.delete(`/admin/${endpoint}/${id}`);
  }
};


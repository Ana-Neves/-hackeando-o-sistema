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
    const { data } = await api.get<any>('/admin/users');
    return Array.isArray(data?.data) ? data.data : data;
  },

  updateAdminUser: async (id: string, payload: Partial<AdminUser>): Promise<AdminUser> => {
    const { data } = await api.put<any>(`/admin/users/${id}`, payload);
    return data?.data || data;
  },

  deleteAdminUser: async (id: string): Promise<void> => {
    await api.delete(`/admin/users/${id}`);
  },

  // Capitals
  getAdminCapitals: async (): Promise<AdminCapital[]> => {
    const { data } = await api.get<any>('/admin/capitals');
    return Array.isArray(data?.data) ? data.data : data;
  },

  createCapital: async (payload: Partial<AdminCapital>): Promise<AdminCapital> => {
    const { data } = await api.post<any>('/admin/capitals', payload);
    return data?.data || data;
  },

  updateCapital: async (id: string, payload: Partial<AdminCapital>): Promise<AdminCapital> => {
    const { data } = await api.put<any>(`/admin/capitals/${id}`, payload);
    return data?.data || data;
  },

  deleteCapital: async (id: string): Promise<void> => {
    await api.delete(`/admin/capitals/${id}`);
  },

  // Generic Admin CRUD operations for other entities
  getEntities: async <T>(endpoint: string): Promise<T[]> => {
    const url = endpoint === 'opportunities' ? `/${endpoint}` : `/admin/${endpoint}`;
    const { data } = await api.get<any>(url);
    return Array.isArray(data?.data) ? data.data : data;
  },

  createEntity: async <T>(endpoint: string, payload: any): Promise<T> => {
    const url = endpoint === 'opportunities' ? `/${endpoint}` : `/admin/${endpoint}`;
    const { data } = await api.post<any>(url, payload);
    return data?.data || data;
  },

  updateEntity: async <T>(endpoint: string, id: string, payload: any): Promise<T> => {
    const url = endpoint === 'opportunities' ? `/${endpoint}` : `/admin/${endpoint}`;
    const { data } = await api.put<any>(`${url}/${id}`, payload);
    return data?.data || data;
  },

  deleteEntity: async (endpoint: string, id: string): Promise<void> => {
    const url = endpoint === 'opportunities' ? `/${endpoint}` : `/admin/${endpoint}`;
    await api.delete(`${url}/${id}`);
  }
};


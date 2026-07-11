import { api } from './api';
import { Guide } from '../types/guide.types';

export const guideService = {
  getGuides: async (filters: { search?: string; category?: string } = {}) => {
    const params = new URLSearchParams();
    if (filters.search) params.append('search', filters.search);
    if (filters.category) params.append('category', filters.category);
    
    const { data } = await api.get<{ data: Guide[] }>(`/guides?${params.toString()}`);
    return data.data;
  },

  getGuideById: async (id: string) => {
    const { data } = await api.get<{ data: Guide }>(`/guides/${id}`);
    return data.data;
  },

  getCompletedGuides: async () => {
    const { data } = await api.get<{ data: Guide[] }>('/guides/completed');
    return data.data;
  },

  markAsCompleted: async (id: string) => {
    const { data } = await api.post<{ message: string }>(`/guides/${id}/complete`);
    return data;
  }
};

import { api } from './api';
import { Resource, ResourceType } from '../types/resource.types';

export interface ResourceFilters {
  type?: ResourceType;
  category?: string;
  state?: string;
  search?: string;
  featured?: boolean;
  online?: boolean;
}

export const resourceService = {
  getResources: async (filters: ResourceFilters = {}) => {
    const params = new URLSearchParams();
    if (filters.type) params.append('type', filters.type);
    if (filters.category) params.append('category', filters.category);
    if (filters.state) params.append('state', filters.state);
    if (filters.search) params.append('search', filters.search);
    if (filters.featured !== undefined) params.append('featured', String(filters.featured));
    if (filters.online !== undefined) params.append('online', String(filters.online));

    const { data } = await api.get<{ data: Resource[] }>(`/resources?${params.toString()}`);
    return data.data;
  },

  getResourceById: async (id: string) => {
    const { data } = await api.get<{ data: Resource }>(`/resources/${id}`);
    return data.data;
  },

  getSavedResources: async () => {
    const { data } = await api.get<{ data: Resource[] }>('/resources/saved');
    return data.data;
  },

  saveResource: async (id: string) => {
    const { data } = await api.post<{ message: string }>(`/resources/${id}/save`);
    return data;
  },

  removeSavedResource: async (id: string) => {
    const { data } = await api.delete<{ message: string }>(`/resources/${id}/save`);
    return data;
  }
};

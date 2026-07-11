import { api } from './api';
import { Opportunity, OpportunityFilters, PaginatedResponse, RecommendedOpportunity } from '../types/opportunity.types';

/**
 * Responsabilidade:
 * Centralizar a comunicação de rede (Axios) com a API para todo o ecossistema de Oportunidades.
 * Mapeia filtros, conversão de paginação URLSearchParams e as chamadas
 * de salvar/remover favoritos pelo estudante.
 */
export const opportunityService = {
  async getOpportunities(filters?: OpportunityFilters): Promise<PaginatedResponse<Opportunity>> {
    const params = new URLSearchParams();
    
    if (filters) {
      Object.entries(filters).forEach(([key, value]) => {
        if (value !== undefined && value !== null && value !== '') {
          params.append(key, value.toString());
        }
      });
    }
    
    const response = await api.get<PaginatedResponse<Opportunity>>('/opportunities', { params });
    return response.data;
  },

  async getRecommendedOpportunities(): Promise<RecommendedOpportunity[]> {
    const response = await api.get<{ data: RecommendedOpportunity[] }>('/opportunities/recommended');
    return response.data.data;
  },

  async getOpportunityById(id: string): Promise<Opportunity> {
    const response = await api.get<{ data: Opportunity }>(`/opportunities/${id}`);
    return response.data.data;
  },

  async getSavedOpportunities(): Promise<Opportunity[]> {
    const response = await api.get<{ data: Opportunity[] }>('/opportunities/saved');
    return response.data.data;
  },

  async saveOpportunity(id: string): Promise<void> {
    await api.post(`/opportunities/${id}/save`);
  },

  async removeSavedOpportunity(id: string): Promise<void> {
    await api.delete(`/opportunities/${id}/save`);
  }
};

import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { opportunityService } from '../services/opportunity.service';
import { OpportunityFilters } from '../types/opportunity.types';

export const useOpportunities = (filters?: OpportunityFilters) => {
  return useQuery({
    queryKey: ['opportunities', filters],
    queryFn: () => opportunityService.getOpportunities(filters),
  });
};

export const useRecommendedOpportunities = () => {
  return useQuery({
    queryKey: ['opportunities', 'recommended'],
    queryFn: () => opportunityService.getRecommendedOpportunities(),
  });
};

export const useOpportunity = (id: string) => {
  return useQuery({
    queryKey: ['opportunity', id],
    queryFn: () => opportunityService.getOpportunityById(id),
    enabled: !!id,
  });
};

export const useSavedOpportunities = () => {
  return useQuery({
    queryKey: ['opportunities', 'saved'],
    queryFn: () => opportunityService.getSavedOpportunities(),
  });
};

export const useSaveOpportunity = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (id: string) => opportunityService.saveOpportunity(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['opportunities', 'saved'] });
    },
  });
};

export const useRemoveSavedOpportunity = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (id: string) => opportunityService.removeSavedOpportunity(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['opportunities', 'saved'] });
    },
  });
};

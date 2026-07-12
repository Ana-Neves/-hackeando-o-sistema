export interface Opportunity {
  id: string;
  title: string;
  provider: string;
  category: string;
  description: string;
  fullDescription?: string;
  isRemote: boolean;
  city?: string;
  state?: string;
  targetInterests: string[];
  targetEducation: string[];
  requirements: string[];
  deadline?: string;
  relatedCapitals: string[];
  externalUrl?: string;
}

export interface RecommendedOpportunity {
  opportunity: Opportunity;
  compatibilityScore: number;
  factors: string[];
}

export interface OpportunityFilters {
  page?: number;
  limit?: number;
  category?: string;
  provider?: string;
  state?: string;
  city?: string;
  isRemote?: boolean;
  capital?: string;
  search?: string;
}

export interface PaginatedResponse<T> {
  data: T[];
  meta: {
    total: number;
    page: number;
    limit: number;
    totalPages: number;
  };
}

export interface CapitalType {
  id: string;
  name: string;
  description?: string | null;
}

export type ResourceType = 'CULTURAL' | 'EMOTIONAL';

export interface ResourceCapital {
  id: string;
  resourceId: string;
  capitalTypeId: string;
  capitalType: CapitalType;
}

export interface Resource {
  id: string;
  type: ResourceType;
  title: string;
  category: string;
  description: string;
  fullDescription?: string | null;
  state?: string | null;
  city?: string | null;
  whoCan?: string | null;
  access?: string | null;
  link?: string | null;
  image?: string | null;
  startDate?: string | null;
  endDate?: string | null;
  featured: boolean;
  online: boolean;
  order?: number | null;
  howToParticipate?: string | null;
  tags: string[];
  
  relatedCapitals?: ResourceCapital[];
}

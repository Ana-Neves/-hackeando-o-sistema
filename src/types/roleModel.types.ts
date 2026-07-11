import { Capital } from './user.types';
import { Opportunity } from './opportunity.types';

export interface RoleModelCapital {
  id: string;
  roleModelId: string;
  capitalTypeId: string;
  capitalType: Capital;
}

export interface RoleModelOpportunity {
  id: string;
  roleModelId: string;
  opportunityId: string;
  opportunity: Opportunity;
}

export interface RoleModel {
  id: string;
  name: string;
  trajectory: string;
  quote: string;
  story: string;
  locationLat?: number | null;
  locationLng?: number | null;
  avatarUrl?: string | null;

  category?: string | null;
  featured: boolean;
  order?: number | null;

  background?: string | null;
  challenges?: string | null;

  relatedCapitals?: RoleModelCapital[];
  opportunitiesHelped?: RoleModelOpportunity[];
}

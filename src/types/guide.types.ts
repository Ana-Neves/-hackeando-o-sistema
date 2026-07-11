import { Capital } from './user.types';
import { Opportunity } from './opportunity.types';

export interface GuideStep {
  id: string;
  guideId: string;
  order: number;
  text: string;
}

export interface GuideDocument {
  id: string;
  guideId: string;
  order?: number;
  text: string;
}

export interface GuideCapital {
  id: string;
  guideId: string;
  capitalTypeId: string;
  capitalType: Capital;
}

export interface GuideOpportunity {
  id: string;
  guideId: string;
  opportunityId: string;
  opportunity: Opportunity;
}

export interface Guide {
  id: string;
  title: string;
  category: string;
  description: string;
  whatIs?: string;
  whoCan?: string;
  icon?: string;
  color?: string;
  featured: boolean;
  order?: number;
  
  steps?: GuideStep[];
  documents?: GuideDocument[];
  relatedCapitals?: GuideCapital[];
  opportunities?: GuideOpportunity[];
}

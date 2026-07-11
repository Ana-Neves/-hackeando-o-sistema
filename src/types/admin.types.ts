import { User } from './user.types';
import { CapitalType } from './resource.types';

export interface DashboardStats {
  totalUsers: number;
  activeUsers: number;
  adminUsers: number;
  totalOpportunities: number;
  totalMissions: number;
  totalResources: number;
  totalGuides: number;
  totalRoleModels: number;
}

export interface AdminUser extends User {
  isActive: boolean;
  createdAt: string;
}

export interface AdminCapital extends CapitalType {
  // same fields as CapitalType essentially
}

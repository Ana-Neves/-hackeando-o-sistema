import { api } from './api';
import { OnboardingRequest, User, StudentProfile, UserCapital } from '../types/user.types';

export const userService = {
  async submitOnboarding(data: OnboardingRequest): Promise<{ profile: StudentProfile }> {
    const response = await api.post<{ message: string; profile: StudentProfile }>('/users/onboarding', data);
    return { profile: response.data.profile };
  },

  async getProfile(): Promise<User> {
    const response = await api.get<{ user: User; profile: StudentProfile; capitals: UserCapital[] }>('/users/profile');
    const { user, profile, capitals } = response.data;
    return {
      ...user,
      profile,
      capitals,
    };
  }
};

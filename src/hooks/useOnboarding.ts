import { useMutation } from '@tanstack/react-query';
import { userService } from '../services/user.service';
import { OnboardingRequest, StudentProfile } from '../types/user.types';

export const useOnboarding = () => {
  return useMutation<{ profile: StudentProfile }, Error, OnboardingRequest>({
    mutationFn: (data: OnboardingRequest) => userService.submitOnboarding(data),
  });
};

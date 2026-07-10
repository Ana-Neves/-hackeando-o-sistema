import { useQuery } from '@tanstack/react-query';
import { userService } from '../services/user.service';
import { User } from '../types/user.types';

export const useProfile = () => {
  return useQuery<User, Error>({
    queryKey: ['profile'],
    queryFn: () => userService.getProfile(),
    staleTime: 5 * 60 * 1000, // 5 minutes
    retry: 1,
  });
};

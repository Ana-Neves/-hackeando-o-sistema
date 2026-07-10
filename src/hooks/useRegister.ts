import { useMutation } from '@tanstack/react-query';
import { useAuth } from '../context/AuthContext';
import { RegisterRequest, RegisterResponse } from '../types/auth.types';

export const useRegister = () => {
  const { register } = useAuth();
  return useMutation<RegisterResponse, Error, RegisterRequest>({
    mutationFn: (data: RegisterRequest) => register(data),
  });
};

import { useMutation } from '@tanstack/react-query';
import { useAuth } from '../context/AuthContext';
import { LoginRequest, LoginResponse } from '../types/auth.types';

export const useLogin = () => {
  const { login } = useAuth();
  return useMutation<LoginResponse, Error, LoginRequest>({
    mutationFn: (data: LoginRequest) => login(data),
  });
};

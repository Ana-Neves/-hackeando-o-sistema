import axios from 'axios';
import { getToken, removeToken } from '../utils/token';

export const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:8000/api/v1',
  headers: {
    'Content-Type': 'application/json',
  },
});

// Interceptor to inject token
api.interceptors.request.use((config) => {
  const token = getToken();
  console.log('[API Interceptor] Token recuperado do localStorage:', token ? token.substring(0, 10) + '...' : 'NENHUM TOKEN ENCONTRADO');
  
  if (token && config.headers) {
    config.headers.Authorization = `Bearer ${token}`;
    console.log('[API Interceptor] Cabeçalho Authorization enviado:', config.headers.Authorization.substring(0, 20) + '...');
  }
  return config;
});

// Interceptor to handle global errors
api.interceptors.response.use(
  (response) => response,
  (error) => {
    // Check if the error is a 401 Unauthorized
    if (error.response && error.response.status === 401) {
      // Avoid infinite loops if the failing request is /auth/login
      if (!error.config.url?.includes('/auth/login') && !error.config.url?.includes('/auth/register')) {
        removeToken();
        // Trigger a custom event so the AuthContext can pick it up and update its state
        window.dispatchEvent(new Event('auth:unauthorized'));
      }
    }
    
    // Transform error to be friendly
    const apiError = error.response?.data?.error || 'Erro interno de comunicação. Tente novamente mais tarde.';
    return Promise.reject(new Error(apiError));
  }
);

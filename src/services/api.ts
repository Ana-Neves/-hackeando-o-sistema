import axios from 'axios';
import { getToken, removeToken } from '../utils/token';

/**
 * Responsabilidade:
 * Instância global do Axios configurada para se comunicar com o backend Node.
 * Anexa automaticamente o token JWT nas requisições seguras e intercepta
 * globalmente erros de rede (como 401 Unauthorized para deslogar o usuário).
 */

export const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:8000/api/v1',
  headers: {
    'Content-Type': 'application/json',
  },
});

api.interceptors.request.use((config) => {
  const token = getToken();
  console.log('[API Interceptor] Token recuperado do localStorage:', token ? token.substring(0, 10) + '...' : 'NENHUM TOKEN ENCONTRADO');
  
  if (token && config.headers) {
    config.headers.Authorization = `Bearer ${token}`;
    console.log('[API Interceptor] Cabeçalho Authorization enviado:', config.headers.Authorization.substring(0, 20) + '...');
  }
  return config;
});

api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response && error.response.status === 401) {
      if (!error.config.url?.includes('/auth/login') && !error.config.url?.includes('/auth/register')) {
        removeToken();
        window.dispatchEvent(new Event('auth:unauthorized'));
      }
    }
    
    const apiError = error.response?.data?.error || 'Erro interno de comunicação. Tente novamente mais tarde.';
    return Promise.reject(new Error(apiError));
  }
);

import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Shield, Lock, Mail, Loader2 } from 'lucide-react';
import { Logo } from '../../components/Logo';
import { useAuth } from '../../context/AuthContext';

export function AdminLogin() {
  const navigate = useNavigate();
  const { login, logout } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  const handleLogin = async (e: any) => {
    e.preventDefault();
    setError('');
    setIsLoading(true);
    
    try {
      const response = await login({ email, password });
      
      if (response.user.role === 'ADMIN') {
        navigate('/admin/dashboard');
      } else {
        logout();
        setError('Acesso negado. Usuário sem permissões administrativas.');
      }
    } catch (err: any) {
      if (err.response?.status === 401) {
        setError('Email ou senha incorretos.');
      } else if (err.response?.status === 403) {
        setError('Sua conta está bloqueada.');
      } else {
        setError('Erro ao comunicar com o servidor.');
      }
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-stone-900 flex flex-col justify-center py-12 sm:px-6 lg:px-8">
      <div className="sm:mx-auto sm:w-full sm:max-w-md">
        <div className="flex justify-center mb-8">
          <Logo className="w-16 h-16 text-white" />
        </div>
        <h2 className="text-center text-3xl font-extrabold text-white">
          Painel Administrativo
        </h2>
        <p className="mt-2 text-center text-sm text-stone-400">
          Acesso restrito à equipe do Hackeando o Sistema
        </p>
      </div>

      <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-md">
        <div className="bg-stone-800 py-8 px-4 shadow sm:rounded-3xl sm:px-10 border border-stone-700">
          <form className="space-y-6" onSubmit={handleLogin}>
            {error && (
              <div className="p-3 bg-red-900/50 border border-red-500/50 rounded-xl text-red-200 text-sm text-center">
                {error}
              </div>
            )}
            <div>
              <label className="block text-sm font-medium text-stone-300">Email Administrativo</label>
              <div className="mt-1 relative rounded-md shadow-sm">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <Mail className="h-5 w-5 text-stone-500" />
                </div>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={e => setEmail(e.target.value)}
                  className="block w-full pl-10 sm:text-sm border-stone-600 rounded-xl py-3 border bg-stone-900 text-white focus:ring-amber-500 focus:border-amber-500 placeholder-stone-500"
                  placeholder="admin@hackeando.com"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-stone-300">Senha</label>
              <div className="mt-1 relative rounded-md shadow-sm">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <Lock className="h-5 w-5 text-stone-500" />
                </div>
                <input
                  type="password"
                  required
                  value={password}
                  onChange={e => setPassword(e.target.value)}
                  className="block w-full pl-10 sm:text-sm border-stone-600 rounded-xl py-3 border bg-stone-900 text-white focus:ring-amber-500 focus:border-amber-500 placeholder-stone-500"
                  placeholder="••••••••"
                />
              </div>
            </div>

            <div>
              <button
                type="submit"
                disabled={isLoading}
                className="w-full flex justify-center py-3 px-4 border border-transparent rounded-xl shadow-sm text-sm font-bold text-stone-900 bg-amber-500 hover:bg-amber-400 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-amber-500 focus:ring-offset-stone-900 disabled:opacity-70 disabled:cursor-not-allowed transition-colors"
              >
                {isLoading ? <Loader2 className="w-5 h-5 animate-spin" /> : 'Entrar no Painel'}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}

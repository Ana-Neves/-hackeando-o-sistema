import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Mail, Lock, ArrowRight, Github } from 'lucide-react';
import { useLogin } from '../hooks/useLogin';
import { useAuth } from '../context/AuthContext';
import { Logo } from '../components/Logo';

export function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate();
  const { mutateAsync: loginMutation, isPending, error } = useLogin();
  const { user } = useAuth();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const response = await loginMutation({ email, password });
      if (response.user.profile) {
        navigate('/app');
      } else {
        navigate('/onboarding');
      }
    } catch (err) {
      // Error is handled by react-query and displayed below
    }
  };

  return (
    <div className="min-h-screen bg-[#FDF9F3] flex flex-col justify-center py-12 sm:px-6 lg:px-8">
      <div className="sm:mx-auto sm:w-full sm:max-w-md">
        <Link to="/" className="flex items-center justify-center gap-2 text-[#D75C44] mb-8 group">
          <ArrowRight className="w-5 h-5 rotate-180 group-hover:-translate-x-1 transition-transform" />
          <span className="font-bold">Voltar para a página inicial</span>
        </Link>
        <div className="text-center">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-[#D75C44] text-white text-2xl font-bold mb-4 shadow-lg">
            H
          </div>
          <h2 className="text-3xl font-extrabold text-stone-900 tracking-tight">
            Bem-vindo de volta
          </h2>
          <p className="mt-2 text-sm text-stone-600">
            Acesse sua conta para continuar hackeando o sistema.
          </p>
        </div>
      </div>

      <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-md">
        <div className="bg-white py-8 px-4 shadow-[0_8px_30px_rgb(0,0,0,0.04)] sm:rounded-3xl sm:px-10 border border-stone-100">
          <form className="space-y-6" onSubmit={handleLogin}>
            {error && (
              <div className="p-4 bg-red-50 text-red-700 rounded-xl text-sm font-medium border border-red-100">
                {error.message}
              </div>
            )}
            <div>
              <label className="block text-sm font-bold text-stone-700 mb-2">
                E-mail
              </label>
              <div className="relative group">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-stone-400 group-focus-within:text-[#D75C44] transition-colors">
                  <Mail className="h-5 w-5" />
                </div>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="block w-full pl-10 pr-3 py-3 border-2 border-stone-200 rounded-xl focus:ring-0 focus:border-[#D75C44] sm:text-sm transition-colors bg-stone-50 focus:bg-white"
                  placeholder="seu@email.com"
                  required
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-bold text-stone-700 mb-2">
                Senha
              </label>
              <div className="relative group">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-stone-400 group-focus-within:text-[#D75C44] transition-colors">
                  <Lock className="h-5 w-5" />
                </div>
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="block w-full pl-10 pr-3 py-3 border-2 border-stone-200 rounded-xl focus:ring-0 focus:border-[#D75C44] sm:text-sm transition-colors bg-stone-50 focus:bg-white"
                  placeholder="••••••••"
                  required
                />
              </div>
            </div>

            <div className="flex items-center justify-between">
              <div className="flex items-center">
                <input
                  id="remember-me"
                  name="remember-me"
                  type="checkbox"
                  className="h-4 w-4 text-[#D75C44] focus:ring-[#D75C44] border-stone-300 rounded"
                />
                <label htmlFor="remember-me" className="ml-2 block text-sm text-stone-600">
                  Lembrar de mim
                </label>
              </div>

              <div className="text-sm">
                <Link to="/forgot-password" className="font-bold text-[#D75C44] hover:text-[#C54A33] transition-colors">
                  Esqueceu a senha?
                </Link>
              </div>
            </div>

            <div>
              <button
                type="submit"
                disabled={isPending}
                className="w-full flex justify-center py-3 px-4 border border-transparent rounded-xl shadow-sm text-sm font-bold text-white bg-[#D75C44] hover:bg-[#C54A33] focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[#D75C44] transition-all disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isPending ? 'Entrando...' : 'Entrar'}
              </button>
            </div>
          </form>

          <div className="mt-8 text-center text-sm">
            <span className="text-stone-600">Ainda não tem uma conta? </span>
            <Link to="/signup" className="font-bold text-[#D75C44] hover:text-[#C54A33] transition-colors">
              Cadastre-se grátis
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

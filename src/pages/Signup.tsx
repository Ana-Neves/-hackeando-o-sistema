import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { User, Mail, Lock, ArrowRight } from 'lucide-react';
import { useRegister } from '../hooks/useRegister';
import { Logo } from '../components/Logo';

export function Signup() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate();
  const { mutateAsync: registerMutation, isPending, error } = useRegister();

  const handleSignup = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await registerMutation({ name, email, password });
      navigate('/onboarding');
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
          <h2 className="text-3xl font-extrabold text-stone-900 tracking-tight">
            Crie sua conta
          </h2>
          <p className="mt-2 text-sm text-stone-600">
            Junte-se a milhares de estudantes hackeando o sistema.
          </p>
        </div>
      </div>

      <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-md">
        <div className="bg-white py-8 px-4 shadow-[0_8px_30px_rgb(0,0,0,0.04)] sm:rounded-3xl sm:px-10 border border-stone-100">
          <form className="space-y-6" onSubmit={handleSignup}>
            {error && (
              <div className="p-4 bg-red-50 text-red-700 rounded-xl text-sm font-medium border border-red-100">
                {error.message}
              </div>
            )}
            
            <div>
              <label className="block text-sm font-bold text-stone-700 mb-2">
                Nome completo
              </label>
              <div className="relative group">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-stone-400 group-focus-within:text-[#D75C44] transition-colors">
                  <User className="h-5 w-5" />
                </div>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="block w-full pl-10 pr-3 py-3 border-2 border-stone-200 rounded-xl focus:ring-0 focus:border-[#D75C44] sm:text-sm transition-colors bg-stone-50 focus:bg-white"
                  placeholder="Seu nome completo"
                  required
                />
              </div>
            </div>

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
                  placeholder="Mínimo 6 caracteres"
                  required
                  minLength={6}
                />
              </div>
            </div>

            <div>
              <button
                type="submit"
                disabled={isPending}
                className="w-full flex justify-center py-3 px-4 border border-transparent rounded-xl shadow-sm text-sm font-bold text-white bg-[#D75C44] hover:bg-[#C54A33] focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[#D75C44] transition-all disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isPending ? 'Criando conta...' : 'Criar conta'}
              </button>
            </div>
          </form>

          <div className="mt-8 text-center text-sm">
            <span className="text-stone-600">Já tem uma conta? </span>
            <Link to="/login" className="font-bold text-[#D75C44] hover:text-[#C54A33] transition-colors">
              Faça login
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

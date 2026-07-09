import { useState, FormEvent } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Shield, Mail, Lock, User } from 'lucide-react';
import { useAppContext } from '../context/AppContext';
import { Logo } from '../components/Logo';

export function Signup() {
  const navigate = useNavigate();
  const { login, updateProfile } = useAppContext();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleSignup = (e: FormEvent) => {
    e.preventDefault();
    login();
    updateProfile({ name });
    navigate('/onboarding');
  };

  return (
    <div className="min-h-screen bg-[#F4F0E6] flex flex-col justify-center py-12 sm:px-6 lg:px-8">
      <div className="sm:mx-auto sm:w-full sm:max-w-md">
        <Link to="/" className="flex items-center justify-center gap-3 mb-8">
          <Logo className="w-16 h-16" />
          <span className="font-bold text-2xl tracking-tight text-[#2B2A29] leading-tight">Hackeando<br/>o Sistema</span>
        </Link>
        <h2 className="text-center text-3xl font-extrabold text-[#2B2A29]">
          Crie sua conta
        </h2>
        <p className="mt-2 text-center text-sm text-stone-600">
          Já tem uma conta?{' '}
          <Link to="/login" className="font-medium text-amber-600 hover:text-amber-500">
            Faça login
          </Link>
        </p>
      </div>

      <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-md">
        <div className="bg-white py-8 px-4 shadow-sm sm:rounded-3xl sm:px-10 border border-stone-200">
          <form className="space-y-6" onSubmit={handleSignup}>
            <div>
              <label className="block text-sm font-medium text-stone-700">Nome completo</label>
              <div className="mt-1 relative rounded-md shadow-sm">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <User className="h-5 w-5 text-stone-400" />
                </div>
                <input
                  type="text"
                  required
                  autoComplete="name"
                  value={name}
                  onChange={e => setName(e.target.value)}
                  className="block w-full pl-10 pr-10 sm:text-sm border-stone-300 rounded-xl py-3 border focus:ring-amber-500 focus:border-amber-500 bg-stone-50"
                  placeholder="Seu nome"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-stone-700">Email</label>
              <div className="mt-1 relative rounded-md shadow-sm">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <Mail className="h-5 w-5 text-stone-400" />
                </div>
                <input
                  type="email"
                  required
                  autoComplete="email"
                  value={email}
                  onChange={e => setEmail(e.target.value)}
                  className="block w-full pl-10 pr-10 sm:text-sm border-stone-300 rounded-xl py-3 border focus:ring-amber-500 focus:border-amber-500 bg-stone-50"
                  placeholder="voce@exemplo.com"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-stone-700">Senha</label>
              <div className="mt-1 relative rounded-md shadow-sm">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <Lock className="h-5 w-5 text-stone-400" />
                </div>
                <input
                  type="password"
                  required
                  autoComplete="new-password"
                  value={password}
                  onChange={e => setPassword(e.target.value)}
                  className="block w-full pl-10 pr-10 sm:text-sm border-stone-300 rounded-xl py-3 border focus:ring-amber-500 focus:border-amber-500 bg-stone-50"
                  placeholder="••••••••"
                />
              </div>
            </div>

            <div>
              <button
                type="submit"
                className="w-full flex justify-center py-3 px-4 border border-transparent rounded-xl shadow-sm text-sm font-bold text-white bg-amber-600 hover:bg-amber-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-amber-500"
              >
                Começar minha jornada
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}

import { Home, Compass, Map, BookOpen, User, Heart, Palette, Shield } from 'lucide-react';
import { NavLink, Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { Logo } from '../Logo';

const navItems = [
  { icon: Home, label: 'Início', path: '/app' },
  { icon: Compass, label: 'Radar', path: '/app/radar' },
  { icon: Map, label: 'Mapa', path: '/app/mapa' },
  { icon: BookOpen, label: 'Descomplicador', path: '/app/descomplicador' },
  { icon: Palette, label: 'Cultura & Inspiração', path: '/app/cultura' },
  { icon: Heart, label: 'Meu Equilíbrio', path: '/app/equilibrio' },
  { icon: User, label: 'Perfil', path: '/app/perfil' },
];

export function Sidebar() {
  const { user } = useAuth();
  
  const totalPoints = user?.capitals?.reduce((acc: number, cap: any) => acc + cap.currentPoints, 0) || 0;
  const globalLevel = Math.floor(totalPoints / 100) + 1;
  const avatar = user?.avatarUrl || '👩🏽‍🦱';
  const name = user?.name || 'Estudante';
  
  return (
    <aside className="hidden md:flex w-64 flex-col border-r border-stone-200 bg-[#F4F0E6] h-screen sticky top-0">
      <div className="p-6">
        <Link to="/app" className="flex items-center gap-3">
          <Logo className="w-10 h-10" />
          <h1 className="text-xl font-bold text-[#2B2A29] tracking-tight leading-tight">Hackeando<br/>o Sistema</h1>
        </Link>
      </div>
      <nav className="flex-1 px-4 space-y-1 overflow-y-auto hide-scrollbar pb-4">
        {navItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            end={item.path === '/app'}
            className={({ isActive }) =>
              `flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-bold transition-colors ${
                isActive
                  ? 'bg-amber-100/50 text-amber-900'
                  : 'text-stone-600 hover:bg-stone-200 hover:text-stone-900'
              }`
            }
          >
            <item.icon className="w-5 h-5" />
            {item.label}
          </NavLink>
        ))}
      </nav>
      <div className="p-4 mt-auto border-t border-stone-200">
        <div className="bg-white border border-stone-200 rounded-xl p-4 shadow-sm flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-stone-100 flex items-center justify-center text-xl shrink-0">
            {avatar}
          </div>
          <div className="overflow-hidden">
            <p className="text-sm font-bold text-stone-900 truncate">{name}</p>
            <p className="text-xs font-bold text-stone-500">Nível {globalLevel}</p>
          </div>
        </div>
      </div>
    </aside>
  );
}

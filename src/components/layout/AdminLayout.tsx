import { Outlet, NavLink, useNavigate } from 'react-router-dom';
import { Shield, Book, Target, Users, LayoutDashboard, Palette, Heart, LogOut, CheckSquare, Settings, Coins } from 'lucide-react';
import { Logo } from '../Logo';

export function AdminLayout() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-stone-100 flex">
      {/* Admin Sidebar */}
      <aside className="w-64 bg-[#2B2A29] text-white flex flex-col h-screen">
        <div className="p-6 flex items-center gap-3 border-b border-stone-800 shrink-0">
          <Logo className="w-8 h-8" />
          <span className="font-bold tracking-tight">Admin System</span>
        </div>
        <nav className="flex-1 py-6 px-4 space-y-2 overflow-y-auto">
          <NavLink
            to="/admin/dashboard"
            className={({ isActive }) =>
              `flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-colors ${
                isActive ? 'bg-amber-500 text-white' : 'text-stone-400 hover:bg-stone-800 hover:text-white'
              }`
            }
          >
            <LayoutDashboard className="w-5 h-5 shrink-0" />
            Dashboard
          </NavLink>
          <NavLink
            to="/admin/oportunidades"
            className={({ isActive }) =>
              `flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-colors ${
                isActive ? 'bg-amber-500 text-white' : 'text-stone-400 hover:bg-stone-800 hover:text-white'
              }`
            }
          >
            <Target className="w-5 h-5 shrink-0" />
            Oportunidades
          </NavLink>
          <NavLink
            to="/admin/referencias"
            className={({ isActive }) =>
              `flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-colors ${
                isActive ? 'bg-amber-500 text-white' : 'text-stone-400 hover:bg-stone-800 hover:text-white'
              }`
            }
          >
            <Book className="w-5 h-5 shrink-0" />
            Mapa de Referências
          </NavLink>
          <NavLink
            to="/admin/cultura"
            className={({ isActive }) =>
              `flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-colors ${
                isActive ? 'bg-amber-500 text-white' : 'text-stone-400 hover:bg-stone-800 hover:text-white'
              }`
            }
          >
            <Palette className="w-5 h-5 shrink-0" />
            Cultura & Inspiração
          </NavLink>
          <NavLink
            to="/admin/burocracias"
            className={({ isActive }) =>
              `flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-colors ${
                isActive ? 'bg-amber-500 text-white' : 'text-stone-400 hover:bg-stone-800 hover:text-white'
              }`
            }
          >
            <Book className="w-5 h-5 shrink-0" />
            Burocracias
          </NavLink>
          <NavLink
            to="/admin/equilibrio"
            className={({ isActive }) =>
              `flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-colors ${
                isActive ? 'bg-amber-500 text-white' : 'text-stone-400 hover:bg-stone-800 hover:text-white'
              }`
            }
          >
            <Heart className="w-5 h-5 shrink-0" />
            Meu Equilíbrio
          </NavLink>
          <NavLink
            to="/admin/missoes"
            className={({ isActive }) =>
              `flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-colors ${
                isActive ? 'bg-amber-500 text-white' : 'text-stone-400 hover:bg-stone-800 hover:text-white'
              }`
            }
          >
            <CheckSquare className="w-5 h-5 shrink-0" />
            Missões
          </NavLink>
          <NavLink
            to="/admin/capitais"
            className={({ isActive }) =>
              `flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-colors ${
                isActive ? 'bg-amber-500 text-white' : 'text-stone-400 hover:bg-stone-800 hover:text-white'
              }`
            }
          >
            <Coins className="w-5 h-5 shrink-0" />
            Capitais
          </NavLink>
          <NavLink
            to="/admin/usuarios"
            className={({ isActive }) =>
              `flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-colors ${
                isActive ? 'bg-amber-500 text-white' : 'text-stone-400 hover:bg-stone-800 hover:text-white'
              }`
            }
          >
            <Users className="w-5 h-5 shrink-0" />
            Usuários
          </NavLink>
          <NavLink
            to="/admin/configuracoes"
            className={({ isActive }) =>
              `flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-colors ${
                isActive ? 'bg-amber-500 text-white' : 'text-stone-400 hover:bg-stone-800 hover:text-white'
              }`
            }
          >
            <Settings className="w-5 h-5 shrink-0" />
            Configurações
          </NavLink>
        </nav>
        <div className="p-4 border-t border-stone-800 shrink-0">
          <button onClick={() => navigate('/')} className="flex items-center gap-3 px-4 py-3 w-full rounded-xl text-sm font-medium text-stone-400 hover:bg-stone-800 hover:text-white transition-colors">
            <LogOut className="w-5 h-5 shrink-0" />
            Sair do Painel
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 overflow-auto h-screen bg-stone-50">
        <Outlet />
      </main>
    </div>
  );
}

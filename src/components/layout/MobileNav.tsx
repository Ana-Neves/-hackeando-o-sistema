import { Home, Compass, Map, BookOpen, User, Palette } from 'lucide-react';
import { NavLink } from 'react-router-dom';

const navItems = [
  { icon: Home, label: 'Início', path: '/app' },
  { icon: Compass, label: 'Radar', path: '/app/radar' },
  { icon: Map, label: 'Mapa', path: '/app/mapa' },
  { icon: BookOpen, label: 'Descomplica', path: '/app/descomplicador' }, // Shortened for mobile
  { icon: Palette, label: 'Cultura', path: '/app/cultura' },
  { icon: User, label: 'Perfil', path: '/app/perfil' },
];

export function MobileNav() {
  return (
    <nav className="md:hidden fixed bottom-0 left-0 right-0 border-t border-stone-200 bg-white pb-safe pt-1 z-50">
      <div className="flex justify-around items-center h-16">
        {navItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            end={item.path === '/app'}
            className={({ isActive }) =>
              `flex flex-col items-center justify-center w-full h-full space-y-1 transition-colors ${
                isActive ? 'text-amber-600' : 'text-stone-400 hover:text-stone-600'
              }`
            }
          >
            <item.icon className="w-5 h-5" />
            <span className="text-[10px] font-bold">{item.label}</span>
          </NavLink>
        ))}
      </div>
    </nav>
  );
}

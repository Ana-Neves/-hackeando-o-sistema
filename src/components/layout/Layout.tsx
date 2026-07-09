import { Outlet } from 'react-router-dom';
import { Sidebar } from './Sidebar';
import { MobileNav } from './MobileNav';

export function Layout() {
  return (
    <div className="flex min-h-screen bg-stone-50 font-sans text-stone-900">
      <Sidebar />
      <main className="flex-1 flex flex-col min-w-0 bg-white sm:rounded-tl-2xl sm:border-t sm:border-l sm:border-stone-200 shadow-sm sm:my-2 sm:mr-2">
        <div className="flex-1 overflow-y-auto pb-20 md:pb-0">
          <Outlet />
        </div>
      </main>
      <MobileNav />
    </div>
  );
}

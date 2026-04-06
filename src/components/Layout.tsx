import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Bell, User, LayoutDashboard, Map as MapIcon, GraduationCap, Search, LogIn } from 'lucide-react';
import { cn } from '@/src/lib/utils';

export function Navbar() {
  const location = useLocation();

  const navItems = [
    { name: 'КАРТЫ', path: '/maps', icon: MapIcon },
    { name: 'КОНСТРУКТОР', path: '/builder', icon: LayoutDashboard },
    { name: 'АКАДЕМИЯ', path: '/academy', icon: GraduationCap },
  ];

  return (
    <nav className="flex justify-between items-center w-full px-6 py-4 sticky top-0 z-50 bg-[#0c0e11] border-b border-white/5 font-headline tracking-tight uppercase">
      <div className="flex items-center gap-8">
        <Link to="/" className="text-2xl font-bold tracking-tighter text-[#ffb155]">
          STRAT_OS
        </Link>
        <div className="hidden md:flex items-center gap-8">
          {navItems.map((item) => (
            <Link
              key={item.path}
              to={item.path}
              className={cn(
                "text-sm transition-colors hover:text-[#ffb155]",
                location.pathname === item.path ? "text-[#ffb155] border-b-2 border-[#ffb155] pb-1" : "text-[#dbe3f0]"
              )}
            >
              {item.name}
            </Link>
          ))}
        </div>
      </div>

      <div className="flex items-center gap-4">
        <div className="relative hidden sm:block">
          <div className="absolute inset-y-0 left-3 flex items-center pointer-events-none">
            <Search className="w-4 h-4 text-white/30" />
          </div>
          <input
            type="text"
            placeholder="ПОИСК ПО БАЗЕ..."
            className="bg-[#1d2024] border-none text-[10px] tracking-widest px-10 py-2 w-48 focus:ring-1 focus:ring-[#ffb155] rounded-lg text-white"
          />
        </div>
        <button className="p-2 text-[#dbe3f0] hover:text-[#ffb155] transition-colors">
          <Bell className="w-5 h-5" />
        </button>
        <Link to="/profile" className="w-8 h-8 rounded-full border border-[#ffb155]/30 overflow-hidden">
          <img
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuDFbcVJpws85sd6VSbLKyelEDGlnRXyYzamcdPIAZmigPnVF_eJhsK-pxB0bEF9ZAofVHscqKzHBwbIuTztpbcTVnKEuhaA8OQ7QQTAt0bFZMh6sYWQMTXQZ6rCpnH-J-_0ZdzpNaVsfwViu5-3WB9ZF1Xh72hIjx-ZVcFifci9RcByLqjv88laBDVLxf55KoqoG6Mie_QeGWTckbPsrSzEHuiju9GYq4i4zORwe5b-C8Ho8U6knE8YDOqIhKGt9mBsrP3zOJrV1bKq"
            alt="Профиль"
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
        </Link>
        <button className="bg-[#ffb155] text-[#593400] px-4 py-1.5 font-bold rounded-lg hover:scale-95 transition-transform text-sm">
          ВХОД
        </button>
      </div>
    </nav>
  );
}

export function Footer() {
  return (
    <footer className="w-full py-12 px-12 flex flex-col md:flex-row justify-between items-center border-t border-white/5 bg-black mt-auto">
      <div className="flex flex-col items-center md:items-start gap-2 mb-8 md:mb-0">
        <div className="text-[#ffb155] font-black text-xl font-headline uppercase tracking-tighter">ШТАБ STRAT_OS</div>
        <div className="font-body text-[10px] tracking-widest text-[#dbe3f0] uppercase opacity-50">
          © 2024 ШТАБ STRAT_OS. ВСЕ ПРАВА ЗАЩИЩЕНЫ.
        </div>
      </div>
      <div className="flex gap-12">
        <nav className="flex gap-8">
          {['О НАС', 'DISCORD', 'СТАТИСТИКА', 'ПРИВАТНОСТЬ'].map((item) => (
            <a key={item} href="#" className="font-body text-[10px] tracking-widest text-[#dbe3f0] opacity-50 hover:text-[#ffb155] transition-colors uppercase">
              {item}
            </a>
          ))}
        </nav>
      </div>
      <div className="mt-8 md:mt-0 flex gap-4 text-[#dbe3f0]/30 text-[10px] font-mono">
        <span>v4.2.0_СТАБИЛЬНАЯ</span>
        <div className="w-2 h-2 rounded-full bg-[#ffb155]/40 animate-pulse self-center"></div>
      </div>
    </footer>
  );
}

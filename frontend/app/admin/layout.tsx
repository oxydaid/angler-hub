'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { useRouter, usePathname } from 'next/navigation';
import { useAuth } from '../../hooks/useAuth';
import { 
  ShieldCheck, 
  Database, 
  Users, 
  MapPin, 
  Flame, 
  ListTodo, 
  LogOut, 
  Home,
  Menu,
  X,
  Loader2,
  ChevronRight
} from 'lucide-react';

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();
  const { user, checkingSession, logout } = useAuth();
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  useEffect(() => {
    if (!checkingSession && (!user || (user.role !== 'admin' && user.role !== 'moderator'))) {
      router.push('/login');
    }
  }, [user, checkingSession, router]);

  if (checkingSession) {
    return (
      <div className="min-h-screen bg-[#000000] text-white flex items-center justify-center">
        <div className="flex flex-col items-center gap-3">
          <Loader2 className="h-8 w-8 animate-spin text-[#ffd700]" />
          <span className="text-sm text-gray-400 font-medium tracking-wide">Memverifikasi Sesi Admin...</span>
        </div>
      </div>
    );
  }

  if (!user || (user.role !== 'admin' && user.role !== 'moderator')) {
    return null;
  }

  const menuItems = [
    { label: 'Dashboard', href: '/admin', icon: ShieldCheck, roles: ['admin', 'moderator'] },
    { label: 'Spesies Ikan', href: '/admin/fishes', icon: Database, roles: ['admin', 'moderator'] },
    { label: 'Umpan Mancing', href: '/admin/baits', icon: Flame, roles: ['admin', 'moderator'] },
    { label: 'Spot Mancing', href: '/admin/spots', icon: MapPin, roles: ['admin', 'moderator'] },
    { label: 'Tinjau Pengajuan', href: '/admin/submissions', icon: ListTodo, roles: ['admin', 'moderator'] },
    { label: 'Pengguna & Peran', href: '/admin/users', icon: Users, roles: ['admin'] },
  ];

  const filteredMenuItems = menuItems.filter(item => item.roles.includes(user.role));

  const isActive = (href: string) => {
    if (href === '/admin') {
      return pathname === '/admin';
    }
    return pathname.startsWith(href);
  };

  const handleLogout = () => {
    logout();
    router.push('/login');
  };

  return (
    <div className="min-h-screen bg-[#000] text-white flex flex-col md:flex-row">
      
      {/* MOBILE HEADER */}
      <header className="md:hidden bg-[#0a090b] border-b border-[#222] px-6 py-4 flex items-center justify-between z-40">
        <Link href="/admin" className="flex items-center gap-2">
          <span className="text-lg font-bold tracking-tight text-white">
            ANGLER<span className="text-[#ffd700]">HUB</span> <span className="text-[10px] text-gray-500">ADMIN</span>
          </span>
        </Link>
        <button 
          onClick={() => setIsSidebarOpen(!isSidebarOpen)}
          className="text-gray-400 hover:text-white transition-colors"
        >
          {isSidebarOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </header>

      {/* SIDEBAR SIDE PANEL */}
      <aside className={`
        fixed inset-y-0 left-0 w-64 bg-[#0a090b] border-r border-[#222] flex flex-col justify-between z-50 transform transition-transform duration-300 md:translate-x-0 md:static md:h-screen shrink-0
        ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full'}
      `}>
        
        <div>
          {/* Logo */}
          <div className="p-6 border-b border-[#222] flex items-center justify-between">
            <Link href="/" className="flex flex-col">
              <span className="text-xl font-bold tracking-tight text-white">
                ANGLER<span className="text-[#ffd700]">HUB</span>
              </span>
              <span className="text-[9px] font-bold text-[#ffd700] tracking-widest -mt-1">PANEL KONTROL</span>
            </Link>
            <button 
              onClick={() => setIsSidebarOpen(false)}
              className="md:hidden text-gray-400 hover:text-white"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          {/* User Profile Info */}
          <div className="px-6 py-4 border-b border-[#1f1f1f] bg-[#121114]/40 flex items-center gap-3">
            <div className="h-9 w-9 rounded-full bg-[#ffd700] text-black font-extrabold flex items-center justify-center text-sm shadow-[0_0_10px_rgba(255,215,0,0.15)]">
              {user.full_name?.charAt(0).toUpperCase()}
            </div>
            <div className="flex flex-col min-w-0">
              <span className="text-xs font-bold text-white truncate">{user.full_name}</span>
              <span className="text-[10px] text-gray-500 capitalize">{user.role}</span>
            </div>
          </div>

          {/* Navigation Items */}
          <nav className="p-4 space-y-1.5 mt-4">
            {filteredMenuItems.map((item) => {
              const Icon = item.icon;
              const active = isActive(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setIsSidebarOpen(false)}
                  className={`
                    flex items-center justify-between px-4 py-3 rounded-md text-xs font-bold transition-all group cursor-pointer
                    ${active 
                      ? 'bg-[#ffd700]/10 border-l-4 border-[#ffd700] text-[#ffd700] shadow-[inset_0_0_8px_rgba(255,215,0,0.05)]' 
                      : 'text-gray-400 hover:text-white hover:bg-[#1a191d]/60'
                    }
                  `}
                >
                  <div className="flex items-center gap-3">
                    <Icon className={`h-4.5 w-4.5 shrink-0 ${active ? 'text-[#ffd700]' : 'text-gray-500 group-hover:text-white transition-colors'}`} />
                    <span>{item.label}</span>
                  </div>
                  <ChevronRight className={`h-3 w-3 opacity-0 group-hover:opacity-100 transition-opacity ${active ? 'opacity-100 text-[#ffd700]' : 'text-gray-600'}`} />
                </Link>
              );
            })}
          </nav>
        </div>

        {/* Footer actions inside Sidebar */}
        <div className="p-4 border-t border-[#222] bg-[#0c0c0e] space-y-1">
          <Link
            href="/"
            className="flex items-center gap-3 px-4 py-2.5 rounded-md text-xs font-semibold text-gray-400 hover:text-white hover:bg-[#1a191d]/50 transition-all cursor-pointer"
          >
            <Home className="h-4 w-4 text-gray-500" />
            <span>Ke Halaman Utama</span>
          </Link>
          <button
            onClick={handleLogout}
            className="w-full flex items-center gap-3 px-4 py-2.5 rounded-md text-xs font-semibold text-red-400 hover:text-red-300 hover:bg-red-500/5 transition-all cursor-pointer text-left"
          >
            <LogOut className="h-4 w-4 text-red-500/70" />
            <span>Keluar Sesi</span>
          </button>
        </div>

      </aside>

      {/* CONTENT WRAPPER */}
      <div className="flex-1 flex flex-col min-w-0 md:h-screen md:overflow-y-auto bg-[#000]">
        
        {/* Main Content Area */}
        <div className="p-6 md:p-10 max-w-7xl w-full mx-auto flex-1">
          {children}
        </div>

      </div>

    </div>
  );
}

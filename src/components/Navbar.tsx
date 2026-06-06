'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useAppStore } from '@/store/appStore';
import { useEffect, useState } from 'react';
import { Bookmark, Compass, GitCompare, MessageSquare, GraduationCap, User, LogOut, Bell } from 'lucide-react';

interface NavbarProps {
  onOpenAuth: () => void;
}

export default function Navbar({ onOpenAuth }: NavbarProps) {
  const pathname = usePathname();
  const { user, savedColleges, compareList, logout } = useAppStore();
  const [mounted, setMounted] = useState(false);

  useEffect(() => { setMounted(true); }, []);

  const navLinks = [
    { href: '/',         label: 'Find Colleges',  icon: Compass },
    { href: '/compare',  label: 'Compare',         icon: GitCompare, badge: mounted ? compareList.length : 0 },
    { href: '/predictor',label: 'Predictor',        icon: GraduationCap },
    { href: '/forum',    label: 'Discussions',      icon: MessageSquare },
  ];

  return (
    <header className="sticky top-0 z-40 w-full bg-white border-b border-slate-200 shadow-sm">
      {/* Top Info Bar */}
      <div className="bg-sky-600 text-white text-center py-1.5 px-4 text-xs font-medium flex items-center justify-center gap-2">
        <Bell className="w-3.5 h-3.5" />
        <span>Admission Season 2026 — JEE Main & CAT Predictors are now live!</span>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">

          {/* Logo */}
          <Link href="/" className="flex items-center gap-2.5 group">
            <div className="bg-sky-600 p-1.5 rounded">
              <GraduationCap className="w-5 h-5 text-white" />
            </div>
            <span className="font-extrabold text-xl tracking-tight text-slate-900">
              College<span className="text-sky-600">Discover</span>
            </span>
          </Link>

          {/* Navigation Links */}
          <nav className="hidden md:flex items-center gap-1">
            {navLinks.map((link) => {
              const isActive = pathname === link.href;
              const Icon = link.icon;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`flex items-center gap-1.5 px-3.5 py-2 text-sm font-semibold rounded transition-all ${
                    isActive
                      ? 'bg-sky-50 text-sky-700 border border-sky-200'
                      : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  <span>{link.label}</span>
                  {!!link.badge && (
                    <span className="ml-0.5 bg-sky-600 text-white text-[10px] font-bold px-1.5 py-0.5 rounded-full">
                      {link.badge}
                    </span>
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Auth Actions */}
          <div className="flex items-center gap-3">
            {mounted && user ? (
              <div className="flex items-center gap-2">
                <Link
                  href="/profile"
                  className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold border border-slate-300 rounded hover:bg-slate-50 transition-all text-slate-700"
                >
                  <Bookmark className="w-3.5 h-3.5" />
                  <span className="hidden sm:inline">Saved ({savedColleges.length})</span>
                </Link>

                <div className="hidden lg:flex items-center gap-1.5 px-3 py-1.5 border border-slate-200 rounded bg-slate-50 text-xs text-slate-600">
                  <User className="w-3.5 h-3.5" />
                  <span className="font-semibold max-w-[120px] truncate">{user.name}</span>
                </div>

                <button
                  onClick={logout}
                  title="Logout"
                  className="p-2 border border-slate-200 rounded hover:bg-red-50 hover:text-red-600 hover:border-red-200 transition-colors text-slate-500"
                >
                  <LogOut className="w-4 h-4" />
                </button>
              </div>
            ) : (
              <button
                onClick={onOpenAuth}
                className="flex items-center gap-1.5 px-4 py-2 text-sm font-semibold bg-sky-600 text-white rounded hover:bg-sky-700 active:bg-sky-800 transition-all shadow-sm"
              >
                <User className="w-4 h-4" />
                <span>Sign In</span>
              </button>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}

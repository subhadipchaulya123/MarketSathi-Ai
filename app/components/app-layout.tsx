'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  TrendingUp, LayoutDashboard, BarChart2, ShoppingCart,
  FlaskConical, MessageSquare, Settings, Shield, Menu, X, Sun, Moon,
} from 'lucide-react';

const navItems = [
  { href: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { href: '/stocks', label: 'Stocks', icon: TrendingUp },
  { href: '/business', label: 'Business', icon: BarChart2 },
  { href: '/ecommerce', label: 'E-Commerce', icon: ShoppingCart },
  { href: '/research', label: 'Research Lab', icon: FlaskConical },
  { href: '/assistant', label: 'AI Assistant', icon: MessageSquare },
];

const bottomItems = [
  { href: '/admin', label: 'Admin', icon: Shield },
  { href: '/auth/signin', label: 'Sign In', icon: Settings },
];

export default function AppLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [theme, setTheme] = useState<'dark' | 'light'>('dark');

  const toggleTheme = () => {
    const next = theme === 'dark' ? 'light' : 'dark';
    setTheme(next);
    document.documentElement.classList.toggle('light', next === 'light');
    document.documentElement.classList.toggle('dark', next === 'dark');
  };

  return (
    <div className="flex min-h-screen bg-[#0a0a0f]">
      {/* Overlay */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 z-20 bg-black/60 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed top-0 left-0 z-30 h-full w-64 bg-[#0d0d1a]/95 border-r border-white/8 backdrop-blur-xl flex flex-col transition-transform duration-300 ${
          sidebarOpen ? 'translate-x-0' : '-translate-x-full'
        } lg:translate-x-0 lg:static lg:z-auto`}
      >
        {/* Logo */}
        <div className="flex items-center justify-between p-5 border-b border-white/5">
          <Link href="/" className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-[#00d4ff] to-[#7b2cbf] flex items-center justify-center">
              <TrendingUp className="w-4.5 h-4.5 text-white" strokeWidth={2.5} />
            </div>
            <span className="font-bold text-base">
              <span className="text-[#00d4ff]">Market</span>
              <span className="text-[#7b2cbf]">Sathi</span>
              <span className="text-xs align-super text-[#00d4ff]/70">AI</span>
            </span>
          </Link>
          <button
            onClick={() => setSidebarOpen(false)}
            className="lg:hidden text-[#4b5563] hover:text-white"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Nav */}
        <nav className="flex-1 px-3 py-4 space-y-1 overflow-y-auto">
          {navItems.map((item) => {
            const Icon = item.icon;
            const active = pathname === item.href || pathname?.startsWith(item.href + '/');
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setSidebarOpen(false)}
                className={`flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all ${
                  active
                    ? 'bg-gradient-to-r from-[#00d4ff]/10 to-[#7b2cbf]/10 text-white border border-[#00d4ff]/20'
                    : 'text-[#9ca3af] hover:text-white hover:bg-white/5'
                }`}
              >
                <Icon className={`w-4.5 h-4.5 flex-shrink-0 ${active ? 'text-[#00d4ff]' : ''}`} />
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* Bottom */}
        <div className="px-3 py-4 border-t border-white/5 space-y-1">
          <button
            onClick={toggleTheme}
            className="flex items-center gap-3 px-4 py-3 w-full rounded-xl text-sm font-medium text-[#9ca3af] hover:text-white hover:bg-white/5 transition-all"
          >
            {theme === 'dark' ? <Sun className="w-4.5 h-4.5" /> : <Moon className="w-4.5 h-4.5" />}
            {theme === 'dark' ? 'Light Mode' : 'Dark Mode'}
          </button>
          {bottomItems.map((item) => {
            const Icon = item.icon;
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setSidebarOpen(false)}
                className="flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium text-[#9ca3af] hover:text-white hover:bg-white/5 transition-all"
              >
                <Icon className="w-4.5 h-4.5" />
                {item.label}
              </Link>
            );
          })}
          <div className="px-4 py-2">
            <span className="text-xs text-[#4b5563]">Free • No subscriptions</span>
          </div>
        </div>
      </aside>

      {/* Main */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Mobile topbar */}
        <header className="flex items-center justify-between px-4 py-3 border-b border-white/8 bg-[#0d0d1a]/80 backdrop-blur-xl lg:hidden">
          <button
            onClick={() => setSidebarOpen(true)}
            className="text-[#9ca3af] hover:text-white"
          >
            <Menu className="w-5 h-5" />
          </button>
          <span className="text-sm font-bold text-white">
            <span className="text-[#00d4ff]">Market</span>
            <span className="text-[#7b2cbf]">Sathi</span>
            <span className="text-xs align-super text-[#00d4ff]/70">AI</span>
          </span>
          <div className="w-5" />
        </header>

        <main className="flex-1">{children}</main>
      </div>
    </div>
  );
}

'use client';

import React from 'react';
import Link from 'next/link';
import { TrendingUp, Menu, X, Sun, Moon, ChevronDown } from 'lucide-react';

interface NavbarProps {
  theme: 'light' | 'dark';
  toggleTheme: () => void;
  navOpen: boolean;
  setNavOpen: (v: boolean) => void;
  isScrolled: boolean;
  activeSection: string;
  setActiveSection: (s: string) => void;
}

const links = [
  { href: '/dashboard', label: 'Dashboard' },
  { href: '/stocks', label: 'Stocks' },
  { href: '/business', label: 'Business' },
  { href: '/ecommerce', label: 'E-Commerce' },
  { href: '/research', label: 'Research' },
];

export default function Navbar({ theme, toggleTheme, navOpen, setNavOpen, isScrolled }: NavbarProps) {
  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-[#0a0a0f]/80 backdrop-blur-xl border-b border-[#ffffff10]'
          : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 group">
            <div className="relative w-9 h-9 rounded-xl bg-gradient-to-br from-[#00d4ff] to-[#7b2cbf] flex items-center justify-center shadow-lg group-hover:shadow-[#00d4ff]/40 transition-shadow duration-300">
              <TrendingUp className="w-5 h-5 text-white" strokeWidth={2.5} />
            </div>
            <span className="font-bold text-lg tracking-tight">
              <span className="text-[#00d4ff]">Market</span>
              <span className="text-[#7b2cbf]">Sathi</span>
              <span className="text-xs align-super ml-0.5 text-[#00d4ff]/70">AI</span>
            </span>
          </Link>

          {/* Desktop nav */}
          <div className="hidden md:flex items-center gap-1">
            {links.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                className="px-4 py-2 rounded-lg text-sm font-medium text-[#9ca3af] hover:text-white hover:bg-white/5 transition-all duration-200"
              >
                {l.label}
              </Link>
            ))}
          </div>

          {/* Right controls */}
          <div className="flex items-center gap-3">
            <button
              onClick={toggleTheme}
              aria-label="Toggle theme"
              className="w-9 h-9 rounded-lg bg-white/5 hover:bg-white/10 flex items-center justify-center transition-colors duration-200"
            >
              {theme === 'dark' ? <Sun className="w-4 h-4 text-[#00d4ff]" /> : <Moon className="w-4 h-4 text-[#7b2cbf]" />}
            </button>
            <Link
              href="/dashboard"
              className="hidden md:flex items-center gap-2 px-4 py-2 rounded-xl bg-gradient-to-r from-[#00d4ff] to-[#7b2cbf] text-white text-sm font-semibold shadow-lg hover:shadow-[#00d4ff]/30 hover:scale-105 transition-all duration-200"
            >
              Explore Free
            </Link>
            <button
              onClick={() => setNavOpen(!navOpen)}
              className="md:hidden w-9 h-9 rounded-lg bg-white/5 hover:bg-white/10 flex items-center justify-center transition-colors"
            >
              {navOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile menu */}
        {navOpen && (
          <div className="md:hidden py-4 border-t border-white/5 bg-[#0a0a0f]/95 backdrop-blur-xl rounded-b-2xl">
            {links.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                onClick={() => setNavOpen(false)}
                className="block px-4 py-3 text-sm font-medium text-[#9ca3af] hover:text-white hover:bg-white/5 rounded-xl mx-2 transition-all"
              >
                {l.label}
              </Link>
            ))}
            <div className="px-4 mt-3">
              <Link
                href="/dashboard"
                onClick={() => setNavOpen(false)}
                className="flex items-center justify-center gap-2 w-full px-4 py-3 rounded-xl bg-gradient-to-r from-[#00d4ff] to-[#7b2cbf] text-white text-sm font-semibold"
              >
                Explore MarketSathi AI – Free
              </Link>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}

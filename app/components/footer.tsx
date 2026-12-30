'use client';

import React from 'react';
import Link from 'next/link';
import { TrendingUp, Mail, Twitter, Github, Globe } from 'lucide-react';

const navLinks = [
  { label: 'Dashboard', href: '/dashboard' },
  { label: 'Stocks', href: '/stocks' },
  { label: 'Business', href: '/business' },
  { label: 'E-Commerce', href: '/ecommerce' },
  { label: 'Research', href: '/research' },
  { label: 'AI Assistant', href: '/assistant' },
];

const legalLinks = [
  { label: 'Privacy Policy', href: '/privacy' },
  { label: 'Terms of Service', href: '/terms' },
  { label: 'Disclaimer', href: '/disclaimer' },
];

export default function Footer() {
  return (
    <footer className="relative mt-10 border-t border-white/8 bg-gradient-to-b from-transparent to-[#050508]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 mb-12">
          {/* Brand */}
          <div>
            <Link href="/" className="inline-flex items-center gap-2 mb-4 group">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-[#00d4ff] to-[#7b2cbf] flex items-center justify-center">
                <TrendingUp className="w-5 h-5 text-white" strokeWidth={2.5} />
              </div>
              <span className="font-bold text-lg">
                <span className="text-[#00d4ff]">Market</span>
                <span className="text-[#7b2cbf]">Sathi</span>
                <span className="text-xs align-super ml-0.5 text-[#00d4ff]/70">AI</span>
              </span>
            </Link>
            <p className="text-sm text-[#6b7280] leading-relaxed max-w-xs">
              Your Smartest Companion for Every Market. Free AI-powered intelligence for stocks, business, and e-commerce.
            </p>
            <p className="text-xs text-[#4b5563] mt-4">
              ⚠️ For educational & research purposes only. Not financial advice.
            </p>
          </div>

          {/* Platform Links */}
          <div>
            <h4 className="text-sm font-semibold text-white uppercase tracking-wider mb-4">Platform</h4>
            <ul className="space-y-2">
              {navLinks.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="text-sm text-[#6b7280] hover:text-[#00d4ff] transition-colors duration-200">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal & Contact */}
          <div>
            <h4 className="text-sm font-semibold text-white uppercase tracking-wider mb-4">Legal</h4>
            <ul className="space-y-2 mb-6">
              {legalLinks.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="text-sm text-[#6b7280] hover:text-[#00d4ff] transition-colors duration-200">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
            <h4 className="text-sm font-semibold text-white uppercase tracking-wider mb-3">Languages</h4>
            <div className="flex gap-2">
              {['English', 'हिन्दी', 'বাংলা'].map((lang) => (
                <span key={lang} className="text-xs px-2.5 py-1 rounded-full bg-white/5 border border-white/10 text-[#9ca3af]">
                  {lang}
                </span>
              ))}
            </div>
          </div>
        </div>

        <div className="pt-8 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-[#4b5563] text-center">
            © {new Date().getFullYear()} MarketSathi AI. All rights reserved. Free for everyone.
          </p>
          <div className="flex items-center gap-4">
            <Globe className="w-4 h-4 text-[#4b5563] hover:text-[#00d4ff] cursor-pointer transition-colors" />
            <Twitter className="w-4 h-4 text-[#4b5563] hover:text-[#00d4ff] cursor-pointer transition-colors" />
            <Github className="w-4 h-4 text-[#4b5563] hover:text-[#00d4ff] cursor-pointer transition-colors" />
            <Mail className="w-4 h-4 text-[#4b5563] hover:text-[#00d4ff] cursor-pointer transition-colors" />
          </div>
        </div>
      </div>
    </footer>
  );
}

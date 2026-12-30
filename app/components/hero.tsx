'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Search, Sparkles, TrendingUp, ArrowRight, ChevronRight } from 'lucide-react';

const stats = [
  { label: 'Stocks Tracked', value: '10,000+' },
  { label: 'AI Insights Daily', value: '50K+' },
  { label: 'Market Data Points', value: '1M+' },
  { label: 'Languages', value: '3+' },
];

const suggestions = [
  'Analyze NIFTY 50 trends today',
  'Generate a business plan for a food delivery startup',
  'Find trending products in India 2025',
  'Compare Reliance vs TCS stocks',
  'What are the best sectors to invest in now?',
];

export default function Hero() {
  const [query, setQuery] = useState('');
  const [focused, setFocused] = useState(false);

  return (
    <section className="relative min-h-screen flex items-center justify-center pt-16 px-4">
      <div className="max-w-5xl mx-auto text-center">
        {/* Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r from-[#00d4ff]/10 to-[#7b2cbf]/10 border border-[#00d4ff]/20 mb-8 backdrop-blur-sm">
          <Sparkles className="w-4 h-4 text-[#00d4ff]" />
          <span className="text-sm text-[#00d4ff] font-medium">100% Free • No Hidden Charges</span>
          <span className="w-1.5 h-1.5 rounded-full bg-[#00d4ff] animate-pulse" />
        </div>

        {/* Headline */}
        <h1 className="text-5xl sm:text-6xl lg:text-7xl font-black tracking-tight leading-none mb-6">
          <span className="text-white">Your Smartest</span>
          <br />
          <span className="bg-gradient-to-r from-[#00d4ff] via-[#7b2cbf] to-[#00d4ff] bg-clip-text text-transparent animate-gradient bg-[length:200%_auto]">
            AI Companion
          </span>
          <br />
          <span className="text-white">for Every Market</span>
        </h1>

        <p className="text-lg sm:text-xl text-[#9ca3af] max-w-2xl mx-auto mb-10 leading-relaxed">
          Real-time stock intelligence, business analytics, e-commerce research, and AI-powered market insights — all in one platform, completely free.
        </p>

        {/* AI Search */}
        <div className="relative max-w-2xl mx-auto mb-12">
          <div className={`relative flex items-center rounded-2xl transition-all duration-300 ${
            focused
              ? 'bg-white/8 border border-[#00d4ff]/60 shadow-[0_0_30px_rgba(0,212,255,0.15)]'
              : 'bg-white/5 border border-white/10 hover:border-white/20'
          }`}>
            <Search className="absolute left-5 w-5 h-5 text-[#00d4ff]" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              onFocus={() => setFocused(true)}
              onBlur={() => setTimeout(() => setFocused(false), 150)}
              placeholder="Ask MarketSathi AI anything about markets..."
              className="w-full bg-transparent pl-13 pr-32 py-5 text-base text-white placeholder-[#4b5563] outline-none"
            />
            <Link
              href={query ? `/research?q=${encodeURIComponent(query)}` : '/research'}
              className="absolute right-3 flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-[#00d4ff] to-[#7b2cbf] text-white text-sm font-semibold hover:shadow-lg hover:shadow-[#00d4ff]/25 transition-all duration-200"
            >
              <Sparkles className="w-4 h-4" />
              Ask AI
            </Link>
          </div>

          {/* Suggestions */}
          {focused && (
            <div className="absolute top-full mt-2 w-full rounded-2xl bg-[#0d0d1a]/95 border border-white/10 backdrop-blur-xl shadow-2xl overflow-hidden z-10">
              <p className="text-xs text-[#4b5563] px-5 pt-3 pb-1 font-medium uppercase tracking-wider">Suggested queries</p>
              {suggestions.map((s, i) => (
                <button
                  key={i}
                  onMouseDown={() => setQuery(s)}
                  className="w-full text-left flex items-center gap-3 px-5 py-3 hover:bg-white/5 transition-colors text-sm text-[#9ca3af] hover:text-white"
                >
                  <ChevronRight className="w-3.5 h-3.5 text-[#00d4ff]" />
                  {s}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16">
          <Link
            href="/dashboard"
            className="flex items-center gap-3 px-8 py-4 rounded-2xl bg-gradient-to-r from-[#00d4ff] to-[#7b2cbf] text-white font-bold text-lg shadow-2xl shadow-[#00d4ff]/20 hover:shadow-[#00d4ff]/40 hover:scale-105 transition-all duration-300"
          >
            <TrendingUp className="w-5 h-5" />
            Explore MarketSathi AI – Free
            <ArrowRight className="w-5 h-5" />
          </Link>
          <Link
            href="/stocks"
            className="flex items-center gap-2 px-6 py-4 rounded-2xl border border-white/15 text-white font-semibold hover:bg-white/5 hover:border-white/30 transition-all duration-300"
          >
            Live Market Data
            <ChevronRight className="w-4 h-4" />
          </Link>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 max-w-2xl mx-auto">
          {stats.map((s, i) => (
            <div
              key={i}
              className="flex flex-col items-center px-4 py-4 rounded-2xl bg-white/3 border border-white/8 backdrop-blur-sm hover:border-[#00d4ff]/20 transition-colors"
            >
              <span className="text-2xl font-black bg-gradient-to-r from-[#00d4ff] to-[#7b2cbf] bg-clip-text text-transparent">
                {s.value}
              </span>
              <span className="text-xs text-[#6b7280] mt-1 text-center">{s.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import {
  TrendingUp, TrendingDown, BarChart2, Activity, Sparkles,
  RefreshCw, Eye, Plus, ChevronRight, Info
} from 'lucide-react';

// Simulated market overview data — always labeled as such
const MARKET_OVERVIEW = [
  { name: 'NIFTY 50', value: '—', change: '—', note: 'Live data requires ALPHA_VANTAGE_API_KEY' },
  { name: 'SENSEX', value: '—', change: '—', note: 'Live data requires ALPHA_VANTAGE_API_KEY' },
  { name: 'BANK NIFTY', value: '—', change: '—', note: 'Live data requires ALPHA_VANTAGE_API_KEY' },
  { name: 'NIFTY IT', value: '—', change: '—', note: 'Live data requires ALPHA_VANTAGE_API_KEY' },
];

const quickLinks = [
  { title: 'Live Stocks', href: '/stocks', icon: TrendingUp, color: '#00d4ff' },
  { title: 'Business Plan', href: '/business', icon: BarChart2, color: '#7b2cbf' },
  { title: 'E-Commerce', href: '/ecommerce', icon: Activity, color: '#10b981' },
  { title: 'AI Research', href: '/research', icon: Sparkles, color: '#f59e0b' },
];

export default function DashboardPage() {
  const [loading, setLoading] = useState(false);
  const [watchlist] = useState(['RELIANCE', 'TCS', 'HDFC BANK', 'INFOSYS', 'WIPRO']);

  return (
    <div className="min-h-screen bg-[#0a0a0f] text-white p-6 max-w-7xl mx-auto">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
        <div>
          <h1 className="text-3xl font-black">
            <span className="bg-gradient-to-r from-[#00d4ff] to-[#7b2cbf] bg-clip-text text-transparent">
              Smart Dashboard
            </span>
          </h1>
          <p className="text-[#9ca3af] text-sm mt-1">Your personalized market intelligence hub</p>
        </div>
        <div className="flex gap-3">
          <button
            onClick={() => setLoading(true)}
            className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white/5 border border-white/10 text-sm text-[#9ca3af] hover:text-white hover:bg-white/8 transition-all"
          >
            <RefreshCw className={`w-4 h-4 ${loading ? 'animate-spin text-[#00d4ff]' : ''}`} />
            Refresh
          </button>
          <Link
            href="/research"
            className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-gradient-to-r from-[#00d4ff] to-[#7b2cbf] text-white text-sm font-semibold"
          >
            <Sparkles className="w-4 h-4" />
            New Research
          </Link>
        </div>
      </div>

      {/* Market Overview */}
      <div className="mb-8">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-bold text-white">Market Overview</h2>
          <div className="flex items-center gap-1.5 text-xs text-[#f59e0b]">
            <Info className="w-3.5 h-3.5" />
            Configure API key for live data
          </div>
        </div>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {MARKET_OVERVIEW.map((m, i) => (
            <div key={i} className="p-5 rounded-2xl bg-white/3 border border-white/8 hover:border-[#00d4ff]/20 transition-all">
              <p className="text-xs text-[#6b7280] font-semibold uppercase tracking-wider mb-2">{m.name}</p>
              <p className="text-2xl font-black text-[#4b5563]">{m.value}</p>
              <p className="text-xs text-[#6b7280] mt-1">{m.change}</p>
              <p className="text-xs text-[#f59e0b]/80 mt-2 leading-tight">{m.note}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Quick links */}
      <div className="mb-8">
        <h2 className="text-lg font-bold text-white mb-4">Quick Access</h2>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          {quickLinks.map((q, i) => {
            const Icon = q.icon;
            return (
              <Link
                key={i}
                href={q.href}
                className="group flex flex-col items-center justify-center gap-3 p-6 rounded-2xl border border-white/8 bg-white/3 hover:border-white/15 hover:bg-white/5 transition-all hover:-translate-y-1"
              >
                <div
                  className="w-12 h-12 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform"
                  style={{ background: `${q.color}15`, border: `1px solid ${q.color}25` }}
                >
                  <Icon className="w-6 h-6" style={{ color: q.color }} />
                </div>
                <span className="text-sm font-semibold text-[#9ca3af] group-hover:text-white transition-colors">{q.title}</span>
              </Link>
            );
          })}
        </div>
      </div>

      {/* Watchlist */}
      <div className="mb-8">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-bold text-white">My Watchlist</h2>
          <Link href="/stocks" className="flex items-center gap-1 text-sm text-[#00d4ff] hover:underline">
            <Plus className="w-4 h-4" /> Add Stock
          </Link>
        </div>
        <div className="rounded-2xl border border-white/8 bg-white/3 overflow-hidden">
          <div className="grid grid-cols-3 px-5 py-3 text-xs text-[#6b7280] font-semibold uppercase tracking-wider border-b border-white/5">
            <span>Symbol</span>
            <span className="text-center">Price</span>
            <span className="text-right">Change</span>
          </div>
          {watchlist.map((sym, i) => (
            <Link
              key={i}
              href={`/stocks?q=${sym}`}
              className="grid grid-cols-3 px-5 py-3.5 hover:bg-white/5 transition-colors border-b border-white/5 last:border-0"
            >
              <span className="font-semibold text-white text-sm">{sym}</span>
              <span className="text-center text-sm text-[#4b5563]">— ₹</span>
              <span className="text-right text-sm text-[#4b5563]">—</span>
            </Link>
          ))}
          <div className="px-5 py-3 text-xs text-[#f59e0b]/80">
            ⚠️ Live prices require a configured market data API key in .env
          </div>
        </div>
      </div>

      {/* AI Insight */}
      <div className="p-6 rounded-2xl border border-[#7b2cbf]/20 bg-gradient-to-r from-[#7b2cbf]/5 to-[#00d4ff]/5">
        <div className="flex items-center gap-3 mb-3">
          <Sparkles className="w-5 h-5 text-[#7b2cbf]" />
          <h3 className="font-bold text-white">AI Market Insight</h3>
        </div>
        <p className="text-sm text-[#9ca3af] leading-relaxed mb-4">
          Configure your AI API key in <code className="text-[#00d4ff] bg-white/5 px-1.5 py-0.5 rounded">.env</code> to receive personalized AI-powered market insights, trend summaries, and investment research tailored to your watchlist.
        </p>
        <Link
          href="/research"
          className="inline-flex items-center gap-2 text-sm text-[#7b2cbf] font-semibold hover:underline"
        >
          Start a research project <ChevronRight className="w-4 h-4" />
        </Link>
      </div>
    </div>
  );
}

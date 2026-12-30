'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import {
  TrendingUp, Briefcase, ShoppingCart, FlaskConical,
  LayoutDashboard, MessageSquare, ArrowRight, ChevronRight,
} from 'lucide-react';

const features = [
  {
    icon: TrendingUp,
    title: 'Stock Market Intelligence',
    description: 'Real-time NIFTY 50, SENSEX, global indices, technical analysis, AI forecasting with uncertainty indicators.',
    href: '/stocks',
    color: '#00d4ff',
    tags: ['Live Prices', 'AI Forecast', 'Charts'],
  },
  {
    icon: Briefcase,
    title: 'Business Intelligence',
    description: 'AI-generated business plans, competitor analysis, industry research, pricing strategies & marketing recommendations.',
    href: '/business',
    color: '#7b2cbf',
    tags: ['Business Plan', 'Competitor Analysis', 'Strategy'],
  },
  {
    icon: ShoppingCart,
    title: 'E-Commerce Intelligence',
    description: 'Discover trending products, demand analysis, competitor pricing, and sales insights for Indian & global markets.',
    href: '/ecommerce',
    color: '#06b6d4',
    tags: ['Trending Products', 'Pricing', 'Demand'],
  },
  {
    icon: FlaskConical,
    title: 'AI Research Lab',
    description: 'Generate deep market reports, compare companies, export PDF reports, and save research projects.',
    href: '/research',
    color: '#8b5cf6',
    tags: ['Market Reports', 'PDF Export', 'Compare'],
  },
  {
    icon: LayoutDashboard,
    title: 'Smart Dashboard',
    description: 'Personalized market overview, interactive charts, watchlists, recent research and AI recommendations.',
    href: '/dashboard',
    color: '#10b981',
    tags: ['Watchlist', 'Trends', 'Personalized'],
  },
  {
    icon: MessageSquare,
    title: 'AI Market Assistant',
    description: 'Multilingual AI chatbot for market research, natural language questions, and conversational intelligence.',
    href: '/assistant',
    color: '#f59e0b',
    tags: ['English', 'Hindi', 'Bengali'],
  },
];

export default function Features() {
  const [hovered, setHovered] = useState<number | null>(null);

  return (
    <section className="relative py-24 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Heading */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#7b2cbf]/10 border border-[#7b2cbf]/20 mb-5">
            <span className="text-sm text-[#7b2cbf] font-semibold">Platform Features</span>
          </div>
          <h2 className="text-4xl sm:text-5xl font-black text-white mb-4">
            Everything You Need for{' '}
            <span className="bg-gradient-to-r from-[#00d4ff] to-[#7b2cbf] bg-clip-text text-transparent">
              Market Mastery
            </span>
          </h2>
          <p className="text-[#9ca3af] text-lg max-w-2xl mx-auto">
            Six powerful modules powered by AI — giving you an edge in stocks, business, and e-commerce research.
          </p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((f, i) => {
            const Icon = f.icon;
            return (
              <Link
                key={i}
                href={f.href}
                onMouseEnter={() => setHovered(i)}
                onMouseLeave={() => setHovered(null)}
                className="group relative flex flex-col p-6 rounded-2xl border border-white/8 bg-white/3 backdrop-blur-sm hover:border-white/15 hover:bg-white/5 transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl"
                style={hovered === i ? { borderColor: `${f.color}30`, boxShadow: `0 20px 60px ${f.color}10` } : {}}
              >
                {/* Icon */}
                <div
                  className="w-12 h-12 rounded-xl flex items-center justify-center mb-5 transition-transform duration-300 group-hover:scale-110"
                  style={{ background: `${f.color}15`, border: `1px solid ${f.color}25` }}
                >
                  <Icon className="w-6 h-6" style={{ color: f.color }} />
                </div>

                <h3 className="text-lg font-bold text-white mb-2">{f.title}</h3>
                <p className="text-sm text-[#9ca3af] leading-relaxed flex-1">{f.description}</p>

                {/* Tags */}
                <div className="flex flex-wrap gap-2 mt-5">
                  {f.tags.map((t) => (
                    <span
                      key={t}
                      className="text-xs px-2.5 py-1 rounded-full font-medium"
                      style={{ background: `${f.color}12`, color: f.color, border: `1px solid ${f.color}20` }}
                    >
                      {t}
                    </span>
                  ))}
                </div>

                {/* Arrow */}
                <div className="flex items-center gap-1 mt-5 text-sm font-semibold transition-all duration-200 group-hover:gap-2" style={{ color: f.color }}>
                  Explore
                  <ArrowRight className="w-4 h-4" />
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}

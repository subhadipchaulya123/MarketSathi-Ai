'use client';

import React from 'react';
import Link from 'next/link';
import { CheckCircle, TrendingUp, ArrowRight } from 'lucide-react';

const perks = [
  'Full Stock Market Intelligence',
  'AI Business Plan Generator',
  'E-Commerce Trend Analysis',
  'AI Research Lab & PDF Export',
  'Smart Dashboard & Watchlists',
  'Multilingual AI Assistant',
  'Unlimited Market Research',
  'No Credit Card Required',
];

export default function Pricing() {
  return (
    <section className="relative py-24 px-4">
      <div className="max-w-4xl mx-auto text-center">
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#00d4ff]/10 border border-[#00d4ff]/20 mb-6">
          <span className="text-sm text-[#00d4ff] font-semibold">Pricing</span>
        </div>
        <h2 className="text-4xl sm:text-5xl font-black text-white mb-4">
          Completely{' '}
          <span className="bg-gradient-to-r from-[#00d4ff] to-[#7b2cbf] bg-clip-text text-transparent">
            Free Forever
          </span>
        </h2>
        <p className="text-[#9ca3af] text-lg max-w-xl mx-auto mb-12">
          MarketSathi AI is free for everyone. No subscriptions, no hidden charges, no premium tiers. Just pure market intelligence.
        </p>

        {/* Single card */}
        <div className="relative mx-auto max-w-lg p-8 rounded-3xl border border-[#00d4ff]/25 bg-gradient-to-b from-[#00d4ff]/5 to-[#7b2cbf]/5 backdrop-blur-xl shadow-2xl shadow-[#00d4ff]/10">
          <div className="absolute -top-4 left-1/2 -translate-x-1/2 px-6 py-1.5 rounded-full bg-gradient-to-r from-[#00d4ff] to-[#7b2cbf] text-white text-sm font-bold shadow-lg">
            FREE — Always
          </div>

          <div className="mt-4 mb-8 text-center">
            <div className="text-7xl font-black bg-gradient-to-r from-[#00d4ff] to-[#7b2cbf] bg-clip-text text-transparent">
              ₹0
            </div>
            <p className="text-[#9ca3af] mt-1">per month • forever</p>
          </div>

          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-left mb-8">
            {perks.map((p, i) => (
              <li key={i} className="flex items-center gap-3 text-sm text-[#d1d5db]">
                <CheckCircle className="w-4 h-4 text-[#00d4ff] flex-shrink-0" />
                {p}
              </li>
            ))}
          </ul>

          <Link
            href="/dashboard"
            className="flex items-center justify-center gap-3 w-full py-4 rounded-2xl bg-gradient-to-r from-[#00d4ff] to-[#7b2cbf] text-white font-bold text-lg shadow-xl hover:shadow-[#00d4ff]/30 hover:scale-105 transition-all duration-300"
          >
            <TrendingUp className="w-5 h-5" />
            Explore MarketSathi AI – Free
            <ArrowRight className="w-5 h-5" />
          </Link>
        </div>
      </div>
    </section>
  );
}

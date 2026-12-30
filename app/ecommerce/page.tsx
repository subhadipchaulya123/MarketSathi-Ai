'use client';

import React, { useState } from 'react';
import { ShoppingCart, TrendingUp, Search, Sparkles, Loader2, Package } from 'lucide-react';

const categories = [
  'Electronics', 'Fashion & Apparel', 'Home & Kitchen', 'Health & Beauty',
  'Sports & Fitness', 'Baby & Kids', 'Books & Stationery', 'Food & Grocery', 'Toys & Games',
];

const tools = [
  { key: 'trending', label: 'Trending Products' },
  { key: 'demand', label: 'Demand Analysis' },
  { key: 'pricing', label: 'Competitor Pricing' },
  { key: 'research', label: 'Product Research' },
];

export default function EcommercePage() {
  const [activeTool, setActiveTool] = useState('trending');
  const [form, setForm] = useState({ product: '', category: '', market: 'India', budget: '' });
  const [result, setResult] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const run = async () => {
    setLoading(true); setError(''); setResult('');
    try {
      const res = await fetch('/api/ecommerce', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ tool: activeTool, ...form }),
      });
      const data = await res.json();
      if (data.error) setError(data.error);
      else setResult(data.result);
    } catch {
      setError('Request failed. Check your AI API configuration in .env.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#0a0a0f] text-white p-6 max-w-7xl mx-auto">
      <div className="mb-8">
        <h1 className="text-3xl font-black mb-2">
          <span className="bg-gradient-to-r from-[#10b981] to-[#00d4ff] bg-clip-text text-transparent">
            E-Commerce Intelligence
          </span>
        </h1>
        <p className="text-[#9ca3af]">Discover trending products, demand analysis, and pricing insights.</p>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-8">
        {tools.map((t) => (
          <button
            key={t.key}
            onClick={() => { setActiveTool(t.key); setResult(''); setError(''); }}
            className={`flex items-center justify-center gap-2 py-3 px-4 rounded-2xl text-sm font-semibold transition-all ${
              activeTool === t.key
                ? 'bg-gradient-to-r from-[#10b981]/20 to-[#00d4ff]/10 text-white border border-[#10b981]/40'
                : 'bg-white/3 border border-white/8 text-[#9ca3af] hover:text-white hover:border-white/15'
            }`}
          >
            {activeTool === t.key ? <ShoppingCart className="w-4 h-4 text-[#10b981]" /> : <Package className="w-4 h-4" />}
            {t.label}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Input form */}
        <div className="p-6 rounded-2xl border border-white/8 bg-white/3 space-y-4 h-fit">
          <h2 className="font-bold text-white flex items-center gap-2">
            <Search className="w-5 h-5 text-[#10b981]" />
            {tools.find((t) => t.key === activeTool)?.label}
          </h2>

          <div>
            <label className="block text-xs text-[#6b7280] font-semibold mb-1.5">Product / Niche</label>
            <input
              type="text"
              value={form.product}
              onChange={(e) => setForm((p) => ({ ...p, product: e.target.value }))}
              placeholder="e.g. wireless earbuds, yoga mats..."
              className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm text-white placeholder-[#4b5563] outline-none focus:border-[#10b981]/50 transition-colors"
            />
          </div>

          <div>
            <label className="block text-xs text-[#6b7280] font-semibold mb-1.5">Category</label>
            <select
              value={form.category}
              onChange={(e) => setForm((p) => ({ ...p, category: e.target.value }))}
              className="w-full bg-[#0d0d1a] border border-white/10 rounded-xl px-4 py-3 text-sm text-white outline-none focus:border-[#10b981]/50 transition-colors"
            >
              <option value="">Select category</option>
              {categories.map((c) => <option key={c} value={c}>{c}</option>)}
            </select>
          </div>

          <div>
            <label className="block text-xs text-[#6b7280] font-semibold mb-1.5">Market</label>
            <select
              value={form.market}
              onChange={(e) => setForm((p) => ({ ...p, market: e.target.value }))}
              className="w-full bg-[#0d0d1a] border border-white/10 rounded-xl px-4 py-3 text-sm text-white outline-none focus:border-[#10b981]/50 transition-colors"
            >
              {['India', 'Global', 'USA', 'UK', 'Southeast Asia'].map((m) => (
                <option key={m} value={m}>{m}</option>
              ))}
            </select>
          </div>

          <button
            onClick={run}
            disabled={loading}
            className="flex items-center justify-center gap-2 w-full px-6 py-3 rounded-xl bg-gradient-to-r from-[#10b981] to-[#00d4ff] text-white font-semibold disabled:opacity-50 hover:opacity-90 transition-opacity"
          >
            {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : <Sparkles className="w-5 h-5" />}
            {loading ? 'Analyzing...' : 'Analyze with AI'}
          </button>
        </div>

        {/* Result */}
        <div className="lg:col-span-2">
          {error && (
            <div className="p-4 rounded-2xl bg-red-500/10 border border-red-500/20 text-red-400 text-sm mb-4">{error}</div>
          )}

          {result ? (
            <div className="p-6 rounded-2xl border border-[#10b981]/20 bg-white/3 h-full">
              <h3 className="font-bold text-white flex items-center gap-2 mb-4">
                <TrendingUp className="w-5 h-5 text-[#10b981]" /> Analysis Result
              </h3>
              <pre className="whitespace-pre-wrap text-sm text-[#d1d5db] leading-relaxed font-sans">{result}</pre>
              <p className="text-xs text-[#4b5563] mt-4">⚠️ AI-generated insights. Verify market data independently.</p>
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center h-full py-20 text-center rounded-2xl border border-dashed border-white/8">
              <ShoppingCart className="w-16 h-16 text-[#1f2937] mb-4" />
              <p className="text-[#4b5563]">Select a tool and run analysis to see results</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

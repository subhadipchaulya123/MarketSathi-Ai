'use client';

import React, { useState } from 'react';
import { Search, TrendingUp, TrendingDown, Info, BarChart2, Loader2 } from 'lucide-react';

interface StockResult {
  symbol: string;
  name: string;
  price: string;
  change: string;
  changePercent: string;
  volume: string;
  marketCap: string;
  pe: string;
  error?: string;
}

const popularStocks = ['RELIANCE.BSE', 'TCS.BSE', 'HDFC BANK', 'INFY', 'WIPRO', 'NIFTY50'];

export default function StocksPage() {
  const [query, setQuery] = useState('');
  const [result, setResult] = useState<StockResult | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const search = async (sym?: string) => {
    const q = (sym || query).trim();
    if (!q) return;
    setLoading(true);
    setError('');
    setResult(null);
    try {
      const res = await fetch(`/api/stocks?symbol=${encodeURIComponent(q)}`);
      const data = await res.json();
      if (data.error) setError(data.error);
      else setResult(data);
    } catch {
      setError('Failed to fetch stock data. Please check your connection.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#0a0a0f] text-white p-6 max-w-5xl mx-auto">
      <div className="mb-8">
        <h1 className="text-3xl font-black mb-2">
          <span className="bg-gradient-to-r from-[#00d4ff] to-[#7b2cbf] bg-clip-text text-transparent">
            Stock Market Intelligence
          </span>
        </h1>
        <p className="text-[#9ca3af]">Search Indian & global stocks. Live data via Alpha Vantage API.</p>
      </div>

      {/* Search */}
      <div className="flex gap-3 mb-5">
        <div className="flex-1 relative">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-[#4b5563]" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && search()}
            placeholder="Enter symbol: RELIANCE.BSE, TCS, INFY..."
            className="w-full bg-white/5 border border-white/10 rounded-2xl pl-12 pr-4 py-4 text-white placeholder-[#4b5563] outline-none focus:border-[#00d4ff]/40 transition-colors"
          />
        </div>
        <button
          onClick={() => search()}
          disabled={loading}
          className="px-6 py-4 rounded-2xl bg-gradient-to-r from-[#00d4ff] to-[#7b2cbf] text-white font-semibold flex items-center gap-2 disabled:opacity-50 hover:opacity-90 transition-opacity"
        >
          {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : <Search className="w-5 h-5" />}
          Search
        </button>
      </div>

      {/* Popular */}
      <div className="flex flex-wrap gap-2 mb-8">
        {popularStocks.map((s) => (
          <button
            key={s}
            onClick={() => { setQuery(s); search(s); }}
            className="px-3.5 py-1.5 rounded-xl bg-white/5 border border-white/10 text-xs text-[#9ca3af] hover:text-white hover:border-[#00d4ff]/30 transition-all"
          >
            {s}
          </button>
        ))}
      </div>

      

      {/* Error */}
      {error && (
        <div className="p-4 rounded-2xl bg-red-500/10 border border-red-500/20 text-red-400 text-sm mb-6">{error}</div>
      )}

      {/* Result */}
      {result && (
        <div className="rounded-2xl border border-white/10 bg-white/3 overflow-hidden">
          <div className="p-6 border-b border-white/5">
            <div className="flex items-start justify-between gap-4">
              <div>
                <h2 className="text-2xl font-black text-white">{result.symbol}</h2>
                <p className="text-[#9ca3af] text-sm mt-1">{result.name}</p>
              </div>
              <div className="text-right">
                <p className="text-3xl font-black text-white">{result.price}</p>
                <p className={`text-sm font-semibold mt-1 flex items-center justify-end gap-1 ${
                  result.changePercent?.startsWith('-') ? 'text-red-400' : 'text-emerald-400'
                }`}>
                  {result.changePercent?.startsWith('-') ? <TrendingDown className="w-4 h-4" /> : <TrendingUp className="w-4 h-4" />}
                  {result.change} ({result.changePercent})
                </p>
              </div>
            </div>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-0 divide-x divide-y divide-white/5">
            {[
              { label: 'Volume', value: result.volume },
              { label: 'Market Cap', value: result.marketCap },
              { label: 'P/E Ratio', value: result.pe },
            ].map((m, i) => (
              <div key={i} className="p-5">
                <p className="text-xs text-[#6b7280] uppercase tracking-wider mb-1">{m.label}</p>
                <p className="font-bold text-white">{m.value || '—'}</p>
              </div>
            ))}
          </div>
          <div className="p-4 text-xs text-[#4b5563] border-t border-white/5">
            ⚠️ For educational purposes only. Not financial advice.
          </div>
        </div>
      )}

      {/* Empty state */}
      {!result && !error && !loading && (
        <div className="flex flex-col items-center justify-center py-20 text-center">
          <BarChart2 className="w-16 h-16 text-[#1f2937] mb-4" />
          <p className="text-[#4b5563] text-lg font-semibold">Search for a stock to get started</p>
          <p className="text-[#374151] text-sm mt-2">Try RELIANCE.BSE, TCS.BSE or any NSE/BSE symbol</p>
        </div>
      )}
    </div>
  );
}

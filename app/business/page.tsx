'use client';

import React, { useState } from 'react';
import { Briefcase, Sparkles, Loader2, Download, ChevronRight } from 'lucide-react';

const industries = [
  'Food & Beverage', 'Technology', 'E-Commerce', 'Healthcare', 'Education',
  'Fashion & Apparel', 'Real Estate', 'Finance & Fintech', 'Agriculture', 'Logistics',
];

const tools = [
  { label: 'Business Plan Generator', key: 'plan' },
  { label: 'Business Idea Generator', key: 'idea' },
  { label: 'Competitor Analysis', key: 'competitor' },
  { label: 'Pricing Strategy', key: 'pricing' },
  { label: 'Marketing Recommendations', key: 'marketing' },
];

export default function BusinessPage() {
  const [activeTool, setActiveTool] = useState('plan');
  const [form, setForm] = useState({ business: '', industry: '', location: 'India', budget: '', context: '' });
  const [result, setResult] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const run = async () => {
    if (!form.business.trim()) return;
    setLoading(true); setError(''); setResult('');
    try {
      const res = await fetch('/api/business', {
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

  const downloadTxt = () => {
    const blob = new Blob([result], { type: 'text/plain' });
    const a = document.createElement('a'); a.href = URL.createObjectURL(blob);
    a.download = `marketsathi-${activeTool}-${Date.now()}.txt`; a.click();
  };

  return (
    <div className="min-h-screen bg-[#0a0a0f] text-white p-6 max-w-7xl mx-auto">
      <div className="mb-8">
        <h1 className="text-3xl font-black mb-2">
          <span className="bg-gradient-to-r from-[#7b2cbf] to-[#00d4ff] bg-clip-text text-transparent">
            Business Intelligence
          </span>
        </h1>
        <p className="text-[#9ca3af]">AI-powered business planning, competitor analysis & market strategy.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Tools sidebar */}
        <div className="lg:col-span-1">
          <p className="text-xs text-[#6b7280] uppercase tracking-wider font-semibold mb-3">AI Tools</p>
          <div className="flex flex-col gap-1">
            {tools.map((t) => (
              <button
                key={t.key}
                onClick={() => { setActiveTool(t.key); setResult(''); setError(''); }}
                className={`flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium text-left transition-all ${
                  activeTool === t.key
                    ? 'bg-gradient-to-r from-[#7b2cbf]/20 to-[#00d4ff]/10 text-white border border-[#7b2cbf]/30'
                    : 'text-[#9ca3af] hover:text-white hover:bg-white/5'
                }`}
              >
                <ChevronRight className={`w-4 h-4 flex-shrink-0 ${activeTool === t.key ? 'text-[#7b2cbf]' : 'text-[#374151]'}`} />
                {t.label}
              </button>
            ))}
          </div>
        </div>

        {/* Main panel */}
        <div className="lg:col-span-3 space-y-5">
          <div className="p-6 rounded-2xl border border-white/8 bg-white/3 space-y-4">
            <h2 className="font-bold text-white text-lg flex items-center gap-2">
              <Briefcase className="w-5 h-5 text-[#7b2cbf]" />
              {tools.find((t) => t.key === activeTool)?.label}
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs text-[#6b7280] font-semibold mb-1.5">Business / Idea *</label>
                <input
                  type="text"
                  value={form.business}
                  onChange={(e) => setForm((p) => ({ ...p, business: e.target.value }))}
                  placeholder="e.g. Cloud kitchen startup"
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm text-white placeholder-[#4b5563] outline-none focus:border-[#7b2cbf]/50 transition-colors"
                />
              </div>
              <div>
                <label className="block text-xs text-[#6b7280] font-semibold mb-1.5">Industry</label>
                <select
                  value={form.industry}
                  onChange={(e) => setForm((p) => ({ ...p, industry: e.target.value }))}
                  className="w-full bg-[#0d0d1a] border border-white/10 rounded-xl px-4 py-3 text-sm text-white outline-none focus:border-[#7b2cbf]/50 transition-colors"
                >
                  <option value="">Select industry</option>
                  {industries.map((i) => <option key={i} value={i}>{i}</option>)}
                </select>
              </div>
              <div>
                <label className="block text-xs text-[#6b7280] font-semibold mb-1.5">Location / Market</label>
                <input
                  type="text"
                  value={form.location}
                  onChange={(e) => setForm((p) => ({ ...p, location: e.target.value }))}
                  placeholder="India, Mumbai, Global..."
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm text-white placeholder-[#4b5563] outline-none focus:border-[#7b2cbf]/50 transition-colors"
                />
              </div>
              <div>
                <label className="block text-xs text-[#6b7280] font-semibold mb-1.5">Budget (optional)</label>
                <input
                  type="text"
                  value={form.budget}
                  onChange={(e) => setForm((p) => ({ ...p, budget: e.target.value }))}
                  placeholder="₹5L, $10K, etc."
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm text-white placeholder-[#4b5563] outline-none focus:border-[#7b2cbf]/50 transition-colors"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs text-[#6b7280] font-semibold mb-1.5">Additional Context</label>
              <textarea
                value={form.context}
                onChange={(e) => setForm((p) => ({ ...p, context: e.target.value }))}
                placeholder="Any specific requirements, target audience, unique angle..."
                rows={3}
                className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm text-white placeholder-[#4b5563] outline-none focus:border-[#7b2cbf]/50 transition-colors resize-none"
              />
            </div>

            <button
              onClick={run}
              disabled={loading || !form.business.trim()}
              className="flex items-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-[#7b2cbf] to-[#00d4ff] text-white font-semibold disabled:opacity-50 hover:opacity-90 transition-opacity"
            >
              {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : <Sparkles className="w-5 h-5" />}
              {loading ? 'Generating...' : 'Generate with AI'}
            </button>
          </div>

          {error && (
            <div className="p-4 rounded-2xl bg-red-500/10 border border-red-500/20 text-red-400 text-sm">{error}</div>
          )}

          {result && (
            <div className="p-6 rounded-2xl border border-[#7b2cbf]/20 bg-white/3">
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-bold text-white flex items-center gap-2"><Sparkles className="w-5 h-5 text-[#7b2cbf]" /> AI Result</h3>
                <button onClick={downloadTxt} className="flex items-center gap-1.5 text-sm text-[#9ca3af] hover:text-white px-3 py-1.5 rounded-lg bg-white/5 hover:bg-white/8 transition-all">
                  <Download className="w-4 h-4" /> Export
                </button>
              </div>
              <pre className="whitespace-pre-wrap text-sm text-[#d1d5db] leading-relaxed font-sans">{result}</pre>
              <p className="text-xs text-[#4b5563] mt-4">⚠️ AI-generated content. Verify before making business decisions.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

'use client';

import React, { useState } from 'react';
import { FlaskConical, Sparkles, Loader2, Download, FileText } from 'lucide-react';

const reportTypes = [
  'Market Analysis Report',
  'Company Deep Dive',
  'Industry Overview',
  'Competitor Comparison',
  'Investment Thesis',
  'SWOT Analysis',
  'Consumer Trend Analysis',
];

export default function ResearchPage() {
  const [form, setForm] = useState({ topic: '', reportType: 'Market Analysis Report', depth: 'comprehensive', language: 'English' });
  const [result, setResult] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const generate = async () => {
    if (!form.topic.trim()) return;
    setLoading(true); setError(''); setResult('');
    try {
      const res = await fetch('/api/research', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (data.error) setError(data.error);
      else setResult(data.result);
    } catch {
      setError('Request failed. Configure AI_API_KEY in .env.');
    } finally {
      setLoading(false);
    }
  };

  const exportPDF = async () => {
    try {
      const jsPDF = (await import('jspdf')).jsPDF;
      const doc = new jsPDF();
      doc.setFontSize(16);
      doc.setFont('helvetica', 'bold');
      doc.text(`MarketSathi AI — ${form.reportType}`, 15, 20);
      doc.setFontSize(12);
      doc.setFont('helvetica', 'normal');
      doc.text(`Topic: ${form.topic}`, 15, 32);
      doc.text(`Generated: ${new Date().toLocaleString()}`, 15, 40);
      doc.line(15, 44, 195, 44);
      doc.setFontSize(10);
      const lines = doc.splitTextToSize(result, 180);
      doc.text(lines, 15, 52);
      doc.save(`marketsathi-${form.reportType.replace(/\s/g, '-').toLowerCase()}.pdf`);
    } catch {
      alert('PDF export failed. jsPDF library may not be installed.');
    }
  };

  const exportTxt = () => {
    const content = `MarketSathi AI - ${form.reportType}\nTopic: ${form.topic}\nGenerated: ${new Date().toLocaleString()}\n\n${result}`;
    const blob = new Blob([content], { type: 'text/plain' });
    const a = document.createElement('a'); a.href = URL.createObjectURL(blob);
    a.download = `research-${Date.now()}.txt`; a.click();
  };

  return (
    <div className="min-h-screen bg-[#0a0a0f] text-white p-6 max-w-6xl mx-auto">
      <div className="mb-8">
        <h1 className="text-3xl font-black mb-2">
          <span className="bg-gradient-to-r from-[#8b5cf6] to-[#00d4ff] bg-clip-text text-transparent">
            AI Research Lab
          </span>
        </h1>
        <p className="text-[#9ca3af]">Generate comprehensive market reports, compare companies and export as PDF.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Config */}
        <div className="p-6 rounded-2xl border border-white/8 bg-white/3 space-y-4 h-fit">
          <h2 className="font-bold text-white flex items-center gap-2">
            <FlaskConical className="w-5 h-5 text-[#8b5cf6]" />
            Research Settings
          </h2>

          <div>
            <label className="block text-xs text-[#6b7280] font-semibold mb-1.5">Research Topic *</label>
            <textarea
              value={form.topic}
              onChange={(e) => setForm((p) => ({ ...p, topic: e.target.value }))}
              placeholder="e.g. Indian EV market 2025, Zomato vs Swiggy, impact of AI on fintech..."
              rows={4}
              className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm text-white placeholder-[#4b5563] outline-none focus:border-[#8b5cf6]/50 transition-colors resize-none"
            />
          </div>

          <div>
            <label className="block text-xs text-[#6b7280] font-semibold mb-1.5">Report Type</label>
            <select
              value={form.reportType}
              onChange={(e) => setForm((p) => ({ ...p, reportType: e.target.value }))}
              className="w-full bg-[#0d0d1a] border border-white/10 rounded-xl px-4 py-3 text-sm text-white outline-none focus:border-[#8b5cf6]/50 transition-colors"
            >
              {reportTypes.map((r) => <option key={r} value={r}>{r}</option>)}
            </select>
          </div>

          <div>
            <label className="block text-xs text-[#6b7280] font-semibold mb-1.5">Depth</label>
            <select
              value={form.depth}
              onChange={(e) => setForm((p) => ({ ...p, depth: e.target.value }))}
              className="w-full bg-[#0d0d1a] border border-white/10 rounded-xl px-4 py-3 text-sm text-white outline-none focus:border-[#8b5cf6]/50 transition-colors"
            >
              <option value="brief">Brief (500 words)</option>
              <option value="standard">Standard (1000 words)</option>
              <option value="comprehensive">Comprehensive (2000+ words)</option>
            </select>
          </div>

          <div>
            <label className="block text-xs text-[#6b7280] font-semibold mb-1.5">Language</label>
            <select
              value={form.language}
              onChange={(e) => setForm((p) => ({ ...p, language: e.target.value }))}
              className="w-full bg-[#0d0d1a] border border-white/10 rounded-xl px-4 py-3 text-sm text-white outline-none focus:border-[#8b5cf6]/50 transition-colors"
            >
              {['English', 'Hindi', 'Bengali'].map((l) => <option key={l} value={l}>{l}</option>)}
            </select>
          </div>

          <button
            onClick={generate}
            disabled={loading || !form.topic.trim()}
            className="flex items-center justify-center gap-2 w-full px-6 py-3.5 rounded-xl bg-gradient-to-r from-[#8b5cf6] to-[#00d4ff] text-white font-semibold disabled:opacity-50 hover:opacity-90 transition-opacity"
          >
            {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : <Sparkles className="w-5 h-5" />}
            {loading ? 'Generating Report...' : 'Generate Report'}
          </button>
        </div>

        {/* Report */}
        <div className="lg:col-span-2">
          {error && (
            <div className="p-4 rounded-2xl bg-red-500/10 border border-red-500/20 text-red-400 text-sm mb-4">{error}</div>
          )}

          {result ? (
            <div className="p-6 rounded-2xl border border-[#8b5cf6]/20 bg-white/3">
              <div className="flex items-center justify-between mb-4 flex-wrap gap-3">
                <h3 className="font-bold text-white flex items-center gap-2">
                  <FileText className="w-5 h-5 text-[#8b5cf6]" />
                  {form.reportType}
                </h3>
                <div className="flex gap-2">
                  <button onClick={exportTxt} className="flex items-center gap-1.5 text-sm text-[#9ca3af] hover:text-white px-3 py-1.5 rounded-lg bg-white/5 hover:bg-white/8 transition-all">
                    <Download className="w-4 h-4" /> TXT
                  </button>
                  <button onClick={exportPDF} className="flex items-center gap-1.5 text-sm text-white px-3 py-1.5 rounded-lg bg-gradient-to-r from-[#8b5cf6] to-[#7b2cbf] hover:opacity-90 transition-all">
                    <Download className="w-4 h-4" /> PDF
                  </button>
                </div>
              </div>
              <div className="text-xs text-[#4b5563] mb-4">Topic: {form.topic} • Language: {form.language}</div>
              <pre className="whitespace-pre-wrap text-sm text-[#d1d5db] leading-relaxed font-sans max-h-[60vh] overflow-y-auto">{result}</pre>
              <p className="text-xs text-[#4b5563] mt-4">⚠️ AI-generated research. Verify facts independently before making decisions.</p>
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center h-full py-28 text-center rounded-2xl border border-dashed border-white/8">
              <FlaskConical className="w-16 h-16 text-[#1f2937] mb-4" />
              <p className="text-[#4b5563] text-lg font-semibold">Ready to generate research</p>
              <p className="text-[#374151] text-sm mt-2">Fill in the topic and click Generate Report</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

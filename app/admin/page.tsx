'use client';

import React, { useState, useEffect } from 'react';
import { Users, Activity, Settings, Database, BarChart2, Shield, AlertCircle } from 'lucide-react';

const sections = [
  { key: 'overview', label: 'Overview', icon: BarChart2 },
  { key: 'users', label: 'Users', icon: Users },
  { key: 'api', label: 'API Config', icon: Settings },
  { key: 'db', label: 'Database', icon: Database },
];

export default function AdminPage() {
  const [active, setActive] = useState('overview');
  const [stats] = useState({ users: 0, queries: 0, reports: 0, uptime: '100%' });

  return (
    <div className="min-h-screen bg-[#0a0a0f] text-white p-6 max-w-7xl mx-auto">
      <div className="flex items-center gap-3 mb-8">
        <Shield className="w-7 h-7 text-[#7b2cbf]" />
        <div>
          <h1 className="text-3xl font-black">
            <span className="bg-gradient-to-r from-[#7b2cbf] to-[#00d4ff] bg-clip-text text-transparent">
              Admin Panel
            </span>
          </h1>
          <p className="text-[#9ca3af] text-sm mt-0.5">Platform management &amp; configuration</p>
        </div>
      </div>

      {/* Warning */}
      <div className="flex items-start gap-3 p-4 rounded-2xl bg-[#f59e0b]/5 border border-[#f59e0b]/15 mb-6">
        <AlertCircle className="w-5 h-5 text-[#f59e0b] flex-shrink-0 mt-0.5" />
        <p className="text-sm text-[#9ca3af]">
          Admin panel is protected. Configure <code className="text-[#00d4ff]">ADMIN_SECRET</code> in .env and add route-level auth middleware before deploying to production.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
        {/* Sidebar */}
        <div className="lg:col-span-1 flex flex-row lg:flex-col gap-2">
          {sections.map((s) => {
            const Icon = s.icon;
            return (
              <button
                key={s.key}
                onClick={() => setActive(s.key)}
                className={`flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium text-left transition-all ${
                  active === s.key
                    ? 'bg-gradient-to-r from-[#7b2cbf]/20 to-[#00d4ff]/10 text-white border border-[#7b2cbf]/30'
                    : 'text-[#9ca3af] hover:text-white hover:bg-white/5'
                }`}
              >
                <Icon className="w-4 h-4 flex-shrink-0" />
                <span className="hidden sm:block">{s.label}</span>
              </button>
            );
          })}
        </div>

        {/* Main */}
        <div className="lg:col-span-4">
          {active === 'overview' && (
            <div className="space-y-6">
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                {[
                  { label: 'Total Users', value: stats.users, color: '#00d4ff' },
                  { label: 'AI Queries', value: stats.queries, color: '#7b2cbf' },
                  { label: 'Reports Gen', value: stats.reports, color: '#10b981' },
                  { label: 'Uptime', value: stats.uptime, color: '#f59e0b' },
                ].map((m, i) => (
                  <div key={i} className="p-5 rounded-2xl border border-white/8 bg-white/3">
                    <p className="text-xs text-[#6b7280] uppercase tracking-wider mb-2">{m.label}</p>
                    <p className="text-2xl font-black" style={{ color: m.color }}>{m.value}</p>
                  </div>
                ))}
              </div>
              <div className="p-6 rounded-2xl border border-white/8 bg-white/3">
                <h3 className="font-bold text-white mb-3 flex items-center gap-2">
                  <Activity className="w-5 h-5 text-[#00d4ff]" /> System Status
                </h3>
                <div className="space-y-3">
                  {[
                    { label: 'Next.js App', status: 'Running', ok: true },
                    { label: 'AI API (Gemini)', status: process.env.AI_API_KEY ? 'Configured' : 'Key missing in .env', ok: false },
                    { label: 'Market Data API', status: 'Key needed in .env', ok: false },
                    { label: 'Database (PostgreSQL)', status: 'Configure DATABASE_URL in .env', ok: false },
                  ].map((s, i) => (
                    <div key={i} className="flex items-center justify-between py-2 border-b border-white/5 last:border-0">
                      <span className="text-sm text-[#9ca3af]">{s.label}</span>
                      <span className={`text-xs font-semibold px-2.5 py-1 rounded-full ${s.ok ? 'bg-emerald-500/10 text-emerald-400' : 'bg-[#f59e0b]/10 text-[#f59e0b]'}`}>
                        {s.status}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {active === 'api' && (
            <div className="p-6 rounded-2xl border border-white/8 bg-white/3">
              <h3 className="font-bold text-white mb-5">API Configuration</h3>
              <div className="space-y-4">
                {[
                  { key: 'AI_API_KEY', label: 'Gemini / AI API Key', hint: 'Get free key at ai.google.dev', required: true },
                  { key: 'ALPHA_VANTAGE_API_KEY', label: 'Alpha Vantage (Stock Data)', hint: 'Free tier: 25 calls/day at alphavantage.co', required: true },
                  { key: 'DATABASE_URL', label: 'PostgreSQL Database URL', hint: 'postgresql://user:pass@host:5432/db', required: true },
                  { key: 'GOOGLE_CLIENT_ID', label: 'Google OAuth Client ID', hint: 'For Google login', required: false },
                  { key: 'NEXTAUTH_SECRET', label: 'NextAuth Secret', hint: 'Random string for session encryption', required: true },
                ].map((v, i) => (
                  <div key={i} className="p-4 rounded-xl bg-white/3 border border-white/8">
                    <div className="flex items-center gap-2 mb-1">
                      <code className="text-sm text-[#00d4ff] font-mono">{v.key}</code>
                      {v.required && <span className="text-xs text-red-400 font-semibold">required</span>}
                    </div>
                    <p className="text-xs text-[#6b7280]">{v.hint}</p>
                  </div>
                ))}
                <p className="text-xs text-[#4b5563] mt-4">Configure these in your <code className="text-[#00d4ff]">.env</code> file. Never commit secrets to version control.</p>
              </div>
            </div>
          )}

          {active === 'users' && (
            <div className="p-6 rounded-2xl border border-white/8 bg-white/3">
              <h3 className="font-bold text-white mb-3">User Management</h3>
              <p className="text-sm text-[#9ca3af] mb-4">Set up Prisma and PostgreSQL to enable user management. See <code className="text-[#00d4ff]">prisma/schema.prisma</code>.</p>
              <div className="p-4 rounded-xl bg-[#f59e0b]/5 border border-[#f59e0b]/15 text-xs text-[#f59e0b]">
                Database not connected. Configure DATABASE_URL in .env and run: <code className="bg-black/30 px-2 py-0.5 rounded">npx prisma migrate dev</code>
              </div>
            </div>
          )}

          {active === 'db' && (
            <div className="p-6 rounded-2xl border border-white/8 bg-white/3">
              <h3 className="font-bold text-white mb-3">Database Setup</h3>
              <div className="space-y-3 text-sm text-[#9ca3af]">
                <p>1. Set <code className="text-[#00d4ff]">DATABASE_URL</code> in <code className="text-[#00d4ff]">.env</code></p>
                <p>2. Install deps: <code className="bg-black/30 px-2 py-0.5 rounded text-xs">npm install</code></p>
                <p>3. Push schema: <code className="bg-black/30 px-2 py-0.5 rounded text-xs">npx prisma migrate dev --name init</code></p>
                <p>4. Generate client: <code className="bg-black/30 px-2 py-0.5 rounded text-xs">npx prisma generate</code></p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

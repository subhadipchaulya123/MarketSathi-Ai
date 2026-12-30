'use client';

import React, { useState } from 'react';
import { signIn } from 'next-auth/react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { TrendingUp, Mail, Lock, Chrome, Loader2 } from 'lucide-react';

export default function SignInPage() {
  const router = useRouter();
  const [form, setForm] = useState({ email: '', password: '' });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleCredentials = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true); setError('');
    const res = await signIn('credentials', {
      email: form.email,
      password: form.password,
      redirect: false,
    });
    if (res?.error) {
      setError('Invalid email or password.');
    } else {
      router.push('/dashboard');
    }
    setLoading(false);
  };

  const handleGoogle = () => {
    setLoading(true);
    signIn('google', { callbackUrl: '/dashboard' });
  };

  return (
    <div className="min-h-screen bg-[#0a0a0f] flex items-center justify-center p-4">
      {/* Background blobs */}
      <div className="fixed inset-0 -z-10 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-[#7b2cbf]/15 rounded-full blur-[120px]" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-[#00d4ff]/10 rounded-full blur-[120px]" />
      </div>

      <div className="w-full max-w-md">
        {/* Logo */}
        <Link href="/" className="flex items-center justify-center gap-2 mb-8">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#00d4ff] to-[#7b2cbf] flex items-center justify-center">
            <TrendingUp className="w-6 h-6 text-white" strokeWidth={2.5} />
          </div>
          <span className="font-bold text-xl">
            <span className="text-[#00d4ff]">Market</span>
            <span className="text-[#7b2cbf]">Sathi</span>
            <span className="text-xs align-super ml-0.5 text-[#00d4ff]/70">AI</span>
          </span>
        </Link>

        <div className="p-8 rounded-3xl border border-white/10 bg-white/3 backdrop-blur-xl">
          <h1 className="text-2xl font-black text-white text-center mb-2">Welcome Back</h1>
          <p className="text-sm text-[#9ca3af] text-center mb-7">Sign in to your MarketSathi AI account</p>

          {/* Google */}
          <button
            onClick={handleGoogle}
            disabled={loading}
            className="flex items-center justify-center gap-3 w-full py-3.5 rounded-2xl bg-white text-[#111827] font-semibold text-sm hover:bg-white/90 transition-colors mb-5 disabled:opacity-50"
          >
            <Chrome className="w-5 h-5" />
            Continue with Google
          </button>

          <div className="flex items-center gap-3 mb-5">
            <div className="flex-1 h-px bg-white/10" />
            <span className="text-xs text-[#4b5563]">or</span>
            <div className="flex-1 h-px bg-white/10" />
          </div>

          {/* Email form */}
          <form onSubmit={handleCredentials} className="space-y-4">
            <div>
              <label className="block text-xs text-[#6b7280] font-semibold mb-1.5">Email</label>
              <div className="relative">
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-[#4b5563]" />
                <input
                  type="email"
                  required
                  value={form.email}
                  onChange={(e) => setForm((p) => ({ ...p, email: e.target.value }))}
                  placeholder="you@example.com"
                  className="w-full bg-white/5 border border-white/10 rounded-xl pl-11 pr-4 py-3 text-sm text-white placeholder-[#4b5563] outline-none focus:border-[#00d4ff]/40 transition-colors"
                />
              </div>
            </div>
            <div>
              <label className="block text-xs text-[#6b7280] font-semibold mb-1.5">Password</label>
              <div className="relative">
                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-[#4b5563]" />
                <input
                  type="password"
                  required
                  value={form.password}
                  onChange={(e) => setForm((p) => ({ ...p, password: e.target.value }))}
                  placeholder="••••••••"
                  className="w-full bg-white/5 border border-white/10 rounded-xl pl-11 pr-4 py-3 text-sm text-white placeholder-[#4b5563] outline-none focus:border-[#00d4ff]/40 transition-colors"
                />
              </div>
            </div>

            {error && <p className="text-sm text-red-400">{error}</p>}

            <button
              type="submit"
              disabled={loading}
              className="flex items-center justify-center gap-2 w-full py-3.5 rounded-2xl bg-gradient-to-r from-[#00d4ff] to-[#7b2cbf] text-white font-bold disabled:opacity-50 hover:opacity-90 transition-opacity"
            >
              {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : null}
              Sign In
            </button>
          </form>

          <p className="text-xs text-[#4b5563] text-center mt-5">
            Demo: <code className="text-[#00d4ff]">demo@marketsathi.ai</code> / <code className="text-[#00d4ff]">demo123</code>
          </p>
        </div>

        <p className="text-xs text-[#4b5563] text-center mt-5">
          MarketSathi AI is free for everyone.{' '}
          <Link href="/" className="text-[#00d4ff] hover:underline">Learn more</Link>
        </p>
      </div>
    </div>
  );
}

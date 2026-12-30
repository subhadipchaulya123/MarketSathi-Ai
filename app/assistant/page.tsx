'use client';

import React, { useState, useRef, useEffect } from 'react';
import { Send, Sparkles, Loader2, Globe, Trash2 } from 'lucide-react';

interface Message {
  role: 'user' | 'assistant';
  text: string;
}

const LANGUAGES = [
  { code: 'en', label: 'English' },
  { code: 'hi', label: 'हिन्दी' },
  { code: 'bn', label: 'বাংলা' },
];

const STARTER_PROMPTS = [
  'Analyze the Indian IT sector outlook for 2025',
  'Create a SWOT analysis for starting a D2C skincare brand in India',
  'Explain NIFTY 50 vs SENSEX differences and investment strategies',
  'What are top e-commerce trends in Tier-2 Indian cities?',
];

export default function AssistantPage() {
  const [language, setLanguage] = useState('en');
  const [messages, setMessages] = useState<Message[]>([
    {
      role: 'assistant',
      text: "Welcome to MarketSathi AI Assistant! 🚀\n\nAsk me anything about stocks, business intelligence, e-commerce trends, or market research. Available in English, हिन्दी, and বাংলা.",
    },
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const endRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const send = async (text?: string) => {
    const q = (text || input).trim();
    if (!q || loading) return;
    const userMsg: Message = { role: 'user', text: q };
    setMessages((prev) => [...prev, userMsg]);
    setInput('');
    setLoading(true);

    try {
      const res = await fetch('/api/assistant', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: q, language, history: messages }),
      });
      const data = await res.json();
      setMessages((prev) => [
        ...prev,
        { role: 'assistant', text: data.reply || data.error || 'Could not process request.' },
      ]);
    } catch {
      setMessages((prev) => [
        ...prev,
        { role: 'assistant', text: 'Connection error. Ensure AI_API_KEY is configured in .env.' },
      ]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#0a0a0f] text-white flex flex-col max-w-4xl mx-auto p-6">
      {/* Header */}
      <div className="flex items-center justify-between gap-4 mb-6">
        <div>
          <h1 className="text-2xl font-black">
            <span className="bg-gradient-to-r from-[#00d4ff] to-[#7b2cbf] bg-clip-text text-transparent">
              AI Market Assistant
            </span>
          </h1>
          <p className="text-xs text-[#6b7280] mt-0.5">Multilingual conversational intelligence</p>
        </div>

        <div className="flex items-center gap-2">
          <Globe className="w-4 h-4 text-[#00d4ff]" />
          <div className="flex gap-1 bg-white/5 p-1 rounded-xl border border-white/10">
            {LANGUAGES.map((l) => (
              <button
                key={l.code}
                onClick={() => setLanguage(l.code)}
                className={`px-3 py-1 rounded-lg text-xs font-medium transition-all ${
                  language === l.code
                    ? 'bg-gradient-to-r from-[#00d4ff] to-[#7b2cbf] text-white'
                    : 'text-[#9ca3af] hover:text-white'
                }`}
              >
                {l.label}
              </button>
            ))}
          </div>
          <button
            onClick={() => setMessages([{ role: 'assistant', text: 'Conversation cleared. How can I help?' }])}
            className="p-2 rounded-xl bg-white/5 border border-white/10 text-[#6b7280] hover:text-white transition-colors"
            title="Clear chat"
          >
            <Trash2 className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Starter prompts */}
      {messages.length <= 1 && (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-6">
          {STARTER_PROMPTS.map((p, i) => (
            <button
              key={i}
              onClick={() => send(p)}
              className="text-left p-4 rounded-2xl border border-white/8 bg-white/3 hover:border-[#00d4ff]/30 hover:bg-white/5 transition-all text-sm text-[#9ca3af] hover:text-white"
            >
              {p}
            </button>
          ))}
        </div>
      )}

      {/* Messages */}
      <div className="flex-1 overflow-y-auto space-y-4 mb-6 pr-1">
        {messages.map((m, i) => (
          <div key={i} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
            <div
              className={`max-w-[82%] rounded-2xl px-5 py-3.5 text-sm leading-relaxed whitespace-pre-line ${
                m.role === 'user'
                  ? 'bg-gradient-to-r from-[#00d4ff] to-[#7b2cbf] text-white rounded-br-sm'
                  : 'bg-white/5 border border-white/10 text-[#e5e7eb] rounded-bl-sm'
              }`}
            >
              {m.role === 'assistant' && (
                <div className="flex items-center gap-1.5 text-xs text-[#00d4ff] font-semibold mb-1.5">
                  <Sparkles className="w-3.5 h-3.5" /> MarketSathi AI
                </div>
              )}
              {m.text}
            </div>
          </div>
        ))}
        {loading && (
          <div className="flex justify-start">
            <div className="bg-white/5 border border-white/10 rounded-2xl rounded-bl-sm px-5 py-3.5 flex items-center gap-2 text-sm text-[#9ca3af]">
              <Loader2 className="w-4 h-4 text-[#00d4ff] animate-spin" /> Thinking...
            </div>
          </div>
        )}
        <div ref={endRef} />
      </div>

      {/* Input */}
      <div className="flex items-center gap-3 rounded-2xl bg-white/5 border border-white/10 px-4 py-2.5 focus-within:border-[#00d4ff]/50 transition-colors">
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && send()}
          placeholder="Ask MarketSathi AI anything..."
          className="flex-1 bg-transparent text-sm text-white placeholder-[#4b5563] outline-none py-1.5"
        />
        <button
          onClick={() => send()}
          disabled={!input.trim() || loading}
          className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-[#00d4ff] to-[#7b2cbf] text-white text-sm font-semibold disabled:opacity-40 hover:opacity-90 transition-opacity"
        >
          <Send className="w-4 h-4" />
          Send
        </button>
      </div>
    </div>
  );
}

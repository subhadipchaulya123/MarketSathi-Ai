import { NextResponse } from 'next/server';

const AI_API_KEY = process.env.AI_API_KEY;
const AI_MODEL = process.env.AI_MODEL || 'gemini-pro';

async function callAI(prompt: string): Promise<string> {
  if (!AI_API_KEY) {
    return '[AI API key not configured. Add AI_API_KEY=your-key to .env. Get a free Gemini key at ai.google.dev]';
  }
  const res = await fetch(
    `https://generativelanguage.googleapis.com/v1beta/models/${AI_MODEL}:generateContent?key=${AI_API_KEY}`,
    {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        contents: [{ parts: [{ text: prompt }] }],
        generationConfig: { temperature: 0.7, maxOutputTokens: 2048 },
      }),
    }
  );
  if (!res.ok) {
    const err = await res.text();
    throw new Error(`AI API error: ${res.status}`);
  }
  const data = await res.json();
  return data?.candidates?.[0]?.content?.parts?.[0]?.text || 'No response generated.';
}

export async function POST(req: Request) {
  try {
    const { message, history, language } = await req.json();
    if (!message) return NextResponse.json({ error: 'Message is required' }, { status: 400 });

    const langNote =
      language === 'hi' ? 'Please respond in Hindi (हिन्दी).\n' :
      language === 'bn' ? 'Please respond in Bengali (বাংলা).\n' : '';

    const histText = Array.isArray(history)
      ? history.slice(-6).map((m: { role: string; text: string }) =>
          `${m.role === 'user' ? 'User' : 'Assistant'}: ${m.text}`
        ).join('\n') + '\n\n'
      : '';

    const prompt = `You are MarketSathi AI, an expert market intelligence assistant. ${langNote}
You help with Indian and global stock markets, business intelligence, e-commerce trends, and market research.
RULES: Never fabricate specific live stock prices or financial figures. For live price requests, tell the user to check a live exchange feed. Add a brief disclaimer for investment topics.

${histText}User: ${message}
Assistant:`;

    const reply = await callAI(prompt);
    return NextResponse.json({ reply });
  } catch (e: any) {
    return NextResponse.json({ error: e.message || 'Internal server error' }, { status: 500 });
  }
}

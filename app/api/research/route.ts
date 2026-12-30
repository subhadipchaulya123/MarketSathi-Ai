import { NextResponse } from 'next/server';

const AI_API_KEY = process.env.AI_API_KEY;
const AI_MODEL = process.env.AI_MODEL || 'gemini-pro';

const DEPTH_TOKENS: Record<string, number> = {
  brief: 800,
  standard: 1800,
  comprehensive: 4000,
};

async function callAI(prompt: string, maxTokens: number): Promise<string> {
  if (!AI_API_KEY) {
    return '[AI API key not configured. Add AI_API_KEY to your .env file to generate research reports. Get a free Gemini API key at ai.google.dev]';
  }
  const res = await fetch(
    `https://generativelanguage.googleapis.com/v1beta/models/${AI_MODEL}:generateContent?key=${AI_API_KEY}`,
    {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        contents: [{ parts: [{ text: prompt }] }],
        generationConfig: { temperature: 0.6, maxOutputTokens: maxTokens },
      }),
    }
  );
  if (!res.ok) throw new Error(`AI API error: ${res.status}`);
  const data = await res.json();
  return data?.candidates?.[0]?.content?.parts?.[0]?.text || 'No report generated.';
}

export async function POST(req: Request) {
  try {
    const { topic, reportType, depth, language } = await req.json();

    if (!topic?.trim()) {
      return NextResponse.json({ error: 'Research topic is required' }, { status: 400 });
    }

    const langNote = language === 'Hindi' ? 'Write the report in Hindi (हिन्दी).\n' :
                     language === 'Bengali' ? 'Write the report in Bengali (বাংলা).\n' : '';

    const depthNote = depth === 'brief' ? '(concise, ~500 words)' :
                      depth === 'standard' ? '(detailed, ~1000 words)' :
                      '(comprehensive, 2000+ words with deep analysis)';

    const prompt = `You are a senior market research analyst. Generate a professional ${reportType} ${depthNote}.
${langNote}
TOPIC: ${topic}

Structure the report with clear sections, data-driven insights, and actionable recommendations.
Focus on the Indian market context where relevant. Use markdown formatting with headers.
IMPORTANT: Clearly state when data is based on general knowledge vs. real-time data. Never fabricate specific statistics.
Add a disclaimer at the end: "This report is for educational and research purposes only."`;

    const maxTokens = DEPTH_TOKENS[depth] || 2000;
    const result = await callAI(prompt, maxTokens);
    return NextResponse.json({ result });
  } catch (e: any) {
    return NextResponse.json({ error: e.message || 'Internal server error' }, { status: 500 });
  }
}

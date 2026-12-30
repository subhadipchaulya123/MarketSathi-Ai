import { NextResponse } from 'next/server';

const AI_API_KEY = process.env.AI_API_KEY;
const PRIMARY_MODEL = process.env.AI_MODEL || 'gemini-3.8-flash';
const FALLBACK_MODEL =
  process.env.AI_FALLBACK_MODEL || 'gemini-3.5-flash-lite';

const RETRYABLE_STATUSES = [429, 500, 502, 503, 504];

async function generateWithModel(
  model: string,
  prompt: string
): Promise<string> {
  const url =
    `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${AI_API_KEY}`;

  for (let attempt = 0; attempt < 2; attempt++) {
    try {
      const response = await fetch(url, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          contents: [{ parts: [{ text: prompt }] }],
          generationConfig: {
            temperature: 0.75,
            maxOutputTokens: 3000,
          },
        }),
        signal: AbortSignal.timeout(25000),
        cache: 'no-store',
      });

      if (!response.ok) {
        const errorText = await response.text();

        console.error(
          `Gemini model ${model} returned ${response.status}:`,
          errorText.slice(0, 500)
        );

        if (
          RETRYABLE_STATUSES.includes(response.status) &&
          attempt === 0
        ) {
          await new Promise(resolve => setTimeout(resolve, 1500));
          continue;
        }

        throw Object.assign(
          new Error(`Gemini model ${model} failed with HTTP ${response.status}`),
          { status: response.status }
        );
      }

      const data = await response.json();

      const result = data?.candidates?.[0]?.content?.parts
        ?.map((part: { text?: string }) => part.text || '')
        .join('\n');

      if (!result) {
        throw Object.assign(
          new Error('Gemini returned an empty response.'),
          { status: 502 }
        );
      }

      return result;

    } catch (error: unknown) {
      const err = error as Error & { status?: number };

      if (err.status) {
        throw err;
      }

      if (attempt === 0) {
        console.warn(
          `${model} request failed. Retrying once.`
        );

        await new Promise(resolve => setTimeout(resolve, 1500));
        continue;
      }

      throw Object.assign(
        new Error(`Unable to connect to Gemini model ${model}.`),
        { status: 503 }
      );
    }
  }

  throw Object.assign(
    new Error(`Model ${model} is unavailable.`),
    { status: 503 }
  );
}

async function callAI(prompt: string): Promise<string> {
  if (!AI_API_KEY) {
    throw Object.assign(
      new Error('AI_API_KEY is not configured in .env.local.'),
      { status: 500 }
    );
  }

  try {
    console.log(`Trying primary Gemini model: ${PRIMARY_MODEL}`);

    const result = await generateWithModel(
      PRIMARY_MODEL,
      prompt
    );

    console.log(`Primary model succeeded: ${PRIMARY_MODEL}`);

    return result;

  } catch (primaryError: unknown) {
    const err = primaryError as Error & { status?: number };

    if (
      !RETRYABLE_STATUSES.includes(err.status || 0) ||
      PRIMARY_MODEL === FALLBACK_MODEL
    ) {
      throw err;
    }

    console.warn(
      `Primary model unavailable. Switching to fallback: ${FALLBACK_MODEL}`
    );

    try {
      const result = await generateWithModel(
        FALLBACK_MODEL,
        prompt
      );

      console.log(`Fallback model succeeded: ${FALLBACK_MODEL}`);

      return result;

    } catch (fallbackError: unknown) {
      const fallbackErr = fallbackError as Error & {
        status?: number;
      };

      console.error(
        'Both Gemini models failed.',
        {
          primary: PRIMARY_MODEL,
          fallback: FALLBACK_MODEL,
          fallbackStatus: fallbackErr.status,
        }
      );

      throw Object.assign(
        new Error(
          'Both primary and fallback AI models are temporarily unavailable. Please try again later.'
        ),
        { status: fallbackErr.status || 503 }
      );
    }
  }
}

const TOOL_PROMPTS: Record<string, (f: Record<string, string>) => string> = {
  plan: (f) => `Create a comprehensive business plan for: "${f.business}"
Industry: ${f.industry || 'General'}. Location: ${f.location}. Budget: ${f.budget || 'Not specified'}.
${f.context ? `Additional context: ${f.context}` : ''}

Include: Executive Summary, Market Analysis, Business Model, Revenue Streams, Marketing Strategy, Operations Plan, Financial Projections, and Risk Assessment. Focus on the Indian market context where applicable.`,

  idea: (f) => `Generate 5 innovative business ideas related to: "${f.business}"
Industry: ${f.industry || 'General'}. Location: ${f.location}.
${f.context ? `Context: ${f.context}` : ''}

For each idea provide: Concept, Target Market, Revenue Model, Initial Investment (INR estimate), Key Challenges, and Why Now.`,

  competitor: (f) => `Conduct a competitor analysis for: "${f.business}"
Industry: ${f.industry || 'General'}. Market: ${f.location}.
${f.context ? `Context: ${f.context}` : ''}

Cover: Top Competitors, Their Strengths & Weaknesses, Market Positioning, Pricing Strategies, Differentiation Opportunities, and Strategic Recommendations.`,

  pricing: (f) => `Develop a pricing strategy for: "${f.business}"
Industry: ${f.industry || 'General'}. Market: ${f.location}. Budget: ${f.budget || 'Not specified'}.
${f.context ? `Context: ${f.context}` : ''}

Cover: Pricing Models to Consider, Competitive Pricing Analysis, Value-Based Pricing Approach, Discount Strategies, and Price Points for Indian market.`,

  marketing: (f) => `Create marketing recommendations for: "${f.business}"
Industry: ${f.industry || 'General'}. Market: ${f.location}.
${f.context ? `Context: ${f.context}` : ''}

Cover: Target Audience, Digital Marketing Channels, Social Media Strategy, SEO/SEM Approach, Content Marketing, Influencer Marketing, and Budget Allocation.`,
};

export async function POST(req: Request) {
  try {
    const body = await req.json();

    const {
      tool,
      business,
      industry,
      location,
      budget,
      context,
    } = body;

    if (!business?.trim()) {
      return NextResponse.json(
        { error: 'Business/idea name is required' },
        { status: 400 }
      );
    }

    const promptFn = TOOL_PROMPTS[tool];

    if (!promptFn) {
      return NextResponse.json(
        { error: `Unknown tool: ${tool}` },
        { status: 400 }
      );
    }

    const prompt = promptFn({
      business,
      industry: industry || '',
      location: location || 'India',
      budget: budget || '',
      context: context || '',
    });

    const result = await callAI(prompt);

    return NextResponse.json({ result });

  } catch (error: unknown) {
    const err = error as Error & { status?: number };

    return NextResponse.json(
      {
        error: err.message || 'Internal server error',
      },
      {
        status: err.status || 500,
      }
    );
  }
}
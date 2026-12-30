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
            temperature: 0.7,
            maxOutputTokens: 2500,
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

      if (err.status) throw err;

      if (attempt === 0) {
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
      new Error('AI_API_KEY is not configured.'),
      { status: 500 }
    );
  }

  try {
    console.log(`Trying primary Gemini model: ${PRIMARY_MODEL}`);

    return await generateWithModel(PRIMARY_MODEL, prompt);

  } catch (primaryError: unknown) {
    const err = primaryError as Error & { status?: number };

    if (
      !RETRYABLE_STATUSES.includes(err.status || 0) ||
      PRIMARY_MODEL === FALLBACK_MODEL
    ) {
      throw err;
    }

    console.warn(`Switching to fallback model: ${FALLBACK_MODEL}`);

    try {
      return await generateWithModel(FALLBACK_MODEL, prompt);

    } catch (fallbackError: unknown) {
      const fallbackErr = fallbackError as Error & {
        status?: number;
      };

      console.error('Both Gemini models failed.', {
        primary: PRIMARY_MODEL,
        fallback: FALLBACK_MODEL,
        fallbackStatus: fallbackErr.status,
      });

      throw Object.assign(
        new Error(
          'Both primary and fallback AI models are unavailable. Please try again later.'
        ),
        { status: fallbackErr.status || 503 }
      );
    }
  }
}

const TOOLS: Record<string, (f: Record<string, string>) => string> = {
  trending: (f) => `List the top trending products in the ${f.category || 'general'} category for ${f.market || 'India'} right now.
${f.product ? `Focus area: ${f.product}` : ''}
For each product include: Product Name, Why It's Trending, Target Audience, Approximate Price Range (INR), Top Platforms to Sell On, and Competition Level.
Clearly label estimates and do not invent verified live sales figures.`,

  demand: (f) => `Analyze the market demand for: "${f.product || f.category || 'general e-commerce'}"
Market: ${f.market || 'India'}. Category: ${f.category || 'general'}.
Provide: Demand Score (Low/Medium/High), Seasonal Trends, Target Demographics, Growth Trajectory, Key Demand Drivers, and Demand Forecast.
Clearly distinguish estimates from verified market data.`,

  pricing: (f) => `Analyze competitor pricing for "${f.product || f.category || 'general products'}" in the ${f.market || 'India'} market.
Category: ${f.category || 'general'}.
Provide: Average Market Price Range, Premium vs Budget Positioning, Platform-wise Pricing (Amazon, Flipkart, Meesho where relevant), Pricing Strategies Used by Competitors, and Optimal Pricing Recommendation.
Clearly label prices as estimates unless verified current data is supplied.`,

  research: (f) => `Conduct full product research for: "${f.product || f.category || 'general products'}"
Market: ${f.market || 'India'}. Category: ${f.category || 'general'}.
Cover: Product Overview, Market Size & Opportunity, Target Customer Profile, Supplier Landscape, Profit Margins, Marketing Channels, Common Customer Pain Points, and Go-to-Market Recommendation.
Clearly distinguish estimates from verified facts.`,
};

export async function POST(req: Request) {
  try {
    const body = await req.json();

    const { tool, product, category, market } = body;

    if (!tool || !TOOLS[tool]) {
      return NextResponse.json(
        { error: `Unknown tool: ${tool || 'not specified'}` },
        { status: 400 }
      );
    }

    const prompt = TOOLS[tool]({
      product: typeof product === 'string' ? product.trim() : '',
      category: typeof category === 'string' ? category.trim() : '',
      market: typeof market === 'string' ? market : 'India',
    });

    const result = await callAI(prompt);

    return NextResponse.json({ result });

  } catch (error: unknown) {
    const err = error as Error & { status?: number };

    return NextResponse.json(
      { error: err.message || 'Internal server error' },
      { status: err.status || 500 }
    );
  }
}
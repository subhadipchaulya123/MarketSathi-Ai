import { NextResponse } from 'next/server';

const ALPHA_VANTAGE_KEY = process.env.ALPHA_VANTAGE_API_KEY;
const UPSTOX_ACCESS_TOKEN = process.env.UPSTOX_ACCESS_TOKEN;

const UPSTOX_MAP: Record<string, string> = {
  NIFTY: 'NSE_INDEX|Nifty 50',
  NIFTY50: 'NSE_INDEX|Nifty 50',
  NIFTY_50: 'NSE_INDEX|Nifty 50',
  BANKNIFTY: 'NSE_INDEX|Nifty Bank',
  NIFTY_BANK: 'NSE_INDEX|Nifty Bank',
  SENSEX: 'BSE_INDEX|SENSEX',
  HDFCBANK: 'NSE_EQ|INE040A01034',
  WIPRO: 'NSE_EQ|INE075A01022',
};

// Alpha Vantage cache: 60 seconds
const alphaCache = new Map<
  string,
  { data: Record<string, unknown>; expiresAt: number }
>();

// Alpha Vantage request queue: minimum 1.1 seconds between requests
let alphaQueue: Promise<void> = Promise.resolve();
let lastAlphaRequestAt = 0;

async function fetchAlphaVantage(url: string): Promise<Response> {
  const task = alphaQueue.then(async () => {
    const elapsed = Date.now() - lastAlphaRequestAt;
    const remaining = 1100 - elapsed;

    if (remaining > 0) {
      await new Promise((resolve) => setTimeout(resolve, remaining));
    }

    lastAlphaRequestAt = Date.now();

    return fetch(url, {
      cache: 'no-store',
    });
  });

  alphaQueue = task.then(
    () => undefined,
    () => undefined
  );

  return task;
}

async function getUpstoxQuote(symbol: string) {
  if (!UPSTOX_ACCESS_TOKEN) {
    return NextResponse.json(
      { error: 'Upstox API token is not configured.' },
      { status: 500 }
    );
  }

  const instrumentKey = UPSTOX_MAP[symbol];

  const url =
    `https://api.upstox.com/v2/market-quote/quotes?instrument_key=${encodeURIComponent(instrumentKey)}`;

  const response = await fetch(url, {
    method: 'GET',
    headers: {
      Accept: 'application/json',
      Authorization: `Bearer ${UPSTOX_ACCESS_TOKEN}`,
    },
    cache: 'no-store',
  });

  if (!response.ok) {
    throw new Error(`Upstox API error ${response.status}`);
  }

  const data = await response.json();
  const quote = Object.values(data.data || {})[0] as any;

  if (!quote || typeof quote.last_price !== 'number') {
    return NextResponse.json(
      { error: `No market data available for ${symbol}.` },
      { status: 404 }
    );
  }

  const price = quote.last_price;
  const change = Number(quote.net_change || 0);
  const previousClose = Number((price - change).toFixed(2));

  const changePercent =
    previousClose !== 0
      ? ((change / previousClose) * 100).toFixed(2)
      : '0.00';

  return NextResponse.json({
    symbol,
    name: symbol,
    price: `\u20B9${price.toFixed(2)}`,
    change: change.toFixed(2),
    changePercent: `${changePercent}%`,
    volume: '\u2014',
    marketCap: '\u2014',
    pe: '\u2014',
    open: quote.ohlc?.open ?? null,
    high: quote.ohlc?.high ?? null,
    low: quote.ohlc?.low ?? null,
    previousClose,
    lastUpdated: new Date().toISOString(),
    provider: 'Upstox',
  });
}

async function getStock(symbol: string) {
  if (!ALPHA_VANTAGE_KEY) {
    return NextResponse.json(
      { error: 'Alpha Vantage API key is not configured.' },
      { status: 500 }
    );
  }

  // Return cached quote when it is still valid
  const cached = alphaCache.get(symbol);

  if (cached && cached.expiresAt > Date.now()) {
    return NextResponse.json(cached.data);
  }

  const url =
    `https://www.alphavantage.co/query?function=GLOBAL_QUOTE&symbol=${encodeURIComponent(symbol)}&apikey=${ALPHA_VANTAGE_KEY}`;

  const response = await fetchAlphaVantage(url);

  if (!response.ok) {
    throw new Error(`Alpha Vantage responded with ${response.status}`);
  }

  const data = await response.json();

  if (data.Note || data.Information) {
    return NextResponse.json(
      { error: data.Note || data.Information },
      { status: 429 }
    );
  }

  const quote = data['Global Quote'];

  if (!quote || !quote['05. price']) {
    return NextResponse.json(
      {
        error: `Symbol "${symbol}" not found. Try RELIANCE.BSE, TCS.BSE, INFY or MSFT.`,
      },
      { status: 404 }
    );
  }

  const price = parseFloat(quote['05. price']);
  const change = parseFloat(quote['09. change'] || '0');
  const changePercent = quote['10. change percent'] || '0%';
  const volume = parseInt(quote['06. volume'] || '0').toLocaleString('en-IN');

  const result: Record<string, unknown> = {
    symbol: quote['01. symbol'],
    name: quote['01. symbol'],
    price: `\u20B9${price.toFixed(2)}`,
    change: change.toFixed(2),
    changePercent,
    volume,
    marketCap: '\u2014',
    pe: '\u2014',
    lastUpdated: new Date().toISOString(),
    provider: 'Alpha Vantage',
  };

  // Store successful result for 60 seconds
  alphaCache.set(symbol, {
    data: result,
    expiresAt: Date.now() + 60_000,
  });

  return NextResponse.json(result);
}

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const rawSymbol = searchParams.get('symbol')?.trim().toUpperCase();

  if (!rawSymbol) {
    return NextResponse.json(
      { error: 'Symbol parameter is required.' },
      { status: 400 }
    );
  }

  const symbol = rawSymbol.replace(/\s+/g, '');

  try {
    if (UPSTOX_MAP[symbol]) {
      return await getUpstoxQuote(symbol);
    }

    return await getStock(symbol);
  } catch (error: unknown) {
    const message =
      error instanceof Error ? error.message : 'Failed to fetch market data.';

    console.error('Stocks API error:', message);

    return NextResponse.json(
      { error: 'Failed to fetch market data. Please try again later.' },
      { status: 502 }
    );
  }
}
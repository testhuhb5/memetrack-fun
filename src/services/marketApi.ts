import { SEED_MARKET_ASSETS } from '../data/seedMarket';
import { Candle, DexPair, FearGreedData, MarketAsset } from '../types/market';

const MARKET_CACHE_KEY = 'memetrack_market_cache_v2';
const FNG_CACHE_KEY = 'memetrack_fng_cache_v1';
const CACHE_TTL_MS = 60 * 1000;

async function fetchWithTimeout(url: string, timeoutMs = 6000): Promise<Response> {
  const controller = new AbortController();
  const id = setTimeout(() => controller.abort(), timeoutMs);
  try {
    const res = await fetch(url, { signal: controller.signal });
    return res;
  } finally {
    clearTimeout(id);
  }
}

interface CoinGeckoMarketRow {
  id: string;
  symbol: string;
  name: string;
  image?: string;
  current_price: number;
  market_cap: number;
  total_volume: number;
  fully_diluted_valuation: number | null;
  price_change_percentage_24h: number | null;
  price_change_percentage_1h_in_currency?: number | null;
  price_change_percentage_7d_in_currency?: number | null;
  sparkline_in_7d?: { price?: number[] };
}

export async function fetchLiveMarketAssets(forceRefresh = false): Promise<{
  assets: MarketAsset[];
  isLive: boolean;
  updatedAt: number;
}> {
  if (!forceRefresh) {
    try {
      const cached = localStorage.getItem(MARKET_CACHE_KEY);
      if (cached) {
        const parsed = JSON.parse(cached) as { assets: MarketAsset[]; updatedAt: number; isLive: boolean };
        if (Date.now() - parsed.updatedAt < CACHE_TTL_MS && Array.isArray(parsed.assets) && parsed.assets.length >= 50) {
          return parsed;
        }
      }
    } catch {
      // ignore storage errors
    }
  }

  try {
    const url =
      'https://api.coingecko.com/api/v3/coins/markets?vs_currency=usd&order=market_cap_desc&per_page=100&page=1&sparkline=true&price_change_percentage=1h,24h,7d';

    const res = await fetchWithTimeout(url, 6500);
    if (!res.ok) throw new Error(`CoinGecko status ${res.status}`);
    const rows = (await res.json()) as CoinGeckoMarketRow[];
    if (!Array.isArray(rows) || rows.length === 0) throw new Error('Empty CoinGecko rows');

    const byId = new Map<string, CoinGeckoMarketRow>(rows.map((r) => [r.id, r]));
    const bySym = new Map<string, CoinGeckoMarketRow>(rows.map((r) => [r.symbol.toUpperCase(), r]));

    const merged: MarketAsset[] = SEED_MARKET_ASSETS.map((seed) => {
      const live = byId.get(seed.id) ?? bySym.get(seed.symbol.toUpperCase());
      if (!live || !live.current_price) return seed;

      const priceRatio = live.current_price / seed.price;
      const change24h = live.price_change_percentage_24h ?? seed.change24h;
      const change1h = live.price_change_percentage_1h_in_currency ?? seed.change1h;
      const change7d = live.price_change_percentage_7d_in_currency ?? seed.change7d;

      let sparkline = seed.sparkline;
      const rawSpark = live.sparkline_in_7d?.price;
      if (Array.isArray(rawSpark) && rawSpark.length >= 7) {
        const step = Math.max(1, Math.floor(rawSpark.length / 14));
        sparkline = rawSpark.filter((_, i) => i % step === 0).slice(-14);
      }

      const scaledOi = Math.round(seed.openInterest * (0.7 + 0.3 * priceRatio));
      const liqTotal = Math.round(
        seed.liq24hTotal * (1 + Math.min(1.5, Math.abs(change24h) / 15))
      );
      const isUp = change24h >= 0;
      const liqShort = Math.round(liqTotal * (isUp ? 0.65 : 0.32));
      const liqLong = liqTotal - liqShort;

      return {
        ...seed,
        imageUrl: live.image || seed.imageUrl,
        price: live.current_price,
        marketCap: live.market_cap || seed.marketCap,
        fdv: live.fully_diluted_valuation || live.market_cap || seed.fdv,
        volume24h: live.total_volume || seed.volume24h,
        change1h: Number(change1h.toFixed(2)),
        change24h: Number(change24h.toFixed(2)),
        change7d: Number(change7d.toFixed(2)),
        openInterest: scaledOi,
        liq24hTotal: liqTotal,
        liq24hShort: liqShort,
        liq24hLong: liqLong,
        sparkline,
      };
    }).sort((a, b) => b.marketCap - a.marketCap);

    const payload = { assets: merged, isLive: true, updatedAt: Date.now() };
    try {
      localStorage.setItem(MARKET_CACHE_KEY, JSON.stringify(payload));
    } catch {
      // ignore storage quota
    }
    return payload;
  } catch {
    return { assets: SEED_MARKET_ASSETS, isLive: false, updatedAt: Date.now() };
  }
}

export async function fetchFearAndGreed(): Promise<FearGreedData> {
  try {
    const cached = localStorage.getItem(FNG_CACHE_KEY);
    if (cached) {
      const parsed = JSON.parse(cached) as { data: FearGreedData; ts: number };
      if (Date.now() - parsed.ts < 5 * 60 * 1000) return parsed.data;
    }
  } catch {
    // ignore
  }

  try {
    const res = await fetchWithTimeout('https://api.alternative.me/fng/?limit=1', 5000);
    if (!res.ok) throw new Error('FNG error');
    const json = (await res.json()) as {
      data?: { value: string; value_classification: string; timestamp: string }[];
    };
    const item = json.data?.[0];
    if (!item) throw new Error('Empty FNG');
    const data: FearGreedData = {
      value: Number(item.value) || 64,
      classification: item.value_classification || 'Greed',
      updatedAt: new Date(Number(item.timestamp) * 1000).toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric',
      }),
    };
    try {
      localStorage.setItem(FNG_CACHE_KEY, JSON.stringify({ data, ts: Date.now() }));
    } catch {
      // ignore
    }
    return data;
  } catch {
    return { value: 68, classification: 'Greed', updatedAt: 'Today' };
  }
}

interface RawDexScreenerPair {
  chainId: string;
  dexId: string;
  url: string;
  pairAddress: string;
  baseToken?: { address?: string; name?: string; symbol?: string };
  quoteToken?: { symbol?: string };
  priceUsd?: string;
  priceChange?: { m5?: number; h1?: number; h6?: number; h24?: number };
  volume?: { h24?: number };
  liquidity?: { usd?: number };
  fdv?: number;
  txns?: { h24?: { buys?: number; sells?: number } };
  pairCreatedAt?: number;
}

const FALLBACK_DEX_PAIRS: DexPair[] = [
  {
    chainId: 'solana',
    dexId: 'raydium',
    url: 'https://dexscreener.com/solana',
    pairAddress: 'EP2ib6dYdEeqD8MfE2ezHCxX3kP3K2eLKbdjy3HLc5B1',
    baseToken: { address: 'EKpQGSJtjMFqKZ9KQanSqYXRcF8fBopzLHYxdM65zcjm', name: 'dogwifhat', symbol: 'WIF' },
    quoteToken: { symbol: 'SOL' },
    priceUsd: 2.48,
    priceChange5m: 0.42,
    priceChange1h: 1.64,
    priceChange6h: 5.12,
    priceChange24h: 11.28,
    volume24h: 48200000,
    liquidityUsd: 14600000,
    fdv: 2477000000,
    txns24hBuys: 18420,
    txns24hSells: 14910,
  },
  {
    chainId: 'ethereum',
    dexId: 'uniswap',
    url: 'https://dexscreener.com/ethereum',
    pairAddress: '0xA43fe16908251ee70EF74718545e4FE6C5cCEc9f',
    baseToken: { address: '0x6982508145454ce325ddbe47a25d4ec3d2311933', name: 'Pepe', symbol: 'PEPE' },
    quoteToken: { symbol: 'WETH' },
    priceUsd: 0.00001842,
    priceChange5m: 0.31,
    priceChange1h: 1.92,
    priceChange6h: 4.85,
    priceChange24h: 9.45,
    volume24h: 64500000,
    liquidityUsd: 38200000,
    fdv: 7748000000,
    txns24hBuys: 11240,
    txns24hSells: 8930,
  },
  {
    chainId: 'solana',
    dexId: 'raydium',
    url: 'https://dexscreener.com/solana',
    pairAddress: 'FRhB8L7Y9Qq41qZXYLtC2nw8An1RJfLLxRF2x9RwLLMo',
    baseToken: { address: '7GCihgDB8fe6KNjn2MYtkzZcRjQy3t9GHdC8uHYmW2hr', name: 'Popcat', symbol: 'POPCAT' },
    quoteToken: { symbol: 'SOL' },
    priceUsd: 1.18,
    priceChange5m: 0.85,
    priceChange1h: 2.14,
    priceChange6h: 7.3,
    priceChange24h: 13.85,
    volume24h: 31400000,
    liquidityUsd: 9800000,
    fdv: 1156000000,
    txns24hBuys: 15810,
    txns24hSells: 11200,
  },
  {
    chainId: 'base',
    dexId: 'aerodrome',
    url: 'https://dexscreener.com/base',
    pairAddress: '0xBA3F945812a83471d709BCe9C3CA699A19FB46f7',
    baseToken: { address: '0x532f27101965dd16442e59d40670faf5ebb142e4', name: 'Brett', symbol: 'BRETT' },
    quoteToken: { symbol: 'WETH' },
    priceUsd: 0.1428,
    priceChange5m: 0.19,
    priceChange1h: 0.62,
    priceChange6h: 2.8,
    priceChange24h: 5.44,
    volume24h: 19800000,
    liquidityUsd: 11200000,
    fdv: 1428000000,
    txns24hBuys: 9420,
    txns24hSells: 7310,
  },
  {
    chainId: 'solana',
    dexId: 'raydium',
    url: 'https://dexscreener.com/solana',
    pairAddress: 'Bzc9NZfMqkXR6fz1DBph7BDf9BROYEf6pnzESP7v5iiw',
    baseToken: { address: '9BB6NFEcjBCtnNLFko2FqVQBq8HHM13kCyYcdQbgpump', name: 'Fartcoin', symbol: 'FARTCOIN' },
    quoteToken: { symbol: 'SOL' },
    priceUsd: 0.892,
    priceChange5m: -0.38,
    priceChange1h: -0.95,
    priceChange6h: -3.2,
    priceChange24h: -6.42,
    volume24h: 41200000,
    liquidityUsd: 8400000,
    fdv: 892000000,
    txns24hBuys: 14120,
    txns24hSells: 15640,
  },
  {
    chainId: 'solana',
    dexId: 'orca',
    url: 'https://dexscreener.com/solana',
    pairAddress: '8QaXeHBrShJTdtN1rWHbp3pH9e7f4t8u7V9u4A3yP1pM',
    baseToken: { address: '2zMMhcVQEXDtdE6vsFS7S7D5oUodfJHE8vd1gnBouauv', name: 'Pudgy Penguins', symbol: 'PENGU' },
    quoteToken: { symbol: 'SOL' },
    priceUsd: 0.0286,
    priceChange5m: 0.24,
    priceChange1h: 0.78,
    priceChange6h: 3.1,
    priceChange24h: 6.15,
    volume24h: 27400000,
    liquidityUsd: 10900000,
    fdv: 2540000000,
    txns24hBuys: 10380,
    txns24hSells: 8210,
  },
];

export async function searchDexPairs(query: string): Promise<{ pairs: DexPair[]; isLive: boolean }> {
  const q = query.trim() || 'pepe';
  try {
    const res = await fetchWithTimeout(
      `https://api.dexscreener.com/latest/dex/search?q=${encodeURIComponent(q)}`,
      6000
    );
    if (!res.ok) throw new Error('DexScreener error');
    const json = (await res.json()) as { pairs?: RawDexScreenerPair[] };
    const raw = json.pairs ?? [];
    if (raw.length === 0) throw new Error('No pairs');

    const pairs: DexPair[] = raw
      .filter((p) => p.baseToken?.symbol && Number(p.priceUsd) > 0 && (p.liquidity?.usd ?? 0) > 1000)
      .slice(0, 30)
      .map((p) => ({
        chainId: p.chainId,
        dexId: p.dexId,
        url: p.url,
        pairAddress: p.pairAddress,
        baseToken: {
          address: p.baseToken?.address || '',
          name: p.baseToken?.name || p.baseToken?.symbol || 'Unknown',
          symbol: p.baseToken?.symbol || 'TOKEN',
        },
        quoteToken: { symbol: p.quoteToken?.symbol || 'USD' },
        priceUsd: Number(p.priceUsd) || 0,
        priceChange5m: p.priceChange?.m5 ?? 0,
        priceChange1h: p.priceChange?.h1 ?? 0,
        priceChange6h: p.priceChange?.h6 ?? 0,
        priceChange24h: p.priceChange?.h24 ?? 0,
        volume24h: p.volume?.h24 ?? 0,
        liquidityUsd: p.liquidity?.usd ?? 0,
        fdv: p.fdv ?? 0,
        txns24hBuys: p.txns?.h24?.buys ?? 0,
        txns24hSells: p.txns?.h24?.sells ?? 0,
        pairCreatedAt: p.pairCreatedAt,
      }));

    if (pairs.length === 0) return { pairs: FALLBACK_DEX_PAIRS, isLive: false };
    return { pairs, isLive: true };
  } catch {
    return { pairs: FALLBACK_DEX_PAIRS, isLive: false };
  }
}

export type HeatmapTimeframe = '12h' | '24h' | '3d' | '7d' | '30d';

const NON_BINANCE_SPOT = new Set(['BRETT', 'POPCAT', 'SPX', 'FARTCOIN', 'MOG', 'KAS', 'HYPE']);

const TIMEFRAME_BINANCE: Record<HeatmapTimeframe, { interval: string; limit: number; stepMs: number }> = {
  '12h': { interval: '15m', limit: 360, stepMs: 15 * 60 * 1000 },
  '24h': { interval: '15m', limit: 360, stepMs: 15 * 60 * 1000 },
  '3d': { interval: '1h', limit: 360, stepMs: 60 * 60 * 1000 },
  '7d': { interval: '2h', limit: 360, stepMs: 2 * 60 * 60 * 1000 },
  '30d': { interval: '8h', limit: 320, stepMs: 8 * 60 * 60 * 1000 },
};

function generateFallbackCandles(asset: MarketAsset, timeframe: HeatmapTimeframe): Candle[] {
  const cfg = TIMEFRAME_BINANCE[timeframe];
  const count = cfg.limit;
  const now = Date.now();
  const volMult = asset.category === 'Majors' ? 0.008 : 0.022;
  const candles: Candle[] = [];

  let price = asset.price;
  const closes: number[] = new Array(count);
  closes[count - 1] = price;
  for (let i = count - 2; i >= 0; i--) {
    const seed = Math.sin(i * 1.93 + asset.price * 17.3) * 0.6 + Math.cos(i * 0.71) * 0.4;
    const drift = (asset.change7d / 100) / count;
    price = Math.max(price * 0.5, price / (1 + drift + seed * volMult));
    closes[i] = price;
  }

  for (let i = 0; i < count; i++) {
    const close = closes[i];
    const open = i === 0 ? close * 0.996 : closes[i - 1];
    const wickSeed1 = Math.abs(Math.sin(i * 3.1 + asset.marketCap)) * volMult * 0.9;
    const wickSeed2 = Math.abs(Math.cos(i * 2.4 + asset.openInterest)) * volMult * 0.9;
    const high = Math.max(open, close) * (1 + wickSeed1);
    const low = Math.min(open, close) * (1 - wickSeed2);
    const volume =
      (asset.volume24h / 24) *
      (0.5 + Math.abs(Math.sin(i * 1.37)) * 1.2 + Math.abs(close - open) / Math.max(1e-9, open) * 18);

    candles.push({
      time: now - (count - 1 - i) * cfg.stepMs,
      open,
      high,
      low,
      close,
      volume,
    });
  }
  return candles;
}

export async function fetchCandles(
  asset: MarketAsset,
  timeframe: HeatmapTimeframe
): Promise<{ candles: Candle[]; isLive: boolean }> {
  const sym = asset.symbol.toUpperCase();
  const cfg = TIMEFRAME_BINANCE[timeframe];

  if (NON_BINANCE_SPOT.has(sym)) {
    return { candles: generateFallbackCandles(asset, timeframe), isLive: false };
  }

  try {
    const pair = `${sym}USDT`;
    const url = `https://api.binance.com/api/v3/klines?symbol=${encodeURIComponent(pair)}&interval=${cfg.interval}&limit=${cfg.limit}`;
    const res = await fetchWithTimeout(url, 4000);
    if (!res.ok) throw new Error('Binance klines error');
    const raw = (await res.json()) as [number, string, string, string, string, string, number, string][];
    if (!Array.isArray(raw) || raw.length < 10) throw new Error('Insufficient candles');

    const candles: Candle[] = raw.map((k) => ({
      time: k[0],
      open: Number(k[1]),
      high: Number(k[2]),
      low: Number(k[3]),
      close: Number(k[4]),
      volume: Number(k[7]) || Number(k[5]) * Number(k[4]),
    }));
    return { candles, isLive: true };
  } catch {
    return { candles: generateFallbackCandles(asset, timeframe), isLive: false };
  }
}

export interface OrderbookLevel {
  price: number;
  sizeUsd: number;
  cumulativeUsd: number;
}

export interface OrderbookDepthData {
  asks: OrderbookLevel[];
  bids: OrderbookLevel[];
  midPrice: number;
  spreadBps: number;
  isLive: boolean;
  venue: string;
}

function buildStaticOrderbook(asset: MarketAsset): OrderbookDepthData {
  const levels = 9;
  const stepPct = asset.category === 'Majors' ? 0.0012 : 0.0028;
  const baseUnit = Math.max(12000, asset.volume24h * 0.00035);

  const asks: OrderbookLevel[] = [];
  const bids: OrderbookLevel[] = [];

  let cumAsk = 0;
  let cumBid = 0;
  for (let i = 1; i <= levels; i++) {
    const askPrice = asset.price * (1 + i * stepPct);
    const bidPrice = asset.price * (1 - i * stepPct);
    const askWeight = 0.65 + ((i * 3) % 5) * 0.28 + (i % 3 === 0 ? 0.55 : 0);
    const bidWeight = 0.65 + ((i * 4) % 5) * 0.28 + (i % 4 === 0 ? 0.55 : 0);
    const askUsd = baseUnit * askWeight;
    const bidUsd = baseUnit * bidWeight;
    cumAsk += askUsd;
    cumBid += bidUsd;
    asks.push({ price: askPrice, sizeUsd: askUsd, cumulativeUsd: cumAsk });
    bids.push({ price: bidPrice, sizeUsd: bidUsd, cumulativeUsd: cumBid });
  }

  return {
    asks: asks.reverse(),
    bids,
    midPrice: asset.price,
    spreadBps: Number((stepPct * 20000).toFixed(1)),
    isLive: false,
    venue: 'Depth Snapshot',
  };
}

function aggregateBook(
  rawAsks: [string, string][],
  rawBids: [string, string][],
  fallbackPrice: number,
  venue: string
): OrderbookDepthData {
  const parsedBids = rawBids
    .map(([p, q]) => ({ price: Number(p), qty: Number(q) }))
    .filter((x) => x.price > 0 && x.qty > 0);
  const parsedAsks = rawAsks
    .map(([p, q]) => ({ price: Number(p), qty: Number(q) }))
    .filter((x) => x.price > 0 && x.qty > 0);

  const bestBid = parsedBids[0]?.price || fallbackPrice * 0.9995;
  const bestAsk = parsedAsks[0]?.price || fallbackPrice * 1.0005;
  const midPrice = (bestBid + bestAsk) / 2;
  const spreadBps = Number((((bestAsk - bestBid) / Math.max(1e-12, midPrice)) * 10000).toFixed(2));

  const bucketCount = 9;
  const askMax = parsedAsks[parsedAsks.length - 1]?.price || bestAsk * 1.01;
  const bidMin = parsedBids[parsedBids.length - 1]?.price || bestBid * 0.99;

  const askStep = Math.max(1e-12, (askMax - bestAsk) / bucketCount);
  const bidStep = Math.max(1e-12, (bestBid - bidMin) / bucketCount);

  const askBuckets = new Array(bucketCount).fill(0);
  for (const row of parsedAsks) {
    const idx = Math.min(bucketCount - 1, Math.max(0, Math.floor((row.price - bestAsk) / askStep)));
    askBuckets[idx] += row.price * row.qty;
  }

  const bidBuckets = new Array(bucketCount).fill(0);
  for (const row of parsedBids) {
    const idx = Math.min(bucketCount - 1, Math.max(0, Math.floor((bestBid - row.price) / bidStep)));
    bidBuckets[idx] += row.price * row.qty;
  }

  let cumAsk = 0;
  const asks: OrderbookLevel[] = askBuckets.map((usd, i) => {
    cumAsk += usd;
    return {
      price: bestAsk + (i + 0.5) * askStep,
      sizeUsd: usd,
      cumulativeUsd: cumAsk,
    };
  });

  let cumBid = 0;
  const bids: OrderbookLevel[] = bidBuckets.map((usd, i) => {
    cumBid += usd;
    return {
      price: bestBid - (i + 0.5) * bidStep,
      sizeUsd: usd,
      cumulativeUsd: cumBid,
    };
  });

  return {
    asks: asks.reverse(),
    bids,
    midPrice,
    spreadBps: Math.max(0.1, spreadBps),
    isLive: true,
    venue,
  };
}

export async function fetchOrderbookDepth(asset: MarketAsset): Promise<OrderbookDepthData> {
  const sym = asset.symbol.toUpperCase();
  if (NON_BINANCE_SPOT.has(sym)) {
    return buildStaticOrderbook(asset);
  }

  const pair = `${sym}USDT`;
  // Try Binance Perpetual Futures orderbook first, then Spot depth
  const endpoints = [
    { url: `https://fapi.binance.com/fapi/v1/depth?symbol=${encodeURIComponent(pair)}&limit=100`, venue: 'Binance Perp' },
    { url: `https://api.binance.com/api/v3/depth?symbol=${encodeURIComponent(pair)}&limit=100`, venue: 'Binance Spot' },
  ];

  for (const ep of endpoints) {
    try {
      const res = await fetchWithTimeout(ep.url, 3500);
      if (!res.ok) continue;
      const json = (await res.json()) as { asks?: [string, string][]; bids?: [string, string][] };
      if (Array.isArray(json.asks) && Array.isArray(json.bids) && json.asks.length >= 10 && json.bids.length >= 10) {
        return aggregateBook(json.asks, json.bids, asset.price, ep.venue);
      }
    } catch {
      // try next endpoint
    }
  }

  return buildStaticOrderbook(asset);
}


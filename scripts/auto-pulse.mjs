import fs from 'node:fs';
import path from 'node:path';

const ROOT = path.resolve(import.meta.dirname, '..');
const OUT_PATH = path.join(ROOT, 'public', 'data', 'pulse.json');

const TRACKED_COINS = [
  { id: 'bitcoin', symbol: 'BTC', name: 'Bitcoin', binance: 'BTCUSDT' },
  { id: 'ethereum', symbol: 'ETH', name: 'Ethereum', binance: 'ETHUSDT' },
  { id: 'solana', symbol: 'SOL', name: 'Solana', binance: 'SOLUSDT' },
  { id: 'pepe', symbol: 'PEPE', name: 'Pepe', binance: '1000PEPEUSDT' },
  { id: 'dogwifhat', symbol: 'WIF', name: 'dogwifhat', binance: 'WIFUSDT' },
  { id: 'dogecoin', symbol: 'DOGE', name: 'Dogecoin', binance: 'DOGEUSDT' },
  { id: 'bonk', symbol: 'BONK', name: 'Bonk', binance: '1000BONKUSDT' },
  { id: 'sui', symbol: 'SUI', name: 'Sui', binance: 'SUIUSDT' },
  { id: 'hyperliquid', symbol: 'HYPE', name: 'Hyperliquid', binance: 'HYPEUSDT' },
  { id: 'ripple', symbol: 'XRP', name: 'XRP', binance: 'XRPUSDT' },
];

async function safeJson(url) {
  try {
    const res = await fetch(url, { signal: AbortSignal.timeout(12000) });
    if (!res.ok) return null;
    return await res.json();
  } catch {
    return null;
  }
}

async function main() {
  const [cgRows, fngData, binancePremium] = await Promise.all([
    safeJson(
      `https://api.coingecko.com/api/v3/coins/markets?vs_currency=usd&ids=${TRACKED_COINS.map((c) => c.id).join(',')}&order=market_cap_desc&per_page=20&page=1&price_change_percentage=24h`,
    ),
    safeJson('https://api.alternative.me/fng/?limit=7'),
    safeJson('https://fapi.binance.com/fapi/v1/premiumIndex'),
  ]);

  const cgMap = new Map(Array.isArray(cgRows) ? cgRows.map((r) => [r.id, r]) : []);
  const premMap = new Map(Array.isArray(binancePremium) ? binancePremium.map((r) => [r.symbol, r]) : []);

  const coins = [];
  for (const c of TRACKED_COINS) {
    const cg = cgMap.get(c.id);
    const prem = premMap.get(c.binance);
    const price = Number(cg?.current_price || prem?.markPrice || 0);
    if (!price) continue;
    const change24h = Number((cg?.price_change_percentage_24h ?? 0).toFixed(2));
    const funding8h = prem ? Number((Number(prem.lastFundingRate) * 100).toFixed(4)) : 0.01;
    const aprPct = Number((funding8h * 3 * 365).toFixed(1));
    coins.push({
      symbol: c.symbol,
      name: c.name,
      price,
      change24h,
      funding8h,
      aprPct,
      volume24h: Math.round(cg?.total_volume || 0),
    });
  }

  const fngRows = Array.isArray(fngData?.data)
    ? fngData.data.map((d) => ({
        date: new Date(Number(d.timestamp) * 1000).toISOString().slice(0, 10),
        value: Number(d.value),
        label: d.value_classification,
      }))
    : [];

  const payload = {
    updatedAt: new Date().toISOString(),
    updatedDate: new Date().toISOString().slice(0, 10),
    fearGreed: fngRows[0] || null,
    fearGreedHistory: fngRows,
    coins,
  };

  fs.mkdirSync(path.dirname(OUT_PATH), { recursive: true });
  fs.writeFileSync(OUT_PATH, JSON.stringify(payload, null, 2), 'utf8');
  console.log(`Updated pulse.json (${coins.length} coins, F&G=${payload.fearGreed?.value ?? 'n/a'})`);
}

main();

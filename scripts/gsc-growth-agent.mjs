import fs from 'node:fs';
import path from 'node:path';

const ROOT = path.resolve(import.meta.dirname, '..');
const GSC_PATH = path.join(ROOT, 'public', 'data', 'gsc-insights.json');
const BRIEFS_PATH = path.join(ROOT, 'public', 'data', 'daily-briefs.json');
const PULSE_PATH = path.join(ROOT, 'public', 'data', 'pulse.json');
const SITE_URL = 'sc-domain:memetrack.fun';
const BLOCKED_RE = /polymarket|kalshi|betting|gambling|casino|wager|sportsbook|prediction market|binary option/i;

function slugify(s = '') {
  return s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 64);
}

async function getAccessToken(oauth) {
  const res = await fetch('https://oauth2.googleapis.com/token', {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body: new URLSearchParams({
      client_id: oauth.client_id,
      client_secret: oauth.client_secret,
      refresh_token: oauth.refresh_token,
      grant_type: 'refresh_token',
    }),
    signal: AbortSignal.timeout(15000),
  });
  if (!res.ok) throw new Error(`OAuth refresh failed (${res.status})`);
  return (await res.json()).access_token;
}

async function main() {
  const rawOauth = (process.env.GSC_OAUTH_JSON || '').trim();
  if (!rawOauth) {
    console.log('GSC_OAUTH_JSON not set — skipping Search Console agent.');
    return;
  }

  const oauth = JSON.parse(rawOauth);
  const accessToken = await getAccessToken(oauth);

  const endDate = new Date().toISOString().slice(0, 10);
  const startDate = new Date(Date.now() - 28 * 86400000).toISOString().slice(0, 10);
  const res = await fetch(
    `https://www.googleapis.com/webmasters/v3/sites/${encodeURIComponent(SITE_URL)}/searchAnalytics/query`,
    {
      method: 'POST',
      headers: { Authorization: `Bearer ${accessToken}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({ startDate, endDate, dimensions: ['query', 'page'], rowLimit: 200 }),
      signal: AbortSignal.timeout(20000),
    },
  );
  if (!res.ok) throw new Error(`GSC query failed (${res.status})`);
  const rows = (await res.json()).rows || [];

  const queryMap = new Map();
  for (const r of rows) {
    const q = (r.keys?.[0] || '').trim();
    if (!q || BLOCKED_RE.test(q)) continue;
    const prev = queryMap.get(q) || { query: q, clicks: 0, impressions: 0, posSum: 0, count: 0 };
    prev.clicks += r.clicks || 0;
    prev.impressions += r.impressions || 0;
    prev.posSum += r.position || 0;
    prev.count += 1;
    queryMap.set(q, prev);
  }

  const topQueries = [...queryMap.values()]
    .map((x) => ({
      query: x.query,
      clicks: x.clicks,
      impressions: x.impressions,
      position: Number((x.posSum / x.count).toFixed(1)),
    }))
    .sort((a, b) => b.impressions - a.impressions)
    .slice(0, 30);

  fs.mkdirSync(path.dirname(GSC_PATH), { recursive: true });
  fs.writeFileSync(
    GSC_PATH,
    JSON.stringify({ updatedAt: new Date().toISOString(), range: { startDate, endDate }, topQueries }, null, 2),
    'utf8',
  );
  console.log(`Saved gsc-insights.json (${topQueries.length} queries).`);

  const apiKey = (process.env.GEMINI_API_KEY || '').trim();
  if (!apiKey) return;

  const pulse = fs.existsSync(PULSE_PATH) ? JSON.parse(fs.readFileSync(PULSE_PATH, 'utf8')) : { coins: [] };
  const briefs = fs.existsSync(BRIEFS_PATH) ? JSON.parse(fs.readFileSync(BRIEFS_PATH, 'utf8')) : [];
  if (briefs.some((b) => b.publishedDate === endDate)) {
    console.log('Daily brief already generated for today.');
    return;
  }

  const top3 = (pulse.coins || []).slice(0, 4).map((c) => `${c.symbol} $${c.price} (${c.change24h >= 0 ? '+' : ''}${c.change24h}%, funding ${c.funding8h}%)`).join('; ');
  const gscHint = topQueries.find((q) => /liquidation|heatmap|pepe|btc|funding/i.test(q.query))?.query || 'crypto liquidation heatmap';

  const prompt = `Write a concise, factual crypto derivatives & liquidation heatmap market brief for MemeTrack.fun (${endDate}).
Real telemetry: ${top3 || 'BTC, ETH, SOL, PEPE perpetuals'}.
Fear & Greed: ${pulse.fearGreed ? `${pulse.fearGreed.value}/100 (${pulse.fearGreed.label})` : 'N/A'}.
Target topic: "${gscHint}".
STRICT COMPLIANCE: Educational telemetry only — NEVER give investment/financial advice (no buy/sell calls) and NEVER mention Polymarket, gambling, or prediction markets.
Return ONLY valid JSON:
{
  "title": "52-64 char factual SEO title",
  "metaDescription": "135-155 char SERP summary",
  "directAnswer": "40-55 word GEO direct answer",
  "sections": [
    { "heading": "1. Liquidity & Leverage Positioning", "body": "130-160 word factual analysis" },
    { "heading": "2. How to Read Liquidation Clusters Today", "body": "130-160 word educational breakdown" }
  ],
  "faqs": [
    { "q": "Question about liquidation heatmaps?", "a": "Concise factual answer." }
  ]
}`;

  for (const model of ['gemini-flash-latest', 'gemini-2.5-flash']) {
    const gRes = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${apiKey}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        contents: [{ parts: [{ text: prompt }] }],
        generationConfig: { responseMimeType: 'application/json', temperature: 0.4 },
      }),
      signal: AbortSignal.timeout(30000),
    });
    if (!gRes.ok) continue;
    const data = await gRes.json();
    const rawText = data?.candidates?.[0]?.content?.parts?.[0]?.text;
    if (!rawText || BLOCKED_RE.test(rawText)) continue;
    const parsed = JSON.parse(rawText);
    const slug = `${slugify(parsed.title)}-${endDate}`;
    briefs.unshift({ slug, publishedDate: endDate, ...parsed });
    fs.writeFileSync(BRIEFS_PATH, JSON.stringify(briefs.slice(0, 60), null, 2), 'utf8');
    console.log(`Generated daily brief: ${slug}`);
    break;
  }
}

main().catch((e) => {
  console.error(e);
  process.exit(0);
});

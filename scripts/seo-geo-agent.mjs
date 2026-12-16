import fs from 'node:fs';
import path from 'node:path';

const ROOT = path.resolve(import.meta.dirname, '..');
const BRIEFS_PATH = path.join(ROOT, 'public', 'data', 'daily-briefs.json');
const BLOCKED_RE = /polymarket|kalshi|betting|gambling|casino|wager|sportsbook|prediction market|binary option/i;

const EVERGREEN_TOPICS = [
  'Bitcoin Liquidation Heatmap Strategy: 25x vs 50x Leverage Clusters',
  'PEPE Liquidation Heatmap: Tracking Memecoin Short Squeeze Pools',
  'SOL & WIF Liquidation Map: How Market Makers Sweep Stop Clusters',
  'Crypto Liquidation Heatmap vs Order Book Depth: Key Differences',
  'How Open Interest Spikes Predict Liquidation Cascades in Perps',
  'Static Drawdown vs Trailing Drawdown When Trading Liquidation Sweeps',
];

function slugify(s = '') {
  return s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 64);
}

async function main() {
  const apiKey = (process.env.GEMINI_API_KEY || '').trim();
  if (!apiKey) {
    console.log('GEMINI_API_KEY not set — skipping SEO/GEO agent.');
    return;
  }

  const briefs = fs.existsSync(BRIEFS_PATH) ? JSON.parse(fs.readFileSync(BRIEFS_PATH, 'utf8')) : [];
  const today = new Date().toISOString().slice(0, 10);
  const candidate = EVERGREEN_TOPICS.find((t) => !briefs.some((b) => b.title?.toLowerCase().includes(t.slice(0, 22).toLowerCase())));
  if (!candidate) {
    console.log('All evergreen GEO topics covered.');
    return;
  }

  const prompt = `Write an authoritative, educational GEO guide for MemeTrack.fun about: "${candidate}".
STRICT COMPLIANCE: Never give investment/financial advice (no buy/sell calls) and never mention Polymarket, gambling, or prediction markets.
Return ONLY valid JSON:
{
  "title": "${candidate}",
  "metaDescription": "135-155 char SERP summary",
  "directAnswer": "45-60 word GEO direct answer",
  "sections": [
    { "heading": "1. Core Mechanics", "body": "140-170 word factual explanation" },
    { "heading": "2. Practical Telemetry Checklist", "body": "140-170 word educational breakdown" }
  ],
  "faqs": [
    { "q": "Key question about ${candidate}?", "a": "Concise factual answer." }
  ]
}`;

  for (const model of ['gemini-flash-latest', 'gemini-2.5-flash']) {
    const res = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${apiKey}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        contents: [{ parts: [{ text: prompt }] }],
        generationConfig: { responseMimeType: 'application/json', temperature: 0.4 },
      }),
      signal: AbortSignal.timeout(30000),
    });
    if (!res.ok) continue;
    const data = await res.json();
    const raw = data?.candidates?.[0]?.content?.parts?.[0]?.text;
    if (!raw || BLOCKED_RE.test(raw)) continue;
    const parsed = JSON.parse(raw);
    const slug = slugify(parsed.title || candidate);
    if (!briefs.some((b) => b.slug === slug)) {
      briefs.push({ slug, publishedDate: today, ...parsed });
      fs.writeFileSync(BRIEFS_PATH, JSON.stringify(briefs.slice(0, 60), null, 2), 'utf8');
      console.log(`Added evergreen GEO brief: ${slug}`);
    }
    break;
  }
}

main().catch((e) => {
  console.error(e);
  process.exit(0);
});

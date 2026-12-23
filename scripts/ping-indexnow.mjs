import fs from 'node:fs';
import path from 'node:path';

const ROOT = path.resolve(import.meta.dirname, '..');
const BRIEFS_PATH = path.join(ROOT, 'public', 'data', 'daily-briefs.json');
const KEY = 'memetrack-indexnow-7a9d4e2b8c1f6035';

async function main() {
  const briefs = fs.existsSync(BRIEFS_PATH) ? JSON.parse(fs.readFileSync(BRIEFS_PATH, 'utf8')) : [];
  const urlList = [
    'https://memetrack.fun/',
    'https://memetrack.fun/liquidation-heatmap/',
    'https://memetrack.fun/liq-map/',
    'https://memetrack.fun/heatmap/',
    'https://memetrack.fun/funding-rates/',
    'https://memetrack.fun/open-interest/',
    'https://memetrack.fun/token/btc/',
    'https://memetrack.fun/token/eth/',
    'https://memetrack.fun/token/sol/',
    'https://memetrack.fun/token/pepe/',
    ...(briefs.length > 0 ? ['https://memetrack.fun/briefs/'] : []),
    ...briefs.slice(0, 5).map((b) => `https://memetrack.fun/briefs/${b.slug}/`),
  ];

  const res = await fetch('https://api.indexnow.org/indexnow', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
    body: JSON.stringify({
      host: 'memetrack.fun',
      key: KEY,
      keyLocation: `https://memetrack.fun/${KEY}.txt`,
      urlList,
    }),
    signal: AbortSignal.timeout(15000),
  });
  console.log(`IndexNow ping status: ${res.status} (${urlList.length} URLs)`);
}

main().catch((e) => {
  console.error('IndexNow warning:', e.message);
});

const SITEMAP_URL = 'https://memetrack.fun/sitemap.xml';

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
  if (!rawOauth) return;
  const token = await getAccessToken(JSON.parse(rawOauth));

  for (const inspectionUrl of ['https://memetrack.fun/', SITEMAP_URL]) {
    const res = await fetch('https://searchconsole.googleapis.com/v1/urlInspection/index:inspect', {
      method: 'POST',
      headers: { Authorization: `Bearer ${token}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({ inspectionUrl, siteUrl: 'sc-domain:memetrack.fun' }),
      signal: AbortSignal.timeout(15000),
    });
    const txt = await res.text();
    console.log(`INSPECT ${inspectionUrl} (${res.status}):`, txt.slice(0, 1200));
  }
}

main().catch((e) => console.error(e.message));

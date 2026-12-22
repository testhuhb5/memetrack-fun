const SITEMAP_URL = 'https://memetrack.fun/sitemap.xml';
const STALE_SITEMAPS = [
  'https://memetrack.fun/sitemap-index.xml',
  'https://memetrack.fun/sitemap.xml?v=2',
];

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

async function gscFetch(token, url, method = 'GET') {
  const res = await fetch(url, {
    method,
    headers: { Authorization: `Bearer ${token}` },
    signal: AbortSignal.timeout(15000),
  });
  const text = await res.text();
  return { ok: res.ok, status: res.status, text };
}

async function main() {
  const rawOauth = (process.env.GSC_OAUTH_JSON || '').trim();
  if (!rawOauth) {
    console.log('GSC_OAUTH_JSON not set — skipping sitemap check.');
    return;
  }
  const token = await getAccessToken(JSON.parse(rawOauth));

  const sitesRes = await gscFetch(token, 'https://www.googleapis.com/webmasters/v3/sites');
  let targetSites = ['sc-domain:memetrack.fun'];
  try {
    const parsed = JSON.parse(sitesRes.text);
    const matches = (parsed.siteEntry || [])
      .map((s) => s.siteUrl)
      .filter((u) => u.includes('memetrack.fun'));
    if (matches.length) targetSites = matches;
  } catch {}

  console.log('Target GSC properties:', targetSites);

  for (const site of targetSites) {
    const encSite = encodeURIComponent(site);
    for (const stale of STALE_SITEMAPS) {
      await gscFetch(
        token,
        `https://www.googleapis.com/webmasters/v3/sites/${encSite}/sitemaps/${encodeURIComponent(stale)}`,
        'DELETE'
      );
    }
    const encSm = encodeURIComponent(SITEMAP_URL);
    const putRes = await gscFetch(
      token,
      `https://www.googleapis.com/webmasters/v3/sites/${encSite}/sitemaps/${encSm}`,
      'PUT'
    );
    console.log(`PUT ${SITEMAP_URL} on ${site} -> ${putRes.status}`);
    const listRes = await gscFetch(
      token,
      `https://www.googleapis.com/webmasters/v3/sites/${encSite}/sitemaps`
    );
    console.log(`Sitemaps for ${site}:`, listRes.text);
  }
}

main().catch((err) => {
  console.error('GSC sitemap agent error:', err.message);
});

const SITE_CANDIDATES = ['sc-domain:memetrack.fun', 'https://memetrack.fun/'];
const SITEMAPS = [
  'https://memetrack.fun/sitemap.xml',
  'https://memetrack.fun/sitemap-index.xml',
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

  // 1. Check accessible properties
  const sitesRes = await gscFetch(token, 'https://www.googleapis.com/webmasters/v3/sites');
  console.log('GSC sites status:', sitesRes.status, sitesRes.text);

  let activeSite = SITE_CANDIDATES[0];
  try {
    const parsed = JSON.parse(sitesRes.text);
    const urls = (parsed.siteEntry || []).map((s) => s.siteUrl);
    for (const cand of SITE_CANDIDATES) {
      if (urls.includes(cand)) {
        activeSite = cand;
        break;
      }
    }
  } catch {}

  const encSite = encodeURIComponent(activeSite);

  // 2. List current sitemaps
  const listRes = await gscFetch(
    token,
    `https://www.googleapis.com/webmasters/v3/sites/${encSite}/sitemaps`
  );
  console.log(`Current sitemaps for ${activeSite} (${listRes.status}):`, listRes.text);

  // 3. Delete stuck/broken sitemaps and re-submit both sitemap.xml & sitemap-index.xml
  for (const sm of SITEMAPS) {
    const encSm = encodeURIComponent(sm);
    const delRes = await gscFetch(
      token,
      `https://www.googleapis.com/webmasters/v3/sites/${encSite}/sitemaps/${encSm}`,
      'DELETE'
    );
    console.log(`DELETE ${sm} -> ${delRes.status} ${delRes.text}`);

    const putRes = await gscFetch(
      token,
      `https://www.googleapis.com/webmasters/v3/sites/${encSite}/sitemaps/${encSm}`,
      'PUT'
    );
    console.log(`PUT ${sm} -> ${putRes.status} ${putRes.text}`);
  }

  // 4. Verify after submission
  const afterRes = await gscFetch(
    token,
    `https://www.googleapis.com/webmasters/v3/sites/${encSite}/sitemaps`
  );
  console.log(`Updated sitemaps for ${activeSite} (${afterRes.status}):`, afterRes.text);
}

main().catch((err) => {
  console.error('GSC sitemap agent error:', err.message);
});

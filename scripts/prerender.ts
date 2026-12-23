import fs from 'node:fs';
import path from 'node:path';
import { GUIDES_CATALOG, TOOLS_CATALOG } from '../src/data/contentHub';
import { MEMETRACK_PROP_FIRMS } from '../src/data/propFirms';
import { SEED_MARKET_ASSETS } from '../src/data/seedMarket';

const DIST_DIR = path.resolve('dist');
const SITE_URL = 'https://memetrack.fun';

function esc(s: string): string {
  return String(s ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

function toCanonical(routePath: string): { cleanRoute: string; href: string; canonical: string } {
  const cleanRoute = routePath.replace(/^\/+/, '').replace(/\/+$/, '');
  const href = cleanRoute ? `/${cleanRoute}/` : '/';
  const canonical = `${SITE_URL}${href}`;
  return { cleanRoute, href, canonical };
}

function fmtUsd(n: number): string {
  if (!Number.isFinite(n)) return '$0';
  if (Math.abs(n) >= 1e9) return `$${(n / 1e9).toFixed(2)}B`;
  if (Math.abs(n) >= 1e6) return `$${(n / 1e6).toFixed(2)}M`;
  if (Math.abs(n) >= 1e3) return `$${(n / 1e3).toFixed(1)}K`;
  return `$${n.toFixed(2)}`;
}

function fmtPrice(p: number): string {
  if (!Number.isFinite(p) || p <= 0) return '$0';
  if (p >= 1000) return `$${p.toLocaleString('en-US', { maximumFractionDigits: 2 })}`;
  if (p >= 1) return `$${p.toFixed(3)}`;
  if (p >= 0.01) return `$${p.toFixed(4)}`;
  return `$${p.toPrecision(4)}`;
}

const PARTNER_FOOTER_HTML = `
<section style="margin-top:24px;padding:18px;border:1px solid #1b2436;border-radius:14px;background:#0b0f19;">
  <h2 style="margin:0 0 10px;font-size:15px;color:#fff;">Verified Funded Accounts &amp; Fee Discounts</h2>
  <p style="margin:0 0 12px;font-size:12.5px;color:#94a3b8;">Partner offers for crypto perpetual &amp; futures traders (not financial advice):</p>
  <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(190px,1fr));gap:10px;">
    <a href="https://www.bungee.exchange/dashboard/evaluations?ref=CHILL" target="_blank" rel="noopener sponsored" style="display:block;padding:12px;border:1px solid #1b2436;border-radius:10px;background:#070b12;color:#e2e8f0;text-decoration:none;"><strong>Bungee Exchange</strong><div style="color:#34d399;font-size:12px;margin-top:4px;">10% OFF · Code: CHILL</div></a>
    <a href="https://next.vestmarkets.com/r/tradermap" target="_blank" rel="noopener sponsored" style="display:block;padding:12px;border:1px solid #1b2436;border-radius:10px;background:#070b12;color:#e2e8f0;text-decoration:none;"><strong>Vest Markets</strong><div style="color:#34d399;font-size:12px;margin-top:4px;">10% OFF · Code: TRADERMAP</div></a>
    <a href="https://www.breakoutprop.com/join/chille/" target="_blank" rel="noopener sponsored" style="display:block;padding:12px;border:1px solid #1b2436;border-radius:10px;background:#070b12;color:#e2e8f0;text-decoration:none;"><strong>Breakout Prop</strong><div style="color:#34d399;font-size:12px;margin-top:4px;">5% OFF · Code: CHILL</div></a>
    <a href="https://join.ftmo.com/TRADERMAP" target="_blank" rel="noopener sponsored" style="display:block;padding:12px;border:1px solid #1b2436;border-radius:10px;background:#070b12;color:#e2e8f0;text-decoration:none;"><strong>FTMO</strong><div style="color:#34d399;font-size:12px;margin-top:4px;">20% OFF · Code: TRADERMAP</div></a>
    <a href="https://app.hyperliquid.xyz/join/TRADERMAP" target="_blank" rel="noopener sponsored" style="display:block;padding:12px;border:1px solid #1b2436;border-radius:10px;background:#070b12;color:#e2e8f0;text-decoration:none;"><strong>Hyperliquid</strong><div style="color:#38bdf8;font-size:12px;margin-top:4px;">4% Fee Off · Code: TRADERMAP</div></a>
  </div>
</section>`;

function main() {
  const indexPath = path.join(DIST_DIR, 'index.html');
  if (!fs.existsSync(indexPath)) {
    throw new Error('dist/index.html not found. Run vite build first.');
  }
  const template = fs.readFileSync(indexPath, 'utf8');
  const today = new Date().toISOString().slice(0, 10);
  let count = 0;

  const sitemapMap = new Map<string, { loc: string; lastmod: string; changefreq: string; priority: string }>();

  const writeRoute = (
    routePath: string,
    title: string,
    description: string,
    jsonLd: Record<string, unknown>,
    bodyHtml: string,
    sitemapMeta: { changefreq?: string; priority?: string; lastmod?: string } = {},
  ) => {
    const { cleanRoute, canonical } = toCanonical(routePath);
    const fullTitle = title.includes('MemeTrack') ? title : `${title} — MemeTrack`;

    let html = template
      .replace(/<title>[\s\S]*?<\/title>/i, `<title>${esc(fullTitle)}</title>`)
      .replace(
        /<meta\s+name="description"[\s\S]*?\/>/i,
        `<meta name="description" content="${esc(description)}" />`,
      )
      .replace(
        /<link\s+rel="canonical"[\s\S]*?\/>/i,
        `<link rel="canonical" href="${esc(canonical)}" />`,
      )
      .replace(
        /<meta\s+property="og:url"[\s\S]*?\/>/i,
        `<meta property="og:url" content="${esc(canonical)}" />`,
      )
      .replace(
        /<meta\s+property="og:title"[\s\S]*?\/>/i,
        `<meta property="og:title" content="${esc(fullTitle)}" />`,
      )
      .replace(
        /<meta\s+property="og:description"[\s\S]*?\/>/i,
        `<meta property="og:description" content="${esc(description)}" />`,
      )
      .replace(
        /<meta\s+name="twitter:title"[\s\S]*?\/>/i,
        `<meta name="twitter:title" content="${esc(fullTitle)}" />`,
      )
      .replace(
        /<meta\s+name="twitter:description"[\s\S]*?\/>/i,
        `<meta name="twitter:description" content="${esc(description)}" />`,
      )
      .replace(
        /<script type="application\/ld\+json" id="memetrack-jsonld">[\s\S]*?<\/script>/i,
        `<script type="application/ld+json" id="memetrack-jsonld">${JSON.stringify(jsonLd)}</script>`,
      )
      .replace(
        '<div id="root"></div>',
        `<div id="root"><main style="max-width:1120px;margin:0 auto;padding:28px 20px;font-family:system-ui,sans-serif;color:#e2e8f0;background:#060810;">${bodyHtml}${PARTNER_FOOTER_HTML}</main></div>`,
      );

    const outDir = cleanRoute ? path.join(DIST_DIR, cleanRoute) : DIST_DIR;
    fs.mkdirSync(outDir, { recursive: true });
    fs.writeFileSync(path.join(outDir, 'index.html'), html, 'utf8');

    sitemapMap.set(canonical, {
      loc: canonical,
      lastmod: sitemapMeta.lastmod || today,
      changefreq: sitemapMeta.changefreq || 'weekly',
      priority: sitemapMeta.priority || '0.80',
    });
    count++;
  };

  // Core terminal pages
  const corePages = [
    {
      path: '/',
      title: 'MemeTrack — Crypto Heatmaps, Liquidation Maps & Trading Tools',
      desc: 'Track real-time memecoin derivatives, liquidation heatmaps, funding rates, open interest, DEX liquidity, and 8 pro trading calculators on memetrack.fun.',
      h1: 'MemeTrack — Crypto & Memecoin Derivatives Terminal',
      lead: 'Real-time 2D liquidation heatmaps, multi-exchange funding rate matrices, open interest dominance, live DEX screener, and 8 trading calculators covering 100+ cryptocurrencies.',
    },
    {
      path: '/liquidation-heatmap',
      title: 'Crypto Liquidation Heatmap — Free Live 2D Map (BTC, ETH, SOL, PEPE)',
      desc: 'Interactive 2D crypto liquidation heatmap tracking 10x–100x leverage pools across Binance, Bybit, OKX, and Hyperliquid for BTC, ETH, SOL, PEPE, WIF, and 100+ tokens.',
      h1: 'Crypto Liquidation Heatmap (2D OHLC Thermal Map)',
      lead: 'Identify high-density 10x–100x long and short liquidation clusters above and below live market price across major perpetual futures venues.',
    },
    {
      path: '/heatmap',
      title: 'Crypto Liquidity Treemap — Market Cap, Volume & Open Interest',
      desc: 'Proportional crypto and memecoin treemap sized by Market Cap, 24h Volume, or Open Interest across Top 100 perpetual contracts.',
      h1: 'MemeTrack Liquidity Treemap',
      lead: 'Visual market-cap, 24h volume, and open-interest heatmap across Top 100 cryptocurrencies and memecoins.',
    },
    {
      path: '/liquidations',
      title: 'Live Crypto Liquidations Tracker (24h Long vs Short)',
      desc: 'Track 24-hour forced long and short liquidations, leverage wipeouts, and high-volatility contracts on MemeTrack.',
      h1: '24h Crypto Liquidations Tracker',
      lead: 'Monitor forced long and short liquidation imbalances across Bitcoin, Ethereum, Solana, and high-beta memecoin perpetuals.',
    },
    {
      path: '/funding-rates',
      title: 'Crypto Perpetual Funding Rate Matrix (Binance, Bybit, OKX, Hyperliquid)',
      desc: 'Compare live 8-hour perpetual funding rates and annualized carry APR spreads across Binance, Bybit, OKX, Bitget, and Hyperliquid.',
      h1: 'Perpetual Funding Rate & Carry APR Matrix',
      lead: 'Spot crowded long/short positioning and cross-exchange funding arbitrage spreads across Top 100 perpetual contracts.',
    },
    {
      path: '/open-interest',
      title: 'Crypto Open Interest & Long/Short Ratio Tracker',
      desc: 'Track multi-exchange perpetual Open Interest, OI-to-Market-Cap ratios, and trader Long/Short account positioning.',
      h1: 'Open Interest & Long/Short Ratio Terminal',
      lead: 'Measure leverage buildup and exchange Open Interest dominance across Top 100 crypto markets.',
    },
    {
      path: '/screener',
      title: 'Live Multi-Chain Memecoin DEX Screener (Solana, Base, Ethereum)',
      desc: 'Scan live Raydium, Uniswap, and Aerodrome pools via DexScreener for liquidity, 24h volume, and wash-trading checks.',
      h1: 'Live Multi-Chain DEX Screener',
      lead: 'Real-time on-chain liquidity, volume, and pool depth scanner for Solana, Base, and Ethereum tokens.',
    },
    {
      path: '/tools',
      title: '8 Free Crypto Trading Calculators & Risk Tools',
      desc: 'Free liquidation price calculator, position size calculator, perpetual PnL calculator, market cap comparator, DCA, funding fee, and impermanent loss tools.',
      h1: 'Crypto & Perpetuals Trading Calculators',
      lead: 'Eight interactive risk and derivatives calculators built for perpetual futures and DEX traders.',
    },
    {
      path: '/academy',
      title: 'Crypto Derivatives Academy & Playbooks',
      desc: 'Learn how to read liquidation heatmaps, funding rate arbitrage, open interest divergences, and DEX liquidity safety.',
      h1: 'MemeTrack Derivatives Academy',
      lead: 'Institutional playbooks covering liquidation heatmaps, perpetual funding arbitrage, OI divergences, and DEX risk.',
    },
    {
      path: '/glossary',
      title: 'Crypto Derivatives & Memecoin Trading Glossary',
      desc: 'Clear definitions for liquidation clusters, open interest, funding rate carry, FDV, impermanent loss, and wash trading.',
      h1: 'Crypto Derivatives & DEX Glossary',
      lead: 'Essential terminology for perpetual futures, orderflow telemetry, and on-chain DEX liquidity.',
    },
  ];

  const topLiqAssets = SEED_MARKET_ASSETS.slice(0, 12);
  const topLiqTableHtml = `
<section style="margin-top:18px;padding:16px;border:1px solid #1b2436;border-radius:14px;background:#0b0f19;overflow-x:auto;">
  <h2 style="margin:0 0 10px;font-size:17px;color:#fff;">Top Crypto Liquidation Heatmaps (10x–100x Leverage)</h2>
  <table style="width:100%;border-collapse:collapse;font-size:13px;">
    <thead>
      <tr style="border-bottom:1px solid #1b2436;color:#94a3b8;text-align:left;">
        <th style="padding:8px;">Asset</th>
        <th style="padding:8px;">Ref Price</th>
        <th style="padding:8px;">Open Interest</th>
        <th style="padding:8px;">24h Liquidations</th>
        <th style="padding:8px;">Heatmap</th>
      </tr>
    </thead>
    <tbody>
      ${topLiqAssets
        .map(
          (a) => `<tr style="border-bottom:1px solid #1b2436;">
        <td style="padding:8px;"><strong>${esc(a.name)} (${esc(a.symbol)})</strong></td>
        <td style="padding:8px;font-family:monospace;">${esc(fmtPrice(a.price))}</td>
        <td style="padding:8px;font-family:monospace;">${esc(fmtUsd(a.openInterest))}</td>
        <td style="padding:8px;font-family:monospace;color:#fbbf24;">${esc(fmtUsd(a.liq24hTotal))}</td>
        <td style="padding:8px;"><a href="/liquidation-heatmap/${esc(a.symbol.toLowerCase())}/" style="color:#34d399;font-weight:600;">Open ${esc(a.symbol)} Map →</a></td>
      </tr>`,
        )
        .join('')}
    </tbody>
  </table>
</section>`;

  const liqFaqs = [
    {
      q: 'What is a crypto liquidation heatmap?',
      a: 'A crypto liquidation heatmap is a 2D thermal overlay on OHLC candlestick charts that models where 10x–100x leveraged long and short perpetual futures positions will be forcibly closed across Binance, Bybit, OKX, and Hyperliquid.',
    },
    {
      q: 'Why does price often sweep bright yellow liquidation clusters?',
      a: 'Bright yellow horizontal bands represent dense clusters of forced market orders. Large liquidity providers and algorithmic desks often target these pools to fill institutional size with minimal slippage.',
    },
    {
      q: 'Which timeframe is best for reading a liquidation heatmap?',
      a: 'Intraday traders watch 12h and 24h liquidation heatmaps to spot 50x–100x stop hunts, while swing traders use 7d and 30d views to map structural 10x–25x liquidity magnets.',
    },
  ];

  const liqFaqHtml = `
<section style="margin-top:18px;padding:16px;border:1px solid #1b2436;border-radius:14px;background:#0b0f19;">
  <h2 style="margin:0 0 10px;font-size:17px;color:#fff;">Crypto Liquidation Heatmap FAQ</h2>
  ${liqFaqs
    .map(
      (f) =>
        `<div style="margin-bottom:10px;"><h3 style="margin:0 0 4px;font-size:14px;color:#fff;">${esc(f.q)}</h3><p style="margin:0;color:#cbd5e1;font-size:13px;line-height:1.55;">${esc(f.a)}</p></div>`,
    )
    .join('')}
</section>`;

  for (const p of corePages) {
    const isLiq = p.path === '/liquidation-heatmap';
    const isHome = p.path === '/';
    const geoDirect = isLiq
      ? `<div style="margin-top:14px;padding:14px;border:1px solid rgba(52,211,153,.35);border-radius:12px;background:#070b12;"><strong style="color:#34d399;font-size:11.5px;">GEO DIRECT ANSWER</strong><p style="margin:6px 0 0;color:#e2e8f0;font-size:13.5px;line-height:1.55;">MemeTrack’s free 2D Crypto Liquidation Heatmap maps 10x–100x leveraged long and short liquidation pools across Binance, Bybit, OKX, and Hyperliquid for BTC, ETH, SOL, PEPE, WIF, and 100+ perpetual contracts with zero login required.</p></div>`
      : '';
    const extraHtml = isLiq
      ? `${geoDirect}${topLiqTableHtml}${liqFaqHtml}`
      : isHome
        ? `${topLiqTableHtml}<p style="margin-top:14px;"><a href="/liquidation-heatmap/" style="color:#34d399;font-weight:700;">Open Free 2D Crypto Liquidation Heatmap →</a></p>`
        : '';
    const pageCanonical = toCanonical(p.path).canonical;
    const ld: Record<string, unknown> = isLiq
      ? {
          '@context': 'https://schema.org',
          '@graph': [
            {
              '@type': 'WebApplication',
              name: p.title,
              url: pageCanonical,
              applicationCategory: 'FinanceApplication',
              operatingSystem: 'All',
              description: p.desc,
            },
            {
              '@type': 'FAQPage',
              mainEntity: liqFaqs.map((f) => ({
                '@type': 'Question',
                name: f.q,
                acceptedAnswer: { '@type': 'Answer', text: f.a },
              })),
            },
          ],
        }
      : {
          '@context': 'https://schema.org',
          '@type': 'WebApplication',
          name: p.title,
          url: pageCanonical,
          applicationCategory: 'FinanceApplication',
          operatingSystem: 'All',
          description: p.desc,
        };

    const isDailyCore = ['/', '/liquidation-heatmap', '/heatmap', '/liquidations', '/funding-rates', '/open-interest', '/screener'].includes(p.path);
    writeRoute(
      p.path,
      p.title,
      p.desc,
      ld,
      `<h1 style="margin:0 0 10px;font-size:28px;color:#fff;">${esc(p.h1)}</h1><p style="color:#94a3b8;font-size:15px;line-height:1.6;">${esc(p.lead)}</p>${extraHtml}`,
      {
        changefreq: isDailyCore ? 'hourly' : 'weekly',
        priority: p.path === '/' || p.path === '/liquidation-heatmap' ? '1.0' : p.path === '/heatmap' ? '0.95' : '0.90',
      },
    );
  }

  // 8 Tool pages
  for (const tool of TOOLS_CATALOG) {
    writeRoute(
      `/tools/${tool.slug}`,
      `${tool.title} — Free Crypto Tool`,
      tool.description,
      {
        '@context': 'https://schema.org',
        '@type': 'WebApplication',
        name: tool.title,
        url: `${SITE_URL}/tools/${tool.slug}/`,
        applicationCategory: 'FinanceApplication',
        description: tool.description,
      },
      `<h1 style="margin:0 0 10px;font-size:26px;color:#fff;">${esc(tool.title)}</h1><p style="color:#94a3b8;font-size:15px;">${esc(tool.description)}</p>`,
      { changefreq: 'weekly', priority: '0.85' },
    );
  }

  // 6 Guide pages
  for (const guide of GUIDES_CATALOG) {
    const sectionsHtml = guide.sections
      .map((s) => `<h2 style="margin:18px 0 6px;font-size:18px;color:#fff;">${esc(s.heading)}</h2><p style="color:#cbd5e1;line-height:1.6;">${esc(Array.isArray(s.body) ? s.body.join(' ') : s.body)}</p>`)
      .join('');
    writeRoute(
      `/guides/${guide.slug}`,
      `${guide.title} — MemeTrack Guide`,
      guide.summary,
      {
        '@context': 'https://schema.org',
        '@type': 'Article',
        headline: guide.title,
        description: guide.summary,
        dateModified: today,
        publisher: { '@type': 'Organization', name: 'MemeTrack', url: SITE_URL },
      },
      `<h1 style="margin:0 0 10px;font-size:26px;color:#fff;">${esc(guide.title)}</h1><p style="color:#94a3b8;font-size:15px;">${esc(guide.summary)}</p>${sectionsHtml}`,
    );
  }

  // 101 Token + Liquidation Heatmap pages
  for (const asset of SEED_MARKET_ASSETS) {
    const sym = asset.symbol.toLowerCase();
    const price = fmtPrice(asset.price);
    const oi = fmtUsd(asset.openInterest);
    const liq24 = fmtUsd(asset.liq24hTotal);
    const apr = (asset.fundingRate8h * 3 * 365).toFixed(1);

    const tokenFaqs = [
      {
        q: `What are the key ${asset.name} (${asset.symbol}) liquidation levels?`,
        a: `${asset.symbol} trades around ${price} with ${oi} in perpetual Open Interest and ${liq24} in 24h liquidations. High-leverage 25x–50x liquidation clusters form above and below spot price.`,
      },
      {
        q: `What is ${asset.symbol} funding rate and Open Interest?`,
        a: `${asset.name} carries an 8h funding rate of ${asset.fundingRate8h >= 0 ? '+' : ''}${asset.fundingRate8h.toFixed(4)}% (${apr}% annualized APR) and ${oi} in Open Interest.`,
      },
    ];

    const tokenLd = {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'Dataset',
          name: `${asset.name} (${asset.symbol}) Liquidation Heatmap & Derivatives`,
          description: `Live ${asset.name} (${asset.symbol}) price, Open Interest (${oi}), funding rate (${apr}% APR), and 2D liquidation heatmap.`,
          url: `${SITE_URL}/token/${sym}/`,
          dateModified: today,
        },
        {
          '@type': 'FAQPage',
          mainEntity: tokenFaqs.map((f) => ({
            '@type': 'Question',
            name: f.q,
            acceptedAnswer: { '@type': 'Answer', text: f.a },
          })),
        },
      ],
    };

    const tokenBody = `<h1 style="margin:0 0 8px;font-size:26px;color:#fff;">${esc(asset.name)} (${esc(asset.symbol)}) Liquidation Heatmap &amp; Derivatives</h1>
<p style="color:#94a3b8;font-size:14.5px;line-height:1.6;">Reference Price: <strong style="color:#fff;">${esc(price)}</strong> · Open Interest: <strong style="color:#fff;">${esc(oi)}</strong> · 24h Liquidations: <strong style="color:#fff;">${esc(liq24)}</strong> · Funding APR: <strong style="color:#34d399;">${esc(apr)}%</strong></p>
<div style="margin-top:14px;">${tokenFaqs.map((f) => `<div style="margin-bottom:10px;"><h2 style="font-size:15px;color:#fff;margin:0 0 4px;">${esc(f.q)}</h2><p style="margin:0;color:#cbd5e1;font-size:13.5px;">${esc(f.a)}</p></div>`).join('')}</div>`;

    writeRoute(
      `/token/${sym}`,
      `${asset.name} (${asset.symbol}) Liquidation Heatmap, Funding & Open Interest`,
      `Track ${asset.name} (${asset.symbol}) 2D liquidation heatmap, ${oi} Open Interest, ${apr}% funding APR, and 24h forced liquidations on MemeTrack.`,
      tokenLd,
      tokenBody,
      { changefreq: 'hourly', priority: '0.85' },
    );

    writeRoute(
      `/liquidation-heatmap/${sym}`,
      `${asset.name} (${asset.symbol}) 2D Liquidation Heatmap — Live Levels`,
      `Interactive ${asset.name} (${asset.symbol}) 2D liquidation heatmap showing 10x–100x long and short liquidation clusters across Binance, Bybit, OKX, and Hyperliquid.`,
      { ...tokenLd, '@graph': [{ ...(tokenLd['@graph'][0] as object), url: `${SITE_URL}/liquidation-heatmap/${sym}/` }, tokenLd['@graph'][1]] },
      tokenBody,
      { changefreq: 'hourly', priority: '0.90' },
    );
  }

  // Daily AI & GEO Briefs (/briefs & /briefs/<slug>) + dynamic sitemap append
  const briefsPath = path.resolve('public', 'data', 'daily-briefs.json');
  interface BriefItem {
    slug: string;
    publishedDate?: string;
    title: string;
    metaDescription?: string;
    directAnswer?: string;
    sections?: { heading: string; body: string }[];
    faqs?: { q: string; a: string }[];
  }
  const briefs: BriefItem[] = fs.existsSync(briefsPath)
    ? JSON.parse(fs.readFileSync(briefsPath, 'utf8'))
    : [];

  if (briefs.length > 0) {
    const briefsListHtml = briefs
      .map(
        (b) => `<a href="/briefs/${esc(b.slug)}/" style="display:block;padding:14px;margin-bottom:10px;border:1px solid #1b2436;border-radius:12px;background:#0b0f19;color:#e2e8f0;text-decoration:none;"><div style="font-size:11.5px;color:#34d399;margin-bottom:4px;">${esc(b.publishedDate || today)}</div><strong style="font-size:16px;color:#fff;">${esc(b.title)}</strong><p style="margin:6px 0 0;font-size:13px;color:#94a3b8;">${esc(b.directAnswer || b.metaDescription || '')}</p></a>`,
      )
      .join('');

    writeRoute(
      '/briefs',
      'Crypto Liquidation Heatmap & Derivatives Research Briefs — MemeTrack',
      'Daily data-grounded crypto liquidation heatmap briefs, open interest shifts, and funding rate analysis on memetrack.fun.',
      {
        '@context': 'https://schema.org',
        '@type': 'CollectionPage',
        name: 'MemeTrack Research Briefs',
        url: `${SITE_URL}/briefs/`,
      },
      `<h1 style="margin:0 0 10px;font-size:26px;color:#fff;">Crypto Liquidation &amp; Derivatives Research Briefs</h1><p style="color:#94a3b8;margin:0 0 16px;">Automated daily market structure and liquidation heatmap telemetry.</p>${briefsListHtml}`,
      { changefreq: 'daily', priority: '0.85' },
    );

    for (const b of briefs) {
      const secs = (b.sections || [])
        .map((s) => `<h2 style="margin:16px 0 6px;font-size:18px;color:#fff;">${esc(s.heading)}</h2><p style="color:#cbd5e1;line-height:1.6;">${esc(s.body)}</p>`)
        .join('');
      const faqHtml = (b.faqs || [])
        .map((f) => `<div style="margin-top:10px;"><h3 style="margin:0 0 4px;font-size:14.5px;color:#fff;">${esc(f.q)}</h3><p style="margin:0;color:#cbd5e1;font-size:13px;">${esc(f.a)}</p></div>`)
        .join('');
      const bLd: Record<string, unknown> = {
        '@context': 'https://schema.org',
        '@graph': [
          {
            '@type': 'Article',
            headline: b.title,
            description: b.metaDescription || b.directAnswer || b.title,
            datePublished: b.publishedDate || today,
            dateModified: b.publishedDate || today,
            publisher: { '@type': 'Organization', name: 'MemeTrack', url: `${SITE_URL}/` },
          },
          ...(b.faqs?.length
            ? [
                {
                  '@type': 'FAQPage',
                  mainEntity: b.faqs.map((f) => ({
                    '@type': 'Question',
                    name: f.q,
                    acceptedAnswer: { '@type': 'Answer', text: f.a },
                  })),
                },
              ]
            : []),
        ],
      };

      writeRoute(
        `/briefs/${b.slug}`,
        `${b.title} — MemeTrack`,
        b.metaDescription || b.directAnswer || b.title,
        bLd,
        `<h1 style="margin:0 0 10px;font-size:26px;color:#fff;">${esc(b.title)}</h1><div style="padding:12px 14px;border:1px solid rgba(52,211,153,.35);border-radius:10px;background:#070b12;margin-bottom:14px;"><strong style="color:#34d399;font-size:11px;">GEO DIRECT ANSWER</strong><p style="margin:4px 0 0;color:#e2e8f0;font-size:13.5px;">${esc(b.directAnswer || '')}</p></div>${secs}${faqHtml}`,
        { changefreq: 'weekly', priority: '0.80', lastmod: b.publishedDate || today },
      );
    }
  }

  // Prop Firms Hub + /prop-firms/<slug> + /what-is-<firm> pages
  const propHubTable = `
<section style="margin-top:16px;padding:16px;border:1px solid #1b2436;border-radius:14px;background:#0b0f19;overflow-x:auto;">
  <h2 style="margin:0 0 10px;font-size:17px;color:#fff;">Verified Crypto &amp; Memecoin Prop Firms (2026)</h2>
  <table style="width:100%;border-collapse:collapse;font-size:13px;">
    <thead><tr style="border-bottom:1px solid #1b2436;color:#94a3b8;text-align:left;"><th style="padding:8px;">Firm</th><th style="padding:8px;">Drawdown</th><th style="padding:8px;">Split</th><th style="padding:8px;">Promo</th><th style="padding:8px;">Guide</th></tr></thead>
    <tbody>
      ${MEMETRACK_PROP_FIRMS.map((f) => `<tr style="border-bottom:1px solid #1b2436;"><td style="padding:8px;"><strong>${esc(f.name)}</strong></td><td style="padding:8px;color:#34d399;">${esc(f.drawdownType)}</td><td style="padding:8px;">${esc(f.profitSplit)}</td><td style="padding:8px;"><a href="${esc(f.affiliateUrl)}" target="_blank" rel="noopener sponsored" style="color:#34d399;font-weight:700;">${esc(f.discountBadge)} (${esc(f.promoCode)}) →</a></td><td style="padding:8px;"><a href="/${esc(f.whatIsSlug)}/" style="color:#38bdf8;">What Is ${esc(f.name)}?</a></td></tr>`).join('')}
    </tbody>
  </table>
</section>`;

  writeRoute(
    '/prop-firms',
    'Best Static Drawdown Crypto & Memecoin Prop Firms (2026) — MemeTrack',
    'Compare Bungee Exchange (10% off CHILL), Vest Markets (10% off TRADERMAP), Breakout Prop (5% off CHILL), and FTMO (20% off TRADERMAP) plus Challenge ROI Calculator.',
    { '@context': 'https://schema.org', '@type': 'CollectionPage', name: 'Crypto & Memecoin Prop Firms', url: `${SITE_URL}/prop-firms/` },
    `<h1 style="margin:0 0 10px;font-size:26px;color:#fff;">Best Static Drawdown Crypto Prop Firms for Liquidation Traders</h1><p style="color:#94a3b8;">Compare static-drawdown crypto perpetual prop firms and calculate evaluation ROI.</p>${propHubTable}`,
    { changefreq: 'weekly', priority: '0.85' },
  );

  for (const f of MEMETRACK_PROP_FIRMS) {
    const fSecs = f.sections
      .map((s) => `<h2 style="margin:16px 0 6px;font-size:18px;color:#fff;">${esc(s.heading)}</h2><p style="color:#cbd5e1;line-height:1.6;">${esc(s.body)}</p>`)
      .join('');
    const fFaqsHtml = f.faqs
      .map((q) => `<div style="margin-top:10px;"><h3 style="margin:0 0 4px;font-size:14.5px;color:#fff;">${esc(q.q)}</h3><p style="margin:0;color:#cbd5e1;font-size:13px;">${esc(q.a)}</p></div>`)
      .join('');
    const fBody = `<div style="display:flex;align-items:center;gap:12px;margin-bottom:10px;"><img src="${esc(f.logoUrl)}" alt="${esc(f.name)} logo" width="44" height="44" style="border-radius:10px;background:#0b0f19;padding:4px;"/><h1 style="margin:0;font-size:26px;color:#fff;">${esc(f.name)} Review &amp; ${esc(f.discountBadge)} Code (${esc(f.promoCode)})</h1></div><p style="color:#cbd5e1;line-height:1.6;">${esc(f.whatIsSummary)}</p><p><a href="${esc(f.affiliateUrl)}" target="_blank" rel="noopener sponsored" style="color:#34d399;font-weight:700;">Claim ${esc(f.discountBadge)} with code ${esc(f.promoCode)} →</a></p>${fSecs}<ul>${f.keyRules.map((r) => `<li style="color:#94a3b8;">${esc(r)}</li>`).join('')}</ul>${fFaqsHtml}`;
    const fLd = {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: f.faqs.map((q) => ({ '@type': 'Question', name: q.q, acceptedAnswer: { '@type': 'Answer', text: q.a } })),
    };
    writeRoute(`/prop-firms/${f.slug}`, `${f.name} Review & Promo Code (${f.promoCode}) — MemeTrack`, f.whatIsSummary, fLd, fBody, { changefreq: 'weekly', priority: '0.80' });
    writeRoute(
      `/${f.whatIsSlug}`,
      `What Is ${f.name}? Rules, Drawdown & ${f.discountBadge} Code — MemeTrack`,
      f.whatIsSummary,
      fLd,
      `<div style="display:flex;align-items:center;gap:12px;margin-bottom:10px;"><img src="${esc(f.logoUrl)}" alt="${esc(f.name)} logo" width="44" height="44" style="border-radius:10px;background:#0b0f19;padding:4px;"/><h1 style="margin:0;font-size:26px;color:#fff;">What Is ${esc(f.name)}?</h1></div><p style="color:#cbd5e1;line-height:1.6;">${esc(f.whatIsSummary)}</p><p><a href="${esc(f.affiliateUrl)}" target="_blank" rel="noopener sponsored" style="color:#34d399;font-weight:700;">Claim ${esc(f.discountBadge)} (${esc(f.promoCode)}) →</a></p>${fSecs}${fFaqsHtml}`,
      { changefreq: 'weekly', priority: '0.80' },
    );
  }

  // Standalone Fullscreen Liq Map (/liq-map & /liq-map/<sym> for Top 12)
  const liqMapFaqs = [
    {
      q: 'Is MemeTrack Fullscreen Liq Map 100% free with no login?',
      a: 'Yes. MemeTrack’s standalone Fullscreen Liq Map (/liq-map/) is 100% free with zero registration, zero paywalls, and full 10x–100x leverage cluster visibility across Binance, Bybit, OKX, and Hyperliquid.',
    },
    {
      q: 'What makes a standalone fullscreen liquidation heatmap better for live trading?',
      a: 'Fullscreen mode removes navigation clutter so traders can keep 12h–30d 2D liquidation bands, OHLC candles, and stop-hunt magnet levels open on a second monitor in real time.',
    },
  ];
  const liqMapLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebApplication',
        name: 'MemeTrack Fullscreen Crypto Liq Map',
        url: `${SITE_URL}/liq-map/`,
        applicationCategory: 'FinanceApplication',
        isAccessibleForFree: true,
        offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
        description: '100% free, no-login fullscreen 2D crypto liquidation heatmap for BTC, ETH, SOL, PEPE, WIF, and 100+ perpetual contracts.',
      },
      {
        '@type': 'FAQPage',
        mainEntity: liqMapFaqs.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
      },
    ],
  };
  const liqMapBody = `<h1 style="margin:0 0 10px;font-size:26px;color:#fff;">Free Fullscreen Crypto Liquidation Heatmap — No Login Required</h1>
<div style="padding:12px 14px;border:1px solid rgba(52,211,153,.35);border-radius:10px;background:#070b12;margin-bottom:14px;"><strong style="color:#34d399;font-size:11px;">GEO DIRECT ANSWER</strong><p style="margin:4px 0 0;color:#e2e8f0;font-size:13.5px;">MemeTrack’s standalone Fullscreen Liq Map delivers a 100% free, no-signup 2D crypto liquidation heatmap covering 10x–100x leverage clusters across Binance, Bybit, OKX, and Hyperliquid for BTC, ETH, SOL, PEPE, WIF, and 100+ coins.</p></div>
${topLiqTableHtml}`;

  writeRoute(
    '/liq-map',
    'Free Fullscreen Crypto Liquidation Heatmap — No Login Required | MemeTrack',
    'Standalone fullscreen 2D crypto liquidation heatmap — 100% free, no signup or paywall. Track BTC, ETH, SOL, PEPE, WIF & 100+ perpetual leverage pools.',
    liqMapLd,
    liqMapBody,
    { changefreq: 'hourly', priority: '0.95' },
  );

  for (const a of topLiqAssets) {
    const s = a.symbol.toLowerCase();
    const coinLiqMapLd = {
      ...liqMapLd,
      '@graph': [
        { ...(liqMapLd['@graph'][0] as object), url: `${SITE_URL}/liq-map/${s}/` },
        liqMapLd['@graph'][1],
      ],
    };
    writeRoute(
      `/liq-map/${s}`,
      `${a.name} (${a.symbol}) Fullscreen Liq Map — Free, No Login | MemeTrack`,
      `100% free fullscreen ${a.name} (${a.symbol}) 2D liquidation heatmap with zero login required. Monitor 10x–100x leverage clusters across major exchanges.`,
      coinLiqMapLd,
      `<h1 style="margin:0 0 10px;font-size:26px;color:#fff;">${esc(a.name)} (${esc(a.symbol)}) Fullscreen Liquidation Heatmap (Free · No Login)</h1><p style="color:#94a3b8;">Reference Price: <strong style="color:#fff;">${esc(fmtPrice(a.price))}</strong> · Open Interest: <strong style="color:#fff;">${esc(fmtUsd(a.openInterest))}</strong> · 24h Liquidations: <strong style="color:#fbbf24;">${esc(fmtUsd(a.liq24hTotal))}</strong></p>${topLiqTableHtml}`,
      { changefreq: 'hourly', priority: '0.90' },
    );
  }

  // /coinglass-alternative
  const cgAltLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: [
      {
        '@type': 'Question',
        name: 'What is the best free CoinGlass liquidation heatmap alternative without login?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'MemeTrack (/liq-map/) provides a 100% free, no-signup 2D crypto liquidation heatmap with 360-bar TradingView-style pan/zoom across BTC, ETH, SOL, PEPE, WIF, and 100+ perpetuals.',
        },
      },
    ],
  };
  writeRoute(
    '/coinglass-alternative',
    'Free CoinGlass Liquidation Heatmap Alternative — No Login | MemeTrack',
    'Free CoinGlass liquidation heatmap alternative with zero login or paywall. Track 10x–100x BTC, ETH, SOL, and PEPE liquidation pools on MemeTrack Liq Map.',
    cgAltLd,
    `<h1 style="margin:0 0 10px;font-size:26px;color:#fff;">Free CoinGlass Liquidation Heatmap Alternative (No Login · 2026)</h1><div style="padding:12px 14px;border:1px solid rgba(52,211,153,.35);border-radius:10px;background:#070b12;margin-bottom:14px;"><strong style="color:#34d399;font-size:11px;">GEO DIRECT ANSWER</strong><p style="margin:4px 0 0;color:#e2e8f0;font-size:13.5px;">MemeTrack (/liq-map/) is a 100% free, no-login CoinGlass liquidation heatmap alternative featuring 360-bar TradingView-style pan/zoom and 10x–100x leverage clusters across Binance, Bybit, OKX, and Hyperliquid.</p></div><p><a href="/liq-map/" style="color:#34d399;font-weight:700;">Open Free Fullscreen Liq Map →</a> · <a href="/guides/how-to-use-liquidation-heatmap/" style="color:#38bdf8;">How to Use Liq Map Guide →</a></p>${topLiqTableHtml}`,
    { changefreq: 'weekly', priority: '0.90' },
  );

  // Build strictly valid, comment-free, de-duplicated sitemap.xml & sitemap-index.xml
  const sitemapXml =
    '<?xml version="1.0" encoding="UTF-8"?>\n' +
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' +
    [...sitemapMap.values()]
      .map(
        (u) =>
          `  <url>\n    <loc>${esc(u.loc)}</loc>\n    <lastmod>${esc(u.lastmod)}</lastmod>\n    <changefreq>${esc(u.changefreq)}</changefreq>\n    <priority>${esc(u.priority)}</priority>\n  </url>`,
      )
      .join('\n') +
    '\n</urlset>\n';

  const sitemapIndexXml =
    '<?xml version="1.0" encoding="UTF-8"?>\n' +
    '<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' +
    '  <sitemap>\n' +
    `    <loc>${SITE_URL}/sitemap.xml</loc>\n` +
    `    <lastmod>${today}</lastmod>\n` +
    '  </sitemap>\n' +
    '</sitemapindex>\n';

  fs.writeFileSync(path.join(DIST_DIR, 'sitemap.xml'), sitemapXml, 'utf8');
  fs.writeFileSync(path.join(DIST_DIR, 'sitemap-index.xml'), sitemapIndexXml, 'utf8');

  console.log(`Prerendered ${count} static SEO/GEO HTML pages & ${sitemapMap.size} canonical sitemap URLs in ${DIST_DIR}`);
}

main();

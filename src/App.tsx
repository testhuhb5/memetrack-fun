import React, { useEffect, useState } from 'react';
import { Footer } from './components/Footer';
import { HeaderPartnerBar } from './components/HeaderPartnerBar';
import { LiveMarketTape } from './components/LiveMarketTape';
import { SidebarNav } from './components/SidebarNav';
import { TopNav } from './components/TopNav';
import { buildLocalizedTokenFaqs } from './data/coinAbout';
import { GUIDES_CATALOG, TOOLS_CATALOG } from './data/contentHub';
import { SEED_MARKET_ASSETS } from './data/seedMarket';
import { getLiqHeatmapFaqs, getLocalizedGuide, getLocalizedTool } from './i18n/catalogI18n';
import { getT } from './i18n/translations';
import { AcademyPage } from './pages/AcademyPage';
import { DerivativesPage } from './pages/DerivativesPage';
import { FullscreenLiqMapPage } from './pages/FullscreenLiqMapPage';
import { HeatmapPage } from './pages/HeatmapPage';
import { HomePage } from './pages/HomePage';
import { PropFirmsPage } from './pages/PropFirmsPage';
import { ScreenerPage } from './pages/ScreenerPage';
import { MEMETRACK_PROP_FIRMS } from './data/propFirms';
import { TokenDetailPage } from './pages/TokenDetailPage';
import { ToolDetailPage } from './pages/ToolDetailPage';
import { ToolsHubPage } from './pages/ToolsHubPage';
import { fetchFearAndGreed, fetchLiveMarketAssets } from './services/marketApi';
import { FearGreedData, Language, MarketAsset } from './types/market';
import { formatCompactUsd, formatPrice } from './utils/format';
import { applySeo } from './utils/seo';

const WATCHLIST_KEY = 'memetrack_watchlist_v1';
const THEME_KEY = 'memetrack_theme_v1';
const LANG_KEY = 'memetrack_lang_v1';
const VALID_LANGS: Language[] = ['en', 'es', 'de', 'zh', 'ja'];

export default function App() {
  const [fullPath, setFullPath] = useState<string>(() => window.location.pathname + window.location.search);
  const [assets, setAssets] = useState<MarketAsset[]>(SEED_MARKET_ASSETS);
  const [isLive, setIsLive] = useState(false);
  const [refreshing, setRefreshing] = useState(false);
  const [fearGreed, setFearGreed] = useState<FearGreedData>({
    value: 0,
    classification: 'Neutral',
    updatedAt: '—',
  });

  const [watchlist, setWatchlist] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem(WATCHLIST_KEY);
      return saved ? JSON.parse(saved) : ['BTC', 'SOL', 'PEPE', 'WIF'];
    } catch {
      return ['BTC', 'SOL', 'PEPE', 'WIF'];
    }
  });

  const [theme, setTheme] = useState<'dark' | 'light'>(() => {
    try {
      const saved = localStorage.getItem(THEME_KEY);
      return saved === 'light' ? 'light' : 'dark';
    } catch {
      return 'dark';
    }
  });

  const [lang, setLang] = useState<Language>(() => {
    try {
      const saved = localStorage.getItem(LANG_KEY) as Language | null;
      return saved && VALID_LANGS.includes(saved) ? saved : 'en';
    } catch {
      return 'en';
    }
  });

  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);

  const rawPathname = fullPath.split('?')[0] || '/';
  const pathname = rawPathname.length > 1 ? rawPathname.replace(/\/+$/, '') || '/' : '/';
  const searchParams = new URLSearchParams(fullPath.includes('?') ? fullPath.split('?')[1] : '');

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    try {
      localStorage.setItem(THEME_KEY, theme);
    } catch {
      // ignore
    }
  }, [theme]);

  useEffect(() => {
    document.documentElement.lang = lang;
    try {
      localStorage.setItem(LANG_KEY, lang);
    } catch {
      // ignore
    }
  }, [lang]);

  const loadData = async (force = false) => {
    setRefreshing(true);
    const [mkt, fng] = await Promise.all([
      fetchLiveMarketAssets(force),
      fetchFearAndGreed(),
    ]);
    setAssets(mkt.assets);
    setIsLive(mkt.isLive);
    setFearGreed(fng);
    setRefreshing(false);
  };

  useEffect(() => {
    loadData(false);
  }, []);

  useEffect(() => {
    const onPop = () => {
      setFullPath(window.location.pathname + window.location.search);
    };
    window.addEventListener('popstate', onPop);
    return () => window.removeEventListener('popstate', onPop);
  }, []);

  const navigate = (path: string) => {
    if (path === fullPath) return;
    window.history.pushState({}, '', path);
    setFullPath(path);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const toggleWatchlist = (symbol: string) => {
    setWatchlist((prev) => {
      const next = prev.includes(symbol) ? prev.filter((s) => s !== symbol) : [...prev, symbol];
      try {
        localStorage.setItem(WATCHLIST_KEY, JSON.stringify(next));
      } catch {
        // ignore
      }
      return next;
    });
  };

  useEffect(() => {
    const t = getT(lang);

    if (pathname === '/') {
      applySeo({
        title: t.seo.homeTitle,
        description: t.seo.homeDesc,
        path: '/',
      });
    } else if (pathname === '/heatmap') {
      applySeo({
        title: t.seo.heatmapTitle,
        description: t.seo.heatmapDesc,
        path: '/heatmap',
      });
    } else if (
      pathname === '/liquidation-heatmap' ||
      pathname === '/liquidations' ||
      pathname.startsWith('/liquidation-heatmap/') ||
      pathname.startsWith('/liquidations/')
    ) {
      const seg = pathname.split('/')[2];
      const coinAsset = seg
        ? assets.find((a) => a.symbol.toLowerCase() === seg.toLowerCase())
        : undefined;

      if (coinAsset) {
        const symLower = coinAsset.symbol.toLowerCase();
        applySeo({
          title: t.seo.liqCoinTitle
            .replace('{name}', coinAsset.name)
            .replace('{sym}', coinAsset.symbol),
          description: t.seo.liqCoinDesc
            .replace('{name}', coinAsset.name)
            .replace('{sym}', coinAsset.symbol)
            .replace('{price}', formatPrice(coinAsset.price))
            .replace('{liq}', formatCompactUsd(coinAsset.liq24hTotal))
            .replace('{oi}', formatCompactUsd(coinAsset.openInterest)),
          path: `/liquidation-heatmap/${symLower}`,
          schemaType: 'Dataset',
          datasetName: `${coinAsset.name} (${coinAsset.symbol}) ${t.nav.liqHeatmap}`,
          faqs: buildLocalizedTokenFaqs(coinAsset, lang),
          breadcrumbs: [
            { name: t.nav.overview, path: '/' },
            { name: t.nav.liqHeatmap, path: '/liquidation-heatmap' },
            { name: `${coinAsset.symbol} ${t.nav.liqHeatmap}`, path: `/liquidation-heatmap/${symLower}` },
          ],
        });
      } else {
        applySeo({
          title: t.seo.liqGlobalTitle,
          description: t.seo.liqGlobalDesc,
          path: '/liquidation-heatmap',
          schemaType: 'Dataset',
          datasetName: `${t.nav.liqHeatmap} (Top 105)`,
          faqs: getLiqHeatmapFaqs(lang),
          breadcrumbs: [
            { name: t.nav.overview, path: '/' },
            { name: t.nav.liqHeatmap, path: '/liquidation-heatmap' },
          ],
        });
      }
    } else if (pathname === '/funding-rates') {
      applySeo({
        title: t.seo.fundingTitle,
        description: t.seo.fundingDesc,
        path: '/funding-rates',
        schemaType: 'Dataset',
        breadcrumbs: [
          { name: t.nav.overview, path: '/' },
          { name: t.nav.fundingMatrix, path: '/funding-rates' },
        ],
      });
    } else if (pathname === '/open-interest') {
      applySeo({
        title: t.seo.oiTitle,
        description: t.seo.oiDesc,
        path: '/open-interest',
        schemaType: 'Dataset',
        breadcrumbs: [
          { name: t.nav.overview, path: '/' },
          { name: t.nav.openInterest, path: '/open-interest' },
        ],
      });
    } else if (pathname === '/screener') {
      applySeo({
        title: t.seo.screenerTitle,
        description: t.seo.screenerDesc,
        path: '/screener',
      });
    } else if (pathname === '/tools') {
      applySeo({
        title: t.seo.toolsTitle,
        description: t.seo.toolsDesc,
        path: '/tools',
      });
    } else if (pathname.startsWith('/tools/')) {
      const slug = pathname.replace('/tools/', '');
      const tool = TOOLS_CATALOG.find((item) => item.slug === slug);
      const locTool = tool ? getLocalizedTool(tool, lang) : undefined;
      applySeo({
        title: locTool ? `${locTool.title} | MemeTrack` : t.seo.toolsTitle,
        description: locTool?.description || t.seo.toolsDesc,
        path: pathname,
        breadcrumbs: [
          { name: t.nav.overview, path: '/' },
          { name: t.nav.calculators, path: '/tools' },
          { name: locTool?.shortTitle || t.nav.calculators, path: pathname },
        ],
      });
    } else if (pathname.startsWith('/token/')) {
      const sym = pathname.replace('/token/', '').toUpperCase();
      const asset = assets.find((a) => a.symbol === sym);
      applySeo({
        title: asset
          ? t.seo.tokenTitle.replace('{name}', asset.name).replace('{sym}', asset.symbol)
          : `${sym} | MemeTrack`,
        description: asset
          ? t.seo.tokenDesc.replace('{name}', asset.name).replace('{sym}', asset.symbol)
          : t.seo.liqGlobalDesc,
        path: pathname,
        schemaType: 'Dataset',
        datasetName: asset ? `${asset.name} (${asset.symbol}) ${t.nav.liqHeatmap}` : sym,
        faqs: asset ? buildLocalizedTokenFaqs(asset, lang) : undefined,
        breadcrumbs: [
          { name: t.nav.overview, path: '/' },
          { name: t.nav.liqHeatmap, path: '/liquidation-heatmap' },
          { name: sym, path: pathname },
        ],
      });
    } else if (pathname === '/glossary') {
      applySeo({
        title: t.seo.glossaryTitle,
        description: t.seo.glossaryDesc,
        path: '/glossary',
      });
    } else if (pathname.startsWith('/guides/')) {
      const slug = pathname.replace('/guides/', '');
      const guide = GUIDES_CATALOG.find((g) => g.slug === slug);
      const locGuide = guide ? getLocalizedGuide(guide, lang) : undefined;
      applySeo({
        title: locGuide ? `${locGuide.title} | MemeTrack` : t.seo.academyTitle,
        description: locGuide?.summary || t.seo.academyDesc,
        path: pathname,
        schemaType: 'Article',
        faqs: locGuide?.faqs,
      });
    } else if (pathname === '/academy') {
      applySeo({
        title: t.seo.academyTitle,
        description: t.seo.academyDesc,
        path: '/academy',
      });
    } else if (pathname === '/liq-map' || pathname.startsWith('/liq-map/')) {
      const seg = pathname.split('/')[2]?.toUpperCase();
      const coinAsset = seg ? assets.find((a) => a.symbol.toUpperCase() === seg) : undefined;
      applySeo({
        title: coinAsset
          ? `${coinAsset.name} (${coinAsset.symbol}) Fullscreen Liq Map — Free, No Login | MemeTrack`
          : 'Free Fullscreen Crypto Liquidation Heatmap — No Login Required | MemeTrack',
        description: coinAsset
          ? `100% free fullscreen ${coinAsset.name} (${coinAsset.symbol}) 2D liquidation heatmap with no login or paywall. Track 10x–100x leverage pools across Binance, Bybit, OKX & Hyperliquid.`
          : 'Standalone fullscreen 2D crypto liquidation heatmap — 100% free, no signup or account required. Track BTC, ETH, SOL, PEPE, WIF & 100+ perpetual leverage clusters.',
        path: pathname,
      });
    } else if (pathname === '/coinglass-alternative') {
      applySeo({
        title: 'Free CoinGlass Liquidation Heatmap Alternative — No Login | MemeTrack',
        description: 'Looking for a free CoinGlass liquidation heatmap alternative with no login or paywall? Try MemeTrack’s fullscreen 2D Liq Map across 100+ crypto & memecoin perps.',
        path: '/coinglass-alternative',
      });
    } else if (pathname === '/prop-firms') {
      applySeo({
        title: 'Best Static Drawdown Crypto & Memecoin Prop Firms (2026) | MemeTrack',
        description: 'Compare Bungee Exchange (10% off CHILL), Vest Markets (10% off TRADERMAP), Breakout Prop (5% off CHILL), and FTMO (20% off) plus Challenge ROI Calculator.',
        path: '/prop-firms',
      });
    } else if (pathname.startsWith('/prop-firms/')) {
      const fSlug = pathname.replace('/prop-firms/', '');
      const firm = MEMETRACK_PROP_FIRMS.find((f) => f.slug === fSlug);
      applySeo({
        title: firm ? `${firm.name} Review & ${firm.discountBadge} Code (${firm.promoCode}) | MemeTrack` : 'Prop Firms | MemeTrack',
        description: firm?.whatIsSummary || 'Crypto prop firm rules and discount codes.',
        path: pathname,
        faqs: firm?.faqs,
      });
    } else if (pathname.startsWith('/what-is-')) {
      const wSlug = pathname.replace('/', '');
      const firm = MEMETRACK_PROP_FIRMS.find((f) => f.whatIsSlug === wSlug);
      if (firm) {
        applySeo({
          title: `What Is ${firm.name}? Rules, Drawdown & ${firm.discountBadge} Code | MemeTrack`,
          description: firm.whatIsSummary,
          path: pathname,
          schemaType: 'Article',
          faqs: firm.faqs,
        });
      }
    }
  }, [pathname, assets, lang]);

  // Live price in browser tab only (never in prerendered HTML or for search/AI crawlers)
  useEffect(() => {
    if (!isLive || typeof navigator === 'undefined') return;
    if (/bot|crawl|spider|slurp|bingpreview|googlebot|lighthouse|gptbot|claudebot|perplexity/i.test(navigator.userAgent)) {
      return;
    }

    let targetSym = 'BTC';
    if (pathname.startsWith('/token/') || pathname.startsWith('/liquidation-heatmap/') || pathname.startsWith('/liquidations/') || pathname.startsWith('/liq-map/')) {
      const seg = pathname.split('/')[2]?.toUpperCase();
      if (seg) targetSym = seg;
    } else if (
      pathname !== '/' &&
      pathname !== '/liquidation-heatmap' &&
      pathname !== '/liquidations' &&
      pathname !== '/liq-map' &&
      pathname !== '/heatmap' &&
      pathname !== '/funding-rates' &&
      pathname !== '/open-interest'
    ) {
      return;
    }

    const asset = assets.find((a) => a.symbol.toUpperCase() === targetSym) ?? assets.find((a) => a.symbol === 'BTC');
    if (!asset || asset.price <= 0) return;

    const priceStr = formatPrice(asset.price);
    const arrow = asset.change24h >= 0 ? '▲' : '▼';
    const pct = `${asset.change24h >= 0 ? '+' : ''}${asset.change24h.toFixed(2)}%`;

    if (targetSym !== 'BTC' || pathname.startsWith('/token/') || pathname.startsWith('/liquidation-heatmap/') || pathname.startsWith('/liquidations/') || pathname.startsWith('/liq-map/')) {
      document.title = `${asset.symbol} ${priceStr} ${arrow} ${pct} | ${asset.name} · MemeTrack`;
    } else {
      document.title = `BTC ${priceStr} ${arrow} ${pct} — Crypto Heatmaps & Derivatives | MemeTrack`;
    }
  }, [isLive, pathname, assets]);

  const renderPage = () => {
    if (pathname === '/') {
      return (
        <HomePage
          assets={assets}
          fearGreed={fearGreed}
          isLive={isLive}
          watchlist={watchlist}
          onToggleWatchlist={toggleWatchlist}
          onNavigate={navigate}
          lang={lang}
        />
      );
    }
    if (pathname === '/heatmap') {
      return <HeatmapPage assets={assets} onNavigate={navigate} lang={lang} />;
    }
    if (
      pathname === '/liquidation-heatmap' ||
      pathname === '/liquidations' ||
      pathname.startsWith('/liquidation-heatmap/') ||
      pathname.startsWith('/liquidations/')
    ) {
      const seg = pathname.split('/')[2];
      return (
        <DerivativesPage
          activeTab="liquidations"
          symbolParam={seg || undefined}
          assets={assets}
          onNavigate={navigate}
          lang={lang}
        />
      );
    }
    if (pathname === '/funding-rates') {
      return <DerivativesPage activeTab="funding" assets={assets} onNavigate={navigate} lang={lang} />;
    }
    if (pathname === '/open-interest') {
      return <DerivativesPage activeTab="open-interest" assets={assets} onNavigate={navigate} lang={lang} />;
    }
    if (pathname === '/screener') {
      return <ScreenerPage onNavigate={navigate} lang={lang} />;
    }
    if (pathname === '/tools') {
      return <ToolsHubPage onNavigate={navigate} lang={lang} />;
    }
    if (pathname.startsWith('/tools/')) {
      const slug = pathname.replace('/tools/', '');
      return (
        <ToolDetailPage
          slug={slug}
          assets={assets}
          onNavigate={navigate}
          lang={lang}
          initialQueryParam={searchParams.get('q') || undefined}
        />
      );
    }
    if (pathname.startsWith('/token/')) {
      const sym = pathname.replace('/token/', '');
      return (
        <TokenDetailPage
          symbolParam={sym}
          assets={assets}
          watchlist={watchlist}
          onToggleWatchlist={toggleWatchlist}
          onNavigate={navigate}
          lang={lang}
        />
      );
    }
    if (pathname === '/glossary') {
      return <AcademyPage mode="glossary" onNavigate={navigate} lang={lang} />;
    }
    if (pathname.startsWith('/guides/')) {
      const slug = pathname.replace('/guides/', '');
      return <AcademyPage mode="guide" guideSlug={slug} onNavigate={navigate} lang={lang} />;
    }
    if (pathname === '/academy') {
      return <AcademyPage mode="hub" onNavigate={navigate} lang={lang} />;
    }
    if (pathname === '/coinglass-alternative') {
      return (
        <div className="max-w-4xl mx-auto space-y-6">
          <section className="rounded-2xl border border-slate-200 dark:border-[#1B2436] bg-white dark:bg-[#0B0F19] p-6">
            <span className="inline-block px-2.5 py-0.5 rounded-full text-[11px] font-mono font-bold bg-emerald-500/15 text-emerald-400 border border-emerald-500/30 mb-2">
              100% FREE · NO LOGIN · 100+ COINS
            </span>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white">
              Free CoinGlass Liquidation Heatmap Alternative (2026)
            </h1>
            <p className="mt-2 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
              MemeTrack’s standalone Fullscreen Liq Map gives traders TradingView-style pan/zoom over 360 historical candles and 2D 10x–100x liquidation clusters across Binance, Bybit, OKX, and Hyperliquid—completely free with zero signup.
            </p>
            <div className="mt-4 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => navigate('/liq-map')}
                className="px-4 py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-sm cursor-pointer"
              >
                Open Fullscreen Liq Map →
              </button>
              <button
                type="button"
                onClick={() => navigate('/guides/how-to-use-liquidation-heatmap')}
                className="px-4 py-2.5 rounded-xl border border-slate-300 dark:border-[#1B2436] text-slate-700 dark:text-slate-200 font-semibold text-sm cursor-pointer"
              >
                How to Use Liq Map Guide
              </button>
            </div>
          </section>
        </div>
      );
    }
    if (pathname === '/prop-firms') {
      return <PropFirmsPage mode="hub" onNavigate={navigate} />;
    }
    if (pathname.startsWith('/prop-firms/')) {
      return <PropFirmsPage mode="firm" slug={pathname.replace('/prop-firms/', '')} onNavigate={navigate} />;
    }
    if (pathname.startsWith('/what-is-')) {
      const wSlug = pathname.replace('/', '');
      if (MEMETRACK_PROP_FIRMS.some((f) => f.whatIsSlug === wSlug)) {
        return <PropFirmsPage mode="what-is" slug={wSlug} onNavigate={navigate} />;
      }
    }
    if (pathname === '/' || pathname === '') {
      return (
        <HomePage
          assets={assets}
          fearGreed={fearGreed}
          isLive={isLive}
          watchlist={watchlist}
          onToggleWatchlist={toggleWatchlist}
          onNavigate={navigate}
          lang={lang}
        />
      );
    }
    return (
      <div className="max-w-xl mx-auto my-12 rounded-2xl border border-slate-200 dark:border-[#1B2436] bg-white dark:bg-[#0B0F19] p-8 text-center">
        <div className="text-xs font-mono uppercase tracking-widest text-rose-500 mb-2">404 · Not Found</div>
        <h1 className="text-2xl font-bold text-slate-900 dark:text-white mb-2">Page Not Found</h1>
        <p className="text-sm text-slate-600 dark:text-slate-400 mb-6">
          The requested terminal route does not exist on memetrack.fun.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-3">
          <button
            type="button"
            onClick={() => navigate('/')}
            className="px-4 py-2 rounded-lg bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-semibold text-sm cursor-pointer"
          >
            Market Overview
          </button>
          <button
            type="button"
            onClick={() => navigate('/liquidation-heatmap')}
            className="px-4 py-2 rounded-lg border border-slate-300 dark:border-[#1B2436] text-slate-700 dark:text-slate-200 font-semibold text-sm cursor-pointer"
          >
            Liquidation Heatmap
          </button>
        </div>
      </div>
    );
  };

  if (pathname === '/liq-map' || pathname.startsWith('/liq-map/')) {
    const seg = pathname.split('/')[2];
    return (
      <FullscreenLiqMapPage
        assets={assets}
        initialSymbol={seg || 'BTC'}
        lang={lang}
        onNavigate={navigate}
      />
    );
  }

  return (
    <div className="min-h-screen flex bg-[#F4F6F9] text-slate-900 dark:bg-[#05070D] dark:text-slate-100">
      <SidebarNav
        currentPath={pathname}
        onNavigate={navigate}
        assets={assets}
        watchlist={watchlist}
        lang={lang}
        setLang={setLang}
        theme={theme}
        setTheme={setTheme}
        refreshing={refreshing}
        onRefresh={() => loadData(true)}
        mobileOpen={mobileSidebarOpen}
        setMobileOpen={setMobileSidebarOpen}
      />

      <div className="flex-1 min-w-0 flex flex-col relative">
        {refreshing && (
          <div
            aria-hidden="true"
            className="fixed top-0 left-0 right-0 z-50 h-0.5 bg-gradient-to-r from-emerald-500 via-sky-400 to-emerald-500 animate-pulse pointer-events-none"
          />
        )}
        <TopNav
          currentPath={pathname}
          onNavigate={navigate}
          assets={assets}
          lang={lang}
          onOpenMobileSidebar={() => setMobileSidebarOpen(true)}
        />

        <HeaderPartnerBar />

        <LiveMarketTape assets={assets} onSelectToken={(sym) => navigate(`/token/${sym.toLowerCase()}`)} />

        <main key={pathname} className="flex-1 w-full px-4 sm:px-6 py-5 sm:py-6 animate-route-enter">
          {renderPage()}
        </main>

        <Footer onNavigate={navigate} lang={lang} />
      </div>
    </div>
  );
}

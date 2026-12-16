import React, { useMemo, useState } from 'react';
import { Activity, ArrowDown, ArrowUp, ArrowUpRight, Search, Star } from 'lucide-react';
import { CoinLogo } from '../components/CoinLogo';
import { LiquidationHeatmapCanvas } from '../components/LiquidationHeatmapCanvas';
import { LiveOrderflowLadder } from '../components/LiveOrderflowLadder';
import { PartnerPerksStrip } from '../components/PartnerPerksStrip';
import { SparklineSvg } from '../components/SparklineSvg';
import { HeatmapColorMetric, HeatmapSizeMetric, TreemapHeatmap } from '../components/TreemapHeatmap';
import { GUIDES_CATALOG, TOOLS_CATALOG } from '../data/contentHub';
import { getLocalizedGuide, getLocalizedTool } from '../i18n/catalogI18n';
import { getT } from '../i18n/translations';
import { AssetCategory, FearGreedData, Language, MarketAsset } from '../types/market';
import { annualizeFunding, formatCompactUsd, formatFunding, formatPct, formatPrice } from '../utils/format';

interface HomePageProps {
  assets: MarketAsset[];
  fearGreed: FearGreedData;
  isLive: boolean;
  watchlist: string[];
  onToggleWatchlist: (symbol: string) => void;
  onNavigate: (path: string) => void;
  lang: Language;
}

type SortKey =
  | 'marketCap'
  | 'price'
  | 'change24h'
  | 'volume24h'
  | 'openInterest'
  | 'fundingRate8h'
  | 'longShortRatio'
  | 'liq24hTotal';

type CategoryTab = 'All' | 'Memecoins' | 'Majors' | 'Alt L1' | 'DeFi & AI' | 'Layer 2' | 'Watchlist';
type BentoMode = 'treemap' | 'exchanges' | 'liquidations';

const HERO_IMG = '/src/assets/images/hero_liquidity_sphere_1797421708307.jpg';
const HEATMAP_IMG = '/src/assets/images/heatmap_engine_visual_1797421704444.jpg';
const ARBITRAGE_IMG = '/src/assets/images/arbitrage_network_visual_1797421705430.jpg';
const AUDITOR_IMG = '/src/assets/images/dex_auditor_visual_1797421707214.jpg';

export const HomePage: React.FC<HomePageProps> = ({
  assets,
  fearGreed,
  watchlist,
  onToggleWatchlist,
  onNavigate,
  lang,
}) => {
  const [heroSymbol, setHeroSymbol] = useState('BTC');
  const [bentoMode, setBentoMode] = useState<BentoMode>('treemap');
  const [sizeBy, setSizeBy] = useState<HeatmapSizeMetric>('volume24h');
  const [colorBy, setColorBy] = useState<HeatmapColorMetric>('change24h');
  const [categoryFilter, setCategoryFilter] = useState<CategoryTab>('All');
  const [tableQuery, setTableQuery] = useState('');
  const [rowLimit, setRowLimit] = useState<25 | 50 | 150>(25);
  const [sortKey, setSortKey] = useState<SortKey>('marketCap');
  const [sortAsc, setSortAsc] = useState(false);
  const [brokenImgs, setBrokenImgs] = useState<Record<string, boolean>>({});

  const t = getT(lang);

  const markImgBroken = (src: string) =>
    setBrokenImgs((prev) => (prev[src] ? prev : { ...prev, [src]: true }));

  const heroAsset = useMemo(
    () => assets.find((a) => a.symbol === heroSymbol) ?? assets[0],
    [assets, heroSymbol]
  );

  const totals = useMemo(() => {
    const mcap = assets.reduce((s, a) => s + a.marketCap, 0);
    const vol = assets.reduce((s, a) => s + a.volume24h, 0);
    const oi = assets.reduce((s, a) => s + a.openInterest, 0);
    const liq = assets.reduce((s, a) => s + a.liq24hTotal, 0);
    const liqLong = assets.reduce((s, a) => s + a.liq24hLong, 0);
    const avgFunding =
      assets.reduce((s, a) => s + a.fundingRate8h * a.openInterest, 0) / Math.max(1, oi);
    return { mcap, vol, oi, liq, liqLong, avgFunding };
  }, [assets]);

  const exchangeSummary = useMemo(() => {
    const names = ['Binance', 'Bybit', 'OKX', 'Bitget', 'Hyperliquid'] as const;
    return names.map((name) => {
      let oi = 0;
      let weightedLong = 0;
      let weightedFunding = 0;
      for (const a of assets) {
        const found = a.exchanges.find((e) => e.exchange === name);
        if (found) {
          oi += found.openInterestUsd;
          weightedLong += found.longRatio * found.openInterestUsd;
          weightedFunding += found.rate8h * found.openInterestUsd;
        }
      }
      return {
        exchange: name,
        openInterest: oi,
        longPct: oi > 0 ? weightedLong / oi : 50,
        avgFunding: oi > 0 ? weightedFunding / oi : 0.01,
      };
    });
  }, [assets]);

  const topLiqMovers = useMemo(
    () => [...assets].sort((a, b) => b.liq24hTotal - a.liq24hTotal).slice(0, 7),
    [assets]
  );

  const filteredAssets = useMemo(() => {
    let list = assets;
    if (categoryFilter === 'Watchlist') {
      list = assets.filter((a) => watchlist.includes(a.symbol));
    } else if (categoryFilter === 'Memecoins') {
      const memeCats: AssetCategory[] = ['Solana Memes', 'ETH Memes', 'Base & Multi'];
      list = assets.filter((a) => memeCats.includes(a.category) || a.symbol === 'DOGE');
    } else if (categoryFilter !== 'All') {
      list = assets.filter((a) => a.category === categoryFilter);
    }

    const q = tableQuery.trim().toLowerCase();
    if (q) {
      list = list.filter(
        (a) => a.symbol.toLowerCase().includes(q) || a.name.toLowerCase().includes(q)
      );
    }

    return [...list].sort((a, b) => {
      const diff = a[sortKey] - b[sortKey];
      return sortAsc ? diff : -diff;
    });
  }, [assets, categoryFilter, tableQuery, watchlist, sortKey, sortAsc]);

  const visibleAssets = filteredAssets.slice(0, rowLimit);

  const handleSort = (key: SortKey) => {
    if (sortKey === key) setSortAsc(!sortAsc);
    else {
      setSortKey(key);
      setSortAsc(false);
    }
  };

  const longLiqPct = (totals.liqLong / Math.max(1, totals.liq)) * 100;
  const fngNorm = Math.max(0, Math.min(100, fearGreed.value));
  const fngStrokeColor = fngNorm >= 55 ? '#10B981' : fngNorm <= 40 ? '#F43F5E' : '#F59E0B';
  const fngRadius = 15;
  const fngCircumference = 2 * Math.PI * fngRadius;
  const fngDashOffset = fngCircumference * (1 - fngNorm / 100);

  const catLabel = (cat: CategoryTab): string => {
    if (cat === 'All') return t.home.allLabel;
    if (cat === 'Memecoins') return t.home.memecoinsLabel;
    if (cat === 'Watchlist') return `${t.home.watchlistLabel} (${watchlist.length})`;
    return t.categories[cat];
  };

  return (
    <div className="space-y-6">
      {/* PANORAMIC OBSIDIAN HERO CANVAS WITH EMBEDDED TELEMETRY BAR */}
      <section className="relative rounded-xl border border-slate-200 dark:border-[#1B2436] bg-[#070A12] text-white overflow-hidden">
        {/* Background Atmospheric Orbital Glow + 3D Sphere Layer */}
        <div className="absolute -top-24 right-12 w-72 h-72 rounded-full bg-emerald-500/20 blur-3xl pointer-events-none animate-orb-glow" />
        <div className="absolute inset-y-0 right-0 w-full lg:w-[58%] pointer-events-none">
          {brokenImgs[HERO_IMG] ? (
            <div className="w-full h-full bg-gradient-to-br from-emerald-950/60 via-[#080C16] to-amber-950/30" />
          ) : (
            <img
              src={HERO_IMG}
              alt="3D architectural financial liquidity depth layers"
              referrerPolicy="no-referrer"
              onError={() => markImgBroken(HERO_IMG)}
              className="w-full h-full object-cover opacity-75 animate-ambient-float"
            />
          )}
          <div className="absolute inset-0 bg-gradient-to-r from-[#070A12] via-[#070A12]/80 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#070A12] via-transparent to-[#070A12]/40" />
        </div>

        {/* Hero Copy + Active Contract Selector */}
        <div className="relative z-10 p-6 sm:p-8 lg:p-9 flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="space-y-4 max-w-2xl animate-card-rise">
            <div className="text-xs font-mono text-emerald-400">
              {t.home.topPrefix} {assets.length} · {t.hero.kickerSuffix}
            </div>
            <h1 className="font-display text-2xl sm:text-4xl font-bold tracking-tight text-white leading-[1.12]">
              {t.hero.title}
            </h1>
            <p className="text-sm leading-relaxed text-slate-300 max-w-xl">
              {t.hero.subtitle}
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <button
                type="button"
                onClick={() => onNavigate('/liquidation-heatmap')}
                className="px-5 py-2.5 text-xs font-semibold rounded-md bg-emerald-600 hover:bg-emerald-500 text-white transition-transform duration-150 hover:-translate-y-0.5 cursor-pointer shadow-lg shadow-emerald-950/50"
              >
                {t.hero.ctaPrimary}
              </button>
              <button
                type="button"
                onClick={() => onNavigate('/tools')}
                className="px-4 py-2.5 text-xs font-semibold rounded-md border border-white/15 bg-white/5 hover:bg-white/10 text-slate-100 transition-colors cursor-pointer"
              >
                {t.hero.ctaSecondary}
              </button>
            </div>
          </div>

          {/* Interactive Contract Quick-Switch Dock */}
          <div className="shrink-0 bg-[#0B101D]/85 backdrop-blur-md border border-white/10 rounded-lg p-4 w-full lg:w-84 space-y-3 animate-card-rise">
            <div className="flex items-center justify-between text-xs">
              <span className="text-slate-400">{t.hero.activeFocus}</span>
              <button
                type="button"
                onClick={() => onNavigate(`/token/${heroAsset.symbol.toLowerCase()}`)}
                className="font-mono text-emerald-400 hover:underline cursor-pointer"
              >
                {t.hero.inspectPrefix} {heroAsset.symbol} →
              </button>
            </div>
            <div className="flex items-center justify-between gap-3 font-mono tabular-nums">
              <div className="flex items-center gap-2.5 min-w-0">
                <CoinLogo
                  symbol={heroAsset.symbol}
                  name={heroAsset.name}
                  imageUrl={heroAsset.imageUrl}
                  category={heroAsset.category}
                  size="md"
                />
                <span className="font-display text-lg font-bold text-white truncate">
                  {heroAsset.symbol}/USDT
                </span>
              </div>
              <span className="text-lg font-bold text-white shrink-0">{formatPrice(heroAsset.price)}</span>
            </div>
            <div className="flex flex-wrap gap-1.5">
              {['BTC', 'ETH', 'SOL', 'DOGE', 'PEPE', 'WIF'].map((sym) => {
                const coin = assets.find((a) => a.symbol === sym);
                return (
                  <button
                    key={sym}
                    type="button"
                    onClick={() => setHeroSymbol(sym)}
                    className={`group inline-flex items-center gap-1.5 px-2.5 py-1 text-[11px] font-mono font-semibold rounded transition-colors cursor-pointer ${
                      heroSymbol === sym
                        ? 'bg-emerald-600 text-white'
                        : 'bg-white/5 text-slate-300 hover:bg-white/10'
                    }`}
                  >
                    <CoinLogo
                      symbol={sym}
                      name={coin?.name}
                      imageUrl={coin?.imageUrl}
                      category={coin?.category}
                      size="xs"
                    />
                    {sym}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Embedded Unified 4-Column Telemetry Strip */}
        <div className="relative z-10 border-t border-white/10 bg-[#050810]/80 backdrop-blur-sm grid grid-cols-2 lg:grid-cols-4 divide-y lg:divide-y-0 sm:divide-x divide-white/10">
          <div className="px-6 py-3.5">
            <div className="text-[11px] text-slate-400">{t.hero.kpiLiq24h}</div>
            <div className="mt-0.5 flex items-baseline gap-2 font-mono tabular-nums">
              <span className="text-base font-bold text-white">{formatCompactUsd(totals.liq)}</span>
              <span className="text-[11px] text-rose-400">
                {longLiqPct.toFixed(0)}% {t.hero.kpiLongPct}
              </span>
            </div>
          </div>

          <div className="px-6 py-3.5">
            <div className="text-[11px] text-slate-400">{t.hero.kpiOi}</div>
            <div className="mt-0.5 flex items-baseline gap-2 font-mono tabular-nums">
              <span className="text-base font-bold text-white">{formatCompactUsd(totals.oi)}</span>
              <span className="text-[11px] text-emerald-400">
                {((totals.oi / totals.mcap) * 100).toFixed(2)}% {t.hero.kpiMcapPct}
              </span>
            </div>
          </div>

          <div className="px-6 py-3.5">
            <div className="text-[11px] text-slate-400">{t.hero.kpiFunding}</div>
            <div className="mt-0.5 flex items-baseline gap-2 font-mono tabular-nums">
              <span className="text-base font-bold text-emerald-400">{formatFunding(totals.avgFunding)}</span>
              <span className="text-[11px] text-amber-400">
                {annualizeFunding(totals.avgFunding).toFixed(1)}% {t.hero.kpiApr}
              </span>
            </div>
          </div>

          <div className="px-6 py-3.5 flex items-center justify-between gap-3">
            <div>
              <div className="text-[11px] text-slate-400">{t.hero.kpiSentiment}</div>
              <div className="mt-0.5 flex items-baseline gap-2 font-mono tabular-nums">
                <span className="text-base font-bold text-white">{fearGreed.value}/100</span>
                <span
                  className={`text-[11px] font-semibold ${
                    fearGreed.value >= 55 ? 'text-emerald-400' : fearGreed.value <= 40 ? 'text-rose-400' : 'text-amber-400'
                  }`}
                >
                  {(() => {
                    const labels: Record<string, Record<Language, string>> = {
                      'Extreme Fear': {
                        en: 'Extreme Fear',
                        es: 'Miedo Extremo',
                        de: 'Extreme Angst',
                        zh: '极度恐惧',
                        ja: '極度の恐怖',
                      },
                      Fear: {
                        en: 'Fear',
                        es: 'Miedo',
                        de: 'Angst',
                        zh: '恐惧',
                        ja: '恐怖',
                      },
                      Neutral: {
                        en: 'Neutral',
                        es: 'Neutral',
                        de: 'Neutral',
                        zh: '中性',
                        ja: '中立',
                      },
                      Greed: {
                        en: 'Greed',
                        es: 'Codicia',
                        de: 'Gier',
                        zh: '贪婪',
                        ja: '強欲',
                      },
                      'Extreme Greed': {
                        en: 'Extreme Greed',
                        es: 'Codicia Extrema',
                        de: 'Extreme Gier',
                        zh: '极度贪婪',
                        ja: '極度の強欲',
                      },
                    };
                    return labels[fearGreed.classification]?.[lang] || fearGreed.classification;
                  })()}
                </span>
              </div>
            </div>
            <svg className="w-10 h-10 -rotate-90 shrink-0" viewBox="0 0 38 38" aria-hidden="true">
              <circle cx="19" cy="19" r={fngRadius} fill="none" stroke="rgba(255,255,255,0.1)" strokeWidth="3.2" />
              <circle
                cx="19"
                cy="19"
                r={fngRadius}
                fill="none"
                stroke={fngStrokeColor}
                strokeWidth="3.2"
                strokeLinecap="round"
                strokeDasharray={fngCircumference}
                strokeDashoffset={fngDashOffset}
                className="transition-[stroke-dashoffset] duration-700"
              />
            </svg>
          </div>
        </div>
      </section>

      {/* CORE TERMINAL WORKSPACE: 2D Liquidation Heatmap (9) + Animated Orderbook Ladder (3) */}
      <section className="grid grid-cols-1 xl:grid-cols-12 gap-4 items-stretch">
        <div className="xl:col-span-9">
          <LiquidationHeatmapCanvas
            assets={assets}
            selectedSymbol={heroSymbol}
            onSelectSymbol={setHeroSymbol}
            lang={lang}
            height={470}
          />
        </div>

        <div className="xl:col-span-3 flex flex-col justify-between gap-3">
          <LiveOrderflowLadder asset={heroAsset} lang={lang} />
          <div className="p-4 rounded-lg border border-slate-200 dark:border-[#1B2436] bg-white dark:bg-[#0B0F19] space-y-2.5 text-xs font-mono tabular-nums">
            <div className="flex justify-between">
              <span className="text-slate-500 font-sans">{t.home.openInterestLabel}</span>
              <span className="font-semibold text-slate-900 dark:text-white">{formatCompactUsd(heroAsset.openInterest)}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-500 font-sans">{t.home.funding8hLabel}</span>
              <span className={heroAsset.fundingRate8h >= 0 ? 'text-emerald-500 font-semibold' : 'text-rose-500 font-semibold'}>
                {formatFunding(heroAsset.fundingRate8h)}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-500 font-sans">{t.home.lsRatioLabel}</span>
              <span className="text-slate-900 dark:text-white font-semibold">{heroAsset.longShortRatio.toFixed(2)}</span>
            </div>
            <div className="flex flex-col gap-1.5">
              <button
                type="button"
                onClick={() => onNavigate(`/liquidation-heatmap/${heroAsset.symbol.toLowerCase()}`)}
                className="w-full py-2 text-center font-sans text-xs font-semibold rounded bg-emerald-600 hover:bg-emerald-500 text-white transition-colors cursor-pointer"
              >
                {heroAsset.symbol} {t.home.openCoinLiqHeatmap}
              </button>
              <button
                type="button"
                onClick={() => onNavigate(`/token/${heroAsset.symbol.toLowerCase()}`)}
                className="w-full py-1.5 text-center font-sans text-xs font-medium rounded border border-slate-200 dark:border-[#1B2436] hover:border-emerald-500 text-slate-700 dark:text-slate-300 transition-colors cursor-pointer"
              >
                {t.home.fullTokenMetrics} ({heroAsset.symbol})
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* ASYMMETRIC BENTO INTELLIGENCE LAYER: Interactive Treemap/Exchanges (7) + 3 Visual Engine Hubs (5) */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-stretch">
        {/* Left 7 Cols: Tabbed Market Structure Module */}
        <div className="lg:col-span-7 p-4 rounded-lg border border-slate-200 dark:border-[#1B2436] bg-white dark:bg-[#0B0F19] flex flex-col justify-between space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-1 p-0.5 rounded bg-slate-100 dark:bg-[#060810] border border-slate-200 dark:border-[#1B2436]">
              {(
                [
                  { id: 'treemap', label: t.home.bentoTreemap },
                  { id: 'exchanges', label: t.home.bentoExchanges },
                  { id: 'liquidations', label: t.home.bentoLiquidations },
                ] as const
              ).map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setBentoMode(tab.id)}
                  className={`px-3 py-1 text-xs font-semibold rounded transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    bentoMode === tab.id
                      ? 'bg-white dark:bg-slate-800 text-slate-900 dark:text-white'
                      : 'text-slate-500 hover:text-slate-900 dark:hover:text-white'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            {bentoMode === 'treemap' && (
              <div className="flex items-center gap-1.5">
                <div className="flex items-center gap-0.5 p-0.5 rounded bg-slate-100 dark:bg-[#060810] border border-slate-200 dark:border-[#1B2436]">
                  {(['volume24h', 'marketCap', 'openInterest'] as const).map((m) => (
                    <button
                      key={m}
                      type="button"
                      onClick={() => setSizeBy(m)}
                      className={`px-2 py-0.5 text-[11px] font-medium rounded cursor-pointer ${
                        sizeBy === m
                          ? 'bg-white dark:bg-slate-800 text-slate-900 dark:text-white'
                          : 'text-slate-500'
                      }`}
                    >
                      {m === 'volume24h' ? t.treemap.volLabel : m === 'marketCap' ? t.treemap.mcapLabel : t.treemap.oiLabel}
                    </button>
                  ))}
                </div>
                <div className="flex items-center gap-0.5 p-0.5 rounded bg-slate-100 dark:bg-[#060810] border border-slate-200 dark:border-[#1B2436]">
                  {(['change24h', 'fundingRate8h', 'oiChange24h'] as const).map((c) => (
                    <button
                      key={c}
                      type="button"
                      onClick={() => setColorBy(c)}
                      className={`px-2 py-0.5 text-[11px] font-medium rounded cursor-pointer ${
                        colorBy === c
                          ? 'bg-white dark:bg-slate-800 text-slate-900 dark:text-white'
                          : 'text-slate-500'
                      }`}
                    >
                      {c === 'change24h' ? t.treemap.changeLabel : c === 'fundingRate8h' ? t.treemap.funding : t.treemap.oiDeltaLabel}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>

          {bentoMode === 'treemap' && (
            <TreemapHeatmap
              assets={assets.slice(0, 35)}
              sizeBy={sizeBy}
              colorBy={colorBy}
              onSelectToken={(sym) => onNavigate(`/token/${sym.toLowerCase()}`)}
              lang={lang}
              heightClass="h-[310px]"
            />
          )}

          {bentoMode === 'exchanges' && (
            <div className="divide-y divide-slate-100 dark:divide-[#151D2E]">
              {exchangeSummary.map((ex) => {
                const sharePct = (ex.openInterest / Math.max(1, totals.oi)) * 100;
                return (
                  <div key={ex.exchange} className="py-3 space-y-1.5 text-xs">
                    <div className="flex items-center justify-between">
                      <span className="font-display font-semibold text-slate-900 dark:text-white">{ex.exchange}</span>
                      <div className="flex items-center gap-3 font-mono tabular-nums">
                        <span className="text-slate-500">
                          {sharePct.toFixed(1)}% {t.home.shareSuffix}
                        </span>
                        <span className="font-semibold text-slate-900 dark:text-slate-100">
                          {formatCompactUsd(ex.openInterest)}
                        </span>
                      </div>
                    </div>
                    <div className="flex items-center justify-between text-[11px] font-mono tabular-nums">
                      <span className="text-emerald-500">
                        {t.home.longLabel} {ex.longPct.toFixed(1)}%
                      </span>
                      <span className="text-slate-400">
                        {t.home.avgLabel} {formatFunding(ex.avgFunding)}
                      </span>
                      <span className="text-rose-500">
                        {t.home.shortLabel} {(100 - ex.longPct).toFixed(1)}%
                      </span>
                    </div>
                    <div className="h-1.5 w-full rounded-full bg-rose-500/80 overflow-hidden">
                      <div
                        className="h-full bg-emerald-500 transition-[width] duration-500"
                        style={{ width: `${ex.longPct}%` }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          )}

          {bentoMode === 'liquidations' && (
            <div className="divide-y divide-slate-100 dark:divide-[#151D2E] font-mono tabular-nums text-xs">
              {topLiqMovers.map((a) => (
                <button
                  key={a.symbol}
                  type="button"
                  onClick={() => setHeroSymbol(a.symbol)}
                  className="group w-full py-2.5 flex items-center justify-between hover:bg-slate-50 dark:hover:bg-[#111827] px-2 rounded transition-colors cursor-pointer"
                >
                  <span className="flex items-center gap-2 font-display font-bold text-slate-900 dark:text-white">
                    <CoinLogo
                      symbol={a.symbol}
                      name={a.name}
                      imageUrl={a.imageUrl}
                      category={a.category}
                      size="xs"
                    />
                    {a.symbol}{' '}
                    <span className="font-sans font-normal text-slate-500 ml-0.5">{formatPrice(a.price)}</span>
                  </span>
                  <span className="flex items-center gap-4">
                    <span className="text-rose-500">
                      {t.home.longLabel.slice(0, 1)} {formatCompactUsd(a.liq24hLong)}
                    </span>
                    <span className="text-emerald-500">
                      {t.home.shortLabel.slice(0, 1)} {formatCompactUsd(a.liq24hShort)}
                    </span>
                    <span className="font-bold text-amber-500">{formatCompactUsd(a.liq24hTotal)}</span>
                  </span>
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Right 5 Cols: 3 Stacked Visual Engine Cards */}
        <div className="lg:col-span-5 flex flex-col justify-between gap-3">
          {[
            {
              img: HEATMAP_IMG,
              alt: t.home.visualCard1Title,
              kicker: t.home.visualCard1Kicker,
              title: t.home.visualCard1Title,
              desc: t.home.visualCard1Desc,
              path: '/liquidation-heatmap',
            },
            {
              img: ARBITRAGE_IMG,
              alt: t.home.visualCard2Title,
              kicker: t.home.visualCard2Kicker,
              title: t.home.visualCard2Title,
              desc: t.home.visualCard2Desc,
              path: '/funding-rates',
            },
            {
              img: AUDITOR_IMG,
              alt: t.home.visualCard3Title,
              kicker: t.home.visualCard3Kicker,
              title: t.home.visualCard3Title,
              desc: t.home.visualCard3Desc,
              path: '/tools/token-safety-checklist',
            },
          ].map((card) => (
            <button
              key={card.path}
              type="button"
              onClick={() => onNavigate(card.path)}
              className="group hover-lift flex-1 rounded-lg border border-slate-200 dark:border-[#1B2436] bg-white dark:bg-[#0B0F19] overflow-hidden text-left hover:border-emerald-500/70 cursor-pointer flex items-stretch"
            >
              <div className="relative w-32 sm:w-40 shrink-0 bg-[#060810] overflow-hidden">
                {brokenImgs[card.img] ? (
                  <div className="w-full h-full bg-gradient-to-br from-emerald-950/60 via-[#080C16] to-slate-900 flex items-center justify-center">
                    <Activity className="w-7 h-7 text-emerald-500/40" />
                  </div>
                ) : (
                  <img
                    src={card.img}
                    alt={card.alt}
                    referrerPolicy="no-referrer"
                    onError={() => markImgBroken(card.img)}
                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                )}
              </div>
              <div className="p-4 flex-1 flex flex-col justify-center gap-1">
                <div className="flex items-center justify-between text-[11px] font-medium text-emerald-500">
                  <span>{card.kicker}</span>
                  <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </div>
                <h3 className="font-display text-sm font-bold text-slate-900 dark:text-white">
                  {card.title}
                </h3>
                <p className="text-xs leading-snug text-slate-600 dark:text-slate-400 line-clamp-2">
                  {card.desc}
                </p>
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* HIGH-DENSITY TOP 100 DERIVATIVES MATRIX */}
      <section className="space-y-3">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-3">
            <h2 className="font-display text-base font-bold text-slate-900 dark:text-white">
              {t.home.topPrefix} {assets.length} · {t.home.matrixTitle}
            </h2>
            <div className="relative">
              <Search className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={tableQuery}
                onChange={(e) => setTableQuery(e.target.value)}
                placeholder={t.home.filterPlaceholder}
                className="w-44 pl-8 pr-2.5 py-1 text-xs rounded border border-slate-200 dark:border-[#1B2436] bg-white dark:bg-[#0B0F19] text-slate-900 dark:text-white focus:outline-none focus:border-emerald-500"
              />
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <div className="flex flex-wrap items-center gap-1 p-0.5 rounded bg-slate-100 dark:bg-[#0B0F19] border border-slate-200 dark:border-[#1B2436]">
              {(['All', 'Memecoins', 'Majors', 'Alt L1', 'DeFi & AI', 'Layer 2', 'Watchlist'] as const).map(
                (cat) => (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setCategoryFilter(cat)}
                    className={`px-2.5 py-1 text-[11px] font-medium rounded transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      categoryFilter === cat
                        ? 'bg-white dark:bg-slate-800 text-slate-900 dark:text-white'
                        : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                    }`}
                  >
                    {catLabel(cat)}
                  </button>
                )
              )}
            </div>

            <div className="flex items-center gap-0.5 p-0.5 rounded bg-slate-100 dark:bg-[#0B0F19] border border-slate-200 dark:border-[#1B2436] text-[11px] font-mono">
              {([25, 50, 150] as const).map((lim) => (
                <button
                  key={lim}
                  type="button"
                  onClick={() => setRowLimit(lim)}
                  className={`px-2 py-1 rounded cursor-pointer ${
                    rowLimit === lim
                      ? 'bg-white dark:bg-slate-800 text-slate-900 dark:text-white font-semibold'
                      : 'text-slate-500'
                  }`}
                >
                  {lim === 150 ? `${t.home.allLabel} (${filteredAssets.length})` : `${t.home.topPrefix} ${lim}`}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="overflow-x-auto rounded-lg border border-slate-200 dark:border-[#1B2436] bg-white dark:bg-[#0B0F19]">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-slate-200 dark:border-[#1B2436] text-[11px] font-semibold text-slate-500 dark:text-slate-400 bg-slate-50 dark:bg-[#080B13]">
                <th className="py-2 pl-3 pr-1.5 w-8" aria-label={t.home.watchlistLabel} />
                <th className="py-2 px-2 text-center w-9">#</th>
                <th className="py-2 px-3">{t.home.colContract}</th>
                {(
                  [
                    { key: 'price', label: t.home.colPrice },
                    { key: 'change24h', label: t.home.col24h },
                    { key: 'marketCap', label: t.home.colMcap },
                    { key: 'volume24h', label: t.home.colVol },
                    { key: 'openInterest', label: t.home.colOi },
                    { key: 'fundingRate8h', label: t.home.colFunding },
                    { key: 'longShortRatio', label: t.home.colLs },
                    { key: 'liq24hTotal', label: t.home.colLiq },
                  ] as { key: SortKey; label: string }[]
                ).map((col) => (
                  <th key={col.key} className="py-2 px-3 text-right whitespace-nowrap">
                    <button
                      type="button"
                      onClick={() => handleSort(col.key)}
                      className="inline-flex items-center gap-1 hover:text-slate-900 dark:hover:text-white cursor-pointer"
                    >
                      {col.label}
                      {sortKey === col.key &&
                        (sortAsc ? <ArrowUp className="w-3 h-3" /> : <ArrowDown className="w-3 h-3" />)}
                    </button>
                  </th>
                ))}
                <th className="py-2 px-3 text-right">{t.home.col7d}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-[#151D2E] text-xs">
              {visibleAssets.map((asset, idx) => {
                const isFav = watchlist.includes(asset.symbol);
                const pos = asset.change24h >= 0;
                const longPct = (asset.longShortRatio / (1 + asset.longShortRatio)) * 100;
                return (
                  <tr
                    key={asset.symbol}
                    onClick={() => onNavigate(`/token/${asset.symbol.toLowerCase()}`)}
                    className="group hover:bg-slate-50 dark:hover:bg-[#111827] transition-colors cursor-pointer"
                  >
                    <td
                      className="py-2 pl-3 pr-1.5"
                      onClick={(e) => {
                        e.stopPropagation();
                        onToggleWatchlist(asset.symbol);
                      }}
                    >
                      <button
                        type="button"
                        aria-label={`${asset.symbol} ${t.home.watchlistLabel}`}
                        className={`p-1 rounded cursor-pointer ${
                          isFav ? 'text-amber-400' : 'text-slate-400 hover:text-slate-200'
                        }`}
                      >
                        <Star className="w-3.5 h-3.5" fill={isFav ? 'currentColor' : 'none'} />
                      </button>
                    </td>
                    <td className="py-2 px-2 text-center font-mono text-[11px] text-slate-400">
                      {idx + 1}
                    </td>
                    <td className="py-2 px-3 whitespace-nowrap">
                      <div className="flex items-center gap-2.5">
                        <CoinLogo
                          symbol={asset.symbol}
                          name={asset.name}
                          imageUrl={asset.imageUrl}
                          category={asset.category}
                          size="sm"
                        />
                        <div className="flex items-baseline gap-1.5">
                          <span className="font-display font-bold text-slate-900 dark:text-white">
                            {asset.symbol}
                          </span>
                          <span className="text-[11px] text-slate-500">{asset.name}</span>
                        </div>
                      </div>
                    </td>
                    <td className="py-2 px-3 text-right font-mono tabular-nums font-medium text-slate-900 dark:text-slate-100 whitespace-nowrap">
                      {formatPrice(asset.price)}
                    </td>
                    <td
                      className={`py-2 px-3 text-right font-mono tabular-nums font-semibold whitespace-nowrap ${
                        pos ? 'text-emerald-500' : 'text-rose-500'
                      }`}
                    >
                      {formatPct(asset.change24h)}
                    </td>
                    <td className="py-2 px-3 text-right font-mono tabular-nums text-slate-700 dark:text-slate-300 whitespace-nowrap">
                      {formatCompactUsd(asset.marketCap)}
                    </td>
                    <td className="py-2 px-3 text-right font-mono tabular-nums text-slate-700 dark:text-slate-300 whitespace-nowrap">
                      {formatCompactUsd(asset.volume24h)}
                    </td>
                    <td className="py-2 px-3 text-right font-mono tabular-nums whitespace-nowrap">
                      <span className="text-slate-900 dark:text-slate-100">{formatCompactUsd(asset.openInterest)}</span>
                      <span
                        className={`ml-1.5 text-[10px] ${
                          asset.oiChange24h >= 0 ? 'text-emerald-500' : 'text-rose-500'
                        }`}
                      >
                        {formatPct(asset.oiChange24h, 1)}
                      </span>
                    </td>
                    <td
                      className={`py-2 px-3 text-right font-mono tabular-nums whitespace-nowrap ${
                        asset.fundingRate8h >= 0.025
                          ? 'text-amber-400 font-semibold'
                          : asset.fundingRate8h >= 0
                          ? 'text-emerald-500'
                          : 'text-rose-500'
                      }`}
                    >
                      {formatFunding(asset.fundingRate8h)}
                    </td>
                    <td className="py-2 px-3 text-right font-mono tabular-nums whitespace-nowrap">
                      <div className="inline-flex items-center gap-2">
                        <div className="w-12 h-1.5 rounded-full bg-rose-500/80 overflow-hidden hidden sm:block">
                          <div className="h-full bg-emerald-500" style={{ width: `${longPct}%` }} />
                        </div>
                        <span className="text-slate-700 dark:text-slate-300">{asset.longShortRatio.toFixed(2)}</span>
                      </div>
                    </td>
                    <td className="py-2 px-3 text-right font-mono tabular-nums text-amber-500 whitespace-nowrap">
                      {formatCompactUsd(asset.liq24hTotal)}
                    </td>
                    <td className="py-2 px-3 text-right">
                      <div className="inline-flex justify-end">
                        <SparklineSvg data={asset.sparkline} positive={asset.change7d >= 0} width={76} height={24} />
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </section>

      {/* PRO CALCULATORS + MARKET PLAYBOOKS */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-4">
        <div className="lg:col-span-8 p-5 rounded-lg border border-slate-200 dark:border-[#1B2436] bg-white dark:bg-[#0B0F19] space-y-3">
          <div className="flex items-center justify-between">
            <h2 className="font-display text-sm font-bold text-slate-900 dark:text-white">
              {t.home.toolsSectionTitle}
            </h2>
            <button
              type="button"
              onClick={() => onNavigate('/tools')}
              className="text-xs font-semibold text-emerald-500 hover:underline cursor-pointer"
            >
              {t.home.all8Tools}
            </button>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-2.5">
            {TOOLS_CATALOG.map((tool) => {
              const loc = getLocalizedTool(tool, lang);
              return (
                <button
                  key={tool.slug}
                  type="button"
                  onClick={() => onNavigate(`/tools/${tool.slug}`)}
                  className="hover-lift p-3 rounded border border-slate-200 dark:border-[#1B2436] hover:border-emerald-500/70 bg-slate-50/70 dark:bg-[#070A12] text-left cursor-pointer"
                >
                  <div className="text-[10px] text-slate-500">{loc.category}</div>
                  <div className="mt-1 font-display text-xs font-bold text-slate-900 dark:text-white">
                    {loc.shortTitle}
                  </div>
                  <div className="mt-1.5 font-mono text-[10px] text-emerald-500 truncate">
                    {tool.formulaLabel}
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        <div className="lg:col-span-4 p-5 rounded-lg border border-slate-200 dark:border-[#1B2436] bg-white dark:bg-[#0B0F19] space-y-3">
          <div className="flex items-center justify-between">
            <h2 className="font-display text-sm font-bold text-slate-900 dark:text-white">
              {t.home.playbooksTitle}
            </h2>
            <button
              type="button"
              onClick={() => onNavigate('/academy')}
              className="text-xs font-semibold text-emerald-500 hover:underline cursor-pointer"
            >
              {t.home.academyCta}
            </button>
          </div>
          <div className="divide-y divide-slate-100 dark:divide-[#151D2E]">
            {GUIDES_CATALOG.slice(0, 4).map((g) => {
              const loc = getLocalizedGuide(g, lang);
              return (
                <button
                  key={g.slug}
                  type="button"
                  onClick={() => onNavigate(`/guides/${g.slug}`)}
                  className="w-full py-2.5 text-left hover:text-emerald-500 transition-colors cursor-pointer"
                >
                  <div className="text-[10px] text-slate-500">
                    {loc.category} · {loc.readTime}
                  </div>
                  <div className="mt-0.5 text-xs font-semibold text-slate-900 dark:text-slate-100 line-clamp-1">
                    {loc.title}
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* SEO CRAWLABILITY DIRECTORY */}
      <section className="p-5 rounded-lg border border-slate-200 dark:border-[#1B2436] bg-white dark:bg-[#0B0F19] space-y-3">
        <div className="flex items-center justify-between">
          <h2 className="font-display text-sm font-bold text-slate-900 dark:text-white">
            {t.home.topPrefix} {assets.length} · {t.home.directoryTitle}
          </h2>
          <span className="text-[11px] font-mono text-slate-500">
            {assets.length} {t.home.indexedContractsSuffix}
          </span>
        </div>
        <div className="grid grid-cols-3 sm:grid-cols-5 md:grid-cols-8 lg:grid-cols-10 gap-1.5">
          {assets.map((a) => (
            <a
              key={a.symbol}
              href={`/token/${a.symbol.toLowerCase()}`}
              onClick={(e) => {
                e.preventDefault();
                onNavigate(`/token/${a.symbol.toLowerCase()}`);
              }}
              className="group inline-flex items-center gap-1.5 px-2 py-1 text-[11px] font-mono text-slate-600 dark:text-slate-400 hover:text-emerald-500 dark:hover:text-emerald-400 border border-slate-100 dark:border-[#151D2E] rounded truncate transition-colors"
              title={`${a.name} (${a.symbol})`}
            >
              <CoinLogo
                symbol={a.symbol}
                name={a.name}
                imageUrl={a.imageUrl}
                category={a.category}
                size="xs"
              />
              <span className="truncate">{a.symbol}</span>
            </a>
          ))}
        </div>
      </section>

      <PartnerPerksStrip contextLabel="Trade Perpetuals & Meme Breakouts With Verified Partner Discounts" />
    </div>
  );
};


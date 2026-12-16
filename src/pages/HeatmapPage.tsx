import React, { useMemo, useState } from 'react';
import { CoinLogo } from '../components/CoinLogo';
import { PartnerPerksStrip } from '../components/PartnerPerksStrip';
import { HeatmapColorMetric, HeatmapSizeMetric, TreemapHeatmap } from '../components/TreemapHeatmap';
import { getT } from '../i18n/translations';
import { AssetCategory, Language, MarketAsset } from '../types/market';
import { formatFunding, formatPct, formatPrice } from '../utils/format';

interface HeatmapPageProps {
  assets: MarketAsset[];
  onNavigate: (path: string) => void;
  lang: Language;
}

export const HeatmapPage: React.FC<HeatmapPageProps> = ({ assets, onNavigate, lang }) => {
  const t = getT(lang);
  const [sizeBy, setSizeBy] = useState<HeatmapSizeMetric>('marketCap');
  const [colorBy, setColorBy] = useState<HeatmapColorMetric>('change24h');
  const [category, setCategory] = useState<'All' | AssetCategory>('All');

  const filtered = useMemo(() => {
    if (category === 'All') return assets;
    return assets.filter((a) => a.category === category);
  }, [assets, category]);

  const topGainers = useMemo(
    () => [...filtered].sort((a, b) => b.change24h - a.change24h).slice(0, 5),
    [filtered]
  );

  const highestFunding = useMemo(
    () => [...filtered].sort((a, b) => Math.abs(b.fundingRate8h) - Math.abs(a.fundingRate8h)).slice(0, 5),
    [filtered]
  );

  return (
    <div className="space-y-8">
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white">
            {t.heatmapPage.title}
          </h1>
          <p className="mt-1 text-sm text-slate-600 dark:text-slate-400 max-w-3xl">
            {t.heatmapPage.subtitle}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div className="flex flex-wrap items-center gap-1 p-1 rounded-md bg-slate-100 dark:bg-[#060810] border border-slate-200 dark:border-[#1B2436]">
            {(['All', 'Solana Memes', 'ETH Memes', 'Majors', 'Base & Multi'] as const).map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setCategory(cat)}
                className={`px-2.5 py-1 text-xs font-medium rounded transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  category === cat
                    ? 'bg-white dark:bg-slate-800 text-slate-900 dark:text-white'
                    : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                }`}
              >
                {cat === 'All' ? t.heatmapPage.allCat : t.categories[cat]}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Controls Bar */}
      <div className="flex flex-wrap items-center justify-between gap-4 p-3 rounded-lg border border-slate-200 dark:border-[#1B2436] bg-white dark:bg-[#0B0F19]">
        <div className="flex flex-wrap items-center gap-3">
          <span className="text-xs font-semibold text-slate-500 dark:text-slate-400">
            {t.heatmapPage.tileSizeLabel}
          </span>
          <div className="flex flex-wrap items-center gap-1">
            {(
              [
                { id: 'marketCap', label: t.heatmapPage.sizeMcap },
                { id: 'volume24h', label: t.heatmapPage.sizeVol },
                { id: 'openInterest', label: t.heatmapPage.sizeOi },
              ] as const
            ).map((opt) => (
              <button
                key={opt.id}
                type="button"
                onClick={() => setSizeBy(opt.id)}
                className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  sizeBy === opt.id
                    ? 'bg-emerald-600 text-white'
                    : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300'
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <span className="text-xs font-semibold text-slate-500 dark:text-slate-400">
            {t.heatmapPage.colorMetricLabel}
          </span>
          <div className="flex flex-wrap items-center gap-1">
            {(
              [
                { id: 'change24h', label: t.heatmapPage.colorChange },
                { id: 'fundingRate8h', label: t.heatmapPage.colorFunding },
                { id: 'oiChange24h', label: t.heatmapPage.colorOiDelta },
                { id: 'liqIntensity', label: t.heatmapPage.colorLiq },
              ] as const
            ).map((opt) => (
              <button
                key={opt.id}
                type="button"
                onClick={() => setColorBy(opt.id)}
                className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  colorBy === opt.id
                    ? 'bg-emerald-600 text-white'
                    : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300'
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      <TreemapHeatmap
        assets={filtered}
        sizeBy={sizeBy}
        colorBy={colorBy}
        onSelectToken={(sym) => onNavigate(`/token/${sym.toLowerCase()}`)}
        lang={lang}
        heightClass="h-[480px] sm:h-[580px]"
      />

      {/* Side-by-side Momentum & Funding Extremes */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="p-5 rounded-lg border border-slate-200 dark:border-[#1B2436] bg-white dark:bg-[#0B0F19] hover-lift animate-card-rise">
          <h2 className="font-display text-sm font-bold text-slate-900 dark:text-white mb-3">
            {t.heatmapPage.topMomentumTitle}
          </h2>
          <div className="divide-y divide-slate-100 dark:divide-[#151D2E] text-xs">
            {topGainers.map((a) => (
              <button
                key={a.symbol}
                type="button"
                onClick={() => onNavigate(`/token/${a.symbol.toLowerCase()}`)}
                className="w-full py-2.5 flex items-center justify-between hover:bg-slate-50 dark:hover:bg-[#111827] px-2 rounded transition-colors cursor-pointer"
              >
                <div className="flex items-center gap-2.5">
                  <CoinLogo
                    symbol={a.symbol}
                    name={a.name}
                    imageUrl={a.imageUrl}
                    category={a.category}
                    size="xs"
                  />
                  <span className="font-display font-bold text-slate-900 dark:text-white">{a.symbol}</span>
                  <span className="text-slate-500 dark:text-slate-400">{a.chain}</span>
                </div>
                <div className="flex items-center gap-4 font-mono tabular-nums">
                  <span className="text-slate-700 dark:text-slate-300">{formatPrice(a.price)}</span>
                  <span className={a.change24h >= 0 ? 'text-emerald-500 font-semibold' : 'text-rose-500 font-semibold'}>
                    {formatPct(a.change24h)}
                  </span>
                </div>
              </button>
            ))}
          </div>
        </div>

        <div className="p-5 rounded-lg border border-slate-200 dark:border-[#1B2436] bg-white dark:bg-[#0B0F19] hover-lift animate-card-rise">
          <h2 className="font-display text-sm font-bold text-slate-900 dark:text-white mb-3">
            {t.heatmapPage.extremeFundingTitle}
          </h2>
          <div className="divide-y divide-slate-100 dark:divide-[#151D2E] text-xs">
            {highestFunding.map((a) => (
              <button
                key={a.symbol}
                type="button"
                onClick={() => onNavigate(`/token/${a.symbol.toLowerCase()}`)}
                className="w-full py-2.5 flex items-center justify-between hover:bg-slate-50 dark:hover:bg-slate-800/40 px-2 rounded transition-colors cursor-pointer"
              >
                <div className="flex items-center gap-2.5">
                  <CoinLogo
                    symbol={a.symbol}
                    name={a.name}
                    imageUrl={a.imageUrl}
                    category={a.category}
                    size="xs"
                  />
                  <span className="font-display font-bold text-slate-900 dark:text-white">{a.symbol}</span>
                  <span className="text-slate-500 dark:text-slate-400">
                    {t.home.colLs} {a.longShortRatio.toFixed(2)}
                  </span>
                </div>
                <div className="flex items-center gap-4 font-mono tabular-nums">
                  <span className="text-slate-500 dark:text-slate-400">
                    {t.hero.kpiApr} {(a.fundingRate8h * 3 * 365).toFixed(1)}%
                  </span>
                  <span className={a.fundingRate8h >= 0 ? 'text-amber-500 font-semibold' : 'text-rose-500 font-semibold'}>
                    {formatFunding(a.fundingRate8h)}
                  </span>
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>

      <PartnerPerksStrip contextLabel="Trade Heatmap Liquidity Sweeps With Static Drawdown Partners" />
    </div>
  );
};

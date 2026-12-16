import React, { useMemo, useState } from 'react';
import { getT } from '../i18n/translations';
import { Language, MarketAsset } from '../types/market';
import { formatCompactUsd, formatFunding, formatPct, formatPrice } from '../utils/format';
import { CoinLogo } from './CoinLogo';

export type HeatmapSizeMetric = 'marketCap' | 'volume24h' | 'openInterest';
export type HeatmapColorMetric = 'change24h' | 'fundingRate8h' | 'oiChange24h' | 'liqIntensity';

interface TreemapHeatmapProps {
  assets: MarketAsset[];
  sizeBy: HeatmapSizeMetric;
  colorBy: HeatmapColorMetric;
  onSelectToken: (symbol: string) => void;
  lang: Language;
  heightClass?: string;
}

interface LayoutRect {
  asset: MarketAsset;
  x: number;
  y: number;
  w: number;
  h: number;
}

// Recursive binary slice-and-dice treemap partition (guarantees 100% fill with balanced aspect ratios)
function computeTreemap(
  items: { asset: MarketAsset; value: number }[],
  x: number,
  y: number,
  w: number,
  h: number
): LayoutRect[] {
  if (items.length === 0) return [];
  if (items.length === 1) {
    return [{ asset: items[0].asset, x, y, w, h }];
  }

  const total = items.reduce((acc, i) => acc + i.value, 0) || 1;
  let running = 0;
  let splitIdx = 1;
  const half = total / 2;

  for (let i = 0; i < items.length - 1; i++) {
    running += items[i].value;
    if (running >= half) {
      splitIdx = i + 1;
      break;
    }
    splitIdx = i + 1;
  }

  const leftItems = items.slice(0, splitIdx);
  const rightItems = items.slice(splitIdx);
  const leftSum = leftItems.reduce((a, b) => a + b.value, 0);
  const ratio = leftSum / total;

  if (w >= h) {
    const leftW = w * ratio;
    return [
      ...computeTreemap(leftItems, x, y, leftW, h),
      ...computeTreemap(rightItems, x + leftW, y, w - leftW, h),
    ];
  } else {
    const topH = h * ratio;
    return [
      ...computeTreemap(leftItems, x, y, w, topH),
      ...computeTreemap(rightItems, x, y + topH, w, h - topH),
    ];
  }
}

function getTileColors(asset: MarketAsset, colorBy: HeatmapColorMetric): {
  bg: string;
  text: string;
  metricText: string;
} {
  if (colorBy === 'change24h') {
    const v = asset.change24h;
    if (v >= 10) return { bg: 'bg-emerald-600 dark:bg-emerald-600/90', text: 'text-white', metricText: formatPct(v) };
    if (v >= 4) return { bg: 'bg-emerald-500/90 dark:bg-emerald-700/85', text: 'text-white', metricText: formatPct(v) };
    if (v > 0) return { bg: 'bg-emerald-500/70 dark:bg-emerald-800/75', text: 'text-white', metricText: formatPct(v) };
    if (v <= -5) return { bg: 'bg-rose-600 dark:bg-rose-700/90', text: 'text-white', metricText: formatPct(v) };
    if (v < 0) return { bg: 'bg-rose-500/80 dark:bg-rose-800/80', text: 'text-white', metricText: formatPct(v) };
    return { bg: 'bg-slate-600 dark:bg-slate-800', text: 'text-white', metricText: '0.00%' };
  }

  if (colorBy === 'fundingRate8h') {
    const r = asset.fundingRate8h;
    if (r >= 0.025) return { bg: 'bg-amber-600 dark:bg-amber-700/90', text: 'text-white', metricText: formatFunding(r) };
    if (r >= 0.012) return { bg: 'bg-emerald-600/85 dark:bg-emerald-700/85', text: 'text-white', metricText: formatFunding(r) };
    if (r >= 0) return { bg: 'bg-slate-600 dark:bg-slate-700', text: 'text-white', metricText: formatFunding(r) };
    return { bg: 'bg-rose-600/90 dark:bg-rose-800/85', text: 'text-white', metricText: formatFunding(r) };
  }

  if (colorBy === 'oiChange24h') {
    const v = asset.oiChange24h;
    if (v >= 12) return { bg: 'bg-emerald-600 dark:bg-emerald-600/90', text: 'text-white', metricText: `OI ${formatPct(v)}` };
    if (v >= 3) return { bg: 'bg-emerald-500/80 dark:bg-emerald-800/80', text: 'text-white', metricText: `OI ${formatPct(v)}` };
    if (v >= 0) return { bg: 'bg-slate-600 dark:bg-slate-700', text: 'text-white', metricText: `OI ${formatPct(v)}` };
    return { bg: 'bg-rose-600/85 dark:bg-rose-800/85', text: 'text-white', metricText: `OI ${formatPct(v)}` };
  }

  // liqIntensity
  const ratio = (asset.liq24hTotal / Math.max(1, asset.openInterest)) * 100;
  if (ratio >= 4) return { bg: 'bg-rose-600 dark:bg-rose-700/90', text: 'text-white', metricText: formatCompactUsd(asset.liq24hTotal) };
  if (ratio >= 2) return { bg: 'bg-amber-600 dark:bg-amber-700/85', text: 'text-white', metricText: formatCompactUsd(asset.liq24hTotal) };
  return { bg: 'bg-slate-700 dark:bg-slate-800', text: 'text-white', metricText: formatCompactUsd(asset.liq24hTotal) };
}

export const TreemapHeatmap: React.FC<TreemapHeatmapProps> = ({
  assets,
  sizeBy,
  colorBy,
  onSelectToken,
  lang,
  heightClass = 'h-[440px] md:h-[520px]',
}) => {
  const [hovered, setHovered] = useState<MarketAsset | null>(null);
  const t = getT(lang);

  const rects = useMemo(() => {
    const weighted = [...assets]
      .map((asset) => {
        const raw =
          sizeBy === 'marketCap'
            ? asset.marketCap
            : sizeBy === 'volume24h'
            ? asset.volume24h
            : asset.openInterest;
        // Apply slight power compression (0.68) so BTC doesn't crush memecoin visibility completely
        return { asset, value: Math.pow(Math.max(1, raw), 0.68) };
      })
      .sort((a, b) => b.value - a.value);

    return computeTreemap(weighted, 0, 0, 100, 100);
  }, [assets, sizeBy]);

  return (
    <div className="relative w-full">
      <div
        className={`relative w-full ${heightClass} rounded-lg overflow-hidden border border-slate-200 dark:border-slate-800 bg-slate-900 select-none`}
      >
        {rects.map(({ asset, x, y, w, h }) => {
          const style = getTileColors(asset, colorBy);
          const area = w * h;
          const isLarge = area > 180;
          const isMedium = area > 75;

          return (
            <button
              key={asset.symbol}
              type="button"
              onClick={() => onSelectToken(asset.symbol)}
              onMouseEnter={() => setHovered(asset)}
              onMouseLeave={() => setHovered(null)}
              style={{
                left: `${x}%`,
                top: `${y}%`,
                width: `${w}%`,
                height: `${h}%`,
              }}
              className={`group absolute p-1.5 sm:p-2 border border-slate-950/50 dark:border-[#090D16] flex flex-col justify-between text-left transition-all duration-150 hover:brightness-110 focus-visible:outline-2 focus-visible:outline-white cursor-pointer overflow-hidden ${style.bg} ${style.text}`}
              title={`${asset.name} (${asset.symbol}) — ${formatPrice(asset.price)}`}
            >
              <div className="min-w-0">
                <div className="flex items-center gap-1.5 min-w-0">
                  {isLarge && (
                    <CoinLogo
                      symbol={asset.symbol}
                      name={asset.name}
                      imageUrl={asset.imageUrl}
                      category={asset.category}
                      size="xs"
                    />
                  )}
                  <div
                    className={`font-display font-bold leading-tight truncate ${
                      isLarge ? 'text-lg sm:text-xl' : isMedium ? 'text-sm sm:text-base' : 'text-xs'
                    }`}
                  >
                    {asset.symbol}
                  </div>
                </div>
                {isLarge && (
                  <div className="text-[11px] opacity-85 truncate">{asset.name}</div>
                )}
              </div>

              <div className="font-mono tabular-nums min-w-0">
                <div
                  className={`font-semibold leading-tight truncate ${
                    isLarge ? 'text-sm sm:text-base' : 'text-[11px]'
                  }`}
                >
                  {style.metricText}
                </div>
                {isMedium && (
                  <div className="text-[11px] opacity-85 truncate">
                    {formatPrice(asset.price)}
                  </div>
                )}
              </div>
            </button>
          );
        })}
      </div>

      {/* Deterministic Inspector Strip below heatmap — zero overlap, zero flicker */}
      <div className="mt-2.5 px-3 py-2 rounded border border-slate-200 dark:border-[#1B2436] bg-slate-50 dark:bg-[#060810] flex flex-wrap items-center justify-between gap-4 text-xs">
        {hovered ? (
          <>
            <div className="flex items-center gap-2.5 min-w-0">
              <CoinLogo
                symbol={hovered.symbol}
                name={hovered.name}
                imageUrl={hovered.imageUrl}
                category={hovered.category}
                size="xs"
              />
              <span className="font-display font-bold text-sm text-slate-900 dark:text-white">
                {hovered.name} ({hovered.symbol})
              </span>
              <span className="text-slate-500 dark:text-slate-400">
                {hovered.chain} · {t.categories[hovered.category]}
              </span>
            </div>
            <div className="flex flex-wrap items-center gap-5 font-mono tabular-nums">
              <div>
                <span className="text-slate-500 dark:text-slate-400 mr-1.5">{t.treemap.price}</span>
                <span className="font-semibold text-slate-900 dark:text-white">
                  {formatPrice(hovered.price)}
                </span>
              </div>
              <div>
                <span className="text-slate-500 dark:text-slate-400 mr-1.5">{t.treemap.change24h}</span>
                <span className={hovered.change24h >= 0 ? 'text-emerald-500 font-semibold' : 'text-rose-500 font-semibold'}>
                  {formatPct(hovered.change24h)}
                </span>
              </div>
              <div>
                <span className="text-slate-500 dark:text-slate-400 mr-1.5">{t.treemap.oi}</span>
                <span className="text-slate-900 dark:text-slate-100">{formatCompactUsd(hovered.openInterest)}</span>
              </div>
              <div>
                <span className="text-slate-500 dark:text-slate-400 mr-1.5">{t.treemap.funding}</span>
                <span className={hovered.fundingRate8h >= 0 ? 'text-emerald-500' : 'text-rose-500'}>
                  {formatFunding(hovered.fundingRate8h)}
                </span>
              </div>
              <div>
                <span className="text-slate-500 dark:text-slate-400 mr-1.5">{t.treemap.liq24h}</span>
                <span className="text-amber-500">{formatCompactUsd(hovered.liq24hTotal)}</span>
              </div>
            </div>
          </>
        ) : (
          <div className="text-slate-500 dark:text-slate-400 flex items-center justify-between w-full">
            <span>{t.treemap.hoverPrompt}</span>
            <span className="hidden sm:inline font-mono text-slate-400 dark:text-slate-500">
              {assets.length} {t.treemap.marketsIndexed}
            </span>
          </div>
        )}
      </div>
    </div>
  );
};

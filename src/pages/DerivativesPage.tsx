import React, { useMemo, useState } from 'react';
import { Search } from 'lucide-react';
import { CoinLogo } from '../components/CoinLogo';
import { LiquidationHeatmapCanvas } from '../components/LiquidationHeatmapCanvas';
import { LiveOrderflowLadder } from '../components/LiveOrderflowLadder';
import { buildCoinAboutContent, buildLocalizedTokenFaqs } from '../data/coinAbout';
import { getLiqHeatmapFaqs } from '../i18n/catalogI18n';
import { getT } from '../i18n/translations';
import { Language, MarketAsset } from '../types/market';
import { annualizeFunding, formatCompactUsd, formatFunding, formatPct, formatPrice } from '../utils/format';

export type DerivativesTab = 'liquidations' | 'funding' | 'open-interest';

export const LIQUIDATION_HEATMAP_FAQS = getLiqHeatmapFaqs('en');

interface DerivativesPageProps {
  activeTab: DerivativesTab;
  symbolParam?: string;
  assets: MarketAsset[];
  onNavigate: (path: string) => void;
  lang: Language;
}

interface LiqBand {
  priceLevel: number;
  pctFromMark: number;
  longLiqUsd: number;
  shortLiqUsd: number;
  leverageTier: string;
}

export const DerivativesPage: React.FC<DerivativesPageProps> = ({
  activeTab,
  symbolParam,
  assets,
  onNavigate,
  lang,
}) => {
  const [tableQuery, setTableQuery] = useState('');
  const [hoveredBand, setHoveredBand] = useState<LiqBand | null>(null);

  const t = getT(lang);
  const td = t.derivatives;

  const selectedAsset = useMemo(() => {
    if (symbolParam) {
      const found = assets.find((a) => a.symbol.toLowerCase() === symbolParam.toLowerCase());
      if (found) return found;
    }
    return assets[0];
  }, [assets, symbolParam]);

  const selectedSymbol = selectedAsset.symbol;
  const selectCoinHeatmap = (sym: string) => {
    onNavigate(`/liquidation-heatmap/${sym.toLowerCase()}`);
  };

  const filteredList = useMemo(() => {
    const q = tableQuery.trim().toLowerCase();
    if (!q) return assets;
    return assets.filter(
      (a) => a.symbol.toLowerCase().includes(q) || a.name.toLowerCase().includes(q)
    );
  }, [assets, tableQuery]);

  const liquidationBands = useMemo<LiqBand[]>(() => {
    const p = selectedAsset.price;
    const basePool = selectedAsset.openInterest * 0.018;
    const offsets = [
      -12, -10, -8.5, -7, -5.5, -4.2, -3.1, -2.2, -1.5, -0.8,
      0.8, 1.5, 2.2, 3.1, 4.2, 5.5, 7, 8.5, 10, 12,
    ];
    return offsets.map((pct, idx) => {
      const priceLevel = p * (1 + pct / 100);
      const isBelow = pct < 0;
      const absPct = Math.abs(pct);
      const leverageTier =
        absPct <= 1.6 ? '100x / 50x' : absPct <= 4.5 ? '25x' : absPct <= 8.5 ? '10x' : `5x / ${td.spotMargin}`;
      const wave = 0.55 + ((Math.sin(idx * 1.7 + p) + 1) / 2) * 0.9;
      const proximityBoost = absPct <= 4.5 ? 1.45 : absPct <= 8.5 ? 1.1 : 0.7;
      const density = basePool * wave * proximityBoost * 0.14;
      return {
        priceLevel,
        pctFromMark: pct,
        longLiqUsd: isBelow ? density * 1.15 : 0,
        shortLiqUsd: !isBelow ? density * 1.05 : 0,
        leverageTier,
      };
    });
  }, [selectedAsset, td.spotMargin]);

  const maxBandUsd = useMemo(
    () => Math.max(...liquidationBands.map((b) => Math.max(b.longLiqUsd, b.shortLiqUsd)), 1),
    [liquidationBands]
  );

  const fundingSpreads = useMemo(() => {
    return filteredList.map((a) => {
      const sorted = [...a.exchanges].sort((x, y) => x.rate8h - y.rate8h);
      const low = sorted[0];
      const high = sorted[sorted.length - 1];
      const spread8h = high.rate8h - low.rate8h;
      const bestApr = annualizeFunding(high.rate8h);
      return {
        asset: a,
        lowExchange: low,
        highExchange: high,
        spread8h,
        bestApr,
      };
    });
  }, [filteredList]);

  const coinAbout = useMemo(() => buildCoinAboutContent(selectedAsset, lang), [selectedAsset, lang]);
  const activeFaqs = useMemo(
    () => (symbolParam ? buildLocalizedTokenFaqs(selectedAsset, lang) : getLiqHeatmapFaqs(lang)),
    [symbolParam, selectedAsset, lang]
  );

  const coinSubDesc = td.liqCoinDescTemplate
    .replace('{sym}', selectedAsset.symbol)
    .replace('{price}', formatPrice(selectedAsset.price))
    .replace('{oi}', formatCompactUsd(selectedAsset.openInterest))
    .replace('{liq}', formatCompactUsd(selectedAsset.liq24hTotal));

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div className="flex items-start gap-3">
          {activeTab === 'liquidations' && (
            <CoinLogo
              symbol={selectedAsset.symbol}
              name={selectedAsset.name}
              imageUrl={selectedAsset.imageUrl}
              category={selectedAsset.category}
              size="lg"
              className="mt-0.5 hidden sm:inline-flex"
            />
          )}
          <div>
            <h1 className="font-display text-xl sm:text-2xl font-bold text-slate-900 dark:text-white">
              {activeTab === 'liquidations'
                ? symbolParam
                  ? `${selectedAsset.name} (${selectedAsset.symbol}) ${td.liqCoinTitleSuffix}`
                  : td.liqGlobalTitle
                : activeTab === 'funding'
                ? td.fundingTitle
                : td.oiTitle}
            </h1>
            <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
              {activeTab === 'liquidations'
                ? symbolParam
                  ? coinSubDesc
                  : td.liqGlobalDesc
                : activeTab === 'funding'
                ? td.fundingDesc
                : td.oiDesc}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-1 p-1 rounded bg-slate-100 dark:bg-[#0B0F19] border border-slate-200 dark:border-[#1B2436] self-start">
          <button
            type="button"
            onClick={() => onNavigate('/liquidation-heatmap')}
            className={`px-3 py-1 text-xs font-semibold rounded transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              activeTab === 'liquidations'
                ? 'bg-white dark:bg-slate-800 text-slate-900 dark:text-white'
                : 'text-slate-500 hover:text-slate-900 dark:hover:text-white'
            }`}
          >
            {td.tabLiq}
          </button>
          <button
            type="button"
            onClick={() => onNavigate('/funding-rates')}
            className={`px-3 py-1 text-xs font-semibold rounded transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              activeTab === 'funding'
                ? 'bg-white dark:bg-slate-800 text-slate-900 dark:text-white'
                : 'text-slate-500 hover:text-slate-900 dark:hover:text-white'
            }`}
          >
            {td.tabFunding}
          </button>
          <button
            type="button"
            onClick={() => onNavigate('/open-interest')}
            className={`px-3 py-1 text-xs font-semibold rounded transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              activeTab === 'open-interest'
                ? 'bg-white dark:bg-slate-800 text-slate-900 dark:text-white'
                : 'text-slate-500 hover:text-slate-900 dark:hover:text-white'
            }`}
          >
            {td.tabOi}
          </button>
        </div>
      </div>

      {/* TAB 1: FULL LIQUIDATION HEATMAP + CLUSTER PROFILE + ABOUT COIN + GEO CONTENT */}
      {activeTab === 'liquidations' && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 xl:grid-cols-12 gap-4 items-stretch">
            <div className="xl:col-span-9">
              <LiquidationHeatmapCanvas
                assets={assets}
                selectedSymbol={selectedSymbol}
                onSelectSymbol={selectCoinHeatmap}
                lang={lang}
                height={480}
              />
            </div>

            <div className="xl:col-span-3 flex flex-col justify-between gap-3">
              <LiveOrderflowLadder asset={selectedAsset} lang={lang} />
              <div className="p-3.5 rounded-md border border-slate-200 dark:border-[#1B2436] bg-white dark:bg-[#0B0F19] space-y-2 text-xs font-mono tabular-nums">
                <div className="flex justify-between">
                  <span className="text-slate-500 font-sans">{t.home.openInterestLabel}</span>
                  <span className="font-semibold text-slate-900 dark:text-white">{formatCompactUsd(selectedAsset.openInterest)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500 font-sans">{t.home.funding8hLabel}</span>
                  <span className={selectedAsset.fundingRate8h >= 0 ? 'text-emerald-500 font-semibold' : 'text-rose-500 font-semibold'}>
                    {formatFunding(selectedAsset.fundingRate8h)}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500 font-sans">{td.liq24hLabel}</span>
                  <span className="text-amber-500 font-semibold">{formatCompactUsd(selectedAsset.liq24hTotal)}</span>
                </div>
                <button
                  type="button"
                  onClick={() => onNavigate(`/token/${selectedAsset.symbol.toLowerCase()}`)}
                  className="w-full mt-1 py-2 text-center font-sans text-xs font-semibold rounded bg-emerald-600/15 hover:bg-emerald-600/25 text-emerald-500 transition-colors cursor-pointer"
                >
                  {selectedAsset.symbol} · {td.openFullAnalysis}
                </button>
              </div>
            </div>
          </div>

          {/* Cumulative Liquidation Map Histogram */}
          <div className="p-5 rounded-md border border-slate-200 dark:border-[#1B2436] bg-white dark:bg-[#0B0F19] animate-card-rise">
            <div className="flex flex-wrap items-center justify-between gap-4 mb-3">
              <div>
                <h2 className="font-display text-sm font-bold text-slate-900 dark:text-white flex items-center gap-2">
                  <CoinLogo
                    symbol={selectedAsset.symbol}
                    name={selectedAsset.name}
                    imageUrl={selectedAsset.imageUrl}
                    category={selectedAsset.category}
                    size="xs"
                  />
                  <span>
                    {selectedAsset.symbol}/USDT · {td.cumMapTitle}
                  </span>
                </h2>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">{td.cumMapDesc}</p>
              </div>
              <div className="flex items-center gap-4 text-xs font-mono">
                <span className="text-rose-500">{td.longLiqLegend}</span>
                <span className="text-emerald-500">{td.shortLiqLegend}</span>
              </div>
            </div>

            <div className="h-52 flex items-end gap-1 sm:gap-1.5 pt-5 pb-2 border-b border-slate-200 dark:border-[#1B2436] relative">
              {liquidationBands.map((band, i) => {
                const usd = Math.max(band.longLiqUsd, band.shortLiqUsd);
                const heightPct = Math.max(8, (usd / maxBandUsd) * 100);
                const isLong = band.longLiqUsd > 0;
                const isDivider = i === 10;
                return (
                  <React.Fragment key={band.pctFromMark}>
                    {isDivider && (
                      <div className="h-full w-0.5 bg-amber-400 mx-0.5 relative shrink-0">
                        <span className="absolute -top-4 -translate-x-1/2 left-1/2 text-[10px] font-mono font-bold text-amber-400">
                          {t.canvas.spotLabel.toUpperCase()}
                        </span>
                      </div>
                    )}
                    <button
                      type="button"
                      onMouseEnter={() => setHoveredBand(band)}
                      onFocus={() => setHoveredBand(band)}
                      className="flex-1 h-full flex flex-col justify-end group cursor-pointer focus:outline-none"
                    >
                      <div
                        style={{ height: `${heightPct}%` }}
                        className={`w-full rounded-t transition-[height,background-color] duration-300 ${
                          isLong
                            ? 'bg-rose-500/80 group-hover:bg-rose-400'
                            : 'bg-emerald-500/80 group-hover:bg-emerald-400'
                        }`}
                      />
                    </button>
                  </React.Fragment>
                );
              })}
            </div>

            <div className="mt-2 flex items-center justify-between text-[11px] font-mono tabular-nums text-slate-500">
              <span>-12% ({formatPrice(selectedAsset.price * 0.88)})</span>
              <span className="text-amber-500 font-semibold">
                {td.markLabel} {formatPrice(selectedAsset.price)}
              </span>
              <span>+12% ({formatPrice(selectedAsset.price * 1.12)})</span>
            </div>

            <div className="mt-3 px-3 py-2 rounded bg-slate-50 dark:bg-[#060810] border border-slate-200 dark:border-[#1B2436] text-xs flex flex-wrap items-center justify-between gap-4">
              {hoveredBand ? (
                <>
                  <span className="font-mono font-semibold text-slate-900 dark:text-white">
                    {td.triggerLabel}: {formatPrice(hoveredBand.priceLevel)} ({formatPct(hoveredBand.pctFromMark, 1)})
                  </span>
                  <span className="text-slate-500 dark:text-slate-400">
                    {td.tierLabel}: <strong className="text-slate-900 dark:text-white">{hoveredBand.leverageTier}</strong>
                  </span>
                  <span className="font-mono font-bold text-amber-500">
                    {td.poolLabel}: {formatCompactUsd(Math.max(hoveredBand.longLiqUsd, hoveredBand.shortLiqUsd))} (
                    {hoveredBand.longLiqUsd > 0 ? td.longFlush : td.shortSqueeze})
                  </span>
                </>
              ) : (
                <span className="text-slate-500">{td.hoverBandPrompt}</span>
              )}
            </div>
          </div>

          {/* Searchable Top 100 24h Liquidations Ranking Table */}
          <div className="space-y-2.5">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h2 className="font-display text-sm font-bold text-slate-900 dark:text-white">
                {t.home.topPrefix} {assets.length} · {td.leaderboardTitle}
              </h2>
              <div className="relative">
                <Search className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={tableQuery}
                  onChange={(e) => setTableQuery(e.target.value)}
                  placeholder={td.searchCoinPlaceholder}
                  className="w-48 pl-8 pr-2.5 py-1 text-xs rounded border border-slate-200 dark:border-[#1B2436] bg-white dark:bg-[#0B0F19] text-slate-900 dark:text-white"
                />
              </div>
            </div>

            <div className="overflow-x-auto rounded-md border border-slate-200 dark:border-[#1B2436] bg-white dark:bg-[#0B0F19]">
              <table className="w-full text-left border-collapse text-xs">
                <thead>
                  <tr className="border-b border-slate-200 dark:border-[#1B2436] text-[11px] font-semibold text-slate-500 dark:text-slate-400 bg-slate-50 dark:bg-[#080B13]">
                    <th className="py-2 px-4">{td.colClickContract}</th>
                    <th className="py-2 px-4 text-right">{t.home.colPrice}</th>
                    <th className="py-2 px-4 text-right">{td.colTotalLiq}</th>
                    <th className="py-2 px-4 text-right">{td.colLongLiq}</th>
                    <th className="py-2 px-4 text-right">{td.colShortLiq}</th>
                    <th className="py-2 px-4 text-right">{td.colLiqOi}</th>
                    <th className="py-2 px-4 text-right">{td.colPage}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 dark:divide-[#151D2E] font-mono tabular-nums">
                  {[...filteredList]
                    .sort((a, b) => b.liq24hTotal - a.liq24hTotal)
                    .slice(0, 40)
                    .map((a) => (
                      <tr
                        key={a.symbol}
                        onClick={() => selectCoinHeatmap(a.symbol)}
                        className={`group hover:bg-slate-50 dark:hover:bg-[#111827] cursor-pointer ${
                          a.symbol === selectedSymbol ? 'bg-emerald-500/10' : ''
                        }`}
                      >
                        <td className="py-2 px-4 font-sans">
                          <div className="flex items-center gap-2">
                            <CoinLogo
                              symbol={a.symbol}
                              name={a.name}
                              imageUrl={a.imageUrl}
                              category={a.category}
                              size="xs"
                            />
                            <span className="font-display font-bold text-slate-900 dark:text-white">{a.symbol}</span>
                            <span className="text-slate-500">{a.name}</span>
                          </div>
                        </td>
                        <td className="py-2 px-4 text-right text-slate-800 dark:text-slate-200">{formatPrice(a.price)}</td>
                        <td className="py-2 px-4 text-right font-semibold text-amber-500">{formatCompactUsd(a.liq24hTotal)}</td>
                        <td className="py-2 px-4 text-right text-rose-500">{formatCompactUsd(a.liq24hLong)}</td>
                        <td className="py-2 px-4 text-right text-emerald-500">{formatCompactUsd(a.liq24hShort)}</td>
                        <td className="py-2 px-4 text-right text-slate-600 dark:text-slate-300">
                          {((a.liq24hTotal / Math.max(1, a.openInterest)) * 100).toFixed(2)}%
                        </td>
                        <td
                          className="py-2 px-4 text-right font-sans"
                          onClick={(e) => {
                            e.stopPropagation();
                            onNavigate(`/token/${a.symbol.toLowerCase()}`);
                          }}
                        >
                          <a
                            href={`/token/${a.symbol.toLowerCase()}`}
                            onClick={(e) => e.preventDefault()}
                            className="text-emerald-500 hover:underline font-semibold"
                          >
                            {td.heatmapLink}
                          </a>
                        </td>
                      </tr>
                    ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Dedicated Per-Coin Encyclopedia Profile ("About {Coin}") for GEO-SEO */}
          <section className="p-6 rounded-md border border-slate-200 dark:border-[#1B2436] bg-white dark:bg-[#0B0F19] space-y-4 animate-card-rise">
            <div className="flex items-center gap-3">
              <CoinLogo
                symbol={selectedAsset.symbol}
                name={selectedAsset.name}
                imageUrl={selectedAsset.imageUrl}
                category={selectedAsset.category}
                size="md"
              />
              <div>
                <h2 className="font-display text-base font-bold text-slate-900 dark:text-white">
                  {coinAbout.aboutHeading}
                </h2>
                <div className="text-xs text-slate-500 dark:text-slate-400">
                  {selectedAsset.chain} · {t.categories[selectedAsset.category]}
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <article className="p-4 rounded border border-slate-100 dark:border-[#151D2E] bg-slate-50/70 dark:bg-[#060810] space-y-1.5">
                <h3 className="text-xs font-semibold text-emerald-600 dark:text-emerald-400">
                  {coinAbout.overviewTitle}
                </h3>
                <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                  {coinAbout.overviewParagraph}
                </p>
              </article>

              <article className="p-4 rounded border border-slate-100 dark:border-[#151D2E] bg-slate-50/70 dark:bg-[#060810] space-y-1.5">
                <h3 className="text-xs font-semibold text-emerald-600 dark:text-emerald-400">
                  {coinAbout.microTitle}
                </h3>
                <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                  {coinAbout.microParagraph}
                </p>
              </article>

              <article className="p-4 rounded border border-slate-100 dark:border-[#151D2E] bg-slate-50/70 dark:bg-[#060810] space-y-1.5">
                <h3 className="text-xs font-semibold text-emerald-600 dark:text-emerald-400">
                  {coinAbout.metricsTitle}
                </h3>
                <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                  {coinAbout.metricsParagraph}
                </p>
              </article>
            </div>
          </section>

          {/* GEO-Optimized Pillar Explanation + Leverage Math + FAQ */}
          <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 pt-2">
            <div className="lg:col-span-7 p-6 rounded-md border border-slate-200 dark:border-[#1B2436] bg-white dark:bg-[#0B0F19] space-y-4">
              <h2 className="font-display text-base font-bold text-slate-900 dark:text-white">
                {td.pillarTitle}
              </h2>
              <p className="text-xs leading-6 text-slate-600 dark:text-slate-300">{td.pillarBody}</p>

              <h3 className="font-display text-sm font-bold text-slate-900 dark:text-white pt-1">
                {td.tierTableTitle}
              </h3>
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse text-xs">
                  <thead>
                    <tr className="border-b border-slate-200 dark:border-[#1B2436] text-[11px] text-slate-500">
                      <th className="py-1.5 pr-3">{td.colLeverage}</th>
                      <th className="py-1.5 px-3">{td.colDistance}</th>
                      <th className="py-1.5 pl-3">{td.colRole}</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 dark:divide-[#151D2E] font-mono text-[11px]">
                    <tr>
                      <td className="py-2 pr-3 font-bold text-amber-500">100x</td>
                      <td className="py-2 px-3">±0.85% – 0.95%</td>
                      <td className="py-2 pl-3 font-sans text-slate-600 dark:text-slate-400">{td.role100x}</td>
                    </tr>
                    <tr>
                      <td className="py-2 pr-3 font-bold text-emerald-500">50x</td>
                      <td className="py-2 px-3">±1.70% – 1.85%</td>
                      <td className="py-2 pl-3 font-sans text-slate-600 dark:text-slate-400">{td.role50x}</td>
                    </tr>
                    <tr>
                      <td className="py-2 pr-3 font-bold text-teal-400">25x</td>
                      <td className="py-2 px-3">±3.50% – 3.80%</td>
                      <td className="py-2 pl-3 font-sans text-slate-600 dark:text-slate-400">{td.role25x}</td>
                    </tr>
                    <tr>
                      <td className="py-2 pr-3 font-bold text-slate-400">10x</td>
                      <td className="py-2 px-3">±8.50% – 9.50%</td>
                      <td className="py-2 pl-3 font-sans text-slate-600 dark:text-slate-400">{td.role10x}</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>

            <div className="lg:col-span-5 p-6 rounded-md border border-slate-200 dark:border-[#1B2436] bg-white dark:bg-[#0B0F19] space-y-3">
              <h2 className="font-display text-base font-bold text-slate-900 dark:text-white">
                {symbolParam
                  ? `${selectedAsset.name} (${selectedAsset.symbol}) ${td.faqTitleCoinSuffix}`
                  : td.faqTitleGlobal}
              </h2>
              <div className="divide-y divide-slate-100 dark:divide-[#151D2E]">
                {activeFaqs.map((f, idx) => (
                  <div key={idx} className="py-3 first:pt-0 last:pb-0">
                    <h3 className="text-xs font-semibold text-slate-900 dark:text-white">{f.q}</h3>
                    <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-400">{f.a}</p>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* Direct SEO Crawl Grid for all 100+ Coin Liquidation Heatmap Pages */}
          <section className="p-5 rounded-md border border-slate-200 dark:border-[#1B2436] bg-white dark:bg-[#0B0F19] space-y-3">
            <div className="flex items-center justify-between">
              <h2 className="font-display text-sm font-bold text-slate-900 dark:text-white">
                {t.home.topPrefix} {assets.length} · {td.coinGridTitle}
              </h2>
              <span className="text-[11px] font-mono text-slate-500">/liquidation-heatmap/:coin</span>
            </div>
            <div className="grid grid-cols-3 sm:grid-cols-6 md:grid-cols-9 lg:grid-cols-12 gap-1.5">
              {assets.map((a) => {
                const isCurr = a.symbol === selectedSymbol;
                return (
                  <a
                    key={a.symbol}
                    href={`/liquidation-heatmap/${a.symbol.toLowerCase()}`}
                    onClick={(e) => {
                      e.preventDefault();
                      selectCoinHeatmap(a.symbol);
                    }}
                    className={`group inline-flex items-center gap-1.5 px-2 py-1 text-[11px] font-mono rounded border truncate transition-colors ${
                      isCurr
                        ? 'border-emerald-500 bg-emerald-500/15 text-emerald-500 font-semibold'
                        : 'border-slate-100 dark:border-[#151D2E] text-slate-600 dark:text-slate-400 hover:text-emerald-500'
                    }`}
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
                );
              })}
            </div>
          </section>
        </div>
      )}

      {/* TAB 2: FUNDING RATE MATRIX */}
      {activeTab === 'funding' && (
        <div className="space-y-4">
          <div className="flex justify-end">
            <div className="relative">
              <Search className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={tableQuery}
                onChange={(e) => setTableQuery(e.target.value)}
                placeholder={t.home.filterPlaceholder}
                className="w-48 pl-8 pr-2.5 py-1.5 text-xs rounded border border-slate-200 dark:border-[#1B2436] bg-white dark:bg-[#0B0F19] text-slate-900 dark:text-white"
              />
            </div>
          </div>

          <div className="overflow-x-auto rounded-md border border-slate-200 dark:border-[#1B2436] bg-white dark:bg-[#0B0F19]">
            <table className="w-full text-left border-collapse text-xs">
              <thead>
                <tr className="border-b border-slate-200 dark:border-[#1B2436] text-[11px] font-semibold text-slate-500 dark:text-slate-400 bg-slate-50 dark:bg-[#080B13]">
                  <th className="py-2 px-4">{td.colTicker}</th>
                  <th className="py-2 px-3 text-right">Binance</th>
                  <th className="py-2 px-3 text-right">Bybit</th>
                  <th className="py-2 px-3 text-right">OKX</th>
                  <th className="py-2 px-3 text-right">Bitget</th>
                  <th className="py-2 px-3 text-right">Hyperliquid</th>
                  <th className="py-2 px-4 text-right">{td.colCarryApr}</th>
                  <th className="py-2 px-4 text-right">{td.colVenueSpread}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-[#151D2E] font-mono tabular-nums">
                {fundingSpreads.slice(0, 50).map(({ asset, spread8h, bestApr }) => (
                  <tr
                    key={asset.symbol}
                    onClick={() => onNavigate(`/token/${asset.symbol.toLowerCase()}`)}
                    className="group hover:bg-slate-50 dark:hover:bg-[#111827] cursor-pointer"
                  >
                    <td className="py-2 px-4 font-sans">
                      <div className="flex items-center gap-2">
                        <CoinLogo
                          symbol={asset.symbol}
                          name={asset.name}
                          imageUrl={asset.imageUrl}
                          category={asset.category}
                          size="xs"
                        />
                        <span className="font-display font-bold text-slate-900 dark:text-white">{asset.symbol}</span>
                        <span className="text-slate-500 text-[11px]">{formatPrice(asset.price)}</span>
                      </div>
                    </td>
                    {asset.exchanges.map((ex) => (
                      <td
                        key={ex.exchange}
                        className={`py-2 px-3 text-right ${
                          ex.rate8h >= 0.025
                            ? 'text-amber-400 font-semibold'
                            : ex.rate8h >= 0
                            ? 'text-emerald-500'
                            : 'text-rose-500 font-semibold'
                        }`}
                      >
                        {formatFunding(ex.rate8h)}
                      </td>
                    ))}
                    <td className="py-2 px-4 text-right font-semibold text-slate-900 dark:text-white">
                      {bestApr.toFixed(1)}%
                    </td>
                    <td className="py-2 px-4 text-right text-emerald-500">
                      {formatFunding(spread8h)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* TAB 3: OPEN INTEREST */}
      {activeTab === 'open-interest' && (
        <div className="space-y-4">
          <div className="flex justify-end">
            <div className="relative">
              <Search className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={tableQuery}
                onChange={(e) => setTableQuery(e.target.value)}
                placeholder={t.home.filterPlaceholder}
                className="w-48 pl-8 pr-2.5 py-1.5 text-xs rounded border border-slate-200 dark:border-[#1B2436] bg-white dark:bg-[#0B0F19] text-slate-900 dark:text-white"
              />
            </div>
          </div>

          <div className="overflow-x-auto rounded-md border border-slate-200 dark:border-[#1B2436] bg-white dark:bg-[#0B0F19]">
            <table className="w-full text-left border-collapse text-xs">
              <thead>
                <tr className="border-b border-slate-200 dark:border-[#1B2436] text-[11px] font-semibold text-slate-500 dark:text-slate-400 bg-slate-50 dark:bg-[#080B13]">
                  <th className="py-2 px-4">{td.colAsset}</th>
                  <th className="py-2 px-4 text-right">{td.colTotalOi}</th>
                  <th className="py-2 px-4 text-right">{td.colOiDelta}</th>
                  <th className="py-2 px-4 text-right">{td.colOiMcap}</th>
                  <th className="py-2 px-4 text-right">{td.colLsRatio}</th>
                  <th className="py-2 px-4 w-56">{td.colBias}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-[#151D2E] font-mono tabular-nums">
                {[...filteredList]
                  .sort((a, b) => b.openInterest - a.openInterest)
                  .slice(0, 50)
                  .map((a) => {
                    const longPct = (a.longShortRatio / (1 + a.longShortRatio)) * 100;
                    const shortPct = 100 - longPct;
                    const oiMcap = (a.openInterest / Math.max(1, a.marketCap)) * 100;
                    return (
                      <tr
                        key={a.symbol}
                        onClick={() => onNavigate(`/token/${a.symbol.toLowerCase()}`)}
                        className="group hover:bg-slate-50 dark:hover:bg-[#111827] cursor-pointer"
                      >
                        <td className="py-2.5 px-4 font-sans">
                          <div className="flex items-center gap-2">
                            <CoinLogo
                              symbol={a.symbol}
                              name={a.name}
                              imageUrl={a.imageUrl}
                              category={a.category}
                              size="xs"
                            />
                            <span className="font-display font-bold text-slate-900 dark:text-white">{a.symbol}</span>
                            <span className="text-slate-500">{a.name}</span>
                          </div>
                        </td>
                        <td className="py-2.5 px-4 text-right font-semibold text-slate-900 dark:text-white">
                          {formatCompactUsd(a.openInterest)}
                        </td>
                        <td
                          className={`py-2.5 px-4 text-right font-semibold ${
                            a.oiChange24h >= 0 ? 'text-emerald-500' : 'text-rose-500'
                          }`}
                        >
                          {formatPct(a.oiChange24h)}
                        </td>
                        <td className="py-2.5 px-4 text-right text-slate-700 dark:text-slate-300">
                          {oiMcap.toFixed(2)}%
                        </td>
                        <td className="py-2.5 px-4 text-right font-semibold text-slate-900 dark:text-white">
                          {a.longShortRatio.toFixed(2)}
                        </td>
                        <td className="py-2.5 px-4">
                          <div className="flex items-center justify-between text-[10px] mb-1">
                            <span className="text-emerald-500">
                              {longPct.toFixed(1)}% {t.home.longLabel}
                            </span>
                            <span className="text-rose-500">
                              {shortPct.toFixed(1)}% {t.home.shortLabel}
                            </span>
                          </div>
                          <div className="h-1.5 w-full rounded-full bg-rose-500/80 overflow-hidden">
                            <div
                              className="h-full bg-emerald-500 transition-[width] duration-500"
                              style={{ width: `${longPct}%` }}
                            />
                          </div>
                        </td>
                      </tr>
                    );
                  })}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
};


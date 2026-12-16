import React, { useMemo, useState } from 'react';
import { ArrowUpRight, Star } from 'lucide-react';
import { CoinLogo } from '../components/CoinLogo';
import { LiquidationHeatmapCanvas } from '../components/LiquidationHeatmapCanvas';
import { LiveOrderflowLadder } from '../components/LiveOrderflowLadder';
import { PartnerPerksStrip } from '../components/PartnerPerksStrip';
import { buildCoinAboutContent, buildLocalizedTokenFaqs } from '../data/coinAbout';
import { getT } from '../i18n/translations';
import { Language, MarketAsset } from '../types/market';
import { annualizeFunding, formatCompactUsd, formatFunding, formatPct, formatPrice } from '../utils/format';

interface TokenDetailPageProps {
  symbolParam: string;
  assets: MarketAsset[];
  watchlist: string[];
  onToggleWatchlist: (symbol: string) => void;
  onNavigate: (path: string) => void;
  lang: Language;
}

export function buildTokenFaqs(asset: MarketAsset) {
  return buildLocalizedTokenFaqs(asset, 'en');
}

export const TokenDetailPage: React.FC<TokenDetailPageProps> = ({
  symbolParam,
  assets,
  watchlist,
  onToggleWatchlist,
  onNavigate,
  lang,
}) => {
  const asset = useMemo(
    () =>
      assets.find((a) => a.symbol.toLowerCase() === symbolParam.toLowerCase()) ??
      assets[0],
    [assets, symbolParam]
  );

  const [simLev, setSimLev] = useState(10);
  const [simSide, setSimSide] = useState<'long' | 'short'>('long');
  const [targetMcapSymbol, setTargetMcapSymbol] = useState('DOGE');

  const t = getT(lang);
  const td = t.tokenDetail;
  const isFav = watchlist.includes(asset.symbol);
  const pos24 = asset.change24h >= 0;

  const targetAsset = assets.find((a) => a.symbol === targetMcapSymbol) ?? assets[3] ?? assets[0];
  const mcapMultiple = targetAsset.marketCap / Math.max(1, asset.marketCap);
  const projectedPrice = asset.price * mcapMultiple;

  const quickLiq =
    simSide === 'long'
      ? asset.price * (1 - 1 / simLev + 0.005)
      : asset.price * (1 + 1 / simLev - 0.005);

  const tokenFaqs = useMemo(() => buildLocalizedTokenFaqs(asset, lang), [asset, lang]);
  const coinAbout = useMemo(() => buildCoinAboutContent(asset, lang), [asset, lang]);
  const oiMcapPct = ((asset.openInterest / Math.max(1, asset.marketCap)) * 100).toFixed(2);

  return (
    <div className="space-y-6">
      {/* Breadcrumb & Token Header */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
            <button type="button" onClick={() => onNavigate('/')} className="hover:text-emerald-500 cursor-pointer">
              {td.marketsCrumb}
            </button>
            <span>/</span>
            <button
              type="button"
              onClick={() => onNavigate('/liquidation-heatmap')}
              className="hover:text-emerald-500 cursor-pointer"
            >
              {t.nav.liqHeatmap}
            </button>
            <span>/</span>
            <span>{asset.symbol}</span>
          </div>

          <div className="mt-2 flex flex-wrap items-center gap-3">
            <CoinLogo
              symbol={asset.symbol}
              name={asset.name}
              imageUrl={asset.imageUrl}
              category={asset.category}
              size="lg"
            />
            <h1 className="font-display text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white">
              {asset.name} ({asset.symbol}) {td.titleSuffix}
            </h1>
            <span className="font-mono tabular-nums text-xl font-bold text-slate-900 dark:text-white">
              {formatPrice(asset.price)}
            </span>
            <span
              className={`font-mono tabular-nums text-sm font-semibold ${
                pos24 ? 'text-emerald-500' : 'text-rose-500'
              }`}
            >
              {formatPct(asset.change24h)} (24h)
            </span>
          </div>
          <div className="mt-1.5 text-xs text-slate-500 dark:text-slate-400">
            {asset.chain} · {t.categories[asset.category]} · {td.telemetryTag}
            {asset.contractAddress && (
              <span className="ml-2 font-mono text-slate-400">· {asset.contractAddress.slice(0, 14)}...</span>
            )}
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => onToggleWatchlist(asset.symbol)}
            className={`inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold rounded border transition-colors cursor-pointer ${
              isFav
                ? 'border-amber-500/60 bg-amber-500/10 text-amber-500'
                : 'border-slate-200 dark:border-[#1B2436] bg-white dark:bg-[#0B0F19] text-slate-700 dark:text-slate-200'
            }`}
          >
            <Star className="w-3.5 h-3.5" fill={isFav ? 'currentColor' : 'none'} />
            {isFav ? td.watchlisted : td.addWatchlist}
          </button>

          <button
            type="button"
            onClick={() => onNavigate(`/liquidation-heatmap/${asset.symbol.toLowerCase()}`)}
            className="px-4 py-2 text-xs font-semibold rounded border border-emerald-500/40 bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-600 dark:text-emerald-400 transition-colors cursor-pointer"
          >
            {asset.symbol} · {td.fullLiqMap}
          </button>

          <button
            type="button"
            onClick={() => onNavigate(`/tools/token-safety-checklist?q=${encodeURIComponent(asset.symbol)}`)}
            className="px-4 py-2 text-xs font-semibold rounded bg-emerald-600 hover:bg-emerald-500 text-white cursor-pointer"
          >
            {td.auditDex}
          </button>
        </div>
      </div>

      {/* 4-Metric Key Derivatives Strip */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        <StatCard
          label={td.statMcapFdv}
          primary={formatCompactUsd(asset.marketCap)}
          sub={`FDV ${formatCompactUsd(asset.fdv)}`}
        />
        <StatCard
          label={td.statOi}
          primary={formatCompactUsd(asset.openInterest)}
          sub={`OI/MCap ${oiMcapPct}% · 24h ${formatPct(asset.oiChange24h)}`}
        />
        <StatCard
          label={td.statFunding}
          primary={formatFunding(asset.fundingRate8h)}
          sub={`${t.hero.kpiApr} ${annualizeFunding(asset.fundingRate8h).toFixed(1)}%`}
        />
        <StatCard
          label={td.statLiq}
          primary={formatCompactUsd(asset.liq24hTotal)}
          sub={`${t.home.longLabel.slice(0, 1)} ${formatCompactUsd(asset.liq24hLong)} · ${t.home.shortLabel.slice(0, 1)} ${formatCompactUsd(asset.liq24hShort)}`}
        />
      </div>

      {/* Dedicated Live 2D Liquidation Heatmap + Orderbook Depth Ladder */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-4 items-stretch">
        <div className="xl:col-span-9">
          <LiquidationHeatmapCanvas
            assets={assets}
            selectedSymbol={asset.symbol}
            onSelectSymbol={(sym) => onNavigate(`/token/${sym.toLowerCase()}`)}
            lang={lang}
            height={460}
          />
        </div>
        <div className="xl:col-span-3 flex flex-col justify-between gap-3">
          <LiveOrderflowLadder asset={asset} lang={lang} />
          <div className="p-3.5 rounded-md border border-slate-200 dark:border-[#1B2436] bg-white dark:bg-[#0B0F19] space-y-2 text-xs font-mono tabular-nums">
            <div className="flex justify-between">
              <span className="text-slate-500 font-sans">{td.vol24h}</span>
              <span className="font-semibold text-slate-900 dark:text-white">{formatCompactUsd(asset.volume24h)}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-500 font-sans">{td.lsRatio}</span>
              <span className="font-semibold text-emerald-500">{asset.longShortRatio.toFixed(2)}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-500 font-sans">{td.perf7d}</span>
              <span className={asset.change7d >= 0 ? 'text-emerald-500 font-semibold' : 'text-rose-500 font-semibold'}>
                {formatPct(asset.change7d)}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Authoritative Encyclopedic "About {Coin} ({Symbol})" GEO-SEO Section */}
      <section className="p-5 sm:p-6 rounded-md border border-slate-200 dark:border-[#1B2436] bg-white dark:bg-[#0B0F19] space-y-4 animate-card-rise">
        <div className="flex items-center gap-3">
          <CoinLogo
            symbol={asset.symbol}
            name={asset.name}
            imageUrl={asset.imageUrl}
            category={asset.category}
            size="md"
          />
          <div>
            <h2 className="font-display text-base font-bold text-slate-900 dark:text-white">
              {coinAbout.aboutHeading}
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              {asset.chain} · {t.categories[asset.category]}
            </p>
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

      {/* Exchange Venue Breakdown + Quick Liquidation / Market Cap Simulator */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        <div className="lg:col-span-7 p-5 rounded-md border border-slate-200 dark:border-[#1B2436] bg-white dark:bg-[#0B0F19] space-y-4">
          <h2 className="font-display text-sm font-bold text-slate-900 dark:text-white">
            {asset.symbol} · {td.marketStructureTitle}
          </h2>

          <div className="overflow-x-auto pt-1">
            <table className="w-full text-left border-collapse text-xs">
              <thead>
                <tr className="border-b border-slate-200 dark:border-[#1B2436] text-[11px] font-semibold text-slate-500">
                  <th className="py-2 pr-3">{td.colExchange}</th>
                  <th className="py-2 px-3 text-right">{td.colOi}</th>
                  <th className="py-2 px-3 text-right">{td.colFunding}</th>
                  <th className="py-2 px-3 text-right">{td.colApr}</th>
                  <th className="py-2 pl-3 text-right">{td.colLongPct}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-[#151D2E] font-mono tabular-nums">
                {asset.exchanges.map((ex) => (
                  <tr key={ex.exchange}>
                    <td className="py-2 pr-3 font-sans font-semibold text-slate-900 dark:text-white">
                      {ex.exchange}
                    </td>
                    <td className="py-2 px-3 text-right text-slate-800 dark:text-slate-200">
                      {formatCompactUsd(ex.openInterestUsd)}
                    </td>
                    <td
                      className={`py-2 px-3 text-right font-semibold ${
                        ex.rate8h >= 0 ? 'text-emerald-500' : 'text-rose-500'
                      }`}
                    >
                      {formatFunding(ex.rate8h)}
                    </td>
                    <td className="py-2 px-3 text-right text-slate-600 dark:text-slate-300">
                      {annualizeFunding(ex.rate8h).toFixed(1)}%
                    </td>
                    <td className="py-2 pl-3 text-right text-slate-700 dark:text-slate-300">
                      {ex.longRatio.toFixed(1)}%
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="lg:col-span-5 p-5 rounded-md border border-slate-200 dark:border-[#1B2436] bg-white dark:bg-[#0B0F19] space-y-5">
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <h2 className="font-display text-sm font-bold text-slate-900 dark:text-white">
                {asset.symbol} · {td.quickLiqTitle}
              </h2>
              <div className="flex rounded bg-slate-100 dark:bg-[#060810] p-0.5 text-[11px]">
                <button
                  type="button"
                  onClick={() => setSimSide('long')}
                  className={`px-2.5 py-0.5 rounded font-semibold cursor-pointer ${
                    simSide === 'long' ? 'bg-emerald-600 text-white' : 'text-slate-500'
                  }`}
                >
                  {td.longBtn}
                </button>
                <button
                  type="button"
                  onClick={() => setSimSide('short')}
                  className={`px-2.5 py-0.5 rounded font-semibold cursor-pointer ${
                    simSide === 'short' ? 'bg-rose-600 text-white' : 'text-slate-500'
                  }`}
                >
                  {td.shortBtn}
                </button>
              </div>
            </div>

            <div>
              <div className="flex justify-between text-xs mb-1">
                <span className="text-slate-500">{td.leverageLabel}</span>
                <span className="font-mono font-bold text-emerald-500">{simLev}x</span>
              </div>
              <input
                type="range"
                min={2}
                max={50}
                value={simLev}
                onChange={(e) => setSimLev(Number(e.target.value))}
                className="w-full accent-emerald-500 cursor-pointer"
              />
            </div>

            <div className="p-3 rounded bg-slate-50 dark:bg-[#060810] border border-slate-200 dark:border-[#1B2436] flex items-center justify-between text-xs font-mono">
              <span className="text-slate-500 font-sans">{td.isolatedLiqPrice}</span>
              <span className="font-bold text-rose-500">{formatPrice(quickLiq)}</span>
            </div>
          </div>

          <div className="pt-4 border-t border-slate-100 dark:border-[#151D2E] space-y-3">
            <h3 className="font-display text-sm font-bold text-slate-900 dark:text-white">
              {asset.symbol} · {td.targetMcapTitle}
            </h3>
            <select
              value={targetAsset.symbol}
              onChange={(e) => setTargetMcapSymbol(e.target.value)}
              className="w-full px-3 py-2 text-xs font-mono rounded border border-slate-200 dark:border-[#1B2436] bg-slate-50 dark:bg-[#060810] text-slate-900 dark:text-white"
            >
              {assets.slice(0, 30).map((a) => (
                <option key={a.symbol} value={a.symbol}>
                  {a.symbol} MCap ({formatCompactUsd(a.marketCap)})
                </option>
              ))}
            </select>
            <div className="p-3 rounded bg-slate-50 dark:bg-[#060810] border border-slate-200 dark:border-[#1B2436] flex items-center justify-between text-xs font-mono">
              <span className="text-slate-500 font-sans">{td.projectedPrice}</span>
              <span className="font-bold text-emerald-500">
                {formatPrice(projectedPrice)} ({mcapMultiple.toFixed(2)}x)
              </span>
            </div>

            <button
              type="button"
              onClick={() => onNavigate('/tools/market-cap-comparator')}
              className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-500 hover:underline cursor-pointer"
            >
              {td.openMcapSim} <ArrowUpRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>

      {/* Programmatic GEO FAQ Block */}
      <section className="p-5 rounded-md border border-slate-200 dark:border-[#1B2436] bg-white dark:bg-[#0B0F19] space-y-3">
        <h2 className="font-display text-sm font-bold text-slate-900 dark:text-white">
          {asset.name} ({asset.symbol}) {td.faqTitleSuffix}
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {tokenFaqs.map((f, idx) => (
            <div
              key={idx}
              className="hover-lift p-3.5 rounded border border-slate-100 dark:border-[#151D2E] bg-slate-50/70 dark:bg-[#060810]"
            >
              <h3 className="text-xs font-semibold text-slate-900 dark:text-white">{f.q}</h3>
              <p className="mt-1.5 text-xs leading-relaxed text-slate-600 dark:text-slate-400">{f.a}</p>
            </div>
          ))}
        </div>
      </section>

      <PartnerPerksStrip contextLabel={`Trade ${asset.symbol} Perpetuals With Verified Fee & Eval Discounts`} />
    </div>
  );
};

const StatCard: React.FC<{ label: string; primary: string; sub: string }> = ({ label, primary, sub }) => (
  <div className="hover-lift p-3.5 rounded-md border border-slate-200 dark:border-[#1B2436] bg-white dark:bg-[#0B0F19] animate-card-rise">
    <div className="text-[11px] text-slate-500 dark:text-slate-400">{label}</div>
    <div className="mt-1 font-mono tabular-nums text-lg font-bold text-slate-900 dark:text-white">{primary}</div>
    <div className="mt-0.5 font-mono tabular-nums text-[11px] text-slate-500 dark:text-slate-400">{sub}</div>
  </div>
);


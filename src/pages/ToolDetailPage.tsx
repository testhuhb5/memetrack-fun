import React, { useEffect, useMemo, useState } from 'react';
import { Plus, Trash2 } from 'lucide-react';
import { CoinLogo } from '../components/CoinLogo';
import { TOOLS_CATALOG } from '../data/contentHub';
import { getLocalizedTool } from '../i18n/catalogI18n';
import { getT } from '../i18n/translations';
import { searchDexPairs } from '../services/marketApi';
import { DexPair, Language, MarketAsset } from '../types/market';
import { formatCompactUsd, formatPct, formatPrice } from '../utils/format';

interface ToolDetailPageProps {
  slug: string;
  assets: MarketAsset[];
  onNavigate: (path: string) => void;
  lang: Language;
  initialQueryParam?: string;
}

export const ToolDetailPage: React.FC<ToolDetailPageProps> = ({
  slug,
  assets,
  onNavigate,
  lang,
  initialQueryParam,
}) => {
  const t = getT(lang);
  const tool = TOOLS_CATALOG.find((item) => item.slug === slug) ?? TOOLS_CATALOG[0];
  const locTool = getLocalizedTool(tool, lang);

  return (
    <div className="space-y-8">
      {/* Header + Tool Switcher Pills */}
      <div className="space-y-4">
        <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
          <button type="button" onClick={() => onNavigate('/tools')} className="hover:text-emerald-500 cursor-pointer">
            {t.tools.toolsCrumb}
          </button>
          <span>/</span>
          <span>{locTool.category}</span>
        </div>

        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
          <div>
            <h1 className="font-display text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white">
              {locTool.title}
            </h1>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-400 max-w-3xl">
              {locTool.description}
            </p>
          </div>
          <div className="px-3 py-1.5 rounded-md border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0F1623] font-mono text-xs text-emerald-600 dark:text-emerald-400 self-start">
            {tool.formulaLabel}
          </div>
        </div>

        {/* Quick Tool Switcher */}
        <div className="flex flex-wrap gap-1.5 pt-2">
          {TOOLS_CATALOG.map((item) => {
            const locItem = getLocalizedTool(item, lang);
            return (
              <button
                key={item.slug}
                type="button"
                onClick={() => onNavigate(`/tools/${item.slug}`)}
                className={`px-3 py-1.5 text-xs font-medium rounded-md border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  item.slug === tool.slug
                    ? 'border-emerald-500 bg-emerald-600 text-white'
                    : 'border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0F1623] text-slate-700 dark:text-slate-300 hover:border-slate-400'
                }`}
              >
                {locItem.shortTitle}
              </button>
            );
          })}
        </div>
      </div>

      {/* Render Active Tool */}
      {tool.slug === 'liquidation-calculator' && <LiquidationCalc assets={assets} lang={lang} />}
      {tool.slug === 'position-size-calculator' && <PositionSizeCalc lang={lang} />}
      {tool.slug === 'pnl-calculator' && <PnlCalc lang={lang} />}
      {tool.slug === 'market-cap-comparator' && <MarketCapComparator assets={assets} lang={lang} />}
      {tool.slug === 'dca-calculator' && <DcaCalc lang={lang} />}
      {tool.slug === 'funding-fee-calculator' && <FundingFeeCalc lang={lang} />}
      {tool.slug === 'impermanent-loss-calculator' && <ImpermanentLossCalc lang={lang} />}
      {tool.slug === 'token-safety-checklist' && <DexAuditor initialQuery={initialQueryParam} lang={lang} />}
    </div>
  );
};

/* 1. LIQUIDATION CALCULATOR */
const LiquidationCalc: React.FC<{ assets: MarketAsset[]; lang: Language }> = ({ assets, lang }) => {
  const t = getT(lang);
  const [side, setSide] = useState<'long' | 'short'>('long');
  const [mode, setMode] = useState<'isolated' | 'cross'>('isolated');
  const [leverage, setLeverage] = useState(10);
  const [entry, setEntry] = useState(2.48);
  const [qty, setQty] = useState(1000);
  const [walletBalance, setWalletBalance] = useState(500);
  const [mmr, setMmr] = useState(0.5);

  const notional = entry * qty;
  const initialMargin = notional / Math.max(1, leverage);
  const mmrDecimal = mmr / 100;

  let liqPrice = 0;
  if (mode === 'isolated') {
    liqPrice =
      side === 'long'
        ? entry * (1 - 1 / leverage + mmrDecimal)
        : entry * (1 + 1 / leverage - mmrDecimal);
  } else {
    const effectiveBuffer = Math.max(initialMargin, walletBalance) / Math.max(1e-9, notional);
    liqPrice =
      side === 'long'
        ? entry * (1 - effectiveBuffer + mmrDecimal)
        : entry * (1 + effectiveBuffer - mmrDecimal);
  }
  liqPrice = Math.max(0, liqPrice);
  const distPct = entry > 0 ? ((liqPrice - entry) / entry) * 100 : 0;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
      <div className="lg:col-span-7 p-6 rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0F1623] space-y-5">
        <div className="flex flex-wrap gap-2">
          {assets.slice(0, 8).map((a) => (
            <button
              key={a.symbol}
              type="button"
              onClick={() => setEntry(a.price)}
              className="inline-flex items-center gap-1.5 px-2.5 py-1 text-xs font-mono rounded border border-slate-200 dark:border-slate-700 hover:border-emerald-500 text-slate-700 dark:text-slate-200 cursor-pointer transition-colors"
            >
              <CoinLogo
                symbol={a.symbol}
                name={a.name}
                imageUrl={a.imageUrl}
                category={a.category}
                size="xs"
              />
              <span>
                {a.symbol} ({formatPrice(a.price)})
              </span>
            </button>
          ))}
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div className="flex rounded-md p-1 bg-slate-100 dark:bg-slate-800">
            <button
              type="button"
              onClick={() => setSide('long')}
              className={`flex-1 py-2 text-xs font-semibold rounded cursor-pointer ${
                side === 'long' ? 'bg-emerald-600 text-white' : 'text-slate-600 dark:text-slate-300'
              }`}
            >
              {t.tools.sideLong}
            </button>
            <button
              type="button"
              onClick={() => setSide('short')}
              className={`flex-1 py-2 text-xs font-semibold rounded cursor-pointer ${
                side === 'short' ? 'bg-rose-600 text-white' : 'text-slate-600 dark:text-slate-300'
              }`}
            >
              {t.tools.sideShort}
            </button>
          </div>
          <div className="flex rounded-md p-1 bg-slate-100 dark:bg-slate-800">
            <button
              type="button"
              onClick={() => setMode('isolated')}
              className={`flex-1 py-2 text-xs font-semibold rounded cursor-pointer ${
                mode === 'isolated'
                  ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-white'
                  : 'text-slate-600 dark:text-slate-300'
              }`}
            >
              {t.tools.modeIsolated}
            </button>
            <button
              type="button"
              onClick={() => setMode('cross')}
              className={`flex-1 py-2 text-xs font-semibold rounded cursor-pointer ${
                mode === 'cross'
                  ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-white'
                  : 'text-slate-600 dark:text-slate-300'
              }`}
            >
              {t.tools.modeCross}
            </button>
          </div>
        </div>

        <div>
          <div className="flex justify-between text-xs mb-1.5">
            <span className="text-slate-500 dark:text-slate-400">{t.tools.leverageLabel}</span>
            <span className="font-mono font-bold text-emerald-500">{leverage}x</span>
          </div>
          <input
            type="range"
            min={1}
            max={125}
            value={leverage}
            onChange={(e) => setLeverage(Number(e.target.value))}
            className="w-full accent-emerald-500 cursor-pointer"
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <Field label={t.tools.entryPriceUsd} value={entry} onChange={setEntry} step="any" />
          <Field label={t.tools.contractQty} value={qty} onChange={setQty} step="any" />
          {mode === 'cross' && (
            <Field label={t.tools.crossMarginUsd} value={walletBalance} onChange={setWalletBalance} />
          )}
          <Field label={t.tools.mmrPct} value={mmr} onChange={setMmr} step="0.1" />
        </div>
      </div>

      <div className="lg:col-span-5 p-6 rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0F1623] flex flex-col justify-between gap-6 animate-card-rise">
        <div className="space-y-4">
          <div className="text-xs font-semibold text-slate-500 dark:text-slate-400">
            {t.tools.estLiqPrice}
          </div>
          <div className="font-mono tabular-nums text-3xl sm:text-4xl font-bold text-rose-500">
            {formatPrice(liqPrice)}
          </div>
          <div className="text-xs font-mono tabular-nums text-slate-600 dark:text-slate-400">
            {t.tools.distFromEntry}: <strong className="text-slate-900 dark:text-white">{formatPct(distPct)}</strong>
          </div>
        </div>

        <div className="space-y-3 pt-4 border-t border-slate-100 dark:border-slate-800 text-xs font-mono tabular-nums">
          <Row label={t.tools.posNotional} value={formatCompactUsd(notional)} />
          <Row label={t.tools.initMarginReq} value={formatCompactUsd(initialMargin)} />
          <Row label={t.tools.maintMargin} value={formatCompactUsd(notional * mmrDecimal)} />
          <Row
            label={t.tools.marginMode}
            value={`${mode === 'isolated' ? t.tools.modeIsolated : t.tools.modeCross} · ${
              side === 'long' ? t.tools.sideLong : t.tools.sideShort
            }`}
          />
        </div>
      </div>
    </div>
  );
};

/* 2. POSITION SIZE CALCULATOR */
const PositionSizeCalc: React.FC<{ lang: Language }> = ({ lang }) => {
  const t = getT(lang);
  const [equity, setEquity] = useState(10000);
  const [riskPct, setRiskPct] = useState(1.5);
  const [entry, setEntry] = useState(1.18);
  const [stopLoss, setStopLoss] = useState(1.09);
  const [takeProfit, setTakeProfit] = useState(1.45);

  const riskUsd = equity * (riskPct / 100);
  const stopDist = Math.abs(entry - stopLoss);
  const stopDistPct = entry > 0 ? (stopDist / entry) * 100 : 0;
  const tokenQty = stopDist > 0 ? riskUsd / stopDist : 0;
  const notionalUsd = tokenQty * entry;
  const targetProfit = Math.abs(takeProfit - entry) * tokenQty;
  const rrRatio = riskUsd > 0 ? targetProfit / riskUsd : 0;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
      <div className="lg:col-span-7 p-6 rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0F1623] grid grid-cols-1 sm:grid-cols-2 gap-4">
        <Field label={t.tools.equityUsd} value={equity} onChange={setEquity} />
        <Field label={t.tools.riskPerTrade} value={riskPct} onChange={setRiskPct} step="0.1" />
        <Field label={t.tools.entryPriceUsd} value={entry} onChange={setEntry} step="any" />
        <Field label={t.tools.stopLossUsd} value={stopLoss} onChange={setStopLoss} step="any" />
        <Field label={t.tools.takeProfitUsd} value={takeProfit} onChange={setTakeProfit} step="any" />
      </div>

      <div className="lg:col-span-5 p-6 rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0F1623] space-y-4 animate-card-rise">
        <div>
          <div className="text-xs text-slate-500 dark:text-slate-400">{t.tools.optimalPosSize}</div>
          <div className="mt-1 font-mono tabular-nums text-3xl font-bold text-emerald-500">
            {formatCompactUsd(notionalUsd)}
          </div>
        </div>
        <div className="space-y-3 pt-4 border-t border-slate-100 dark:border-slate-800 text-xs font-mono tabular-nums">
          <Row label={t.tools.tokenQty} value={tokenQty.toLocaleString('en-US', { maximumFractionDigits: 2 })} />
          <Row label={t.tools.maxRiskAtSl} value={`-$${riskUsd.toFixed(2)} (${riskPct}%)`} />
          <Row label={t.tools.slDistance} value={`${stopDistPct.toFixed(2)}%`} />
          <Row label={t.tools.projProfitTp} value={`+$${targetProfit.toFixed(2)}`} />
          <Row label={t.tools.rrRatio} value={`1 : ${rrRatio.toFixed(2)}`} />
        </div>
      </div>
    </div>
  );
};

/* 3. PNL & ROE CALCULATOR */
const PnlCalc: React.FC<{ lang: Language }> = ({ lang }) => {
  const t = getT(lang);
  const [side, setSide] = useState<'long' | 'short'>('long');
  const [entry, setEntry] = useState(194.65);
  const [exit, setExit] = useState(218.0);
  const [margin, setMargin] = useState(1000);
  const [leverage, setLeverage] = useState(5);
  const [feeRate, setFeeRate] = useState(0.05);

  const notional = margin * leverage;
  const qty = entry > 0 ? notional / entry : 0;
  const grossPnl = side === 'long' ? (exit - entry) * qty : (entry - exit) * qty;
  const fees = (notional + qty * exit) * (feeRate / 100);
  const netPnl = grossPnl - fees;
  const roe = margin > 0 ? (netPnl / margin) * 100 : 0;
  const breakEven =
    side === 'long'
      ? entry * (1 + (feeRate * 2) / 100)
      : entry * (1 - (feeRate * 2) / 100);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
      <div className="lg:col-span-7 p-6 rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0F1623] space-y-4">
        <div className="flex rounded-md p-1 bg-slate-100 dark:bg-slate-800 max-w-xs">
          <button
            type="button"
            onClick={() => setSide('long')}
            className={`flex-1 py-2 text-xs font-semibold rounded cursor-pointer ${
              side === 'long' ? 'bg-emerald-600 text-white' : 'text-slate-600 dark:text-slate-300'
            }`}
          >
            {t.tools.sideLong}
          </button>
          <button
            type="button"
            onClick={() => setSide('short')}
            className={`flex-1 py-2 text-xs font-semibold rounded cursor-pointer ${
              side === 'short' ? 'bg-rose-600 text-white' : 'text-slate-600 dark:text-slate-300'
            }`}
          >
            {t.tools.sideShort}
          </button>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <Field label={t.tools.entryPriceUsd} value={entry} onChange={setEntry} step="any" />
          <Field label={t.tools.exitPriceUsd} value={exit} onChange={setExit} step="any" />
          <Field label={t.tools.initMarginUsd} value={margin} onChange={setMargin} />
          <Field label={t.tools.leverageX} value={leverage} onChange={setLeverage} />
          <Field label={t.tools.feePerSide} value={feeRate} onChange={setFeeRate} step="0.01" />
        </div>
      </div>

      <div className="lg:col-span-5 p-6 rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0F1623] space-y-4 animate-card-rise">
        <div>
          <div className="text-xs text-slate-500 dark:text-slate-400">{t.tools.netRealizedPnl}</div>
          <div
            className={`mt-1 font-mono tabular-nums text-3xl font-bold ${
              netPnl >= 0 ? 'text-emerald-500' : 'text-rose-500'
            }`}
          >
            {netPnl >= 0 ? '+' : '-'}${Math.abs(netPnl).toFixed(2)} ({formatPct(roe)})
          </div>
        </div>
        <div className="space-y-3 pt-4 border-t border-slate-100 dark:border-slate-800 text-xs font-mono tabular-nums">
          <Row label={t.tools.posNotional} value={formatCompactUsd(notional)} />
          <Row label={t.tools.grossPnl} value={`$${grossPnl.toFixed(2)}`} />
          <Row label={t.tools.totalFees} value={`-$${fees.toFixed(2)}`} />
          <Row label={t.tools.breakEvenExit} value={formatPrice(breakEven)} />
        </div>
      </div>
    </div>
  );
};

/* 4. MARKET CAP COMPARATOR */
const MarketCapComparator: React.FC<{ assets: MarketAsset[]; lang: Language }> = ({ assets, lang }) => {
  const t = getT(lang);
  const [baseSym, setBaseSym] = useState('PEPE');
  const [targetSym, setTargetSym] = useState('DOGE');
  const [investmentUsd, setInvestmentUsd] = useState(1000);

  const base = assets.find((a) => a.symbol === baseSym) ?? assets[4] ?? assets[0];
  const target = assets.find((a) => a.symbol === targetSym) ?? assets[3] ?? assets[0];

  const multiple = target.marketCap / Math.max(1, base.marketCap);
  const projectedPrice = base.price * multiple;
  const projectedValue = investmentUsd * multiple;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
      <div className="lg:col-span-7 p-6 rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0F1623] space-y-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="flex items-center gap-1.5 text-xs font-medium text-slate-600 dark:text-slate-400 mb-1.5">
              <CoinLogo
                symbol={base.symbol}
                name={base.name}
                imageUrl={base.imageUrl}
                category={base.category}
                size="xs"
              />
              <span>{t.tools.tokenToSim}</span>
            </label>
            <select
              value={base.symbol}
              onChange={(e) => setBaseSym(e.target.value)}
              className="w-full px-3 py-2 text-xs font-mono rounded-md border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-slate-900 dark:text-white"
            >
              {assets.map((a) => (
                <option key={a.symbol} value={a.symbol}>
                  {a.symbol} — {a.name} ({formatCompactUsd(a.marketCap)})
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className="flex items-center gap-1.5 text-xs font-medium text-slate-600 dark:text-slate-400 mb-1.5">
              <CoinLogo
                symbol={target.symbol}
                name={target.name}
                imageUrl={target.imageUrl}
                category={target.category}
                size="xs"
              />
              <span>{t.tools.targetMcapBench}</span>
            </label>
            <select
              value={target.symbol}
              onChange={(e) => setTargetSym(e.target.value)}
              className="w-full px-3 py-2 text-xs font-mono rounded-md border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-slate-900 dark:text-white"
            >
              {assets.map((a) => (
                <option key={a.symbol} value={a.symbol}>
                  {a.symbol} — {a.name} ({formatCompactUsd(a.marketCap)})
                </option>
              ))}
            </select>
          </div>
        </div>
        <Field label={t.tools.simPosSize} value={investmentUsd} onChange={setInvestmentUsd} />
      </div>

      <div className="lg:col-span-5 p-6 rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0F1623] space-y-4 animate-card-rise">
        <div>
          <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
            <CoinLogo
              symbol={base.symbol}
              name={base.name}
              imageUrl={base.imageUrl}
              category={base.category}
              size="xs"
            />
            <span>
              {t.tools.priceAtTarget.replace('{base}', base.symbol).replace('{target}', target.symbol)}
            </span>
          </div>
          <div className="mt-1 flex items-baseline gap-3 font-mono tabular-nums">
            <span className="text-3xl font-bold text-slate-900 dark:text-white">
              {formatPrice(projectedPrice)}
            </span>
            <span className={`text-sm font-bold ${multiple >= 1 ? 'text-emerald-500' : 'text-rose-500'}`}>
              {multiple.toFixed(2)}x
            </span>
          </div>
        </div>
        <div className="space-y-3 pt-4 border-t border-slate-100 dark:border-slate-800 text-xs font-mono tabular-nums">
          <Row label={`${base.symbol} ${t.tools.currentMcap}`} value={formatCompactUsd(base.marketCap)} />
          <Row label={`${target.symbol} ${t.tools.targetMcap}`} value={formatCompactUsd(target.marketCap)} />
          <Row label={`$${investmentUsd.toLocaleString()} ${t.tools.worthLabel}`} value={formatCompactUsd(projectedValue)} />
        </div>
      </div>
    </div>
  );
};

/* 5. DCA AVERAGE ENTRY CALCULATOR */
const DcaCalc: React.FC<{ lang: Language }> = ({ lang }) => {
  const t = getT(lang);
  const [tranches, setTranches] = useState([
    { price: 2.8, usd: 1000 },
    { price: 2.35, usd: 1500 },
    { price: 1.95, usd: 2500 },
  ]);
  const [currentPrice, setCurrentPrice] = useState(2.15);

  const totals = useMemo(() => {
    const totalUsd = tranches.reduce((s, item) => s + (item.usd || 0), 0);
    const totalTokens = tranches.reduce((s, item) => s + (item.price > 0 ? item.usd / item.price : 0), 0);
    const avgPrice = totalTokens > 0 ? totalUsd / totalTokens : 0;
    const currentValue = totalTokens * currentPrice;
    const pnl = currentValue - totalUsd;
    const recoveryPct = currentPrice > 0 && avgPrice > currentPrice ? ((avgPrice - currentPrice) / currentPrice) * 100 : 0;
    return { totalUsd, totalTokens, avgPrice, currentValue, pnl, recoveryPct };
  }, [tranches, currentPrice]);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
      <div className="lg:col-span-7 p-6 rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0F1623] space-y-4">
        <div className="flex items-center justify-between">
          <span className="text-xs font-semibold text-slate-700 dark:text-slate-300">{t.tools.buyTranches}</span>
          <button
            type="button"
            onClick={() => setTranches([...tranches, { price: 1.8, usd: 1000 }])}
            className="inline-flex items-center gap-1 px-3 py-1.5 text-xs font-semibold rounded bg-emerald-600 text-white hover:bg-emerald-500 cursor-pointer"
          >
            <Plus className="w-3.5 h-3.5" /> {t.tools.addOrder}
          </button>
        </div>
        <div className="space-y-3">
          {tranches.map((item, i) => (
            <div key={i} className="grid grid-cols-12 gap-3 items-end">
              <div className="col-span-5">
                <Field
                  label={`${t.tools.orderPricePrefix}${i + 1}`}
                  value={item.price}
                  step="any"
                  onChange={(v) => {
                    const next = [...tranches];
                    next[i] = { ...next[i], price: v };
                    setTranches(next);
                  }}
                />
              </div>
              <div className="col-span-5">
                <Field
                  label={t.tools.amountUsd}
                  value={item.usd}
                  onChange={(v) => {
                    const next = [...tranches];
                    next[i] = { ...next[i], usd: v };
                    setTranches(next);
                  }}
                />
              </div>
              <div className="col-span-2 pb-1">
                {tranches.length > 1 && (
                  <button
                    type="button"
                    onClick={() => setTranches(tranches.filter((_, idx) => idx !== i))}
                    className="p-2 text-rose-500 hover:bg-rose-500/10 rounded cursor-pointer"
                    aria-label="Remove order"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
        <div className="pt-2 border-t border-slate-100 dark:border-slate-800 max-w-xs">
          <Field label={t.tools.currentMktPrice} value={currentPrice} onChange={setCurrentPrice} step="any" />
        </div>
      </div>

      <div className="lg:col-span-5 p-6 rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0F1623] space-y-4 animate-card-rise">
        <div>
          <div className="text-xs text-slate-500 dark:text-slate-400">{t.tools.blendedAvgEntry}</div>
          <div className="mt-1 font-mono tabular-nums text-3xl font-bold text-slate-900 dark:text-white">
            {formatPrice(totals.avgPrice)}
          </div>
        </div>
        <div className="space-y-3 pt-4 border-t border-slate-100 dark:border-slate-800 text-xs font-mono tabular-nums">
          <Row label={t.tools.totalInvested} value={formatCompactUsd(totals.totalUsd)} />
          <Row label={t.tools.totalTokensAcc} value={totals.totalTokens.toFixed(2)} />
          <Row label={t.tools.unrealizedPnl} value={`${totals.pnl >= 0 ? '+' : '-'}$${Math.abs(totals.pnl).toFixed(2)}`} />
          <Row label={t.tools.rallyToBreakEven} value={`+${totals.recoveryPct.toFixed(2)}%`} />
        </div>
      </div>
    </div>
  );
};

/* 6. FUNDING FEE & CARRY ARBITRAGE CALCULATOR */
const FundingFeeCalc: React.FC<{ lang: Language }> = ({ lang }) => {
  const t = getT(lang);
  const [notional, setNotional] = useState(25000);
  const [rate8h, setRate8h] = useState(0.025);
  const [days, setDays] = useState(30);
  const [roundTripFeePct, setRoundTripFeePct] = useState(0.1);

  const pay8h = notional * (rate8h / 100);
  const payDaily = pay8h * 3;
  const grossPeriod = payDaily * days;
  const executionCost = notional * (roundTripFeePct / 100);
  const netCarry = grossPeriod - executionCost;
  const apr = rate8h * 3 * 365;
  const paybackDays = payDaily > 0 ? executionCost / payDaily : 0;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
      <div className="lg:col-span-7 p-6 rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0F1623] grid grid-cols-1 sm:grid-cols-2 gap-4">
        <Field label={t.tools.posNotional} value={notional} onChange={setNotional} />
        <Field label={t.tools.fundingRate8h} value={rate8h} onChange={setRate8h} step="0.001" />
        <Field label={t.tools.holdingDays} value={days} onChange={setDays} />
        <Field label={t.tools.roundTripFees} value={roundTripFeePct} onChange={setRoundTripFeePct} step="0.01" />
      </div>

      <div className="lg:col-span-5 p-6 rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0F1623] space-y-4 animate-card-rise">
        <div>
          <div className="text-xs text-slate-500 dark:text-slate-400">{t.tools.annualCarryYield}</div>
          <div className="mt-1 font-mono tabular-nums text-3xl font-bold text-emerald-500">
            {apr.toFixed(2)}%
          </div>
        </div>
        <div className="space-y-3 pt-4 border-t border-slate-100 dark:border-slate-800 text-xs font-mono tabular-nums">
          <Row label={t.tools.per8hSettlement} value={`$${pay8h.toFixed(2)}`} />
          <Row label={t.tools.dailyCashflow} value={`$${payDaily.toFixed(2)} ${t.tools.daySuffix}`} />
          <Row label={`${t.tools.grossPeriod} (${days}d)`} value={`$${grossPeriod.toFixed(2)}`} />
          <Row label={t.tools.netAfterFees} value={`$${netCarry.toFixed(2)}`} />
          <Row label={t.tools.feePayback} value={`${paybackDays.toFixed(1)} ${t.tools.daysSuffix}`} />
        </div>
      </div>
    </div>
  );
};

/* 7. IMPERMANENT LOSS CALCULATOR */
const ImpermanentLossCalc: React.FC<{ lang: Language }> = ({ lang }) => {
  const t = getT(lang);
  const [initialUsd, setInitialUsd] = useState(5000);
  const [changeA, setChangeA] = useState(120);
  const [changeB, setChangeB] = useState(15);
  const [poolApr, setPoolApr] = useState(65);
  const [days, setDays] = useState(30);

  const rA = Math.max(0.01, 1 + changeA / 100);
  const rB = Math.max(0.01, 1 + changeB / 100);
  const k = rA / rB;
  const ilRatio = (2 * Math.sqrt(k)) / (1 + k) - 1;
  const hodlVal = initialUsd * 0.5 * (rA + rB);
  const lpValNoFees = hodlVal * (1 + ilRatio);
  const feeYield = initialUsd * (poolApr / 100) * (days / 365);
  const lpTotal = lpValNoFees + feeYield;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
      <div className="lg:col-span-7 p-6 rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0F1623] grid grid-cols-1 sm:grid-cols-2 gap-4">
        <Field label={t.tools.initDepositUsd} value={initialUsd} onChange={setInitialUsd} />
        <Field label={t.tools.tokenAChange} value={changeA} onChange={setChangeA} />
        <Field label={t.tools.quoteChange} value={changeB} onChange={setChangeB} />
        <Field label={t.tools.poolFeeApr} value={poolApr} onChange={setPoolApr} />
        <Field label={t.tools.daysInPool} value={days} onChange={setDays} />
      </div>

      <div className="lg:col-span-5 p-6 rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0F1623] space-y-4 animate-card-rise">
        <div>
          <div className="text-xs text-slate-500 dark:text-slate-400">{t.tools.ilVsHodl}</div>
          <div className="mt-1 font-mono tabular-nums text-3xl font-bold text-rose-500">
            {(ilRatio * 100).toFixed(2)}%
          </div>
        </div>
        <div className="space-y-3 pt-4 border-t border-slate-100 dark:border-slate-800 text-xs font-mono tabular-nums">
          <Row label={t.tools.pureHodlVal} value={`$${hodlVal.toFixed(2)}`} />
          <Row label={t.tools.lpValBeforeFees} value={`$${lpValNoFees.toFixed(2)}`} />
          <Row label={`${t.tools.estFeeYield} (${days}d)`} value={`+$${feeYield.toFixed(2)}`} />
          <Row label={t.tools.netLpVal} value={`$${lpTotal.toFixed(2)}`} />
        </div>
      </div>
    </div>
  );
};

/* 8. LIVE DEX AUDITOR */
const DexAuditor: React.FC<{ initialQuery?: string; lang: Language }> = ({ initialQuery, lang }) => {
  const t = getT(lang);
  const [query, setQuery] = useState(initialQuery || 'WIF');
  const [pairs, setPairs] = useState<DexPair[]>([]);
  const [loading, setLoading] = useState(true);

  const runAudit = async (q: string) => {
    setLoading(true);
    const res = await searchDexPairs(q);
    setPairs(res.pairs);
    setLoading(false);
  };

  useEffect(() => {
    runAudit(query);
  }, []);

  const topPair = pairs[0];
  const liqFdvRatio = topPair && topPair.fdv > 0 ? (topPair.liquidityUsd / topPair.fdv) * 100 : 0;
  const volLiqRatio = topPair && topPair.liquidityUsd > 0 ? topPair.volume24h / topPair.liquidityUsd : 0;
  const buyPct =
    topPair && topPair.txns24hBuys + topPair.txns24hSells > 0
      ? (topPair.txns24hBuys / (topPair.txns24hBuys + topPair.txns24hSells)) * 100
      : 50;

  return (
    <div className="space-y-6">
      <form
        onSubmit={(e) => {
          e.preventDefault();
          runAudit(query);
        }}
        className="flex flex-wrap gap-3 p-4 rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0F1623]"
      >
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder={t.tools.dexAuditPlaceholder}
          className="flex-1 min-w-[240px] px-3 py-2 text-xs font-mono rounded-md border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-slate-900 dark:text-white"
        />
        <button
          type="submit"
          className="px-5 py-2 text-xs font-semibold rounded-md bg-emerald-600 hover:bg-emerald-500 text-white cursor-pointer"
        >
          {t.tools.runDexAudit}
        </button>
      </form>

      {loading ? (
        <div className="p-8 rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0F1623] text-xs text-slate-500">
          {t.tools.auditingMsg}
        </div>
      ) : topPair ? (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="p-5 rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0F1623] space-y-2 hover-lift animate-card-rise">
            <div className="text-xs text-slate-500">{t.tools.auditedPool}</div>
            <div className="flex items-center gap-2 font-display text-lg font-bold text-slate-900 dark:text-white">
              <CoinLogo symbol={topPair.baseToken.symbol} size="sm" />
              <span>
                {topPair.baseToken.symbol}/{topPair.quoteToken.symbol}
              </span>
            </div>
            <div className="text-xs text-slate-500 capitalize">
              {topPair.chainId} · {topPair.dexId}
            </div>
            <div className="pt-2 font-mono text-xs text-slate-700 dark:text-slate-300">
              {t.tools.liquidityLabel} <strong>{formatCompactUsd(topPair.liquidityUsd)}</strong>
            </div>
          </div>

          <div className="p-5 rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0F1623] space-y-2 hover-lift animate-card-rise">
            <div className="text-xs text-slate-500">{t.tools.liqFdvRatio}</div>
            <div
              className={`font-mono text-2xl font-bold ${
                liqFdvRatio >= 2 ? 'text-emerald-500' : liqFdvRatio >= 0.8 ? 'text-amber-500' : 'text-rose-500'
              }`}
            >
              {liqFdvRatio.toFixed(2)}%
            </div>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              {liqFdvRatio >= 2 ? t.tools.healthyPool : t.tools.thinPool}
            </p>
          </div>

          <div className="p-5 rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0F1623] space-y-2 hover-lift animate-card-rise">
            <div className="text-xs text-slate-500">{t.tools.volLiqOrderBalance}</div>
            <div className="font-mono text-2xl font-bold text-slate-900 dark:text-white">
              {volLiqRatio.toFixed(1)}x Vol/Liq
            </div>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              {t.tools.buysLabel} {buyPct.toFixed(1)}% ({topPair.txns24hBuys}) · {t.tools.sellsLabel}{' '}
              {(100 - buyPct).toFixed(1)}% ({topPair.txns24hSells})
            </p>
          </div>
        </div>
      ) : null}
    </div>
  );
};

/* Shared Field & Row Helpers */
const Field: React.FC<{
  label: string;
  value: number;
  onChange: (v: number) => void;
  step?: string;
}> = ({ label, value, onChange, step = '1' }) => (
  <div>
    <label className="block text-xs font-medium text-slate-600 dark:text-slate-400 mb-1.5">
      {label}
    </label>
    <input
      type="number"
      step={step}
      value={Number.isFinite(value) ? value : 0}
      onChange={(e) => onChange(parseFloat(e.target.value) || 0)}
      className="w-full px-3 py-2 text-xs font-mono tabular-nums rounded-md border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-slate-900 dark:text-white focus:outline-none focus:border-emerald-500"
    />
  </div>
);

const Row: React.FC<{ label: string; value: string }> = ({ label, value }) => (
  <div className="flex items-center justify-between gap-4">
    <span className="text-slate-500 dark:text-slate-400 font-sans">{label}</span>
    <span className="font-semibold text-slate-900 dark:text-slate-100">{value}</span>
  </div>
);

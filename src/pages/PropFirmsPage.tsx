import React, { useState } from 'react';
import { ArrowLeft, Calculator, CheckCircle2, ExternalLink, ShieldCheck } from 'lucide-react';
import { MEMETRACK_PROP_FIRMS, PropFirmEntry } from '../data/propFirms';

interface PropFirmsPageProps {
  mode: 'hub' | 'firm' | 'what-is';
  slug?: string;
  onNavigate: (path: string) => void;
}

export const PropFirmsPage: React.FC<PropFirmsPageProps> = ({ mode, slug, onNavigate }) => {
  const [calcAccountSize, setCalcAccountSize] = useState<number>(50000);
  const [calcFirmSlug, setCalcFirmSlug] = useState<string>('bungee-exchange');
  const [calcGainPct, setCalcGainPct] = useState<number>(8);

  const selectedCalcFirm =
    MEMETRACK_PROP_FIRMS.find((f) => f.slug === calcFirmSlug) ?? MEMETRACK_PROP_FIRMS[0];
  const baseEvalCost =
    calcFirmSlug === 'ftmo'
      ? Math.round((calcAccountSize / 100000) * 585)
      : calcFirmSlug === 'vest-markets'
        ? Math.round((calcAccountSize / 10000) * 95)
        : Math.round((calcAccountSize / 10000) * 45);
  const discountedFee = Number((baseEvalCost * (1 - selectedCalcFirm.discountPct / 100)).toFixed(2));
  const splitNum = selectedCalcFirm.slug === 'vest-markets' ? 0.95 : 0.85;
  const grossProfit = calcAccountSize * (calcGainPct / 100);
  const traderPayout = Math.round(grossProfit * splitNum);
  const roiMultiple = discountedFee > 0 ? (traderPayout / discountedFee).toFixed(1) : '0';

  if (mode === 'firm' || mode === 'what-is') {
    const firm: PropFirmEntry | undefined =
      mode === 'what-is'
        ? MEMETRACK_PROP_FIRMS.find((f) => f.whatIsSlug === slug)
        : MEMETRACK_PROP_FIRMS.find((f) => f.slug === slug);

    if (!firm) {
      return (
        <div className="max-w-xl mx-auto my-10 rounded-2xl border border-slate-200 dark:border-[#1B2436] bg-white dark:bg-[#0B0F19] p-6 text-center">
          <h1 className="text-xl font-bold text-slate-900 dark:text-white mb-2">Prop Firm Not Found</h1>
          <button
            type="button"
            onClick={() => onNavigate('/prop-firms')}
            className="mt-2 px-4 py-2 rounded-lg bg-emerald-500 text-slate-950 font-semibold text-sm cursor-pointer"
          >
            View All Prop Firms
          </button>
        </div>
      );
    }

    return (
      <div className="max-w-4xl mx-auto space-y-6">
        <button
          type="button"
          onClick={() => onNavigate('/prop-firms')}
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-500 hover:text-emerald-400 cursor-pointer"
        >
          <ArrowLeft className="w-3.5 h-3.5" /> All Crypto &amp; Memecoin Prop Firms
        </button>

        <section className="rounded-2xl border border-slate-200 dark:border-[#1B2436] bg-white dark:bg-[#0B0F19] p-6">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div className="flex items-start gap-4">
              <img
                src={firm.logoUrl}
                alt={`${firm.name} logo`}
                width={52}
                height={52}
                className="w-13 h-13 rounded-xl border border-slate-200 dark:border-[#1B2436] bg-[#070B12] object-contain p-1.5 shrink-0"
              />
              <div>
                <span className="inline-block px-2.5 py-0.5 rounded-full text-[11px] font-mono font-bold bg-emerald-500/10 text-emerald-400 border border-emerald-500/30 mb-2">
                  {firm.discountBadge} · Code: {firm.promoCode}
                </span>
                <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white">
                  {mode === 'what-is'
                    ? `What Is ${firm.name}? Rules, Drawdown & ${firm.discountBadge} Code`
                    : `${firm.name} Review & Verified Promo Code (${firm.promoCode})`}
                </h1>
                <p className="mt-2 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                  {firm.whatIsSummary}
                </p>
              </div>
            </div>
            <a
              href={firm.affiliateUrl}
              target="_blank"
              rel="noopener sponsored"
              className="shrink-0 inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-sm transition-colors"
            >
              Claim {firm.discountBadge} ({firm.promoCode}) <ExternalLink className="w-4 h-4" />
            </a>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mt-6">
            <div className="p-3 rounded-xl border border-slate-200 dark:border-[#1B2436] bg-slate-50 dark:bg-[#070B12]">
              <div className="text-[11px] text-slate-500">Drawdown</div>
              <div className="mt-0.5 text-sm font-bold text-emerald-400">{firm.drawdownType}</div>
            </div>
            <div className="p-3 rounded-xl border border-slate-200 dark:border-[#1B2436] bg-slate-50 dark:bg-[#070B12]">
              <div className="text-[11px] text-slate-500">Profit Split</div>
              <div className="mt-0.5 text-sm font-bold text-slate-900 dark:text-white">{firm.profitSplit}</div>
            </div>
            <div className="p-3 rounded-xl border border-slate-200 dark:border-[#1B2436] bg-slate-50 dark:bg-[#070B12]">
              <div className="text-[11px] text-slate-500">Payout Cadence</div>
              <div className="mt-0.5 text-sm font-bold text-slate-900 dark:text-white">{firm.payoutSpeed}</div>
            </div>
            <div className="p-3 rounded-xl border border-slate-200 dark:border-[#1B2436] bg-slate-50 dark:bg-[#070B12]">
              <div className="text-[11px] text-slate-500">Starting Cost</div>
              <div className="mt-0.5 text-sm font-bold text-slate-900 dark:text-white">{firm.startingFee}</div>
            </div>
          </div>
        </section>

        <section className="rounded-2xl border border-slate-200 dark:border-[#1B2436] bg-white dark:bg-[#0B0F19] p-6 space-y-5">
          {firm.sections.map((sec) => (
            <div key={sec.heading}>
              <h2 className="text-lg font-bold text-slate-900 dark:text-white mb-1.5">{sec.heading}</h2>
              <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">{sec.body}</p>
            </div>
          ))}
        </section>

        <section className="rounded-2xl border border-slate-200 dark:border-[#1B2436] bg-white dark:bg-[#0B0F19] p-6">
          <h2 className="text-lg font-bold text-slate-900 dark:text-white mb-3">
            Key Evaluation &amp; Memecoin Execution Rules
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400 mb-3">
            Supported Markets: <strong className="text-slate-800 dark:text-slate-200">{firm.memeSupport}</strong>
          </p>
          <ul className="space-y-2">
            {firm.keyRules.map((r) => (
              <li key={r} className="flex items-start gap-2 text-sm text-slate-700 dark:text-slate-300">
                <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                <span>{r}</span>
              </li>
            ))}
          </ul>
        </section>

        <section className="rounded-2xl border border-slate-200 dark:border-[#1B2436] bg-white dark:bg-[#0B0F19] p-6 space-y-3">
          <h2 className="text-lg font-bold text-slate-900 dark:text-white">{firm.name} FAQ</h2>
          {firm.faqs.map((f) => (
            <div key={f.q} className="p-3.5 rounded-xl border border-slate-200 dark:border-[#1B2436] bg-slate-50 dark:bg-[#070B12]">
              <h3 className="text-sm font-bold text-slate-900 dark:text-white">{f.q}</h3>
              <p className="mt-1 text-xs text-slate-600 dark:text-slate-400 leading-relaxed">{f.a}</p>
            </div>
          ))}
          <p className="text-[11px] text-slate-500 pt-2">
            Sponsored partner link · Educational information only, not financial advice.
          </p>
        </section>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <section className="rounded-2xl border border-slate-200 dark:border-[#1B2436] bg-white dark:bg-[#0B0F19] p-6">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-center">
          <div className="lg:col-span-2">
            <div className="flex items-center gap-2 text-emerald-400 text-xs font-mono font-bold mb-2">
              <ShieldCheck className="w-4 h-4" /> CRYPTO &amp; MEMECOIN PROP FIRMS (2026)
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white">
              Best Static Drawdown Crypto Prop Firms for Liquidation Traders
            </h1>
            <p className="mt-2 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
              Compare verified crypto perpetual and multi-asset prop firms suited for trading{' '}
              <button
                type="button"
                onClick={() => onNavigate('/liquidation-heatmap')}
                className="text-emerald-400 font-semibold hover:underline cursor-pointer"
              >
                2D Liquidation Heatmap
              </button>{' '}
              setups without intraday trailing drawdown traps.
            </p>
          </div>
          <div className="rounded-xl overflow-hidden border border-slate-200 dark:border-[#1B2436] bg-[#070B12]">
            <img
              src="/src/assets/images/arbitrage_network_visual_1797421705430.jpg"
              alt="Crypto perpetual liquidity and prop firm execution network"
              className="w-full h-36 object-cover opacity-90"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-6">
          {MEMETRACK_PROP_FIRMS.map((firm) => (
            <div
              key={firm.slug}
              className="rounded-xl border border-slate-200 dark:border-[#1B2436] bg-slate-50/80 dark:bg-[#070B12] p-5 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-2">
                  <div className="flex items-center gap-3">
                    <img
                      src={firm.logoUrl}
                      alt={`${firm.name} logo`}
                      width={36}
                      height={36}
                      className="w-9 h-9 rounded-lg border border-slate-200 dark:border-[#1B2436] bg-[#0B0F19] object-contain p-1 shrink-0"
                    />
                    <div>
                      <h2 className="text-lg font-bold text-slate-900 dark:text-white leading-tight">{firm.name}</h2>
                      <p className="text-[11px] text-slate-500 dark:text-slate-400">{firm.tagline}</p>
                    </div>
                  </div>
                  <span className="px-2 py-0.5 rounded text-[11px] font-mono font-bold bg-emerald-500/15 text-emerald-400 border border-emerald-500/30 shrink-0">
                    {firm.discountBadge} · {firm.promoCode}
                  </span>
                </div>
                <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed mb-3">
                  {firm.whatIsSummary}
                </p>
                <div className="grid grid-cols-3 gap-2 text-[11px] mb-4">
                  <div>
                    <span className="text-slate-500 block">Drawdown</span>
                    <strong className="text-emerald-400">{firm.drawdownType}</strong>
                  </div>
                  <div>
                    <span className="text-slate-500 block">Split</span>
                    <strong className="text-slate-900 dark:text-white">{firm.profitSplit}</strong>
                  </div>
                  <div>
                    <span className="text-slate-500 block">Payouts</span>
                    <strong className="text-slate-900 dark:text-white">{firm.payoutSpeed}</strong>
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2 pt-3 border-t border-slate-200 dark:border-[#1B2436]">
                <a
                  href={firm.affiliateUrl}
                  target="_blank"
                  rel="noopener sponsored"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-xs"
                >
                  Claim {firm.discountBadge} <ExternalLink className="w-3 h-3" />
                </a>
                <button
                  type="button"
                  onClick={() => onNavigate(`/prop-firms/${firm.slug}`)}
                  className="px-3 py-1.5 rounded-lg border border-slate-300 dark:border-[#1B2436] text-xs font-semibold text-slate-700 dark:text-slate-200 hover:border-emerald-500/50 cursor-pointer"
                >
                  Rules &amp; Review
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate(`/${firm.whatIsSlug}`)}
                  className="px-3 py-1.5 rounded-lg text-xs font-semibold text-sky-400 hover:underline cursor-pointer"
                >
                  What Is {firm.name}?
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Static vs Trailing Drawdown Visual Comparison */}
      <section className="rounded-2xl border border-slate-200 dark:border-[#1B2436] bg-white dark:bg-[#0B0F19] p-6">
        <h2 className="text-lg font-bold text-slate-900 dark:text-white mb-2">
          Why Static Drawdown Outperforms Trailing Drawdown on Memecoin Breakouts
        </h2>
        <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed mb-4">
          When trading high-beta tokens like PEPE, WIF, or SOL around 25x–50x liquidation bands, open PnL swings before target fill are normal. Static drawdown keeps your max loss floor fixed at starting balance, whereas intraday trailing drawdown ratchets your liquidation floor upward during unrealized spikes.
        </p>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="border-b border-slate-200 dark:border-[#1B2436] text-slate-500">
                <th className="py-2 pr-4">Firm</th>
                <th className="py-2 pr-4">Drawdown Model</th>
                <th className="py-2 pr-4">Consistency Cap</th>
                <th className="py-2 pr-4">Payout Rail</th>
                <th className="py-2">Verified Code</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 dark:divide-[#1B2436]">
              {MEMETRACK_PROP_FIRMS.map((f) => (
                <tr key={f.slug}>
                  <td className="py-2.5 pr-4 font-bold text-slate-900 dark:text-white">{f.name}</td>
                  <td className="py-2.5 pr-4 text-emerald-400 font-semibold">{f.drawdownType}</td>
                  <td className="py-2.5 pr-4 text-slate-600 dark:text-slate-300">0% / None on 2-Step</td>
                  <td className="py-2.5 pr-4 text-slate-600 dark:text-slate-300">{f.payoutSpeed}</td>
                  <td className="py-2.5 font-mono font-bold text-emerald-400">{f.promoCode} ({f.discountBadge})</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Interactive Prop Firm Challenge Cost & Payout ROI Calculator */}
      <section className="rounded-2xl border border-slate-200 dark:border-[#1B2436] bg-white dark:bg-[#0B0F19] p-6">
        <div className="flex items-center gap-2 text-sky-400 text-xs font-mono font-bold mb-2">
          <Calculator className="w-4 h-4" /> PROP FIRM CHALLENGE ROI CALCULATOR
        </div>
        <h2 className="text-lg font-bold text-slate-900 dark:text-white mb-4">
          Estimate Discounted Evaluation Cost &amp; First-Payout ROI
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-5">
          <label className="block text-xs">
            <span className="text-slate-500 block mb-1">Prop Firm</span>
            <select
              value={calcFirmSlug}
              onChange={(e) => setCalcFirmSlug(e.target.value)}
              className="w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-[#1B2436] bg-slate-50 dark:bg-[#070B12] text-slate-900 dark:text-white font-semibold"
            >
              {MEMETRACK_PROP_FIRMS.map((f) => (
                <option key={f.slug} value={f.slug}>
                  {f.name} ({f.discountBadge})
                </option>
              ))}
            </select>
          </label>
          <label className="block text-xs">
            <span className="text-slate-500 block mb-1">Account Size (USD)</span>
            <select
              value={calcAccountSize}
              onChange={(e) => setCalcAccountSize(Number(e.target.value))}
              className="w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-[#1B2436] bg-slate-50 dark:bg-[#070B12] text-slate-900 dark:text-white font-mono font-semibold"
            >
              {[10000, 25000, 50000, 100000, 200000].map((sz) => (
                <option key={sz} value={sz}>
                  ${sz.toLocaleString('en-US')}
                </option>
              ))}
            </select>
          </label>
          <label className="block text-xs">
            <span className="text-slate-500 block mb-1">Funded Gain Target (%)</span>
            <input
              type="number"
              min={1}
              max={30}
              value={calcGainPct}
              onChange={(e) => setCalcGainPct(Math.max(1, Math.min(30, Number(e.target.value) || 1)))}
              className="w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-[#1B2436] bg-slate-50 dark:bg-[#070B12] text-slate-900 dark:text-white font-mono font-semibold"
            />
          </label>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <div className="p-4 rounded-xl border border-slate-200 dark:border-[#1B2436] bg-slate-50 dark:bg-[#070B12]">
            <div className="text-[11px] text-slate-500">Est. Eval Cost ({selectedCalcFirm.promoCode})</div>
            <div className="mt-1 text-xl font-mono font-bold text-emerald-400">${discountedFee}</div>
          </div>
          <div className="p-4 rounded-xl border border-slate-200 dark:border-[#1B2436] bg-slate-50 dark:bg-[#070B12]">
            <div className="text-[11px] text-slate-500">Est. Trader Payout</div>
            <div className="mt-1 text-xl font-mono font-bold text-slate-900 dark:text-white">
              ${traderPayout.toLocaleString('en-US')}
            </div>
          </div>
          <div className="p-4 rounded-xl border border-slate-200 dark:border-[#1B2436] bg-slate-50 dark:bg-[#070B12]">
            <div className="text-[11px] text-slate-500">Fee-to-Payout Multiple</div>
            <div className="mt-1 text-xl font-mono font-bold text-sky-400">{roiMultiple}x</div>
          </div>
        </div>
        <p className="mt-3 text-[11px] text-slate-500">
          Illustrative calculator for educational planning only — not financial advice.
        </p>
      </section>
    </div>
  );
};

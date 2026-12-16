import React from 'react';
import { ExternalLink, ShieldCheck } from 'lucide-react';

interface PartnerOffer {
  name: string;
  tag: string;
  discount: string;
  code: string;
  summary: string;
  url: string;
  accent: string;
}

const PARTNER_OFFERS: PartnerOffer[] = [
  {
    name: 'Bungee Exchange',
    tag: 'Crypto Perp Prop · Static DD',
    discount: '10% OFF',
    code: 'CHILL',
    summary: 'On-demand USDC payouts, no consistency cap, $10K eval from $40.50.',
    url: 'https://www.bungee.exchange/dashboard/evaluations?ref=CHILL',
    accent: 'text-emerald-400 border-emerald-500/30 bg-emerald-500/10',
  },
  {
    name: 'Vest Markets',
    tag: 'Instant Funded · Up to 95% Split',
    discount: '10% OFF',
    code: 'TRADERMAP',
    summary: '0% daily loss limit on Instant Funded, 6% static DD, 24/7 crypto perps.',
    url: 'https://next.vestmarkets.com/r/tradermap',
    accent: 'text-sky-400 border-sky-500/30 bg-sky-500/10',
  },
  {
    name: 'Breakout Prop',
    tag: 'Kraken-Backed Crypto Prop',
    discount: '5% OFF',
    code: 'CHILL',
    summary: '24/7 USDC payouts ($50 min), 0% consistency rule, 6% static drawdown.',
    url: 'https://www.breakoutprop.com/join/chille/',
    accent: 'text-violet-400 border-violet-500/30 bg-violet-500/10',
  },
  {
    name: 'FTMO',
    tag: 'CFDs & CME Futures · Est. 2015',
    discount: '20% OFF',
    code: 'TRADERMAP',
    summary: '10% static drawdown on 2-Step CFDs & zero-activation FTMO Futures.',
    url: 'https://join.ftmo.com/TRADERMAP',
    accent: 'text-amber-400 border-amber-500/30 bg-amber-500/10',
  },
  {
    name: 'Hyperliquid',
    tag: 'On-Chain Perp DEX',
    discount: '4% FEE OFF',
    code: 'TRADERMAP',
    summary: '4% trading fee discount on your first $25M perpetuals volume.',
    url: 'https://app.hyperliquid.xyz/join/TRADERMAP',
    accent: 'text-cyan-400 border-cyan-500/30 bg-cyan-500/10',
  },
];

interface PartnerPerksStripProps {
  contextLabel?: string;
}

export const PartnerPerksStrip: React.FC<PartnerPerksStripProps> = ({
  contextLabel = 'Verified Funded Accounts & Fee Discounts',
}) => {
  return (
    <section
      aria-label="Partner Perks"
      className="rounded-2xl border border-slate-200 dark:border-[#1B2436] bg-white dark:bg-[#0B0F19] p-4 sm:p-5"
    >
      <div className="flex flex-wrap items-center justify-between gap-2 mb-3.5">
        <div className="flex items-center gap-2">
          <ShieldCheck className="w-4 h-4 text-emerald-500" aria-hidden="true" />
          <h2 className="text-sm font-bold text-slate-900 dark:text-white">{contextLabel}</h2>
        </div>
        <span className="text-[11px] text-slate-500 dark:text-slate-400">
          Partner links · Not financial advice
        </span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
        {PARTNER_OFFERS.map((offer) => (
          <a
            key={offer.name}
            href={offer.url}
            target="_blank"
            rel="noopener sponsored"
            className="group flex flex-col justify-between rounded-xl border border-slate-200 dark:border-[#1B2436] bg-slate-50/70 dark:bg-[#070B12] p-3.5 hover:border-emerald-500/50 transition-colors"
          >
            <div>
              <div className="flex items-center justify-between gap-2 mb-1">
                <span className="text-xs font-bold text-slate-900 dark:text-white group-hover:text-emerald-400 transition-colors">
                  {offer.name}
                </span>
                <span className={`text-[10px] font-mono font-bold px-1.5 py-0.5 rounded border ${offer.accent}`}>
                  {offer.discount}
                </span>
              </div>
              <div className="text-[11px] text-slate-500 dark:text-slate-400 mb-1.5">{offer.tag}</div>
              <p className="text-[11.5px] leading-snug text-slate-600 dark:text-slate-300">{offer.summary}</p>
            </div>
            <div className="mt-3 pt-2 border-t border-slate-200/80 dark:border-[#1B2436] flex items-center justify-between text-[11px]">
              <span className="font-mono text-slate-500 dark:text-slate-400">
                Code: <strong className="text-slate-900 dark:text-white">{offer.code}</strong>
              </span>
              <span className="inline-flex items-center gap-1 font-semibold text-emerald-500">
                Claim <ExternalLink className="w-3 h-3" aria-hidden="true" />
              </span>
            </div>
          </a>
        ))}
      </div>
    </section>
  );
};

import React from 'react';
import { ExternalLink } from 'lucide-react';

const HEADER_PARTNERS = [
  {
    name: 'Bungee',
    badge: '-10% CHILL',
    url: 'https://www.bungee.exchange/dashboard/evaluations?ref=CHILL',
    color: 'text-emerald-400',
  },
  {
    name: 'Vest Markets',
    badge: '-10% TRADERMAP',
    url: 'https://next.vestmarkets.com/r/tradermap',
    color: 'text-sky-400',
  },
  {
    name: 'Breakout Prop',
    badge: '-5% CHILL',
    url: 'https://www.breakoutprop.com/join/chille/',
    color: 'text-violet-400',
  },
  {
    name: 'FTMO',
    badge: '-20% TRADERMAP',
    url: 'https://join.ftmo.com/TRADERMAP',
    color: 'text-amber-400',
  },
  {
    name: 'Hyperliquid',
    badge: '-4% Fees',
    url: 'https://app.hyperliquid.xyz/join/TRADERMAP',
    color: 'text-cyan-400',
  },
];

export const HeaderPartnerBar: React.FC = () => {
  return (
    <div
      aria-label="Verified Prop & Exchange Partner Offers"
      className="h-8 border-b border-slate-200 dark:border-[#1B2436] bg-slate-50/90 dark:bg-[#080C16] px-4 sm:px-6 flex items-center gap-3 overflow-x-auto no-scrollbar text-[11px]"
    >
      <span className="shrink-0 font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 text-[10px]">
        Funded &amp; Perp Perks
      </span>
      <div className="flex items-center gap-2 shrink-0">
        {HEADER_PARTNERS.map((p) => (
          <a
            key={p.name}
            href={p.url}
            target="_blank"
            rel="noopener sponsored"
            className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded border border-slate-200 dark:border-[#1B2436] bg-white dark:bg-[#0D1322] hover:border-emerald-500/50 transition-colors whitespace-nowrap shrink-0"
          >
            <span className="font-semibold text-slate-800 dark:text-slate-200">{p.name}</span>
            <span className={`font-mono font-bold ${p.color}`}>{p.badge}</span>
            <ExternalLink className="w-2.5 h-2.5 text-slate-400" aria-hidden="true" />
          </a>
        ))}
      </div>
      <span className="ml-auto shrink-0 hidden lg:inline text-[10px] text-slate-400 dark:text-slate-500">
        Sponsored links · Not financial advice
      </span>
    </div>
  );
};

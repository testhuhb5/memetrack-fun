import React from 'react';
import { MarketAsset } from '../types/market';
import { formatPct, formatPrice } from '../utils/format';
import { CoinLogo } from './CoinLogo';

interface LiveMarketTapeProps {
  assets: MarketAsset[];
  onSelectToken: (symbol: string) => void;
}

export const LiveMarketTape: React.FC<LiveMarketTapeProps> = ({ assets, onSelectToken }) => {
  const topTape = assets.slice(0, 20);
  const doubled = [...topTape, ...topTape];

  return (
    <div className="border-b border-slate-200 dark:border-[#182133] bg-slate-100/80 dark:bg-[#080C15] overflow-hidden select-none">
      <div className="flex w-max animate-marquee py-1.5">
        {doubled.map((asset, i) => {
          const pos = asset.change24h >= 0;
          return (
            <button
              key={`${asset.symbol}-${i}`}
              type="button"
              onClick={() => onSelectToken(asset.symbol)}
              className="group inline-flex items-center gap-2 px-4 border-r border-slate-200/80 dark:border-[#182133] text-xs font-mono tabular-nums hover:bg-white/60 dark:hover:bg-slate-800/50 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <CoinLogo
                symbol={asset.symbol}
                name={asset.name}
                imageUrl={asset.imageUrl}
                category={asset.category}
                size="xs"
              />
              <span className="font-display font-bold text-slate-900 dark:text-white">
                {asset.symbol}
              </span>
              <span className="text-slate-600 dark:text-slate-300">{formatPrice(asset.price)}</span>
              <span className={pos ? 'text-emerald-500 font-semibold' : 'text-rose-500 font-semibold'}>
                {formatPct(asset.change24h)}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
};

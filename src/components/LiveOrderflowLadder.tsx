import React, { useEffect, useMemo, useState } from 'react';
import { getT } from '../i18n/translations';
import { fetchOrderbookDepth, OrderbookDepthData } from '../services/marketApi';
import { Language, MarketAsset } from '../types/market';
import { formatCompactUsd, formatPrice } from '../utils/format';
import { CoinLogo } from './CoinLogo';

interface LiveOrderflowLadderProps {
  asset: MarketAsset;
  lang?: Language;
}

export const LiveOrderflowLadder: React.FC<LiveOrderflowLadderProps> = ({ asset, lang = 'en' }) => {
  const [depth, setDepth] = useState<OrderbookDepthData | null>(null);
  const t = getT(lang).orderbook;

  useEffect(() => {
    let active = true;

    const load = async () => {
      const data = await fetchOrderbookDepth(asset);
      if (active) setDepth(data);
    };

    load();
    const timer = window.setInterval(load, 5000);
    return () => {
      active = false;
      window.clearInterval(timer);
    };
  }, [asset.symbol, asset.price]);

  const maxWall = useMemo(() => {
    if (!depth) return 1;
    const all = [...depth.asks, ...depth.bids].map((l) => l.sizeUsd);
    return Math.max(...all, 1);
  }, [depth]);

  const bidSum = useMemo(
    () => (depth ? depth.bids.reduce((s, b) => s + b.sizeUsd, 0) : 1),
    [depth]
  );
  const askSum = useMemo(
    () => (depth ? depth.asks.reduce((s, a) => s + a.sizeUsd, 0) : 1),
    [depth]
  );
  const bidRatioPct = (bidSum / Math.max(1, bidSum + askSum)) * 100;

  return (
    <div className="rounded-lg border border-slate-200 dark:border-[#1B2436] bg-white dark:bg-[#0B0F19] overflow-hidden flex flex-col">
      <div className="px-3.5 py-2.5 border-b border-slate-200 dark:border-[#1B2436] bg-slate-50 dark:bg-[#080B13] flex items-center justify-between gap-2 text-xs">
        <div className="flex items-center gap-2 min-w-0">
          <CoinLogo
            symbol={asset.symbol}
            name={asset.name}
            imageUrl={asset.imageUrl}
            category={asset.category}
            size="xs"
          />
          <span className="font-display font-bold text-slate-900 dark:text-white truncate">
            {asset.symbol} {t.depthTitle}
          </span>
        </div>
        <span
          className={`font-mono text-[11px] shrink-0 ${
            depth?.isLive ? 'text-emerald-500' : 'text-slate-500 dark:text-slate-400'
          }`}
        >
          {depth ? (depth.isLive ? depth.venue : t.snapshotVenue) : t.loading}
        </span>
      </div>

      {!depth ? (
        <div className="p-3 space-y-1.5 h-[340px]">
          {Array.from({ length: 12 }).map((_, idx) => (
            <div key={idx} className="h-5 rounded bg-slate-100 dark:bg-[#111827]" />
          ))}
        </div>
      ) : (
        <div className="p-2.5 space-y-1 font-mono tabular-nums text-[11px]">
          <div className="flex items-center justify-between px-1.5 pb-1 text-[10px] text-slate-400 font-sans">
            <span>{t.priceLevel}</span>
            <span>{t.restingSize}</span>
          </div>

          {/* Ask / Resistance Levels */}
          <div className="space-y-0.5">
            {depth.asks.map((lvl, idx) => {
              const barPct = Math.max(4, Math.min(100, (lvl.sizeUsd / maxWall) * 100));
              return (
                <div
                  key={`ask-${idx}`}
                  className="relative h-[19px] flex items-center justify-between px-1.5 rounded-xs overflow-hidden"
                >
                  <div
                    className="absolute right-0 inset-y-0 bg-rose-500/18 dark:bg-rose-500/20 transition-[width] duration-300"
                    style={{ width: `${barPct}%` }}
                  />
                  <span className="relative z-10 text-rose-600 dark:text-rose-400">{formatPrice(lvl.price)}</span>
                  <span className="relative z-10 text-slate-700 dark:text-slate-300">
                    {formatCompactUsd(lvl.sizeUsd)}
                  </span>
                </div>
              );
            })}
          </div>

          {/* Spread & Mid Price Divider */}
          <div className="my-1 px-2 py-1 rounded bg-amber-500/10 border border-amber-500/25 flex items-center justify-between text-[11px]">
            <span className="font-bold text-amber-600 dark:text-amber-400">
              {formatPrice(depth.midPrice)}
            </span>
            <span className="text-[10px] text-slate-500 dark:text-slate-400">
              {t.spread} {depth.spreadBps} bps
            </span>
          </div>

          {/* Bid / Support Levels */}
          <div className="space-y-0.5">
            {depth.bids.map((lvl, idx) => {
              const barPct = Math.max(4, Math.min(100, (lvl.sizeUsd / maxWall) * 100));
              return (
                <div
                  key={`bid-${idx}`}
                  className="relative h-[19px] flex items-center justify-between px-1.5 rounded-xs overflow-hidden"
                >
                  <div
                    className="absolute right-0 inset-y-0 bg-emerald-500/18 dark:bg-emerald-500/20 transition-[width] duration-300"
                    style={{ width: `${barPct}%` }}
                  />
                  <span className="relative z-10 text-emerald-600 dark:text-emerald-400">
                    {formatPrice(lvl.price)}
                  </span>
                  <span className="relative z-10 text-slate-700 dark:text-slate-300">
                    {formatCompactUsd(lvl.sizeUsd)}
                  </span>
                </div>
              );
            })}
          </div>

          {/* Bid / Ask Book Imbalance Bar */}
          <div className="pt-1.5 px-1 space-y-1">
            <div className="flex justify-between text-[10px]">
              <span className="text-emerald-500">
                {t.bids} {bidRatioPct.toFixed(0)}%
              </span>
              <span className="text-rose-500">
                {t.asks} {(100 - bidRatioPct).toFixed(0)}%
              </span>
            </div>
            <div className="h-1 w-full rounded-full bg-rose-500/80 overflow-hidden">
              <div
                className="h-full bg-emerald-500 transition-[width] duration-300"
                style={{ width: `${bidRatioPct}%` }}
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
};


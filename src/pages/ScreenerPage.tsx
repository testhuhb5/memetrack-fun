import React, { useEffect, useMemo, useState } from 'react';
import { ExternalLink, Search } from 'lucide-react';
import { CoinLogo } from '../components/CoinLogo';
import { getT } from '../i18n/translations';
import { searchDexPairs } from '../services/marketApi';
import { DexPair, Language } from '../types/market';
import { formatCompactUsd, formatPct, formatPrice } from '../utils/format';

interface ScreenerPageProps {
  onNavigate: (path: string) => void;
  lang: Language;
}

export const ScreenerPage: React.FC<ScreenerPageProps> = ({ onNavigate, lang }) => {
  const t = getT(lang);
  const [query, setQuery] = useState('pepe');
  const [inputVal, setInputVal] = useState('pepe');
  const [chainFilter, setChainFilter] = useState<string>('all');
  const [pairs, setPairs] = useState<DexPair[]>([]);
  const [loading, setLoading] = useState(true);
  const [isLive, setIsLive] = useState(false);

  const loadPairs = async (q: string) => {
    setLoading(true);
    const res = await searchDexPairs(q);
    setPairs(res.pairs);
    setIsLive(res.isLive);
    setLoading(false);
  };

  useEffect(() => {
    loadPairs(query);
  }, [query]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setQuery(inputVal.trim() || 'solana');
  };

  const chains = useMemo(() => {
    const set = new Set(pairs.map((p) => p.chainId));
    return ['all', ...Array.from(set)];
  }, [pairs]);

  const filtered = useMemo(() => {
    return pairs.filter((p) => chainFilter === 'all' || p.chainId === chainFilter);
  }, [pairs, chainFilter]);

  const quickQueries = ['PEPE', 'WIF', 'BONK', 'POPCAT', 'BRETT', 'SPX', 'FARTCOIN', 'TRUMP'];

  return (
    <div className="space-y-6">
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white">
            {t.screener.title}
          </h1>
          <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
            {t.screener.subtitle}
          </p>
        </div>

        <form onSubmit={handleSubmit} className="flex items-center gap-2 w-full lg:w-auto">
          <div className="relative flex-1 lg:w-72">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={inputVal}
              onChange={(e) => setInputVal(e.target.value)}
              placeholder={t.screener.placeholder}
              className="w-full pl-9 pr-3 py-2 text-xs rounded-md border border-slate-200 dark:border-[#1B2436] bg-white dark:bg-[#0B0F19] text-slate-900 dark:text-white focus:outline-none focus:border-emerald-500"
            />
          </div>
          <button
            type="submit"
            className="px-4 py-2 text-xs font-semibold rounded-md bg-emerald-600 hover:bg-emerald-500 text-white whitespace-nowrap shrink-0 cursor-pointer transition-colors"
          >
            {t.screener.searchBtn}
          </button>
        </form>
      </div>

      {/* Quick ticker presets & chain filter */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-1.5">
          {quickQueries.map((ticker) => (
            <button
              key={ticker}
              type="button"
              onClick={() => {
                setInputVal(ticker);
                setQuery(ticker);
                setChainFilter('all');
              }}
              className={`px-2.5 py-1 text-xs font-mono font-medium rounded border transition-colors cursor-pointer ${
                query.toUpperCase() === ticker
                  ? 'border-emerald-500 bg-emerald-500/10 text-emerald-600 dark:text-emerald-400'
                  : 'border-slate-200 dark:border-[#1B2436] bg-white dark:bg-[#0B0F19] text-slate-600 dark:text-slate-300'
              }`}
            >
              {ticker}
            </button>
          ))}
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          {chains.map((c) => (
            <button
              key={c}
              type="button"
              onClick={() => setChainFilter(c)}
              className={`px-2.5 py-1 text-xs font-medium rounded capitalize transition-colors cursor-pointer ${
                chainFilter === c
                  ? 'bg-slate-900 dark:bg-slate-100 text-white dark:text-slate-900'
                  : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300'
              }`}
            >
              {c === 'all' ? t.screener.allChains : c}
            </button>
          ))}
          <span className="ml-2 text-[11px] text-slate-500 dark:text-slate-400">
            {isLive ? t.screener.liveFeed : t.screener.cachedSnapshot}
          </span>
        </div>
      </div>

      {/* Results Table */}
      <div className="overflow-x-auto rounded-lg border border-slate-200 dark:border-[#1B2436] bg-white dark:bg-[#0B0F19] animate-card-rise">
        {loading ? (
          <div className="p-6 space-y-3">
            {[1, 2, 3, 4, 5].map((i) => (
              <div key={i} className="h-10 rounded bg-slate-100 dark:bg-[#111827]" />
            ))}
          </div>
        ) : filtered.length === 0 ? (
          <div className="p-10 text-center text-sm text-slate-500">
            {t.screener.noResults.replace('{query}', query)}
          </div>
        ) : (
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="border-b border-slate-200 dark:border-[#1B2436] text-[11px] font-semibold text-slate-500 dark:text-slate-400 bg-slate-50 dark:bg-[#080B13]">
                <th className="py-2.5 px-4">{t.screener.colPair}</th>
                <th className="py-2.5 px-3 text-right">{t.screener.colPrice}</th>
                <th className="py-2.5 px-3 text-right">{t.screener.col1h}</th>
                <th className="py-2.5 px-3 text-right">{t.screener.col24h}</th>
                <th className="py-2.5 px-3 text-right">{t.screener.colVol}</th>
                <th className="py-2.5 px-3 text-right">{t.screener.colLiquidity}</th>
                <th className="py-2.5 px-3 text-right">{t.screener.colFdv}</th>
                <th className="py-2.5 px-3 text-right">{t.screener.colBuysSells}</th>
                <th className="py-2.5 px-4 text-right">{t.screener.colActions}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800/70 font-mono tabular-nums">
              {filtered.map((pair) => (
                <tr key={pair.pairAddress} className="hover:bg-slate-50 dark:hover:bg-slate-800/40 transition-colors">
                  <td className="py-2.5 px-4 font-sans">
                    <div className="flex items-center gap-2.5">
                      <CoinLogo symbol={pair.baseToken.symbol} size="sm" />
                      <div>
                        <div className="font-display font-bold text-slate-900 dark:text-white">
                          {pair.baseToken.symbol}/{pair.quoteToken.symbol}
                        </div>
                        <div className="text-[11px] text-slate-500 capitalize">
                          {pair.chainId} · {pair.dexId}
                        </div>
                      </div>
                    </div>
                  </td>
                  <td className="py-2.5 px-3 text-right text-slate-900 dark:text-slate-100">
                    {formatPrice(pair.priceUsd)}
                  </td>
                  <td
                    className={`py-2.5 px-3 text-right ${
                      pair.priceChange1h >= 0 ? 'text-emerald-500' : 'text-rose-500'
                    }`}
                  >
                    {formatPct(pair.priceChange1h)}
                  </td>
                  <td
                    className={`py-2.5 px-3 text-right font-semibold ${
                      pair.priceChange24h >= 0 ? 'text-emerald-500' : 'text-rose-500'
                    }`}
                  >
                    {formatPct(pair.priceChange24h)}
                  </td>
                  <td className="py-2.5 px-3 text-right text-slate-700 dark:text-slate-300">
                    {formatCompactUsd(pair.volume24h)}
                  </td>
                  <td className="py-2.5 px-3 text-right text-slate-900 dark:text-slate-100 font-medium">
                    {formatCompactUsd(pair.liquidityUsd)}
                  </td>
                  <td className="py-2.5 px-3 text-right text-slate-700 dark:text-slate-300">
                    {pair.fdv > 0 ? formatCompactUsd(pair.fdv) : '—'}
                  </td>
                  <td className="py-2.5 px-3 text-right text-[11px]">
                    <span className="text-emerald-500">{pair.txns24hBuys}</span>
                    <span className="text-slate-400 mx-1">/</span>
                    <span className="text-rose-500">{pair.txns24hSells}</span>
                  </td>
                  <td className="py-2.5 px-4 text-right font-sans">
                    <div className="inline-flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() =>
                          onNavigate(`/tools/token-safety-checklist?q=${encodeURIComponent(pair.baseToken.symbol)}`)
                        }
                        className="text-xs font-semibold text-emerald-600 dark:text-emerald-400 hover:underline cursor-pointer"
                      >
                        {t.screener.auditAction}
                      </button>
                      <a
                        href={pair.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-slate-400 hover:text-slate-700 dark:hover:text-white"
                        aria-label="DexScreener"
                      >
                        <ExternalLink className="w-3.5 h-3.5" />
                      </a>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
};

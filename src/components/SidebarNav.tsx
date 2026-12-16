import React from 'react';
import {
  Activity,
  BarChart3,
  BookOpen,
  Calculator,
  Compass,
  Flame,
  Globe,
  Layers,
  Moon,
  RefreshCw,
  ShieldAlert,
  Star,
  Sun,
  X,
} from 'lucide-react';
import { getT, SUPPORTED_LANGUAGES } from '../i18n/translations';
import { Language, MarketAsset } from '../types/market';
import { formatPct, formatPrice } from '../utils/format';
import { CoinLogo } from './CoinLogo';
import { MemeTrackLogo } from './MemeTrackLogo';

interface SidebarNavProps {
  currentPath: string;
  onNavigate: (path: string) => void;
  assets: MarketAsset[];
  watchlist: string[];
  lang: Language;
  setLang: (l: Language) => void;
  theme: 'dark' | 'light';
  setTheme: (t: 'dark' | 'light') => void;
  refreshing: boolean;
  onRefresh: () => void;
  mobileOpen: boolean;
  setMobileOpen: (v: boolean) => void;
}

export const SidebarNav: React.FC<SidebarNavProps> = ({
  currentPath,
  onNavigate,
  assets,
  watchlist,
  lang,
  setLang,
  theme,
  setTheme,
  refreshing,
  onRefresh,
  mobileOpen,
  setMobileOpen,
}) => {
  const t = getT(lang);

  const groups = [
    {
      heading: t.nav.terminalGroup,
      items: [
        { label: t.nav.overview, path: '/', icon: Activity },
        { label: t.nav.liqHeatmap, path: '/liquidation-heatmap', icon: Flame },
        { label: 'Fullscreen Liq Map', path: '/liq-map', icon: Flame },
        { label: t.nav.treemap, path: '/heatmap', icon: Layers },
      ],
    },
    {
      heading: t.nav.derivativesGroup,
      items: [
        { label: t.nav.fundingMatrix, path: '/funding-rates', icon: BarChart3 },
        { label: t.nav.openInterest, path: '/open-interest', icon: Compass },
        { label: t.nav.dexScreener, path: '/screener', icon: ShieldAlert },
      ],
    },
    {
      heading: t.nav.suiteGroup,
      items: [
        { label: 'Prop Firms', path: '/prop-firms', icon: ShieldAlert },
        { label: t.nav.calculators, path: '/tools', icon: Calculator },
        { label: t.nav.academy, path: '/academy', icon: BookOpen },
        { label: t.nav.glossary, path: '/glossary', icon: BookOpen },
      ],
    },
  ];

  const isActive = (path: string) => {
    if (path === '/') return currentPath === '/';
    if (path === '/liquidation-heatmap') {
      return (
        currentPath.startsWith('/liquidation-heatmap') ||
        currentPath.startsWith('/liquidations')
      );
    }
    if (path === '/academy') {
      return currentPath === '/academy' || currentPath.startsWith('/guides/');
    }
    return currentPath.startsWith(path);
  };

  const watchlistAssets = watchlist
    .map((sym) => assets.find((a) => a.symbol === sym))
    .filter((a): a is MarketAsset => Boolean(a))
    .slice(0, 6);

  const handleGo = (path: string) => {
    onNavigate(path);
    setMobileOpen(false);
  };

  const content = (
    <div className="flex flex-col h-full justify-between bg-white dark:bg-[#070A12] border-r border-slate-200 dark:border-[#182032] select-none">
      <div className="flex-1 overflow-y-auto no-scrollbar">
        <div className="h-14 px-4 border-b border-slate-200 dark:border-[#182032] flex items-center justify-between">
          <a
            href="/"
            onClick={(e) => {
              e.preventDefault();
              handleGo('/');
            }}
            className="inline-flex items-center"
          >
            <MemeTrackLogo compact showDomain />
          </a>

          {mobileOpen && (
            <button
              type="button"
              onClick={() => setMobileOpen(false)}
              className="lg:hidden p-1.5 rounded text-slate-500 hover:text-slate-900 dark:hover:text-white cursor-pointer"
              aria-label={t.nav.closeSidebar}
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>

        <nav className="p-3.5 space-y-5" aria-label="Workspace navigation">
          {groups.map((grp) => (
            <div key={grp.heading} className="space-y-1">
              <div className="px-2.5 text-[11px] font-medium text-slate-400 dark:text-slate-500">
                {grp.heading}
              </div>
              {grp.items.map((item) => {
                const Icon = item.icon;
                const active = isActive(item.path);
                return (
                  <a
                    key={item.path}
                    href={item.path}
                    onClick={(e) => {
                      e.preventDefault();
                      handleGo(item.path);
                    }}
                    className={`flex items-center gap-2.5 px-2.5 py-2 rounded-md text-xs font-medium transition-all duration-150 whitespace-nowrap shrink-0 ${
                      active
                        ? 'bg-emerald-500/12 text-emerald-600 dark:text-emerald-400 font-semibold'
                        : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-[#0E1422] hover:text-slate-900 dark:hover:text-slate-100'
                    }`}
                  >
                    <Icon className="w-4 h-4 shrink-0" />
                    <span className="truncate">{item.label}</span>
                  </a>
                );
              })}
            </div>
          ))}

          {watchlistAssets.length > 0 && (
            <div className="pt-3 border-t border-slate-100 dark:border-[#141C2B] space-y-1">
              <div className="px-2.5 flex items-center justify-between text-[11px] font-medium text-slate-400 dark:text-slate-500">
                <span>{t.nav.watchlist}</span>
                <Star className="w-3 h-3 text-amber-400" />
              </div>
              {watchlistAssets.map((a) => {
                const pos = a.change24h >= 0;
                const active = currentPath === `/token/${a.symbol.toLowerCase()}`;
                return (
                  <button
                    key={a.symbol}
                    type="button"
                    onClick={() => handleGo(`/token/${a.symbol.toLowerCase()}`)}
                    className={`group w-full flex items-center justify-between px-2 py-1.5 rounded-md text-xs font-mono tabular-nums transition-colors cursor-pointer ${
                      active
                        ? 'bg-slate-100 dark:bg-[#0F172A] text-slate-900 dark:text-white'
                        : 'hover:bg-slate-100 dark:hover:bg-[#0E1422] text-slate-700 dark:text-slate-300'
                    }`}
                  >
                    <span className="flex items-center gap-2 min-w-0">
                      <CoinLogo symbol={a.symbol} name={a.name} imageUrl={a.imageUrl} category={a.category} size="xs" />
                      <span className="font-display font-bold truncate">{a.symbol}</span>
                    </span>
                    <span className="flex items-center gap-1.5 shrink-0">
                      <span className="text-[11px] text-slate-500 dark:text-slate-400">
                        {formatPrice(a.price)}
                      </span>
                      <span className={`text-[10px] font-semibold ${pos ? 'text-emerald-500' : 'text-rose-500'}`}>
                        {formatPct(a.change24h, 1)}
                      </span>
                    </span>
                  </button>
                );
              })}
            </div>
          )}
        </nav>
      </div>

      {/* Bottom Workspace Language Grid + Utility Controls */}
      <div className="p-3.5 border-t border-slate-200 dark:border-[#182032] space-y-2.5">
        <div className="grid grid-cols-6 gap-1" role="group" aria-label={t.nav.langLabel}>
          {SUPPORTED_LANGUAGES.map((opt) => (
            <button
              key={opt.code}
              type="button"
              onClick={() => setLang(opt.code)}
              title={opt.native}
              className={`py-1 text-[10px] font-mono font-semibold rounded border transition-colors cursor-pointer ${
                lang === opt.code
                  ? 'border-emerald-500 bg-emerald-500/15 text-emerald-600 dark:text-emerald-400'
                  : 'border-slate-200 dark:border-[#1B2436] bg-slate-50 dark:bg-[#0B0F19] text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              {opt.label}
            </button>
          ))}
        </div>

        <div className="flex items-center justify-between gap-2">
          <button
            type="button"
            onClick={onRefresh}
            title={t.nav.refreshAria}
            className="p-2 rounded-md border border-slate-200 dark:border-[#1B2436] bg-slate-50 dark:bg-[#0B0F19] text-slate-600 dark:text-slate-300 hover:border-emerald-500 hover:text-emerald-500 transition-colors cursor-pointer"
            aria-label={t.nav.refreshAria}
          >
            <RefreshCw className={`w-3.5 h-3.5 ${refreshing ? 'animate-spin' : ''}`} />
          </button>

          <div className="flex-1 flex items-center justify-center gap-1.5 py-1.5 px-2 rounded-md border border-slate-200 dark:border-[#1B2436] bg-slate-50 dark:bg-[#0B0F19] text-[11px] font-medium text-slate-600 dark:text-slate-300">
            <Globe className="w-3 h-3 text-emerald-500 shrink-0" />
            <span className="truncate">
              {SUPPORTED_LANGUAGES.find((l) => l.code === lang)?.native ?? 'English'}
            </span>
          </div>

          <button
            type="button"
            onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
            className="p-2 rounded-md border border-slate-200 dark:border-[#1B2436] bg-slate-50 dark:bg-[#0B0F19] text-slate-600 dark:text-slate-300 hover:border-emerald-500 hover:text-emerald-500 transition-colors cursor-pointer"
            aria-label={t.nav.themeAria}
          >
            {theme === 'dark' ? <Sun className="w-3.5 h-3.5" /> : <Moon className="w-3.5 h-3.5" />}
          </button>
        </div>
      </div>
    </div>
  );

  return (
    <>
      <aside className="hidden lg:block w-60 shrink-0 sticky top-0 h-screen z-30">
        {content}
      </aside>

      {mobileOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div
            className="fixed inset-0 bg-black/60 backdrop-blur-xs"
            onClick={() => setMobileOpen(false)}
          />
          <aside className="relative w-64 max-w-[82vw] h-full z-10">{content}</aside>
        </div>
      )}
    </>
  );
};

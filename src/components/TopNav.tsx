import React, { useMemo, useState } from 'react';
import { Menu, Search } from 'lucide-react';
import { GUIDES_CATALOG, TOOLS_CATALOG } from '../data/contentHub';
import { getLocalizedGuide, getLocalizedTool } from '../i18n/catalogI18n';
import { getT } from '../i18n/translations';
import { Language, MarketAsset } from '../types/market';
import { CoinLogo } from './CoinLogo';
import { MemeTrackLogo } from './MemeTrackLogo';

interface TopNavProps {
  currentPath: string;
  onNavigate: (path: string) => void;
  assets: MarketAsset[];
  lang: Language;
  onOpenMobileSidebar: () => void;
}

export const TopNav: React.FC<TopNavProps> = ({
  currentPath,
  onNavigate,
  assets,
  lang,
  onOpenMobileSidebar,
}) => {
  const [quickSearch, setQuickSearch] = useState('');
  const [searchFocused, setSearchFocused] = useState(false);
  const t = getT(lang);

  const breadcrumbLabel = useMemo(() => {
    if (currentPath === '/') return t.nav.overview;
    if (currentPath === '/liquidation-heatmap' || currentPath === '/liquidations') {
      return t.nav.liqHeatmap;
    }
    if (currentPath.startsWith('/liquidation-heatmap/') || currentPath.startsWith('/liquidations/')) {
      const sym = currentPath.split('/')[2]?.toUpperCase() || 'BTC';
      return `${t.nav.liqHeatmap} / ${sym}`;
    }
    if (currentPath === '/heatmap') return t.nav.treemap;
    if (currentPath === '/funding-rates') return t.nav.fundingMatrix;
    if (currentPath === '/open-interest') return t.nav.openInterest;
    if (currentPath === '/screener') return t.nav.dexScreener;
    if (currentPath === '/tools') return t.nav.calculators;
    if (currentPath.startsWith('/tools/')) {
      const slug = currentPath.replace('/tools/', '');
      const found = TOOLS_CATALOG.find((item) => item.slug === slug);
      return found ? getLocalizedTool(found, lang).shortTitle : t.nav.calculators;
    }
    if (currentPath.startsWith('/token/')) {
      return `${currentPath.replace('/token/', '').toUpperCase()} / ${t.canvas.perpSuffix}`;
    }
    if (currentPath === '/glossary') return t.nav.glossary;
    if (currentPath.startsWith('/guides/')) {
      const slug = currentPath.replace('/guides/', '');
      const found = GUIDES_CATALOG.find((item) => item.slug === slug);
      return found ? getLocalizedGuide(found, lang).title : t.nav.academy;
    }
    if (currentPath === '/academy') return t.nav.academy;
    return t.nav.terminalGroup;
  }, [currentPath, lang, t]);

  const searchResults = useMemo(() => {
    const q = quickSearch.trim().toLowerCase();
    if (!q) return [];
    const matchedAssets = assets.filter(
      (a) => a.symbol.toLowerCase().includes(q) || a.name.toLowerCase().includes(q)
    );
    const liqHits = matchedAssets.slice(0, 3).map((a) => ({
      label: `${a.symbol} ${t.nav.liqHeatmap}`,
      type: t.nav.typeLiqMap,
      path: `/liquidation-heatmap/${a.symbol.toLowerCase()}`,
      asset: a,
    }));
    const tokenHits = matchedAssets.slice(0, 4).map((a) => ({
      label: `${a.symbol} — ${a.name}`,
      type: t.nav.typeToken,
      path: `/token/${a.symbol.toLowerCase()}`,
      asset: a,
    }));
    const toolHits = TOOLS_CATALOG.filter((item) => {
      const loc = getLocalizedTool(item, lang);
      return (
        item.title.toLowerCase().includes(q) ||
        loc.title.toLowerCase().includes(q) ||
        loc.shortTitle.toLowerCase().includes(q)
      );
    })
      .slice(0, 3)
      .map((item) => ({
        label: getLocalizedTool(item, lang).title,
        type: t.nav.typeTool,
        path: `/tools/${item.slug}`,
        asset: undefined as MarketAsset | undefined,
      }));
    const guideHits = GUIDES_CATALOG.filter((g) => {
      const loc = getLocalizedGuide(g, lang);
      return g.title.toLowerCase().includes(q) || loc.title.toLowerCase().includes(q);
    })
      .slice(0, 2)
      .map((g) => ({
        label: getLocalizedGuide(g, lang).title,
        type: t.nav.typeGuide,
        path: `/guides/${g.slug}`,
        asset: undefined as MarketAsset | undefined,
      }));
    return [...liqHits, ...tokenHits, ...toolHits, ...guideHits];
  }, [quickSearch, assets, lang, t]);

  const handleSelect = (path: string) => {
    onNavigate(path);
    setQuickSearch('');
    setSearchFocused(false);
  };

  return (
    <header className="sticky top-0 z-20 h-14 border-b border-slate-200 dark:border-[#182032] bg-white/95 dark:bg-[#060810]/95 backdrop-blur-md">
      <div className="h-full px-4 sm:px-6 flex items-center justify-between gap-4">
        <div className="flex items-center gap-3 min-w-0">
          <button
            type="button"
            onClick={onOpenMobileSidebar}
            className="lg:hidden p-1.5 rounded-md border border-slate-200 dark:border-[#1B2436] text-slate-700 dark:text-slate-200 cursor-pointer shrink-0"
            aria-label={t.nav.openSidebar}
          >
            <Menu className="w-4 h-4" />
          </button>

          <a
            href="/"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('/');
            }}
            className="lg:hidden inline-flex items-center whitespace-nowrap shrink-0"
          >
            <MemeTrackLogo compact showDomain={false} />
          </a>

          <div className="hidden lg:flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400 truncate">
            <button
              type="button"
              onClick={() => onNavigate('/')}
              className="hover:text-slate-900 dark:hover:text-white transition-colors cursor-pointer"
            >
              {t.nav.workspace}
            </button>
            <span>/</span>
            <span className="font-semibold text-slate-900 dark:text-slate-100 truncate">
              {breadcrumbLabel}
            </span>
          </div>
        </div>

        <div className="flex items-center gap-3 shrink-0">
          <div className="relative">
            <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={quickSearch}
              onFocus={() => setSearchFocused(true)}
              onBlur={() => setTimeout(() => setSearchFocused(false), 180)}
              onChange={(e) => setQuickSearch(e.target.value)}
              placeholder={t.nav.searchPlaceholder}
              className="w-40 sm:w-64 pl-8 pr-3 py-1.5 text-xs rounded-md border border-slate-200 dark:border-[#1B2436] bg-slate-50 dark:bg-[#0B0F19] text-slate-900 dark:text-white focus:outline-none focus:border-emerald-500 transition-colors"
            />
            {searchFocused && searchResults.length > 0 && (
              <div className="absolute right-0 mt-1.5 w-80 rounded-md border border-slate-200 dark:border-[#1B2436] bg-white dark:bg-[#0B0F19] shadow-xl z-50 divide-y divide-slate-100 dark:divide-[#151D2E]">
                {searchResults.map((res) => (
                  <button
                    key={res.path}
                    type="button"
                    onMouseDown={() => handleSelect(res.path)}
                    className="group w-full px-3 py-2 text-left hover:bg-slate-50 dark:hover:bg-[#111827] flex items-center justify-between gap-2 text-xs cursor-pointer"
                  >
                    <span className="flex items-center gap-2 min-w-0">
                      {res.asset && (
                        <CoinLogo
                          symbol={res.asset.symbol}
                          name={res.asset.name}
                          imageUrl={res.asset.imageUrl}
                          category={res.asset.category}
                          size="xs"
                        />
                      )}
                      <span className="truncate text-slate-900 dark:text-white font-medium">{res.label}</span>
                    </span>
                    <span className="text-[10px] font-mono text-emerald-500 shrink-0">{res.type}</span>
                  </button>
                ))}
              </div>
            )}
          </div>

          <button
            type="button"
            onClick={() => onNavigate('/liquidation-heatmap')}
            className="hidden sm:inline-flex items-center justify-center px-3.5 py-1.5 text-xs font-semibold rounded-md bg-emerald-600 hover:bg-emerald-500 text-white transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            {t.nav.liqMapCta}
          </button>
        </div>
      </div>
    </header>
  );
};

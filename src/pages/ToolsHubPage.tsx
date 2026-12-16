import React, { useState } from 'react';
import { Activity, ArrowUpRight } from 'lucide-react';
import { TOOLS_CATALOG } from '../data/contentHub';
import { getLocalizedTool } from '../i18n/catalogI18n';
import { getT } from '../i18n/translations';
import { Language } from '../types/market';

interface ToolsHubPageProps {
  onNavigate: (path: string) => void;
  lang: Language;
}

const TOOLS_BANNER_IMG = '/src/assets/images/arbitrage_network_visual_1797421705430.jpg';

export const ToolsHubPage: React.FC<ToolsHubPageProps> = ({ onNavigate, lang }) => {
  const t = getT(lang);
  const [catFilter, setCatFilter] = useState('All');
  const [imgBroken, setImgBroken] = useState(false);
  const categories = ['All', ...Array.from(new Set(TOOLS_CATALOG.map((item) => item.category)))];

  const list =
    catFilter === 'All' ? TOOLS_CATALOG : TOOLS_CATALOG.filter((item) => item.category === catFilter);

  const getCatLabel = (canonicalCat: string) => {
    if (canonicalCat === 'All') return t.tools.allCat;
    const sample = TOOLS_CATALOG.find((item) => item.category === canonicalCat);
    return sample ? getLocalizedTool(sample, lang).category : canonicalCat;
  };

  return (
    <div className="space-y-8">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
        <div className="lg:col-span-8 p-6 rounded-lg border border-slate-200 dark:border-[#1B2436] bg-white dark:bg-[#0B0F19] flex flex-col justify-between gap-4">
          <div>
            <div className="text-xs font-medium text-emerald-600 dark:text-emerald-400">
              {t.tools.kicker}
            </div>
            <h1 className="mt-1 font-display text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white">
              {t.tools.title}
            </h1>
            <p className="mt-1.5 text-sm text-slate-600 dark:text-slate-400 max-w-2xl">
              {t.tools.subtitle}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-1 p-1 rounded-md bg-slate-100 dark:bg-[#060810] border border-slate-200 dark:border-[#1B2436] self-start">
            {categories.map((c) => (
              <button
                key={c}
                type="button"
                onClick={() => setCatFilter(c)}
                className={`px-3 py-1 text-xs font-medium rounded transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  catFilter === c
                    ? 'bg-white dark:bg-slate-800 text-slate-900 dark:text-white'
                    : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                }`}
              >
                {getCatLabel(c)}
              </button>
            ))}
          </div>
        </div>

        <div className="lg:col-span-4 relative rounded-lg border border-slate-200 dark:border-[#1B2436] bg-[#060810] overflow-hidden min-h-[180px]">
          {imgBroken ? (
            <div className="w-full h-full min-h-[180px] bg-gradient-to-br from-emerald-950/50 via-[#080C16] to-slate-900 flex items-center justify-center">
              <Activity className="w-10 h-10 text-emerald-500/40" />
            </div>
          ) : (
            <img
              src={TOOLS_BANNER_IMG}
              alt={t.tools.quantSuite}
              referrerPolicy="no-referrer"
              onError={() => setImgBroken(true)}
              className="w-full h-full object-cover opacity-85"
            />
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-[#060810] via-[#060810]/30 to-transparent" />
          <div className="absolute bottom-3 left-4 right-4 flex items-center justify-between text-xs font-mono">
            <span className="text-emerald-400 font-semibold">{t.tools.quantSuite}</span>
            <span className="text-slate-300">
              {list.length} {t.tools.activeLabel}
            </span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
        {list.map((tool) => {
          const loc = getLocalizedTool(tool, lang);
          return (
            <button
              key={tool.slug}
              type="button"
              onClick={() => onNavigate(`/tools/${tool.slug}`)}
              className="p-5 rounded-lg border border-slate-200 dark:border-[#1B2436] bg-white dark:bg-[#0B0F19] hover:border-emerald-500 text-left flex flex-col justify-between gap-4 cursor-pointer hover-lift animate-card-rise"
            >
              <div>
                <div className="text-xs text-slate-500 dark:text-slate-400">{loc.category}</div>
                <h2 className="mt-1.5 font-display text-base font-bold text-slate-900 dark:text-white">
                  {loc.title}
                </h2>
                <p className="mt-2 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                  {loc.description}
                </p>
              </div>
              <div className="pt-3 border-t border-slate-100 dark:border-[#151D2E] flex items-center justify-between text-xs font-mono text-emerald-600 dark:text-emerald-400">
                <span className="truncate">{tool.formulaLabel}</span>
                <ArrowUpRight className="w-4 h-4 shrink-0 ml-2" />
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
};

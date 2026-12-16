import React from 'react';
import { GUIDES_CATALOG, TOOLS_CATALOG } from '../data/contentHub';
import { getLocalizedGuide, getLocalizedTool } from '../i18n/catalogI18n';
import { getT } from '../i18n/translations';
import { Language } from '../types/market';
import { MemeTrackLogo } from './MemeTrackLogo';

interface FooterProps {
  onNavigate: (path: string) => void;
  lang: Language;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate, lang }) => {
  const t = getT(lang);

  const handleLink = (e: React.MouseEvent, path: string) => {
    e.preventDefault();
    onNavigate(path);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const popularTokens = ['BTC', 'ETH', 'SOL', 'DOGE', 'PEPE', 'WIF', 'BONK', 'SHIB', 'POPCAT', 'BRETT', 'TRUMP', 'PENGU'];

  return (
    <footer className="mt-10 border-t border-slate-200 dark:border-[#1B2436] bg-white dark:bg-[#0B0F19]">
      <div className="w-full px-4 sm:px-6 py-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-8">
          <div className="lg:col-span-1">
            <a
              href="/"
              onClick={(e) => handleLink(e, '/')}
              className="inline-flex items-center"
            >
              <MemeTrackLogo compact showDomain />
            </a>
            <p className="mt-3 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
              {t.footer.tagline}
            </p>
          </div>

          <div>
            <h3 className="text-xs font-semibold text-slate-900 dark:text-white mb-3">
              {t.footer.colMarkets}
            </h3>
            <ul className="space-y-2 text-xs text-slate-600 dark:text-slate-400">
              <li><a href="/" onClick={(e) => handleLink(e, '/')} className="hover:text-emerald-500 transition-colors">{t.nav.overview}</a></li>
              <li><a href="/liquidation-heatmap" onClick={(e) => handleLink(e, '/liquidation-heatmap')} className="hover:text-emerald-500 transition-colors font-medium text-emerald-500">{t.nav.liqHeatmap}</a></li>
              <li><a href="/heatmap" onClick={(e) => handleLink(e, '/heatmap')} className="hover:text-emerald-500 transition-colors">{t.nav.treemap}</a></li>
              <li><a href="/funding-rates" onClick={(e) => handleLink(e, '/funding-rates')} className="hover:text-emerald-500 transition-colors">{t.nav.fundingMatrix}</a></li>
              <li><a href="/open-interest" onClick={(e) => handleLink(e, '/open-interest')} className="hover:text-emerald-500 transition-colors">{t.nav.openInterest}</a></li>
              <li><a href="/screener" onClick={(e) => handleLink(e, '/screener')} className="hover:text-emerald-500 transition-colors">{t.nav.dexScreener}</a></li>
              <li><a href="/prop-firms" onClick={(e) => handleLink(e, '/prop-firms')} className="hover:text-emerald-500 transition-colors font-semibold text-emerald-400">Prop Firms</a></li>
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-semibold text-slate-900 dark:text-white mb-3">
              {t.footer.colTools}
            </h3>
            <ul className="space-y-2 text-xs text-slate-600 dark:text-slate-400">
              {TOOLS_CATALOG.map((tool) => {
                const loc = getLocalizedTool(tool, lang);
                return (
                  <li key={tool.slug}>
                    <a
                      href={`/tools/${tool.slug}`}
                      onClick={(e) => handleLink(e, `/tools/${tool.slug}`)}
                      className="hover:text-emerald-500 transition-colors"
                    >
                      {loc.shortTitle}
                    </a>
                  </li>
                );
              })}
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-semibold text-slate-900 dark:text-white mb-3">
              {t.footer.colTokens}
            </h3>
            <div className="grid grid-cols-2 gap-y-2 gap-x-4 text-xs text-slate-600 dark:text-slate-400">
              {popularTokens.map((sym) => (
                <a
                  key={sym}
                  href={`/token/${sym.toLowerCase()}`}
                  onClick={(e) => handleLink(e, `/token/${sym.toLowerCase()}`)}
                  className="hover:text-emerald-500 transition-colors font-mono"
                >
                  {sym}/USDT
                </a>
              ))}
            </div>
          </div>

          <div>
            <h3 className="text-xs font-semibold text-slate-900 dark:text-white mb-3">
              {t.footer.colAcademy}
            </h3>
            <ul className="space-y-2 text-xs text-slate-600 dark:text-slate-400">
              <li>
                <a href="/glossary" onClick={(e) => handleLink(e, '/glossary')} className="hover:text-emerald-500 transition-colors font-medium text-slate-800 dark:text-slate-200">
                  {t.nav.glossary}
                </a>
              </li>
              {GUIDES_CATALOG.slice(0, 5).map((g) => (
                <li key={g.slug}>
                  <a
                    href={`/guides/${g.slug}`}
                    onClick={(e) => handleLink(e, `/guides/${g.slug}`)}
                    className="hover:text-emerald-500 transition-colors line-clamp-1"
                  >
                    {getLocalizedGuide(g, lang).title}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-slate-200 dark:border-slate-800/80 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-slate-500 dark:text-slate-500">
          <p>© {new Date().getFullYear()} MemeTrack (memetrack.fun). {t.footer.copyright}</p>
          <p>{t.footer.disclaimer}</p>
        </div>
      </div>
    </footer>
  );
};

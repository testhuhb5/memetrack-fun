import React, { useMemo, useState } from 'react';
import { Activity, ArrowLeft, Search } from 'lucide-react';
import { GLOSSARY_TERMS, GUIDES_CATALOG } from '../data/contentHub';
import { getLocalizedGlossary, getLocalizedGuide } from '../i18n/catalogI18n';
import { getT } from '../i18n/translations';
import { Language } from '../types/market';

const ACADEMY_BANNER_IMG = '/src/assets/images/heatmap_engine_visual_1797421704444.jpg';

interface AcademyPageProps {
  mode: 'hub' | 'guide' | 'glossary';
  guideSlug?: string;
  onNavigate: (path: string) => void;
  lang: Language;
}

export const AcademyPage: React.FC<AcademyPageProps> = ({
  mode,
  guideSlug,
  onNavigate,
  lang,
}) => {
  const t = getT(lang);
  const [glossaryQuery, setGlossaryQuery] = useState('');
  const [glossaryCat, setGlossaryCat] = useState('All');
  const [imgBroken, setImgBroken] = useState(false);

  const activeGuide = useMemo(
    () => GUIDES_CATALOG.find((g) => g.slug === guideSlug) ?? GUIDES_CATALOG[0],
    [guideSlug]
  );

  const localizedGuide = useMemo(
    () => getLocalizedGuide(activeGuide, lang),
    [activeGuide, lang]
  );

  const filteredGlossary = useMemo(() => {
    const q = glossaryQuery.trim().toLowerCase();
    return GLOSSARY_TERMS.filter((item) => {
      const catOk = glossaryCat === 'All' || item.category === glossaryCat;
      if (!catOk) return false;
      if (!q) return true;
      const loc = getLocalizedGlossary(item, lang);
      return (
        item.term.toLowerCase().includes(q) ||
        item.shortDef.toLowerCase().includes(q) ||
        loc.term.toLowerCase().includes(q) ||
        loc.shortDef.toLowerCase().includes(q) ||
        loc.example.toLowerCase().includes(q)
      );
    });
  }, [glossaryQuery, glossaryCat, lang]);

  if (mode === 'guide') {
    return (
      <article className="max-w-3xl mx-auto space-y-8 animate-card-rise">
        <button
          type="button"
          onClick={() => onNavigate('/academy')}
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-600 dark:text-emerald-400 hover:underline cursor-pointer"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          {t.academy.backToAcademy}
        </button>

        <header className="space-y-3 pb-6 border-b border-slate-200 dark:border-slate-800">
          <div className="text-xs text-slate-500 dark:text-slate-400">
            {localizedGuide.category} · {localizedGuide.readTime} · {localizedGuide.publishedAt}
          </div>
          <h1 className="font-display text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white leading-tight">
            {localizedGuide.title}
          </h1>
          <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-400">
            {localizedGuide.summary}
          </p>
        </header>

        <div className="space-y-8">
          {localizedGuide.sections.map((sec, idx) => (
            <section key={idx} className="space-y-3">
              <h2 className="font-display text-lg font-bold text-slate-900 dark:text-white">
                {sec.heading}
              </h2>
              {sec.body.map((para, pIdx) => (
                <p key={pIdx} className="text-sm leading-7 text-slate-700 dark:text-slate-300">
                  {para}
                </p>
              ))}
            </section>
          ))}
        </div>

        {localizedGuide.faqs.length > 0 && (
          <section className="pt-6 border-t border-slate-200 dark:border-slate-800 space-y-4">
            <h2 className="font-display text-lg font-bold text-slate-900 dark:text-white">
              {t.academy.faqTitle}
            </h2>
            <div className="space-y-3">
              {localizedGuide.faqs.map((f, i) => (
                <div
                  key={i}
                  className="p-4 rounded-lg border border-slate-200 dark:border-[#1B2436] bg-white dark:bg-[#0B0F19]"
                >
                  <h3 className="text-sm font-semibold text-slate-900 dark:text-white">{f.q}</h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-slate-600 dark:text-slate-400">{f.a}</p>
                </div>
              ))}
            </div>
          </section>
        )}
      </article>
    );
  }

  if (mode === 'glossary') {
    const cats = ['All', 'Derivatives', 'On-Chain DEX', 'Risk & Execution', 'Market Structure'];
    const getGlossaryCatLabel = (canonicalCat: string) => {
      if (canonicalCat === 'All') return t.academy.glossaryAll;
      const sample = GLOSSARY_TERMS.find((item) => item.category === canonicalCat);
      return sample ? getLocalizedGlossary(sample, lang).category : canonicalCat;
    };

    return (
      <div className="space-y-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <h1 className="font-display text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white">
              {t.academy.glossaryTitle}
            </h1>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
              {t.academy.glossarySubtitle}
            </p>
          </div>

          <div className="relative w-full md:w-72">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={glossaryQuery}
              onChange={(e) => setGlossaryQuery(e.target.value)}
              placeholder={t.academy.glossaryPlaceholder}
              className="w-full pl-9 pr-3 py-2 text-xs rounded-md border border-slate-200 dark:border-slate-700 bg-white dark:bg-[#0F1623] text-slate-900 dark:text-white"
            />
          </div>
        </div>

        <div className="flex flex-wrap gap-1.5">
          {cats.map((c) => (
            <button
              key={c}
              type="button"
              onClick={() => setGlossaryCat(c)}
              className={`px-3 py-1.5 text-xs font-medium rounded-md cursor-pointer transition-colors ${
                glossaryCat === c
                  ? 'bg-emerald-600 text-white'
                  : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300'
              }`}
            >
              {getGlossaryCatLabel(c)}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {filteredGlossary.map((item) => {
            const loc = getLocalizedGlossary(item, lang);
            return (
              <div
                key={item.term}
                className="p-5 rounded-lg border border-slate-200 dark:border-[#1B2436] bg-white dark:bg-[#0B0F19] space-y-2.5 hover-lift animate-card-rise"
              >
                <div className="text-[11px] text-slate-500 dark:text-slate-400">{loc.category}</div>
                <h2 className="font-display text-base font-bold text-slate-900 dark:text-white">{loc.term}</h2>
                <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                  {loc.shortDef}
                </p>
                {item.formula && (
                  <div className="px-3 py-1.5 rounded bg-slate-50 dark:bg-[#060810] border border-slate-100 dark:border-[#151D2E] font-mono text-[11px] text-emerald-600 dark:text-emerald-400">
                    {item.formula}
                  </div>
                )}
                <div className="text-[11px] text-slate-500 dark:text-slate-400">
                  <strong className="text-slate-700 dark:text-slate-300">{t.academy.exampleLabel}</strong> {loc.example}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    );
  }

  // Academy Hub
  return (
    <div className="space-y-8">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
        <div className="lg:col-span-8 p-6 rounded-lg border border-slate-200 dark:border-[#1B2436] bg-white dark:bg-[#0B0F19] flex flex-col justify-between gap-4">
          <div>
            <div className="text-xs font-medium text-emerald-600 dark:text-emerald-400">
              {t.academy.hubKicker}
            </div>
            <h1 className="mt-1 font-display text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white">
              {t.academy.hubTitle}
            </h1>
            <p className="mt-1.5 text-sm text-slate-600 dark:text-slate-400 max-w-2xl">
              {t.academy.hubSubtitle}
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('/glossary')}
            className="px-4 py-2 text-xs font-semibold rounded-md bg-emerald-600 hover:bg-emerald-500 text-white self-start cursor-pointer transition-colors"
          >
            {t.academy.openGlossaryBtn} ({GLOSSARY_TERMS.length})
          </button>
        </div>

        <div className="lg:col-span-4 relative rounded-lg border border-slate-200 dark:border-[#1B2436] bg-[#060810] overflow-hidden min-h-[180px]">
          {imgBroken ? (
            <div className="w-full h-full min-h-[180px] bg-gradient-to-br from-emerald-950/50 via-[#080C16] to-slate-900 flex items-center justify-center">
              <Activity className="w-10 h-10 text-emerald-500/40" />
            </div>
          ) : (
            <img
              src={ACADEMY_BANNER_IMG}
              alt={t.academy.hubTitle}
              referrerPolicy="no-referrer"
              onError={() => setImgBroken(true)}
              className="w-full h-full object-cover opacity-85"
            />
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-[#060810] via-[#060810]/30 to-transparent" />
          <div className="absolute bottom-3 left-4 right-4 flex items-center justify-between text-xs font-mono">
            <span className="text-emerald-400 font-semibold">
              {GUIDES_CATALOG.length} {t.academy.playbooksSuffix}
            </span>
            <span className="text-slate-300">
              {GLOSSARY_TERMS.length} {t.academy.glossaryEntriesSuffix}
            </span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {GUIDES_CATALOG.map((g) => {
          const loc = getLocalizedGuide(g, lang);
          return (
            <button
              key={g.slug}
              type="button"
              onClick={() => onNavigate(`/guides/${g.slug}`)}
              className="p-5 rounded-lg border border-slate-200 dark:border-[#1B2436] bg-white dark:bg-[#0B0F19] hover:border-emerald-500 text-left flex flex-col justify-between gap-4 cursor-pointer hover-lift animate-card-rise"
            >
              <div>
                <div className="text-xs text-slate-500 dark:text-slate-400">
                  {loc.category} · {loc.readTime} · {loc.publishedAt}
                </div>
                <h2 className="mt-2 font-display text-base font-bold text-slate-900 dark:text-white leading-snug">
                  {loc.title}
                </h2>
                <p className="mt-2 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                  {loc.summary}
                </p>
              </div>
              <span className="text-xs font-semibold text-emerald-600 dark:text-emerald-400">
                {t.academy.readGuideCta}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
};

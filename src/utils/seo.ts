export interface SeoConfig {
  title: string;
  description: string;
  path: string;
  schemaType?: 'WebApplication' | 'Article' | 'FAQPage' | 'Dataset';
  faqs?: { q: string; a: string }[];
  articleDate?: string;
  breadcrumbs?: { name: string; path: string }[];
  datasetName?: string;
}

const SITE_URL = 'https://memetrack.fun';

export function toCanonicalUrl(path: string): string {
  const clean = (path || '/').split('?')[0].split('#')[0].trim();
  if (!clean || clean === '/') return `${SITE_URL}/`;
  const normalized = clean.startsWith('/') ? clean : `/${clean}`;
  return `${SITE_URL}${normalized.endsWith('/') ? normalized : `${normalized}/`}`;
}

export function applySeo(config: SeoConfig): void {
  const fullTitle = config.title.includes('MemeTrack')
    ? config.title
    : `${config.title} — MemeTrack`;
  const canonicalHref = toCanonicalUrl(config.path);

  document.title = fullTitle;

  const setMeta = (selector: string, attr: 'name' | 'property', key: string, content: string) => {
    let el = document.querySelector(selector) as HTMLMetaElement | null;
    if (!el) {
      el = document.createElement('meta');
      el.setAttribute(attr, key);
      document.head.appendChild(el);
    }
    el.setAttribute('content', content);
  };

  setMeta('meta[name="description"]', 'name', 'description', config.description);
  setMeta('meta[property="og:title"]', 'property', 'og:title', fullTitle);
  setMeta('meta[property="og:description"]', 'property', 'og:description', config.description);
  setMeta('meta[property="og:url"]', 'property', 'og:url', canonicalHref);
  setMeta('meta[name="twitter:title"]', 'name', 'twitter:title', fullTitle);
  setMeta('meta[name="twitter:description"]', 'name', 'twitter:description', config.description);

  let canonical = document.querySelector('link[rel="canonical"]') as HTMLLinkElement | null;
  if (!canonical) {
    canonical = document.createElement('link');
    canonical.rel = 'canonical';
    document.head.appendChild(canonical);
  }
  canonical.href = canonicalHref;

  // Multi-entity @graph Schema.org JSON-LD for SEO + GEO (AI Overviews / Perplexity / ChatGPT)
  const scriptEl = document.getElementById('memetrack-jsonld');
  if (scriptEl) {
    const graph: Record<string, unknown>[] = [];

    if (config.breadcrumbs && config.breadcrumbs.length > 0) {
      graph.push({
        '@type': 'BreadcrumbList',
        itemListElement: config.breadcrumbs.map((b, idx) => ({
          '@type': 'ListItem',
          position: idx + 1,
          name: b.name,
          item: toCanonicalUrl(b.path),
        })),
      });
    }

    if (config.schemaType === 'Article') {
      graph.push({
        '@type': 'Article',
        headline: fullTitle,
        description: config.description,
        datePublished: config.articleDate || '2026-12-01',
        dateModified: new Date().toISOString().slice(0, 10),
        publisher: {
          '@type': 'Organization',
          name: 'MemeTrack',
          url: `${SITE_URL}/`,
        },
        mainEntityOfPage: canonicalHref,
      });
    } else if (config.schemaType === 'Dataset') {
      graph.push({
        '@type': 'Dataset',
        name: config.datasetName || fullTitle,
        description: config.description,
        url: canonicalHref,
        creator: {
          '@type': 'Organization',
          name: 'MemeTrack',
          url: `${SITE_URL}/`,
        },
        variableMeasured: [
          'Liquidation Price Clusters',
          'Perpetual Open Interest',
          '8-Hour Funding Rate',
          'Long/Short Account Ratio',
        ],
      });
    } else {
      graph.push({
        '@type': 'WebApplication',
        name: fullTitle,
        url: canonicalHref,
        applicationCategory: 'FinanceApplication',
        operatingSystem: 'All',
        description: config.description,
        offers: {
          '@type': 'Offer',
          price: '0',
          priceCurrency: 'USD',
        },
      });
    }

    if (config.faqs && config.faqs.length > 0) {
      graph.push({
        '@type': 'FAQPage',
        mainEntity: config.faqs.map((item) => ({
          '@type': 'Question',
          name: item.q,
          acceptedAnswer: {
            '@type': 'Answer',
            text: item.a,
          },
        })),
      });
    }

    scriptEl.textContent = JSON.stringify({
      '@context': 'https://schema.org',
      '@graph': graph,
    });
  }
}

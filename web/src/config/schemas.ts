import { SITE } from './site';

export interface BreadcrumbItem {
  name: string;
  url: string;
}

export function organizationSchema(siteBase: string) {
  const base = siteBase.replace(/\/$/, '');
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    '@id': `${base}/#organization`,
    name: SITE.name,
    url: base,
    logo: {
      '@type': 'ImageObject',
      url: new URL(SITE.logo, base).href,
    },
    description: SITE.description,
  };
}

export function websiteSchema(siteBase: string) {
  const base = siteBase.replace(/\/$/, '');
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': `${base}/#website`,
    url: base,
    name: SITE.name,
    alternateName: SITE.shortName,
    description: SITE.description,
    publisher: { '@id': `${base}/#organization` },
    inLanguage: SITE.inLanguage,
  };
}

export function homeSchema(siteBase: string) {
  const org = organizationSchema(siteBase);
  const site = websiteSchema(siteBase);
  const { '@context': _c1, ...orgGraph } = org;
  const { '@context': _c2, ...siteGraph } = site;
  return {
    '@context': 'https://schema.org',
    '@graph': [orgGraph, siteGraph],
  };
}

export function webPageSchema(opts: {
  name: string;
  description: string;
  url: string;
  siteBase: string;
  breadcrumbs?: BreadcrumbItem[];
}) {
  const base = opts.siteBase.replace(/\/$/, '');
  const fullUrl = opts.url.startsWith('http') ? opts.url : new URL(opts.url, base).href;
  const pageNode: Record<string, unknown> = {
    '@type': 'WebPage',
    '@id': `${fullUrl}#webpage`,
    url: fullUrl,
    name: opts.name,
    description: opts.description,
    inLanguage: SITE.inLanguage,
    isPartOf: { '@id': `${base}/#website` },
  };

  if (!opts.breadcrumbs?.length) {
    return { '@context': 'https://schema.org', ...pageNode };
  }

  return {
    '@context': 'https://schema.org',
    '@graph': [
      pageNode,
      {
        '@type': 'BreadcrumbList',
        itemListElement: opts.breadcrumbs.map((item, idx) => ({
          '@type': 'ListItem',
          position: idx + 1,
          name: item.name,
          item: item.url.startsWith('http') ? item.url : new URL(item.url, base).href,
        })),
      },
    ],
  };
}

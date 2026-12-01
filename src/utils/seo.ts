import type { Lang } from '../data/types';

export const AUTHOR = {
  name: 'Jorge Beneyto Castelló',
  url: 'https://github.com/jorbencas',
  email: 'jorgebeneytocastello@gmail.com',
} as const;

const segmentLabels: Record<string, { ca: string; es: string }> = {
  mapa: { ca: 'Explorar mapa', es: 'Explorar mapa' },
  refranes: { ca: 'Refranys i expressions', es: 'Refranes y expresiones' },
  categorias: { ca: 'Categories', es: 'Categorías' },
  comarcas: { ca: 'Comarques', es: 'Comarcas' },
  municipios: { ca: 'Municipis', es: 'Municipios' },
  participa: { ca: 'Participa', es: 'Participa' },
  sobre: { ca: 'Sobre el projecte', es: 'Sobre el proyecto' },
};

function titleCase(s: string): string {
  return s.replace(/-/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase());
}

/** JSON-LD @graph: Person + WebSite + WebPage (+ BreadcrumbList) */
export function buildJsonLd(opts: {
  lang: Lang;
  title: string;
  description: string;
  canonical: string;
  alternate: string;
  siteBase: string;
  path: string;
}): Record<string, unknown> {
  const { lang, title, description, canonical, alternate, siteBase, path } = opts;
  const personId = `${siteBase}/#jorge-beneyto-castello`;
  const websiteId = `${siteBase}/#website`;
  const isHome = path === '' || path === '/';

  const breadcrumbs = [
    {
      '@type': 'ListItem',
      position: 1,
      name: "D'ACÍ I D'ALLÀ",
      item: `${siteBase}/${lang}/`,
    },
  ];
  const segments = path.split('/').filter(Boolean);
  segments.forEach((seg, i) => {
    const label =
      (segmentLabels[seg] && segmentLabels[seg][lang]) ||
      (i === segments.length - 1 && decodeURIComponent(seg).length < 60
        ? titleCase(decodeURIComponent(seg))
        : titleCase(seg));
    breadcrumbs.push({
      '@type': 'ListItem',
      position: i + 2,
      name: label,
      item: `${siteBase}/${lang}/${segments.slice(0, i + 1).join('/')}`,
    });
  });

  const graph: Record<string, unknown>[] = [
    {
      '@type': 'Person',
      '@id': personId,
      name: AUTHOR.name,
      url: AUTHOR.url,
      sameAs: [AUTHOR.url, `${AUTHOR.url}?tab=repositories`],
    },
    {
      '@type': 'WebSite',
      '@id': websiteId,
      name: "D'ACÍ I D'ALLÀ",
      alternateName: 'La veu dels nostres pobles',
      description,
      url: `${siteBase}/${lang}/`,
      inLanguage: [lang === 'ca' ? 'val' : 'es', 'val', 'es'],
      author: { '@id': personId },
      creator: { '@id': personId },
      publisher: { '@id': personId },
    },
    {
      '@type': 'WebPage',
      '@id': canonical,
      url: canonical,
      name: title,
      description,
      inLanguage: lang === 'ca' ? 'val' : 'es',
      isPartOf: { '@id': websiteId },
      author: { '@id': personId },
      creator: { '@id': personId },
      primaryImageOfPage: `${siteBase}/og-image.png`,
      datePublished: '2026-12-01',
      dateModified: new Date().toISOString().slice(0, 10),
      breadcrumb: isHome ? undefined : { '@id': `${canonical}#breadcrumb` },
    },
    {
      '@type': 'WebSite',
      '@id': `${canonical}#alternatelang`,
      ...((): Record<string, unknown> => ({}))(),
    },
  ];

  // replace the placeholder alt-lang entry with nothing; add hreflang link via rel (already in head)
  graph.pop();

  if (!isHome) {
    graph.push({
      '@type': 'BreadcrumbList',
      '@id': `${canonical}#breadcrumb`,
      itemListElement: breadcrumbs,
    });
  }

  return {
    '@context': 'https://schema.org',
    '@graph': graph,
  };
}

import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { INDEXABLE_ROUTES, NOINDEX_ROUTES, OG_DEFAULT, SITE_URL } from './seo-routes.mjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const DIST_DIR = path.resolve(__dirname, '../dist');

function escapeHtml(value) {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function replaceMetaTag(html, attrName, attrValue, content) {
  const escaped = escapeHtml(content);
  const pattern = new RegExp(
    `<meta\\s+${attrName}=["']${attrValue}["'][^>]*>`,
    'i'
  );
  const replacement = `<meta ${attrName}="${attrValue}" content="${escaped}" />`;
  if (pattern.test(html)) {
    return html.replace(pattern, replacement);
  }
  return html.replace('</head>', `  ${replacement}\n</head>`);
}

function buildBreadcrumbSchema(items) {
  return {
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: item.name,
      item: item.url.startsWith('http') ? item.url : `${SITE_URL}${item.url}`,
    })),
  };
}

function buildRouteSchema({ routePath, title, description, pageType = 'WebPage', breadcrumbs, image }) {
  const canonical = `${SITE_URL}${routePath}`;
  const graph = [
    {
      '@type': ['PhotographyBusiness', 'LocalBusiness'],
      '@id': `${SITE_URL}/#organization`,
      name: 'DS Photography & Films',
      url: SITE_URL,
      image: image || OG_DEFAULT,
      telephone: '+91-90823-78510',
      email: 'dishantshelar59@gmail.com',
      address: {
        '@type': 'PostalAddress',
        addressLocality: 'Mumbai',
        addressRegion: 'Maharashtra',
        postalCode: '400001',
        addressCountry: 'IN',
      },
      founder: {
        '@type': 'Person',
        name: 'Dishant Shelar',
      },
    },
    {
      '@type': pageType,
      '@id': `${canonical}#webpage`,
      url: canonical,
      name: title,
      description,
      isPartOf: { '@id': `${SITE_URL}/#website` },
      about: { '@id': `${SITE_URL}/#organization` },
      inLanguage: 'en-IN',
    },
    buildBreadcrumbSchema(breadcrumbs),
  ];

  return JSON.stringify({ '@context': 'https://schema.org', '@graph': graph });
}

function wrapMainShell({ eyebrow, h1, lead, bodyParagraphs, ctaLinks, imageUrl, imageAlt }) {
  const paragraphHtml = bodyParagraphs
    .map(
      (p) =>
        `<p style="font-size:1.05rem;line-height:1.75;color:#4A463F;max-width:760px;margin:0 auto 1.25rem;">${escapeHtml(p)}</p>`
    )
    .join('\n        ');

  const linksHtml = (ctaLinks || [])
    .map(
      (link) =>
        `<a href="${escapeHtml(link.href)}" style="background:${link.primary ? '#101010' : '#FAF8F5'};color:${link.primary ? '#FDFCF8' : '#101010'};border:1px solid ${link.primary ? '#101010' : '#E3DBCC'};padding:0.85rem 1.65rem;border-radius:9999px;text-decoration:none;font-size:0.8rem;letter-spacing:0.15em;text-transform:uppercase;font-weight:600;">${escapeHtml(link.label)}</a>`
    )
    .join('\n          ');

  const mediaHtml = imageUrl
    ? `<div style="margin:2rem auto;max-width:760px;"><img src="${escapeHtml(imageUrl)}" alt="${escapeHtml(imageAlt || h1)}" style="width:100%;max-height:460px;object-fit:cover;border-radius:16px;display:block;" loading="eager" /></div>`
    : '';

  return `  <div id="root">
    <header id="site-navbar" style="position:fixed;top:0;left:0;right:0;width:100%;height:60px;z-index:1000;background-color:rgba(253,252,248,0.96);display:flex;align-items:center;padding:0 1.15rem;justify-content:space-between;border-bottom:1px solid #E3DBCC;">
      <a href="/" aria-label="DS Photography &amp; Films Home" style="display:inline-flex;align-items:center;text-decoration:none;">
        <img src="/ds-logo-dark-opt.png" alt="DS Photography &amp; Films — Photographer in Mumbai" width="58" height="42" style="height:42px;width:auto;display:block;border:none;outline:none;" />
      </a>
      <nav aria-label="Main Navigation" style="display:flex;align-items:center;gap:2rem;">
        <a href="/" style="text-decoration:none;color:#101010;font-size:0.8125rem;font-weight:600;letter-spacing:0.16em;text-transform:uppercase;">Home</a>
        <a href="/about" style="text-decoration:none;color:#101010;font-size:0.8125rem;font-weight:600;letter-spacing:0.16em;text-transform:uppercase;">About</a>
        <a href="/photographer-in-mumbai" style="text-decoration:none;color:#101010;font-size:0.8125rem;font-weight:600;letter-spacing:0.16em;text-transform:uppercase;">Mumbai Studio</a>
        <a href="/collections" style="text-decoration:none;color:#101010;font-size:0.8125rem;font-weight:600;letter-spacing:0.16em;text-transform:uppercase;">Collections</a>
        <a href="/services" style="text-decoration:none;color:#101010;font-size:0.8125rem;font-weight:600;letter-spacing:0.16em;text-transform:uppercase;">Services &amp; Pricing</a>
        <a href="/services#book" style="text-decoration:none;color:#FDFCF8;background-color:#101010;padding:0.65rem 1.45rem;border-radius:9999px;font-size:0.75rem;font-weight:600;letter-spacing:0.16em;text-transform:uppercase;">Book a Session</a>
      </nav>
    </header>

    <main style="padding-top:96px;padding-bottom:3rem;background-color:#FDFCF8;color:#101010;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif;max-width:1280px;margin:0 auto;padding-left:1.5rem;padding-right:1.5rem;">
      <section style="text-align:center;padding:2.5rem 1rem 2rem;">
        <p style="font-size:0.75rem;letter-spacing:0.22em;text-transform:uppercase;color:#7A6E5D;margin-bottom:0.75rem;font-weight:600;">${escapeHtml(eyebrow)}</p>
        <h1 style="font-size:clamp(2rem,4vw,3.25rem);line-height:1.15;margin:0 auto 1.25rem;max-width:900px;font-family:Georgia,serif;font-weight:normal;">${escapeHtml(h1)}</h1>
        <p style="font-size:1.125rem;line-height:1.7;max-width:760px;margin:0 auto 1.5rem;color:#2E2B27;">${escapeHtml(lead)}</p>
        ${paragraphHtml}
        <div style="display:flex;justify-content:center;gap:1rem;flex-wrap:wrap;margin:2rem 0;">
          ${linksHtml}
        </div>
        ${mediaHtml}
      </section>
    </main>

    <footer style="background-color:#101010;color:#F3F0E9;padding:2.5rem 1.5rem;font-size:0.875rem;">
      <div style="max-width:1280px;margin:0 auto;display:flex;justify-content:space-between;flex-wrap:wrap;gap:1.5rem;">
        <div>
          <p style="font-size:1.15rem;font-family:Georgia,serif;margin:0 0 0.4rem;color:#FDFCF8;">DS PHOTOGRAPHY &amp; FILMS</p>
          <p style="color:#CBB9A4;margin:0;">Dishant Shelar · Mumbai, Maharashtra, India · +91 90823 78510</p>
        </div>
        <div style="display:flex;gap:1.25rem;flex-wrap:wrap;align-items:center;">
          <a href="/collections/weddings" style="color:#F3F0E9;text-decoration:none;">Weddings</a>
          <a href="/collections/pre-wedding" style="color:#F3F0E9;text-decoration:none;">Pre-Wedding</a>
          <a href="/collections/portraits" style="color:#F3F0E9;text-decoration:none;">Portraits</a>
          <a href="/collections/birthdays" style="color:#F3F0E9;text-decoration:none;">Birthdays</a>
          <a href="/collections/events" style="color:#F3F0E9;text-decoration:none;">Events</a>
          <a href="/collections/commercial" style="color:#F3F0E9;text-decoration:none;">Commercial</a>
          <a href="/terms" style="color:#F3F0E9;text-decoration:none;">Terms</a>
        </div>
      </div>
    </footer>
  </div>`;
}

function buildMinimalNonIndexableShell(heading, subtitle) {
  return `  <div id="root">
    <main style="min-height:100vh;display:flex;align-items:center;justify-content:center;background:#FDFCF8;color:#101010;font-family:sans-serif;text-align:center;padding:2rem;">
      <div>
        <h1 style="font-family:Georgia,serif;font-weight:normal;margin-bottom:0.75rem;">${escapeHtml(heading)}</h1>
        <p style="color:#5A544C;">${escapeHtml(subtitle)}</p>
      </div>
    </main>
  </div>`;
}

function transformHtmlForRoute(baseHtml, route) {
  let html = baseHtml;

  // Strip homepage hero image preload from non-homepage routes
  html = html.replace(
    /\s*<!-- Preload Critical LCP Hero Image[^>]*-->\s*<link[^>]*href="\/images\/landing\/landing-02-400w\.webp"[^>]*>/i,
    ''
  );

  html = html.replace(/<title>[\s\S]*?<\/title>/i, `<title>${escapeHtml(route.title)}</title>`);
  html = replaceMetaTag(html, 'name', 'description', route.description);

  if (route.noindex) {
    html = replaceMetaTag(html, 'name', 'robots', route.robots);
    html = replaceMetaTag(html, 'name', 'googlebot', route.robots);
    html = html.replace(/\s*<link\s+rel=["']canonical["'][^>]*>\s*/gi, '\n  ');
    html = html.replace(
      /<script\s+id=["']dynamic-seo-schema["'][^>]*>[\s\S]*?<\/script>/i,
      '<script id="dynamic-seo-schema" type="application/ld+json"></script>'
    );
    html = html.replace(
      /<div id="root">[\s\S]*?<\/footer>\s*<\/div>/i,
      buildMinimalNonIndexableShell(route.heading, route.subtitle)
    );
    return html;
  }

  const canonical = `${SITE_URL}${route.routePath}`;
  const ogImg = route.ogImage || OG_DEFAULT;

  html = replaceMetaTag(html, 'name', 'keywords', route.keywords);
  html = replaceMetaTag(
    html,
    'name',
    'robots',
    'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1'
  );
  html = html.replace(
    /<link\s+rel=["']canonical["'][^>]*>/i,
    `<link rel="canonical" href="${escapeHtml(canonical)}" />`
  );

  html = replaceMetaTag(html, 'property', 'og:type', route.ogType || 'website');
  html = replaceMetaTag(html, 'property', 'og:title', route.title);
  html = replaceMetaTag(html, 'property', 'og:description', route.description);
  html = replaceMetaTag(html, 'property', 'og:url', canonical);
  html = replaceMetaTag(html, 'property', 'og:image', ogImg);
  html = replaceMetaTag(html, 'property', 'og:image:alt', route.ogAlt || route.title);

  html = replaceMetaTag(html, 'name', 'twitter:title', route.title);
  html = replaceMetaTag(html, 'name', 'twitter:description', route.description);
  html = replaceMetaTag(html, 'name', 'twitter:image', ogImg);

  const schemaJson = buildRouteSchema({
    routePath: route.routePath,
    title: route.title,
    description: route.description,
    pageType: route.pageType,
    breadcrumbs: route.breadcrumbs,
    image: ogImg,
  });

  html = html.replace(
    /<script\s+id=["']dynamic-seo-schema["'][^>]*>[\s\S]*?<\/script>/i,
    `<script id="dynamic-seo-schema" type="application/ld+json">${schemaJson}</script>`
  );

  html = html.replace(
    /<div id="root">[\s\S]*?<\/footer>\s*<\/div>/i,
    wrapMainShell({
      eyebrow: route.eyebrow,
      h1: route.h1,
      lead: route.lead,
      bodyParagraphs: route.bodyParagraphs,
      ctaLinks: route.ctaLinks,
      imageUrl: route.imageUrl,
      imageAlt: route.imageAlt,
    })
  );

  return html;
}

async function main() {
  const basePath = path.join(DIST_DIR, 'index.html');
  const baseHtml = await fs.readFile(basePath, 'utf8');

  if (!baseHtml.includes('<div id="root">') || !baseHtml.includes('id="dynamic-seo-schema"')) {
    throw new Error('dist/index.html is missing expected #root or #dynamic-seo-schema anchors');
  }

  const routesToPrerender = [
    ...INDEXABLE_ROUTES.filter((r) => r.prerenderHtml),
    ...NOINDEX_ROUTES,
  ];

  for (const route of routesToPrerender) {
    const cleanRel = route.routePath.replace(/^\/+/, '');
    const outDir = path.join(DIST_DIR, cleanRel);
    const outFile = path.join(outDir, 'index.html');
    await fs.mkdir(outDir, { recursive: true });
    const rendered = transformHtmlForRoute(baseHtml, route);
    await fs.writeFile(outFile, rendered, 'utf8');
  }

  console.log(`[prerender-routes] Generated ${routesToPrerender.length} route-specific HTML files in dist/`);
}

main().catch((err) => {
  console.error('[prerender-routes] Failed:', err);
  process.exit(1);
});

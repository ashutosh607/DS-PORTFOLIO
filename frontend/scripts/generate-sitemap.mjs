import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { INDEXABLE_ROUTES, SITE_URL } from './seo-routes.mjs';
import { CATEGORIES } from '../src/pages/collections/data/collectionsData.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const PUBLIC_DIR = path.resolve(__dirname, '../public');
const DIST_DIR = path.resolve(__dirname, '../dist');

function escapeXml(value) {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

function buildSitemapXml(routes) {
  const entries = routes
    .map((route) => {
      const loc = `${SITE_URL}${route.routePath}`;
      const imageBlock = route.sitemapImage
        ? `
    <image:image>
      <image:loc>${escapeXml(route.sitemapImage.loc)}</image:loc>
      <image:title>${escapeXml(route.sitemapImage.title)}</image:title>
      <image:caption>${escapeXml(route.sitemapImage.caption)}</image:caption>
    </image:image>`
        : '';

      return `  <url>
    <loc>${escapeXml(loc)}</loc>
    <lastmod>${escapeXml(route.lastmod)}</lastmod>
    <changefreq>${escapeXml(route.changefreq)}</changefreq>
    <priority>${escapeXml(route.priority)}</priority>${imageBlock}
  </url>`;
    })
    .join('\n\n');

  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">

${entries}

</urlset>
`;
}

async function verifyCatalogSyncAndAssets() {
  const seenLocs = new Set();

  for (const route of INDEXABLE_ROUTES) {
    if (!route.routePath.startsWith('/')) {
      throw new Error(`Invalid sitemap routePath: ${route.routePath}`);
    }
    if (route.routePath.includes('?')) {
      throw new Error(`Query parameters not allowed in sitemap: ${route.routePath}`);
    }
    if (route.noindex) {
      throw new Error(`Noindex route cannot be in sitemap: ${route.routePath}`);
    }
    const loc = `${SITE_URL}${route.routePath}`;
    if (seenLocs.has(loc)) {
      throw new Error(`Duplicate sitemap URL detected: ${loc}`);
    }
    seenLocs.add(loc);

    if (route.sitemapImage?.loc) {
      if (!route.sitemapImage.loc.startsWith(`${SITE_URL}/`)) {
        throw new Error(`Sitemap image must use canonical origin: ${route.sitemapImage.loc}`);
      }
      const rel = route.sitemapImage.loc.slice(SITE_URL.length + 1);
      await fs.access(path.join(PUBLIC_DIR, rel));
    }
  }

  // Ensure every active baseline photography category in collectionsData.js is included
  const registeredCategorySlugs = new Set(
    INDEXABLE_ROUTES.filter((r) => r.categorySlug).map((r) => r.categorySlug.toLowerCase())
  );
  for (const cat of CATEGORIES) {
    const slug = String(cat.slug || '').toLowerCase();
    if (!slug || !registeredCategorySlugs.has(slug)) {
      throw new Error(
        `Category "${cat.name}" (slug="${slug}") in collectionsData.js is missing from seo-routes.mjs`
      );
    }
  }
}

async function main() {
  await verifyCatalogSyncAndAssets();
  const xml = buildSitemapXml(INDEXABLE_ROUTES);

  // Sync static public/sitemap.xml only if content actually changed
  const publicSitemapPath = path.join(PUBLIC_DIR, 'sitemap.xml');
  let currentPublic = '';
  try {
    currentPublic = await fs.readFile(publicSitemapPath, 'utf8');
  } catch {
    // file absent
  }
  if (currentPublic !== xml) {
    await fs.writeFile(publicSitemapPath, xml, 'utf8');
  }

  // Always emit into Vite build dist/ when dist exists
  try {
    await fs.access(DIST_DIR);
    await fs.writeFile(path.join(DIST_DIR, 'sitemap.xml'), xml, 'utf8');
  } catch {
    // dist may not exist if invoked standalone before vite build
  }

  console.log(`[generate-sitemap] Verified & wrote sitemap.xml (${INDEXABLE_ROUTES.length} canonical URLs)`);
}

main().catch((err) => {
  console.error('[generate-sitemap] Failed:', err);
  process.exit(1);
});

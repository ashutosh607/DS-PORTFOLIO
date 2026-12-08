const ID_TO_SLUG = {
  '01': 'weddings',
  '02': 'pre-wedding',
  '03': 'birthdays',
  '04': 'portraits',
  '05': 'events',
  '06': 'commercial',
};

const SLUG_ALIASES = {
  wedding: 'weddings',
  weddings: 'weddings',
  'pre-wedding': 'pre-wedding',
  prewedding: 'pre-wedding',
  'pre wedding': 'pre-wedding',
  portrait: 'portraits',
  portraits: 'portraits',
  birthday: 'birthdays',
  birthdays: 'birthdays',
  event: 'events',
  events: 'events',
  galas: 'events',
  commercial: 'commercial',
  brand: 'commercial',
};

const CANONICAL_ORIGIN = 'https://www.dishantshelarphotography.in';

export const config = {
  matcher: [
    {
      source: '/collections',
      has: [{ type: 'query', key: 'category' }],
    },
    {
      source: '/collections',
      has: [{ type: 'query', key: 'id' }],
    },
  ],
};

export default function middleware(request) {
  const url = new URL(request.url);
  const hasCategory = url.searchParams.has('category');
  const hasId = url.searchParams.has('id');

  if (url.pathname !== '/collections' || (!hasCategory && !hasId)) {
    return new Response(null, { headers: { 'x-middleware-next': '1' } });
  }

  const rawCategory = (url.searchParams.get('category') || '').trim().toLowerCase();
  const rawId = (url.searchParams.get('id') || '').trim();

  let targetSlug = SLUG_ALIASES[rawCategory] || ID_TO_SLUG[rawId] || '';

  if (!targetSlug && rawCategory && /^[a-z0-9-]+$/.test(rawCategory)) {
    targetSlug = rawCategory;
  }

  const destination = targetSlug
    ? `${CANONICAL_ORIGIN}/collections/${targetSlug}`
    : `${CANONICAL_ORIGIN}/collections`;

  return Response.redirect(destination, 308);
}

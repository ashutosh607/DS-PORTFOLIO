import React, { useState, useEffect, useRef } from 'react';
import { useParams, useSearchParams, useNavigate } from 'react-router-dom';
import { useCategories, toCanonicalCategoryKey, findBaselineCategory } from '../../utils/categoryManager';
import CollectionsHero from './components/CollectionsHero';
import CollectionsRibbon from './components/CollectionsRibbon';
import CollectionsGallery from './components/CollectionsGallery';
import { CATEGORIES as DEFAULT_CATEGORIES } from './data/collectionsData';
import { getApiUrl } from '../../utils/api';
import {
  hasCustomFraming,
  extractFramingFromUrl,
  stripFramingHash,
} from '../../utils/mediaFraming';
import SEOHead from '../../components/common/SEOHead';
import { buildCollectionGallerySchema, buildBreadcrumbSchema } from '../../utils/structuredData';
import { SEO_CONFIG } from '../../utils/seoConfig';

export default function CollectionsPage({ onOpenInquiry }) {
  const { categorySlug } = useParams();
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const queryCategory = searchParams.get('category');
  const queryId = searchParams.get('id');

  const { categories: rawCategories } = useCategories();
  const baseCategories = (rawCategories && rawCategories.length > 0) ? rawCategories : DEFAULT_CATEGORIES;
  const [activeCategoryId, setActiveCategoryId] = useState('01');
  
  // Initialize mediaList immediately from localStorage cache so uploaded images appear on frame 0
  const [mediaList, setMediaList] = useState(() => {
    if (typeof window !== 'undefined') {
      try {
        const cached = localStorage.getItem('ds_portfolio_cached_media');
        if (cached) {
          const parsed = JSON.parse(cached);
          if (Array.isArray(parsed)) {
            const valid = parsed.filter((m) => m && (m.url || m.category));
            if (valid.length > 0) return valid;
          }
        }
      } catch (err) {
        console.warn('Could not read cached media:', err);
      }
    }
    return [];
  });

  const categoriesRibbonRef = useRef(null);
  const galleryRevealRef = useRef(null);

  // Guarantee page opens strictly at the very top from the start on mobile and desktop
  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
    document.documentElement.scrollTop = 0;
    document.body.scrollTop = 0;
  }, []);

  // Sync with URL path param (/collections/weddings) or legacy query string (/collections?category=weddings&id=...)
  useEffect(() => {
    let matched = null;

    if (queryId) {
      matched = baseCategories.find((c) => c.id === queryId) || null;
    }

    if (!matched) {
      const targetSlug = queryCategory || categorySlug;
      if (targetSlug) {
        matched =
          baseCategories.find(
            (c) =>
              c.slug?.toLowerCase() === targetSlug.toLowerCase() ||
              c.name?.toLowerCase() === targetSlug.toLowerCase()
          ) || null;
        if (!matched) {
          const baseline = findBaselineCategory(targetSlug);
          if (baseline) {
            matched = baseCategories.find((c) => c.id === baseline.id) || null;
          }
        }
      }
    }

    if (matched) {
      setActiveCategoryId(matched.id);
      const cleanSlug =
        matched.slug?.toLowerCase() ||
        toCanonicalCategoryKey(matched.name) ||
        matched.name?.toLowerCase();
      // Normalize legacy query-parameter URLs cleanly to canonical /collections/<slug>
      if ((queryCategory || queryId) && cleanSlug) {
        navigate(`/collections/${cleanSlug}`, { replace: true });
      }
      return;
    }

    if (baseCategories.length > 0 && !baseCategories.some((c) => c.id === activeCategoryId)) {
      setActiveCategoryId(baseCategories[0].id);
    }
  }, [categorySlug, queryCategory, queryId, baseCategories, navigate, activeCategoryId]);

  // Fetch dynamic collection media with multi-endpoint fallback & automatic retries
  useEffect(() => {
    let isMounted = true;
    let retryTimer = null;

    async function loadMedia(attempt = 1) {
      try {
        const endpoints = [
          getApiUrl('/api/media'),
          '/api/media',
          'http://localhost:5000/api/media',
        ];

        let success = false;
        for (const ep of endpoints) {
          if (!ep) continue;
          try {
            const res = await fetch(ep);
            if (res.ok) {
              const json = await res.json();
              if (isMounted && Array.isArray(json.data)) {
                setMediaList(json.data);
                try {
                  localStorage.setItem('ds_portfolio_cached_media', JSON.stringify(json.data));
                } catch {}
                success = true;
                break;
              }
            }
          } catch {
            // Try next endpoint candidate
          }
        }

        // If server is waking up from sleep, retry with progressive delay
        if (!success && isMounted && attempt <= 3) {
          retryTimer = setTimeout(() => {
            if (isMounted) loadMedia(attempt + 1);
          }, attempt * 1800);
        }
      } catch {
        // Fall back gracefully to cache
      }
    }

    loadMedia();

    // Listen for real-time media updates broadcast from admin modals or cross-tab storage
    const handleMediaUpdated = (e) => {
      if (e?.detail && Array.isArray(e.detail)) {
        const validMedia = e.detail.filter((m) => m && (m.url || m.category));
        if (validMedia.length > 0 || e.detail.length === 0) {
          setMediaList(validMedia);
          return;
        }
      } else if (e?.detail && typeof e.detail === 'object' && e.detail._id && (e.detail.url || e.detail.category)) {
        setMediaList((prev) =>
          prev.some((m) => m._id === e.detail._id)
            ? prev.map((m) => (m._id === e.detail._id ? { ...m, ...e.detail } : m))
            : prev
        );
      }
      loadMedia(1);
    };

    const handleCategoriesUpdated = () => {
      loadMedia(1);
    };

    const handleStorageOrFocus = (e) => {
      if (e?.type === 'storage' && e.key && e.key !== 'ds_portfolio_cached_media') return;
      loadMedia(1);
    };

    window.addEventListener('ds_media_updated', handleMediaUpdated);
    window.addEventListener('ds_categories_updated', handleCategoriesUpdated);
    window.addEventListener('storage', handleStorageOrFocus);
    window.addEventListener('focus', handleStorageOrFocus);

    return () => {
      isMounted = false;
      if (retryTimer) clearTimeout(retryTimer);
      window.removeEventListener('ds_media_updated', handleMediaUpdated);
      window.removeEventListener('ds_categories_updated', handleCategoriesUpdated);
      window.removeEventListener('storage', handleStorageOrFocus);
      window.removeEventListener('focus', handleStorageOrFocus);
    };
  }, []);

  // Dynamically augment categories with newly uploaded media
  const dynamicCategories = baseCategories.map((cat) => {
    // Robust category matching across slug, name, and id variants
    const categoryItems = mediaList.filter((m) => {
      if (!m.category) return false;
      const mCat = m.category.toLowerCase().trim();
      const catSlug = (cat.slug || '').toLowerCase().trim();
      const catName = (cat.name || '').toLowerCase().trim();
      const catId = (cat.id || '').toLowerCase().trim();

      return (
        mCat === catSlug ||
        mCat === catName ||
        mCat === catId ||
        toCanonicalCategoryKey(mCat) === toCanonicalCategoryKey(catSlug) ||
        toCanonicalCategoryKey(mCat) === toCanonicalCategoryKey(catName) ||
        toCanonicalCategoryKey(mCat) === toCanonicalCategoryKey(catId)
      );
    });

    const effectiveCoverImage = getApiUrl(cat.coverImage || cat.featured?.image);
    const bareEffectiveCoverImage = stripFramingHash(effectiveCoverImage);
    const urlCoverFraming = extractFramingFromUrl(effectiveCoverImage);
    const effectiveCoverDisplay = hasCustomFraming(cat.coverDisplay)
      ? cat.coverDisplay
      : hasCustomFraming(cat.display)
        ? cat.display
        : hasCustomFraming(cat.featured?.display)
          ? cat.featured.display
          : (urlCoverFraming || cat.coverDisplay || cat.display || cat.featured?.display);
    const hasCustomCoverFraming = hasCustomFraming(effectiveCoverDisplay);

    const formattedCustom = categoryItems.map((item, idx) => {
      const itemUrl = getApiUrl(item.url);
      const bareItemUrl = stripFramingHash(itemUrl);
      const isMatchingCover = Boolean(bareEffectiveCoverImage && bareItemUrl === bareEffectiveCoverImage);
      const itemUrlFraming = extractFramingFromUrl(itemUrl);
      const resolvedItemDisplay = hasCustomFraming(item.display)
        ? item.display
        : (itemUrlFraming || item.display);
      const itemHasOwnFraming = hasCustomFraming(resolvedItemDisplay);
      return {
        id: item._id || `custom-${cat.id}-${idx}`,
        image: itemUrl,
        title: item.title || `${cat.name} Specimen`,
        tag: item.title || `${cat.name} Specimen`,
        meta: item.caption || item.meta || cat.medium || 'Atelier Master Archive',
        caption: item.caption || item.meta || cat.tagline || 'Atelier Master Archive',
        type: item.type || 'photo',
        isCustom: true,
        display: isMatchingCover && hasCustomCoverFraming
          ? effectiveCoverDisplay
          : (itemHasOwnFraming ? resolvedItemDisplay : (isMatchingCover ? effectiveCoverDisplay : resolvedItemDisplay)),
      };
    });

    const baseFeatured = {
      id: `${cat.id}-featured`,
      image: effectiveCoverImage,
      title: cat.featured?.title || cat.name,
      tag: cat.featured?.title || cat.name,
      count: '01',
      caption: cat.quote || cat.tagline || 'A story in every frame.',
      meta: cat.medium || 'Medium Format Film / 35mm',
      type: 'photo',
      display: effectiveCoverDisplay,
    };

    const baselineCat = findBaselineCategory(cat.id) || findBaselineCategory(cat.slug);
    const isEditedCoverImage = Boolean(
      bareEffectiveCoverImage &&
      (!baselineCat ||
        (bareEffectiveCoverImage !== stripFramingHash(baselineCat.coverImage) &&
          bareEffectiveCoverImage !== stripFramingHash(baselineCat.featured?.image)))
    );
    const customCoverIndex = formattedCustom.findIndex(
      (m) => stripFramingHash(m.image) === bareEffectiveCoverImage
    );

    let combinedCustom = formattedCustom;
    if (formattedCustom.length > 0 && (isEditedCoverImage || hasCustomCoverFraming) && effectiveCoverImage) {
      if (customCoverIndex >= 0) {
        const matchedItem = {
          ...formattedCustom[customCoverIndex],
          display: hasCustomCoverFraming ? effectiveCoverDisplay : formattedCustom[customCoverIndex].display,
        };
        combinedCustom = [
          matchedItem,
          ...formattedCustom.slice(0, customCoverIndex),
          ...formattedCustom.slice(customCoverIndex + 1),
        ];
      } else {
        combinedCustom = [baseFeatured, ...formattedCustom];
      }
    }

    const featured = combinedCustom.length > 0 ? combinedCustom[0] : baseFeatured;
    const supporting = combinedCustom.length > 1
      ? combinedCustom.slice(1)
      : (combinedCustom.length === 0 && Array.isArray(cat.supporting) ? cat.supporting : []);
    const allMedia = combinedCustom.length > 0
      ? combinedCustom
      : [baseFeatured, ...(Array.isArray(cat.supporting) ? cat.supporting : [])];

    return {
      ...cat,
      coverImage: effectiveCoverImage,
      coverDisplay: effectiveCoverDisplay,
      display: effectiveCoverDisplay,
      featured,
      supporting,
      allMedia,
      customMedia: combinedCustom,
    };
  });

  const activeCategory =
    dynamicCategories.find(
      (c) =>
        c.id === activeCategoryId ||
        c.slug === activeCategoryId ||
        toCanonicalCategoryKey(c.slug) === toCanonicalCategoryKey(activeCategoryId)
    ) || dynamicCategories[0];

  const handleSelectCategory = (id) => {
    setActiveCategoryId(id);
    const cat = baseCategories.find((c) => c.id === id);
    const targetSlug =
      cat?.slug?.toLowerCase() ||
      toCanonicalCategoryKey(cat?.name) ||
      cat?.name?.toLowerCase();
    if (targetSlug) {
      navigate(`/collections/${targetSlug}`, { replace: true });
    }

    const scrollToGallery = () => {
      const el = galleryRevealRef.current || document.getElementById('collection-gallery-detail');
      if (!el) return;
      if (window.lenis && typeof window.lenis.scrollTo === 'function') {
        window.lenis.scrollTo(el, { offset: -70, duration: 1.1, immediate: false });
      } else {
        const yOffset = -70;
        const y = el.getBoundingClientRect().top + window.pageYOffset + yOffset;
        window.scrollTo({ top: Math.max(0, y), behavior: 'smooth' });
      }
    };

    scrollToGallery();
    setTimeout(scrollToGallery, 120);
  };

  const handleScrollToExplore = () => {
    if (categoriesRibbonRef.current) {
      categoriesRibbonRef.current.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  };

  const handleNextCategory = () => {
    const currentIndex = baseCategories.findIndex((c) => c.id === activeCategoryId);
    const nextIndex = (currentIndex + 1) % baseCategories.length;
    handleSelectCategory(baseCategories[nextIndex].id);
  };

  const handlePrevCategory = () => {
    const currentIndex = baseCategories.findIndex((c) => c.id === activeCategoryId);
    const prevIndex = (currentIndex - 1 + baseCategories.length) % baseCategories.length;
    handleSelectCategory(baseCategories[prevIndex].id);
  };

  const catSlug = activeCategory?.slug?.toLowerCase() || 'weddings';
  const catName = activeCategory?.name || 'Curated';

  const CATEGORY_SEO_MAP = {
    weddings: {
      title: 'Wedding Photographer in Mumbai | DS Photography',
      description: 'Looking for a wedding photographer in Mumbai? DS Photography captures authentic emotions, sacred rituals and candid moments with medium-format film grace.',
      keywords: 'wedding photographer in mumbai, candid wedding photographer in mumbai, professional wedding photography mumbai, luxury wedding photographer mumbai, wedding photography packages in mumbai',
    },
    'pre-wedding': {
      title: 'Pre Wedding Photographer in Mumbai | DS Photography',
      description: 'Pre-wedding photographer in Mumbai capturing intimate couple shoots and cinematic short films in golden-hour light across Mumbai and Alibaug.',
      keywords: 'pre wedding photographer in mumbai, pre wedding shoot in mumbai, pre wedding photography packages mumbai, couple photoshoot in mumbai',
    },
    portraits: {
      title: 'Portrait Photographer in Mumbai | DS Photography',
      description: 'Professional portrait photographer in Mumbai creating daylight studio portraits, professional headshots, and personal branding by Dishant Shelar.',
      keywords: 'portrait photographer in mumbai, professional portrait photography mumbai, fine art portraits mumbai, studio photographer mumbai',
    },
    birthdays: {
      title: 'Birthday Celebration Photographer in Mumbai | DS Photography',
      description: 'Atmospheric milestone birthday photography and intimate family celebration documentation in Mumbai by DS Photography & Films.',
      keywords: 'birthday photographer mumbai, celebration photographer in mumbai, event photography mumbai, milestone birthday shoot',
    },
    events: {
      title: 'Event Photographer in Mumbai | DS Photography',
      description: 'Event photographer in Mumbai for private parties, cultural events, and celebrations. Documenting unforgettable gatherings with documentary elegance.',
      keywords: 'event photographer in mumbai, professional event photography mumbai, corporate event photography mumbai, gala photography mumbai',
    },
    commercial: {
      title: 'Commercial Photographer in Mumbai | DS Photography',
      description: 'Commercial photographer in Mumbai specializing in brand photography, editorial campaigns, and architectural spaces by Dishant Shelar.',
      keywords: 'commercial photographer in mumbai, commercial photography services mumbai, brand campaign photographer mumbai, editorial fashion photographer mumbai',
    },
  };

  const hasCategoryContext = Boolean(categorySlug || queryCategory || queryId);
  const resolvedSlug =
    activeCategory?.slug?.toLowerCase() ||
    (categorySlug ? toCanonicalCategoryKey(categorySlug) || categorySlug.toLowerCase() : '') ||
    (queryCategory ? toCanonicalCategoryKey(queryCategory) || queryCategory.toLowerCase() : '') ||
    catSlug;

  const currentSeo = hasCategoryContext && CATEGORY_SEO_MAP[resolvedSlug]
    ? CATEGORY_SEO_MAP[resolvedSlug]
    : hasCategoryContext && activeCategory?.name
    ? {
        title: `${activeCategory.name} Photography in Mumbai | DS Photography`,
        description: `Explore ${activeCategory.name.toLowerCase()} photography and visual stories in Mumbai by Dishant Shelar at DS Photography & Films.`,
        keywords: `${activeCategory.name.toLowerCase()} photographer in mumbai, ${activeCategory.name.toLowerCase()} photography mumbai, ds photography, dishant shelar`,
      }
    : {
        title: 'Photography Portfolio in Mumbai | DS Photography',
        description: 'Explore the photography portfolio of DS Photography in Mumbai. Candid wedding stories, pre-wedding shoots, and fine-art portraits by Dishant Shelar.',
        keywords: 'photography portfolio mumbai, professional photographer in mumbai, wedding photography, portrait photography, ds photography',
      };

  const pageTitle = currentSeo.title;
  const pageDescription = currentSeo.description;
  const pageKeywords = currentSeo.keywords;

  const canonical = hasCategoryContext
    ? `${SEO_CONFIG.siteUrl}/collections/${resolvedSlug}`
    : `${SEO_CONFIG.siteUrl}/collections`;
  const breadcrumbs = buildBreadcrumbSchema([
    { name: 'Home', url: '/' },
    { name: 'Collections', url: '/collections' },
    ...(hasCategoryContext ? [{ name: catName, url: `/collections/${resolvedSlug}` }] : []),
  ]);
  const schema = buildCollectionGallerySchema({
    categoryName: catName,
    categorySlug: catSlug,
    mediaItems: activeCategory?.allMedia || [],
  });

  return (
    <div
      className="w-full min-h-screen text-[#101010] overflow-x-hidden"
      style={{
        backgroundColor: '#F6F3EC',
        fontFamily: 'var(--font-sans)',
        overflowX: 'hidden',
      }}
    >
      <SEOHead
        title={pageTitle}
        description={pageDescription}
        keywords={pageKeywords}
        canonicalUrl={canonical}
        schema={schema}
        breadcrumbs={breadcrumbs}
      />
      {/* 1. Hero Section Polaroid Collage & Typography */}
      <CollectionsHero
        onScrollToExplore={handleScrollToExplore}
        onSelectCategory={handleSelectCategory}
        onPrevCategory={handlePrevCategory}
        onNextCategory={handleNextCategory}
        categorySlug={categorySlug}
        activeCategory={activeCategory}
      />

      {/* 2. Category Cards 3D Ribbon */}
      <CollectionsRibbon
        categories={dynamicCategories}
        activeCategoryId={activeCategoryId}
        onSelectCategory={handleSelectCategory}
        ribbonRef={categoriesRibbonRef}
      />

      {/* 3. Weddings / Active Category Gallery Detail with In-Place Master Update & Horizontal Rail */}
      <CollectionsGallery
        activeCategory={activeCategory}
        onPrevCategory={handlePrevCategory}
        onNextCategory={handleNextCategory}
        galleryRef={galleryRevealRef}
      />
    </div>
  );
}

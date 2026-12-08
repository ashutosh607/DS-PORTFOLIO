export const SITE_URL = 'https://www.dishantshelarphotography.in';
export const OG_DEFAULT = `${SITE_URL}/og-image.jpg`;

/**
 * Single source of truth for all public, indexable, self-canonical routes
 * and non-indexable shell routes.
 *
 * IMPORTANT: Update `lastmod` only when a page has meaningful content or
 * canonical structure changes. Never auto-bump dates on every build.
 */
export const INDEXABLE_ROUTES = [
  {
    routePath: '/',
    prerenderHtml: false, // Served directly from Vite-built index.html
    lastmod: '2026-12-08',
    changefreq: 'weekly',
    priority: '1.0',
    title: 'Professional Photographer in Mumbai | DS Photography',
    sitemapImage: {
      loc: `${SITE_URL}/og-image.jpg`,
      title: 'Professional Photographer in Mumbai | DS Photography',
      caption: 'Fine art wedding, pre-wedding and portrait photography studio in Mumbai by Dishant Shelar',
    },
  },
  {
    routePath: '/photographer-in-mumbai',
    prerenderHtml: true,
    lastmod: '2026-11-01',
    changefreq: 'weekly',
    priority: '0.9',
    title: 'Professional Photographer in Mumbai | DS Photography & Films',
    description:
      'Looking for a professional photographer in Mumbai? DS Photography & Films captures bespoke weddings, candid pre-weddings, and portraits by Dishant Shelar.',
    keywords:
      'professional photographer in mumbai, photographer in mumbai, best photographer in mumbai, wedding photographer in mumbai, candid wedding photographer mumbai, pre wedding photographer in mumbai, portrait photographer in mumbai, photography services in mumbai',
    ogType: 'website',
    ogImage: `${SITE_URL}/images/photographer-in-mumbai-dishant-shelar.webp`,
    ogAlt: 'Professional Photographer in Mumbai — DS Photography & Films by Dishant Shelar',
    sitemapImage: {
      loc: `${SITE_URL}/images/photographer-in-mumbai-dishant-shelar.webp`,
      title: 'Professional Photographer in Mumbai | DS Photography & Films',
      caption: 'Bespoke fine-art wedding, pre-wedding, and portrait photography services across South Mumbai, Bandra, and destination venues',
    },
    eyebrow: 'FINE ART PHOTOGRAPHY & CINEMATOGRAPHY · MUMBAI',
    h1: 'Photographer in Mumbai – DS Photography & Films',
    lead: 'DS Photography & Films is an editorial wedding and portrait photography studio founded by lead photographer Dishant Shelar in Mumbai, Maharashtra.',
    bodyParagraphs: [
      'Serving South Mumbai, Bandra, Juhu, Colaba, Thane, Navi Mumbai, and destination estates across Alibaug, Lonavala, and Pune, every commission is photographed with an unobtrusive documentary presence.',
      'Our studio delivers weddings, golden-hour pre-wedding stories, editorial portraiture, private events, and commercial brand campaigns with archival finishing.',
    ],
    imageUrl: '/images/photographer-in-mumbai-dishant-shelar.webp',
    imageAlt: 'Dishant Shelar capturing editorial photography in Mumbai',
    ctaLinks: [
      { label: 'Check Availability', href: '/services#book', primary: true },
      { label: 'View Wedding Portfolio', href: '/collections/weddings', primary: false },
    ],
    breadcrumbs: [
      { name: 'Home', url: '/' },
      { name: 'Photographer in Mumbai', url: '/photographer-in-mumbai' },
    ],
    pageType: 'WebPage',
  },
  {
    routePath: '/collections',
    prerenderHtml: true,
    lastmod: '2026-12-08',
    changefreq: 'weekly',
    priority: '0.9',
    title: 'Photography Portfolio in Mumbai | DS Photography',
    description:
      'Explore the photography portfolio of DS Photography in Mumbai. Candid wedding stories, pre-wedding shoots, and fine-art portraits by Dishant Shelar.',
    keywords:
      'photography portfolio mumbai, professional photographer in mumbai, wedding photography, portrait photography, ds photography',
    ogType: 'website',
    ogImage: `${SITE_URL}/images/landing/landing-02.webp`,
    ogAlt: 'DS Photography & Films Curated Photography Portfolio in Mumbai',
    sitemapImage: {
      loc: `${SITE_URL}/images/landing/landing-02.webp`,
      title: 'Photography Portfolio in Mumbai | DS Photography',
      caption: 'Curated fine-art wedding, portrait, and event monographs by Dishant Shelar',
    },
    eyebrow: 'THE COLLECTIONS · MASTER ARCHIVE',
    h1: 'Different moments. Same feeling.',
    lead: 'Explore our curated photography portfolio spanning luxury weddings, intimate pre-wedding films, editorial portraits, milestone birthdays, live events, and commercial campaigns.',
    bodyParagraphs: [
      'Select any discipline to step inside full curated monographs captured across Mumbai, Alibaug, and destination venues in Maharashtra.',
    ],
    imageUrl: '/images/landing/landing-02.webp',
    imageAlt: 'Curated editorial photography portfolio by DS Photography & Films Mumbai',
    ctaLinks: [
      { label: 'Wedding Photography', href: '/collections/weddings', primary: true },
      { label: 'Pre-Wedding Shoots', href: '/collections/pre-wedding', primary: false },
      { label: 'Events & Galas', href: '/collections/events', primary: false },
    ],
    breadcrumbs: [
      { name: 'Home', url: '/' },
      { name: 'Collections', url: '/collections' },
    ],
    pageType: 'CollectionPage',
  },
  {
    routePath: '/collections/weddings',
    categorySlug: 'weddings',
    prerenderHtml: true,
    lastmod: '2026-12-08',
    changefreq: 'weekly',
    priority: '0.9',
    title: 'Wedding Photographer in Mumbai | DS Photography',
    description:
      'Looking for a wedding photographer in Mumbai? DS Photography captures authentic emotions, sacred rituals and candid moments with medium-format film grace.',
    keywords:
      'wedding photographer in mumbai, candid wedding photographer in mumbai, professional wedding photography mumbai, luxury wedding photographer mumbai, wedding photography packages in mumbai',
    ogType: 'website',
    ogImage: `${SITE_URL}/images/wedding-photographer-in-mumbai-400w.webp`,
    ogAlt: 'Candid Wedding Photography in Mumbai — DS Photography & Films',
    sitemapImage: {
      loc: `${SITE_URL}/images/wedding-photographer-in-mumbai-400w.webp`,
      title: 'Wedding Photographer in Mumbai | DS Photography',
      caption: 'Candid and fine art wedding stories preserved with medium format aesthetic across Mumbai and destination venues',
    },
    eyebrow: 'COLLECTION 01 · WEDDINGS',
    h1: 'Luxury Wedding Photography in Mumbai',
    lead: 'Candid wedding stories and cinematic films captured across Mumbai, Alibaug, and destination estates.',
    bodyParagraphs: [
      'From intimate haldi mornings and sacred pheras to energetic evening receptions, Dishant Shelar documents every fleeting glance with unobtrusive documentary grace.',
      'Available across South Mumbai heritage venues, Juhu beachfront hotels, Thane, Navi Mumbai, and destination resorts in Maharashtra.',
    ],
    imageUrl: '/images/wedding-photographer-in-mumbai-400w.webp',
    imageAlt: 'Candid wedding photography in Mumbai by Dishant Shelar',
    ctaLinks: [
      { label: 'Reserve Your Wedding Date', href: '/services#book', primary: true },
      { label: 'Pre-Wedding Stories', href: '/collections/pre-wedding', primary: false },
    ],
    breadcrumbs: [
      { name: 'Home', url: '/' },
      { name: 'Collections', url: '/collections' },
      { name: 'Weddings', url: '/collections/weddings' },
    ],
    pageType: 'CollectionPage',
  },
  {
    routePath: '/collections/pre-wedding',
    categorySlug: 'pre-wedding',
    prerenderHtml: true,
    lastmod: '2026-12-08',
    changefreq: 'weekly',
    priority: '0.85',
    title: 'Pre Wedding Photographer in Mumbai | DS Photography',
    description:
      'Pre-wedding photographer in Mumbai capturing intimate couple shoots and cinematic short films in golden-hour light across Mumbai and Alibaug.',
    keywords:
      'pre wedding photographer in mumbai, pre wedding shoot in mumbai, pre wedding photography packages mumbai, couple photoshoot in mumbai',
    ogType: 'website',
    ogImage: `${SITE_URL}/images/pre-wedding-photographer-mumbai-400w.webp`,
    ogAlt: 'Pre-Wedding Photography & Couple Films in Mumbai — DS Photography & Films',
    sitemapImage: {
      loc: `${SITE_URL}/images/pre-wedding-photographer-mumbai-400w.webp`,
      title: 'Pre Wedding Photographer in Mumbai | DS Photography',
      caption: 'Intimate golden hour pre-wedding shoots across Mumbai, Alibaug, and coastal Maharashtra',
    },
    eyebrow: 'COLLECTION 02 · PRE-WEDDING',
    h1: 'Pre-Wedding Photography & Films in Mumbai',
    lead: 'Intimate, cinematic couple stories documented with editorial nuance across Mumbai and destination escapes.',
    bodyParagraphs: [
      'Shot in golden-hour coastal light across Marine Drive, Ballard Estate, Bandra, and coastal Alibaug retreats without stiff or over-rehearsed posing.',
    ],
    imageUrl: '/images/pre-wedding-photographer-mumbai-400w.webp',
    imageAlt: 'Golden-hour pre-wedding couple photography in Mumbai',
    ctaLinks: [
      { label: 'Book a Pre-Wedding Shoot', href: '/services#book', primary: true },
      { label: 'View Wedding Archive', href: '/collections/weddings', primary: false },
    ],
    breadcrumbs: [
      { name: 'Home', url: '/' },
      { name: 'Collections', url: '/collections' },
      { name: 'Pre-Wedding', url: '/collections/pre-wedding' },
    ],
    pageType: 'CollectionPage',
  },
  {
    routePath: '/collections/portraits',
    categorySlug: 'portraits',
    prerenderHtml: true,
    lastmod: '2026-12-08',
    changefreq: 'weekly',
    priority: '0.85',
    title: 'Portrait Photographer in Mumbai | DS Photography',
    description:
      'Professional portrait photographer in Mumbai creating daylight studio portraits, professional headshots, and personal branding by Dishant Shelar.',
    keywords:
      'portrait photographer in mumbai, professional portrait photography mumbai, fine art portraits mumbai, studio photographer mumbai',
    ogType: 'website',
    ogImage: `${SITE_URL}/images/portrait-photographer-mumbai.webp`,
    ogAlt: 'Editorial Portrait Photography in Mumbai — DS Photography & Films',
    sitemapImage: {
      loc: `${SITE_URL}/images/portrait-photographer-mumbai.webp`,
      title: 'Portrait Photographer in Mumbai | DS Photography',
      caption: 'Soulful daylight studio and natural light portraits in Mumbai by Dishant Shelar',
    },
    eyebrow: 'COLLECTION 03 · PORTRAITS',
    h1: 'Editorial Portrait Photography in Mumbai',
    lead: 'Natural daylight portraits, studio sessions, and timeless personal portraits by Dishant Shelar.',
    bodyParagraphs: [
      'Crafted for creative founders, performers, executives, and individuals seeking poised editorial portraiture with authentic character and skin-true film tones.',
    ],
    imageUrl: '/images/portrait-photographer-mumbai.webp',
    imageAlt: 'Fine-art daylight portrait photography in Mumbai by DS Photography',
    ctaLinks: [
      { label: 'Schedule Portrait Session', href: '/services#book', primary: true },
      { label: 'Commercial Campaigns', href: '/collections/commercial', primary: false },
    ],
    breadcrumbs: [
      { name: 'Home', url: '/' },
      { name: 'Collections', url: '/collections' },
      { name: 'Portraits', url: '/collections/portraits' },
    ],
    pageType: 'CollectionPage',
  },
  {
    routePath: '/collections/birthdays',
    categorySlug: 'birthdays',
    prerenderHtml: true,
    lastmod: '2026-12-08',
    changefreq: 'monthly',
    priority: '0.8',
    title: 'Birthday Celebration Photographer in Mumbai | DS Photography',
    description:
      'Atmospheric milestone birthday photography and intimate family celebration documentation in Mumbai by DS Photography & Films.',
    keywords:
      'birthday photographer mumbai, celebration photographer in mumbai, event photography mumbai, milestone birthday shoot',
    ogType: 'website',
    ogImage: `${SITE_URL}/images/landing/landing-04.webp`,
    ogAlt: 'Birthday & Milestone Celebration Photography in Mumbai — DS Photography',
    sitemapImage: {
      loc: `${SITE_URL}/images/landing/landing-04.webp`,
      title: 'Birthday Celebration Photographer in Mumbai | DS Photography',
      caption: 'Atmospheric documentation of milestone birthdays and celebrations in Mumbai',
    },
    eyebrow: 'COLLECTION 04 · BIRTHDAYS',
    h1: 'Milestone Celebration & Birthday Photography in Mumbai',
    lead: 'Atmospheric private party documentation, capturing heartfelt candid joy and unscripted memories.',
    bodyParagraphs: [
      'Documentary photography for milestone birthdays, family anniversaries, and private dinners in Mumbai that preserves warmth, laughter, and architectural table details.',
    ],
    imageUrl: '/images/landing/landing-04.webp',
    imageAlt: 'Milestone birthday celebration photography in Mumbai',
    ctaLinks: [
      { label: 'Inquire For Celebration', href: '/services#book', primary: true },
      { label: 'Event & Gala Archive', href: '/collections/events', primary: false },
    ],
    breadcrumbs: [
      { name: 'Home', url: '/' },
      { name: 'Collections', url: '/collections' },
      { name: 'Birthdays', url: '/collections/birthdays' },
    ],
    pageType: 'CollectionPage',
  },
  {
    routePath: '/collections/events',
    categorySlug: 'events',
    prerenderHtml: true,
    lastmod: '2026-12-08',
    changefreq: 'monthly',
    priority: '0.8',
    title: 'Event Photographer in Mumbai | DS Photography',
    description:
      'Event photographer in Mumbai for private parties, cultural events, and celebrations. Documenting unforgettable gatherings with documentary elegance.',
    keywords:
      'event photographer in mumbai, professional event photography mumbai, corporate event photography mumbai, gala photography mumbai',
    ogType: 'website',
    ogImage: `${SITE_URL}/images/landing/landing-06.webp`,
    ogAlt: 'Exclusive Event & Gala Photography in Mumbai — DS Photography & Films',
    sitemapImage: {
      loc: `${SITE_URL}/images/landing/landing-06.webp`,
      title: 'Event Photographer in Mumbai | DS Photography',
      caption: 'Living pulse of celebrated evenings, galas, and private parties in Mumbai',
    },
    eyebrow: 'COLLECTION 05 · EVENTS',
    h1: 'Exclusive Event & Gala Photography in Mumbai',
    lead: 'Curated coverage of private parties, cultural events, and corporate celebrations in Mumbai.',
    bodyParagraphs: [
      'Discreet, editorial event photography for gallery openings, brand launches, cultural performances, and private evening galas across Mumbai and Navi Mumbai.',
      'Delivered with crisp ambient color grading, fast press-ready highlights, and cohesive visual storytelling from keynote moments to candid guest conversations.',
    ],
    imageUrl: '/images/landing/landing-06.webp',
    imageAlt: 'Event and gala photography coverage in Mumbai by DS Photography',
    ctaLinks: [
      { label: 'Book Event Coverage', href: '/services#book', primary: true },
      { label: 'All Collections', href: '/collections', primary: false },
    ],
    breadcrumbs: [
      { name: 'Home', url: '/' },
      { name: 'Collections', url: '/collections' },
      { name: 'Events', url: '/collections/events' },
    ],
    pageType: 'CollectionPage',
  },
  {
    routePath: '/collections/commercial',
    categorySlug: 'commercial',
    prerenderHtml: true,
    lastmod: '2026-12-08',
    changefreq: 'monthly',
    priority: '0.8',
    title: 'Commercial Photographer in Mumbai | DS Photography',
    description:
      'Commercial photographer in Mumbai specializing in brand photography, editorial campaigns, and architectural spaces by Dishant Shelar.',
    keywords:
      'commercial photographer in mumbai, commercial photography services mumbai, brand campaign photographer mumbai, editorial fashion photographer mumbai',
    ogType: 'website',
    ogImage: `${SITE_URL}/images/landing/landing-07.webp`,
    ogAlt: 'Commercial & Editorial Fashion Photography in Mumbai — DS Photography & Films',
    sitemapImage: {
      loc: `${SITE_URL}/images/landing/landing-07.webp`,
      title: 'Commercial Photographer in Mumbai | DS Photography',
      caption: 'Creative campaigns, luxury product photography, and brand visuals in Mumbai by Dishant Shelar',
    },
    eyebrow: 'COLLECTION 06 · COMMERCIAL',
    h1: 'Commercial & Fashion Editorial Photography in Mumbai',
    lead: 'Brand campaigns, product photography, and fashion editorial storytelling with creative visual direction.',
    bodyParagraphs: [
      'Bespoke visual production for hospitality interiors, luxury fashion labels, bespoke jewellery, and contemporary architectural studios in Mumbai.',
    ],
    imageUrl: '/images/landing/landing-07.webp',
    imageAlt: 'Commercial and fashion editorial photography in Mumbai by DS Photography',
    ctaLinks: [
      { label: 'Commission a Brand Shoot', href: '/services#book', primary: true },
      { label: 'Portrait Studio', href: '/collections/portraits', primary: false },
    ],
    breadcrumbs: [
      { name: 'Home', url: '/' },
      { name: 'Collections', url: '/collections' },
      { name: 'Commercial', url: '/collections/commercial' },
    ],
    pageType: 'CollectionPage',
  },
  {
    routePath: '/about',
    prerenderHtml: true,
    lastmod: '2026-12-08',
    changefreq: 'monthly',
    priority: '0.85',
    title: 'About Dishant Shelar | Photographer in Mumbai',
    description:
      'Learn about Dishant Shelar, professional photographer in Mumbai behind DS Photography & Films. Explore our candid approach, experience and studio philosophy.',
    keywords:
      'about dishant shelar, dishant shelar photographer, photographer in mumbai, professional photographer in mumbai, wedding photographer mumbai, portrait photographer mumbai, ds photography',
    ogType: 'profile',
    ogImage: `${SITE_URL}/images/photographer-in-mumbai-dishant-shelar.webp`,
    ogAlt: 'Dishant Shelar — Founder and Lead Photographer at DS Photography & Films in Mumbai',
    sitemapImage: {
      loc: `${SITE_URL}/images/photographer-in-mumbai-dishant-shelar.webp`,
      title: 'About Dishant Shelar | Photographer in Mumbai',
      caption: 'Dishant Shelar, founder and lead wedding and portrait photographer at DS Photography & Films Mumbai',
    },
    eyebrow: 'BEHIND THE LENS · DISHANT SHELAR',
    h1: 'About Dishant Shelar — Photographer in Mumbai',
    lead: 'Founder & Lead Photographer of DS Photography & Films in Mumbai, specializing in candid weddings, soulful couple portraits, and unscripted documentary storytelling.',
    bodyParagraphs: [
      'Led personally by Dishant Shelar, DS Photography & Films approaches every celebration with quiet observation, natural ambient light, and honest medium-format film sensibilities.',
      'Rather than forcing artificial poses, we document genuine emotional connection across weddings, pre-wedding films, editorial portraits, and milestone celebrations throughout Mumbai and Maharashtra.',
    ],
    imageUrl: '/images/photographer-in-mumbai-dishant-shelar.webp',
    imageAlt: 'Dishant Shelar, professional photographer and filmmaker in Mumbai',
    ctaLinks: [
      { label: 'Explore Collections', href: '/collections', primary: true },
      { label: 'Services & Pricing', href: '/services', primary: false },
    ],
    breadcrumbs: [
      { name: 'Home', url: '/' },
      { name: 'About', url: '/about' },
    ],
    pageType: 'ProfilePage',
  },
  {
    routePath: '/services',
    prerenderHtml: true,
    lastmod: '2026-11-01',
    changefreq: 'weekly',
    priority: '0.9',
    title: 'Photography Packages & Pricing in Mumbai | DS Photography',
    description:
      'Explore photography packages and pricing in Mumbai by DS Photography. Bespoke commissions for weddings, pre-weddings, and portraits. Reserve your date.',
    keywords:
      'photography services in mumbai, wedding photography packages mumbai, pre wedding photography cost mumbai, book photographer in mumbai, ds photography services',
    ogType: 'website',
    ogImage: `${SITE_URL}/images/landing/landing-01.webp`,
    ogAlt: 'Bespoke Photography Services and Packages in Mumbai — DS Photography & Films',
    sitemapImage: {
      loc: `${SITE_URL}/og-image.jpg`,
      title: 'Photography Packages & Pricing in Mumbai | DS Photography',
      caption: 'Bespoke photography commissions, coverage tiers, and deliverables in Mumbai',
    },
    eyebrow: 'COMMISSION BRIEF · BOOK YOUR SESSION',
    h1: "Let's Make Your Moments Timeless",
    lead: 'Transparent photography and cinematography packages in Mumbai tailored for multi-day weddings, pre-wedding sessions, fine-art portraits, and private events.',
    bodyParagraphs: [
      'Each package includes creative direction by Dishant Shelar, curated color-graded digital galleries, and optional handcrafted archival heirloom albums.',
      'Submit your date, venue, and vision directly through our interactive booking brief to receive a custom proposal.',
    ],
    imageUrl: '/images/landing/landing-01.webp',
    imageAlt: 'DS Photography & Films wedding commission showcase in Mumbai',
    ctaLinks: [
      { label: 'Browse Collections', href: '/collections', primary: true },
      { label: 'Booking Terms', href: '/terms', primary: false },
    ],
    breadcrumbs: [
      { name: 'Home', url: '/' },
      { name: 'Services & Pricing', url: '/services' },
    ],
    pageType: 'Service',
  },
  {
    routePath: '/terms',
    prerenderHtml: true,
    lastmod: '2026-11-01',
    changefreq: 'monthly',
    priority: '0.7',
    title: 'Client Terms, Delivery Timelines & Studio Policies | DS Photography & Films',
    description:
      'Official client booking terms, payment schedules, copyright policy, and archival delivery timelines for DS Photography & Films commissions in Mumbai.',
    keywords:
      'photography terms, client policies, wedding photography delivery timeline, ds photography terms mumbai',
    ogType: 'website',
    ogImage: OG_DEFAULT,
    ogAlt: 'Client Terms and Studio Policies — DS Photography & Films Mumbai',
    eyebrow: 'OFFICIAL STUDIO DOCUMENT · BOOKING POLICIES',
    h1: 'Client Terms, Delivery Timelines & Studio Policies',
    lead: 'Clear booking retainers, milestone schedules, handcrafted album printing turnaround, and archival care standards for DS Photography & Films in Mumbai.',
    bodyParagraphs: [
      'Commissions are reserved with a 50% advance retainer, followed by 35% on the event date and the concluding 15% upon album and final master file delivery.',
      'Handcrafted fine-art albums are printed, bound, and delivered within 3 weeks following final client image selection approval.',
    ],
    ctaLinks: [
      { label: 'View Services', href: '/services', primary: true },
      { label: 'Contact Studio', href: '/services#book', primary: false },
    ],
    breadcrumbs: [
      { name: 'Home', url: '/' },
      { name: 'Terms & Conditions', url: '/terms' },
    ],
    pageType: 'WebPage',
  },
];

export const NOINDEX_ROUTES = [
  {
    routePath: '/admin',
    noindex: true,
    robots: 'noindex, nofollow, noarchive',
    title: 'Studio Admin Portal | DS Photography & Films',
    description: 'Private administrative studio workspace for DS Photography & Films.',
    heading: 'Studio Admin Portal',
    subtitle: 'Authorized studio access only.',
  },
  {
    routePath: '/error',
    noindex: true,
    robots: 'noindex, nofollow',
    title: 'Unexpected Studio Error | DS Photography & Films',
    description: 'An unexpected error occurred while processing the requested page.',
    heading: 'Something Went Wrong',
    subtitle: 'Return to the homepage or contact DS Photography & Films.',
  },
];

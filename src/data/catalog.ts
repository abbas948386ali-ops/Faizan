import type { CategoryItem, CollectionItem, Product, SupportPageSlug } from '../types/store';

export const STUDIO_IMAGES = {
  heroHeadphones: '/src/assets/images/hero_headphones_1798471474187.jpg',
  earbuds: '/src/assets/images/new_arrival_earbuds_1798471474849.jpg',
  smartwatch: '/src/assets/images/category_smartwatch_1798471474742.jpg',
  smartphone: '/src/assets/images/category_smartphone_1798471476029.jpg',
  accessories: '/src/assets/images/category_accessories_1798471476374.jpg',
  gaming: '/src/assets/images/category_gaming_controller_1798471475794.jpg',
} as const;

export const CATEGORIES: CategoryItem[] = [
  {
    id: 'audio',
    name: 'Audio',
    description: 'Studio headphones, compact earbuds, and portable acoustics.',
    image: STUDIO_IMAGES.earbuds,
    objectPosition: '50% 52%',
  },
  {
    id: 'smartwatches',
    name: 'Smartwatches',
    description: 'Minimalist timepieces built for daily rhythm and focus.',
    image: STUDIO_IMAGES.smartwatch,
    objectPosition: '50% 48%',
  },
  {
    id: 'smartphones',
    name: 'Smartphones',
    description: 'Sculpted graphite hardware with clean flagship ergonomics.',
    image: STUDIO_IMAGES.smartphone,
    objectPosition: '50% 48%',
  },
  {
    id: 'accessories',
    name: 'Accessories',
    description: 'Magnetic power banks, charging docks, hubs, and braided cables.',
    image: STUDIO_IMAGES.accessories,
    objectPosition: '60% 50%',
  },
  {
    id: 'gaming',
    name: 'Gaming',
    description: 'Responsive wireless controllers and precision desk gear.',
    image: STUDIO_IMAGES.gaming,
    objectPosition: '50% 50%',
  },
];

export const COLLECTIONS: CollectionItem[] = [
  {
    id: 'everyday-essentials',
    name: 'Everyday Essentials',
    description: 'Refined daily carry hardware designed to keep work, travel, and communication effortless.',
    image: STUDIO_IMAGES.accessories,
    objectPosition: '50% 50%',
  },
  {
    id: 'premium-audio',
    name: 'Premium Audio',
    description: 'Tuned wireless listening tools with tactile matte finishes and sculpted acoustics.',
    image: STUDIO_IMAGES.heroHeadphones,
    objectPosition: '50% 45%',
  },
  {
    id: 'gaming-gear',
    name: 'Gaming Gear',
    description: 'Low-profile controllers and responsive companions crafted for long evening sessions.',
    image: STUDIO_IMAGES.gaming,
    objectPosition: '50% 50%',
  },
  {
    id: 'smart-living',
    name: 'Smart Living',
    description: 'Wearables, displays, and charging stations tailored for uncluttered modern spaces.',
    image: STUDIO_IMAGES.smartwatch,
    objectPosition: '50% 48%',
  },
];

/**
 * Configurable sample product catalog for Nexora Supply.
 * Replace pricing, SKU availability, specifications, and warranty terms
 * with verified supplier data prior to live store launch.
 */
export const PRODUCTS: Product[] = [
  {
    id: 'nx-studio-headphones',
    slug: 'nexora-studio-wireless-headphones',
    name: 'Nexora Studio Wireless Headphones',
    categoryId: 'audio',
    categoryLabel: 'Audio',
    collections: ['premium-audio', 'everyday-essentials'],
    price: 34900,
    originalPrice: 39500,
    badge: 'Best Seller',
    inStock: true,
    stockNote: 'In stock',
    popularityRank: 1,
    isFeatured: true,
    shortDescription:
      'Over-ear wireless headphones finished in matte graphite with champagne-gold hinges and plush memory-foam cushions.',
    overview:
      'Engineered as a calm centerpiece for focused desks and long commutes. Balanced closed-back ear cups pair soft cushioned acoustics with durable anodized hinge geometry. Sample listing ready for verified driver and battery specifications.',
    specifications: [
      { label: 'Form Factor', value: 'Over-ear wireless (sample listing)' },
      { label: 'Finish', value: 'Matte Graphite / Champagne Gold' },
      { label: 'Connectivity', value: 'Wireless Bluetooth & wired audio' },
      { label: 'Charging Port', value: 'USB-C' },
      { label: 'Materials', value: 'Anodized hinge alloy, soft-touch polymer, padded leatherette' },
    ],
    whatsIncluded: [
      'Nexora Studio Wireless Headphones',
      'Braided USB-C charging cable',
      '3.5mm auxiliary cable',
      'Soft travel pouch',
      'Quick start guide (configurable)',
    ],
    variants: [
      { id: 'graphite-gold', label: 'Graphite / Champagne', swatchHex: '#2C2F2D' },
      { id: 'obsidian', label: 'Obsidian Matte', swatchHex: '#151816' },
      { id: 'forest-slate', label: 'Forest Slate', swatchHex: '#1E332A' },
    ],
    image: {
      src: STUDIO_IMAGES.heroHeadphones,
      alt: 'Nexora Studio Wireless Headphones on a dark forest-green pedestal',
      objectPosition: '50% 48%',
    },
    gallery: [
      {
        src: STUDIO_IMAGES.heroHeadphones,
        alt: 'Nexora Studio Wireless Headphones three-quarter studio view',
        objectPosition: '50% 48%',
      },
      {
        src: STUDIO_IMAGES.heroHeadphones,
        alt: 'Nexora Studio Wireless Headphones acoustic grille detail',
        objectPosition: '36% 62%',
        scale: 1.75,
      },
      {
        src: STUDIO_IMAGES.heroHeadphones,
        alt: 'Nexora Studio Wireless Headphones hinge and headband detail',
        objectPosition: '55% 32%',
        scale: 1.7,
      },
    ],
    keywords: ['headphones', 'wireless', 'over-ear', 'studio', 'audio', 'music', 'graphite'],
  },
  {
    id: 'nx-pulse-smartwatch',
    slug: 'nexora-pulse-smartwatch',
    name: 'Nexora Pulse Smartwatch',
    categoryId: 'smartwatches',
    categoryLabel: 'Smartwatches',
    collections: ['smart-living', 'everyday-essentials'],
    price: 27500,
    badge: 'Best Seller',
    inStock: true,
    stockNote: 'In stock',
    popularityRank: 2,
    isFeatured: true,
    shortDescription:
      'Brushed dark titanium smartwatch with a restrained dial, tactile crown, and breathable textured strap.',
    overview:
      'Built to sit comfortably from morning meetings to evening training without visual noise. A minimalist display keeps time, schedules, and activity summaries legible in soft light. Sample product specifications can be tailored to your final hardware model.',
    specifications: [
      { label: 'Case Finish', value: 'Brushed Dark Graphite (sample)' },
      { label: 'Strap Style', value: 'Textured Matte Fluoroelastomer' },
      { label: 'Controls', value: 'Rotating side crown & flush button' },
      { label: 'Charging', value: 'Magnetic USB-C puck' },
      { label: 'Compatibility', value: 'Configurable iOS & Android pairing' },
    ],
    whatsIncluded: [
      'Nexora Pulse Smartwatch',
      'Matching textured strap',
      'Magnetic charging cable',
      'User documentation (configurable)',
    ],
    variants: [
      { id: 'dark-titanium', label: 'Dark Titanium', swatchHex: '#252927' },
      { id: 'olive-strap', label: 'Forest Olive Strap', swatchHex: '#2E3D31' },
    ],
    image: {
      src: STUDIO_IMAGES.smartwatch,
      alt: 'Nexora Pulse Smartwatch with matte black strap on forest-green surface',
      objectPosition: '50% 48%',
    },
    gallery: [
      {
        src: STUDIO_IMAGES.smartwatch,
        alt: 'Nexora Pulse Smartwatch front angled view',
        objectPosition: '50% 48%',
      },
      {
        src: STUDIO_IMAGES.smartwatch,
        alt: 'Nexora Pulse Smartwatch minimal dial close-up',
        objectPosition: '48% 43%',
        scale: 1.75,
      },
      {
        src: STUDIO_IMAGES.smartwatch,
        alt: 'Nexora Pulse Smartwatch crown and strap detail',
        objectPosition: '60% 52%',
        scale: 1.85,
      },
    ],
    keywords: ['smartwatch', 'watch', 'wearable', 'fitness', 'titanium', 'pulse', 'timepiece'],
  },
  {
    id: 'nx-air-mini-earbuds',
    slug: 'nexora-air-mini-earbuds',
    name: 'Nexora Air Mini Earbuds',
    categoryId: 'audio',
    categoryLabel: 'Audio',
    collections: ['premium-audio', 'everyday-essentials'],
    price: 16900,
    badge: 'New',
    inStock: true,
    stockNote: 'In stock',
    popularityRank: 3,
    isNewArrival: true,
    isFeatured: true,
    shortDescription:
      'Pocket-sized pearl-white wireless earbuds paired with a soft matte charging case and champagne-gold hinge accent.',
    overview:
      'Small Size. Big Performance. Designed to disappear into your pocket while delivering crisp everyday listening for calls, podcasts, and playlists. Replace sample feature fields with your final acoustic module specifications before going live.',
    specifications: [
      { label: 'Design', value: 'True wireless compact in-ear (sample)' },
      { label: 'Finish', value: 'Pearl White / Champagne Hinge' },
      { label: 'Case Charging', value: 'USB-C & wireless pad ready' },
      { label: 'Fit', value: 'Sculpted ergonomic ear tips' },
      { label: 'Controls', value: 'Touch playback & call controls' },
    ],
    whatsIncluded: [
      'Nexora Air Mini Earbuds (L/R)',
      'Matte charging case',
      'Interchangeable ear tip sizes',
      'USB-C charging cable',
    ],
    variants: [
      { id: 'pearl-white', label: 'Pearl White', swatchHex: '#E8E9E4' },
      { id: 'warm-stone', label: 'Warm Stone', swatchHex: '#C8C5BA' },
    ],
    image: {
      src: STUDIO_IMAGES.earbuds,
      alt: 'Nexora Air Mini Earbuds in open white charging case on dark green pedestal',
      objectPosition: '50% 52%',
    },
    gallery: [
      {
        src: STUDIO_IMAGES.earbuds,
        alt: 'Nexora Air Mini Earbuds in open charging case',
        objectPosition: '50% 52%',
      },
      {
        src: STUDIO_IMAGES.earbuds,
        alt: 'Nexora Air Mini Earbuds hinge and acoustic detail',
        objectPosition: '50% 52%',
        scale: 1.75,
      },
      {
        src: STUDIO_IMAGES.earbuds,
        alt: 'Nexora Air Mini Earbuds pedestal studio profile',
        objectPosition: '50% 62%',
        scale: 1.35,
      },
    ],
    keywords: ['earbuds', 'wireless', 'air', 'mini', 'audio', 'case', 'pearl white', 'new arrival'],
  },
  {
    id: 'nx-powercore-20k',
    slug: 'nexora-powercore-20k',
    name: 'Nexora PowerCore 20K',
    categoryId: 'accessories',
    categoryLabel: 'Accessories',
    collections: ['everyday-essentials', 'smart-living'],
    price: 12500,
    originalPrice: 14500,
    badge: 'Sale',
    inStock: true,
    stockNote: 'In stock',
    popularityRank: 4,
    isFeatured: true,
    shortDescription:
      'Compact matte-black anodized aluminum magnetic battery pack with refined brass edge detailing.',
    overview:
      'Built for workdays away from outlets, combining a tactile aluminum shell with clean magnetic snap alignment. Final wattage and capacity details are configured in the product catalog file.',
    specifications: [
      { label: 'Class', value: 'High-capacity portable power bank (sample)' },
      { label: 'Enclosure', value: 'Matte anodized finish with brass trim' },
      { label: 'Attachment', value: 'Magnetic alignment ring' },
      { label: 'Ports', value: 'USB-C input / output' },
      { label: 'Finish', value: 'Matte Black / Soft Gold' },
    ],
    whatsIncluded: [
      'Nexora PowerCore 20K pack',
      'Braided USB-C to USB-C cable',
      'Care & safety card (configurable)',
    ],
    variants: [
      { id: 'obsidian-gold', label: 'Obsidian / Gold', swatchHex: '#1F2220' },
      { id: 'moss-graphite', label: 'Moss Graphite', swatchHex: '#25352C' },
    ],
    image: {
      src: STUDIO_IMAGES.accessories,
      alt: 'Nexora PowerCore 20K magnetic power bank resting on matte dark surface',
      objectPosition: '70% 42%',
      scale: 1.25,
    },
    gallery: [
      {
        src: STUDIO_IMAGES.accessories,
        alt: 'Nexora PowerCore 20K mounted view',
        objectPosition: '70% 42%',
        scale: 1.25,
      },
      {
        src: STUDIO_IMAGES.accessories,
        alt: 'Nexora PowerCore 20K braided cable companion',
        objectPosition: '30% 70%',
        scale: 1.55,
      },
    ],
    keywords: ['powerbank', 'power bank', 'battery', 'charger', 'magnetic', 'accessories', 'travel'],
  },
  {
    id: 'nx-pro-controller',
    slug: 'nexora-pro-gaming-controller',
    name: 'Nexora Pro Gaming Controller',
    categoryId: 'gaming',
    categoryLabel: 'Gaming',
    collections: ['gaming-gear'],
    price: 18900,
    badge: 'Best Seller',
    inStock: true,
    stockNote: 'In stock',
    popularityRank: 5,
    isFeatured: true,
    shortDescription:
      'Ergonomic wireless controller with sculpted matte grips, crisp face buttons, and subtle lime thumbstick rings.',
    overview:
      'Tuned for composed evening sessions on desk or lounge setups. Textured side grips keep hands steady while precision-machined inputs deliver reassuring tactile travel. Update compatibility rows with verified console and PC notes before launch.',
    specifications: [
      { label: 'Connectivity', value: 'Wireless & wired USB-C (sample)' },
      { label: 'Grip Finish', value: 'Micro-textured dark graphite' },
      { label: 'Thumbsticks', value: 'Dual analog with subtle lime ring' },
      { label: 'D-Pad', value: 'Faceted cross-directional pad' },
      { label: 'Charging', value: 'USB-C internal pack' },
    ],
    whatsIncluded: [
      'Nexora Pro Gaming Controller',
      'USB-C play & charge cable',
      'Quick pairing reference',
    ],
    variants: [
      { id: 'stealth-lime', label: 'Stealth Black / Lime', swatchHex: '#181A18' },
      { id: 'graphite-ash', label: 'Graphite Ash', swatchHex: '#393E3B' },
    ],
    image: {
      src: STUDIO_IMAGES.gaming,
      alt: 'Nexora Pro Gaming Controller matte black wireless gamepad',
      objectPosition: '50% 50%',
    },
    gallery: [
      {
        src: STUDIO_IMAGES.gaming,
        alt: 'Nexora Pro Gaming Controller front perspective',
        objectPosition: '50% 50%',
      },
      {
        src: STUDIO_IMAGES.gaming,
        alt: 'Nexora Pro Gaming Controller analog thumbstick and lime ring detail',
        objectPosition: '42% 45%',
        scale: 1.85,
      },
      {
        src: STUDIO_IMAGES.gaming,
        alt: 'Nexora Pro Gaming Controller machined button cluster',
        objectPosition: '66% 35%',
        scale: 1.9,
      },
    ],
    keywords: ['gaming', 'controller', 'gamepad', 'wireless', 'console', 'pc', 'pro'],
  },
  {
    id: 'nx-vision-smartphone',
    slug: 'nexora-vision-smartphone',
    name: 'Nexora Vision Smartphone',
    categoryId: 'smartphones',
    categoryLabel: 'Smartphones',
    collections: ['smart-living', 'everyday-essentials'],
    price: 164900,
    badge: 'New',
    inStock: true,
    stockNote: 'Limited allocation',
    popularityRank: 6,
    isNewArrival: true,
    isFeatured: true,
    shortDescription:
      'Flat-edge anodized graphite handset with a triple-lens rear camera array and clean edge-to-edge display.',
    overview:
      'A restrained flagship silhouette stripped of visual clutter. Balanced matte glass meets precision-chamfered aluminum edges for confident everyday handling. Sample listing prepared for final regional storage and network configuration.',
    specifications: [
      { label: 'Frame', value: 'Chamfered anodized graphite (sample)' },
      { label: 'Rear Finish', value: 'Frosted matte glass' },
      { label: 'Camera Layout', value: 'Triple vertical optical array' },
      { label: 'Display Style', value: 'Edge-lit minimal bezel panel' },
      { label: 'Storage Tier', value: 'Configurable sample options' },
    ],
    whatsIncluded: [
      'Nexora Vision Smartphone',
      'USB-C charging cable',
      'SIM ejector tool',
      'Setup booklet (configurable)',
    ],
    variants: [
      { id: 'graphite-256', label: 'Graphite · 256GB', swatchHex: '#353835', priceDelta: 0 },
      { id: 'graphite-512', label: 'Graphite · 512GB', swatchHex: '#232624', priceDelta: 25000 },
    ],
    image: {
      src: STUDIO_IMAGES.smartphone,
      alt: 'Nexora Vision Smartphone showing matte rear cameras and clean front display',
      objectPosition: '50% 48%',
    },
    gallery: [
      {
        src: STUDIO_IMAGES.smartphone,
        alt: 'Nexora Vision Smartphone front and rear studio view',
        objectPosition: '50% 48%',
      },
      {
        src: STUDIO_IMAGES.smartphone,
        alt: 'Nexora Vision Smartphone rear triple camera array close-up',
        objectPosition: '33% 35%',
        scale: 1.85,
      },
      {
        src: STUDIO_IMAGES.smartphone,
        alt: 'Nexora Vision Smartphone front bezel display edge',
        objectPosition: '66% 52%',
        scale: 1.45,
      },
    ],
    keywords: ['smartphone', 'phone', 'mobile', 'vision', 'graphite', 'camera', 'flagship'],
  },
  {
    id: 'nx-chargedock',
    slug: 'nexora-chargedock',
    name: 'Nexora ChargeDock',
    categoryId: 'accessories',
    categoryLabel: 'Accessories',
    collections: ['smart-living', 'everyday-essentials'],
    price: 9800,
    inStock: true,
    stockNote: 'In stock',
    popularityRank: 7,
    isFeatured: true,
    shortDescription:
      'Weighted desktop magnetic charging stand crafted with matte dark aluminum and a soft brass lip.',
    overview:
      'Keeps your primary handset elevated at a natural desk angle for glanceable notifications while keeping cables neatly routed out of sight. Ready for verified output specs once finalized with your supplier.',
    specifications: [
      { label: 'Design', value: 'Weighted angled desk dock (sample)' },
      { label: 'Material', value: 'Anodized aluminum alloy & brass accent' },
      { label: 'Cable Interface', value: 'USB-C rear input' },
      { label: 'Base', value: 'Non-slip matte grip pad' },
    ],
    whatsIncluded: [
      'Nexora ChargeDock stand',
      'Braided dark forest USB-C cable',
      'Quick setup card',
    ],
    variants: [
      { id: 'black-brass', label: 'Matte Black / Brass', swatchHex: '#1D211E' },
    ],
    image: {
      src: STUDIO_IMAGES.accessories,
      alt: 'Nexora ChargeDock desktop magnetic wireless charging stand',
      objectPosition: '65% 65%',
      scale: 1.38,
    },
    gallery: [
      {
        src: STUDIO_IMAGES.accessories,
        alt: 'Nexora ChargeDock full stand composition',
        objectPosition: '50% 55%',
      },
      {
        src: STUDIO_IMAGES.accessories,
        alt: 'Nexora ChargeDock lower aluminum base and brass lip',
        objectPosition: '68% 72%',
        scale: 1.8,
      },
    ],
    keywords: ['chargedock', 'dock', 'stand', 'wireless charger', 'desk', 'accessories'],
  },
  {
    id: 'nx-soundbar-mini',
    slug: 'nexora-soundbar-mini',
    name: 'Nexora SoundBar Mini',
    categoryId: 'audio',
    categoryLabel: 'Audio',
    collections: ['premium-audio', 'gaming-gear', 'smart-living'],
    price: 21500,
    badge: 'New',
    inStock: true,
    stockNote: 'In stock',
    popularityRank: 8,
    isNewArrival: true,
    isFeatured: true,
    shortDescription:
      'Compact matte acoustic speaker bar engineered for clean desktop setups and understated soundstaging.',
    overview:
      'Designed with an acoustically transparent dark mesh front and brushed edge accents so it anchors monitor setups without visual bulk. Sample listing for final audio output specs.',
    specifications: [
      { label: 'Category', value: 'Compact desktop soundbar (sample)' },
      { label: 'Grille Finish', value: 'Precision perforated matte mesh' },
      { label: 'Inputs', value: 'USB-C audio / wireless pairing' },
      { label: 'Color', value: 'Matte Graphite' },
    ],
    whatsIncluded: [
      'Nexora SoundBar Mini',
      'USB-C connection cable',
      'Quick setup guide',
    ],
    variants: [
      { id: 'graphite-mesh', label: 'Graphite Mesh', swatchHex: '#202421' },
    ],
    image: {
      src: STUDIO_IMAGES.heroHeadphones,
      alt: 'Nexora SoundBar Mini matte acoustic mesh detail preview',
      objectPosition: '36% 60%',
      scale: 2.15,
      brightness: 1.06,
    },
    gallery: [
      {
        src: STUDIO_IMAGES.heroHeadphones,
        alt: 'Nexora SoundBar Mini dark acoustic grille close-up',
        objectPosition: '36% 60%',
        scale: 2.15,
      },
      {
        src: STUDIO_IMAGES.heroHeadphones,
        alt: 'Nexora SoundBar Mini matching finish family',
        objectPosition: '50% 48%',
      },
    ],
    keywords: ['soundbar', 'speaker', 'audio', 'desktop', 'mini', 'mesh'],
  },
  {
    id: 'nx-active-fitness-watch',
    slug: 'nexora-active-fitness-watch',
    name: 'Nexora Active Fitness Watch',
    categoryId: 'smartwatches',
    categoryLabel: 'Smartwatches',
    collections: ['smart-living', 'everyday-essentials'],
    price: 19900,
    originalPrice: 22900,
    badge: 'Sale',
    inStock: true,
    stockNote: 'In stock',
    popularityRank: 9,
    shortDescription:
      'Lightweight everyday wearable featuring high-contrast pale-lime dial accents and a durable contoured strap.',
    overview:
      'Focused on clarity during motion without compromising a calm, architectural watch silhouette. All sensor, battery, and water-resistance specifications are configurable placeholders ready for supplier confirmation.',
    specifications: [
      { label: 'Profile', value: 'Lightweight everyday fitness wearable (sample)' },
      { label: 'Band', value: 'Sweat-ready textured dark strap' },
      { label: 'Display', value: 'High-contrast dark mode dial' },
      { label: 'Charging', value: 'Snap-on magnetic cable' },
    ],
    whatsIncluded: [
      'Nexora Active Fitness Watch',
      'Standard textured strap',
      'Magnetic charging cable',
    ],
    variants: [
      { id: 'graphite-band', label: 'Graphite Band', swatchHex: '#2A2F2C' },
      { id: 'forest-band', label: 'Forest Band', swatchHex: '#1F362B' },
    ],
    image: {
      src: STUDIO_IMAGES.smartwatch,
      alt: 'Nexora Active Fitness Watch dial and textured strap macro view',
      objectPosition: '56% 52%',
      scale: 1.52,
    },
    gallery: [
      {
        src: STUDIO_IMAGES.smartwatch,
        alt: 'Nexora Active Fitness Watch close-up view',
        objectPosition: '56% 52%',
        scale: 1.52,
      },
      {
        src: STUDIO_IMAGES.smartwatch,
        alt: 'Nexora Active Fitness Watch full profile',
        objectPosition: '50% 48%',
      },
    ],
    keywords: ['fitness', 'watch', 'smartwatch', 'active', 'wearable', 'sport'],
  },
  {
    id: 'nx-usbc-hub',
    slug: 'nexora-usb-c-hub',
    name: 'Nexora USB-C Hub',
    categoryId: 'accessories',
    categoryLabel: 'Accessories',
    collections: ['everyday-essentials', 'gaming-gear'],
    price: 8900,
    inStock: true,
    stockNote: 'In stock',
    popularityRank: 10,
    shortDescription:
      'Braided dark forest-green connector paired with a low-profile anodized adapter housing for clean desk expansion.',
    overview:
      'Streamlines multi-device workstations by consolidating power, displays, and data through a single color-matched cable. Configure exact port counts and speeds once finalized with your hardware supplier.',
    specifications: [
      { label: 'Interface', value: 'USB-C multi-port hub (sample)' },
      { label: 'Cable', value: 'Woven dark green braided sleeve' },
      { label: 'Connector', value: 'Brushed brass-tone strain relief' },
      { label: 'Housing', value: 'Compact anodized aluminum' },
    ],
    whatsIncluded: [
      'Nexora USB-C Hub with braided tether',
      'Travel sleeve',
    ],
    variants: [
      { id: 'forest-brass', label: 'Forest Braid / Brass', swatchHex: '#254233' },
    ],
    image: {
      src: STUDIO_IMAGES.accessories,
      alt: 'Nexora USB-C Hub braided green cable and brushed gold connector detail',
      objectPosition: '28% 72%',
      scale: 1.95,
    },
    gallery: [
      {
        src: STUDIO_IMAGES.accessories,
        alt: 'Nexora USB-C Hub connector close-up',
        objectPosition: '28% 72%',
        scale: 1.95,
      },
      {
        src: STUDIO_IMAGES.accessories,
        alt: 'Nexora USB-C Hub desk styling context',
        objectPosition: '50% 50%',
      },
    ],
    keywords: ['usb-c', 'hub', 'adapter', 'cable', 'braided', 'accessories', 'desk'],
  },
  {
    id: 'nx-travel-charger',
    slug: 'nexora-travel-charger',
    name: 'Nexora Travel Charger',
    categoryId: 'accessories',
    categoryLabel: 'Accessories',
    collections: ['everyday-essentials', 'smart-living'],
    price: 7500,
    badge: 'New',
    inStock: false,
    stockNote: 'Restocking soon',
    popularityRank: 11,
    isNewArrival: true,
    shortDescription:
      'Slim pocketable charging adapter featuring rounded matte edges crafted to slip effortlessly into carry pouches.',
    overview:
      'Minimal travel utility without bulky plastic brick geometry. Ready for final regional plug variants and wattage documentation once your shipment schedule is confirmed.',
    specifications: [
      { label: 'Format', value: 'Slim travel wall adapter (sample)' },
      { label: 'Finish', value: 'Matte anodized dark graphite' },
      { label: 'Output Port', value: 'USB-C' },
      { label: 'Plug Type', value: 'Configurable regional variants' },
    ],
    whatsIncluded: [
      'Nexora Travel Charger',
      'Quick travel pouch',
    ],
    variants: [
      { id: 'graphite-uk', label: 'Graphite · Universal', swatchHex: '#232724' },
    ],
    image: {
      src: STUDIO_IMAGES.smartphone,
      alt: 'Nexora Travel Charger slim anodized edge profile',
      objectPosition: '26% 58%',
      scale: 2.0,
      brightness: 1.05,
    },
    gallery: [
      {
        src: STUDIO_IMAGES.smartphone,
        alt: 'Nexora Travel Charger finish detail',
        objectPosition: '26% 58%',
        scale: 2.0,
      },
      {
        src: STUDIO_IMAGES.accessories,
        alt: 'Nexora Travel Charger ecosystem pairing',
        objectPosition: '50% 50%',
      },
    ],
    keywords: ['travel', 'charger', 'adapter', 'usb-c', 'portable', 'accessories'],
  },
  {
    id: 'nx-wireless-speaker',
    slug: 'nexora-wireless-speaker',
    name: 'Nexora Wireless Speaker',
    categoryId: 'audio',
    categoryLabel: 'Audio',
    collections: ['premium-audio', 'smart-living'],
    price: 14900,
    inStock: true,
    stockNote: 'In stock',
    popularityRank: 12,
    shortDescription:
      'Sculpted soft-matte portable wireless speaker designed to complement minimalist shelves and bedside tables.',
    overview:
      'Clean curves and quiet champagne accents turn an everyday speaker into a considered object for living spaces. Sample product data ready for verified runtime and driver specs.',
    specifications: [
      { label: 'Category', value: 'Portable wireless speaker (sample)' },
      { label: 'Exterior', value: 'Soft-touch matte pearl shell' },
      { label: 'Charging', value: 'USB-C rear port' },
      { label: 'Trim', value: 'Subtle champagne-gold accent seam' },
    ],
    whatsIncluded: [
      'Nexora Wireless Speaker',
      'USB-C charging cable',
      'Care guide',
    ],
    variants: [
      { id: 'pearl-matte', label: 'Pearl Matte', swatchHex: '#E5E6E0' },
      { id: 'graphite-matte', label: 'Graphite Matte', swatchHex: '#252A27' },
    ],
    image: {
      src: STUDIO_IMAGES.earbuds,
      alt: 'Nexora Wireless Speaker matte pearl finish silhouette',
      objectPosition: '50% 68%',
      scale: 1.55,
      brightness: 0.98,
    },
    gallery: [
      {
        src: STUDIO_IMAGES.earbuds,
        alt: 'Nexora Wireless Speaker front matte curve',
        objectPosition: '50% 68%',
        scale: 1.55,
      },
      {
        src: STUDIO_IMAGES.earbuds,
        alt: 'Nexora Wireless Speaker studio lighting overview',
        objectPosition: '50% 52%',
      },
    ],
    keywords: ['speaker', 'wireless', 'audio', 'portable', 'pearl', 'living'],
  },
];

export const FAQ_ITEMS = [
  {
    q: 'Are the product specifications and prices final?',
    a: 'All product data, pricing, and availability values currently displayed are configurable sample catalog entries. Replace them with verified supplier details in the catalog file prior to accepting live orders.',
  },
  {
    q: 'How does checkout work right now?',
    a: 'When no live order API or payment gateway endpoint is configured in storeConfig.ts, checkout runs in demonstration mode. It validates your fields and summarizes the order without submitting payment or faking a confirmed transaction.',
  },
  {
    q: 'Is Cash on Delivery supported?',
    a: 'Yes, Cash on Delivery can be toggled on or off inside src/config/storeConfig.ts. Online card or wallet payments should be wired through an approved server-side payment provider.',
  },
  {
    q: 'Where are cart and wishlist items saved?',
    a: 'Shopping cart and wishlist selections are persisted locally in your browser using localStorage so they stay intact across page refreshes.',
  },
  {
    q: 'How do I customize contact details and social links?',
    a: 'Open src/config/storeConfig.ts to populate your real business email, phone number, address, working hours, newsletter endpoint, contact form endpoint, and verified social media URLs.',
  },
];

export const SUPPORT_PAGE_CONTENT: Record<
  SupportPageSlug,
  { title: string; subtitle: string; sections: { heading: string; body: string }[] }
> = {
  shipping: {
    title: 'Shipping Information',
    subtitle: 'Configurable delivery policies, rates, and fulfillment expectations.',
    sections: [
      {
        heading: 'Dispatch & Processing',
        body: 'Update this section with your real order processing window, warehouse cutoff times, and courier partners once fulfillment operations are live.',
      },
      {
        heading: 'Shipping Rates',
        body: 'The storefront is pre-configured with sample free shipping on orders at or above PKR 15,000 and a PKR 450 standard fee below that threshold. Both values can be edited in src/config/storeConfig.ts.',
      },
      {
        heading: 'Delivery Tracking',
        body: 'Once your order backend or courier integration is connected, include instructions for how customers receive tracking numbers via email or SMS.',
      },
    ],
  },
  returns: {
    title: 'Returns Policy',
    subtitle: 'Client-ready template for exchanges, eligibility, and refund handling.',
    sections: [
      {
        heading: 'Return Window',
        body: 'Specify your exact return window (for example, number of days from delivery) and the required condition of unopened packaging and included accessories before launching.',
      },
      {
        heading: 'Requesting an Exchange or Refund',
        body: 'Outline how customers should contact your support team with their order reference to initiate a return or replacement inspection.',
      },
      {
        heading: 'Refund Processing',
        body: 'Document your verified refund timeline and method (original payment provider or bank transfer for Cash on Delivery orders).',
      },
    ],
  },
  warranty: {
    title: 'Warranty Information',
    subtitle: 'Transparent coverage documentation ready for supplier verification.',
    sections: [
      {
        heading: 'Coverage Scope',
        body: 'Product warranty terms vary by supplier and model. Replace this template text with exact manufacturer or store warranty durations for each hardware category before going live.',
      },
      {
        heading: 'What Is Excluded',
        body: 'Clearly specify standard exclusions such as accidental drops, liquid exposure, unauthorized modification, or normal consumable wear.',
      },
      {
        heading: 'Filing a Warranty Request',
        body: 'Connect your live contact email and form endpoint in storeConfig.ts so customers can submit serial numbers and proof of purchase securely.',
      },
    ],
  },
  faqs: {
    title: 'Frequently Asked Questions',
    subtitle: 'Straightforward answers about the storefront setup and shopping flow.',
    sections: [],
  },
  privacy: {
    title: 'Privacy Policy',
    subtitle: 'Structured privacy notice ready for legal review prior to deployment.',
    sections: [
      {
        heading: 'Data Stored in the Browser',
        body: 'By default, this storefront stores only shopping cart contents and saved wishlist product IDs in local browser storage. No tracking pixels or third-party analytics are active.',
      },
      {
        heading: 'Forms & External Integrations',
        body: 'When you connect live endpoints for contact submissions, newsletter signups, or order checkout, update this policy to describe the exact processors, retention periods, and customer rights applicable in your jurisdiction.',
      },
      {
        heading: 'Payment Security',
        body: 'This storefront intentionally avoids collecting or storing raw payment card numbers. Always integrate a PCI-compliant hosted checkout provider for online payments.',
      },
    ],
  },
  terms: {
    title: 'Terms and Conditions',
    subtitle: 'Foundational storefront terms to finalize with legal counsel before launch.',
    sections: [
      {
        heading: 'Catalog & Pricing Accuracy',
        body: 'All displayed items, pricing, availability notes, and specifications are currently sample placeholder entries designed for client customization. Verify all listings before accepting live orders.',
      },
      {
        heading: 'Order Acceptance',
        body: 'Insert your official policy on order verification, inventory shortages, cancellation windows, and Cash on Delivery confirmation.',
      },
      {
        heading: 'Intellectual Property',
        body: 'Nexora Supply brand elements, layout, and original product photography are intended for the authorized storefront owner. Replace sample assets only with licensed or owned imagery.',
      },
    ],
  },
};

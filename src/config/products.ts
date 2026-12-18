import { MEDIA_ASSETS } from './media';

export interface ProductImage {
  src: string;
  alt: string;
  caption: string;
}

export interface Product {
  id: string;
  slug: string;
  sku: string;
  name: string;
  shortName: string;
  subtitle: string;
  category: 'Pure Saffron' | 'Gift Collection';
  weight: string;
  weightGrams: number;
  /**
   * Editable sample pricing until final retail rates are confirmed.
   * `price` is the active discounted selling price; `originalPrice` is the pre-discount rate.
   */
  price: number;
  originalPrice?: number;
  availability: 'in_stock' | 'made_to_order' | 'out_of_stock';
  availabilityLabel: string;
  featured: boolean;
  bestSeller?: boolean;
  description: string;
  storyNote: string;
  images: ProductImage[];
  details: {
    origin: string;
    vessel: string;
    aromaAndInfusion: string;
    storage: string;
  };
  highlights: string[];
}

export const CURRENCY_CONFIG = {
  code: 'INR',
  symbol: '₹',
  locale: 'en-IN',
  pricingNote:
    'Indicative sample pricing shown — confirm current harvest pricing & delivery directly on WhatsApp.',
} as const;

export function formatPrice(amount: number): string {
  return new Intl.NumberFormat(CURRENCY_CONFIG.locale, {
    style: 'currency',
    currency: CURRENCY_CONFIG.code,
    maximumFractionDigits: 0,
  }).format(amount);
}

/**
 * Editable Product Catalogue.
 * Keep pricing, SKU codes, weights, descriptions, and availability configurable here.
 */
export const PRODUCTS: Product[] = [
  {
    id: 'kp-saffron-1g',
    slug: 'premium-kashmiri-saffron-1g',
    sku: 'KP-SAF-01G',
    name: 'Premium Kashmiri Saffron — 1 Gram',
    shortName: 'Kashmiri Saffron · 1 Gram',
    subtitle: 'First-Tasting Apothecary Vessel · Pure Crimson Stigmas',
    category: 'Pure Saffron',
    weight: '1 Gram',
    weightGrams: 1,
    price: 499,
    originalPrice: 649,
    availability: 'in_stock',
    availabilityLabel: 'In Stock',
    featured: true,
    description:
      'Hand-selected deep crimson Kashmiri saffron threads sealed in an airtight faceted crystal jar with a brushed antique gold cap—ideal for daily Kashmiri kahwa, rice dishes, and refined culinary rituals.',
    storyNote:
      'Harvested in autumn from Pampore’s saffron fields and sealed cleanly to preserve its warm honeyed-floral bouquet.',
    images: [
      {
        src: MEDIA_ASSETS.product1g,
        alt: 'KONG POSH Premium Kashmiri Saffron 1 Gram glass apothecary jar beside a purple crocus bloom',
        caption: '1 Gram Faceted Crystal Jar with Brushed Gold Seal',
      },
      {
        src: MEDIA_ASSETS.saffronMacro,
        alt: 'Close-up macro photograph of deep-crimson Kashmiri saffron threads in a hammered brass dish',
        caption: 'Pure Crimson Stigmas Detail',
      },
      {
        src: MEDIA_ASSETS.saffronBloom,
        alt: 'Blooming purple Crocus sativus flower in Pampore soil showing vivid red stigmas',
        caption: 'Crocus sativus Harvest Origin',
      },
    ],
    details: {
      origin: 'Pampore, Kashmir Valley, Jammu & Kashmir',
      vessel: 'Heavy faceted clear glass apothecary jar with brushed antique gold cap',
      aromaAndInfusion: 'Warm honeyed, earthy-floral aroma with vibrant golden-amber infusion',
      storage: 'Store tightly sealed in a cool, dark cabinet away from direct sunlight and humidity',
    },
    highlights: [
      'Pure long-strand crimson stigmas',
      'Airtight crystal apothecary glass vessel',
      'Ideal introduction for home culinary rituals',
      'Direct dispatch from Kashmir',
    ],
  },
  {
    id: 'kp-saffron-2g',
    slug: 'premium-kashmiri-saffron-2g',
    sku: 'KP-SAF-02G',
    name: 'Premium Kashmiri Saffron — 2 Grams',
    shortName: 'Kashmiri Saffron · 2 Grams',
    subtitle: 'Signature Silk-Ribbon Vessel · Culinary & Hospitality Reserve',
    category: 'Pure Saffron',
    weight: '2 Grams',
    weightGrams: 2,
    price: 899,
    originalPrice: 1299,
    availability: 'in_stock',
    availabilityLabel: 'In Stock',
    featured: true,
    description:
      'Our signature 2-gram crystal vessel dressed with a royal burgundy silk neck ribbon and gold botanical emblem—crafted for families, festive tables, and discerning kitchens.',
    storyNote:
      'Balanced for generous hospitality: enough strands to perfume months of slow-simmered desserts, festive feasts, and traditional kahwa.',
    images: [
      {
        src: MEDIA_ASSETS.product2g,
        alt: 'KONG POSH Premium Kashmiri Saffron 2 Grams glass jar with burgundy ribbon and antique brass tweezer',
        caption: '2 Grams Signature Crystal Vessel',
      },
      {
        src: MEDIA_ASSETS.saffronMacro,
        alt: 'Pure deep-crimson Kashmiri saffron stigmas arranged in a hammered brass vessel',
        caption: 'Rich Crimson Thread Density',
      },
      {
        src: MEDIA_ASSETS.heritageHarvest,
        alt: 'Freshly picked violet saffron crocus flowers in a traditional Kashmiri willow basket',
        caption: 'Dawn Harvest in Pampore',
      },
    ],
    details: {
      origin: 'Pampore, Kashmir Valley, Jammu & Kashmir',
      vessel: 'Thick-walled cylindrical glass jar with brushed gold lid & satin burgundy ribbon',
      aromaAndInfusion: 'Deeply aromatic floral-spice infusion yielding vivid saffron gold',
      storage: 'Keep lid sealed tightly after each use; best preserved in cool, dry darkness',
    },
    highlights: [
      'Most requested household reserve weight',
      'Dressed with signature burgundy silk ribbon',
      'Hand-selected crimson threads from Kashmir',
      'Available for single or celebratory multi-jar orders',
    ],
  },
  {
    id: 'kp-saffron-5g',
    slug: 'premium-kashmiri-saffron-5g',
    sku: 'KP-SAF-05G',
    name: 'Premium Kashmiri Saffron — 5 Grams',
    shortName: 'Kashmiri Saffron · 5 Grams',
    subtitle: 'Family & Connoisseur Reserve · Pure Crimson Stigmas',
    category: 'Pure Saffron',
    weight: '5 Grams',
    weightGrams: 5,
    price: 2199,
    originalPrice: 3199,
    availability: 'in_stock',
    availabilityLabel: 'Best Seller',
    featured: true,
    bestSeller: true,
    description:
      'Our generous 5-gram reserve jar filled with hand-selected deep crimson Kashmiri saffron threads in a clear airtight glass jar with a brushed antique gold cap—ideal for families, festive hosting, and year-round kitchens.',
    storyNote:
      'A full-season Kashmiri saffron reserve sealed in clear glass to preserve its rich natural aroma and vivid golden colour.',
    images: [
      {
        src: MEDIA_ASSETS.product2g,
        alt: 'KONG POSH Premium Kashmiri Saffron 5 Grams clear glass jar with brushed antique gold cap',
        caption: '5 Grams Clear Glass Reserve Jar',
      },
      {
        src: MEDIA_ASSETS.saffronMacro,
        alt: 'Detailed macro view of long crimson Kashmiri saffron threads',
        caption: 'Whole Crimson Stigmas',
      },
      {
        src: MEDIA_ASSETS.heroPampore,
        alt: 'Golden hour sweep across terraced Pampore saffron fields and Himalayan peaks',
        caption: 'Pampore Karewa Terraces',
      },
    ],
    details: {
      origin: 'Pampore, Kashmir Valley, Jammu & Kashmir',
      vessel: 'Thick-walled clear glass jar with brushed antique gold cap & satin burgundy ribbon',
      aromaAndInfusion: 'Intense honeyed-hay & violet blossom notes with luminous saffron hue',
      storage: 'Store sealed in a cool dark place away from heat, steam, and direct sunlight',
    },
    highlights: [
      'Generous 5-gram full-season quantity',
      'Airtight clear glass jar with gold cap',
      'Best value per gram for regular use',
      'Direct priority handling via Kashmir concierge',
    ],
  },
  {
    id: 'kp-gift-box',
    slug: 'kong-posh-luxury-gift-box',
    sku: 'KP-GFT-LUX',
    name: 'KONG POSH Luxury Gift Box',
    shortName: 'Luxury Keepsake Gift Box',
    subtitle: 'Burgundy Rigid Presentation Box · Antique Gold Foil Edition',
    category: 'Gift Collection',
    weight: '2 Grams + Brass Spoon',
    weightGrams: 2,
    price: 1299,
    originalPrice: 1899,
    availability: 'made_to_order',
    availabilityLabel: 'Gift Ready',
    featured: true,
    description:
      'Our signature gifting creation: a structured rigid keepsake box in royal burgundy linen stamped with antique gold foil Chinar motifs, opening onto a tailored ivory suede insert housing a 2 Grams crystal saffron jar and miniature brass dosing spoon.',
    storyNote:
      'Thoughtfully composed for weddings, festivals, executive appreciation, and unforgettable personal milestones.',
    images: [
      {
        src: MEDIA_ASSETS.giftBoxLuxury,
        alt: 'Open royal burgundy KONG POSH luxury gift box with ivory suede interior, crystal saffron jar, and brass spoon',
        caption: 'Burgundy & Gold Keepsake Box',
      },
      {
        src: MEDIA_ASSETS.giftCollectionOccasions,
        alt: 'KONG POSH gift boxes, ivory carry bag, saffron jars, and autumn Chinar leaves',
        caption: 'Complete Gifting Suite & Boutique Bag',
      },
      {
        src: MEDIA_ASSETS.product2g,
        alt: 'Crystal saffron jar nestled inside the KONG POSH luxury gift presentation',
        caption: 'Crystal Saffron Vessel Inside',
      },
    ],
    details: {
      origin: 'Curated & Packed in Kashmir, Jammu & Kashmir',
      vessel: 'Burgundy rigid keepsake box, ivory suede tray, 2 Grams crystal jar & brass spoon',
      aromaAndInfusion: 'Aromatic crimson threads accompanied by satin burgundy ribbon & care card',
      storage: 'Keep gift box closed in cool dry surroundings until presentation',
    },
    highlights: [
      'Royal burgundy rigid linen keepsake box',
      'Antique gold foil Chinar & crocus motif',
      'Tailored ivory suede tray + miniature brass spoon',
      'Custom wedding, festive & corporate bulk options',
    ],
  },
];

export function getDiscountInfo(product: Pick<Product, 'price' | 'originalPrice'>) {
  const originalPrice = product.originalPrice;
  const hasDiscount = typeof originalPrice === 'number' && originalPrice > product.price;
  const savingsAmount = hasDiscount ? originalPrice - product.price : 0;
  const savingsPercent = hasDiscount ? Math.round((savingsAmount / originalPrice) * 100) : 0;

  return {
    hasDiscount,
    originalPrice,
    savingsAmount,
    savingsPercent,
  };
}

export function getProductBySlug(slug: string | undefined): Product | undefined {
  if (!slug) return undefined;
  return PRODUCTS.find((item) => item.slug === slug);
}

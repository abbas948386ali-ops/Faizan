export type CategoryId =
  | 'audio'
  | 'smartwatches'
  | 'smartphones'
  | 'accessories'
  | 'gaming';

export type CollectionId =
  | 'everyday-essentials'
  | 'premium-audio'
  | 'gaming-gear'
  | 'smart-living';

export type ProductBadge = 'New' | 'Best Seller' | 'Sale';

export interface ProductVariant {
  id: string;
  label: string;
  swatchHex: string;
  priceDelta?: number;
}

export interface ProductGalleryImage {
  src: string;
  alt: string;
  objectPosition?: string;
  scale?: number;
  brightness?: number;
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  categoryId: CategoryId;
  categoryLabel: string;
  collections: CollectionId[];
  price: number;
  originalPrice?: number;
  badge?: ProductBadge;
  inStock: boolean;
  stockNote: string;
  popularityRank: number;
  isNewArrival?: boolean;
  isFeatured?: boolean;
  shortDescription: string;
  overview: string;
  specifications: { label: string; value: string }[];
  whatsIncluded: string[];
  variants: ProductVariant[];
  image: ProductGalleryImage;
  gallery: ProductGalleryImage[];
  keywords: string[];
}

export interface CategoryItem {
  id: CategoryId;
  name: string;
  description: string;
  image: string;
  objectPosition?: string;
  scale?: number;
}

export interface CollectionItem {
  id: CollectionId;
  name: string;
  description: string;
  image: string;
  objectPosition?: string;
}

export interface CartItem {
  productId: string;
  variantId: string;
  variantLabel: string;
  unitPrice: number;
  quantity: number;
}

export type SupportPageSlug =
  | 'shipping'
  | 'returns'
  | 'warranty'
  | 'faqs'
  | 'privacy'
  | 'terms';

export type AppRoute =
  | { page: 'home' }
  | { page: 'shop'; category?: CategoryId; collection?: CollectionId; filterNew?: boolean; query?: string }
  | { page: 'product'; slug: string }
  | { page: 'collections' }
  | { page: 'cart' }
  | { page: 'checkout' }
  | { page: 'wishlist' }
  | { page: 'about' }
  | { page: 'contact' }
  | { page: 'support'; topic: SupportPageSlug };

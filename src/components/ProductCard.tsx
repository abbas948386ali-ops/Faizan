import { Eye, Heart, ShoppingBag } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import type { Product } from '../types/store';
import { formatPrice } from '../utils/format';
import { ImageWithFallback } from './ImageWithFallback';

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  const { navigate, addToCart, toggleWishlist, isWishlisted, setQuickViewProduct } = useStore();
  const saved = isWishlisted(product.id);

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-[18px] border border-[#30483A]/70 bg-[#132D23] transition-all duration-300 hover:-translate-y-1.5 hover:border-[#C4F54A]/50">
      {/* Studio Image Zone (~60% visual weight) */}
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#0C251C]">
        <button
          type="button"
          onClick={() => navigate({ page: 'product', slug: product.slug })}
          className="block h-full w-full cursor-pointer"
          aria-label={`View ${product.name}`}
        >
          <ImageWithFallback
            src={product.image.src}
            alt={product.image.alt}
            objectPosition={product.image.objectPosition}
            scale={product.image.scale}
            brightness={product.image.brightness}
            className="h-full w-full transition-transform duration-500 ease-out group-hover:scale-[1.06]"
          />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0C251C]/50 via-transparent to-transparent" />
        </button>

        {/* Single tasteful optional badge */}
        {product.badge && (
          <span
            className={`pointer-events-none absolute left-3 top-3 rounded-full px-2.5 py-1 text-[11px] font-semibold tracking-wide ${
              product.badge === 'New'
                ? 'bg-[#C4F54A] text-[#04120E]'
                : product.badge === 'Sale'
                ? 'bg-[#C9BD83] text-[#04120E]'
                : 'bg-[#071C16]/85 text-[#F5F7F3] border border-[#30483A]'
            }`}
          >
            {product.badge}
          </span>
        )}

        {/* Quick Actions */}
        <div className="absolute right-3 top-3 flex flex-col gap-2">
          <button
            type="button"
            onClick={() => toggleWishlist(product)}
            aria-label={saved ? `Remove ${product.name} from wishlist` : `Save ${product.name} to wishlist`}
            className={`flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border backdrop-blur-md transition-colors ${
              saved
                ? 'border-[#C4F54A] bg-[#C4F54A] text-[#04120E]'
                : 'border-[#30483A] bg-[#071C16]/75 text-[#F5F7F3] hover:border-[#C4F54A] hover:text-[#C4F54A]'
            }`}
          >
            <Heart className={`h-4 w-4 ${saved ? 'fill-current' : ''}`} />
          </button>
          <button
            type="button"
            onClick={() => setQuickViewProduct(product)}
            aria-label={`Quick view ${product.name}`}
            className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-[#30483A] bg-[#071C16]/75 text-[#F5F7F3] backdrop-blur-md transition-colors hover:border-[#C4F54A] hover:text-[#C4F54A]"
          >
            <Eye className="h-4 w-4" />
          </button>
        </div>
      </div>

      {/* Product Details */}
      <div className="flex flex-1 flex-col p-5">
        <div className="mb-1.5 flex items-center justify-between gap-2 text-xs text-[#82978B]">
          <span className="uppercase tracking-[0.08em]">{product.categoryLabel}</span>
          <span className={product.inStock ? 'text-[#B7C5BC]' : 'text-[#C9BD83]'}>
            {product.stockNote}
          </span>
        </div>

        <button
          type="button"
          onClick={() => navigate({ page: 'product', slug: product.slug })}
          className="mb-2 cursor-pointer text-left text-[18px] font-semibold leading-snug text-[#F5F7F3] transition-colors hover:text-[#C4F54A]"
        >
          {product.name}
        </button>

        <div className="mt-auto pt-3">
          <div className="mb-4 flex items-baseline gap-2.5 tabular-nums">
            <span className="text-[17px] font-bold text-[#F5F7F3]">
              {formatPrice(product.price)}
            </span>
            {product.originalPrice && (
              <span className="text-sm text-[#82978B] line-through">
                {formatPrice(product.originalPrice)}
              </span>
            )}
          </div>

          <button
            type="button"
            onClick={() => addToCart(product)}
            disabled={!product.inStock}
            className={`flex h-11 w-full cursor-pointer items-center justify-center gap-2 rounded-full text-sm font-semibold transition-all duration-200 whitespace-nowrap ${
              product.inStock
                ? 'bg-[#C4F54A] text-[#04120E] hover:bg-[#D8FF73] lime-glow'
                : 'cursor-not-allowed border border-[#30483A] bg-[#0C251C] text-[#82978B]'
            }`}
          >
            <ShoppingBag className="h-4 w-4 shrink-0" />
            <span>{product.inStock ? 'Add to Cart' : 'Restocking Soon'}</span>
          </button>
        </div>
      </div>
    </article>
  );
}

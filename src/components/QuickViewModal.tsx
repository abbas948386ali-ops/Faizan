import { useEffect, useState } from 'react';
import { ArrowRight, Heart, ShoppingBag, X } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { formatPrice } from '../utils/format';
import { ImageWithFallback } from './ImageWithFallback';

export function QuickViewModal() {
  const {
    quickViewProduct,
    setQuickViewProduct,
    addToCart,
    toggleWishlist,
    isWishlisted,
    navigate,
  } = useStore();
  const [selectedVariantId, setSelectedVariantId] = useState('');

  useEffect(() => {
    if (quickViewProduct) {
      setSelectedVariantId(quickViewProduct.variants[0]?.id ?? '');
    }
  }, [quickViewProduct]);

  useEffect(() => {
    if (!quickViewProduct) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setQuickViewProduct(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [quickViewProduct, setQuickViewProduct]);

  if (!quickViewProduct) return null;

  const variant =
    quickViewProduct.variants.find((v) => v.id === selectedVariantId) ??
    quickViewProduct.variants[0];
  const displayPrice = quickViewProduct.price + (variant?.priceDelta ?? 0);
  const saved = isWishlisted(quickViewProduct.id);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-label={`Quick view ${quickViewProduct.name}`}
    >
      <div
        className="absolute inset-0 bg-[#04120E]/82 backdrop-blur-md"
        onClick={() => setQuickViewProduct(null)}
      />

      <div className="animate-fade-in-up relative z-10 grid w-full max-w-3xl overflow-hidden rounded-[22px] border border-[#30483A] bg-[#0C251C] shadow-2xl md:grid-cols-2">
        <button
          type="button"
          onClick={() => setQuickViewProduct(null)}
          aria-label="Close quick view"
          className="absolute right-4 top-4 z-20 flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-[#30483A] bg-[#071C16]/85 text-[#F5F7F3] hover:border-[#C4F54A]"
        >
          <X className="h-4 w-4" />
        </button>

        {/* Image */}
        <div className="aspect-[4/3] w-full overflow-hidden bg-[#071C16] md:aspect-auto md:h-full">
          <ImageWithFallback
            src={quickViewProduct.image.src}
            alt={quickViewProduct.image.alt}
            objectPosition={quickViewProduct.image.objectPosition}
            scale={quickViewProduct.image.scale}
            brightness={quickViewProduct.image.brightness}
            className="h-full w-full"
          />
        </div>

        {/* Info */}
        <div className="flex flex-col p-6 sm:p-8">
          <span className="text-xs uppercase tracking-[0.12em] text-[#C4F54A]">
            {quickViewProduct.categoryLabel}
          </span>
          <h3 className="mt-2 text-2xl font-bold leading-tight text-[#F5F7F3]">
            {quickViewProduct.name}
          </h3>

          <div className="mt-3 flex items-baseline gap-3 tabular-nums">
            <span className="text-xl font-bold text-[#F5F7F3]">{formatPrice(displayPrice)}</span>
            {quickViewProduct.originalPrice && (
              <span className="text-sm text-[#82978B] line-through">
                {formatPrice(quickViewProduct.originalPrice)}
              </span>
            )}
          </div>

          <p className="mt-4 text-sm leading-relaxed text-[#B7C5BC]">
            {quickViewProduct.shortDescription}
          </p>

          {/* Variants */}
          {quickViewProduct.variants.length > 0 && (
            <div className="mt-5">
              <p className="mb-2 text-xs text-[#82978B]">
                Option: <span className="text-[#F5F7F3]">{variant?.label}</span>
              </p>
              <div className="flex flex-wrap gap-2">
                {quickViewProduct.variants.map((v) => (
                  <button
                    key={v.id}
                    type="button"
                    onClick={() => setSelectedVariantId(v.id)}
                    className={`inline-flex cursor-pointer items-center gap-2 rounded-full border px-3.5 py-1.5 text-xs font-medium transition-colors ${
                      v.id === selectedVariantId
                        ? 'border-[#C4F54A] bg-[#1C382B] text-[#F5F7F3]'
                        : 'border-[#30483A] bg-[#071C16] text-[#B7C5BC] hover:border-[#82978B]'
                    }`}
                  >
                    <span
                      className="h-3 w-3 rounded-full border border-white/25"
                      style={{ backgroundColor: v.swatchHex }}
                    />
                    <span>{v.label}</span>
                  </button>
                ))}
              </div>
            </div>
          )}

          <div className="mt-auto pt-7 space-y-2.5">
            <div className="flex gap-2.5">
              <button
                type="button"
                disabled={!quickViewProduct.inStock}
                onClick={() => {
                  addToCart(quickViewProduct, variant?.id, 1, true);
                  setQuickViewProduct(null);
                }}
                className={`flex h-12 flex-1 cursor-pointer items-center justify-center gap-2 rounded-full text-sm font-semibold transition-all ${
                  quickViewProduct.inStock
                    ? 'bg-[#C4F54A] text-[#04120E] hover:bg-[#D8FF73] lime-glow'
                    : 'cursor-not-allowed border border-[#30483A] bg-[#132D23] text-[#82978B]'
                }`}
              >
                <ShoppingBag className="h-4 w-4" />
                <span>{quickViewProduct.inStock ? 'Add to Cart' : 'Restocking Soon'}</span>
              </button>
              <button
                type="button"
                onClick={() => toggleWishlist(quickViewProduct)}
                aria-label={saved ? 'Remove from wishlist' : 'Save to wishlist'}
                className={`flex h-12 w-12 shrink-0 cursor-pointer items-center justify-center rounded-full border transition-colors ${
                  saved
                    ? 'border-[#C4F54A] bg-[#C4F54A] text-[#04120E]'
                    : 'border-[#30483A] bg-[#071C16] text-[#F5F7F3] hover:border-[#C4F54A]'
                }`}
              >
                <Heart className={`h-4 w-4 ${saved ? 'fill-current' : ''}`} />
              </button>
            </div>

            <button
              type="button"
              onClick={() => navigate({ page: 'product', slug: quickViewProduct.slug })}
              className="flex h-10 w-full cursor-pointer items-center justify-center gap-1.5 text-sm font-medium text-[#C4F54A] hover:underline"
            >
              <span>View Full Product Details</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

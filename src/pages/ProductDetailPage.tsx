import { useEffect, useState } from 'react';
import {
  ChevronDown,
  Heart,
  Minus,
  Plus,
  ShieldCheck,
  ShoppingBag,
  Truck,
} from 'lucide-react';
import { PRODUCTS } from '../data/catalog';
import { storeConfig } from '../config/storeConfig';
import { useStore } from '../context/StoreContext';
import { clampQuantity, formatPrice } from '../utils/format';
import { ImageWithFallback } from '../components/ImageWithFallback';
import { ProductCard } from '../components/ProductCard';

interface ProductDetailPageProps {
  slug: string;
}

export function ProductDetailPage({ slug }: ProductDetailPageProps) {
  const { navigate, addToCart, toggleWishlist, isWishlisted } = useStore();
  const product = PRODUCTS.find((p) => p.slug === slug) ?? PRODUCTS[0];

  const [activeImageIdx, setActiveImageIdx] = useState(0);
  const [selectedVariantId, setSelectedVariantId] = useState(product.variants[0]?.id ?? '');
  const [quantity, setQuantity] = useState(1);
  const [openAccordion, setOpenAccordion] = useState<string>('overview');
  const [zoomOrigin, setZoomOrigin] = useState<{ x: number; y: number } | null>(null);

  useEffect(() => {
    setActiveImageIdx(0);
    setSelectedVariantId(product.variants[0]?.id ?? '');
    setQuantity(1);
    setOpenAccordion('overview');
  }, [product]);

  const variant =
    product.variants.find((v) => v.id === selectedVariantId) ?? product.variants[0];
  const displayPrice = product.price + (variant?.priceDelta ?? 0);
  const activeImage = product.gallery[activeImageIdx] ?? product.image;
  const saved = isWishlisted(product.id);

  const relatedProducts = PRODUCTS.filter(
    (p) => p.id !== product.id && (p.categoryId === product.categoryId || p.isFeatured)
  ).slice(0, 4);

  const accordions = [
    {
      id: 'overview',
      title: 'Product Overview',
      content: (
        <p className="text-sm leading-relaxed text-[#B7C5BC]">
          {product.overview}
        </p>
      ),
    },
    {
      id: 'specs',
      title: 'Specifications',
      content: (
        <dl className="divide-y divide-[#30483A]/60 text-sm">
          {product.specifications.map((spec) => (
            <div key={spec.label} className="grid grid-cols-1 gap-1 py-2.5 sm:grid-cols-3">
              <dt className="text-[#82978B]">{spec.label}</dt>
              <dd className="text-[#F5F7F3] sm:col-span-2">{spec.value}</dd>
            </div>
          ))}
        </dl>
      ),
    },
    {
      id: 'included',
      title: "What's Included",
      content: (
        <ul className="list-disc space-y-1.5 pl-5 text-sm text-[#B7C5BC]">
          {product.whatsIncluded.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      ),
    },
    {
      id: 'shipping',
      title: 'Shipping and Returns',
      content: (
        <p className="text-sm leading-relaxed text-[#B7C5BC]">
          Sample shipping threshold is set to free standard delivery on orders over{' '}
          <span className="tabular-nums text-[#F5F7F3]">
            {formatPrice(storeConfig.shipping.freeThreshold)}
          </span>{' '}
          ({formatPrice(storeConfig.shipping.standardFee)} below threshold). Update return window and courier terms in the Shipping &amp; Returns policy pages before live launch.
        </p>
      ),
    },
    {
      id: 'warranty',
      title: 'Warranty Information',
      content: (
        <p className="text-sm leading-relaxed text-[#B7C5BC]">
          Coverage duration and claim procedures are configurable sample terms. Confirm official supplier warranty documentation prior to customer sale.
        </p>
      ),
    },
  ];

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    setZoomOrigin({ x, y });
  };

  return (
    <div className="py-10 pb-28 md:py-14 md:pb-20">
      <div className="container-nexora">
        {/* Breadcrumb */}
        <nav aria-label="Breadcrumb" className="mb-8 flex flex-wrap items-center gap-2 text-xs text-[#82978B]">
          <button
            type="button"
            onClick={() => navigate({ page: 'home' })}
            className="cursor-pointer hover:text-[#C4F54A]"
          >
            Home
          </button>
          <span>/</span>
          <button
            type="button"
            onClick={() => navigate({ page: 'shop', category: product.categoryId })}
            className="cursor-pointer hover:text-[#C4F54A]"
          >
            {product.categoryLabel}
          </button>
          <span>/</span>
          <span className="text-[#F5F7F3]">{product.name}</span>
        </nav>

        {/* Contiguous PDP Split */}
        <div className="grid items-start gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Gallery */}
          <div className="lg:col-span-7 lg:sticky lg:top-24">
            <div
              onMouseMove={handleMouseMove}
              onMouseLeave={() => setZoomOrigin(null)}
              className="relative aspect-[4/3] w-full cursor-zoom-in overflow-hidden rounded-[22px] border border-[#30483A] bg-[#0C251C]"
            >
              <div
                className="h-full w-full transition-transform duration-200 ease-out"
                style={{
                  transformOrigin: zoomOrigin ? `${zoomOrigin.x}% ${zoomOrigin.y}%` : 'center',
                  transform: zoomOrigin ? 'scale(1.65)' : 'scale(1)',
                }}
              >
                <ImageWithFallback
                  src={activeImage.src}
                  alt={activeImage.alt}
                  objectPosition={activeImage.objectPosition}
                  scale={activeImage.scale}
                  brightness={activeImage.brightness}
                  loading="eager"
                  className="h-full w-full"
                />
              </div>
              {product.badge && (
                <span className="pointer-events-none absolute left-4 top-4 rounded-full bg-[#C4F54A] px-3 py-1 text-xs font-semibold text-[#04120E]">
                  {product.badge}
                </span>
              )}
            </div>

            {/* Thumbnails */}
            {product.gallery.length > 1 && (
              <div className="mt-4 grid grid-cols-3 gap-3 sm:grid-cols-4">
                {product.gallery.map((img, idx) => (
                  <button
                    key={img.alt}
                    type="button"
                    onClick={() => setActiveImageIdx(idx)}
                    aria-label={`View image ${idx + 1}`}
                    className={`aspect-[4/3] cursor-pointer overflow-hidden rounded-xl border bg-[#0C251C] transition-all ${
                      idx === activeImageIdx
                        ? 'border-[#C4F54A] ring-1 ring-[#C4F54A]/60'
                        : 'border-[#30483A] opacity-75 hover:opacity-100'
                    }`}
                  >
                    <ImageWithFallback
                      src={img.src}
                      alt={img.alt}
                      objectPosition={img.objectPosition}
                      scale={img.scale}
                      className="h-full w-full"
                    />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Right Purchase Module */}
          <div className="lg:col-span-5">
            <div className="flex items-center gap-3 text-xs">
              <span className="uppercase tracking-[0.16em] text-[#C4F54A]">
                {product.categoryLabel}
              </span>
              <span aria-hidden="true" className="text-[#30483A]">·</span>
              <span className={product.inStock ? 'text-[#B7C5BC]' : 'text-[#C9BD83]'}>
                {product.stockNote}
              </span>
            </div>

            <h1 className="mt-2.5 text-3xl font-extrabold leading-tight tracking-tight text-[#F5F7F3] sm:text-[36px]">
              {product.name}
            </h1>

            <div className="mt-4 flex items-baseline gap-3 tabular-nums">
              <span className="text-2xl font-bold text-[#F5F7F3] sm:text-3xl">
                {formatPrice(displayPrice)}
              </span>
              {product.originalPrice && (
                <span className="text-base text-[#82978B] line-through">
                  {formatPrice(product.originalPrice)}
                </span>
              )}
            </div>

            <p className="mt-5 text-[15px] leading-relaxed text-[#B7C5BC]">
              {product.shortDescription}
            </p>

            {/* Variants */}
            {product.variants.length > 0 && (
              <div className="mt-7">
                <p className="mb-3 text-xs font-medium text-[#82978B]">
                  Selected finish / option:{' '}
                  <span className="font-semibold text-[#F5F7F3]">{variant?.label}</span>
                </p>
                <div className="flex flex-wrap gap-2.5">
                  {product.variants.map((v) => (
                    <button
                      key={v.id}
                      type="button"
                      onClick={() => setSelectedVariantId(v.id)}
                      className={`inline-flex cursor-pointer items-center gap-2.5 rounded-full border px-4 py-2 text-xs font-semibold transition-colors ${
                        v.id === selectedVariantId
                          ? 'border-[#C4F54A] bg-[#1C382B] text-[#F5F7F3]'
                          : 'border-[#30483A] bg-[#0C251C] text-[#B7C5BC] hover:border-[#82978B]'
                      }`}
                    >
                      <span
                        className="h-3.5 w-3.5 rounded-full border border-white/25"
                        style={{ backgroundColor: v.swatchHex }}
                      />
                      <span>{v.label}</span>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Quantity + Actions */}
            <div className="mt-7 space-y-3">
              <div className="flex items-center gap-3">
                <div className="inline-flex h-13 items-center rounded-full border border-[#30483A] bg-[#0C251C] px-1">
                  <button
                    type="button"
                    onClick={() => setQuantity((q) => clampQuantity(q - 1))}
                    aria-label="Decrease quantity"
                    className="flex h-10 w-10 cursor-pointer items-center justify-center text-[#F5F7F3] hover:text-[#C4F54A]"
                  >
                    <Minus className="h-4 w-4" />
                  </button>
                  <span className="tabular-nums w-9 text-center text-sm font-semibold text-[#F5F7F3]">
                    {quantity}
                  </span>
                  <button
                    type="button"
                    onClick={() => setQuantity((q) => clampQuantity(q + 1))}
                    aria-label="Increase quantity"
                    className="flex h-10 w-10 cursor-pointer items-center justify-center text-[#F5F7F3] hover:text-[#C4F54A]"
                  >
                    <Plus className="h-4 w-4" />
                  </button>
                </div>

                <button
                  type="button"
                  disabled={!product.inStock}
                  onClick={() => addToCart(product, variant?.id, quantity, true)}
                  className={`flex h-13 flex-1 cursor-pointer items-center justify-center gap-2 rounded-full text-sm font-semibold transition-all ${
                    product.inStock
                      ? 'bg-[#C4F54A] text-[#04120E] hover:bg-[#D8FF73] lime-glow'
                      : 'cursor-not-allowed border border-[#30483A] bg-[#132D23] text-[#82978B]'
                  }`}
                >
                  <ShoppingBag className="h-4 w-4" />
                  <span>{product.inStock ? 'Add to Cart' : 'Restocking Soon'}</span>
                </button>

                <button
                  type="button"
                  onClick={() => toggleWishlist(product)}
                  aria-label={saved ? 'Remove from wishlist' : 'Save to wishlist'}
                  className={`flex h-13 w-13 shrink-0 cursor-pointer items-center justify-center rounded-full border transition-colors ${
                    saved
                      ? 'border-[#C4F54A] bg-[#C4F54A] text-[#04120E]'
                      : 'border-[#30483A] bg-[#0C251C] text-[#F5F7F3] hover:border-[#C4F54A]'
                  }`}
                >
                  <Heart className={`h-5 w-5 ${saved ? 'fill-current' : ''}`} />
                </button>
              </div>

              <button
                type="button"
                disabled={!product.inStock}
                onClick={() => {
                  addToCart(product, variant?.id, quantity, false);
                  navigate({ page: 'checkout' });
                }}
                className={`h-12 w-full cursor-pointer rounded-full border text-sm font-semibold transition-colors ${
                  product.inStock
                    ? 'border-[#30483A] bg-[#132D23] text-[#F5F7F3] hover:border-[#C4F54A] hover:text-[#C4F54A]'
                    : 'cursor-not-allowed border-[#30483A]/50 bg-[#0C251C] text-[#82978B]'
                }`}
              >
                Buy Now
              </button>
            </div>

            {/* Shipping & Warranty Notes */}
            <div className="mt-7 grid gap-3 rounded-2xl border border-[#30483A]/80 bg-[#0C251C] p-4 sm:grid-cols-2">
              <div className="flex items-start gap-3">
                <Truck className="mt-0.5 h-4 w-4 shrink-0 text-[#C4F54A]" />
                <div>
                  <p className="text-xs font-semibold text-[#F5F7F3]">Shipping Policy</p>
                  <p className="mt-0.5 text-xs text-[#82978B]">
                    Free over {formatPrice(storeConfig.shipping.freeThreshold)} (sample rate)
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-[#C4F54A]" />
                <div>
                  <p className="text-xs font-semibold text-[#F5F7F3]">Warranty Support</p>
                  <p className="mt-0.5 text-xs text-[#82978B]">
                    Configurable supplier coverage
                  </p>
                </div>
              </div>
            </div>

            {/* Accordions */}
            <div className="mt-8 divide-y divide-[#30483A]/70 border-y border-[#30483A]/70">
              {accordions.map((section) => {
                const open = openAccordion === section.id;
                return (
                  <div key={section.id}>
                    <button
                      type="button"
                      onClick={() => setOpenAccordion(open ? '' : section.id)}
                      aria-expanded={open}
                      className="flex w-full cursor-pointer items-center justify-between py-4 text-left text-sm font-semibold text-[#F5F7F3] transition-colors hover:text-[#C4F54A]"
                    >
                      <span>{section.title}</span>
                      <ChevronDown
                        className={`h-4 w-4 shrink-0 text-[#82978B] transition-transform duration-200 ${
                          open ? 'rotate-180 text-[#C4F54A]' : ''
                        }`}
                      />
                    </button>
                    {open && <div className="pb-5">{section.content}</div>}
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Related Products */}
        <section className="mt-20 border-t border-[#30483A]/60 pt-14">
          <div className="mb-8 flex items-end justify-between">
            <h2 className="text-2xl font-bold text-[#F5F7F3] sm:text-3xl">Related Products</h2>
            <button
              type="button"
              onClick={() => navigate({ page: 'shop', category: product.categoryId })}
              className="cursor-pointer text-sm font-medium text-[#C4F54A] hover:underline"
            >
              View More
            </button>
          </div>
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {relatedProducts.map((rel) => (
              <ProductCard key={rel.id} product={rel} />
            ))}
          </div>
        </section>
      </div>

      {/* Mobile Sticky Bottom Buy Bar */}
      <div className="fixed inset-x-0 bottom-0 z-30 border-t border-[#30483A] bg-[#071C16]/95 px-4 py-3 backdrop-blur-md lg:hidden">
        <div className="flex items-center justify-between gap-3">
          <div className="min-w-0">
            <p className="truncate text-xs text-[#82978B]">{product.name}</p>
            <p className="tabular-nums text-sm font-bold text-[#F5F7F3]">
              {formatPrice(displayPrice)}
            </p>
          </div>
          <button
            type="button"
            disabled={!product.inStock}
            onClick={() => addToCart(product, variant?.id, quantity, true)}
            className={`h-11 shrink-0 cursor-pointer rounded-full px-6 text-sm font-semibold ${
              product.inStock
                ? 'bg-[#C4F54A] text-[#04120E]'
                : 'border border-[#30483A] bg-[#132D23] text-[#82978B]'
            }`}
          >
            {product.inStock ? 'Add to Cart' : 'Restocking'}
          </button>
        </div>
      </div>
    </div>
  );
}

import {
  ArrowDown,
  ArrowRight,
  Leaf,
  Lock,
  ShieldCheck,
  Truck,
} from 'lucide-react';
import { CATEGORIES, COLLECTIONS, PRODUCTS, STUDIO_IMAGES } from '../data/catalog';
import { useStore } from '../context/StoreContext';
import { ImageWithFallback } from '../components/ImageWithFallback';
import { ProductCard } from '../components/ProductCard';

const TRUST_BENEFITS = [
  {
    icon: Leaf,
    title: 'Premium Quality',
    subtitle: 'Carefully selected',
  },
  {
    icon: ShieldCheck,
    title: 'Warranty Support',
    subtitle: 'Reliable assistance',
  },
  {
    icon: Truck,
    title: 'Free Shipping',
    subtitle: 'On eligible orders',
  },
  {
    icon: Lock,
    title: 'Secure Checkout',
    subtitle: 'Protected payments',
  },
];

export function HomePage() {
  const { navigate } = useStore();
  const featuredProducts = PRODUCTS.filter((p) => p.isFeatured).slice(0, 8);

  const scrollToFeatured = () => {
    const el = document.getElementById('featured-products');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div>
      {/* 1. Hero Section */}
      <section
        className="relative overflow-hidden border-b border-[#30483A]/50"
        style={{
          background:
            'radial-gradient(circle at 72% 45%, rgba(196, 245, 74, 0.14) 0%, rgba(28, 56, 43, 0.35) 32%, rgba(7, 28, 22, 0.98) 68%), linear-gradient(135deg, #04120E 0%, #071C16 48%, #0C251C 100%)',
        }}
      >
        {/* Subtle atmospheric glow accents */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-32 right-[12%] h-[540px] w-[540px] rounded-full bg-[#C4F54A]/[0.06] blur-[110px]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute bottom-0 left-[5%] h-[360px] w-[360px] rounded-full bg-[#1C382B]/40 blur-[90px]"
        />

        <div className="container-nexora relative z-10 flex min-h-[580px] flex-col items-center justify-center gap-10 py-14 lg:min-h-[650px] lg:flex-row lg:gap-8 lg:py-16">
          {/* Left Content Area (45%) */}
          <div className="animate-fade-in-up w-full lg:w-[46%] lg:pr-4">
            <div className="mb-6 flex items-center gap-3.5">
              <span className="text-[12px] font-semibold uppercase tracking-[0.22em] text-[#C4F54A]">
                Premium Tech Collection
              </span>
              <span className="h-px w-12 bg-[#C4F54A]/60" aria-hidden="true" />
            </div>

            <h1 className="text-balance font-extrabold leading-[0.98] tracking-[-0.03em] text-[#F5F7F3] text-[clamp(3.2rem,6vw,5.4rem)]">
              <span className="block">Elevate Your</span>
              <span className="relative mt-1 inline-block font-editorial italic font-semibold tracking-[-0.01em] text-[#C4F54A] text-[clamp(3.6rem,6.8vw,6rem)]">
                Everyday.
                <svg
                  aria-hidden="true"
                  viewBox="0 0 260 16"
                  fill="none"
                  className="mt-0.5 h-3 w-full text-[#C4F54A]/80"
                  preserveAspectRatio="none"
                >
                  <path
                    d="M3 12C68 3 165 2 257 9"
                    stroke="currentColor"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                  />
                </svg>
              </span>
            </h1>

            <p className="mt-6 max-w-lg text-base leading-relaxed text-[#B7C5BC] sm:text-lg">
              Discover premium gadgets, smart accessories, and next-generation technology designed for your lifestyle.
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-4 sm:gap-5">
              <button
                type="button"
                onClick={() => navigate({ page: 'shop' })}
                className="inline-flex h-14 cursor-pointer items-center gap-2.5 rounded-full bg-[#C4F54A] px-8 text-[15px] font-semibold text-[#04120E] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#D8FF73] lime-glow whitespace-nowrap shrink-0"
              >
                <span>Shop Collection</span>
                <ArrowRight className="h-4 w-4" />
              </button>

              <button
                type="button"
                onClick={scrollToFeatured}
                className="group inline-flex h-14 cursor-pointer items-center gap-3 rounded-full px-3 text-[15px] font-medium text-[#F5F7F3] transition-colors hover:text-[#C4F54A] whitespace-nowrap shrink-0"
              >
                <span className="flex h-11 w-11 items-center justify-center rounded-full border border-[#30483A] bg-[#0C251C]/80 transition-colors group-hover:border-[#C4F54A]">
                  <ArrowDown className="h-4 w-4 text-[#C4F54A] transition-transform duration-200 group-hover:translate-y-0.5" />
                </span>
                <span>Explore Products</span>
              </button>
            </div>
          </div>

          {/* Right Product Visualization (55%) */}
          <div className="relative flex w-full items-center justify-center lg:w-[54%]">
            <div className="animate-float-subtle relative w-full max-w-[680px]">
              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[24px] border border-[#30483A]/50 bg-[#071C16] shadow-2xl shadow-black/50">
                <ImageWithFallback
                  src={STUDIO_IMAGES.heroHeadphones}
                  alt="Nexora matte-black wireless over-ear headphones resting on a dark forest-green pedestal with an illuminated circular halo"
                  loading="eager"
                  objectPosition="50% 48%"
                  className="h-full w-full"
                />
                {/* Soft edge blend scrim so studio photography melts seamlessly into hero atmosphere */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0"
                  style={{
                    background:
                      'radial-gradient(circle at 50% 48%, transparent 52%, rgba(7, 28, 22, 0.55) 100%)',
                  }}
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Trust & Benefits Strip */}
      <section className="border-b border-[#30483A]/50 bg-[#0C251C]/65">
        <div className="container-nexora py-8 md:py-10">
          <div className="grid grid-cols-2 gap-6 lg:grid-cols-4 lg:gap-8">
            {TRUST_BENEFITS.map(({ icon: Icon, title, subtitle }) => (
              <div key={title} className="flex items-center gap-3.5 sm:gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-[#30483A] bg-[#071C16] text-[#C4F54A]">
                  <Icon className="h-5 w-5 stroke-[1.6]" />
                </div>
                <div className="min-w-0">
                  <p className="text-sm font-semibold text-[#F5F7F3] sm:text-[15px]">{title}</p>
                  <p className="text-xs text-[#82978B] sm:text-[13px]">{subtitle}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Shop by Category */}
      <section className="py-14 md:py-20 lg:py-24">
        <div className="container-nexora">
          <div className="mb-10 flex items-center gap-5">
            <h2 className="shrink-0 text-2xl font-bold tracking-tight text-[#F5F7F3] sm:text-3xl lg:text-[34px]">
              Shop by Category
            </h2>
            <div className="hidden h-px flex-1 bg-[#30483A]/70 sm:block" aria-hidden="true" />
            <button
              type="button"
              onClick={() => navigate({ page: 'shop' })}
              className="ml-auto inline-flex shrink-0 cursor-pointer items-center gap-1.5 text-sm font-medium text-[#C4F54A] transition-opacity hover:opacity-80 whitespace-nowrap"
            >
              <span>View All Categories</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-5">
            {CATEGORIES.map((category) => (
              <button
                key={category.id}
                type="button"
                onClick={() => navigate({ page: 'shop', category: category.id })}
                className="group relative flex h-[340px] w-full cursor-pointer flex-col overflow-hidden rounded-[18px] border border-[#30483A]/80 bg-gradient-to-b from-[#132D23] to-[#0C251C] text-left transition-all duration-300 hover:-translate-y-1.5 hover:border-[#C4F54A]/65 hover:shadow-xl hover:shadow-[#C4F54A]/[0.08]"
              >
                {/* Product image occupying upper ~70% */}
                <div className="relative h-[74%] w-full overflow-hidden">
                  <ImageWithFallback
                    src={category.image}
                    alt={`${category.name} collection studio preview`}
                    objectPosition={category.objectPosition}
                    className="h-full w-full transition-transform duration-500 ease-out group-hover:scale-105"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0C251C] via-[#0C251C]/20 to-transparent"
                  />
                </div>

                {/* Bottom Title + Shop Now Link */}
                <div className="relative z-10 mt-auto flex flex-1 flex-col justify-end px-5 pb-5">
                  <h3 className="text-lg font-bold text-[#F5F7F3]">{category.name}</h3>
                  <span className="mt-1.5 inline-flex items-center gap-1.5 text-xs font-medium text-[#C4F54A]">
                    <span>Shop Now</span>
                    <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" />
                  </span>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* 4. New Arrival Promotional Banner */}
      <section className="pb-14 md:pb-20 lg:pb-24">
        <div className="container-nexora">
          <div
            className="grid items-stretch overflow-hidden rounded-[22px] border border-[#30483A] lg:grid-cols-12"
            style={{
              background:
                'radial-gradient(circle at 28% 50%, rgba(196, 245, 74, 0.12) 0%, transparent 48%), linear-gradient(120deg, #071C16 0%, #0C251C 55%, #132D23 100%)',
            }}
          >
            {/* Left Image */}
            <div className="relative aspect-[4/3] overflow-hidden lg:col-span-6 lg:aspect-auto lg:min-h-[420px]">
              <ImageWithFallback
                src={STUDIO_IMAGES.earbuds}
                alt="Pearl-white wireless earbuds in an open charging case resting on a dark forest-green pedestal"
                objectPosition="50% 52%"
                className="h-full w-full"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0C251C]/70 via-transparent to-transparent lg:bg-gradient-to-r lg:from-transparent lg:via-transparent lg:to-[#0C251C]/90"
              />
            </div>

            {/* Right Text & CTA */}
            <div className="flex flex-col justify-center p-8 sm:p-12 lg:col-span-6 lg:p-14">
              <div className="mb-4 flex items-center gap-3">
                <span className="text-[12px] font-semibold uppercase tracking-[0.22em] text-[#C4F54A]">
                  New Arrival
                </span>
                <span className="h-px w-10 bg-[#C4F54A]/60" aria-hidden="true" />
              </div>

              <h2 className="text-balance text-3xl font-extrabold leading-[1.08] tracking-tight text-[#F5F7F3] sm:text-4xl lg:text-[46px]">
                Small Size.{' '}
                <span className="block font-editorial italic font-semibold text-[#C4F54A] text-[clamp(2.5rem,4vw,3.5rem)]">
                  Big Performance.
                </span>
              </h2>

              <p className="mt-4 max-w-md text-base leading-relaxed text-[#B7C5BC]">
                Experience immersive sound in a compact design.
              </p>

              <div className="mt-8">
                <button
                  type="button"
                  onClick={() =>
                    navigate({ page: 'product', slug: 'nexora-air-mini-earbuds' })
                  }
                  className="inline-flex h-13 cursor-pointer items-center gap-2.5 rounded-full bg-[#C4F54A] px-8 text-[15px] font-semibold text-[#04120E] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#D8FF73] lime-glow whitespace-nowrap"
                >
                  <span>Shop Earbuds</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Featured Products Grid */}
      <section id="featured-products" className="scroll-mt-24 pb-16 md:pb-24">
        <div className="container-nexora">
          <div className="mb-10 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h2 className="text-2xl font-bold tracking-tight text-[#F5F7F3] sm:text-3xl lg:text-[36px]">
                Featured Products
              </h2>
              <p className="mt-2 text-base text-[#82978B]">
                Discover our handpicked technology essentials.
              </p>
            </div>
            <button
              type="button"
              onClick={() => navigate({ page: 'shop' })}
              className="inline-flex cursor-pointer items-center gap-1.5 text-sm font-medium text-[#C4F54A] transition-opacity hover:opacity-80 whitespace-nowrap"
            >
              <span>View All Products</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {featuredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* 6. Editorial Collections Grid */}
      <section className="border-t border-[#30483A]/50 bg-[#0C251C]/40 py-16 md:py-24">
        <div className="container-nexora">
          <div className="mb-10 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h2 className="text-2xl font-bold tracking-tight text-[#F5F7F3] sm:text-3xl lg:text-[36px]">
                Curated Collections
              </h2>
              <p className="mt-2 text-base text-[#82978B]">
                Hardware grouped around the way you work, listen, and play.
              </p>
            </div>
            <button
              type="button"
              onClick={() => navigate({ page: 'collections' })}
              className="inline-flex cursor-pointer items-center gap-1.5 text-sm font-medium text-[#C4F54A] transition-opacity hover:opacity-80 whitespace-nowrap"
            >
              <span>All Collections</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {COLLECTIONS.map((collection) => (
              <button
                key={collection.id}
                type="button"
                onClick={() => navigate({ page: 'shop', collection: collection.id })}
                className="group relative flex min-h-[320px] w-full cursor-pointer flex-col justify-end overflow-hidden rounded-[22px] border border-[#30483A]/80 bg-[#071C16] p-8 text-left transition-all duration-300 hover:border-[#C4F54A]/60 sm:min-h-[360px]"
              >
                <ImageWithFallback
                  src={collection.image}
                  alt={collection.name}
                  objectPosition={collection.objectPosition}
                  className="absolute inset-0 h-full w-full transition-transform duration-700 ease-out group-hover:scale-105"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#04120E]/92 via-[#071C16]/55 to-[#071C16]/15"
                />

                <div className="relative z-10 max-w-md">
                  <h3 className="text-2xl font-bold text-[#F5F7F3] sm:text-3xl">
                    {collection.name}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#B7C5BC] sm:text-[15px]">
                    {collection.description}
                  </p>
                  <span className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-[#C4F54A]">
                    <span>Explore Collection</span>
                    <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                  </span>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

import { ArrowRight } from 'lucide-react';
import { COLLECTIONS, PRODUCTS } from '../data/catalog';
import { useStore } from '../context/StoreContext';
import { ImageWithFallback } from '../components/ImageWithFallback';

export function CollectionsPage() {
  const { navigate } = useStore();

  return (
    <div className="py-12 md:py-16">
      <div className="container-nexora">
        <div className="mb-12 max-w-2xl">
          <nav aria-label="Breadcrumb" className="mb-4 flex items-center gap-2 text-xs text-[#82978B]">
            <button
              type="button"
              onClick={() => navigate({ page: 'home' })}
              className="cursor-pointer hover:text-[#C4F54A]"
            >
              Home
            </button>
            <span>/</span>
            <span className="text-[#F5F7F3]">Collections</span>
          </nav>

          <h1 className="text-3xl font-extrabold tracking-tight text-[#F5F7F3] sm:text-4xl lg:text-5xl">
            Curated{' '}
            <span className="font-editorial italic font-semibold text-[#C4F54A]">
              Collections
            </span>
          </h1>
          <p className="mt-4 text-base leading-relaxed text-[#B7C5BC]">
            Explore coordinated selections of audio, wearables, charging hardware, and gaming gear tailored to distinct daily routines.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-7 md:grid-cols-2">
          {COLLECTIONS.map((collection) => {
            const count = PRODUCTS.filter((p) => p.collections.includes(collection.id)).length;
            return (
              <button
                key={collection.id}
                type="button"
                onClick={() => navigate({ page: 'shop', collection: collection.id })}
                className="group relative flex min-h-[380px] w-full cursor-pointer flex-col justify-end overflow-hidden rounded-[22px] border border-[#30483A] bg-[#071C16] p-8 text-left transition-all duration-300 hover:-translate-y-1 hover:border-[#C4F54A]/65"
              >
                <ImageWithFallback
                  src={collection.image}
                  alt={collection.name}
                  objectPosition={collection.objectPosition}
                  className="absolute inset-0 h-full w-full transition-transform duration-700 ease-out group-hover:scale-105"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#04120E]/94 via-[#071C16]/55 to-transparent"
                />

                <div className="relative z-10">
                  <p className="tabular-nums text-xs uppercase tracking-[0.14em] text-[#C4F54A]">
                    {count} {count === 1 ? 'Product' : 'Products'}
                  </p>
                  <h2 className="mt-2 text-2xl font-bold text-[#F5F7F3] sm:text-3xl">
                    {collection.name}
                  </h2>
                  <p className="mt-2.5 max-w-md text-sm leading-relaxed text-[#B7C5BC]">
                    {collection.description}
                  </p>
                  <span className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#C4F54A] px-6 py-2.5 text-sm font-semibold text-[#04120E] transition-colors group-hover:bg-[#D8FF73]">
                    <span>Explore Collection</span>
                    <ArrowRight className="h-4 w-4" />
                  </span>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}

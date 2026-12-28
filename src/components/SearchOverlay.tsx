import { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowRight, Search, X } from 'lucide-react';
import { PRODUCTS } from '../data/catalog';
import { useStore } from '../context/StoreContext';
import { formatPrice } from '../utils/format';
import { ImageWithFallback } from './ImageWithFallback';

export function SearchOverlay() {
  const { isSearchOpen, setSearchOpen, navigate } = useStore();
  const [query, setQuery] = useState('');
  const [activeIndex, setActiveIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isSearchOpen) {
      setQuery('');
      setActiveIndex(0);
      window.setTimeout(() => inputRef.current?.focus(), 60);
    }
  }, [isSearchOpen]);

  const results = useMemo(() => {
    const trimmed = query.trim().toLowerCase();
    if (!trimmed) return PRODUCTS.slice(0, 6);
    return PRODUCTS.filter((p) => {
      const haystack = [p.name, p.categoryLabel, p.shortDescription, ...p.keywords]
        .join(' ')
        .toLowerCase();
      return haystack.includes(trimmed);
    });
  }, [query]);

  useEffect(() => {
    setActiveIndex(0);
  }, [query]);

  useEffect(() => {
    if (!isSearchOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSearchOpen(false);
      } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        setActiveIndex((prev) => (results.length ? (prev + 1) % results.length : 0));
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        setActiveIndex((prev) =>
          results.length ? (prev - 1 + results.length) % results.length : 0
        );
      } else if (e.key === 'Enter' && results[activeIndex]) {
        e.preventDefault();
        navigate({ page: 'product', slug: results[activeIndex].slug });
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isSearchOpen, results, activeIndex, navigate, setSearchOpen]);

  if (!isSearchOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center px-4 pt-16 sm:pt-24"
      role="dialog"
      aria-modal="true"
      aria-label="Search Nexora Supply catalog"
    >
      <div
        className="absolute inset-0 bg-[#04120E]/82 backdrop-blur-md"
        onClick={() => setSearchOpen(false)}
      />

      <div className="animate-fade-in-up relative z-10 w-full max-w-2xl overflow-hidden rounded-[22px] border border-[#30483A] bg-[#0C251C] shadow-2xl">
        {/* Search Input Row */}
        <div className="flex items-center gap-3 border-b border-[#30483A]/80 px-5 py-4">
          <Search className="h-5 w-5 shrink-0 text-[#C4F54A]" />
          <input
            ref={inputRef}
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search headphones, smartwatches, chargers, gaming..."
            aria-label="Search catalog"
            className="w-full bg-transparent text-base text-[#F5F7F3] placeholder:text-[#82978B] focus:outline-none"
          />
          <button
            type="button"
            onClick={() => setSearchOpen(false)}
            aria-label="Close search"
            className="flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-full border border-[#30483A] text-[#B7C5BC] hover:border-[#C4F54A] hover:text-[#F5F7F3]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Results */}
        <div className="max-h-[420px] overflow-y-auto p-3">
          <div className="mb-2 flex items-center justify-between px-3 text-xs text-[#82978B]">
            <span>{query.trim() ? `${results.length} matching products` : 'Suggested products'}</span>
            <span className="hidden sm:inline">Use ↑ ↓ arrows and Enter</span>
          </div>

          {results.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-12 text-center">
              <p className="text-base font-medium text-[#F5F7F3]">No products found for “{query}”</p>
              <p className="mt-1 text-sm text-[#82978B]">
                Try searching for Audio, Smartwatches, Smartphones, Accessories, or Gaming.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSearchOpen(false);
                  navigate({ page: 'shop' });
                }}
                className="mt-5 inline-flex cursor-pointer items-center gap-2 rounded-full bg-[#C4F54A] px-5 py-2.5 text-sm font-semibold text-[#04120E] hover:bg-[#D8FF73]"
              >
                <span>Browse All Products</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          ) : (
            <ul role="listbox" className="space-y-1">
              {results.map((product, index) => (
                <li key={product.id} role="option" aria-selected={index === activeIndex}>
                  <button
                    type="button"
                    onMouseEnter={() => setActiveIndex(index)}
                    onClick={() => navigate({ page: 'product', slug: product.slug })}
                    className={`flex w-full cursor-pointer items-center gap-4 rounded-xl p-2.5 text-left transition-colors ${
                      index === activeIndex ? 'bg-[#1C382B]' : 'hover:bg-[#132D23]'
                    }`}
                  >
                    <div className="h-14 w-16 shrink-0 overflow-hidden rounded-lg border border-[#30483A]/70 bg-[#071C16]">
                      <ImageWithFallback
                        src={product.image.src}
                        alt={product.image.alt}
                        objectPosition={product.image.objectPosition}
                        scale={product.image.scale}
                        className="h-full w-full"
                      />
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-sm font-semibold text-[#F5F7F3]">{product.name}</p>
                      <p className="text-xs text-[#82978B]">{product.categoryLabel}</p>
                    </div>
                    <span className="tabular-nums shrink-0 text-sm font-semibold text-[#C4F54A]">
                      {formatPrice(product.price)}
                    </span>
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>

        {query.trim() && results.length > 0 && (
          <div className="border-t border-[#30483A]/80 px-5 py-3">
            <button
              type="button"
              onClick={() => navigate({ page: 'shop', query: query.trim() })}
              className="inline-flex cursor-pointer items-center gap-2 text-sm font-medium text-[#C4F54A] hover:underline"
            >
              <span>View all results in Shop</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

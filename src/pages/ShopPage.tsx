import { useEffect, useMemo, useState } from 'react';
import { Search, SlidersHorizontal, X } from 'lucide-react';
import { CATEGORIES, COLLECTIONS, PRODUCTS } from '../data/catalog';
import { useStore } from '../context/StoreContext';
import type { CategoryId, CollectionId } from '../types/store';
import { formatPrice } from '../utils/format';
import { ProductCard } from '../components/ProductCard';

type SortOption = 'popular' | 'newest' | 'price-asc' | 'price-desc';

const MAX_CATALOG_PRICE = Math.max(...PRODUCTS.map((p) => p.price));
const PAGE_STEP = 8;

interface ShopPageProps {
  initialCategory?: CategoryId;
  initialCollection?: CollectionId;
  initialFilterNew?: boolean;
  initialQuery?: string;
}

export function ShopPage({
  initialCategory,
  initialCollection,
  initialFilterNew = false,
  initialQuery = '',
}: ShopPageProps) {
  const { navigate } = useStore();
  const [searchQuery, setSearchQuery] = useState(initialQuery);
  const [selectedCategory, setSelectedCategory] = useState<CategoryId | 'all'>(
    initialCategory ?? 'all'
  );
  const [selectedCollection, setSelectedCollection] = useState<CollectionId | 'all'>(
    initialCollection ?? 'all'
  );
  const [onlyNew, setOnlyNew] = useState(initialFilterNew);
  const [inStockOnly, setInStockOnly] = useState(false);
  const [maxPrice, setMaxPrice] = useState<number>(MAX_CATALOG_PRICE);
  const [sortBy, setSortBy] = useState<SortOption>('popular');
  const [visibleCount, setVisibleCount] = useState(PAGE_STEP);
  const [filterDrawerOpen, setFilterDrawerOpen] = useState(false);

  useEffect(() => {
    setSelectedCategory(initialCategory ?? 'all');
    setSelectedCollection(initialCollection ?? 'all');
    setOnlyNew(Boolean(initialFilterNew));
    setSearchQuery(initialQuery ?? '');
    setVisibleCount(PAGE_STEP);
  }, [initialCategory, initialCollection, initialFilterNew, initialQuery]);

  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const list = PRODUCTS.filter((p) => {
      if (selectedCategory !== 'all' && p.categoryId !== selectedCategory) return false;
      if (selectedCollection !== 'all' && !p.collections.includes(selectedCollection)) return false;
      if (onlyNew && !p.isNewArrival) return false;
      if (inStockOnly && !p.inStock) return false;
      if (p.price > maxPrice) return false;
      if (q) {
        const hay = [p.name, p.categoryLabel, p.shortDescription, ...p.keywords]
          .join(' ')
          .toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    const sorted = [...list];
    if (sortBy === 'price-asc') sorted.sort((a, b) => a.price - b.price);
    else if (sortBy === 'price-desc') sorted.sort((a, b) => b.price - a.price);
    else if (sortBy === 'newest')
      sorted.sort((a, b) => Number(Boolean(b.isNewArrival)) - Number(Boolean(a.isNewArrival)));
    else sorted.sort((a, b) => a.popularityRank - b.popularityRank);

    return sorted;
  }, [searchQuery, selectedCategory, selectedCollection, onlyNew, inStockOnly, maxPrice, sortBy]);

  const displayedProducts = filteredProducts.slice(0, visibleCount);
  const hasMore = filteredProducts.length > visibleCount;

  const hasActiveFilters =
    selectedCategory !== 'all' ||
    selectedCollection !== 'all' ||
    onlyNew ||
    inStockOnly ||
    maxPrice < MAX_CATALOG_PRICE ||
    searchQuery.trim().length > 0;

  const clearFilters = () => {
    setSelectedCategory('all');
    setSelectedCollection('all');
    setOnlyNew(false);
    setInStockOnly(false);
    setMaxPrice(MAX_CATALOG_PRICE);
    setSearchQuery('');
    setSortBy('popular');
    setVisibleCount(PAGE_STEP);
  };

  const headingTitle = onlyNew
    ? 'New Arrivals'
    : selectedCollection !== 'all'
    ? COLLECTIONS.find((c) => c.id === selectedCollection)?.name ?? 'Collection'
    : selectedCategory !== 'all'
    ? CATEGORIES.find((c) => c.id === selectedCategory)?.name ?? 'Shop'
    : 'Shop All Products';

  const filterPanel = (
    <div className="space-y-7">
      {/* Category */}
      <div>
        <h3 className="mb-3 text-xs font-semibold uppercase tracking-[0.14em] text-[#F5F7F3]">
          Categories
        </h3>
        <div className="space-y-1">
          <button
            type="button"
            onClick={() => {
              setSelectedCategory('all');
              setVisibleCount(PAGE_STEP);
            }}
            className={`flex w-full cursor-pointer items-center justify-between rounded-xl px-3.5 py-2.5 text-sm transition-colors ${
              selectedCategory === 'all'
                ? 'bg-[#C4F54A] font-semibold text-[#04120E]'
                : 'text-[#B7C5BC] hover:bg-[#132D23] hover:text-[#F5F7F3]'
            }`}
          >
            <span>All Categories</span>
            <span className="tabular-nums text-xs opacity-75">{PRODUCTS.length}</span>
          </button>
          {CATEGORIES.map((cat) => {
            const count = PRODUCTS.filter((p) => p.categoryId === cat.id).length;
            const active = selectedCategory === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => {
                  setSelectedCategory(cat.id);
                  setVisibleCount(PAGE_STEP);
                }}
                className={`flex w-full cursor-pointer items-center justify-between rounded-xl px-3.5 py-2.5 text-sm transition-colors ${
                  active
                    ? 'bg-[#C4F54A] font-semibold text-[#04120E]'
                    : 'text-[#B7C5BC] hover:bg-[#132D23] hover:text-[#F5F7F3]'
                }`}
              >
                <span>{cat.name}</span>
                <span className="tabular-nums text-xs opacity-75">{count}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Collection */}
      <div className="border-t border-[#30483A]/60 pt-6">
        <h3 className="mb-3 text-xs font-semibold uppercase tracking-[0.14em] text-[#F5F7F3]">
          Collection
        </h3>
        <div className="space-y-1">
          <button
            type="button"
            onClick={() => setSelectedCollection('all')}
            className={`flex w-full cursor-pointer items-center rounded-xl px-3.5 py-2 text-sm transition-colors ${
              selectedCollection === 'all'
                ? 'bg-[#1C382B] font-semibold text-[#C4F54A]'
                : 'text-[#B7C5BC] hover:bg-[#132D23]'
            }`}
          >
            All Collections
          </button>
          {COLLECTIONS.map((col) => (
            <button
              key={col.id}
              type="button"
              onClick={() => setSelectedCollection(col.id)}
              className={`flex w-full cursor-pointer items-center rounded-xl px-3.5 py-2 text-sm transition-colors ${
                selectedCollection === col.id
                  ? 'bg-[#1C382B] font-semibold text-[#C4F54A]'
                  : 'text-[#B7C5BC] hover:bg-[#132D23]'
              }`}
            >
              {col.name}
            </button>
          ))}
        </div>
      </div>

      {/* Max Price */}
      <div className="border-t border-[#30483A]/60 pt-6">
        <div className="mb-3 flex items-center justify-between gap-2">
          <label
            htmlFor="price-range-slider"
            className="text-xs font-semibold uppercase tracking-[0.14em] text-[#F5F7F3]"
          >
            Max Price
          </label>
          <span className="tabular-nums text-xs font-semibold text-[#C4F54A]">
            {formatPrice(maxPrice)}
          </span>
        </div>
        <input
          id="price-range-slider"
          type="range"
          min={7500}
          max={MAX_CATALOG_PRICE}
          step={1000}
          value={maxPrice}
          onChange={(e) => setMaxPrice(Number(e.target.value))}
          className="h-1.5 w-full cursor-pointer appearance-none rounded-full bg-[#30483A] accent-[#C4F54A]"
        />
        <div className="mt-2 flex justify-between text-[11px] tabular-nums text-[#82978B]">
          <span>{formatPrice(7500)}</span>
          <span>{formatPrice(MAX_CATALOG_PRICE)}</span>
        </div>
      </div>

      {/* Availability & New */}
      <div className="border-t border-[#30483A]/60 pt-6 space-y-3">
        <h3 className="text-xs font-semibold uppercase tracking-[0.14em] text-[#F5F7F3]">
          Availability
        </h3>
        <label className="flex cursor-pointer items-center gap-2.5 text-sm text-[#B7C5BC]">
          <input
            type="checkbox"
            checked={inStockOnly}
            onChange={(e) => setInStockOnly(e.target.checked)}
            className="h-4 w-4 rounded border-[#30483A] accent-[#C4F54A]"
          />
          <span>In stock only</span>
        </label>
        <label className="flex cursor-pointer items-center gap-2.5 text-sm text-[#B7C5BC]">
          <input
            type="checkbox"
            checked={onlyNew}
            onChange={(e) => setOnlyNew(e.target.checked)}
            className="h-4 w-4 rounded border-[#30483A] accent-[#C4F54A]"
          />
          <span>New arrivals only</span>
        </label>
      </div>

      {hasActiveFilters && (
        <button
          type="button"
          onClick={clearFilters}
          className="w-full cursor-pointer rounded-full border border-[#30483A] py-2.5 text-xs font-semibold text-[#F5F7F3] transition-colors hover:border-[#C4F54A] hover:text-[#C4F54A]"
        >
          Clear All Filters
        </button>
      )}
    </div>
  );

  return (
    <div className="py-10 md:py-16">
      <div className="container-nexora">
        {/* Breadcrumb & Header */}
        <nav aria-label="Breadcrumb" className="mb-4 flex items-center gap-2 text-xs text-[#82978B]">
          <button
            type="button"
            onClick={() => navigate({ page: 'home' })}
            className="cursor-pointer hover:text-[#C4F54A]"
          >
            Home
          </button>
          <span>/</span>
          <span className="text-[#F5F7F3]">{headingTitle}</span>
        </nav>

        <div className="mb-10 flex flex-col gap-5 border-b border-[#30483A]/60 pb-8 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <h1 className="text-3xl font-extrabold tracking-tight text-[#F5F7F3] sm:text-4xl lg:text-[44px]">
              {headingTitle}
            </h1>
            <p className="tabular-nums mt-2 text-sm text-[#82978B]">
              Showing {displayedProducts.length} of {filteredProducts.length}{' '}
              {filteredProducts.length === 1 ? 'product' : 'products'}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            {/* Search Input */}
            <div className="relative flex-1 sm:w-64 sm:flex-none">
              <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#82978B]" />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search catalog..."
                aria-label="Search products in shop"
                className="h-11 w-full rounded-full border border-[#30483A] bg-[#0C251C] pl-10 pr-4 text-sm text-[#F5F7F3] placeholder:text-[#82978B] focus:border-[#C4F54A] focus:outline-none"
              />
            </div>

            {/* Mobile Filter Trigger */}
            <button
              type="button"
              onClick={() => setFilterDrawerOpen(true)}
              className="inline-flex h-11 cursor-pointer items-center gap-2 rounded-full border border-[#30483A] bg-[#0C251C] px-4 text-sm font-medium text-[#F5F7F3] lg:hidden"
            >
              <SlidersHorizontal className="h-4 w-4 text-[#C4F54A]" />
              <span>Filters</span>
            </button>

            {/* Sort Select */}
            <label htmlFor="shop-sort" className="sr-only">
              Sort products
            </label>
            <select
              id="shop-sort"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as SortOption)}
              className="h-11 cursor-pointer rounded-full border border-[#30483A] bg-[#0C251C] px-4 text-sm text-[#F5F7F3] focus:border-[#C4F54A] focus:outline-none"
            >
              <option value="popular">Sort: Popular</option>
              <option value="newest">Sort: Newest</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
            </select>
          </div>
        </div>

        {/* Main Grid with Sidebar */}
        <div className="grid gap-10 lg:grid-cols-[260px_1fr]">
          {/* Desktop Sidebar */}
          <aside className="hidden lg:block">{filterPanel}</aside>

          {/* Product Grid */}
          <div>
            {displayedProducts.length === 0 ? (
              <div className="flex flex-col items-center justify-center rounded-[22px] border border-[#30483A] bg-[#0C251C] px-6 py-20 text-center">
                <p className="text-xl font-semibold text-[#F5F7F3]">No matching products</p>
                <p className="mt-2 max-w-sm text-sm text-[#82978B]">
                  Adjust your category, price range, or search keyword to explore available items.
                </p>
                <button
                  type="button"
                  onClick={clearFilters}
                  className="mt-6 h-11 cursor-pointer rounded-full bg-[#C4F54A] px-6 text-sm font-semibold text-[#04120E] hover:bg-[#D8FF73]"
                >
                  Clear Filters
                </button>
              </div>
            ) : (
              <>
                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-3">
                  {displayedProducts.map((product) => (
                    <ProductCard key={product.id} product={product} />
                  ))}
                </div>

                {hasMore && (
                  <div className="mt-12 flex justify-center">
                    <button
                      type="button"
                      onClick={() => setVisibleCount((prev) => prev + PAGE_STEP)}
                      className="h-12 cursor-pointer rounded-full border border-[#30483A] bg-[#0C251C] px-8 text-sm font-semibold text-[#F5F7F3] transition-colors hover:border-[#C4F54A] hover:text-[#C4F54A]"
                    >
                      Load More Products ({filteredProducts.length - visibleCount} remaining)
                    </button>
                  </div>
                )}
              </>
            )}
          </div>
        </div>
      </div>

      {/* Mobile Slide-out Filter Drawer */}
      {filterDrawerOpen && (
        <div
          className="fixed inset-0 z-50 lg:hidden"
          role="dialog"
          aria-modal="true"
          aria-label="Product filters"
        >
          <div
            className="absolute inset-0 bg-[#04120E]/80 backdrop-blur-sm"
            onClick={() => setFilterDrawerOpen(false)}
          />
          <div className="animate-slide-in-left absolute left-0 top-0 flex h-full w-full max-w-[320px] flex-col overflow-y-auto border-r border-[#30483A] bg-[#071C16] p-6 shadow-2xl">
            <div className="mb-6 flex items-center justify-between border-b border-[#30483A]/70 pb-4">
              <h2 className="text-lg font-bold text-[#F5F7F3]">Filters</h2>
              <button
                type="button"
                onClick={() => setFilterDrawerOpen(false)}
                aria-label="Close filters"
                className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-[#30483A] text-[#F5F7F3]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            {filterPanel}
            <div className="mt-8 pt-4">
              <button
                type="button"
                onClick={() => setFilterDrawerOpen(false)}
                className="h-12 w-full cursor-pointer rounded-full bg-[#C4F54A] text-sm font-semibold text-[#04120E]"
              >
                Show {filteredProducts.length} Results
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

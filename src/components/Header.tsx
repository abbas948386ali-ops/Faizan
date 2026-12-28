import { useEffect, useState } from 'react';
import { Heart, Menu, Search, ShoppingBag, User, X } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import type { AppRoute } from '../types/store';
import { BrandLogo } from './BrandLogo';

interface NavLinkItem {
  label: string;
  key: string;
  route: AppRoute;
}

const NAV_LINKS: NavLinkItem[] = [
  { label: 'Home', key: 'home', route: { page: 'home' } },
  { label: 'Shop', key: 'shop', route: { page: 'shop' } },
  { label: 'New Arrivals', key: 'new', route: { page: 'shop', filterNew: true } },
  { label: 'Collections', key: 'collections', route: { page: 'collections' } },
  { label: 'About', key: 'about', route: { page: 'about' } },
  { label: 'Contact', key: 'contact', route: { page: 'contact' } },
];

export function Header() {
  const {
    route,
    navigate,
    cartCount,
    wishlistCount,
    setCartOpen,
    setSearchOpen,
    setAccountOpen,
  } = useStore();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileQuery, setMobileQuery] = useState('');

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [mobileOpen]);

  const isActive = (key: string) => {
    if (key === 'home') return route.page === 'home';
    if (key === 'new') return route.page === 'shop' && Boolean(route.filterNew);
    if (key === 'shop') return route.page === 'shop' && !route.filterNew && !route.collection;
    if (key === 'collections')
      return route.page === 'collections' || (route.page === 'shop' && Boolean(route.collection));
    if (key === 'about') return route.page === 'about';
    if (key === 'contact') return route.page === 'contact';
    return false;
  };

  const handleMobileSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = mobileQuery.trim();
    setMobileOpen(false);
    navigate({ page: 'shop', query: trimmed || undefined });
    setMobileQuery('');
  };

  return (
    <>
      <header
        className={`sticky top-0 z-40 w-full transition-all duration-300 ${
          scrolled
            ? 'border-b border-[#30483A]/70 bg-[#071C16]/90 py-2.5 backdrop-blur-xl shadow-lg shadow-black/20'
            : 'border-b border-transparent bg-[#071C16] py-4'
        }`}
      >
        <div className="container-nexora flex items-center justify-between gap-4">
          {/* Brand Wordmark */}
          <BrandLogo compact={scrolled} onClick={() => navigate({ page: 'home' })} />

          {/* Desktop Pill Navigation Container */}
          <nav
            aria-label="Main navigation"
            className="hidden lg:flex items-center gap-1 rounded-full bg-[#F5F7F3] p-1 shadow-sm"
          >
            {NAV_LINKS.map((item) => {
              const active = isActive(item.key);
              return (
                <button
                  key={item.key}
                  type="button"
                  onClick={() => navigate(item.route)}
                  aria-current={active ? 'page' : undefined}
                  className={`cursor-pointer rounded-full px-4 py-2 text-[14px] font-medium whitespace-nowrap shrink-0 transition-all duration-200 ${
                    active
                      ? 'bg-[#071C16] text-[#F5F7F3] shadow-sm'
                      : 'text-[#0C251C] hover:bg-[#071C16]/10'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>

          {/* Desktop Utility Actions */}
          <div className="hidden lg:flex items-center gap-1.5 shrink-0">
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              aria-label="Search products"
              className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full text-[#F5F7F3] transition-colors hover:bg-[#132D23] hover:text-[#C4F54A]"
            >
              <Search className="h-[19px] w-[19px]" />
            </button>
            <button
              type="button"
              onClick={() => navigate({ page: 'wishlist' })}
              aria-label={`Wishlist (${wishlistCount} saved items)`}
              className="relative flex h-10 w-10 cursor-pointer items-center justify-center rounded-full text-[#F5F7F3] transition-colors hover:bg-[#132D23] hover:text-[#C4F54A]"
            >
              <Heart className="h-[19px] w-[19px]" />
              {wishlistCount > 0 && (
                <span className="tabular-nums absolute right-1 top-1 flex h-4 min-w-[16px] items-center justify-center rounded-full bg-[#1C382B] px-1 text-[10px] font-bold text-[#F5F7F3] ring-1 ring-[#30483A]">
                  {wishlistCount}
                </span>
              )}
            </button>
            <button
              type="button"
              onClick={() => setCartOpen(true)}
              aria-label={`Shopping cart (${cartCount} items)`}
              className="relative flex h-10 w-10 cursor-pointer items-center justify-center rounded-full text-[#F5F7F3] transition-colors hover:bg-[#132D23] hover:text-[#C4F54A]"
            >
              <ShoppingBag className="h-[19px] w-[19px]" />
              {cartCount > 0 && (
                <span className="tabular-nums absolute right-0.5 top-0.5 flex h-[18px] min-w-[18px] items-center justify-center rounded-full bg-[#C4F54A] px-1 text-[10px] font-bold text-[#04120E]">
                  {cartCount}
                </span>
              )}
            </button>
            <button
              type="button"
              onClick={() => setAccountOpen(true)}
              aria-label="Account and saved items"
              className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full text-[#F5F7F3] transition-colors hover:bg-[#132D23] hover:text-[#C4F54A]"
            >
              <User className="h-[19px] w-[19px]" />
            </button>
          </div>

          {/* Mobile Controls */}
          <div className="flex lg:hidden items-center gap-1.5 shrink-0">
            <button
              type="button"
              onClick={() => setCartOpen(true)}
              aria-label={`Shopping cart (${cartCount} items)`}
              className="relative flex h-11 w-11 cursor-pointer items-center justify-center rounded-full text-[#F5F7F3] hover:bg-[#132D23]"
            >
              <ShoppingBag className="h-5 w-5" />
              {cartCount > 0 && (
                <span className="tabular-nums absolute right-1 top-1 flex h-[18px] min-w-[18px] items-center justify-center rounded-full bg-[#C4F54A] px-1 text-[10px] font-bold text-[#04120E]">
                  {cartCount}
                </span>
              )}
            </button>
            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open navigation menu"
              className="flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-[#30483A] bg-[#0C251C] text-[#F5F7F3]"
            >
              <Menu className="h-5 w-5" />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div
          className="fixed inset-0 z-50 lg:hidden"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation"
        >
          <div
            className="absolute inset-0 bg-[#04120E]/80 backdrop-blur-sm"
            onClick={() => setMobileOpen(false)}
          />
          <div className="animate-slide-in-right absolute right-0 top-0 flex h-full w-full max-w-[340px] flex-col border-l border-[#30483A] bg-[#071C16] p-6 shadow-2xl">
            <div className="mb-6 flex items-center justify-between">
              <BrandLogo compact onClick={() => { setMobileOpen(false); navigate({ page: 'home' }); }} />
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                aria-label="Close navigation menu"
                className="flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-[#30483A] text-[#F5F7F3] hover:border-[#C4F54A]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <form onSubmit={handleMobileSearch} className="mb-6">
              <label htmlFor="mobile-nav-search" className="sr-only">
                Search products
              </label>
              <div className="relative">
                <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#82978B]" />
                <input
                  id="mobile-nav-search"
                  type="search"
                  value={mobileQuery}
                  onChange={(e) => setMobileQuery(e.target.value)}
                  placeholder="Search products..."
                  className="h-12 w-full rounded-full border border-[#30483A] bg-[#0C251C] pl-10 pr-4 text-sm text-[#F5F7F3] placeholder:text-[#82978B] focus:border-[#C4F54A] focus:outline-none"
                />
              </div>
            </form>

            <nav className="flex flex-col gap-1">
              {NAV_LINKS.map((item) => {
                const active = isActive(item.key);
                return (
                  <button
                    key={item.key}
                    type="button"
                    onClick={() => {
                      setMobileOpen(false);
                      navigate(item.route);
                    }}
                    className={`flex h-12 w-full cursor-pointer items-center justify-between rounded-xl px-4 text-left text-base font-medium transition-colors ${
                      active
                        ? 'bg-[#C4F54A] text-[#04120E]'
                        : 'text-[#F5F7F3] hover:bg-[#132D23]'
                    }`}
                  >
                    <span>{item.label}</span>
                  </button>
                );
              })}
            </nav>

            <div className="mt-auto border-t border-[#30483A]/70 pt-5 grid grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  navigate({ page: 'wishlist' });
                }}
                className="flex h-11 cursor-pointer items-center justify-center gap-2 rounded-full border border-[#30483A] bg-[#0C251C] text-sm font-medium text-[#F5F7F3]"
              >
                <Heart className="h-4 w-4 text-[#C4F54A]" />
                <span>Wishlist ({wishlistCount})</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  setAccountOpen(true);
                }}
                className="flex h-11 cursor-pointer items-center justify-center gap-2 rounded-full border border-[#30483A] bg-[#0C251C] text-sm font-medium text-[#F5F7F3]"
              >
                <User className="h-4 w-4 text-[#C4F54A]" />
                <span>Account</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

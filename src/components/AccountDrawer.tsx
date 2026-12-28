import { useEffect } from 'react';
import { ArrowRight, Heart, ShoppingBag, ShieldCheck, X } from 'lucide-react';
import { useStore } from '../context/StoreContext';

export function AccountDrawer() {
  const { isAccountOpen, setAccountOpen, wishlistCount, cartCount, navigate } = useStore();

  useEffect(() => {
    if (!isAccountOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setAccountOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isAccountOpen, setAccountOpen]);

  if (!isAccountOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end"
      role="dialog"
      aria-modal="true"
      aria-label="Customer account"
    >
      <div
        className="absolute inset-0 bg-[#04120E]/75 backdrop-blur-sm"
        onClick={() => setAccountOpen(false)}
      />
      <aside className="animate-slide-in-right relative z-10 flex h-full w-full max-w-[380px] flex-col border-l border-[#30483A] bg-[#071C16] p-6 shadow-2xl">
        <div className="mb-6 flex items-center justify-between border-b border-[#30483A]/70 pb-5">
          <h2 className="text-lg font-bold text-[#F5F7F3]">Account</h2>
          <button
            type="button"
            onClick={() => setAccountOpen(false)}
            aria-label="Close account panel"
            className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-[#30483A] text-[#F5F7F3] hover:border-[#C4F54A]"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="rounded-[18px] border border-[#30483A] bg-[#0C251C] p-5">
          <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-full border border-[#30483A] bg-[#132D23]">
            <ShieldCheck className="h-5 w-5 text-[#C4F54A]" />
          </div>
          <h3 className="text-base font-semibold text-[#F5F7F3]">Guest Shopping Active</h3>
          <p className="mt-2 text-sm leading-relaxed text-[#B7C5BC]">
            Customer sign-in and order history require connecting an authentication backend before launch. Your cart and wishlist are safely saved on this device.
          </p>
        </div>

        <div className="mt-6 space-y-2.5">
          <button
            type="button"
            onClick={() => navigate({ page: 'wishlist' })}
            className="flex h-13 w-full cursor-pointer items-center justify-between rounded-xl border border-[#30483A] bg-[#132D23] px-4 text-sm font-medium text-[#F5F7F3] transition-colors hover:border-[#C4F54A]"
          >
            <span className="flex items-center gap-3">
              <Heart className="h-4 w-4 text-[#C4F54A]" />
              Saved Wishlist ({wishlistCount})
            </span>
            <ArrowRight className="h-4 w-4 text-[#82978B]" />
          </button>
          <button
            type="button"
            onClick={() => navigate({ page: 'cart' })}
            className="flex h-13 w-full cursor-pointer items-center justify-between rounded-xl border border-[#30483A] bg-[#132D23] px-4 text-sm font-medium text-[#F5F7F3] transition-colors hover:border-[#C4F54A]"
          >
            <span className="flex items-center gap-3">
              <ShoppingBag className="h-4 w-4 text-[#C4F54A]" />
              Shopping Cart ({cartCount})
            </span>
            <ArrowRight className="h-4 w-4 text-[#82978B]" />
          </button>
        </div>

        <div className="mt-auto border-t border-[#30483A]/70 pt-5 space-y-2">
          <button
            type="button"
            onClick={() => navigate({ page: 'support', topic: 'shipping' })}
            className="block cursor-pointer text-sm text-[#B7C5BC] hover:text-[#C4F54A]"
          >
            Shipping Information
          </button>
          <button
            type="button"
            onClick={() => navigate({ page: 'support', topic: 'warranty' })}
            className="block cursor-pointer text-sm text-[#B7C5BC] hover:text-[#C4F54A]"
          >
            Warranty Support
          </button>
          <button
            type="button"
            onClick={() => navigate({ page: 'contact' })}
            className="block cursor-pointer text-sm text-[#B7C5BC] hover:text-[#C4F54A]"
          >
            Contact Nexora Supply
          </button>
        </div>
      </aside>
    </div>
  );
}

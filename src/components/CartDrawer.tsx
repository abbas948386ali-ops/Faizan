import { useEffect } from 'react';
import { ArrowRight, Minus, Plus, ShoppingBag, Trash2, X } from 'lucide-react';
import { storeConfig } from '../config/storeConfig';
import { PRODUCTS } from '../data/catalog';
import { useStore } from '../context/StoreContext';
import { formatPrice } from '../utils/format';
import { ImageWithFallback } from './ImageWithFallback';

export function CartDrawer() {
  const {
    isCartOpen,
    setCartOpen,
    cart,
    cartCount,
    subtotal,
    shippingFee,
    total,
    updateCartQuantity,
    removeFromCart,
    navigate,
  } = useStore();

  useEffect(() => {
    if (!isCartOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setCartOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isCartOpen, setCartOpen]);

  if (!isCartOpen) return null;

  const remainingForFreeShipping = Math.max(0, storeConfig.shipping.freeThreshold - subtotal);

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end"
      role="dialog"
      aria-modal="true"
      aria-label="Shopping cart"
    >
      <div
        className="absolute inset-0 bg-[#04120E]/75 backdrop-blur-sm"
        onClick={() => setCartOpen(false)}
      />

      <aside className="animate-slide-in-right relative z-10 flex h-full w-full max-w-[440px] flex-col border-l border-[#30483A] bg-[#071C16] shadow-2xl">
        {/* Drawer Header */}
        <div className="flex items-center justify-between border-b border-[#30483A]/70 px-6 py-5">
          <div>
            <h2 className="text-lg font-bold text-[#F5F7F3]">Your Cart</h2>
            <p className="tabular-nums text-xs text-[#82978B]">
              {cartCount} {cartCount === 1 ? 'item' : 'items'}
            </p>
          </div>
          <button
            type="button"
            onClick={() => setCartOpen(false)}
            aria-label="Close shopping cart"
            className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-[#30483A] text-[#F5F7F3] hover:border-[#C4F54A]"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Cart Content */}
        {cart.length === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center px-8 text-center">
            <div className="mb-5 flex h-20 w-20 items-center justify-center rounded-full border border-[#30483A] bg-[#0C251C]">
              <ShoppingBag className="h-8 w-8 stroke-[1.5] text-[#C4F54A]" />
            </div>
            <h3 className="text-lg font-semibold text-[#F5F7F3]">Your cart is empty</h3>
            <p className="mt-2 max-w-xs text-sm leading-relaxed text-[#82978B]">
              Explore our curated electronics, audio essentials, and minimalist accessories.
            </p>
            <button
              type="button"
              onClick={() => navigate({ page: 'shop' })}
              className="mt-6 inline-flex h-12 cursor-pointer items-center gap-2 rounded-full bg-[#C4F54A] px-7 text-sm font-semibold text-[#04120E] hover:bg-[#D8FF73] lime-glow"
            >
              <span>Browse Products</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        ) : (
          <>
            {/* Free shipping note */}
            <div className="border-b border-[#30483A]/50 bg-[#0C251C] px-6 py-3 text-xs text-[#B7C5BC]">
              {remainingForFreeShipping > 0 ? (
                <span>
                  Add <strong className="tabular-nums text-[#C4F54A]">{formatPrice(remainingForFreeShipping)}</strong> more for free shipping (configurable threshold).
                </span>
              ) : (
                <span className="text-[#C4F54A]">Eligible for free standard shipping.</span>
              )}
            </div>

            {/* Line Items */}
            <div className="flex-1 divide-y divide-[#30483A]/60 overflow-y-auto px-6">
              {cart.map((item) => {
                const product = PRODUCTS.find((p) => p.id === item.productId);
                if (!product) return null;
                return (
                  <div key={`${item.productId}-${item.variantId}`} className="flex gap-4 py-5">
                    <button
                      type="button"
                      onClick={() => navigate({ page: 'product', slug: product.slug })}
                      className="h-20 w-20 shrink-0 cursor-pointer overflow-hidden rounded-xl border border-[#30483A]/70 bg-[#0C251C]"
                    >
                      <ImageWithFallback
                        src={product.image.src}
                        alt={product.image.alt}
                        objectPosition={product.image.objectPosition}
                        scale={product.image.scale}
                        className="h-full w-full"
                      />
                    </button>

                    <div className="flex min-w-0 flex-1 flex-col">
                      <div className="flex items-start justify-between gap-2">
                        <button
                          type="button"
                          onClick={() => navigate({ page: 'product', slug: product.slug })}
                          className="cursor-pointer text-left text-sm font-semibold leading-snug text-[#F5F7F3] hover:text-[#C4F54A]"
                        >
                          {product.name}
                        </button>
                        <button
                          type="button"
                          onClick={() => removeFromCart(item.productId, item.variantId)}
                          aria-label={`Remove ${product.name}`}
                          className="cursor-pointer p-1 text-[#82978B] transition-colors hover:text-[#F5F7F3]"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>

                      <p className="mt-0.5 text-xs text-[#82978B]">{item.variantLabel}</p>

                      <div className="mt-3 flex items-center justify-between gap-2">
                        <div className="inline-flex items-center rounded-full border border-[#30483A] bg-[#0C251C]">
                          <button
                            type="button"
                            onClick={() =>
                              updateCartQuantity(item.productId, item.variantId, item.quantity - 1)
                            }
                            aria-label="Decrease quantity"
                            className="flex h-8 w-8 cursor-pointer items-center justify-center text-[#F5F7F3] hover:text-[#C4F54A]"
                          >
                            <Minus className="h-3.5 w-3.5" />
                          </button>
                          <span className="tabular-nums w-7 text-center text-xs font-semibold text-[#F5F7F3]">
                            {item.quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() =>
                              updateCartQuantity(item.productId, item.variantId, item.quantity + 1)
                            }
                            aria-label="Increase quantity"
                            className="flex h-8 w-8 cursor-pointer items-center justify-center text-[#F5F7F3] hover:text-[#C4F54A]"
                          >
                            <Plus className="h-3.5 w-3.5" />
                          </button>
                        </div>

                        <span className="tabular-nums text-sm font-semibold text-[#F5F7F3]">
                          {formatPrice(item.unitPrice * item.quantity)}
                        </span>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Footer Totals */}
            <div className="border-t border-[#30483A] bg-[#0C251C] p-6">
              <div className="space-y-2 text-sm">
                <div className="flex justify-between text-[#B7C5BC]">
                  <span>Subtotal</span>
                  <span className="tabular-nums font-medium text-[#F5F7F3]">
                    {formatPrice(subtotal)}
                  </span>
                </div>
                <div className="flex justify-between text-[#B7C5BC]">
                  <span>Shipping estimate</span>
                  <span className="tabular-nums font-medium text-[#F5F7F3]">
                    {shippingFee === 0 ? 'Free' : formatPrice(shippingFee)}
                  </span>
                </div>
                <div className="flex justify-between border-t border-[#30483A]/70 pt-3 text-base font-bold text-[#F5F7F3]">
                  <span>Total</span>
                  <span className="tabular-nums text-[#C4F54A]">{formatPrice(total)}</span>
                </div>
              </div>

              <div className="mt-5 flex flex-col gap-2.5">
                <button
                  type="button"
                  onClick={() => navigate({ page: 'checkout' })}
                  className="flex h-12 w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-[#C4F54A] text-sm font-semibold text-[#04120E] transition-all hover:bg-[#D8FF73] lime-glow"
                >
                  <span>Proceed to Checkout</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
                <div className="grid grid-cols-2 gap-2.5">
                  <button
                    type="button"
                    onClick={() => navigate({ page: 'cart' })}
                    className="h-10 cursor-pointer rounded-full border border-[#30483A] text-xs font-semibold text-[#F5F7F3] transition-colors hover:border-[#C4F54A]"
                  >
                    View Cart Page
                  </button>
                  <button
                    type="button"
                    onClick={() => setCartOpen(false)}
                    className="h-10 cursor-pointer rounded-full border border-[#30483A] text-xs font-semibold text-[#B7C5BC] transition-colors hover:text-[#F5F7F3]"
                  >
                    Continue Shopping
                  </button>
                </div>
              </div>
            </div>
          </>
        )}
      </aside>
    </div>
  );
}

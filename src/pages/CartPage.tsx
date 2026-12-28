import { ArrowRight, Minus, Plus, ShoppingBag, Trash2 } from 'lucide-react';
import { PRODUCTS } from '../data/catalog';
import { useStore } from '../context/StoreContext';
import { formatPrice } from '../utils/format';
import { ImageWithFallback } from '../components/ImageWithFallback';

export function CartPage() {
  const {
    cart,
    subtotal,
    shippingFee,
    total,
    updateCartQuantity,
    removeFromCart,
    clearCart,
    navigate,
  } = useStore();

  return (
    <div className="py-12 md:py-16">
      <div className="container-nexora">
        <nav aria-label="Breadcrumb" className="mb-4 flex items-center gap-2 text-xs text-[#82978B]">
          <button
            type="button"
            onClick={() => navigate({ page: 'home' })}
            className="cursor-pointer hover:text-[#C4F54A]"
          >
            Home
          </button>
          <span>/</span>
          <span className="text-[#F5F7F3]">Shopping Cart</span>
        </nav>

        <div className="mb-10 flex flex-wrap items-end justify-between gap-4 border-b border-[#30483A]/60 pb-6">
          <h1 className="text-3xl font-extrabold tracking-tight text-[#F5F7F3] sm:text-4xl">
            Shopping Cart
          </h1>
          {cart.length > 0 && (
            <button
              type="button"
              onClick={clearCart}
              className="cursor-pointer text-xs font-medium text-[#82978B] hover:text-[#F5F7F3]"
            >
              Clear Cart
            </button>
          )}
        </div>

        {cart.length === 0 ? (
          <div className="flex flex-col items-center justify-center rounded-[22px] border border-[#30483A] bg-[#0C251C] px-6 py-20 text-center">
            <div className="mb-5 flex h-20 w-20 items-center justify-center rounded-full border border-[#30483A] bg-[#132D23]">
              <ShoppingBag className="h-8 w-8 stroke-[1.5] text-[#C4F54A]" />
            </div>
            <h2 className="text-xl font-bold text-[#F5F7F3]">Your cart is empty</h2>
            <p className="mt-2 max-w-sm text-sm text-[#82978B]">
              Add premium electronics or everyday accessories to begin your order.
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
          <div className="grid gap-10 lg:grid-cols-12">
            {/* Items */}
            <div className="space-y-4 lg:col-span-8">
              {cart.map((item) => {
                const product = PRODUCTS.find((p) => p.id === item.productId);
                if (!product) return null;
                return (
                  <div
                    key={`${item.productId}-${item.variantId}`}
                    className="flex flex-col gap-4 rounded-[18px] border border-[#30483A]/80 bg-[#132D23] p-5 sm:flex-row sm:items-center"
                  >
                    <button
                      type="button"
                      onClick={() => navigate({ page: 'product', slug: product.slug })}
                      className="aspect-[4/3] w-full shrink-0 cursor-pointer overflow-hidden rounded-xl bg-[#0C251C] sm:w-32"
                    >
                      <ImageWithFallback
                        src={product.image.src}
                        alt={product.image.alt}
                        objectPosition={product.image.objectPosition}
                        scale={product.image.scale}
                        className="h-full w-full"
                      />
                    </button>

                    <div className="min-w-0 flex-1">
                      <p className="text-xs uppercase tracking-[0.1em] text-[#82978B]">
                        {product.categoryLabel}
                      </p>
                      <button
                        type="button"
                        onClick={() => navigate({ page: 'product', slug: product.slug })}
                        className="mt-1 cursor-pointer text-left text-base font-semibold text-[#F5F7F3] hover:text-[#C4F54A]"
                      >
                        {product.name}
                      </button>
                      <p className="mt-0.5 text-xs text-[#B7C5BC]">{item.variantLabel}</p>
                      <p className="tabular-nums mt-2 text-sm text-[#82978B]">
                        Unit: {formatPrice(item.unitPrice)}
                      </p>
                    </div>

                    <div className="flex items-center justify-between gap-4 sm:flex-col sm:items-end">
                      <span className="tabular-nums text-base font-bold text-[#F5F7F3]">
                        {formatPrice(item.unitPrice * item.quantity)}
                      </span>
                      <div className="flex items-center gap-3">
                        <div className="inline-flex items-center rounded-full border border-[#30483A] bg-[#0C251C]">
                          <button
                            type="button"
                            onClick={() =>
                              updateCartQuantity(item.productId, item.variantId, item.quantity - 1)
                            }
                            aria-label="Decrease quantity"
                            className="flex h-9 w-9 cursor-pointer items-center justify-center text-[#F5F7F3] hover:text-[#C4F54A]"
                          >
                            <Minus className="h-3.5 w-3.5" />
                          </button>
                          <span className="tabular-nums w-7 text-center text-xs font-semibold">
                            {item.quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() =>
                              updateCartQuantity(item.productId, item.variantId, item.quantity + 1)
                            }
                            aria-label="Increase quantity"
                            className="flex h-9 w-9 cursor-pointer items-center justify-center text-[#F5F7F3] hover:text-[#C4F54A]"
                          >
                            <Plus className="h-3.5 w-3.5" />
                          </button>
                        </div>

                        <button
                          type="button"
                          onClick={() => removeFromCart(item.productId, item.variantId)}
                          aria-label={`Remove ${product.name}`}
                          className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-[#30483A] text-[#82978B] hover:border-[#F5F7F3] hover:text-[#F5F7F3]"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Summary */}
            <aside className="lg:col-span-4">
              <div className="sticky top-24 rounded-[22px] border border-[#30483A] bg-[#0C251C] p-6">
                <h2 className="text-lg font-bold text-[#F5F7F3]">Order Summary</h2>
                <div className="mt-5 space-y-3 text-sm">
                  <div className="flex justify-between text-[#B7C5BC]">
                    <span>Subtotal</span>
                    <span className="tabular-nums text-[#F5F7F3]">{formatPrice(subtotal)}</span>
                  </div>
                  <div className="flex justify-between text-[#B7C5BC]">
                    <span>Shipping estimate</span>
                    <span className="tabular-nums text-[#F5F7F3]">
                      {shippingFee === 0 ? 'Free' : formatPrice(shippingFee)}
                    </span>
                  </div>
                  <div className="flex justify-between border-t border-[#30483A]/70 pt-3 text-base font-bold">
                    <span className="text-[#F5F7F3]">Total</span>
                    <span className="tabular-nums text-[#C4F54A]">{formatPrice(total)}</span>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => navigate({ page: 'checkout' })}
                  className="mt-6 flex h-13 w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-[#C4F54A] text-sm font-semibold text-[#04120E] hover:bg-[#D8FF73] lime-glow"
                >
                  <span>Proceed to Checkout</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => navigate({ page: 'shop' })}
                  className="mt-3 h-11 w-full cursor-pointer rounded-full border border-[#30483A] text-sm font-medium text-[#B7C5BC] hover:border-[#C4F54A] hover:text-[#F5F7F3]"
                >
                  Continue Shopping
                </button>
              </div>
            </aside>
          </div>
        )}
      </div>
    </div>
  );
}

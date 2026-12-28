import { ArrowRight, Heart, ShoppingBag, Trash2 } from 'lucide-react';
import { PRODUCTS } from '../data/catalog';
import { useStore } from '../context/StoreContext';
import { formatPrice } from '../utils/format';
import { ImageWithFallback } from '../components/ImageWithFallback';

export function WishlistPage() {
  const { wishlist, removeFromWishlist, addToCart, navigate } = useStore();
  const savedProducts = wishlist
    .map((id) => PRODUCTS.find((p) => p.id === id))
    .filter((p): p is NonNullable<typeof p> => Boolean(p));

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
          <span className="text-[#F5F7F3]">Wishlist</span>
        </nav>

        <div className="mb-10 border-b border-[#30483A]/60 pb-6">
          <h1 className="text-3xl font-extrabold tracking-tight text-[#F5F7F3] sm:text-4xl">
            Saved Wishlist
          </h1>
          <p className="tabular-nums mt-2 text-sm text-[#82978B]">
            {savedProducts.length} {savedProducts.length === 1 ? 'item' : 'items'} saved on this device
          </p>
        </div>

        {savedProducts.length === 0 ? (
          <div className="flex flex-col items-center justify-center rounded-[22px] border border-[#30483A] bg-[#0C251C] px-6 py-20 text-center">
            <div className="mb-5 flex h-20 w-20 items-center justify-center rounded-full border border-[#30483A] bg-[#132D23]">
              <Heart className="h-8 w-8 stroke-[1.5] text-[#C4F54A]" />
            </div>
            <h2 className="text-xl font-bold text-[#F5F7F3]">Your wishlist is empty</h2>
            <p className="mt-2 max-w-sm text-sm text-[#82978B]">
              Save products while browsing to compare finishes, pricing, and move them to your cart whenever you are ready.
            </p>
            <button
              type="button"
              onClick={() => navigate({ page: 'shop' })}
              className="mt-6 inline-flex h-12 cursor-pointer items-center gap-2 rounded-full bg-[#C4F54A] px-7 text-sm font-semibold text-[#04120E] hover:bg-[#D8FF73] lime-glow"
            >
              <span>Browse Collection</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {savedProducts.map((product) => (
              <article
                key={product.id}
                className="flex h-full flex-col overflow-hidden rounded-[18px] border border-[#30483A]/80 bg-[#132D23]"
              >
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#0C251C]">
                  <button
                    type="button"
                    onClick={() => navigate({ page: 'product', slug: product.slug })}
                    className="block h-full w-full cursor-pointer"
                  >
                    <ImageWithFallback
                      src={product.image.src}
                      alt={product.image.alt}
                      objectPosition={product.image.objectPosition}
                      scale={product.image.scale}
                      className="h-full w-full transition-transform duration-500 hover:scale-105"
                    />
                  </button>
                  <button
                    type="button"
                    onClick={() => removeFromWishlist(product.id)}
                    aria-label={`Remove ${product.name} from wishlist`}
                    className="absolute right-3 top-3 flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-[#30483A] bg-[#071C16]/85 text-[#F5F7F3] hover:border-[#C4F54A] hover:text-[#C4F54A]"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>

                <div className="flex flex-1 flex-col p-5">
                  <p className="text-xs uppercase tracking-[0.1em] text-[#82978B]">
                    {product.categoryLabel}
                  </p>
                  <button
                    type="button"
                    onClick={() => navigate({ page: 'product', slug: product.slug })}
                    className="mt-1.5 cursor-pointer text-left text-base font-semibold text-[#F5F7F3] hover:text-[#C4F54A]"
                  >
                    {product.name}
                  </button>

                  <div className="mt-auto pt-4">
                    <p className="tabular-nums mb-4 text-base font-bold text-[#F5F7F3]">
                      {formatPrice(product.price)}
                    </p>
                    <button
                      type="button"
                      disabled={!product.inStock}
                      onClick={() => {
                        addToCart(product, product.variants[0]?.id, 1, true);
                        removeFromWishlist(product.id);
                      }}
                      className={`flex h-11 w-full cursor-pointer items-center justify-center gap-2 rounded-full text-sm font-semibold transition-all ${
                        product.inStock
                          ? 'bg-[#C4F54A] text-[#04120E] hover:bg-[#D8FF73]'
                          : 'cursor-not-allowed border border-[#30483A] bg-[#0C251C] text-[#82978B]'
                      }`}
                    >
                      <ShoppingBag className="h-4 w-4" />
                      <span>{product.inStock ? 'Move to Cart' : 'Restocking Soon'}</span>
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

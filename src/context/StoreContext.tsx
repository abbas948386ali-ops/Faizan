import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import { PRODUCTS } from '../data/catalog';
import type { AppRoute, CartItem, Product } from '../types/store';
import { calculateShipping, clampQuantity } from '../utils/format';

const CART_STORAGE_KEY = 'nexora_cart_v1';
const WISHLIST_STORAGE_KEY = 'nexora_wishlist_v1';

interface ToastMessage {
  id: number;
  text: string;
  actionLabel?: string;
  onAction?: () => void;
}

interface StoreContextValue {
  route: AppRoute;
  navigate: (next: AppRoute) => void;
  cart: CartItem[];
  cartCount: number;
  subtotal: number;
  shippingFee: number;
  total: number;
  addToCart: (product: Product, variantId?: string, quantity?: number, openDrawer?: boolean) => void;
  updateCartQuantity: (productId: string, variantId: string, quantity: number) => void;
  removeFromCart: (productId: string, variantId: string) => void;
  clearCart: () => void;
  wishlist: string[];
  wishlistCount: number;
  isWishlisted: (productId: string) => boolean;
  toggleWishlist: (product: Product) => void;
  removeFromWishlist: (productId: string) => void;
  isCartOpen: boolean;
  setCartOpen: (open: boolean) => void;
  isSearchOpen: boolean;
  setSearchOpen: (open: boolean) => void;
  isAccountOpen: boolean;
  setAccountOpen: (open: boolean) => void;
  quickViewProduct: Product | null;
  setQuickViewProduct: (product: Product | null) => void;
  toast: ToastMessage | null;
  dismissToast: () => void;
}

const StoreContext = createContext<StoreContextValue | null>(null);

function loadStorage<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

export function StoreProvider({ children }: { children: ReactNode }) {
  const [route, setRoute] = useState<AppRoute>({ page: 'home' });
  const [cart, setCart] = useState<CartItem[]>(() => {
    const stored = loadStorage<CartItem[]>(CART_STORAGE_KEY, []);
    if (!Array.isArray(stored)) return [];
    return stored.filter(
      (item) =>
        item &&
        typeof item.productId === 'string' &&
        PRODUCTS.some((p) => p.id === item.productId) &&
        typeof item.quantity === 'number' &&
        item.quantity > 0
    );
  });
  const [wishlist, setWishlist] = useState<string[]>(() => {
    const stored = loadStorage<string[]>(WISHLIST_STORAGE_KEY, []);
    if (!Array.isArray(stored)) return [];
    return stored.filter((id) => PRODUCTS.some((p) => p.id === id));
  });

  const [isCartOpen, setCartOpen] = useState(false);
  const [isSearchOpen, setSearchOpen] = useState(false);
  const [isAccountOpen, setAccountOpen] = useState(false);
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null);
  const [toast, setToast] = useState<ToastMessage | null>(null);

  useEffect(() => {
    try {
      window.localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
    } catch {
      // Ignore storage quota errors
    }
  }, [cart]);

  useEffect(() => {
    try {
      window.localStorage.setItem(WISHLIST_STORAGE_KEY, JSON.stringify(wishlist));
    } catch {
      // Ignore storage quota errors
    }
  }, [wishlist]);

  useEffect(() => {
    if (!toast) return;
    const timer = window.setTimeout(() => {
      setToast((curr) => (curr && curr.id === toast.id ? null : curr));
    }, 3400);
    return () => window.clearTimeout(timer);
  }, [toast]);

  const showToast = useCallback((text: string, actionLabel?: string, onAction?: () => void) => {
    setToast({ id: Date.now(), text, actionLabel, onAction });
  }, []);

  const dismissToast = useCallback(() => setToast(null), []);

  const navigate = useCallback((next: AppRoute) => {
    setRoute(next);
    setCartOpen(false);
    setSearchOpen(false);
    setAccountOpen(false);
    setQuickViewProduct(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const addToCart = useCallback(
    (product: Product, variantId?: string, quantity = 1, openDrawer = false) => {
      if (!product.inStock) {
        showToast(`${product.name} is currently restocking.`);
        return;
      }
      const chosenVariant =
        product.variants.find((v) => v.id === variantId) ?? product.variants[0];
      const unitPrice = product.price + (chosenVariant?.priceDelta ?? 0);
      const safeQty = clampQuantity(quantity);

      setCart((prev) => {
        const existingIndex = prev.findIndex(
          (item) => item.productId === product.id && item.variantId === chosenVariant.id
        );
        if (existingIndex >= 0) {
          const updated = [...prev];
          updated[existingIndex] = {
            ...updated[existingIndex],
            quantity: clampQuantity(updated[existingIndex].quantity + safeQty),
          };
          return updated;
        }
        return [
          ...prev,
          {
            productId: product.id,
            variantId: chosenVariant.id,
            variantLabel: chosenVariant.label,
            unitPrice,
            quantity: safeQty,
          },
        ];
      });

      if (openDrawer) {
        setCartOpen(true);
      } else {
        showToast(`Added ${product.name} to cart`, 'View Cart', () => setCartOpen(true));
      }
    },
    [showToast]
  );

  const updateCartQuantity = useCallback(
    (productId: string, variantId: string, quantity: number) => {
      if (quantity < 1) {
        setCart((prev) =>
          prev.filter((item) => !(item.productId === productId && item.variantId === variantId))
        );
        return;
      }
      const safeQty = clampQuantity(quantity);
      setCart((prev) =>
        prev.map((item) =>
          item.productId === productId && item.variantId === variantId
            ? { ...item, quantity: safeQty }
            : item
        )
      );
    },
    []
  );

  const removeFromCart = useCallback((productId: string, variantId: string) => {
    setCart((prev) =>
      prev.filter((item) => !(item.productId === productId && item.variantId === variantId))
    );
  }, []);

  const clearCart = useCallback(() => setCart([]), []);

  const isWishlisted = useCallback(
    (productId: string) => wishlist.includes(productId),
    [wishlist]
  );

  const toggleWishlist = useCallback(
    (product: Product) => {
      setWishlist((prev) => {
        const exists = prev.includes(product.id);
        if (exists) {
          showToast(`Removed ${product.name} from wishlist`);
          return prev.filter((id) => id !== product.id);
        }
        showToast(`Saved ${product.name} to wishlist`, 'View Wishlist', () =>
          navigate({ page: 'wishlist' })
        );
        return [...prev, product.id];
      });
    },
    [navigate, showToast]
  );

  const removeFromWishlist = useCallback((productId: string) => {
    setWishlist((prev) => prev.filter((id) => id !== productId));
  }, []);

  const cartCount = useMemo(
    () => cart.reduce((acc, item) => acc + item.quantity, 0),
    [cart]
  );

  const subtotal = useMemo(
    () => cart.reduce((acc, item) => acc + item.unitPrice * item.quantity, 0),
    [cart]
  );

  const shippingFee = useMemo(() => calculateShipping(subtotal), [subtotal]);
  const total = subtotal + shippingFee;
  const wishlistCount = wishlist.length;

  const value = useMemo<StoreContextValue>(
    () => ({
      route,
      navigate,
      cart,
      cartCount,
      subtotal,
      shippingFee,
      total,
      addToCart,
      updateCartQuantity,
      removeFromCart,
      clearCart,
      wishlist,
      wishlistCount,
      isWishlisted,
      toggleWishlist,
      removeFromWishlist,
      isCartOpen,
      setCartOpen,
      isSearchOpen,
      setSearchOpen,
      isAccountOpen,
      setAccountOpen,
      quickViewProduct,
      setQuickViewProduct,
      toast,
      dismissToast,
    }),
    [
      route,
      navigate,
      cart,
      cartCount,
      subtotal,
      shippingFee,
      total,
      addToCart,
      updateCartQuantity,
      removeFromCart,
      clearCart,
      wishlist,
      wishlistCount,
      isWishlisted,
      toggleWishlist,
      removeFromWishlist,
      isCartOpen,
      isSearchOpen,
      isAccountOpen,
      quickViewProduct,
      toast,
      dismissToast,
    ]
  );

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
}

export function useStore(): StoreContextValue {
  const ctx = useContext(StoreContext);
  if (!ctx) {
    throw new Error('useStore must be used inside StoreProvider');
  }
  return ctx;
}

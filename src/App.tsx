import { AccountDrawer } from './components/AccountDrawer';
import { CartDrawer } from './components/CartDrawer';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { NewsletterSection } from './components/NewsletterSection';
import { QuickViewModal } from './components/QuickViewModal';
import { SearchOverlay } from './components/SearchOverlay';
import { ToastNotification } from './components/ToastNotification';
import { StoreProvider, useStore } from './context/StoreContext';
import { AboutPage } from './pages/AboutPage';
import { CartPage } from './pages/CartPage';
import { CheckoutPage } from './pages/CheckoutPage';
import { CollectionsPage } from './pages/CollectionsPage';
import { ContactPage } from './pages/ContactPage';
import { HomePage } from './pages/HomePage';
import { ProductDetailPage } from './pages/ProductDetailPage';
import { ShopPage } from './pages/ShopPage';
import { SupportInfoPage } from './pages/SupportInfoPage';
import { WishlistPage } from './pages/WishlistPage';

function StorefrontShell() {
  const { route } = useStore();

  const renderPage = () => {
    switch (route.page) {
      case 'home':
        return <HomePage />;
      case 'shop':
        return (
          <ShopPage
            initialCategory={route.category}
            initialCollection={route.collection}
            initialFilterNew={route.filterNew}
            initialQuery={route.query}
          />
        );
      case 'product':
        return <ProductDetailPage slug={route.slug} />;
      case 'collections':
        return <CollectionsPage />;
      case 'cart':
        return <CartPage />;
      case 'checkout':
        return <CheckoutPage />;
      case 'wishlist':
        return <WishlistPage />;
      case 'about':
        return <AboutPage />;
      case 'contact':
        return <ContactPage />;
      case 'support':
        return <SupportInfoPage topic={route.topic} />;
      default:
        return <HomePage />;
    }
  };

  return (
    <div className="flex min-h-screen flex-col bg-[#071C16] text-[#F5F7F3]">
      <Header />
      <main className="flex-1">{renderPage()}</main>
      <NewsletterSection />
      <Footer />

      {/* Interactive Drawers, Overlays & Feedback */}
      <CartDrawer />
      <SearchOverlay />
      <AccountDrawer />
      <QuickViewModal />
      <ToastNotification />
    </div>
  );
}

export default function App() {
  return (
    <StoreProvider>
      <StorefrontShell />
    </StoreProvider>
  );
}

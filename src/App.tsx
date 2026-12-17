import { useEffect, useState } from 'react';
import { AlertCircle, X } from 'lucide-react';
import { ErrorBoundary } from './components/ErrorBoundary';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { ProductFormModal } from './components/ProductFormModal';
import { StoreProvider, useStore } from './context/StoreContext';
import { AboutPage } from './pages/AboutPage';
import { AdminPage } from './pages/AdminPage';
import { BlogPage } from './pages/BlogPage';
import { CategoryPage } from './pages/CategoryPage';
import { ContactPage } from './pages/ContactPage';
import { DealsPage } from './pages/DealsPage';
import { HomePage } from './pages/HomePage';
import {
  AffiliateDisclosurePage,
  PrivacyPolicyPage,
  TermsPage,
} from './pages/LegalPages';
import { ProductDetailPage } from './pages/ProductDetailPage';

function RouterView() {
  const { catalog, isAdminAuthenticated, authError, clearAuthError } = useStore();
  const [currentPath, setCurrentPath] = useState<string>(() => {
    const path = window.location.pathname || '/';
    return path === '' ? '/' : path;
  });
  const [searchQuery, setSearchQuery] = useState('');
  const [addProductOpen, setAddProductOpen] = useState(false);

  useEffect(() => {
    const onPopState = () => {
      setCurrentPath(window.location.pathname || '/');
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const navigate = (path: string) => {
    if (path !== currentPath) {
      window.history.pushState({}, '', path);
      setCurrentPath(path);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Dynamic SEO <title> and <meta name="description">
  useEffect(() => {
    let title = 'Daily Finds Hub — Smart Picks for Everyday Life';
    let desc =
      'Discover thoughtfully vetted home essentials, everyday tech, gifts, and accessories at Daily Finds Hub.';

    if (currentPath === '/categories') {
      title = 'Categories — Daily Finds Hub';
      desc = 'Browse curated everyday finds across Home, Tech, Gifts, and Accessories.';
    } else if (currentPath === '/accessories') {
      title = 'Accessories Picks — Daily Finds Hub';
      desc = 'Everyday carry organizers, watch straps, travel pouches, and practical daily accessories.';
    } else if (currentPath.startsWith('/category/')) {
      const slug = currentPath.replace('/category/', '');
      const cat = catalog.categories.find((c) => c.slug === slug);
      if (cat) {
        title = `${cat.name} Picks — Daily Finds Hub`;
        desc = cat.description;
      }
    } else if (currentPath.startsWith('/product/')) {
      const id = currentPath.replace('/product/', '');
      const prod = catalog.products.find((p) => p.id === id);
      if (prod) {
        title = `${prod.title} — Daily Finds Hub`;
        desc = prod.shortDescription;
      }
    } else if (currentPath === '/deals') {
      title = 'Curated Finds & Deals — Daily Finds Hub';
      desc = "Explore Today's Finds, Trending Now, and New This Week across trusted stores.";
    } else if (currentPath === '/blog') {
      title = 'Buying Guides — Daily Finds Hub';
      desc = 'Honest buying guides and everyday gear checklists from Daily Finds Hub.';
    } else if (currentPath.startsWith('/blog/')) {
      const slug = currentPath.replace('/blog/', '');
      const post = catalog.posts.find((p) => p.slug === slug);
      if (post) {
        title = `${post.title} — Daily Finds Hub`;
        desc = post.excerpt;
      }
    } else if (currentPath === '/about') {
      title = 'About Us — Daily Finds Hub';
      desc = 'Learn how Daily Finds Hub curates honest home, tech, and gift recommendations.';
    } else if (currentPath === '/contact') {
      title = 'Contact — Daily Finds Hub';
      desc = 'Get in touch with Daily Finds Hub via email or WhatsApp.';
    } else if (currentPath === '/privacy') {
      title = 'Privacy Policy — Daily Finds Hub';
    } else if (currentPath === '/terms') {
      title = 'Terms of Use — Daily Finds Hub';
    } else if (currentPath === '/disclosure') {
      title = 'Affiliate Disclosure — Daily Finds Hub';
    } else if (currentPath === '/admin') {
      title = 'Admin Panel — Daily Finds Hub';
    }

    document.title = title;
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) {
      metaDesc.setAttribute('content', desc);
    }
  }, [currentPath, catalog]);

  const renderRoute = () => {
    if (currentPath === '/') {
      return (
        <HomePage
          searchQuery={searchQuery}
          onClearSearch={() => setSearchQuery('')}
          onNavigate={navigate}
        />
      );
    }
    if (currentPath === '/categories') {
      return <CategoryPage searchQuery={searchQuery} onNavigate={navigate} />;
    }
    if (currentPath === '/accessories') {
      return <CategoryPage slug="accessories" searchQuery={searchQuery} onNavigate={navigate} />;
    }
    if (currentPath.startsWith('/category/')) {
      const slug = currentPath.replace('/category/', '').split('/')[0];
      return <CategoryPage slug={slug} searchQuery={searchQuery} onNavigate={navigate} />;
    }
    if (currentPath === '/deals') {
      return <DealsPage searchQuery={searchQuery} onNavigate={navigate} />;
    }
    if (currentPath.startsWith('/product/')) {
      const productId = currentPath.replace('/product/', '').split('/')[0];
      return <ProductDetailPage productId={productId} onNavigate={navigate} />;
    }
    if (currentPath === '/blog') {
      return <BlogPage onNavigate={navigate} />;
    }
    if (currentPath.startsWith('/blog/')) {
      const slug = currentPath.replace('/blog/', '').split('/')[0];
      return <BlogPage slug={slug} onNavigate={navigate} />;
    }
    if (currentPath === '/about') {
      return <AboutPage onNavigate={navigate} />;
    }
    if (currentPath === '/contact') {
      return <ContactPage />;
    }
    if (currentPath === '/privacy') {
      return <PrivacyPolicyPage />;
    }
    if (currentPath === '/terms') {
      return <TermsPage />;
    }
    if (currentPath === '/disclosure') {
      return <AffiliateDisclosurePage />;
    }
    if (currentPath === '/admin') {
      return <AdminPage />;
    }

    return (
      <HomePage
        searchQuery={searchQuery}
        onClearSearch={() => setSearchQuery('')}
        onNavigate={navigate}
      />
    );
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF8F5] text-[#0F1D36]">
      <Header
        currentPath={currentPath}
        searchQuery={searchQuery}
        onSearchChange={(q) => {
          setSearchQuery(q);
          if (
            q.trim() &&
            currentPath !== '/' &&
            currentPath !== '/deals' &&
            !currentPath.startsWith('/category')
          ) {
            navigate('/deals');
          }
        }}
        onNavigate={navigate}
        onOpenAddProduct={() => {
          if (isAdminAuthenticated) {
            setAddProductOpen(true);
          }
        }}
      />

      {authError && currentPath !== '/admin' && (
        <div className="max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 pt-4">
          <div
            role="alert"
            className="p-3.5 rounded-xl bg-red-50 border border-red-200 text-red-700 text-xs sm:text-sm flex items-center justify-between gap-3"
          >
            <div className="flex items-center gap-2">
              <AlertCircle className="w-4 h-4 shrink-0" />
              <span>{authError}</span>
            </div>
            <button
              type="button"
              onClick={clearAuthError}
              aria-label="Dismiss message"
              className="text-red-700 hover:text-red-900 cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

      <main className="flex-1">{renderRoute()}</main>
      <Footer onNavigate={navigate} />

      {isAdminAuthenticated && (
        <ProductFormModal
          isOpen={addProductOpen}
          onClose={() => setAddProductOpen(false)}
        />
      )}
    </div>
  );
}

export default function App() {
  return (
    <ErrorBoundary>
      <StoreProvider>
        <RouterView />
      </StoreProvider>
    </ErrorBoundary>
  );
}

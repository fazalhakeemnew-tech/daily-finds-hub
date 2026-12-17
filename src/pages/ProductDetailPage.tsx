import { ArrowLeft, ArrowUpRight, Check, Info } from 'lucide-react';
import { EditorialImage } from '../components/EditorialImage';
import { ProductCard } from '../components/ProductCard';
import { useStore } from '../context/StoreContext';

interface ProductDetailPageProps {
  productId: string;
  onNavigate: (path: string) => void;
}

export function ProductDetailPage({ productId, onNavigate }: ProductDetailPageProps) {
  const { catalog } = useStore();
  const product = catalog.products.find((p) => p.id === productId);

  if (!product) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-16 text-center space-y-4">
        <h1 className="font-display text-3xl font-bold text-[#0F1D36]">Product not found</h1>
        <p className="text-[#0F1D36]/70">
          This item may have been removed or updated. Explore our latest finds below.
        </p>
        <button
          type="button"
          onClick={() => onNavigate('/deals')}
          className="px-5 py-2.5 rounded-xl bg-[#EA580C] text-white text-sm font-semibold hover:bg-[#C2410C] transition-colors"
        >
          Browse All Finds
        </button>
      </div>
    );
  }

  const category = catalog.categories.find((c) => c.slug === product.categorySlug);
  const categoryName = category?.name || product.categorySlug;

  const relatedProducts = catalog.products
    .filter((p) => p.id !== product.id && p.categorySlug === product.categorySlug)
    .slice(0, 3);

  const sectionLabel =
    product.section === 'today'
      ? "Today's Finds"
      : product.section === 'trending'
        ? 'Trending Now'
        : 'New This Week';

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 space-y-16">
      <div>
        <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-sm text-[#0F1D36]/65 mb-6">
          <a
            href="/"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('/');
            }}
            className="hover:text-[#0F1D36] inline-flex items-center gap-1"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Home</span>
          </a>
          <span aria-hidden="true">/</span>
          <a
            href={`/category/${product.categorySlug}`}
            onClick={(e) => {
              e.preventDefault();
              onNavigate(`/category/${product.categorySlug}`);
            }}
            className="hover:text-[#0F1D36]"
          >
            {categoryName}
          </a>
          <span aria-hidden="true">/</span>
          <span className="text-[#0F1D36] font-medium truncate max-w-[220px] sm:max-w-md">
            {product.title}
          </span>
        </nav>

        <div className="bg-white rounded-3xl shadow-[0_12px_36px_-10px_rgba(15,29,54,0.09)] border border-[#0F1D36]/8 overflow-hidden grid grid-cols-1 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <EditorialImage
              src={product.image}
              alt={product.title}
              aspectClass="aspect-[4/3] lg:h-full"
            />
          </div>

          <div className="lg:col-span-6 p-7 sm:p-10 lg:p-12 flex flex-col justify-between space-y-6">
            <div className="space-y-4">
              <div className="flex flex-wrap items-center gap-2 text-xs font-semibold text-[#0F1D36]/60">
                <span>{categoryName}</span>
                <span aria-hidden="true">·</span>
                <span>{sectionLabel}</span>
                <span aria-hidden="true">·</span>
                <span>Available at {product.storeName}</span>
              </div>

              <h1 className="font-display text-2xl sm:text-4xl font-bold text-[#0F1D36] leading-tight">
                {product.title}
              </h1>

              <p className="text-base text-[#0F1D36]/80 leading-relaxed">
                {product.fullReview || product.shortDescription}
              </p>

              {product.highlights.length > 0 && (
                <div className="pt-2 space-y-2.5">
                  <h2 className="text-sm font-bold text-[#0F1D36]">Why We Picked It</h2>
                  <ul className="space-y-2">
                    {product.highlights.map((item, idx) => (
                      <li key={idx} className="flex items-start gap-2.5 text-sm text-[#0F1D36]/80">
                        <Check className="w-4 h-4 text-[#EA580C] shrink-0 mt-0.5" aria-hidden="true" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {product.considerations.length > 0 && (
                <div className="pt-2 space-y-2.5">
                  <h2 className="text-sm font-bold text-[#0F1D36]">Things to Keep in Mind</h2>
                  <ul className="space-y-2">
                    {product.considerations.map((item, idx) => (
                      <li key={idx} className="flex items-start gap-2.5 text-sm text-[#0F1D36]/70">
                        <Info className="w-4 h-4 text-[#0F1D36]/50 shrink-0 mt-0.5" aria-hidden="true" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>

            <div className="pt-6 border-t border-[#0F1D36]/10 space-y-3">
              <a
                href={product.affiliateUrl}
                target="_blank"
                rel="sponsored nofollow noopener noreferrer"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl bg-[#EA580C] hover:bg-[#C2410C] text-white text-base font-semibold transition-colors shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#EA580C] focus-visible:ring-offset-2"
              >
                <span>Check Price on {product.storeName}</span>
                <ArrowUpRight className="w-5 h-5" aria-hidden="true" />
              </a>
              <p className="text-xs text-[#0F1D36]/60 leading-relaxed">
                Opens {product.storeName} in a new tab so you can check live pricing and stock. We may earn a commission at no extra cost to you.
              </p>
            </div>
          </div>
        </div>
      </div>

      {relatedProducts.length > 0 && (
        <section className="space-y-6">
          <h2 className="font-display text-2xl font-bold text-[#0F1D36]">
            More in {categoryName}
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {relatedProducts.map((rel) => (
              <ProductCard
                key={rel.id}
                product={rel}
                categoryName={categoryName}
                onNavigate={onNavigate}
              />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}

import { useState } from 'react';
import { ArrowLeft } from 'lucide-react';
import { EditorialImage } from '../components/EditorialImage';
import { ProductCard } from '../components/ProductCard';
import { useStore } from '../context/StoreContext';

interface CategoryPageProps {
  slug?: string;
  searchQuery: string;
  onNavigate: (path: string) => void;
}

export function CategoryPage({ slug, searchQuery, onNavigate }: CategoryPageProps) {
  const { catalog } = useStore();
  const [selectedStore, setSelectedStore] = useState<string>('All');

  const activeCategory = slug
    ? catalog.categories.find((c) => c.slug === slug)
    : undefined;

  const getCategoryName = (catSlug: string) =>
    catalog.categories.find((c) => c.slug === catSlug)?.name || catSlug;

  const baseProducts = activeCategory
    ? catalog.products.filter((p) => p.categorySlug === activeCategory.slug)
    : catalog.products;

  const stores = ['All', ...Array.from(new Set(baseProducts.map((p) => p.storeName)))];

  const trimmedQuery = searchQuery.trim().toLowerCase();
  const filteredProducts = baseProducts.filter((p) => {
    const matchesStore = selectedStore === 'All' || p.storeName === selectedStore;
    const matchesSearch =
      !trimmedQuery ||
      p.title.toLowerCase().includes(trimmedQuery) ||
      p.shortDescription.toLowerCase().includes(trimmedQuery) ||
      p.storeName.toLowerCase().includes(trimmedQuery);
    return matchesStore && matchesSearch;
  });

  if (!slug) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14 space-y-12">
        <div className="max-w-2xl">
          <h1 className="font-display text-3xl sm:text-4xl font-bold text-[#0F1D36]">
            All Categories
          </h1>
          <p className="text-base text-[#0F1D36]/70 mt-2 leading-relaxed">
            Explore our core departments—each stocked with carefully vetted everyday essentials.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-7">
          {catalog.categories.map((cat) => {
            const count = catalog.products.filter((p) => p.categorySlug === cat.slug).length;
            return (
              <a
                key={cat.id}
                href={`/category/${cat.slug}`}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate(`/category/${cat.slug}`);
                }}
                className="group bg-white rounded-2xl overflow-hidden shadow-[0_6px_24px_-6px_rgba(15,29,54,0.08)] hover:shadow-[0_14px_32px_-8px_rgba(15,29,54,0.14)] transition-all duration-200 hover:-translate-y-0.5 border border-[#0F1D36]/6 flex flex-col"
              >
                <EditorialImage src={cat.image} alt={cat.name} aspectClass="aspect-[4/3]" />
                <div className="p-6 flex-1 flex flex-col">
                  <div className="text-xs font-medium text-[#0F1D36]/60 mb-1">
                    {count} {count === 1 ? 'pick' : 'picks'}
                  </div>
                  <h2 className="font-display text-2xl font-bold text-[#0F1D36] mb-2">
                    {cat.name}
                  </h2>
                  <p className="text-sm text-[#0F1D36]/75 leading-relaxed flex-1">
                    {cat.description}
                  </p>
                </div>
              </a>
            );
          })}
        </div>
      </div>
    );
  }

  if (!activeCategory) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-16 text-center space-y-4">
        <h1 className="font-display text-3xl font-bold text-[#0F1D36]">Category not found</h1>
        <p className="text-[#0F1D36]/70">
          We could not find that category. Browse all available categories instead.
        </p>
        <button
          type="button"
          onClick={() => onNavigate('/categories')}
          className="px-5 py-2.5 rounded-xl bg-[#EA580C] text-white text-sm font-semibold hover:bg-[#C2410C] transition-colors"
        >
          View All Categories
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 space-y-10">
      <div>
        <a
          href="/categories"
          onClick={(e) => {
            e.preventDefault();
            onNavigate('/categories');
          }}
          className="inline-flex items-center gap-1.5 text-sm font-medium text-[#0F1D36]/70 hover:text-[#0F1D36] mb-6"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>All Categories</span>
        </a>

        <div className="bg-white rounded-3xl overflow-hidden shadow-[0_10px_30px_-10px_rgba(15,29,54,0.08)] border border-[#0F1D36]/8 grid grid-cols-1 lg:grid-cols-12 items-stretch">
          <div className="lg:col-span-5">
            <EditorialImage
              src={activeCategory.image}
              alt={activeCategory.name}
              aspectClass="aspect-[4/3] lg:aspect-auto lg:h-full"
            />
          </div>
          <div className="lg:col-span-7 p-7 sm:p-10 flex flex-col justify-center space-y-3">
            <p className="text-xs font-semibold text-[#EA580C]">Category Collection</p>
            <h1 className="font-display text-3xl sm:text-4xl font-bold text-[#0F1D36]">
              {activeCategory.name}
            </h1>
            <p className="text-base text-[#0F1D36]/75 leading-relaxed max-w-xl">
              {activeCategory.description}
            </p>
          </div>
        </div>
      </div>

      {/* Interactive Store Filter */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex flex-wrap items-center gap-1.5 p-1 bg-[#F2EFE9] rounded-xl">
          {stores.map((store) => (
            <button
              key={store}
              type="button"
              onClick={() => setSelectedStore(store)}
              className={`px-3.5 py-2 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                selectedStore === store
                  ? 'bg-white text-[#0F1D36] shadow-sm'
                  : 'text-[#0F1D36]/70 hover:text-[#0F1D36]'
              }`}
            >
              {store}
            </button>
          ))}
        </div>
        <p className="text-sm text-[#0F1D36]/65 tabular-nums">
          {filteredProducts.length} {filteredProducts.length === 1 ? 'find' : 'finds'}
        </p>
      </div>

      {filteredProducts.length === 0 ? (
        <div className="bg-white rounded-2xl p-10 text-center border border-[#0F1D36]/8">
          <p className="text-base font-medium text-[#0F1D36]">No products match your filter yet.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {filteredProducts.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              categoryName={getCategoryName(product.categorySlug)}
              onNavigate={onNavigate}
            />
          ))}
        </div>
      )}
    </div>
  );
}

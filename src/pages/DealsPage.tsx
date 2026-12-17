import { useState } from 'react';
import { ProductCard } from '../components/ProductCard';
import { useStore } from '../context/StoreContext';
import { ProductSection } from '../types';

interface DealsPageProps {
  searchQuery: string;
  onNavigate: (path: string) => void;
}

const SECTION_TABS: { key: 'all' | ProductSection; label: string }[] = [
  { key: 'all', label: 'All Finds' },
  { key: 'today', label: "Today's Finds" },
  { key: 'trending', label: 'Trending Now' },
  { key: 'new', label: 'New This Week' },
];

export function DealsPage({ searchQuery, onNavigate }: DealsPageProps) {
  const { catalog } = useStore();
  const [sectionFilter, setSectionFilter] = useState<'all' | ProductSection>('all');
  const [categoryFilter, setCategoryFilter] = useState<string>('all');

  const getCategoryName = (slug: string) =>
    catalog.categories.find((c) => c.slug === slug)?.name || slug;

  const trimmed = searchQuery.trim().toLowerCase();
  const products = catalog.products.filter((p) => {
    const matchesSec =
      sectionFilter === 'all' ||
      (sectionFilter === 'today' && (Boolean(p.isDeal) || p.section === 'today')) ||
      (sectionFilter === 'trending' && (Boolean(p.isTrending) || p.section === 'trending')) ||
      (sectionFilter === 'new' && p.section === 'new');
    const matchesCat = categoryFilter === 'all' || p.categorySlug === categoryFilter;
    const matchesSearch =
      !trimmed ||
      p.title.toLowerCase().includes(trimmed) ||
      p.shortDescription.toLowerCase().includes(trimmed) ||
      p.storeName.toLowerCase().includes(trimmed);
    return matchesSec && matchesCat && matchesSearch;
  });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14 space-y-8">
      <div className="max-w-2xl space-y-2">
        <h1 className="font-display text-3xl sm:text-4xl font-bold text-[#0F1D36]">
          Curated Finds &amp; Deals
        </h1>
        <p className="text-base text-[#0F1D36]/70 leading-relaxed">
          Browse every vetted recommendation across Home, Tech, and Gifts. Click &ldquo;Check Price&rdquo; on any item to view current availability and pricing at the retailer.
        </p>
      </div>

      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex flex-wrap items-center gap-1.5 p-1 bg-[#F2EFE9] rounded-xl w-fit">
          {SECTION_TABS.map((tab) => (
            <button
              key={tab.key}
              type="button"
              onClick={() => setSectionFilter(tab.key)}
              className={`px-3.5 py-2 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                sectionFilter === tab.key
                  ? 'bg-white text-[#0F1D36] shadow-sm'
                  : 'text-[#0F1D36]/70 hover:text-[#0F1D36]'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setCategoryFilter('all')}
            className={`px-3.5 py-2 rounded-xl text-xs font-semibold border transition-colors cursor-pointer ${
              categoryFilter === 'all'
                ? 'bg-[#0F1D36] text-white border-[#0F1D36]'
                : 'bg-white text-[#0F1D36]/75 border-[#0F1D36]/12 hover:border-[#0F1D36]/30'
            }`}
          >
            All Categories
          </button>
          {catalog.categories.map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => setCategoryFilter(cat.slug)}
              className={`px-3.5 py-2 rounded-xl text-xs font-semibold border transition-colors cursor-pointer ${
                categoryFilter === cat.slug
                  ? 'bg-[#0F1D36] text-white border-[#0F1D36]'
                  : 'bg-white text-[#0F1D36]/75 border-[#0F1D36]/12 hover:border-[#0F1D36]/30'
              }`}
            >
              {cat.name}
            </button>
          ))}
        </div>
      </div>

      {products.length === 0 ? (
        <div className="bg-white rounded-2xl p-12 text-center border border-[#0F1D36]/8">
          <p className="text-base font-medium text-[#0F1D36]">No matching finds found.</p>
          <p className="text-sm text-[#0F1D36]/65 mt-1">
            Try resetting the section or category filters above.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {products.map((product) => (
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

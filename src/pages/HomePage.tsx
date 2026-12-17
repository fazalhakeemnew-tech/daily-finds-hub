import React, { useState } from 'react';
import { ArrowRight, CheckCircle2, Mail } from 'lucide-react';
import { EditorialImage } from '../components/EditorialImage';
import { ProductCard } from '../components/ProductCard';
import { useStore } from '../context/StoreContext';
import { HERO_IMAGE } from '../data/seedData';
import { ProductSection } from '../types';

interface HomePageProps {
  searchQuery: string;
  onClearSearch: () => void;
  onNavigate: (path: string) => void;
}

const SECTION_META: { key: ProductSection; title: string; subtitle: string }[] = [
  {
    key: 'today',
    title: "Today's Finds",
    subtitle: 'Hand-picked daily essentials chosen for utility, build quality, and long-term value.',
  },
  {
    key: 'trending',
    title: 'Trending Now',
    subtitle: 'Popular home, desk, and gift picks readers are revisiting this week.',
  },
  {
    key: 'new',
    title: 'New This Week',
    subtitle: 'Freshly vetted additions to our catalog across trusted retailers.',
  },
];

export function HomePage({ searchQuery, onClearSearch, onNavigate }: HomePageProps) {
  const { catalog, subscribeNewsletter } = useStore();
  const [emailInput, setEmailInput] = useState('');
  const [signupFeedback, setSignupFeedback] = useState<{ ok: boolean; message: string } | null>(null);

  const getCategoryName = (slug: string) =>
    catalog.categories.find((c) => c.slug === slug)?.name || slug;

  const trimmedQuery = searchQuery.trim().toLowerCase();
  const searchMatches = trimmedQuery
    ? catalog.products.filter(
        (p) =>
          p.title.toLowerCase().includes(trimmedQuery) ||
          p.shortDescription.toLowerCase().includes(trimmedQuery) ||
          p.storeName.toLowerCase().includes(trimmedQuery) ||
          getCategoryName(p.categorySlug).toLowerCase().includes(trimmedQuery)
      )
    : [];

  const handleNewsletterSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const res = await subscribeNewsletter(emailInput);
    setSignupFeedback(res);
    if (res.ok) {
      setEmailInput('');
    }
  };

  return (
    <div>
      {trimmedQuery ? (
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-6">
          <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
            <div>
              <h1 className="font-display text-2xl sm:text-3xl font-bold text-[#0F1D36]">
                Results for &ldquo;{searchQuery}&rdquo;
              </h1>
              <p className="text-sm text-[#0F1D36]/65 mt-1">
                {searchMatches.length} {searchMatches.length === 1 ? 'item' : 'items'} matched
              </p>
            </div>
            <button
              type="button"
              onClick={onClearSearch}
              className="px-4 py-2 text-sm font-medium rounded-xl border border-[#0F1D36]/15 bg-white text-[#0F1D36] hover:bg-[#F2EFE9] transition-colors"
            >
              Clear search
            </button>
          </div>

          {searchMatches.length === 0 ? (
            <div className="bg-white rounded-2xl p-10 text-center border border-[#0F1D36]/8">
              <p className="text-base font-medium text-[#0F1D36]">No matching finds yet.</p>
              <p className="text-sm text-[#0F1D36]/65 mt-1">
                Try searching for kettle, desk, candle, keyboard, or browse our categories below.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
              {searchMatches.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  categoryName={getCategoryName(product.categorySlug)}
                  onNavigate={onNavigate}
                />
              ))}
            </div>
          )}
        </section>
      ) : null}

      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 sm:pt-10 pb-12 sm:pb-16">
        <div className="group relative rounded-2xl sm:rounded-3xl overflow-hidden bg-[#0F1D36] shadow-[0_20px_50px_-15px_rgba(15,29,54,0.22)]">
          <EditorialImage
            src={HERO_IMAGE}
            alt="Curated everyday home and desk essentials on a warm oak tabletop"
            aspectClass="aspect-[4/5] sm:aspect-[16/9] lg:aspect-[21/10] w-full"
            gradientClass="bg-gradient-to-t from-[#0F1D36]/90 via-[#0F1D36]/45 to-[#0F1D36]/15 sm:bg-gradient-to-r sm:from-[#0F1D36]/88 sm:via-[#0F1D36]/52 sm:to-transparent"
          />

          <div className="pointer-events-none absolute inset-0 flex items-end sm:items-center">
            <div className="pointer-events-auto p-6 sm:p-10 lg:p-14 max-w-2xl space-y-4 sm:space-y-5">
              <p className="text-xs sm:text-sm font-medium text-white/85 tracking-wide">
                Daily Finds Hub · Curated Home, Tech, Gifts &amp; Accessories
              </p>
              <h1 className="font-display text-3xl sm:text-5xl lg:text-[3.5rem] font-bold text-white leading-[1.08] tracking-tight">
                Smart picks for everyday life.
              </h1>
              <p className="text-sm sm:text-base text-white/85 leading-relaxed max-w-lg">
                Honest, distraction-free recommendations on practical home goods, reliable tech, and thoughtful gifts—sourced from stores you trust.
              </p>
              <div className="flex flex-wrap items-center gap-4 pt-1">
                <a
                  href="#todays-finds"
                  onClick={(e) => {
                    e.preventDefault();
                    const el = document.getElementById('todays-finds');
                    el?.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#EA580C] hover:bg-[#C2410C] text-white text-sm sm:text-base font-semibold transition-colors shadow-md whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                >
                  <span>Explore Finds</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </a>
                <a
                  href="/blog"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('/blog');
                  }}
                  className="inline-flex items-center px-5 py-3 rounded-xl bg-white/12 hover:bg-white/20 backdrop-blur-sm text-white text-sm font-medium transition-colors whitespace-nowrap shrink-0 border border-white/20"
                >
                  Read Buying Guides
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Categories Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
        <div className="flex items-end justify-between gap-4 mb-7">
          <div>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#0F1D36]">
              Browse by Category
            </h2>
            <p className="text-sm sm:text-base text-[#0F1D36]/70 mt-1">
              Focused departments built around everyday comfort and function.
            </p>
          </div>
          <a
            href="/categories"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('/categories');
            }}
            className="text-sm font-semibold text-[#EA580C] hover:text-[#C2410C] whitespace-nowrap shrink-0 inline-flex items-center gap-1"
          >
            <span>All categories</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </a>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-7">
          {catalog.categories.map((category) => (
            <a
              key={category.id}
              href={`/category/${category.slug}`}
              onClick={(e) => {
                e.preventDefault();
                onNavigate(`/category/${category.slug}`);
              }}
              className="group relative rounded-2xl overflow-hidden bg-white shadow-[0_6px_24px_-6px_rgba(15,29,54,0.08)] hover:shadow-[0_14px_32px_-8px_rgba(15,29,54,0.14)] transition-all duration-200 hover:-translate-y-0.5 border border-[#0F1D36]/6 block"
            >
              <EditorialImage
                src={category.image}
                alt={category.name}
                aspectClass="aspect-[4/3]"
                gradientClass="bg-gradient-to-t from-[#0F1D36]/80 via-[#0F1D36]/20 to-transparent"
              />
              <div className="absolute inset-x-0 bottom-0 p-6 text-white">
                <h3 className="font-display text-2xl font-bold mb-1">{category.name}</h3>
                <p className="text-sm text-white/85 line-clamp-2">{category.description}</p>
              </div>
            </a>
          ))}
        </div>
      </section>

      {/* Product Sections: Today's Finds, Trending Now, New This Week */}
      {SECTION_META.map((sec, idx) => {
        const items = catalog.products.filter((p) => {
          if (sec.key === 'today') return Boolean(p.isDeal) || p.section === 'today';
          if (sec.key === 'trending') return Boolean(p.isTrending) || p.section === 'trending';
          return p.section === 'new';
        });
        if (items.length === 0) return null;
        return (
          <section
            key={sec.key}
            id={idx === 0 ? 'todays-finds' : undefined}
            className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14"
          >
            <div className="flex flex-wrap items-end justify-between gap-4 mb-7">
              <div>
                <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#0F1D36]">
                  {sec.title}
                </h2>
                <p className="text-sm sm:text-base text-[#0F1D36]/70 mt-1 max-w-2xl">
                  {sec.subtitle}
                </p>
              </div>
              <a
                href="/deals"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('/deals');
                }}
                className="text-sm font-semibold text-[#EA580C] hover:text-[#C2410C] whitespace-nowrap shrink-0 inline-flex items-center gap-1"
              >
                <span>View all picks</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </a>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
              {items.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  categoryName={getCategoryName(product.categorySlug)}
                  onNavigate={onNavigate}
                />
              ))}
            </div>
          </section>
        );
      })}

      {/* Latest Buying Guides */}
      <section className="bg-white border-y border-[#0F1D36]/8 py-14 sm:py-16 mt-4">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-end justify-between gap-4 mb-8">
            <div>
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#0F1D36]">
                Latest Buying Guides
              </h2>
              <p className="text-sm sm:text-base text-[#0F1D36]/70 mt-1">
                Clear, honest advice to help you choose once and buy well.
              </p>
            </div>
            <a
              href="/blog"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/blog');
              }}
              className="text-sm font-semibold text-[#EA580C] hover:text-[#C2410C] whitespace-nowrap shrink-0 inline-flex items-center gap-1"
            >
              <span>All guides</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </a>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
            {catalog.posts.slice(0, 3).map((post) => (
              <article
                key={post.id}
                className="group bg-[#FAF8F5] rounded-2xl overflow-hidden border border-[#0F1D36]/8 hover:shadow-[0_12px_28px_-8px_rgba(15,29,54,0.1)] transition-all duration-200 flex flex-col"
              >
                <a
                  href={`/blog/${post.slug}`}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate(`/blog/${post.slug}`);
                  }}
                  className="block"
                >
                  <EditorialImage src={post.image} alt={post.title} aspectClass="aspect-[4/3]" />
                </a>
                <div className="p-6 flex flex-col flex-1">
                  <div className="flex items-center gap-2 text-xs text-[#0F1D36]/60 mb-2">
                    <span>{getCategoryName(post.categorySlug)}</span>
                    <span aria-hidden="true">·</span>
                    <span>{post.readTime}</span>
                  </div>
                  <h3 className="font-display text-lg font-bold text-[#0F1D36] leading-snug mb-2">
                    <a
                      href={`/blog/${post.slug}`}
                      onClick={(e) => {
                        e.preventDefault();
                        onNavigate(`/blog/${post.slug}`);
                      }}
                      className="hover:text-[#EA580C] transition-colors"
                    >
                      {post.title}
                    </a>
                  </h3>
                  <p className="text-sm text-[#0F1D36]/75 leading-relaxed mb-4 flex-1">
                    {post.excerpt}
                  </p>
                  <a
                    href={`/blog/${post.slug}`}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate(`/blog/${post.slug}`);
                    }}
                    className="text-sm font-semibold text-[#0F1D36] hover:text-[#EA580C] inline-flex items-center gap-1 transition-colors"
                  >
                    <span>Read guide</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </a>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Email Signup Box */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-14 sm:pt-16">
        <div className="bg-white rounded-3xl p-8 sm:p-12 shadow-[0_12px_36px_-10px_rgba(15,29,54,0.09)] border border-[#0F1D36]/8 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
          <div className="max-w-xl space-y-2">
            <div className="inline-flex items-center gap-2 text-xs font-semibold text-[#EA580C]">
              <Mail className="w-4 h-4" aria-hidden="true" />
              <span>Weekly Dispatch</span>
            </div>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#0F1D36]">
              Get Friday&rsquo;s smartest finds in your inbox.
            </h2>
            <p className="text-sm sm:text-base text-[#0F1D36]/70">
              One short email each week with three vetted home, tech, or gift picks. Zero spam, unsubscribe anytime.
            </p>
          </div>

          <div className="w-full lg:max-w-md">
            <form onSubmit={handleNewsletterSubmit} className="flex flex-col sm:flex-row gap-3">
              <label htmlFor="newsletter-email" className="sr-only">
                Email address
              </label>
              <input
                id="newsletter-email"
                type="email"
                required
                value={emailInput}
                onChange={(e) => setEmailInput(e.target.value)}
                placeholder="you@example.com"
                className="flex-1 px-4 py-3 rounded-xl bg-[#FAF8F5] border border-[#0F1D36]/15 text-[#0F1D36] text-sm placeholder:text-[#0F1D36]/45 focus:outline-none focus:ring-2 focus:ring-[#EA580C]/40 focus:border-[#EA580C]"
              />
              <button
                type="submit"
                className="px-6 py-3 rounded-xl bg-[#EA580C] hover:bg-[#C2410C] text-white text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                Subscribe
              </button>
            </form>

            {signupFeedback && (
              <p
                role="status"
                className={`mt-3 text-sm flex items-center gap-1.5 ${
                  signupFeedback.ok ? 'text-emerald-700' : 'text-red-600'
                }`}
              >
                {signupFeedback.ok && <CheckCircle2 className="w-4 h-4 shrink-0" />}
                <span>{signupFeedback.message}</span>
              </p>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}

import { useState } from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { EditorialImage } from '../components/EditorialImage';
import { ProductCard } from '../components/ProductCard';
import { useStore } from '../context/StoreContext';

interface BlogPageProps {
  slug?: string;
  onNavigate: (path: string) => void;
}

export function BlogPage({ slug, onNavigate }: BlogPageProps) {
  const { catalog } = useStore();
  const [selectedCategory, setSelectedCategory] = useState<string>('all');

  const getCategoryName = (catSlug: string) =>
    catalog.categories.find((c) => c.slug === catSlug)?.name || catSlug;

  if (slug) {
    const post = catalog.posts.find((p) => p.slug === slug);
    if (!post) {
      return (
        <div className="max-w-3xl mx-auto px-4 py-16 text-center space-y-4">
          <h1 className="font-display text-3xl font-bold text-[#0F1D36]">Guide not found</h1>
          <p className="text-[#0F1D36]/70">Return to our buying guides index to read more articles.</p>
          <button
            type="button"
            onClick={() => onNavigate('/blog')}
            className="px-5 py-2.5 rounded-xl bg-[#EA580C] text-white text-sm font-semibold hover:bg-[#C2410C] transition-colors"
          >
            All Buying Guides
          </button>
        </div>
      );
    }

    const relatedPicks = catalog.products
      .filter((p) => p.categorySlug === post.categorySlug)
      .slice(0, 3);

    return (
      <article className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14 space-y-10">
        <div className="space-y-4">
          <a
            href="/blog"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('/blog');
            }}
            className="inline-flex items-center gap-1.5 text-sm font-medium text-[#0F1D36]/70 hover:text-[#0F1D36]"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Buying Guides</span>
          </a>

          <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-[#0F1D36]/60 pt-2">
            <span>{getCategoryName(post.categorySlug)}</span>
            <span aria-hidden="true">·</span>
            <span>{post.publishedAt}</span>
            <span aria-hidden="true">·</span>
            <span>{post.readTime}</span>
          </div>

          <h1 className="font-display text-3xl sm:text-5xl font-bold text-[#0F1D36] leading-tight">
            {post.title}
          </h1>
          <p className="text-lg text-[#0F1D36]/75 leading-relaxed">{post.excerpt}</p>
        </div>

        <div className="rounded-3xl overflow-hidden shadow-[0_12px_32px_-8px_rgba(15,29,54,0.12)]">
          <EditorialImage
            src={post.image}
            alt={post.title}
            aspectClass="aspect-[16/9]"
          />
        </div>

        <div className="bg-white rounded-3xl p-7 sm:p-10 shadow-[0_6px_24px_-6px_rgba(15,29,54,0.06)] border border-[#0F1D36]/6 space-y-5">
          {post.content.map((para, idx) => (
            <p key={idx} className="text-base sm:text-[17px] text-[#0F1D36]/85 leading-[1.75]">
              {para}
            </p>
          ))}
        </div>

        {relatedPicks.length > 0 && (
          <section className="pt-6 space-y-6">
            <h2 className="font-display text-2xl font-bold text-[#0F1D36]">
              Mentioned &amp; Related {getCategoryName(post.categorySlug)} Picks
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {relatedPicks.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  categoryName={getCategoryName(product.categorySlug)}
                  onNavigate={onNavigate}
                />
              ))}
            </div>
          </section>
        )}
      </article>
    );
  }

  const filteredPosts =
    selectedCategory === 'all'
      ? catalog.posts
      : catalog.posts.filter((p) => p.categorySlug === selectedCategory);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14 space-y-10">
      <div className="max-w-2xl space-y-2">
        <h1 className="font-display text-3xl sm:text-4xl font-bold text-[#0F1D36]">
          Buying Guides &amp; Editorial Notes
        </h1>
        <p className="text-base text-[#0F1D36]/70 leading-relaxed">
          Practical buyer&rsquo;s checklists and straightforward comparisons so you can choose everyday goods with confidence.
        </p>
      </div>

      <div className="flex flex-wrap items-center gap-2">
        <button
          type="button"
          onClick={() => setSelectedCategory('all')}
          className={`px-4 py-2 rounded-xl text-xs font-semibold border transition-colors cursor-pointer ${
            selectedCategory === 'all'
              ? 'bg-[#0F1D36] text-white border-[#0F1D36]'
              : 'bg-white text-[#0F1D36]/75 border-[#0F1D36]/12 hover:border-[#0F1D36]/30'
          }`}
        >
          All Guides
        </button>
        {catalog.categories.map((cat) => (
          <button
            key={cat.id}
            type="button"
            onClick={() => setSelectedCategory(cat.slug)}
            className={`px-4 py-2 rounded-xl text-xs font-semibold border transition-colors cursor-pointer ${
              selectedCategory === cat.slug
                ? 'bg-[#0F1D36] text-white border-[#0F1D36]'
                : 'bg-white text-[#0F1D36]/75 border-[#0F1D36]/12 hover:border-[#0F1D36]/30'
            }`}
          >
            {cat.name}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
        {filteredPosts.map((post) => (
          <article
            key={post.id}
            className="group bg-white rounded-2xl overflow-hidden shadow-[0_6px_24px_-6px_rgba(15,29,54,0.08)] hover:shadow-[0_14px_32px_-8px_rgba(15,29,54,0.14)] transition-all duration-200 border border-[#0F1D36]/6 flex flex-col"
          >
            <a
              href={`/blog/${post.slug}`}
              onClick={(e) => {
                e.preventDefault();
                onNavigate(`/blog/${post.slug}`);
              }}
            >
              <EditorialImage src={post.image} alt={post.title} aspectClass="aspect-[4/3]" />
            </a>
            <div className="p-6 flex flex-col flex-1">
              <div className="flex items-center gap-2 text-xs text-[#0F1D36]/60 mb-2">
                <span>{getCategoryName(post.categorySlug)}</span>
                <span aria-hidden="true">·</span>
                <span>{post.publishedAt}</span>
                <span aria-hidden="true">·</span>
                <span>{post.readTime}</span>
              </div>
              <h2 className="font-display text-xl font-bold text-[#0F1D36] leading-snug mb-2">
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
              </h2>
              <p className="text-sm text-[#0F1D36]/75 leading-relaxed mb-5 flex-1">
                {post.excerpt}
              </p>
              <a
                href={`/blog/${post.slug}`}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate(`/blog/${post.slug}`);
                }}
                className="text-sm font-semibold text-[#EA580C] hover:text-[#C2410C] inline-flex items-center gap-1"
              >
                <span>Read full guide</span>
                <ArrowRight className="w-4 h-4" />
              </a>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}

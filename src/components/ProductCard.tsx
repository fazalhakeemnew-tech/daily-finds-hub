import { ArrowUpRight } from 'lucide-react';
import { Product } from '../types';
import { EditorialImage } from './EditorialImage';

interface ProductCardProps {
  product: Product;
  categoryName: string;
  onNavigate: (path: string) => void;
}

export function ProductCard({ product, categoryName, onNavigate }: ProductCardProps) {
  return (
    <article className="group bg-white rounded-2xl shadow-[0_6px_24px_-6px_rgba(15,29,54,0.08)] hover:shadow-[0_14px_32px_-8px_rgba(15,29,54,0.14)] transition-all duration-200 hover:-translate-y-0.5 flex flex-col overflow-hidden border border-[#0F1D36]/6">
      <a
        href={`/product/${product.id}`}
        onClick={(e) => {
          e.preventDefault();
          onNavigate(`/product/${product.id}`);
        }}
        className="block focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#EA580C]"
      >
        <EditorialImage
          src={product.image}
          alt={product.title}
          aspectClass="aspect-[4/3]"
          className="rounded-t-2xl"
        />
      </a>

      <div className="p-5 sm:p-6 flex flex-col flex-1">
        <div className="flex items-center gap-2 text-xs font-medium text-[#0F1D36]/60 mb-2">
          <span>{categoryName}</span>
          <span aria-hidden="true">·</span>
          <span>{product.storeName}</span>
        </div>

        <h3 className="font-display text-lg font-semibold text-[#0F1D36] leading-snug mb-2">
          <a
            href={`/product/${product.id}`}
            onClick={(e) => {
              e.preventDefault();
              onNavigate(`/product/${product.id}`);
            }}
            className="hover:text-[#EA580C] transition-colors focus-visible:outline-none focus-visible:underline"
          >
            {product.title}
          </a>
        </h3>

        <p className="text-sm text-[#0F1D36]/75 leading-relaxed mb-5 flex-1">
          {product.shortDescription}
        </p>

        <div className="flex items-center justify-between gap-3 pt-4 border-t border-[#0F1D36]/8">
          <a
            href={`/product/${product.id}`}
            onClick={(e) => {
              e.preventDefault();
              onNavigate(`/product/${product.id}`);
            }}
            className="text-sm font-medium text-[#0F1D36]/75 hover:text-[#0F1D36] transition-colors whitespace-nowrap shrink-0"
          >
            Read Notes
          </a>

          <a
            href={product.affiliateUrl}
            target="_blank"
            rel="sponsored nofollow noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#EA580C] hover:bg-[#C2410C] text-white text-sm font-semibold transition-colors whitespace-nowrap shrink-0 shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#EA580C] focus-visible:ring-offset-2"
          >
            <span>Check Price</span>
            <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
          </a>
        </div>
      </div>
    </article>
  );
}

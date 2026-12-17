import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { EditorialImage } from '../components/EditorialImage';
import { HERO_IMAGE } from '../data/seedData';

interface AboutPageProps {
  onNavigate: (path: string) => void;
}

export function AboutPage({ onNavigate }: AboutPageProps) {
  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-16 space-y-14">
      <div className="space-y-4 max-w-3xl">
        <p className="text-xs font-semibold text-[#EA580C]">About Daily Finds Hub</p>
        <h1 className="font-display text-3xl sm:text-5xl font-bold text-[#0F1D36] leading-tight">
          Smart picks for everyday life, without the noise.
        </h1>
        <p className="text-base sm:text-lg text-[#0F1D36]/75 leading-relaxed">
          Daily Finds Hub started with a straightforward goal: make it easier to discover reliable home essentials, thoughtful gifts, and clean desk tech without wading through fake countdown timers or inflated star ratings.
        </p>
      </div>

      <div className="group rounded-3xl overflow-hidden shadow-[0_14px_36px_-10px_rgba(15,29,54,0.12)]">
        <EditorialImage
          src={HERO_IMAGE}
          alt="Curated everyday objects featured at Daily Finds Hub"
          aspectClass="aspect-[16/9]"
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
        <div className="bg-white rounded-2xl p-6 sm:p-7 border border-[#0F1D36]/8 shadow-[0_6px_24px_-6px_rgba(15,29,54,0.06)] space-y-2.5">
          <CheckCircle2 className="w-5 h-5 text-[#EA580C]" aria-hidden="true" />
          <h2 className="font-display text-lg font-bold text-[#0F1D36]">Honest Trade-Offs</h2>
          <p className="text-sm text-[#0F1D36]/75 leading-relaxed">
            Every recommendation highlights both strengths and real-world limitations so you know whether an item fits your space before clicking through.
          </p>
        </div>

        <div className="bg-white rounded-2xl p-6 sm:p-7 border border-[#0F1D36]/8 shadow-[0_6px_24px_-6px_rgba(15,29,54,0.06)] space-y-2.5">
          <CheckCircle2 className="w-5 h-5 text-[#EA580C]" aria-hidden="true" />
          <h2 className="font-display text-lg font-bold text-[#0F1D36]">No Fake Urgency</h2>
          <p className="text-sm text-[#0F1D36]/75 leading-relaxed">
            Retailer pricing changes daily. Instead of showing stale static prices or fabricated flash countdowns, we link straight to trusted stores for live rates.
          </p>
        </div>

        <div className="bg-white rounded-2xl p-6 sm:p-7 border border-[#0F1D36]/8 shadow-[0_6px_24px_-6px_rgba(15,29,54,0.06)] space-y-2.5">
          <CheckCircle2 className="w-5 h-5 text-[#EA580C]" aria-hidden="true" />
          <h2 className="font-display text-lg font-bold text-[#0F1D36]">Reader-First Curation</h2>
          <p className="text-sm text-[#0F1D36]/75 leading-relaxed">
            We earn an affiliate commission only when you choose to purchase through our links—at zero extra cost to you. Transparency always comes first.
          </p>
        </div>
      </div>

      <div className="bg-white rounded-3xl p-8 sm:p-10 border border-[#0F1D36]/8 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
        <div className="space-y-1.5">
          <h2 className="font-display text-2xl font-bold text-[#0F1D36]">
            Want to suggest a product or ask a question?
          </h2>
          <p className="text-sm text-[#0F1D36]/70">
            Reach our editorial desk directly by email or WhatsApp.
          </p>
        </div>
        <div className="flex flex-wrap gap-3">
          <a
            href="/contact"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('/contact');
            }}
            className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#EA580C] hover:bg-[#C2410C] text-white text-sm font-semibold transition-colors whitespace-nowrap shrink-0"
          >
            <span>Contact Us</span>
            <ArrowRight className="w-4 h-4" />
          </a>
          <a
            href="/disclosure"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('/disclosure');
            }}
            className="inline-flex items-center px-5 py-3 rounded-xl bg-[#FAF8F5] hover:bg-[#F2EFE9] text-[#0F1D36] text-sm font-semibold border border-[#0F1D36]/12 transition-colors whitespace-nowrap shrink-0"
          >
            Affiliate Disclosure
          </a>
        </div>
      </div>
    </div>
  );
}

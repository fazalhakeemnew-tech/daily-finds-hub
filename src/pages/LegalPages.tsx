import { useStore } from '../context/StoreContext';

export function PrivacyPolicyPage() {
  const { catalog } = useStore();
  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
      <div className="bg-white rounded-3xl p-8 sm:p-12 border border-[#0F1D36]/8 shadow-[0_6px_24px_-6px_rgba(15,29,54,0.06)] space-y-6">
        <div className="space-y-2 border-b border-[#0F1D36]/10 pb-6">
          <p className="text-xs font-semibold text-[#EA580C]">Legal</p>
          <h1 className="font-display text-3xl sm:text-4xl font-bold text-[#0F1D36]">
            Privacy Policy
          </h1>
          <p className="text-xs text-[#0F1D36]/60">Effective Date: December 2026</p>
        </div>

        <section className="space-y-2.5">
          <h2 className="font-display text-xl font-bold text-[#0F1D36]">1. Information We Collect</h2>
          <p className="text-sm sm:text-base text-[#0F1D36]/80 leading-relaxed">
            Daily Finds Hub collects only the information you voluntarily provide when subscribing to our newsletter or submitting a message through our contact form (such as your name and email address).
          </p>
        </section>

        <section className="space-y-2.5">
          <h2 className="font-display text-xl font-bold text-[#0F1D36]">2. How We Use Information</h2>
          <p className="text-sm sm:text-base text-[#0F1D36]/80 leading-relaxed">
            We use your email address solely to send requested product roundups or respond to your direct inquiries. We never sell, rent, or trade visitor email addresses to third-party marketing lists.
          </p>
        </section>

        <section className="space-y-2.5">
          <h2 className="font-display text-xl font-bold text-[#0F1D36]">3. Outbound Retailer Links &amp; Cookies</h2>
          <p className="text-sm sm:text-base text-[#0F1D36]/80 leading-relaxed">
            When you click a &ldquo;Check Price&rdquo; affiliate link, you are directed to third-party retail websites (such as Amazon, Best Buy, or Target). Those retailers may place cookies in your browser to track qualifying referrals in accordance with their own privacy policies.
          </p>
        </section>

        <section className="space-y-2.5">
          <h2 className="font-display text-xl font-bold text-[#0F1D36]">4. Contact</h2>
          <p className="text-sm sm:text-base text-[#0F1D36]/80 leading-relaxed">
            For privacy questions or data removal requests, email us at{' '}
            <a href={`mailto:${catalog.settings.contactEmail}`} className="text-[#EA580C] underline">
              {catalog.settings.contactEmail}
            </a>
            .
          </p>
        </section>
      </div>
    </div>
  );
}

export function TermsPage() {
  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
      <div className="bg-white rounded-3xl p-8 sm:p-12 border border-[#0F1D36]/8 shadow-[0_6px_24px_-6px_rgba(15,29,54,0.06)] space-y-6">
        <div className="space-y-2 border-b border-[#0F1D36]/10 pb-6">
          <p className="text-xs font-semibold text-[#EA580C]">Legal</p>
          <h1 className="font-display text-3xl sm:text-4xl font-bold text-[#0F1D36]">
            Terms of Use
          </h1>
          <p className="text-xs text-[#0F1D36]/60">Effective Date: December 2026</p>
        </div>

        <section className="space-y-2.5">
          <h2 className="font-display text-xl font-bold text-[#0F1D36]">1. Editorial Information Only</h2>
          <p className="text-sm sm:text-base text-[#0F1D36]/80 leading-relaxed">
            All descriptions, buying guides, and product highlights published on Daily Finds Hub are provided for general informational purposes. Product specifications, availability, and prices are controlled exclusively by the destination retailer.
          </p>
        </section>

        <section className="space-y-2.5">
          <h2 className="font-display text-xl font-bold text-[#0F1D36]">2. Third-Party Stores</h2>
          <p className="text-sm sm:text-base text-[#0F1D36]/80 leading-relaxed">
            Daily Finds Hub does not directly sell, ship, or fulfill products. Purchases made after clicking an affiliate link are governed by the respective retailer&rsquo;s terms of sale, warranty, and return policies.
          </p>
        </section>

        <section className="space-y-2.5">
          <h2 className="font-display text-xl font-bold text-[#0F1D36]">3. Intellectual Property</h2>
          <p className="text-sm sm:text-base text-[#0F1D36]/80 leading-relaxed">
            Original editorial copy, buying guides, and site design belong to Daily Finds Hub. Third-party brand names and product marks remain the property of their respective owners.
          </p>
        </section>
      </div>
    </div>
  );
}

export function AffiliateDisclosurePage() {
  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
      <div className="bg-white rounded-3xl p-8 sm:p-12 border border-[#0F1D36]/8 shadow-[0_6px_24px_-6px_rgba(15,29,54,0.06)] space-y-6">
        <div className="space-y-2 border-b border-[#0F1D36]/10 pb-6">
          <p className="text-xs font-semibold text-[#EA580C]">Transparency</p>
          <h1 className="font-display text-3xl sm:text-4xl font-bold text-[#0F1D36]">
            Affiliate Disclosure
          </h1>
        </div>

        <p className="text-base font-semibold text-[#0F1D36] leading-relaxed bg-[#FAF8F5] p-5 rounded-2xl border border-[#0F1D36]/8">
          We may earn a commission from links on this site. As an Amazon Associate I earn from qualifying purchases.
        </p>

        <section className="space-y-2.5">
          <h2 className="font-display text-xl font-bold text-[#0F1D36]">How Affiliate Links Work</h2>
          <p className="text-sm sm:text-base text-[#0F1D36]/80 leading-relaxed">
            When you click a &ldquo;Check Price&rdquo; button on Daily Finds Hub, the link directs you to a merchant partner such as Amazon, Best Buy, or Target with our referral tag attached (`rel=&quot;sponsored nofollow&quot;`). If you complete a qualifying purchase, the store pays us a small referral commission.
          </p>
        </section>

        <section className="space-y-2.5">
          <h2 className="font-display text-xl font-bold text-[#0F1D36]">No Added Cost to You</h2>
          <p className="text-sm sm:text-base text-[#0F1D36]/80 leading-relaxed">
            Using our links never increases the price you pay. Commissions help fund independent research, photography, and maintenance of this site without intrusive banner ads or sponsored popups.
          </p>
        </section>

        <section className="space-y-2.5">
          <h2 className="font-display text-xl font-bold text-[#0F1D36]">Editorial Independence</h2>
          <p className="text-sm sm:text-base text-[#0F1D36]/80 leading-relaxed">
            We do not publish fixed misleading prices, fabricated star ratings, or fake countdown timers. Every product card links directly to the retailer so you always see accurate, up-to-date pricing and stock status.
          </p>
        </section>
      </div>
    </div>
  );
}

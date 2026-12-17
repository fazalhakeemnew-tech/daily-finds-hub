import React from 'react';
import { useStore } from '../context/StoreContext';
import { formatPhoneTargets } from '../pages/ContactPage';

interface FooterProps {
  onNavigate: (path: string) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  const { catalog, isAdminAuthenticated, signInWithGoogle, signOutAdmin } = useStore();
  const phoneTargets = formatPhoneTargets(catalog.settings.whatsappNumber);

  const handleLink = (e: React.MouseEvent, path: string) => {
    e.preventDefault();
    onNavigate(path);
  };

  const handleOwnerSignIn = async (e: React.MouseEvent) => {
    e.preventDefault();
    const res = await signInWithGoogle();
    if (res.ok) {
      onNavigate('/admin');
    }
  };

  return (
    <footer className="bg-[#0F1D36] text-white mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-white/12">
          <div className="md:col-span-5 space-y-3">
            <a
              href="/"
              onClick={(e) => handleLink(e, '/')}
              className="font-display text-xl font-bold tracking-tight text-white inline-block"
            >
              Daily Finds Hub
            </a>
            <p className="text-sm text-white/75 max-w-sm leading-relaxed">
              Smart picks for everyday life. Thoughtfully researched home goods, practical tech, and enduring gifts with zero clutter or hype.
            </p>
            <div className="pt-2 space-y-1.5 text-xs text-white/75">
              <div>
                <a
                  href={catalog.settings.websiteUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white underline underline-offset-2 break-all"
                >
                  {catalog.settings.websiteUrl.replace(/^https?:\/\//, '')}
                </a>
              </div>
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                <a
                  href={`mailto:${catalog.settings.contactEmail}`}
                  className="hover:text-white transition-colors"
                >
                  {catalog.settings.contactEmail}
                </a>
                <span aria-hidden="true">·</span>
                <a href={phoneTargets.telHref} className="hover:text-white transition-colors tabular-nums">
                  Call: {phoneTargets.display}
                </a>
                <span aria-hidden="true">·</span>
                <a
                  href={phoneTargets.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white transition-colors"
                >
                  WhatsApp
                </a>
              </div>
            </div>
          </div>

          <div className="md:col-span-2 space-y-3">
            <h3 className="text-sm font-semibold text-white">Explore</h3>
            <ul className="space-y-2 text-sm text-white/70">
              <li>
                <a href="/" onClick={(e) => handleLink(e, '/')} className="hover:text-white transition-colors">
                  Home
                </a>
              </li>
              <li>
                <a href="/categories" onClick={(e) => handleLink(e, '/categories')} className="hover:text-white transition-colors">
                  Categories
                </a>
              </li>
              <li>
                <a href="/deals" onClick={(e) => handleLink(e, '/deals')} className="hover:text-white transition-colors">
                  Deals &amp; Finds
                </a>
              </li>
              <li>
                <a href="/category/accessories" onClick={(e) => handleLink(e, '/category/accessories')} className="hover:text-white transition-colors">
                  Accessories
                </a>
              </li>
              <li>
                <a href="/blog" onClick={(e) => handleLink(e, '/blog')} className="hover:text-white transition-colors">
                  Buying Guides
                </a>
              </li>
            </ul>
          </div>

          <div className="md:col-span-2 space-y-3">
            <h3 className="text-sm font-semibold text-white">Company</h3>
            <ul className="space-y-2 text-sm text-white/70">
              <li>
                <a href="/about" onClick={(e) => handleLink(e, '/about')} className="hover:text-white transition-colors">
                  About Us
                </a>
              </li>
              <li>
                <a href="/contact" onClick={(e) => handleLink(e, '/contact')} className="hover:text-white transition-colors">
                  Contact
                </a>
              </li>
            </ul>
          </div>

          <div className="md:col-span-3 space-y-3">
            <h3 className="text-sm font-semibold text-white">Legal &amp; Disclosure</h3>
            <ul className="space-y-2 text-sm text-white/70">
              <li>
                <a href="/disclosure" onClick={(e) => handleLink(e, '/disclosure')} className="hover:text-white transition-colors">
                  Affiliate Disclosure
                </a>
              </li>
              <li>
                <a href="/privacy" onClick={(e) => handleLink(e, '/privacy')} className="hover:text-white transition-colors">
                  Privacy Policy
                </a>
              </li>
              <li>
                <a href="/terms" onClick={(e) => handleLink(e, '/terms')} className="hover:text-white transition-colors">
                  Terms of Use
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 flex flex-col md:flex-row md:items-center justify-between gap-4 text-xs text-white/75 leading-relaxed">
          <p className="font-medium text-white/90">
            We may earn a commission from links on this site. As an Amazon Associate I earn from qualifying purchases.
          </p>
          <div className="flex items-center gap-3 whitespace-nowrap shrink-0 text-white/60">
            <span>© {new Date().getFullYear()} Daily Finds Hub</span>
            <span aria-hidden="true">·</span>
            {isAdminAuthenticated ? (
              <>
                <a
                  href="/admin"
                  onClick={(e) => handleLink(e, '/admin')}
                  className="text-white/80 hover:text-white underline underline-offset-2"
                >
                  Admin
                </a>
                <span aria-hidden="true">·</span>
                <button
                  type="button"
                  onClick={() => void signOutAdmin()}
                  className="text-white/70 hover:text-white underline underline-offset-2 cursor-pointer"
                >
                  Sign out
                </button>
              </>
            ) : (
              <button
                type="button"
                onClick={handleOwnerSignIn}
                className="text-white/65 hover:text-white underline underline-offset-2 cursor-pointer"
              >
                Sign in
              </button>
            )}
          </div>
        </div>
      </div>
    </footer>
  );
}

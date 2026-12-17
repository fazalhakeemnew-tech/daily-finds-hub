import React, { useEffect, useRef, useState } from 'react';
import { ChevronDown, Mail, Menu, MessageCircle, Plus, Search, X } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { formatPhoneTargets } from '../pages/ContactPage';

interface HeaderProps {
  currentPath: string;
  searchQuery: string;
  onSearchChange: (q: string) => void;
  onNavigate: (path: string) => void;
  onOpenAddProduct: () => void;
}

const PRIMARY_LINKS = [
  { label: 'Home', path: '/' },
  { label: 'Deals', path: '/deals' },
  { label: 'Accessories', path: '/category/accessories' },
  { label: 'Blog', path: '/blog' },
  { label: 'About', path: '/about' },
  { label: 'Contact', path: '/contact' },
];

export function Header({
  currentPath,
  searchQuery,
  onSearchChange,
  onNavigate,
  onOpenAddProduct,
}: HeaderProps) {
  const { catalog, isAdminAuthenticated } = useStore();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [categoriesOpen, setCategoriesOpen] = useState(false);
  const [mobileCatsOpen, setMobileCatsOpen] = useState(false);
  const [desktopSearchOpen, setDesktopSearchOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const phoneTargets = formatPhoneTargets(catalog.settings.whatsappNumber);
  const contactEmail = catalog.settings.contactEmail || 'fazalhakeemnew@gmail.com';

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setCategoriesOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleLinkClick = (e: React.MouseEvent, path: string) => {
    e.preventDefault();
    setMobileOpen(false);
    setCategoriesOpen(false);
    onNavigate(path);
  };

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setMobileOpen(false);
    if (currentPath !== '/deals' && !currentPath.startsWith('/category')) {
      onNavigate('/deals');
    }
  };

  const isCategoriesActive =
    currentPath === '/categories' ||
    (currentPath.startsWith('/category/') && currentPath !== '/category/accessories');

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-[#0F1D36]/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-2 xl:gap-5">
        <a
          href="/"
          onClick={(e) => handleLinkClick(e, '/')}
          className="font-display text-lg sm:text-xl font-bold tracking-tight text-[#0F1D36] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#EA580C] rounded-md px-1"
        >
          Daily Finds Hub
        </a>

        {/* Desktop Navigation */}
        <nav
          aria-label="Primary navigation"
          className="hidden lg:flex items-center gap-4 xl:gap-5 text-sm font-medium text-[#0F1D36]/80"
        >
          <a
            href="/"
            onClick={(e) => handleLinkClick(e, '/')}
            className={`whitespace-nowrap shrink-0 py-1 transition-colors hover:text-[#0F1D36] rounded ${
              currentPath === '/'
                ? 'text-[#0F1D36] font-semibold underline underline-offset-8 decoration-2 decoration-[#EA580C]'
                : ''
            }`}
          >
            Home
          </a>

          {/* Categories Dropdown */}
          <div
            ref={dropdownRef}
            className="relative"
            onMouseEnter={() => setCategoriesOpen(true)}
            onMouseLeave={() => setCategoriesOpen(false)}
          >
            <button
              type="button"
              onClick={() => setCategoriesOpen((prev) => !prev)}
              aria-expanded={categoriesOpen}
              aria-haspopup="true"
              className={`inline-flex items-center gap-1 whitespace-nowrap shrink-0 py-1 transition-colors hover:text-[#0F1D36] cursor-pointer rounded ${
                isCategoriesActive
                  ? 'text-[#0F1D36] font-semibold underline underline-offset-8 decoration-2 decoration-[#EA580C]'
                  : ''
              }`}
            >
              <span>Categories</span>
              <ChevronDown
                className={`w-3.5 h-3.5 transition-transform duration-200 ${
                  categoriesOpen ? 'rotate-180' : ''
                }`}
                aria-hidden="true"
              />
            </button>

            {categoriesOpen && (
              <div className="absolute left-0 top-full pt-2 w-52 z-50">
                <div className="bg-white rounded-2xl shadow-[0_14px_34px_-8px_rgba(15,29,54,0.16)] border border-[#0F1D36]/10 py-2">
                  {catalog.categories.map((cat) => {
                    const catPath = `/category/${cat.slug}`;
                    const active = currentPath === catPath;
                    return (
                      <a
                        key={cat.id}
                        href={catPath}
                        onClick={(e) => handleLinkClick(e, catPath)}
                        className={`block px-4 py-2.5 text-sm transition-colors ${
                          active
                            ? 'bg-[#FAF8F5] text-[#EA580C] font-semibold'
                            : 'text-[#0F1D36]/85 hover:bg-[#FAF8F5] hover:text-[#0F1D36]'
                        }`}
                      >
                        {cat.name}
                      </a>
                    );
                  })}
                  <div className="my-1.5 border-t border-[#0F1D36]/8" />
                  <a
                    href="/categories"
                    onClick={(e) => handleLinkClick(e, '/categories')}
                    className="block px-4 py-2 text-xs font-semibold text-[#EA580C] hover:bg-[#FAF8F5] transition-colors"
                  >
                    All Categories
                  </a>
                </div>
              </div>
            )}
          </div>

          {PRIMARY_LINKS.filter((item) => item.label !== 'Home').map((item) => {
            const isActive =
              currentPath === item.path ||
              currentPath.startsWith(item.path + '/') ||
              (item.path === '/category/accessories' && currentPath === '/accessories');
            return (
              <a
                key={item.path}
                href={item.path}
                onClick={(e) => handleLinkClick(e, item.path)}
                className={`whitespace-nowrap shrink-0 py-1 transition-colors hover:text-[#0F1D36] rounded ${
                  isActive
                    ? 'text-[#0F1D36] font-semibold underline underline-offset-8 decoration-2 decoration-[#EA580C]'
                    : ''
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        {/* Right Actions */}
        <div className="flex items-center gap-2 shrink-0">
          {/* Owner-only Add Product button (never shown to visitors) */}
          {isAdminAuthenticated && (
            <button
              type="button"
              onClick={onOpenAddProduct}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-[#EA580C] hover:bg-[#C2410C] text-white text-xs font-semibold transition-colors shadow-sm whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Add Product</span>
            </button>
          )}

          {/* Desktop search toggle or compact bar */}
          <div className="hidden lg:flex items-center">
            {desktopSearchOpen ? (
              <form onSubmit={handleSearchSubmit} className="flex items-center relative">
                <Search
                  aria-hidden="true"
                  className="w-4 h-4 text-[#0F1D36]/45 absolute left-3 pointer-events-none"
                />
                <input
                  type="search"
                  autoFocus
                  value={searchQuery}
                  onChange={(e) => onSearchChange(e.target.value)}
                  placeholder="Search finds..."
                  aria-label="Search curated products"
                  className="w-36 xl:w-44 pl-9 pr-7 py-2 text-xs bg-[#FAF8F5] border border-[#0F1D36]/15 rounded-xl text-[#0F1D36] placeholder:text-[#0F1D36]/45 focus:outline-none focus:ring-2 focus:ring-[#EA580C]/40"
                />
                <button
                  type="button"
                  aria-label="Close search"
                  onClick={() => {
                    onSearchChange('');
                    setDesktopSearchOpen(false);
                  }}
                  className="absolute right-2 text-[#0F1D36]/50 hover:text-[#0F1D36] cursor-pointer"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              </form>
            ) : (
              <button
                type="button"
                onClick={() => setDesktopSearchOpen(true)}
                aria-label="Search finds"
                className="inline-flex items-center justify-center w-9 h-9 rounded-xl bg-[#FAF8F5] hover:bg-[#F2EFE9] border border-[#0F1D36]/10 text-[#0F1D36] transition-colors cursor-pointer"
              >
                <Search className="w-4 h-4" aria-hidden="true" />
              </button>
            )}
          </div>

          {/* Email Icon */}
          <a
            href={`mailto:${contactEmail}`}
            aria-label={`Email ${contactEmail}`}
            title={`Email: ${contactEmail}`}
            className="hidden sm:inline-flex items-center justify-center w-9 h-9 rounded-xl bg-[#FAF8F5] hover:bg-[#F2EFE9] border border-[#0F1D36]/12 text-[#0F1D36] transition-colors shrink-0"
          >
            <Mail className="w-4 h-4" aria-hidden="true" />
          </a>

          {/* WhatsApp Icon (always visible on mobile) + Button (desktop) */}
          <a
            href={phoneTargets.whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Chat on WhatsApp (${phoneTargets.display})`}
            title={`WhatsApp: ${phoneTargets.display}`}
            className="inline-flex items-center justify-center gap-1.5 w-10 h-10 lg:w-auto lg:px-3.5 lg:py-2 rounded-xl bg-[#16A34A] hover:bg-[#15803D] text-white text-xs font-semibold transition-colors shadow-sm whitespace-nowrap shrink-0"
          >
            <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span className="hidden lg:inline">WhatsApp</span>
          </a>

          {/* Mobile Hamburger Toggle */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-xl border border-[#0F1D36]/12 text-[#0F1D36] hover:bg-[#FAF8F5] transition-colors cursor-pointer"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Hamburger Menu */}
      {mobileOpen && (
        <div className="lg:hidden border-t border-[#0F1D36]/10 bg-white px-4 py-4 space-y-4 shadow-lg max-h-[82vh] overflow-y-auto">
          <form onSubmit={handleSearchSubmit} className="relative">
            <Search
              aria-hidden="true"
              className="w-4 h-4 text-[#0F1D36]/45 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
            />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder="Search finds..."
              aria-label="Search curated products"
              className="w-full pl-9 pr-3 py-2.5 text-sm bg-[#FAF8F5] border border-[#0F1D36]/12 rounded-xl text-[#0F1D36] placeholder:text-[#0F1D36]/45 focus:outline-none focus:ring-2 focus:ring-[#EA580C]/40"
            />
          </form>

          <nav aria-label="Mobile navigation" className="space-y-1.5">
            <a
              href="/"
              onClick={(e) => handleLinkClick(e, '/')}
              className={`block px-3.5 py-2.5 rounded-xl text-sm font-medium transition-colors ${
                currentPath === '/'
                  ? 'bg-[#0F1D36] text-white'
                  : 'bg-[#FAF8F5] text-[#0F1D36] hover:bg-[#F2EFE9]'
              }`}
            >
              Home
            </a>

            <div className="rounded-xl bg-[#FAF8F5] overflow-hidden">
              <button
                type="button"
                onClick={() => setMobileCatsOpen((prev) => !prev)}
                aria-expanded={mobileCatsOpen}
                className="w-full flex items-center justify-between px-3.5 py-2.5 text-sm font-medium text-[#0F1D36] hover:bg-[#F2EFE9] transition-colors cursor-pointer"
              >
                <span>Categories</span>
                <ChevronDown
                  className={`w-4 h-4 transition-transform duration-200 ${
                    mobileCatsOpen ? 'rotate-180' : ''
                  }`}
                />
              </button>
              {mobileCatsOpen && (
                <div className="px-2 pb-2 space-y-1">
                  {catalog.categories.map((cat) => {
                    const catPath = `/category/${cat.slug}`;
                    return (
                      <a
                        key={cat.id}
                        href={catPath}
                        onClick={(e) => handleLinkClick(e, catPath)}
                        className={`block px-3 py-2 rounded-lg text-sm transition-colors ${
                          currentPath === catPath
                            ? 'bg-[#0F1D36] text-white font-semibold'
                            : 'text-[#0F1D36]/80 hover:bg-white'
                        }`}
                      >
                        {cat.name}
                      </a>
                    );
                  })}
                  <a
                    href="/categories"
                    onClick={(e) => handleLinkClick(e, '/categories')}
                    className="block px-3 py-2 rounded-lg text-xs font-semibold text-[#EA580C] hover:bg-white"
                  >
                    All Categories
                  </a>
                </div>
              )}
            </div>

            {PRIMARY_LINKS.filter((item) => item.label !== 'Home').map((item) => {
              const isActive =
                currentPath === item.path ||
                currentPath.startsWith(item.path + '/') ||
                (item.path === '/category/accessories' && currentPath === '/accessories');
              return (
                <a
                  key={item.path}
                  href={item.path}
                  onClick={(e) => handleLinkClick(e, item.path)}
                  className={`block px-3.5 py-2.5 rounded-xl text-sm font-medium transition-colors ${
                    isActive
                      ? 'bg-[#0F1D36] text-white'
                      : 'bg-[#FAF8F5] text-[#0F1D36] hover:bg-[#F2EFE9]'
                  }`}
                >
                  {item.label}
                </a>
              );
            })}

            {/* Owner-only Admin link in mobile menu (never shown to visitors) */}
            {isAdminAuthenticated && (
              <a
                href="/admin"
                onClick={(e) => handleLinkClick(e, '/admin')}
                className={`block px-3.5 py-2.5 rounded-xl text-sm font-semibold transition-colors ${
                  currentPath === '/admin'
                    ? 'bg-[#EA580C] text-white'
                    : 'bg-[#EA580C]/10 text-[#EA580C] hover:bg-[#EA580C]/15'
                }`}
              >
                Admin
              </a>
            )}
          </nav>

          <div className="pt-2 border-t border-[#0F1D36]/10 flex items-center gap-2.5">
            <a
              href={`mailto:${contactEmail}`}
              className="flex-1 inline-flex items-center justify-center gap-2 px-3.5 py-2.5 rounded-xl bg-[#FAF8F5] border border-[#0F1D36]/12 text-[#0F1D36] text-xs font-semibold"
            >
              <Mail className="w-4 h-4" />
              <span>Email Us</span>
            </a>
            <a
              href={phoneTargets.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 inline-flex items-center justify-center gap-2 px-3.5 py-2.5 rounded-xl bg-[#16A34A] text-white text-xs font-semibold"
            >
              <MessageCircle className="w-4 h-4" />
              <span>WhatsApp</span>
            </a>
          </div>
        </div>
      )}
    </header>
  );
}

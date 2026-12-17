import React, { useState } from 'react';
import {
  AlertCircle,
  CheckCircle2,
  Download,
  Edit3,
  ImagePlus,
  Lock,
  LogOut,
  Plus,
  RotateCcw,
  Trash2,
  Upload,
} from 'lucide-react';
import { EditorialImage } from '../components/EditorialImage';
import { ProductFormModal } from '../components/ProductFormModal';
import { useStore } from '../context/StoreContext';
import { ADMIN_EMAIL } from '../firebase';
import { BlogPost, Category, Product } from '../types';

type AdminTab = 'products' | 'categories' | 'posts' | 'settings';

export function AdminPage() {
  const {
    catalog,
    subscribers,
    messages,
    authReady,
    adminEmailSession,
    isAdminAuthenticated,
    authError,
    signInWithGoogle,
    signOutAdmin,
    uploadImageFile,
    deleteProduct,
    addCategory,
    updateCategory,
    deleteCategory,
    addPost,
    updatePost,
    deletePost,
    updateSettings,
    importCatalogJson,
    resetToDefaultCatalog,
  } = useStore();

  const [activeTab, setActiveTab] = useState<AdminTab>('products');
  const [statusNotice, setStatusNotice] = useState<{ ok: boolean; text: string } | null>(null);
  const [signingIn, setSigningIn] = useState(false);

  // Add / Edit Product Modal
  const [productModalOpen, setProductModalOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);

  // Confirm-before-delete IDs
  const [confirmDeleteProductId, setConfirmDeleteProductId] = useState<string | null>(null);
  const [confirmDeleteCategoryId, setConfirmDeleteCategoryId] = useState<string | null>(null);
  const [confirmDeletePostId, setConfirmDeletePostId] = useState<string | null>(null);

  // Category Form State
  const [editingCategoryId, setEditingCategoryId] = useState<string | null>(null);
  const [cName, setCName] = useState('');
  const [cSlug, setCSlug] = useState('');
  const [cDesc, setCDesc] = useState('');
  const [cImage, setCImage] = useState('/src/assets/images/category_home_1797494327670.jpg');

  // Blog Post Form State
  const [editingPostId, setEditingPostId] = useState<string | null>(null);
  const [bTitle, setBTitle] = useState('');
  const [bSlug, setBSlug] = useState('');
  const [bExcerpt, setBExcerpt] = useState('');
  const [bContent, setBContent] = useState('');
  const [bCategory, setBCategory] = useState(catalog.categories[0]?.slug || 'home');
  const [bReadTime, setBReadTime] = useState('4 min read');
  const [bImage, setBImage] = useState('/src/assets/images/product_desk_organizer_1797494327774.jpg');

  // Settings State
  const [sWhatsapp, setSWhatsapp] = useState(catalog.settings.whatsappNumber);
  const [sContactEmail, setSContactEmail] = useState(catalog.settings.contactEmail);
  const [sWebsiteUrl, setSWebsiteUrl] = useState(catalog.settings.websiteUrl);
  const [sCloudName, setSCloudName] = useState(catalog.settings.cloudinaryCloudName || '');
  const [sCloudPreset, setSCloudPreset] = useState(catalog.settings.cloudinaryUploadPreset || '');

  const flashNotice = (text: string, ok = true) => {
    setStatusNotice({ ok, text });
    window.setTimeout(() => setStatusNotice(null), 4500);
  };

  const handleGoogleSignIn = async () => {
    setSigningIn(true);
    await signInWithGoogle();
    setSigningIn(false);
  };

  if (!authReady) {
    return (
      <div className="max-w-md mx-auto px-4 py-20 text-center text-sm text-[#0F1D36]/70">
        Checking sign-in status...
      </div>
    );
  }

  if (!isAdminAuthenticated) {
    return (
      <div className="max-w-md mx-auto px-4 py-16 sm:py-24">
        <div className="bg-white rounded-3xl p-8 sm:p-10 shadow-[0_14px_40px_-12px_rgba(15,29,54,0.12)] border border-[#0F1D36]/8 space-y-6">
          <div className="w-12 h-12 rounded-2xl bg-[#0F1D36] text-white flex items-center justify-center">
            <Lock className="w-5 h-5" aria-hidden="true" />
          </div>

          <div className="space-y-2">
            <h1 className="font-display text-2xl font-bold text-[#0F1D36]">
              Owner Sign In
            </h1>
            <p className="text-sm text-[#0F1D36]/70 leading-relaxed">
              Sign in with your authorized Google account ({ADMIN_EMAIL}) to add, edit, or delete products in Firestore.
            </p>
          </div>

          {authError && (
            <div
              role="alert"
              className="p-3.5 rounded-xl bg-red-50 border border-red-200 text-red-700 text-xs font-medium flex items-start gap-2"
            >
              <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
              <span>{authError}</span>
            </div>
          )}

          <button
            type="button"
            disabled={signingIn}
            onClick={handleGoogleSignIn}
            className="w-full inline-flex items-center justify-center gap-2.5 py-3.5 px-5 rounded-xl bg-[#EA580C] hover:bg-[#C2410C] disabled:opacity-60 text-white text-sm font-semibold transition-colors shadow-sm cursor-pointer"
          >
            <span>{signingIn ? 'Signing in...' : 'Sign in with Google'}</span>
          </button>
        </div>
      </div>
    );
  }

  const handleImageUpload = async (
    e: React.ChangeEvent<HTMLInputElement>,
    setter: (val: string) => void
  ) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const res = await uploadImageFile(file);
    if (res.ok && res.url) {
      setter(res.url);
      flashNotice('Image uploaded.');
    } else {
      flashNotice(res.error || 'Could not upload image.', false);
    }
  };

  const resetCategoryForm = () => {
    setEditingCategoryId(null);
    setCName('');
    setCSlug('');
    setCDesc('');
    setCImage('/src/assets/images/category_home_1797494327670.jpg');
  };

  const handleCategorySubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const cleanSlug =
      cSlug.trim().toLowerCase().replace(/[^a-z0-9-]+/g, '-') ||
      cName.trim().toLowerCase().replace(/[^a-z0-9]+/g, '-');

    if (editingCategoryId) {
      const existing = catalog.categories.find((c) => c.id === editingCategoryId);
      if (existing) {
        const res = await updateCategory({
          ...existing,
          name: cName.trim(),
          slug: cleanSlug,
          description: cDesc.trim(),
          image: cImage.trim(),
        });
        flashNotice(res.ok ? 'Category updated.' : res.error || 'Update failed.', res.ok);
      }
    } else {
      const res = await addCategory({
        name: cName.trim(),
        slug: cleanSlug,
        description: cDesc.trim(),
        image: cImage.trim(),
      });
      flashNotice(res.ok ? 'Category added.' : res.error || 'Add failed.', res.ok);
    }
    resetCategoryForm();
  };

  const startEditCategory = (c: Category) => {
    setEditingCategoryId(c.id);
    setCName(c.name);
    setCSlug(c.slug);
    setCDesc(c.description);
    setCImage(c.image);
  };

  const resetPostForm = () => {
    setEditingPostId(null);
    setBTitle('');
    setBSlug('');
    setBExcerpt('');
    setBContent('');
    setBCategory(catalog.categories[0]?.slug || 'home');
    setBReadTime('4 min read');
    setBImage('/src/assets/images/product_desk_organizer_1797494327774.jpg');
  };

  const handlePostSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const cleanSlug =
      bSlug.trim().toLowerCase().replace(/[^a-z0-9-]+/g, '-') ||
      bTitle.trim().toLowerCase().replace(/[^a-z0-9]+/g, '-');
    const paragraphs = bContent
      .split('\n\n')
      .map((p) => p.trim())
      .filter(Boolean);

    if (editingPostId) {
      const existing = catalog.posts.find((p) => p.id === editingPostId);
      if (existing) {
        const res = await updatePost({
          ...existing,
          title: bTitle.trim(),
          slug: cleanSlug,
          excerpt: bExcerpt.trim(),
          content: paragraphs.length > 0 ? paragraphs : [bExcerpt.trim()],
          categorySlug: bCategory,
          readTime: bReadTime.trim(),
          image: bImage.trim(),
        });
        flashNotice(res.ok ? 'Buying guide updated.' : res.error || 'Update failed.', res.ok);
      }
    } else {
      const res = await addPost({
        title: bTitle.trim(),
        slug: cleanSlug,
        excerpt: bExcerpt.trim(),
        content: paragraphs.length > 0 ? paragraphs : [bExcerpt.trim()],
        categorySlug: bCategory,
        readTime: bReadTime.trim() || '4 min read',
        publishedAt: new Date().toLocaleDateString('en-US', {
          month: 'long',
          day: 'numeric',
          year: 'numeric',
        }),
        image: bImage.trim(),
      });
      flashNotice(res.ok ? 'Buying guide published.' : res.error || 'Publish failed.', res.ok);
    }
    resetPostForm();
  };

  const startEditPost = (post: BlogPost) => {
    setEditingPostId(post.id);
    setBTitle(post.title);
    setBSlug(post.slug);
    setBExcerpt(post.excerpt);
    setBContent(post.content.join('\n\n'));
    setBCategory(post.categorySlug);
    setBReadTime(post.readTime);
    setBImage(post.image);
  };

  const handleExportBackup = () => {
    const blob = new Blob([JSON.stringify(catalog, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `daily-finds-hub-backup-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleImportBackup = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = async () => {
      const res = await importCatalogJson(String(reader.result));
      flashNotice(
        res.ok ? 'Backup imported to Firestore.' : res.error || 'Import failed.',
        res.ok
      );
    };
    reader.readAsText(file);
  };

  const handleSettingsSave = async (e: React.FormEvent) => {
    e.preventDefault();
    const res = await updateSettings({
      adminEmail: ADMIN_EMAIL,
      whatsappNumber: sWhatsapp.trim(),
      contactEmail: sContactEmail.trim(),
      websiteUrl: sWebsiteUrl.trim(),
      cloudinaryCloudName: sCloudName.trim(),
      cloudinaryUploadPreset: sCloudPreset.trim(),
    });
    flashNotice(res.ok ? 'Site settings saved to Firestore.' : res.error || 'Save failed.', res.ok);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white rounded-2xl p-6 border border-[#0F1D36]/8 shadow-sm">
        <div>
          <h1 className="font-display text-2xl sm:text-3xl font-bold text-[#0F1D36]">
            Daily Finds Hub Admin
          </h1>
          <p className="text-xs sm:text-sm text-[#0F1D36]/65 mt-1">
            Signed in as {adminEmailSession} · Protected by Firestore security rules
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={() => {
              setEditingProduct(null);
              setProductModalOpen(true);
            }}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#EA580C] hover:bg-[#C2410C] text-white text-sm font-semibold transition-colors shadow-sm cursor-pointer"
          >
            <Plus className="w-4 h-4" />
            <span>Add Product</span>
          </button>

          <button
            type="button"
            onClick={() => void signOutAdmin()}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#FAF8F5] hover:bg-[#F2EFE9] text-[#0F1D36] text-sm font-semibold border border-[#0F1D36]/12 transition-colors cursor-pointer"
          >
            <LogOut className="w-4 h-4" />
            <span>Sign Out</span>
          </button>
        </div>
      </div>

      {statusNotice && (
        <div
          role="status"
          className={`p-4 rounded-xl border text-sm font-medium flex items-center gap-2 ${
            statusNotice.ok
              ? 'bg-emerald-50 border-emerald-200 text-emerald-800'
              : 'bg-red-50 border-red-200 text-red-700'
          }`}
        >
          {statusNotice.ok ? (
            <CheckCircle2 className="w-4 h-4 shrink-0" />
          ) : (
            <AlertCircle className="w-4 h-4 shrink-0" />
          )}
          <span>{statusNotice.text}</span>
        </div>
      )}

      {/* Admin Navigation Tabs */}
      <div className="flex flex-wrap items-center gap-1.5 p-1 bg-[#F2EFE9] rounded-xl w-fit">
        {(
          [
            { key: 'products', label: `Products (${catalog.products.length})` },
            { key: 'categories', label: `Categories (${catalog.categories.length})` },
            { key: 'posts', label: `Blog Guides (${catalog.posts.length})` },
            { key: 'settings', label: 'Settings & Backups' },
          ] as { key: AdminTab; label: string }[]
        ).map((tab) => (
          <button
            key={tab.key}
            type="button"
            onClick={() => setActiveTab(tab.key)}
            className={`px-4 py-2 rounded-lg text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              activeTab === tab.key
                ? 'bg-white text-[#0F1D36] shadow-sm'
                : 'text-[#0F1D36]/70 hover:text-[#0F1D36]'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* PRODUCTS TAB */}
      {activeTab === 'products' && (
        <div className="space-y-4">
          {catalog.products.length === 0 ? (
            <div className="bg-white rounded-2xl p-10 text-center border border-[#0F1D36]/8 space-y-3">
              <p className="text-base font-semibold text-[#0F1D36]">No products yet.</p>
              <button
                type="button"
                onClick={() => {
                  setEditingProduct(null);
                  setProductModalOpen(true);
                }}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#EA580C] text-white text-sm font-semibold hover:bg-[#C2410C] cursor-pointer"
              >
                <Plus className="w-4 h-4" />
                <span>Add Your First Product</span>
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {catalog.products.map((product) => {
                const isConfirming = confirmDeleteProductId === product.id;
                return (
                  <div
                    key={product.id}
                    className="bg-white rounded-2xl p-4 sm:p-5 border border-[#0F1D36]/8 shadow-sm flex flex-col sm:flex-row sm:items-center gap-4"
                  >
                    <div className="w-full sm:w-28 rounded-xl overflow-hidden shrink-0">
                      <EditorialImage
                        src={product.image}
                        alt={product.title}
                        aspectClass="aspect-[4/3]"
                      />
                    </div>

                    <div className="flex-1 min-w-0">
                      <div className="text-xs text-[#0F1D36]/60 mb-0.5">
                        {product.categorySlug} · {product.storeName}
                        {product.isDeal ? ' · Deals' : ''}
                        {product.isTrending ? ' · Trending' : ''}
                      </div>
                      <h3 className="font-display text-base font-bold text-[#0F1D36] truncate">
                        {product.title}
                      </h3>
                      <p className="text-xs text-[#0F1D36]/70 line-clamp-2 mt-1">
                        {product.shortDescription}
                      </p>
                    </div>

                    <div className="flex flex-wrap items-center gap-2 shrink-0">
                      <button
                        type="button"
                        onClick={() => {
                          setEditingProduct(product);
                          setProductModalOpen(true);
                        }}
                        className="inline-flex items-center gap-1 px-3 py-2 rounded-lg bg-[#FAF8F5] hover:bg-[#F2EFE9] text-[#0F1D36] text-xs font-semibold border border-[#0F1D36]/10 cursor-pointer"
                      >
                        <Edit3 className="w-3.5 h-3.5" />
                        <span>Edit</span>
                      </button>

                      {isConfirming ? (
                        <div className="flex items-center gap-1.5">
                          <button
                            type="button"
                            onClick={async () => {
                              const res = await deleteProduct(product.id);
                              setConfirmDeleteProductId(null);
                              flashNotice(
                                res.ok ? 'Product deleted.' : res.error || 'Delete failed.',
                                res.ok
                              );
                            }}
                            className="px-3 py-2 rounded-lg bg-red-600 hover:bg-red-700 text-white text-xs font-semibold cursor-pointer"
                          >
                            Confirm Delete
                          </button>
                          <button
                            type="button"
                            onClick={() => setConfirmDeleteProductId(null)}
                            className="px-2.5 py-2 rounded-lg bg-[#FAF8F5] text-[#0F1D36] text-xs font-medium border border-[#0F1D36]/10 cursor-pointer"
                          >
                            Cancel
                          </button>
                        </div>
                      ) : (
                        <button
                          type="button"
                          onClick={() => setConfirmDeleteProductId(product.id)}
                          className="inline-flex items-center gap-1 px-3 py-2 rounded-lg bg-red-50 hover:bg-red-100 text-red-700 text-xs font-semibold cursor-pointer"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                          <span>Delete</span>
                        </button>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      )}

      {/* CATEGORIES TAB */}
      {activeTab === 'categories' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <form
            onSubmit={handleCategorySubmit}
            className="lg:col-span-5 bg-white rounded-3xl p-6 sm:p-7 border border-[#0F1D36]/8 shadow-sm space-y-4"
          >
            <div className="flex items-center justify-between">
              <h2 className="font-display text-xl font-bold text-[#0F1D36]">
                {editingCategoryId ? 'Edit Category' : 'Add Category'}
              </h2>
              {editingCategoryId && (
                <button
                  type="button"
                  onClick={resetCategoryForm}
                  className="text-xs font-semibold text-[#0F1D36]/60 hover:text-[#0F1D36]"
                >
                  Cancel
                </button>
              )}
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#0F1D36] mb-1">Category Name</label>
              <input
                type="text"
                required
                value={cName}
                onChange={(e) => setCName(e.target.value)}
                placeholder="e.g., Travel"
                className="w-full px-3.5 py-2.5 rounded-xl bg-[#FAF8F5] border border-[#0F1D36]/15 text-sm"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#0F1D36] mb-1">URL Slug</label>
              <input
                type="text"
                value={cSlug}
                onChange={(e) => setCSlug(e.target.value)}
                placeholder="travel"
                className="w-full px-3.5 py-2.5 rounded-xl bg-[#FAF8F5] border border-[#0F1D36]/15 text-sm"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#0F1D36] mb-1">Image Upload or URL</label>
              <div className="flex items-center gap-2">
                <input
                  type="text"
                  value={cImage}
                  onChange={(e) => setCImage(e.target.value)}
                  className="flex-1 px-3.5 py-2.5 rounded-xl bg-[#FAF8F5] border border-[#0F1D36]/15 text-sm"
                />
                <label className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl bg-[#F2EFE9] hover:bg-[#E6E0D5] text-[#0F1D36] text-xs font-semibold cursor-pointer shrink-0">
                  <ImagePlus className="w-4 h-4" />
                  <span>Upload</span>
                  <input
                    type="file"
                    accept="image/*"
                    className="hidden"
                    onChange={(e) => void handleImageUpload(e, setCImage)}
                  />
                </label>
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#0F1D36] mb-1">Description</label>
              <textarea
                required
                rows={3}
                value={cDesc}
                onChange={(e) => setCDesc(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl bg-[#FAF8F5] border border-[#0F1D36]/15 text-sm"
              />
            </div>

            <button
              type="submit"
              className="w-full py-3 rounded-xl bg-[#EA580C] hover:bg-[#C2410C] text-white text-sm font-semibold transition-colors cursor-pointer"
            >
              {editingCategoryId ? 'Save Category' : 'Add Category'}
            </button>
          </form>

          <div className="lg:col-span-7 space-y-4">
            {catalog.categories.map((cat) => {
              const confirming = confirmDeleteCategoryId === cat.id;
              return (
                <div
                  key={cat.id}
                  className="bg-white rounded-2xl p-4 sm:p-5 border border-[#0F1D36]/8 shadow-sm flex flex-col sm:flex-row sm:items-center gap-4"
                >
                  <div className="w-full sm:w-28 rounded-xl overflow-hidden shrink-0">
                    <EditorialImage src={cat.image} alt={cat.name} aspectClass="aspect-[4/3]" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="text-xs text-[#0F1D36]/60">/category/{cat.slug}</div>
                    <h3 className="font-display text-base font-bold text-[#0F1D36]">{cat.name}</h3>
                    <p className="text-xs text-[#0F1D36]/70 line-clamp-2 mt-1">{cat.description}</p>
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    <button
                      type="button"
                      onClick={() => startEditCategory(cat)}
                      className="inline-flex items-center gap-1 px-3 py-2 rounded-lg bg-[#FAF8F5] hover:bg-[#F2EFE9] text-[#0F1D36] text-xs font-semibold border border-[#0F1D36]/10 cursor-pointer"
                    >
                      <Edit3 className="w-3.5 h-3.5" />
                      <span>Edit</span>
                    </button>
                    {confirming ? (
                      <>
                        <button
                          type="button"
                          onClick={async () => {
                            const res = await deleteCategory(cat.id);
                            setConfirmDeleteCategoryId(null);
                            flashNotice(
                              res.ok ? 'Category deleted.' : res.error || 'Delete failed.',
                              res.ok
                            );
                          }}
                          className="px-3 py-2 rounded-lg bg-red-600 text-white text-xs font-semibold cursor-pointer"
                        >
                          Confirm
                        </button>
                        <button
                          type="button"
                          onClick={() => setConfirmDeleteCategoryId(null)}
                          className="px-2.5 py-2 rounded-lg bg-[#FAF8F5] text-xs cursor-pointer"
                        >
                          Cancel
                        </button>
                      </>
                    ) : (
                      <button
                        type="button"
                        onClick={() => setConfirmDeleteCategoryId(cat.id)}
                        className="inline-flex items-center gap-1 px-3 py-2 rounded-lg bg-red-50 hover:bg-red-100 text-red-700 text-xs font-semibold cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                        <span>Delete</span>
                      </button>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* BLOG POSTS TAB */}
      {activeTab === 'posts' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <form
            onSubmit={handlePostSubmit}
            className="lg:col-span-5 bg-white rounded-3xl p-6 sm:p-7 border border-[#0F1D36]/8 shadow-sm space-y-4"
          >
            <div className="flex items-center justify-between">
              <h2 className="font-display text-xl font-bold text-[#0F1D36]">
                {editingPostId ? 'Edit Buying Guide' : 'Add Buying Guide'}
              </h2>
              {editingPostId && (
                <button
                  type="button"
                  onClick={resetPostForm}
                  className="text-xs font-semibold text-[#0F1D36]/60 hover:text-[#0F1D36]"
                >
                  Cancel
                </button>
              )}
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#0F1D36] mb-1">Title</label>
              <input
                type="text"
                required
                value={bTitle}
                onChange={(e) => setBTitle(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl bg-[#FAF8F5] border border-[#0F1D36]/15 text-sm"
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-semibold text-[#0F1D36] mb-1">Category</label>
                <select
                  value={bCategory}
                  onChange={(e) => setBCategory(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#FAF8F5] border border-[#0F1D36]/15 text-sm"
                >
                  {catalog.categories.map((cat) => (
                    <option key={cat.id} value={cat.slug}>
                      {cat.name}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#0F1D36] mb-1">Read Time</label>
                <input
                  type="text"
                  value={bReadTime}
                  onChange={(e) => setBReadTime(e.target.value)}
                  placeholder="4 min read"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#FAF8F5] border border-[#0F1D36]/15 text-sm"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#0F1D36] mb-1">Slug</label>
              <input
                type="text"
                value={bSlug}
                onChange={(e) => setBSlug(e.target.value)}
                placeholder="auto-generated-from-title"
                className="w-full px-3.5 py-2.5 rounded-xl bg-[#FAF8F5] border border-[#0F1D36]/15 text-sm"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#0F1D36] mb-1">Cover Image</label>
              <div className="flex items-center gap-2">
                <input
                  type="text"
                  value={bImage}
                  onChange={(e) => setBImage(e.target.value)}
                  className="flex-1 px-3.5 py-2.5 rounded-xl bg-[#FAF8F5] border border-[#0F1D36]/15 text-sm"
                />
                <label className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl bg-[#F2EFE9] hover:bg-[#E6E0D5] text-[#0F1D36] text-xs font-semibold cursor-pointer shrink-0">
                  <ImagePlus className="w-4 h-4" />
                  <span>Upload</span>
                  <input
                    type="file"
                    accept="image/*"
                    className="hidden"
                    onChange={(e) => void handleImageUpload(e, setBImage)}
                  />
                </label>
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#0F1D36] mb-1">Excerpt</label>
              <textarea
                required
                rows={2}
                value={bExcerpt}
                onChange={(e) => setBExcerpt(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl bg-[#FAF8F5] border border-[#0F1D36]/15 text-sm"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#0F1D36] mb-1">
                Article Paragraphs (separate with blank line)
              </label>
              <textarea
                required
                rows={5}
                value={bContent}
                onChange={(e) => setBContent(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl bg-[#FAF8F5] border border-[#0F1D36]/15 text-sm"
              />
            </div>

            <button
              type="submit"
              className="w-full py-3 rounded-xl bg-[#EA580C] hover:bg-[#C2410C] text-white text-sm font-semibold transition-colors cursor-pointer"
            >
              {editingPostId ? 'Save Guide' : 'Publish Guide'}
            </button>
          </form>

          <div className="lg:col-span-7 space-y-4">
            {catalog.posts.map((post) => {
              const confirming = confirmDeletePostId === post.id;
              return (
                <div
                  key={post.id}
                  className="bg-white rounded-2xl p-4 sm:p-5 border border-[#0F1D36]/8 shadow-sm flex flex-col sm:flex-row sm:items-center gap-4"
                >
                  <div className="w-full sm:w-28 rounded-xl overflow-hidden shrink-0">
                    <EditorialImage src={post.image} alt={post.title} aspectClass="aspect-[4/3]" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="text-xs text-[#0F1D36]/60">
                      {post.categorySlug} · {post.publishedAt}
                    </div>
                    <h3 className="font-display text-base font-bold text-[#0F1D36] truncate">
                      {post.title}
                    </h3>
                    <p className="text-xs text-[#0F1D36]/70 line-clamp-2 mt-1">{post.excerpt}</p>
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    <button
                      type="button"
                      onClick={() => startEditPost(post)}
                      className="inline-flex items-center gap-1 px-3 py-2 rounded-lg bg-[#FAF8F5] hover:bg-[#F2EFE9] text-[#0F1D36] text-xs font-semibold border border-[#0F1D36]/10 cursor-pointer"
                    >
                      <Edit3 className="w-3.5 h-3.5" />
                      <span>Edit</span>
                    </button>
                    {confirming ? (
                      <>
                        <button
                          type="button"
                          onClick={async () => {
                            const res = await deletePost(post.id);
                            setConfirmDeletePostId(null);
                            flashNotice(
                              res.ok ? 'Guide deleted.' : res.error || 'Delete failed.',
                              res.ok
                            );
                          }}
                          className="px-3 py-2 rounded-lg bg-red-600 text-white text-xs font-semibold cursor-pointer"
                        >
                          Confirm
                        </button>
                        <button
                          type="button"
                          onClick={() => setConfirmDeletePostId(null)}
                          className="px-2.5 py-2 rounded-lg bg-[#FAF8F5] text-xs cursor-pointer"
                        >
                          Cancel
                        </button>
                      </>
                    ) : (
                      <button
                        type="button"
                        onClick={() => setConfirmDeletePostId(post.id)}
                        className="inline-flex items-center gap-1 px-3 py-2 rounded-lg bg-red-50 hover:bg-red-100 text-red-700 text-xs font-semibold cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                        <span>Delete</span>
                      </button>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* SETTINGS & BACKUPS TAB */}
      {activeTab === 'settings' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <form
            onSubmit={handleSettingsSave}
            className="lg:col-span-6 bg-white rounded-3xl p-6 sm:p-8 border border-[#0F1D36]/8 shadow-sm space-y-5"
          >
            <h2 className="font-display text-xl font-bold text-[#0F1D36]">Site &amp; Contact Settings</h2>

            <div>
              <label className="block text-xs font-semibold text-[#0F1D36] mb-1">
                WhatsApp &amp; Call Number
              </label>
              <input
                type="text"
                required
                value={sWhatsapp}
                onChange={(e) => setSWhatsapp(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl bg-[#FAF8F5] border border-[#0F1D36]/15 text-sm"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#0F1D36] mb-1">
                Public Contact Email
              </label>
              <input
                type="email"
                required
                value={sContactEmail}
                onChange={(e) => setSContactEmail(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl bg-[#FAF8F5] border border-[#0F1D36]/15 text-sm"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#0F1D36] mb-1">
                Website Link
              </label>
              <input
                type="url"
                required
                value={sWebsiteUrl}
                onChange={(e) => setSWebsiteUrl(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl bg-[#FAF8F5] border border-[#0F1D36]/15 text-sm"
              />
            </div>

            <div className="pt-3 border-t border-[#0F1D36]/10 space-y-3">
              <div>
                <h3 className="text-sm font-bold text-[#0F1D36]">
                  Optional Free-Tier CDN Image Hosting (Cloudinary)
                </h3>
                <p className="text-xs text-[#0F1D36]/65 mt-0.5">
                  Uploads currently work free via the app server. To also store images permanently on Cloudinary&rsquo;s free 25GB tier across server restarts, enter your Cloud Name and Unsigned Upload Preset below.
                </p>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <input
                  type="text"
                  value={sCloudName}
                  onChange={(e) => setSCloudName(e.target.value)}
                  placeholder="Cloud Name (optional)"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#FAF8F5] border border-[#0F1D36]/15 text-xs"
                />
                <input
                  type="text"
                  value={sCloudPreset}
                  onChange={(e) => setSCloudPreset(e.target.value)}
                  placeholder="Unsigned Preset (optional)"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#FAF8F5] border border-[#0F1D36]/15 text-xs"
                />
              </div>
            </div>

            <button
              type="submit"
              className="px-6 py-3 rounded-xl bg-[#EA580C] hover:bg-[#C2410C] text-white text-sm font-semibold transition-colors cursor-pointer"
            >
              Save Settings
            </button>
          </form>

          <div className="lg:col-span-6 space-y-6">
            <div className="bg-white rounded-3xl p-6 sm:p-8 border border-[#0F1D36]/8 shadow-sm space-y-4">
              <h2 className="font-display text-xl font-bold text-[#0F1D36]">
                Catalog Backup &amp; Restore
              </h2>
              <p className="text-sm text-[#0F1D36]/70">
                Export your Firestore catalog as a JSON file or restore from a saved backup.
              </p>
              <div className="flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={handleExportBackup}
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#0F1D36] text-white text-sm font-semibold hover:bg-[#1E293B] cursor-pointer"
                >
                  <Download className="w-4 h-4" />
                  <span>Export JSON</span>
                </button>
                <label className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#F2EFE9] hover:bg-[#E6E0D5] text-[#0F1D36] text-sm font-semibold cursor-pointer">
                  <Upload className="w-4 h-4" />
                  <span>Import JSON</span>
                  <input type="file" accept=".json,application/json" className="hidden" onChange={handleImportBackup} />
                </label>
                <button
                  type="button"
                  onClick={async () => {
                    const res = await resetToDefaultCatalog();
                    flashNotice(
                      res.ok ? 'Restored default curated catalog.' : res.error || 'Reset failed.',
                      res.ok
                    );
                  }}
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white border border-[#0F1D36]/15 hover:bg-[#FAF8F5] text-[#0F1D36] text-sm font-semibold cursor-pointer"
                >
                  <RotateCcw className="w-4 h-4" />
                  <span>Reset Defaults</span>
                </button>
              </div>
            </div>

            <div className="bg-white rounded-3xl p-6 sm:p-8 border border-[#0F1D36]/8 shadow-sm space-y-4">
              <h2 className="font-display text-lg font-bold text-[#0F1D36]">
                Subscribers ({subscribers.length}) &amp; Inquiries ({messages.length})
              </h2>
              {subscribers.length === 0 && messages.length === 0 ? (
                <p className="text-sm text-[#0F1D36]/60">
                  Newsletter signups and contact form messages saved in Firestore appear here.
                </p>
              ) : (
                <div className="space-y-3 text-xs text-[#0F1D36]/80 max-h-56 overflow-y-auto">
                  {subscribers.map((sub) => (
                    <div key={sub.id} className="p-2.5 rounded-lg bg-[#FAF8F5]">
                      Newsletter: <span className="font-semibold">{sub.email}</span>
                    </div>
                  ))}
                  {messages.map((msg) => (
                    <div key={msg.id} className="p-3 rounded-lg bg-[#FAF8F5] space-y-1">
                      <div className="font-semibold">
                        {msg.name} ({msg.email}) — {msg.subject}
                      </div>
                      <p className="text-[#0F1D36]/70">{msg.message}</p>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      <ProductFormModal
        isOpen={productModalOpen}
        editingProduct={editingProduct}
        onClose={() => {
          setProductModalOpen(false);
          setEditingProduct(null);
        }}
        onSaved={(msg) => flashNotice(msg, true)}
      />
    </div>
  );
}

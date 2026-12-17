import React, { useEffect, useState } from 'react';
import { AlertCircle, CheckCircle2, ImagePlus, Loader2, X } from 'lucide-react';
import { toSlug, useStore, validateAffiliateUrl } from '../context/StoreContext';
import { Product, ProductSection } from '../types';

interface ProductFormModalProps {
  isOpen: boolean;
  editingProduct?: Product | null;
  onClose: () => void;
  onSaved?: (message: string) => void;
}

const PRESET_STORES = ['Amazon', 'Etsy', 'Other'] as const;

export function ProductFormModal({
  isOpen,
  editingProduct,
  onClose,
  onSaved,
}: ProductFormModalProps) {
  const { catalog, uploadImageFile, addCategory, addProduct, updateProduct } = useStore();

  const [title, setTitle] = useState('');
  const [shortDescription, setShortDescription] = useState('');
  const [categoryValue, setCategoryValue] = useState('home');
  const [newCategoryName, setNewCategoryName] = useState('');
  const [storePreset, setStorePreset] = useState<'Amazon' | 'Etsy' | 'Other'>('Amazon');
  const [customStoreName, setCustomStoreName] = useState('');
  const [affiliateUrl, setAffiliateUrl] = useState('');
  const [isDeal, setIsDeal] = useState(true);
  const [isTrending, setIsTrending] = useState(false);

  const [imageFile, setImageFile] = useState<File | null>(null);
  const [imagePreviewUrl, setImagePreviewUrl] = useState('');
  const [manualImageUrl, setManualImageUrl] = useState('');
  const [showUrlInput, setShowUrlInput] = useState(false);

  const [saving, setSaving] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);

  useEffect(() => {
    if (!isOpen) return;
    setErrorMsg(null);
    setSuccessMsg(null);
    setImageFile(null);

    if (editingProduct) {
      setTitle(editingProduct.title);
      setShortDescription(editingProduct.shortDescription);
      setCategoryValue(editingProduct.categorySlug || 'home');
      setNewCategoryName('');

      if (editingProduct.storeName === 'Amazon' || editingProduct.storeName === 'Etsy') {
        setStorePreset(editingProduct.storeName);
        setCustomStoreName('');
      } else {
        setStorePreset('Other');
        setCustomStoreName(editingProduct.storeName);
      }

      setAffiliateUrl(editingProduct.affiliateUrl);
      setIsDeal(
        typeof editingProduct.isDeal === 'boolean'
          ? editingProduct.isDeal
          : editingProduct.section === 'today'
      );
      setIsTrending(
        typeof editingProduct.isTrending === 'boolean'
          ? editingProduct.isTrending
          : editingProduct.section === 'trending'
      );
      setImagePreviewUrl(editingProduct.image);
      setManualImageUrl(editingProduct.image);
      setShowUrlInput(false);
    } else {
      setTitle('');
      setShortDescription('');
      setCategoryValue(catalog.categories[0]?.slug || 'home');
      setNewCategoryName('');
      setStorePreset('Amazon');
      setCustomStoreName('');
      setAffiliateUrl('');
      setIsDeal(true);
      setIsTrending(false);
      setImagePreviewUrl('');
      setManualImageUrl('');
      setShowUrlInput(false);
    }
  }, [isOpen, editingProduct, catalog.categories]);

  useEffect(() => {
    return () => {
      if (imagePreviewUrl.startsWith('blob:')) {
        URL.revokeObjectURL(imagePreviewUrl);
      }
    };
  }, [imagePreviewUrl]);

  if (!isOpen) return null;

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setErrorMsg(null);
    if (!file.type.startsWith('image/')) {
      setErrorMsg('Please choose an image file (JPG, PNG, or WebP).');
      return;
    }
    if (imagePreviewUrl.startsWith('blob:')) {
      URL.revokeObjectURL(imagePreviewUrl);
    }
    setImageFile(file);
    setImagePreviewUrl(URL.createObjectURL(file));
    setShowUrlInput(false);
  };

  const resolvedPreview = showUrlInput ? manualImageUrl.trim() : imagePreviewUrl;
  const urlValidation = affiliateUrl.trim() ? validateAffiliateUrl(affiliateUrl) : null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    setSuccessMsg(null);

    if (title.trim().length < 2) {
      setErrorMsg('Please enter a product title (at least 2 characters).');
      return;
    }
    if (shortDescription.trim().length < 4) {
      setErrorMsg('Please enter a short honest description.');
      return;
    }

    const linkCheck = validateAffiliateUrl(affiliateUrl);
    if (!linkCheck.ok || !linkCheck.normalized) {
      setErrorMsg(linkCheck.error || 'Please enter a valid affiliate link.');
      return;
    }

    const finalStore =
      storePreset === 'Other' ? customStoreName.trim() : storePreset;
    if (!finalStore) {
      setErrorMsg('Please enter the store name.');
      return;
    }

    let finalCategorySlug = categoryValue;
    if (categoryValue === '__new__') {
      if (!newCategoryName.trim()) {
        setErrorMsg('Please enter a name for the new category.');
        return;
      }
      finalCategorySlug = toSlug(newCategoryName);
    }

    if (!imageFile && !resolvedPreview) {
      setErrorMsg('Please upload a product image from your device or paste an image link.');
      return;
    }

    setSaving(true);
    try {
      // 1. Upload image if a new file was selected from phone or computer
      let finalImageUrl = resolvedPreview;
      if (imageFile) {
        const uploadRes = await uploadImageFile(imageFile);
        if (!uploadRes.ok || !uploadRes.url) {
          setErrorMsg(uploadRes.error || 'Could not upload the selected image.');
          setSaving(false);
          return;
        }
        finalImageUrl = uploadRes.url;
      }

      // 2. Create new category if requested
      if (categoryValue === '__new__') {
        const existingCat = catalog.categories.find(
          (c) => c.slug === finalCategorySlug || c.name.toLowerCase() === newCategoryName.trim().toLowerCase()
        );
        if (!existingCat) {
          const catRes = await addCategory({
            name: newCategoryName.trim(),
            slug: finalCategorySlug,
            description: `Curated ${newCategoryName.trim()} picks for everyday life.`,
            image: finalImageUrl,
          });
          if (!catRes.ok) {
            setErrorMsg(catRes.error || 'Could not create the new category.');
            setSaving(false);
            return;
          }
        } else {
          finalCategorySlug = existingCat.slug;
        }
      }

      // 3. Determine primary section placement alongside boolean toggles
      const derivedSection: ProductSection = isDeal
        ? 'today'
        : isTrending
          ? 'trending'
          : 'new';

      if (editingProduct) {
        const res = await updateProduct({
          ...editingProduct,
          title: title.trim(),
          shortDescription: shortDescription.trim(),
          fullReview:
            editingProduct.fullReview && editingProduct.fullReview !== editingProduct.shortDescription
              ? editingProduct.fullReview
              : shortDescription.trim(),
          categorySlug: finalCategorySlug,
          section: derivedSection,
          isDeal,
          isTrending,
          storeName: finalStore,
          affiliateUrl: linkCheck.normalized,
          image: finalImageUrl,
        });
        if (!res.ok) {
          setErrorMsg(res.error || 'Could not update product.');
          setSaving(false);
          return;
        }
        setSuccessMsg('Product updated and published live!');
        onSaved?.('Product updated and published live!');
      } else {
        const res = await addProduct({
          title: title.trim(),
          shortDescription: shortDescription.trim(),
          fullReview: shortDescription.trim(),
          highlights: [],
          considerations: [],
          categorySlug: finalCategorySlug,
          section: derivedSection,
          isDeal,
          isTrending,
          storeName: finalStore,
          affiliateUrl: linkCheck.normalized,
          image: finalImageUrl,
        });
        if (!res.ok) {
          setErrorMsg(res.error || 'Could not save product.');
          setSaving(false);
          return;
        }
        setSuccessMsg('Product saved and published live!');
        onSaved?.('Product saved and published live!');
      }

      window.setTimeout(() => {
        setSaving(false);
        onClose();
      }, 700);
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Something went wrong while saving.');
      setSaving(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-[#0F1D36]/55 backdrop-blur-sm flex items-end sm:items-center justify-center p-0 sm:p-4 overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-labelledby="product-modal-title"
    >
      <div className="bg-white w-full sm:max-w-lg rounded-t-3xl sm:rounded-3xl shadow-2xl border border-[#0F1D36]/10 max-h-[92vh] overflow-y-auto">
        <div className="sticky top-0 z-10 bg-white/95 backdrop-blur px-6 py-4 border-b border-[#0F1D36]/10 flex items-center justify-between">
          <h2 id="product-modal-title" className="font-display text-xl font-bold text-[#0F1D36]">
            {editingProduct ? 'Edit Product' : 'Add Product'}
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close form"
            className="w-9 h-9 rounded-xl bg-[#FAF8F5] hover:bg-[#F2EFE9] text-[#0F1D36] flex items-center justify-center cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-5">
          {errorMsg && (
            <div
              role="alert"
              className="p-3.5 rounded-xl bg-red-50 border border-red-200 text-red-700 text-xs sm:text-sm flex items-start gap-2"
            >
              <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
              <span>{errorMsg}</span>
            </div>
          )}

          {successMsg && (
            <div
              role="status"
              className="p-3.5 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs sm:text-sm flex items-start gap-2"
            >
              <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" />
              <span>{successMsg}</span>
            </div>
          )}

          {/* Image Upload with Preview */}
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <label className="text-xs font-semibold text-[#0F1D36]">Product Image</label>
              <button
                type="button"
                onClick={() => setShowUrlInput((prev) => !prev)}
                className="text-xs font-medium text-[#EA580C] hover:underline cursor-pointer"
              >
                {showUrlInput ? 'Upload from device instead' : 'Or paste image URL'}
              </button>
            </div>

            {showUrlInput ? (
              <input
                type="url"
                value={manualImageUrl}
                onChange={(e) => {
                  setManualImageUrl(e.target.value);
                  setImageFile(null);
                }}
                placeholder="https://example.com/product-photo.jpg"
                className="w-full px-3.5 py-2.5 rounded-xl bg-[#FAF8F5] border border-[#0F1D36]/15 text-sm text-[#0F1D36] focus:outline-none focus:ring-2 focus:ring-[#EA580C]/40"
              />
            ) : (
              <label className="block border-2 border-dashed border-[#0F1D36]/18 hover:border-[#EA580C] rounded-2xl p-4 bg-[#FAF8F5] transition-colors cursor-pointer">
                <input
                  type="file"
                  accept="image/*"
                  className="hidden"
                  onChange={handleFileChange}
                />
                {resolvedPreview ? (
                  <div className="flex items-center gap-4">
                    <img
                      src={resolvedPreview}
                      alt="Product preview"
                      referrerPolicy="no-referrer"
                      className="w-20 h-16 object-cover rounded-xl bg-white border border-[#0F1D36]/10 shrink-0"
                    />
                    <div className="min-w-0 flex-1">
                      <p className="text-sm font-semibold text-[#0F1D36] truncate">
                        {imageFile ? imageFile.name : 'Current product image'}
                      </p>
                      <p className="text-xs text-[#EA580C] mt-0.5">Tap to choose a different photo</p>
                    </div>
                  </div>
                ) : (
                  <div className="flex flex-col items-center justify-center py-4 text-center">
                    <ImagePlus className="w-7 h-7 text-[#EA580C] mb-2" />
                    <span className="text-sm font-semibold text-[#0F1D36]">
                      Upload from phone or computer
                    </span>
                    <span className="text-xs text-[#0F1D36]/60 mt-0.5">
                      JPG, PNG, or WebP · Preview shown instantly
                    </span>
                  </div>
                )}
              </label>
            )}
          </div>

          {/* Title */}
          <div>
            <label htmlFor="pf-title" className="block text-xs font-semibold text-[#0F1D36] mb-1.5">
              Product Title
            </label>
            <input
              id="pf-title"
              type="text"
              required
              maxLength={140}
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g., Ceramic Pour-Over Coffee Kettle"
              className="w-full px-3.5 py-2.5 rounded-xl bg-[#FAF8F5] border border-[#0F1D36]/15 text-sm text-[#0F1D36] focus:outline-none focus:ring-2 focus:ring-[#EA580C]/40"
            />
          </div>

          {/* Short Description */}
          <div>
            <label htmlFor="pf-desc" className="block text-xs font-semibold text-[#0F1D36] mb-1.5">
              Short Description
            </label>
            <textarea
              id="pf-desc"
              required
              rows={2}
              maxLength={400}
              value={shortDescription}
              onChange={(e) => setShortDescription(e.target.value)}
              placeholder="1–2 honest sentences explaining why it's a smart everyday pick..."
              className="w-full px-3.5 py-2.5 rounded-xl bg-[#FAF8F5] border border-[#0F1D36]/15 text-sm text-[#0F1D36] focus:outline-none focus:ring-2 focus:ring-[#EA580C]/40"
            />
          </div>

          {/* Category Dropdown + Inline New Category */}
          <div className="space-y-2.5">
            <label htmlFor="pf-category" className="block text-xs font-semibold text-[#0F1D36]">
              Category
            </label>
            <select
              id="pf-category"
              value={categoryValue}
              onChange={(e) => setCategoryValue(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl bg-[#FAF8F5] border border-[#0F1D36]/15 text-sm text-[#0F1D36] focus:outline-none focus:ring-2 focus:ring-[#EA580C]/40"
            >
              {catalog.categories.map((cat) => (
                <option key={cat.id} value={cat.slug}>
                  {cat.name}
                </option>
              ))}
              <option value="__new__">+ New category...</option>
            </select>

            {categoryValue === '__new__' && (
              <input
                type="text"
                required
                maxLength={80}
                value={newCategoryName}
                onChange={(e) => setNewCategoryName(e.target.value)}
                placeholder="Enter new category name (e.g., Kitchen)"
                className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-[#EA580C]/50 text-sm text-[#0F1D36] focus:outline-none focus:ring-2 focus:ring-[#EA580C]/40"
              />
            )}
          </div>

          {/* Store Name */}
          <div className="space-y-2.5">
            <label className="block text-xs font-semibold text-[#0F1D36]">Store Name</label>
            <div className="grid grid-cols-3 gap-2">
              {PRESET_STORES.map((store) => (
                <button
                  key={store}
                  type="button"
                  onClick={() => setStorePreset(store)}
                  className={`py-2.5 rounded-xl text-xs font-semibold border transition-colors cursor-pointer ${
                    storePreset === store
                      ? 'bg-[#0F1D36] text-white border-[#0F1D36]'
                      : 'bg-[#FAF8F5] text-[#0F1D36] border-[#0F1D36]/12 hover:bg-[#F2EFE9]'
                  }`}
                >
                  {store}
                </button>
              ))}
            </div>
            {storePreset === 'Other' && (
              <input
                type="text"
                required
                maxLength={80}
                value={customStoreName}
                onChange={(e) => setCustomStoreName(e.target.value)}
                placeholder="Enter store name (e.g., Target, Best Buy)"
                className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-[#0F1D36]/20 text-sm text-[#0F1D36] focus:outline-none focus:ring-2 focus:ring-[#EA580C]/40"
              />
            )}
          </div>

          {/* Affiliate Link with Live Validation */}
          <div>
            <label htmlFor="pf-url" className="block text-xs font-semibold text-[#0F1D36] mb-1.5">
              Affiliate Link
            </label>
            <input
              id="pf-url"
              type="url"
              required
              maxLength={600}
              value={affiliateUrl}
              onChange={(e) => setAffiliateUrl(e.target.value)}
              placeholder="https://www.amazon.com/dp/..."
              className={`w-full px-3.5 py-2.5 rounded-xl bg-[#FAF8F5] border text-sm text-[#0F1D36] focus:outline-none focus:ring-2 ${
                urlValidation && !urlValidation.ok
                  ? 'border-red-400 focus:ring-red-300'
                  : 'border-[#0F1D36]/15 focus:ring-[#EA580C]/40'
              }`}
            />
            {urlValidation && !urlValidation.ok && (
              <p className="text-xs text-red-600 mt-1">{urlValidation.error}</p>
            )}
          </div>

          {/* Toggles for Deals and Trending */}
          <div className="bg-[#FAF8F5] rounded-2xl p-4 space-y-3 border border-[#0F1D36]/8">
            <p className="text-xs font-semibold text-[#0F1D36]/70">Publish Sections</p>

            <label className="flex items-center justify-between gap-3 cursor-pointer">
              <div>
                <span className="text-sm font-semibold text-[#0F1D36] block">Deals</span>
                <span className="text-xs text-[#0F1D36]/60">
                  Show in Today&rsquo;s Finds &amp; Deals page
                </span>
              </div>
              <input
                type="checkbox"
                checked={isDeal}
                onChange={(e) => setIsDeal(e.target.checked)}
                className="w-5 h-5 accent-[#EA580C] rounded cursor-pointer"
              />
            </label>

            <div className="border-t border-[#0F1D36]/8 pt-3">
              <label className="flex items-center justify-between gap-3 cursor-pointer">
                <div>
                  <span className="text-sm font-semibold text-[#0F1D36] block">Trending</span>
                  <span className="text-xs text-[#0F1D36]/60">
                    Feature in Trending Now section
                  </span>
                </div>
                <input
                  type="checkbox"
                  checked={isTrending}
                  onChange={(e) => setIsTrending(e.target.checked)}
                  className="w-5 h-5 accent-[#EA580C] rounded cursor-pointer"
                />
              </label>
            </div>
          </div>

          {/* Save Button */}
          <button
            type="submit"
            disabled={saving}
            className="w-full inline-flex items-center justify-center gap-2 py-3.5 rounded-xl bg-[#EA580C] hover:bg-[#C2410C] disabled:opacity-60 text-white text-sm font-semibold transition-colors shadow-sm cursor-pointer"
          >
            {saving ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                <span>Saving...</span>
              </>
            ) : (
              <span>Save</span>
            )}
          </button>
        </form>
      </div>
    </div>
  );
}

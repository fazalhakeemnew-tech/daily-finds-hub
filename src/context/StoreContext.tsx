import React, { createContext, useContext, useEffect, useRef, useState } from 'react';
import { onAuthStateChanged, signInWithPopup, signOut, User } from 'firebase/auth';
import {
  collection,
  deleteDoc,
  doc,
  limit,
  onSnapshot,
  orderBy,
  query,
  serverTimestamp,
  setDoc,
  Timestamp,
  updateDoc,
  writeBatch,
} from 'firebase/firestore';
import { DEFAULT_CATALOG } from '../data/seedData';
import {
  ADMIN_EMAIL,
  auth,
  db,
  googleProvider,
  handleFirestoreError,
  OperationType,
} from '../firebase';
import {
  BlogPost,
  CatalogData,
  Category,
  ContactSubmission,
  NewsletterSubscriber,
  Product,
  ProductSection,
  SiteSettings,
} from '../types';

export interface ActionResult {
  ok: boolean;
  error?: string;
  id?: string;
}

interface StoreContextValue {
  catalog: CatalogData;
  subscribers: NewsletterSubscriber[];
  messages: ContactSubmission[];
  authReady: boolean;
  currentUser: User | null;
  adminEmailSession: string | null;
  isAdminAuthenticated: boolean;
  authError: string | null;
  clearAuthError: () => void;
  signInWithGoogle: () => Promise<ActionResult>;
  signOutAdmin: () => Promise<void>;
  uploadImageFile: (file: File) => Promise<{ ok: boolean; url?: string; error?: string }>;
  addProduct: (product: Omit<Product, 'id' | 'createdAt'>) => Promise<ActionResult>;
  updateProduct: (product: Product) => Promise<ActionResult>;
  deleteProduct: (id: string) => Promise<ActionResult>;
  addCategory: (category: Omit<Category, 'id' | 'createdAt'>) => Promise<ActionResult>;
  updateCategory: (category: Category) => Promise<ActionResult>;
  deleteCategory: (id: string) => Promise<ActionResult>;
  addPost: (post: Omit<BlogPost, 'id'>) => Promise<ActionResult>;
  updatePost: (post: BlogPost) => Promise<ActionResult>;
  deletePost: (id: string) => Promise<ActionResult>;
  updateSettings: (settings: SiteSettings) => Promise<ActionResult>;
  subscribeNewsletter: (email: string) => Promise<{ ok: boolean; message: string }>;
  submitContact: (submission: Omit<ContactSubmission, 'id' | 'submittedAt'>) => Promise<ActionResult>;
  importCatalogJson: (jsonText: string) => Promise<ActionResult>;
  resetToDefaultCatalog: () => Promise<ActionResult>;
}

const StoreContext = createContext<StoreContextValue | null>(null);

const SLUG_REGEX = /^[a-z0-9-]+$/;
const HTTP_URL_REGEX = /^https?:\/\/.+/i;
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function timestampToIso(val: unknown): string {
  if (val instanceof Timestamp) {
    return val.toDate().toISOString();
  }
  if (typeof val === 'string') return val;
  return new Date().toISOString();
}

export function validateAffiliateUrl(rawUrl: string): { ok: boolean; normalized?: string; error?: string } {
  const trimmed = rawUrl.trim();
  if (!trimmed) {
    return { ok: false, error: 'Affiliate link is required.' };
  }
  if (!HTTP_URL_REGEX.test(trimmed)) {
    return { ok: false, error: 'Affiliate link must start with https:// or http://' };
  }
  try {
    const parsed = new URL(trimmed);
    if (!parsed.hostname || !parsed.hostname.includes('.')) {
      return { ok: false, error: 'Please enter a valid store website URL.' };
    }
    if (trimmed.length > 600) {
      return { ok: false, error: 'Affiliate link must be 600 characters or fewer.' };
    }
    return { ok: true, normalized: parsed.toString() };
  } catch {
    return { ok: false, error: 'Please enter a valid URL (e.g., https://www.amazon.com/dp/...).' };
  }
}

export function toSlug(input: string): string {
  return input
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 75) || 'category';
}

function makeDocId(prefix: string): string {
  return `${prefix}-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
}

async function compressImageToDataUrl(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error('Could not read the selected image file.'));
    reader.onload = () => {
      const img = new Image();
      img.onerror = () => reject(new Error('Unsupported image format. Please choose JPG, PNG, or WebP.'));
      img.onload = () => {
        const maxWidth = 1000;
        const scale = img.width > maxWidth ? maxWidth / img.width : 1;
        const canvas = document.createElement('canvas');
        canvas.width = Math.max(1, Math.round(img.width * scale));
        canvas.height = Math.max(1, Math.round(img.height * scale));
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          resolve(String(reader.result));
          return;
        }
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
        resolve(canvas.toDataURL('image/jpeg', 0.82));
      };
      img.src = String(reader.result);
    };
    reader.readAsDataURL(file);
  });
}

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const [authReady, setAuthReady] = useState(false);
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [authError, setAuthError] = useState<string | null>(null);

  const [fsCategories, setFsCategories] = useState<Category[] | null>(null);
  const [fsProducts, setFsProducts] = useState<Product[] | null>(null);
  const [fsPosts, setFsPosts] = useState<BlogPost[] | null>(null);
  const [fsSettings, setFsSettings] = useState<SiteSettings | null>(null);

  const [subscribers, setSubscribers] = useState<NewsletterSubscriber[]>([]);
  const [messages, setMessages] = useState<ContactSubmission[]>([]);

  const seededOnceRef = useRef(false);

  const isAdminAuthenticated = Boolean(
    authReady &&
      currentUser &&
      currentUser.emailVerified &&
      currentUser.email?.trim().toLowerCase() === ADMIN_EMAIL.toLowerCase()
  );

  // Auth listener
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      setCurrentUser(user);
      setAuthReady(true);
      if (
        user &&
        (!user.emailVerified || user.email?.trim().toLowerCase() !== ADMIN_EMAIL.toLowerCase())
      ) {
        setAuthError(
          `Signed in as ${user.email || 'unknown user'}, but only ${ADMIN_EMAIL} is authorized to manage products.`
        );
      } else {
        setAuthError(null);
      }
    });
    return unsubscribe;
  }, []);

  // Public Firestore listeners (Categories, Products, Posts, Site Settings)
  useEffect(() => {
    const catQuery = query(collection(db, 'categories'), orderBy('createdAt', 'asc'), limit(50));
    const unsubCats = onSnapshot(
      catQuery,
      (snap) => {
        const items: Category[] = snap.docs.map((d) => {
          const data = d.data();
          return {
            id: d.id,
            name: String(data.name || ''),
            slug: String(data.slug || ''),
            description: String(data.description || ''),
            image: String(data.image || ''),
            authorUid: typeof data.authorUid === 'string' ? data.authorUid : undefined,
            createdAt: timestampToIso(data.createdAt),
          };
        });
        setFsCategories(items);
      },
      (error) => handleFirestoreError(error, OperationType.LIST, 'categories')
    );

    const prodQuery = query(collection(db, 'products'), orderBy('createdAt', 'desc'), limit(100));
    const unsubProds = onSnapshot(
      prodQuery,
      (snap) => {
        const items: Product[] = snap.docs.map((d) => {
          const data = d.data();
          const sec: ProductSection =
            data.section === 'today' || data.section === 'trending' || data.section === 'new'
              ? data.section
              : 'new';
          return {
            id: d.id,
            title: String(data.title || ''),
            shortDescription: String(data.shortDescription || ''),
            fullReview: String(data.fullReview || data.shortDescription || ''),
            highlights: Array.isArray(data.highlights) ? data.highlights.map(String) : [],
            considerations: Array.isArray(data.considerations)
              ? data.considerations.map(String)
              : [],
            categorySlug: String(data.categorySlug || 'home'),
            section: sec,
            isDeal: typeof data.isDeal === 'boolean' ? data.isDeal : sec === 'today',
            isTrending: typeof data.isTrending === 'boolean' ? data.isTrending : sec === 'trending',
            storeName: String(data.storeName || 'Amazon'),
            affiliateUrl: String(data.affiliateUrl || ''),
            image: String(data.image || ''),
            authorUid: typeof data.authorUid === 'string' ? data.authorUid : undefined,
            createdAt: timestampToIso(data.createdAt),
          };
        });
        setFsProducts(items);
      },
      (error) => handleFirestoreError(error, OperationType.LIST, 'products')
    );

    const postQuery = query(collection(db, 'posts'), orderBy('createdAt', 'desc'), limit(50));
    const unsubPosts = onSnapshot(
      postQuery,
      (snap) => {
        const items: BlogPost[] = snap.docs.map((d) => {
          const data = d.data();
          return {
            id: d.id,
            title: String(data.title || ''),
            slug: String(data.slug || ''),
            excerpt: String(data.excerpt || ''),
            content: Array.isArray(data.content) ? data.content.map(String) : [],
            categorySlug: String(data.categorySlug || 'home'),
            readTime: String(data.readTime || '4 min read'),
            publishedAt: String(data.publishedAt || ''),
            image: String(data.image || ''),
            authorUid: typeof data.authorUid === 'string' ? data.authorUid : undefined,
          };
        });
        setFsPosts(items);
      },
      (error) => handleFirestoreError(error, OperationType.LIST, 'posts')
    );

    const settingsQuery = query(collection(db, 'site_settings'), limit(5));
    const unsubSettings = onSnapshot(
      settingsQuery,
      (snap) => {
        const publicDoc = snap.docs.find((d) => d.id === 'public') || snap.docs[0];
        if (publicDoc) {
          const data = publicDoc.data();
          setFsSettings({
            adminEmail: ADMIN_EMAIL,
            whatsappNumber: String(data.whatsappNumber || DEFAULT_CATALOG.settings.whatsappNumber),
            contactEmail: String(data.contactEmail || DEFAULT_CATALOG.settings.contactEmail),
            websiteUrl: String(data.websiteUrl || DEFAULT_CATALOG.settings.websiteUrl),
            cloudinaryCloudName:
              typeof data.cloudinaryCloudName === 'string' ? data.cloudinaryCloudName : '',
            cloudinaryUploadPreset:
              typeof data.cloudinaryUploadPreset === 'string' ? data.cloudinaryUploadPreset : '',
          });
        } else {
          setFsSettings(DEFAULT_CATALOG.settings);
        }
      },
      (error) => handleFirestoreError(error, OperationType.LIST, 'site_settings')
    );

    return () => {
      unsubCats();
      unsubProds();
      unsubPosts();
      unsubSettings();
    };
  }, []);

  // Admin-only listeners for PII collections (Subscribers & Contact Messages)
  useEffect(() => {
    if (!authReady || !isAdminAuthenticated) {
      setSubscribers([]);
      setMessages([]);
      return;
    }

    const subQuery = query(
      collection(db, 'newsletter_subscribers'),
      orderBy('createdAt', 'desc'),
      limit(100)
    );
    const unsubSubs = onSnapshot(
      subQuery,
      (snap) => {
        setSubscribers(
          snap.docs.map((d) => ({
            id: d.id,
            email: String(d.data().email || ''),
            subscribedAt: timestampToIso(d.data().createdAt),
          }))
        );
      },
      (error) => handleFirestoreError(error, OperationType.LIST, 'newsletter_subscribers')
    );

    const msgQuery = query(
      collection(db, 'contact_messages'),
      orderBy('createdAt', 'desc'),
      limit(100)
    );
    const unsubMsgs = onSnapshot(
      msgQuery,
      (snap) => {
        setMessages(
          snap.docs.map((d) => ({
            id: d.id,
            name: String(d.data().name || ''),
            email: String(d.data().email || ''),
            subject: String(d.data().subject || ''),
            message: String(d.data().message || ''),
            submittedAt: timestampToIso(d.data().createdAt),
          }))
        );
      },
      (error) => handleFirestoreError(error, OperationType.LIST, 'contact_messages')
    );

    return () => {
      unsubSubs();
      unsubMsgs();
    };
  }, [authReady, isAdminAuthenticated]);

  // Seed default catalog into empty Firestore once when admin signs in
  useEffect(() => {
    if (
      !authReady ||
      !isAdminAuthenticated ||
      !currentUser ||
      seededOnceRef.current ||
      fsCategories === null ||
      fsProducts === null ||
      fsPosts === null
    ) {
      return;
    }

    if (fsCategories.length > 0 || fsProducts.length > 0 || fsPosts.length > 0) {
      seededOnceRef.current = true;
      return;
    }

    seededOnceRef.current = true;
    const seedFirestore = async () => {
      try {
        const batch = writeBatch(db);
        const uid = currentUser.uid;

        for (const cat of DEFAULT_CATALOG.categories) {
          batch.set(doc(db, 'categories', cat.id), {
            name: cat.name.slice(0, 80),
            slug: cat.slug.slice(0, 80),
            description: cat.description.slice(0, 300),
            image: cat.image.slice(0, 500),
            authorUid: uid,
            createdAt: serverTimestamp(),
            updatedAt: serverTimestamp(),
          });
        }

        for (const prod of DEFAULT_CATALOG.products) {
          batch.set(doc(db, 'products', prod.id), {
            title: prod.title.slice(0, 140),
            shortDescription: prod.shortDescription.slice(0, 400),
            fullReview: (prod.fullReview || prod.shortDescription).slice(0, 2500),
            highlights: prod.highlights.slice(0, 10),
            considerations: prod.considerations.slice(0, 10),
            categorySlug: prod.categorySlug.slice(0, 80),
            section: prod.section,
            isDeal: prod.section === 'today',
            isTrending: prod.section === 'trending',
            storeName: prod.storeName.slice(0, 80),
            affiliateUrl: prod.affiliateUrl.slice(0, 600),
            image: prod.image.slice(0, 500),
            authorUid: uid,
            createdAt: serverTimestamp(),
            updatedAt: serverTimestamp(),
          });
        }

        for (const post of DEFAULT_CATALOG.posts) {
          batch.set(doc(db, 'posts', post.id), {
            title: post.title.slice(0, 160),
            slug: post.slug.slice(0, 120),
            excerpt: post.excerpt.slice(0, 400),
            content: post.content.slice(0, 25),
            categorySlug: post.categorySlug.slice(0, 80),
            readTime: post.readTime.slice(0, 40),
            publishedAt: post.publishedAt.slice(0, 60),
            image: post.image.slice(0, 500),
            authorUid: uid,
            createdAt: serverTimestamp(),
            updatedAt: serverTimestamp(),
          });
        }

        batch.set(doc(db, 'site_settings', 'public'), {
          whatsappNumber: DEFAULT_CATALOG.settings.whatsappNumber,
          contactEmail: DEFAULT_CATALOG.settings.contactEmail,
          websiteUrl: DEFAULT_CATALOG.settings.websiteUrl,
          updatedByUid: uid,
          updatedAt: serverTimestamp(),
        });

        await batch.commit();
      } catch (err) {
        console.error('Initial catalog seed error:', err);
      }
    };

    void seedFirestore();
  }, [authReady, isAdminAuthenticated, currentUser, fsCategories, fsProducts, fsPosts]);

  // Effective storefront catalog (shows defaults until Firestore has items)
  const catalog: CatalogData = {
    categories:
      fsCategories && fsCategories.length > 0 ? fsCategories : DEFAULT_CATALOG.categories,
    products: fsProducts && fsProducts.length > 0 ? fsProducts : DEFAULT_CATALOG.products,
    posts: fsPosts && fsPosts.length > 0 ? fsPosts : DEFAULT_CATALOG.posts,
    settings: fsSettings || DEFAULT_CATALOG.settings,
  };

  const signInWithGoogle = async (): Promise<ActionResult> => {
    setAuthError(null);
    try {
      const result = await signInWithPopup(auth, googleProvider);
      const signedEmail = result.user.email?.trim().toLowerCase();
      if (!result.user.emailVerified || signedEmail !== ADMIN_EMAIL.toLowerCase()) {
        const msg = `Access restricted: signed in as ${result.user.email || 'unknown'}, only ${ADMIN_EMAIL} can manage products.`;
        setAuthError(msg);
        await signOut(auth);
        return { ok: false, error: msg };
      }
      return { ok: true };
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Google sign-in was cancelled or failed.';
      setAuthError(msg);
      return { ok: false, error: msg };
    }
  };

  const signOutAdmin = async () => {
    setAuthError(null);
    await signOut(auth);
  };

  const uploadImageFile = async (
    file: File
  ): Promise<{ ok: boolean; url?: string; error?: string }> => {
    if (!isAdminAuthenticated || !currentUser) {
      return { ok: false, error: 'Please sign in as the authorized owner to upload images.' };
    }
    try {
      const compressedDataUrl = await compressImageToDataUrl(file);
      const cloudName = catalog.settings.cloudinaryCloudName?.trim();
      const uploadPreset = catalog.settings.cloudinaryUploadPreset?.trim();

      // Optional Free-Tier Cloudinary unsigned upload if configured in Admin Settings
      if (cloudName && uploadPreset) {
        const formData = new FormData();
        formData.append('file', compressedDataUrl);
        formData.append('upload_preset', uploadPreset);
        const cloudResp = await fetch(
          `https://api.cloudinary.com/v1_1/${encodeURIComponent(cloudName)}/image/upload`,
          { method: 'POST', body: formData }
        );
        if (!cloudResp.ok) {
          return { ok: false, error: 'Cloudinary upload failed. Check preset settings.' };
        }
        const cloudJson = (await cloudResp.json()) as { secure_url?: string };
        if (!cloudJson.secure_url) {
          return { ok: false, error: 'Cloudinary did not return an image URL.' };
        }
        return { ok: true, url: cloudJson.secure_url };
      }

      // Default Free-Tier Server Upload protected by Firebase ID Token verification
      const idToken = await currentUser.getIdToken();
      const resp = await fetch('/api/upload-image', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${idToken}`,
        },
        body: JSON.stringify({
          dataUrl: compressedDataUrl,
          filename: file.name,
        }),
      });
      const json = (await resp.json()) as { url?: string; error?: string };
      if (!resp.ok || !json.url) {
        return { ok: false, error: json.error || 'Could not upload image.' };
      }
      return { ok: true, url: json.url };
    } catch (err) {
      return {
        ok: false,
        error: err instanceof Error ? err.message : 'Image upload failed.',
      };
    }
  };

  const addProduct = async (
    product: Omit<Product, 'id' | 'createdAt'>
  ): Promise<ActionResult> => {
    if (!isAdminAuthenticated || !currentUser) {
      return { ok: false, error: `Only ${ADMIN_EMAIL} can add products.` };
    }
    const urlCheck = validateAffiliateUrl(product.affiliateUrl);
    if (!urlCheck.ok || !urlCheck.normalized) {
      return { ok: false, error: urlCheck.error };
    }
    const title = product.title.trim().slice(0, 140);
    const shortDescription = product.shortDescription.trim().slice(0, 400);
    const storeName = product.storeName.trim().slice(0, 80);
    const categorySlug = toSlug(product.categorySlug);
    const image = product.image.trim().slice(0, 500);

    if (title.length < 2) return { ok: false, error: 'Title must be at least 2 characters.' };
    if (shortDescription.length < 4)
      return { ok: false, error: 'Short description must be at least 4 characters.' };
    if (!storeName) return { ok: false, error: 'Store name is required.' };
    if (!image) return { ok: false, error: 'Please upload or provide a product image.' };
    if (!SLUG_REGEX.test(categorySlug)) return { ok: false, error: 'Invalid category slug.' };

    const id = makeDocId('prod');
    const path = `products/${id}`;
    try {
      await setDoc(doc(db, 'products', id), {
        title,
        shortDescription,
        fullReview: (product.fullReview?.trim() || shortDescription).slice(0, 2500),
        highlights: (product.highlights || []).slice(0, 10).map((s) => s.slice(0, 300)),
        considerations: (product.considerations || []).slice(0, 10).map((s) => s.slice(0, 300)),
        categorySlug,
        section: product.section,
        isDeal: Boolean(product.isDeal),
        isTrending: Boolean(product.isTrending),
        storeName,
        affiliateUrl: urlCheck.normalized,
        image,
        authorUid: currentUser.uid,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
      return { ok: true, id };
    } catch (error) {
      handleFirestoreError(error, OperationType.CREATE, path);
    }
  };

  const updateProduct = async (updated: Product): Promise<ActionResult> => {
    if (!isAdminAuthenticated || !currentUser) {
      return { ok: false, error: `Only ${ADMIN_EMAIL} can edit products.` };
    }
    const urlCheck = validateAffiliateUrl(updated.affiliateUrl);
    if (!urlCheck.ok || !urlCheck.normalized) {
      return { ok: false, error: urlCheck.error };
    }
    const title = updated.title.trim().slice(0, 140);
    const shortDescription = updated.shortDescription.trim().slice(0, 400);
    const storeName = updated.storeName.trim().slice(0, 80);
    const categorySlug = toSlug(updated.categorySlug);
    const image = updated.image.trim().slice(0, 500);

    if (title.length < 2) return { ok: false, error: 'Title must be at least 2 characters.' };
    if (shortDescription.length < 4)
      return { ok: false, error: 'Short description must be at least 4 characters.' };
    if (!storeName) return { ok: false, error: 'Store name is required.' };
    if (!image) return { ok: false, error: 'Please upload or provide a product image.' };

    const path = `products/${updated.id}`;
    try {
      await updateDoc(doc(db, 'products', updated.id), {
        title,
        shortDescription,
        fullReview: (updated.fullReview?.trim() || shortDescription).slice(0, 2500),
        highlights: (updated.highlights || []).slice(0, 10).map((s) => s.slice(0, 300)),
        considerations: (updated.considerations || []).slice(0, 10).map((s) => s.slice(0, 300)),
        categorySlug,
        section: updated.section,
        isDeal: Boolean(updated.isDeal),
        isTrending: Boolean(updated.isTrending),
        storeName,
        affiliateUrl: urlCheck.normalized,
        image,
        updatedAt: serverTimestamp(),
      });
      return { ok: true, id: updated.id };
    } catch (error) {
      handleFirestoreError(error, OperationType.UPDATE, path);
    }
  };

  const deleteProduct = async (id: string): Promise<ActionResult> => {
    if (!isAdminAuthenticated) {
      return { ok: false, error: `Only ${ADMIN_EMAIL} can delete products.` };
    }
    const path = `products/${id}`;
    try {
      await deleteDoc(doc(db, 'products', id));
      return { ok: true };
    } catch (error) {
      handleFirestoreError(error, OperationType.DELETE, path);
    }
  };

  const addCategory = async (
    category: Omit<Category, 'id' | 'createdAt'>
  ): Promise<ActionResult> => {
    if (!isAdminAuthenticated || !currentUser) {
      return { ok: false, error: `Only ${ADMIN_EMAIL} can add categories.` };
    }
    const name = category.name.trim().slice(0, 80);
    const slug = toSlug(category.slug || name);
    const description = category.description.trim().slice(0, 300) || `Curated ${name} finds.`;
    const image =
      category.image.trim().slice(0, 500) || '/src/assets/images/category_home_1797494327670.jpg';

    if (!name) return { ok: false, error: 'Category name is required.' };
    if (!SLUG_REGEX.test(slug)) return { ok: false, error: 'Invalid category slug.' };

    const id = `cat-${slug}`.slice(0, 100);
    const path = `categories/${id}`;
    try {
      await setDoc(doc(db, 'categories', id), {
        name,
        slug,
        description,
        image,
        authorUid: currentUser.uid,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
      return { ok: true, id };
    } catch (error) {
      handleFirestoreError(error, OperationType.CREATE, path);
    }
  };

  const updateCategory = async (updated: Category): Promise<ActionResult> => {
    if (!isAdminAuthenticated) {
      return { ok: false, error: `Only ${ADMIN_EMAIL} can edit categories.` };
    }
    const name = updated.name.trim().slice(0, 80);
    const slug = toSlug(updated.slug || name);
    const description = updated.description.trim().slice(0, 300);
    const image = updated.image.trim().slice(0, 500);
    const path = `categories/${updated.id}`;
    try {
      await updateDoc(doc(db, 'categories', updated.id), {
        name,
        slug,
        description,
        image,
        updatedAt: serverTimestamp(),
      });
      return { ok: true, id: updated.id };
    } catch (error) {
      handleFirestoreError(error, OperationType.UPDATE, path);
    }
  };

  const deleteCategory = async (id: string): Promise<ActionResult> => {
    if (!isAdminAuthenticated) {
      return { ok: false, error: `Only ${ADMIN_EMAIL} can delete categories.` };
    }
    const path = `categories/${id}`;
    try {
      await deleteDoc(doc(db, 'categories', id));
      return { ok: true };
    } catch (error) {
      handleFirestoreError(error, OperationType.DELETE, path);
    }
  };

  const addPost = async (post: Omit<BlogPost, 'id'>): Promise<ActionResult> => {
    if (!isAdminAuthenticated || !currentUser) {
      return { ok: false, error: `Only ${ADMIN_EMAIL} can publish guides.` };
    }
    const id = makeDocId('post');
    const path = `posts/${id}`;
    try {
      await setDoc(doc(db, 'posts', id), {
        title: post.title.trim().slice(0, 160),
        slug: toSlug(post.slug || post.title).slice(0, 120),
        excerpt: post.excerpt.trim().slice(0, 400),
        content: post.content.slice(0, 25).map((p) => p.slice(0, 2500)),
        categorySlug: toSlug(post.categorySlug),
        readTime: (post.readTime || '4 min read').slice(0, 40),
        publishedAt: (post.publishedAt || new Date().toLocaleDateString('en-US')).slice(0, 60),
        image: post.image.trim().slice(0, 500),
        authorUid: currentUser.uid,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
      return { ok: true, id };
    } catch (error) {
      handleFirestoreError(error, OperationType.CREATE, path);
    }
  };

  const updatePost = async (updated: BlogPost): Promise<ActionResult> => {
    if (!isAdminAuthenticated) {
      return { ok: false, error: `Only ${ADMIN_EMAIL} can edit guides.` };
    }
    const path = `posts/${updated.id}`;
    try {
      await updateDoc(doc(db, 'posts', updated.id), {
        title: updated.title.trim().slice(0, 160),
        slug: toSlug(updated.slug || updated.title).slice(0, 120),
        excerpt: updated.excerpt.trim().slice(0, 400),
        content: updated.content.slice(0, 25).map((p) => p.slice(0, 2500)),
        categorySlug: toSlug(updated.categorySlug),
        readTime: (updated.readTime || '4 min read').slice(0, 40),
        publishedAt: updated.publishedAt.slice(0, 60),
        image: updated.image.trim().slice(0, 500),
        updatedAt: serverTimestamp(),
      });
      return { ok: true, id: updated.id };
    } catch (error) {
      handleFirestoreError(error, OperationType.UPDATE, path);
    }
  };

  const deletePost = async (id: string): Promise<ActionResult> => {
    if (!isAdminAuthenticated) {
      return { ok: false, error: `Only ${ADMIN_EMAIL} can delete guides.` };
    }
    const path = `posts/${id}`;
    try {
      await deleteDoc(doc(db, 'posts', id));
      return { ok: true };
    } catch (error) {
      handleFirestoreError(error, OperationType.DELETE, path);
    }
  };

  const updateSettings = async (settings: SiteSettings): Promise<ActionResult> => {
    if (!isAdminAuthenticated || !currentUser) {
      return { ok: false, error: `Only ${ADMIN_EMAIL} can update settings.` };
    }
    const path = 'site_settings/public';
    try {
      await setDoc(doc(db, 'site_settings', 'public'), {
        whatsappNumber: settings.whatsappNumber.trim().slice(0, 30),
        contactEmail: settings.contactEmail.trim().slice(0, 120),
        websiteUrl: settings.websiteUrl.trim().slice(0, 300),
        cloudinaryCloudName: (settings.cloudinaryCloudName || '').trim().slice(0, 100),
        cloudinaryUploadPreset: (settings.cloudinaryUploadPreset || '').trim().slice(0, 100),
        updatedByUid: currentUser.uid,
        updatedAt: serverTimestamp(),
      });
      return { ok: true };
    } catch (error) {
      handleFirestoreError(error, OperationType.WRITE, path);
    }
  };

  const subscribeNewsletter = async (
    email: string
  ): Promise<{ ok: boolean; message: string }> => {
    const clean = email.trim().toLowerCase();
    if (!clean || !EMAIL_REGEX.test(clean) || clean.length > 160) {
      return { ok: false, message: 'Please enter a valid email address.' };
    }
    const id = makeDocId('sub');
    const path = `newsletter_subscribers/${id}`;
    try {
      await setDoc(doc(db, 'newsletter_subscribers', id), {
        email: clean,
        createdAt: serverTimestamp(),
      });
      return { ok: true, message: 'Subscribed! Look forward to smart everyday picks in your inbox.' };
    } catch (error) {
      handleFirestoreError(error, OperationType.CREATE, path);
    }
  };

  const submitContact = async (
    submission: Omit<ContactSubmission, 'id' | 'submittedAt'>
  ): Promise<ActionResult> => {
    const name = submission.name.trim().slice(0, 100);
    const email = submission.email.trim().toLowerCase().slice(0, 160);
    const subject = (submission.subject.trim() || 'General Inquiry').slice(0, 160);
    const message = submission.message.trim().slice(0, 2000);

    if (!name || !EMAIL_REGEX.test(email) || message.length < 2) {
      return { ok: false, error: 'Please fill out name, valid email, and message.' };
    }
    const id = makeDocId('msg');
    const path = `contact_messages/${id}`;
    try {
      await setDoc(doc(db, 'contact_messages', id), {
        name,
        email,
        subject,
        message,
        createdAt: serverTimestamp(),
      });
      return { ok: true, id };
    } catch (error) {
      handleFirestoreError(error, OperationType.CREATE, path);
    }
  };

  const importCatalogJson = async (jsonText: string): Promise<ActionResult> => {
    if (!isAdminAuthenticated || !currentUser) {
      return { ok: false, error: `Only ${ADMIN_EMAIL} can import catalog backups.` };
    }
    try {
      const parsed = JSON.parse(jsonText) as CatalogData;
      if (!parsed || !Array.isArray(parsed.products) || !Array.isArray(parsed.categories)) {
        return { ok: false, error: 'Invalid backup format: missing products or categories.' };
      }
      const batch = writeBatch(db);
      const uid = currentUser.uid;
      for (const cat of parsed.categories.slice(0, 25)) {
        batch.set(doc(db, 'categories', cat.id || makeDocId('cat')), {
          name: cat.name.slice(0, 80),
          slug: toSlug(cat.slug || cat.name),
          description: cat.description.slice(0, 300),
          image: cat.image.slice(0, 500),
          authorUid: uid,
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp(),
        });
      }
      for (const prod of parsed.products.slice(0, 100)) {
        const check = validateAffiliateUrl(prod.affiliateUrl);
        if (!check.ok || !check.normalized) continue;
        batch.set(doc(db, 'products', prod.id || makeDocId('prod')), {
          title: prod.title.slice(0, 140),
          shortDescription: prod.shortDescription.slice(0, 400),
          fullReview: (prod.fullReview || prod.shortDescription).slice(0, 2500),
          highlights: (prod.highlights || []).slice(0, 10),
          considerations: (prod.considerations || []).slice(0, 10),
          categorySlug: toSlug(prod.categorySlug),
          section: prod.section || 'new',
          isDeal: typeof prod.isDeal === 'boolean' ? prod.isDeal : prod.section === 'today',
          isTrending:
            typeof prod.isTrending === 'boolean' ? prod.isTrending : prod.section === 'trending',
          storeName: prod.storeName.slice(0, 80),
          affiliateUrl: check.normalized,
          image: prod.image.slice(0, 500),
          authorUid: uid,
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp(),
        });
      }
      await batch.commit();
      return { ok: true };
    } catch (error) {
      return {
        ok: false,
        error: error instanceof Error ? error.message : 'Could not import JSON backup.',
      };
    }
  };

  const resetToDefaultCatalog = async (): Promise<ActionResult> => {
    if (!isAdminAuthenticated || !currentUser) {
      return { ok: false, error: `Only ${ADMIN_EMAIL} can reset catalog defaults.` };
    }
    try {
      const batch = writeBatch(db);
      const uid = currentUser.uid;
      for (const cat of DEFAULT_CATALOG.categories) {
        batch.set(doc(db, 'categories', cat.id), {
          name: cat.name,
          slug: cat.slug,
          description: cat.description,
          image: cat.image,
          authorUid: uid,
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp(),
        });
      }
      for (const prod of DEFAULT_CATALOG.products) {
        batch.set(doc(db, 'products', prod.id), {
          title: prod.title,
          shortDescription: prod.shortDescription,
          fullReview: prod.fullReview,
          highlights: prod.highlights,
          considerations: prod.considerations,
          categorySlug: prod.categorySlug,
          section: prod.section,
          isDeal: prod.section === 'today',
          isTrending: prod.section === 'trending',
          storeName: prod.storeName,
          affiliateUrl: prod.affiliateUrl,
          image: prod.image,
          authorUid: uid,
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp(),
        });
      }
      await batch.commit();
      return { ok: true };
    } catch (error) {
      handleFirestoreError(error, OperationType.WRITE, 'products');
    }
  };

  return (
    <StoreContext.Provider
      value={{
        catalog,
        subscribers,
        messages,
        authReady,
        currentUser,
        adminEmailSession: currentUser?.email || null,
        isAdminAuthenticated,
        authError,
        clearAuthError: () => setAuthError(null),
        signInWithGoogle,
        signOutAdmin,
        uploadImageFile,
        addProduct,
        updateProduct,
        deleteProduct,
        addCategory,
        updateCategory,
        deleteCategory,
        addPost,
        updatePost,
        deletePost,
        updateSettings,
        subscribeNewsletter,
        submitContact,
        importCatalogJson,
        resetToDefaultCatalog,
      }}
    >
      {children}
    </StoreContext.Provider>
  );
}

export function useStore() {
  const ctx = useContext(StoreContext);
  if (!ctx) {
    throw new Error('useStore must be used inside StoreProvider');
  }
  return ctx;
}

export type ProductSection = 'today' | 'trending' | 'new';

export interface Category {
  id: string;
  name: string;
  slug: string;
  description: string;
  image: string;
  authorUid?: string;
  createdAt: string;
}

export interface Product {
  id: string;
  title: string;
  shortDescription: string;
  fullReview: string;
  highlights: string[];
  considerations: string[];
  categorySlug: string;
  section: ProductSection;
  isDeal?: boolean;
  isTrending?: boolean;
  storeName: string;
  affiliateUrl: string;
  image: string;
  authorUid?: string;
  createdAt: string;
}

export interface BlogPost {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  content: string[];
  categorySlug: string;
  readTime: string;
  publishedAt: string;
  image: string;
  authorUid?: string;
}

export interface SiteSettings {
  adminEmail: string;
  whatsappNumber: string;
  contactEmail: string;
  websiteUrl: string;
  cloudinaryCloudName?: string;
  cloudinaryUploadPreset?: string;
}

export interface NewsletterSubscriber {
  id: string;
  email: string;
  subscribedAt: string;
}

export interface ContactSubmission {
  id: string;
  name: string;
  email: string;
  subject: string;
  message: string;
  submittedAt: string;
}

export interface CatalogData {
  categories: Category[];
  products: Product[];
  posts: BlogPost[];
  settings: SiteSettings;
}

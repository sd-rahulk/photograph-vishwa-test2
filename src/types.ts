export type PhotoCategory = 'all' | 'editorial' | 'architectural' | 'fine-art' | 'lifestyle';

export interface Photo {
  id: string;
  title: string;
  category: PhotoCategory;
  url: string;
  location: string;
  year: string;
  camera: string;
  lens: string;
  settings: string; // e.g., "1/160s f/1.4 ISO 200"
  story: string; // Short narrative description
  featured: boolean;
}

export interface Testimonial {
  id: string;
  author: string;
  role: string;
  quote: string;
  company?: string;
  rating: number;
}

export interface PricingPackage {
  id: string;
  name: string;
  duration: string;
  deliverables: string[];
  price: string;
  description: string;
  popular?: boolean;
}

export interface JournalPost {
  id: string;
  title: string;
  excerpt: string;
  content: string;
  date: string;
  readTime: string;
  coverUrl: string;
  category: string;
}

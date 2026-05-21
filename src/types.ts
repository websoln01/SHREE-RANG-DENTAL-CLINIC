export type Language = 'en' | 'gu';

export type ActiveTab = 
  | 'home' 
  | 'about' 
  | 'services' 
  | 'gallery' 
  | 'doctor' 
  | 'appointment' 
  | 'blog' 
  | 'contact';

export interface LocalizedString {
  en: string;
  gu: string;
}

export interface Service {
  id: string;
  title: LocalizedString;
  description: LocalizedString;
  fullDetails: LocalizedString[];
  icon: string; // lucide icon name
  priceRange?: string;
  duration?: string;
}

export interface BlogPost {
  id: string;
  title: LocalizedString;
  excerpt: LocalizedString;
  content: LocalizedString[];
  category: LocalizedString;
  readTime: string;
  date: string;
  image: string;
}

export interface Testimonial {
  id: string;
  name: string;
  rating: number;
  treatment: LocalizedString;
  review: LocalizedString;
  avatarSeed: string;
}

export interface BeforeAfterCase {
  id: string;
  title: LocalizedString;
  description: LocalizedString;
  beforeImg: string;
  afterImg: string;
}

export interface GalleryItem {
  id: string;
  category: 'interior' | 'treatment' | 'equipment' | 'smile';
  title: LocalizedString;
  image: string;
}

export interface Appointment {
  id: string;
  name: string;
  phone: string;
  email: string;
  date: string;
  time: string;
  treatmentType: string;
  notes: string;
  status: 'pending' | 'confirmed' | 'cancelled';
  createdAt: string;
}

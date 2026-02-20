// CMS-ready data models for Gallant Grace Properties

export type PropertyStatus = 'sale' | 'rent' | 'sold' | 'archived' | 'land';

export interface Property {
  id: string;
  title: string;
  location: string;
  price: number;
  priceLabel?: string;
  status: PropertyStatus;
  type: string;
  rooms?: number;
  bathrooms?: number;
  size?: string;
  image: string;
  images?: string[];
  featured?: boolean;
  description?: string;
  createdAt?: string;
  updatedAt?: string;
}

export interface Enquiry {
  id?: string;
  name: string;
  email: string;
  phone: string;
  message: string;
  propertyId?: string;
  propertyTitle?: string;
  status?: 'new' | 'contacted' | 'closed';
  createdAt?: string;
}

export interface PropertyFilter {
  type?: string;
  status?: PropertyStatus | 'available' | '';
  rooms?: string;
  minPrice?: string;
  maxPrice?: string;
  search?: string;
}

export interface HeroSlide {
  id: string;
  image: string;
  title: string;
  subtitle: string;
}

export interface NavItem {
  label: string;
  href: string;
}

export interface ContactInfo {
  phone: string;
  email: string;
  address: string;
  whatsapp: string;
}

export interface CMSConfig {
  baseUrl: string;
  apiKey?: string;
}

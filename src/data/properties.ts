import property1 from '@/assets/property-1.jpg';
import property2 from '@/assets/property-2.jpg';
import property3 from '@/assets/property-3.jpg';
import heroBg from '@/assets/hero-bg.jpg';
import { Property, ContactInfo, NavItem, HeroSlide } from '@/types';

export const navItems: NavItem[] = [
  { label: 'Home', href: '/' },
  { label: 'About Us', href: '/about' },
  { label: 'Services', href: '/services' },
  { label: 'Properties', href: '/properties' },
  { label: 'Contact', href: '/contact' },
];

export const contactInfo: ContactInfo = {
  phone: '+234 810 XXX XXXX',
  email: 'info@gallantgraceproperties.ng',
  address: 'Suite 29A Anon Plaza - Adjacent Awuj, Hotel, Gocia Junction, FCT- Abuja Nigeria',
  whatsapp: '+234810XXXXXXX',
};

// Hero slides for the homepage carousel
export const heroSlides: HeroSlide[] = [
  {
    id: '1',
    image: heroBg,
    title: 'Find Your Dream Home',
    subtitle: 'Discover luxury properties in prime Abuja locations',
  },
  {
    id: '2',
    image: property1,
    title: 'Premium Real Estate',
    subtitle: 'Exclusive homes for discerning buyers',
  },
  {
    id: '3',
    image: property2,
    title: 'Invest in Your Future',
    subtitle: 'Prime land and commercial properties available',
  },
];

export const properties: Property[] = [
  {
    id: '1',
    title: 'Luxury Duplex in Maitama District',
    location: 'Maitama, Abuja',
    price: 1800000,
    priceLabel: '$1.8 Million',
    status: 'sale',
    type: 'Duplex',
    rooms: 5,
    bathrooms: 4,
    size: '450 sqm',
    image: property1,
    featured: true,
    description: 'A stunning luxury duplex in the heart of Maitama with modern finishes and breathtaking views.',
    createdAt: '2024-01-15',
  },
  {
    id: '2',
    title: 'Modern Apartment in Wuse 2',
    location: 'Wuse 2, Abuja',
    price: 7500000,
    priceLabel: '₦7,500,000/year',
    status: 'rent',
    type: 'Apartment',
    rooms: 3,
    bathrooms: 2,
    size: '180 sqm',
    image: property2,
    featured: true,
    description: 'Contemporary apartment with state-of-the-art amenities in a prime location.',
    createdAt: '2024-01-20',
  },
  {
    id: '3',
    title: 'Prime Land in Gwarinpa',
    location: 'Gwarinpa, Abuja',
    price: 450000,
    priceLabel: '$450,000',
    status: 'sale',
    type: 'Land',
    size: '1000 sqm',
    image: property3,
    featured: true,
    description: 'Strategic land in the fast-developing Gwarinpa area, perfect for residential or commercial development.',
    createdAt: '2024-02-01',
  },
  {
    id: '4',
    title: 'Executive Villa in Asokoro',
    location: 'Asokoro, Abuja',
    price: 3500000,
    priceLabel: '$3.5 Million',
    status: 'sold',
    type: 'Villa',
    rooms: 6,
    bathrooms: 5,
    size: '600 sqm',
    image: property1,
    featured: false,
    description: 'Exclusive executive villa with private pool and landscaped gardens.',
    createdAt: '2024-01-10',
  },
  {
    id: '5',
    title: 'Serviced Apartment in CBD',
    location: 'Central Business District',
    price: 5000000,
    priceLabel: '₦5,000,000/year',
    status: 'rent',
    type: 'Apartment',
    rooms: 2,
    bathrooms: 2,
    size: '120 sqm',
    image: property2,
    featured: false,
    description: 'Fully serviced apartment in the heart of Abuja CBD with 24/7 security.',
    createdAt: '2024-02-05',
  },
  {
    id: '6',
    title: 'Commercial Land in Jabi',
    location: 'Jabi District',
    price: 800000,
    priceLabel: '$800,000',
    status: 'sale',
    type: 'Land',
    size: '2000 sqm',
    image: property3,
    featured: false,
    description: 'Prime commercial land suitable for office complex or shopping center.',
    createdAt: '2024-02-10',
  },
];

export const propertyTypes = [
  'All Types',
  'Duplex',
  'Apartment',
  'Villa',
  'Bungalow',
  'Penthouse',
  'Land',
];

export const roomOptions = ['Any', '1', '2', '3', '4', '5+'];

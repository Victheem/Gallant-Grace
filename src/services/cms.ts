/**
 * CMS Service Layer
 * 
 * This service abstracts CMS operations for easy integration with:
 * - Contentful
 * - Sanity
 * - Strapi
 * - Or any headless CMS
 * 
 * Currently uses mock data. Replace with actual CMS API calls.
 */

import { Property, Enquiry, HeroSlide, PropertyFilter, PropertyStatus } from '@/types';
import { properties as mockProperties, heroSlides as mockSlides } from '@/data/properties';

// CMS Configuration - Replace with your CMS credentials
const CMS_CONFIG = {
  // For Contentful:
  // baseUrl: 'https://cdn.contentful.com/spaces/YOUR_SPACE_ID',
  // apiKey: 'YOUR_ACCESS_TOKEN',
  
  // For Sanity:
  // baseUrl: 'https://YOUR_PROJECT_ID.api.sanity.io/v2021-10-21/data/query/production',
  
  // Mock mode
  useMockData: true,
};

/**
 * Fetch all properties from CMS
 */
export async function fetchProperties(filter?: PropertyFilter): Promise<Property[]> {
  if (CMS_CONFIG.useMockData) {
    return filterProperties(mockProperties, filter);
  }

  // TODO: Replace with actual CMS API call
  // Example for Contentful:
  // const response = await fetch(`${CMS_CONFIG.baseUrl}/entries?content_type=property`, {
  //   headers: { Authorization: `Bearer ${CMS_CONFIG.apiKey}` }
  // });
  // const data = await response.json();
  // return transformContentfulProperties(data.items);

  return [];
}

/**
 * Fetch a single property by ID
 */
export async function fetchPropertyById(id: string): Promise<Property | null> {
  if (CMS_CONFIG.useMockData) {
    return mockProperties.find(p => p.id === id) || null;
  }

  // TODO: Replace with actual CMS API call
  return null;
}

/**
 * Fetch featured properties
 */
export async function fetchFeaturedProperties(): Promise<Property[]> {
  if (CMS_CONFIG.useMockData) {
    return mockProperties.filter(p => p.featured && p.status !== 'archived');
  }

  // TODO: Replace with actual CMS API call
  return [];
}

/**
 * Fetch hero slides from CMS
 */
export async function fetchHeroSlides(): Promise<HeroSlide[]> {
  if (CMS_CONFIG.useMockData) {
    return mockSlides;
  }

  // TODO: Replace with actual CMS API call
  return [];
}

/**
 * Submit an enquiry to CMS
 */
export async function submitEnquiry(enquiry: Omit<Enquiry, 'id' | 'status' | 'createdAt'>): Promise<boolean> {
  if (CMS_CONFIG.useMockData) {
    console.log('Enquiry submitted (mock):', enquiry);
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 1000));
    return true;
  }

  // TODO: Replace with actual CMS API call
  // Example for Contentful Management API:
  // const response = await fetch(`${CMS_CONFIG.baseUrl}/entries`, {
  //   method: 'POST',
  //   headers: {
  //     'Authorization': `Bearer ${CMS_CONFIG.apiKey}`,
  //     'Content-Type': 'application/vnd.contentful.management.v1+json',
  //     'X-Contentful-Content-Type': 'enquiry'
  //   },
  //   body: JSON.stringify({ fields: { ...enquiry } })
  // });
  // return response.ok;

  return false;
}

/**
 * Filter properties based on criteria
 */
function filterProperties(properties: Property[], filter?: PropertyFilter): Property[] {
  if (!filter) return properties.filter(p => p.status !== 'archived');

  return properties.filter(property => {
    // Exclude archived unless specifically requested
    if (property.status === 'archived' && filter.status !== 'archived') {
      return false;
    }

    // Filter by status
    if (filter.status) {
      if (filter.status === 'available') {
        // Available = sale or rent (not sold/archived)
        if (property.status !== 'sale' && property.status !== 'rent') {
          return false;
        }
      } else if (property.status !== filter.status) {
        return false;
      }
    }

    // Filter by type
    if (filter.type && filter.type !== 'all types') {
      if (property.type.toLowerCase() !== filter.type.toLowerCase()) {
        return false;
      }
    }

    // Filter by rooms
    if (filter.rooms && filter.rooms !== 'any') {
      const roomCount = parseInt(filter.rooms);
      if (!isNaN(roomCount) && property.rooms !== roomCount) {
        return false;
      }
    }

    // Filter by search term
    if (filter.search) {
      const searchLower = filter.search.toLowerCase();
      const matchesTitle = property.title.toLowerCase().includes(searchLower);
      const matchesLocation = property.location.toLowerCase().includes(searchLower);
      const matchesType = property.type.toLowerCase().includes(searchLower);
      if (!matchesTitle && !matchesLocation && !matchesType) {
        return false;
      }
    }

    return true;
  });
}

/**
 * Get available property statuses for filtering
 */
export function getStatusOptions(): { value: PropertyStatus | 'available' | ''; label: string }[] {
  return [
    { value: '', label: 'All Properties' },
    { value: 'available', label: 'Available' },
    { value: 'sale', label: 'For Sale' },
    { value: 'rent', label: 'For Rent' },
    { value: 'sold', label: 'Sold' },
  ];
}

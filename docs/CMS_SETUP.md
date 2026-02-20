# CMS Integration Guide

This document explains how to connect your Gallant Grace Properties website to an external CMS for content management.

## Current Setup

The website currently uses **mock data** in `src/data/properties.ts`. To enable live content management, you'll need to:

1. Set up a CMS account (Contentful, Sanity, or similar)
2. Create content models
3. Update the CMS service configuration

---

## Option 1: Contentful (Recommended)

### Setup Steps

1. **Create Account**: Visit [contentful.com](https://www.contentful.com) and create a free account
2. **Create a Space**: This is your content container
3. **Create Content Models**:

#### Property Content Type
| Field | Type | Required |
|-------|------|----------|
| title | Short text | Yes |
| slug | Short text (unique) | Yes |
| location | Short text | Yes |
| price | Number | Yes |
| priceLabel | Short text | No |
| status | Short text (sale/rent/sold/archived) | Yes |
| type | Short text | Yes |
| rooms | Number | No |
| bathrooms | Number | No |
| size | Short text | No |
| image | Media | Yes |
| images | Media (multiple) | No |
| description | Long text | No |
| featured | Boolean | No |

#### Enquiry Content Type
| Field | Type | Required |
|-------|------|----------|
| name | Short text | Yes |
| email | Short text | Yes |
| phone | Short text | Yes |
| message | Long text | Yes |
| propertyId | Short text | No |
| propertyTitle | Short text | No |
| status | Short text | Yes |

#### Hero Slide Content Type
| Field | Type | Required |
|-------|------|----------|
| image | Media | Yes |
| title | Short text | Yes |
| subtitle | Short text | No |

4. **Get API Keys**:
   - Go to Settings > API Keys
   - Create a new API key
   - Copy the Space ID and Access Token

### Update CMS Service

Edit `src/services/cms.ts`:

```typescript
const CMS_CONFIG = {
  useMockData: false,
  baseUrl: 'https://cdn.contentful.com/spaces/YOUR_SPACE_ID',
  apiKey: 'YOUR_ACCESS_TOKEN',
};
```

---

## Option 2: Sanity

### Setup Steps

1. **Install Sanity CLI**: `npm install -g @sanity/cli`
2. **Create Project**: `sanity init`
3. **Define Schemas** in your Sanity studio

### Property Schema
```javascript
export default {
  name: 'property',
  title: 'Property',
  type: 'document',
  fields: [
    { name: 'title', type: 'string' },
    { name: 'slug', type: 'slug', options: { source: 'title' } },
    { name: 'location', type: 'string' },
    { name: 'price', type: 'number' },
    { name: 'priceLabel', type: 'string' },
    { name: 'status', type: 'string', options: { list: ['sale', 'rent', 'sold', 'archived'] } },
    { name: 'type', type: 'string' },
    { name: 'rooms', type: 'number' },
    { name: 'bathrooms', type: 'number' },
    { name: 'size', type: 'string' },
    { name: 'image', type: 'image' },
    { name: 'images', type: 'array', of: [{ type: 'image' }] },
    { name: 'description', type: 'text' },
    { name: 'featured', type: 'boolean' },
  ],
};
```

---

## Architecture Overview

```
┌─────────────────┐     ┌─────────────────┐     ┌─────────────────┐
│                 │     │                 │     │                 │
│   CMS Admin     │────▶│   CMS API       │────▶│   Website       │
│   (Contentful/  │     │   (REST/GraphQL)│     │   (React)       │
│    Sanity)      │     │                 │     │                 │
│                 │     │                 │     │                 │
└─────────────────┘     └─────────────────┘     └─────────────────┘
     Admin adds              API serves            Website displays
     content                 JSON data             properties
```

## File Structure

```
src/
├── services/
│   └── cms.ts          # CMS API integration layer
├── types/
│   └── index.ts        # TypeScript interfaces
├── data/
│   └── properties.ts   # Mock data (fallback)
└── components/
    ├── PropertyCard.tsx
    ├── EnquiryForm.tsx
    └── HeroSlider.tsx
```

## Security Notes

- Never expose CMS write tokens in frontend code
- Use read-only API keys for the website
- Enquiry submissions should go through a backend/serverless function
- Consider enabling Lovable Cloud for secure API key storage

---

## Daily Content Management

Once connected, your admin can:

1. **Add Properties**: Create new listings with photos, price, and details
2. **Update Status**: Change from "For Sale" to "Sold" with one click
3. **Archive Properties**: Remove old listings from the website
4. **Manage Hero Slides**: Update homepage carousel images
5. **View Enquiries**: See all form submissions in the CMS dashboard

---

## Need Help?

For CMS setup assistance, refer to:
- [Contentful Documentation](https://www.contentful.com/developers/docs/)
- [Sanity Documentation](https://www.sanity.io/docs)

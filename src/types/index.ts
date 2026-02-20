// Type definitions for real estate application

// Property type definition
export interface Property {
    id: string;
    title: string;
    description: string;
    price: number;
    location: string;
    bedrooms: number;
    bathrooms: number;
    squareFeet: number;
    images: string[];
    agents: Agent[];
}

// Agent type definition
export interface Agent {
    id: string;
    name: string;
    contactNumber: string;
    email: string;
    properties: Property[];
}

// User type definition
export interface User {
    id: string;
    username: string;
    email: string;
    favorites: Property[];
}

// Filter type definition
export interface Filter {
    location?: string;
    minPrice?: number;
    maxPrice?: number;
    bedrooms?: number;
    bathrooms?: number;
}
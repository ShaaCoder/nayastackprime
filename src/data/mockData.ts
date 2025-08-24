import { Property, Agent, Lead, User } from '../types';

export const properties: Property[] = [
  {
    id: '1',
    title: 'Modern Downtown Loft',
    description: 'Stunning modern loft in the heart of downtown with panoramic city views, high ceilings, and premium finishes throughout.',
    price: 850000,
    type: 'apartment',
    status: 'for-sale',
    bedrooms: 2,
    bathrooms: 2,
    sqft: 1200,
    yearBuilt: 2020,
    address: {
      street: '123 Main Street, Unit 15A',
      city: 'New York',
      state: 'NY',
      zipCode: '10001'
    },
    images: [
      'https://images.pexels.com/photos/1643383/pexels-photo-1643383.jpeg',
      'https://images.pexels.com/photos/2635038/pexels-photo-2635038.jpeg',
      'https://images.pexels.com/photos/1571460/pexels-photo-1571460.jpeg'
    ],
    features: ['City Views', 'High Ceilings', 'Modern Kitchen', 'Hardwood Floors', 'In-Unit Laundry', 'Doorman'],
    agentId: '1',
    createdAt: '2024-01-15T10:00:00Z',
    updatedAt: '2024-01-20T10:00:00Z'
  },
  {
    id: '2',
    title: 'Charming Victorian Home',
    description: 'Beautifully restored Victorian home featuring original hardwood floors, stained glass windows, and a wraparound porch.',
    price: 675000,
    type: 'house',
    status: 'for-sale',
    bedrooms: 4,
    bathrooms: 3,
    sqft: 2400,
    yearBuilt: 1895,
    address: {
      street: '456 Oak Avenue',
      city: 'San Francisco',
      state: 'CA',
      zipCode: '94102'
    },
    images: [
      'https://images.pexels.com/photos/1396122/pexels-photo-1396122.jpeg',
      'https://images.pexels.com/photos/1571468/pexels-photo-1571468.jpeg',
      'https://images.pexels.com/photos/1643384/pexels-photo-1643384.jpeg'
    ],
    features: ['Original Hardwood', 'Stained Glass', 'Wraparound Porch', 'Updated Kitchen', 'Garden', 'Period Details'],
    agentId: '2',
    createdAt: '2024-01-10T10:00:00Z',
    updatedAt: '2024-01-18T10:00:00Z'
  },
  {
    id: '3',
    title: 'Luxury Waterfront Condo',
    description: 'Spectacular waterfront condominium with floor-to-ceiling windows, private balcony, and resort-style amenities.',
    price: 1250000,
    type: 'condo',
    status: 'for-sale',
    bedrooms: 3,
    bathrooms: 2,
    sqft: 1800,
    yearBuilt: 2018,
    address: {
      street: '789 Harbor Drive, Unit 25B',
      city: 'Miami',
      state: 'FL',
      zipCode: '33101'
    },
    images: [
      'https://images.pexels.com/photos/2635038/pexels-photo-2635038.jpeg',
      'https://images.pexels.com/photos/1643383/pexels-photo-1643383.jpeg',
      'https://images.pexels.com/photos/2121121/pexels-photo-2121121.jpeg'
    ],
    features: ['Waterfront Views', 'Private Balcony', 'Resort Amenities', 'Concierge', 'Valet Parking', 'Gym'],
    agentId: '1',
    createdAt: '2024-01-12T10:00:00Z',
    updatedAt: '2024-01-22T10:00:00Z'
  },
  {
    id: '4',
    title: 'Cozy Suburban Townhouse',
    description: 'Perfect family home in quiet neighborhood with modern updates, private patio, and excellent school district.',
    price: 450000,
    type: 'townhouse',
    status: 'for-sale',
    bedrooms: 3,
    bathrooms: 2,
    sqft: 1500,
    yearBuilt: 2010,
    address: {
      street: '321 Maple Lane',
      city: 'Austin',
      state: 'TX',
      zipCode: '78701'
    },
    images: [
      'https://images.pexels.com/photos/1396122/pexels-photo-1396122.jpeg',
      'https://images.pexels.com/photos/1571460/pexels-photo-1571460.jpeg',
      'https://images.pexels.com/photos/1643384/pexels-photo-1643384.jpeg'
    ],
    features: ['Private Patio', 'Updated Kitchen', 'Great Schools', 'Quiet Neighborhood', 'Two-Car Garage', 'Storage'],
    agentId: '3',
    createdAt: '2024-01-08T10:00:00Z',
    updatedAt: '2024-01-16T10:00:00Z'
  },
  {
    id: '5',
    title: 'Spacious Ranch Home',
    description: 'Single-story ranch home on large lot with open floor plan, updated kitchen, and beautiful landscaping.',
    price: 3200,
    type: 'house',
    status: 'for-rent',
    bedrooms: 4,
    bathrooms: 3,
    sqft: 2200,
    yearBuilt: 1985,
    address: {
      street: '654 Pine Street',
      city: 'Denver',
      state: 'CO',
      zipCode: '80202'
    },
    images: [
      'https://images.pexels.com/photos/1571468/pexels-photo-1571468.jpeg',
      'https://images.pexels.com/photos/2635038/pexels-photo-2635038.jpeg',
      'https://images.pexels.com/photos/1643383/pexels-photo-1643383.jpeg'
    ],
    features: ['Large Lot', 'Open Floor Plan', 'Updated Kitchen', 'Landscaping', 'Single Story', 'Family Room'],
    agentId: '2',
    createdAt: '2024-01-14T10:00:00Z',
    updatedAt: '2024-01-19T10:00:00Z'
  },
  {
    id: '6',
    title: 'Modern Studio Apartment',
    description: 'Sleek studio apartment in trendy neighborhood with modern amenities and excellent walkability score.',
    price: 2100,
    type: 'apartment',
    status: 'for-rent',
    bedrooms: 1,
    bathrooms: 1,
    sqft: 600,
    yearBuilt: 2022,
    address: {
      street: '987 Broadway, Unit 8C',
      city: 'Seattle',
      state: 'WA',
      zipCode: '98101'
    },
    images: [
      'https://images.pexels.com/photos/2121121/pexels-photo-2121121.jpeg',
      'https://images.pexels.com/photos/1571460/pexels-photo-1571460.jpeg',
      'https://images.pexels.com/photos/1396122/pexels-photo-1396122.jpeg'
    ],
    features: ['Modern Design', 'Walk Score 95', 'Rooftop Deck', 'Fitness Center', 'Pet Friendly', 'Transit Access'],
    agentId: '3',
    createdAt: '2024-01-20T10:00:00Z',
    updatedAt: '2024-01-25T10:00:00Z'
  }
];

export const agents: Agent[] = [
  {
    id: '1',
    name: 'Sarah Johnson',
    email: 'sarah.johnson@realestate.com',
    phone: '(555) 123-4567',
    avatar: 'https://images.pexels.com/photos/3756679/pexels-photo-3756679.jpeg',
    bio: 'With over 8 years of experience in luxury real estate, Sarah specializes in high-end properties in Manhattan and Brooklyn. She has consistently been a top performer, helping clients navigate complex transactions.',
    specialties: ['Luxury Properties', 'Manhattan', 'Brooklyn', 'Investment Properties'],
    experience: 8,
    properties: ['1', '3'],
    rating: 4.9,
    reviews: 127,
    createdAt: '2020-03-15T10:00:00Z'
  },
  {
    id: '2',
    name: 'Michael Chen',
    email: 'michael.chen@realestate.com',
    phone: '(555) 234-5678',
    avatar: 'https://images.pexels.com/photos/2379004/pexels-photo-2379004.jpeg',
    bio: 'Michael brings 12 years of experience in residential real estate with a focus on family homes and first-time buyers. His patient approach and market knowledge make him a trusted advisor.',
    specialties: ['First-Time Buyers', 'Family Homes', 'Residential', 'Market Analysis'],
    experience: 12,
    properties: ['2', '5'],
    rating: 4.8,
    reviews: 203,
    createdAt: '2018-06-20T10:00:00Z'
  },
  {
    id: '3',
    name: 'Emily Rodriguez',
    email: 'emily.rodriguez@realestate.com',
    phone: '(555) 345-6789',
    avatar: 'https://images.pexels.com/photos/3844788/pexels-photo-3844788.jpeg',
    bio: 'Emily is a rising star in real estate with 5 years of experience. She specializes in modern properties and rental markets, particularly in urban areas. Her tech-savvy approach resonates with younger clients.',
    specialties: ['Modern Properties', 'Rentals', 'Urban Markets', 'Technology Integration'],
    experience: 5,
    properties: ['4', '6'],
    rating: 4.7,
    reviews: 89,
    createdAt: '2021-01-10T10:00:00Z'
  }
];

export const leads: Lead[] = [
  {
    id: '1',
    name: 'John Smith',
    email: 'john.smith@email.com',
    phone: '(555) 111-2222',
    message: 'Interested in the downtown loft. Would like to schedule a viewing.',
    propertyId: '1',
    agentId: '1',
    status: 'new',
    source: 'website',
    createdAt: '2024-01-25T14:30:00Z',
    updatedAt: '2024-01-25T14:30:00Z'
  },
  {
    id: '2',
    name: 'Lisa Davis',
    email: 'lisa.davis@email.com',
    phone: '(555) 333-4444',
    message: 'Looking for a family home in Austin area. Budget around $500k.',
    agentId: '3',
    status: 'contacted',
    source: 'referral',
    createdAt: '2024-01-24T09:15:00Z',
    updatedAt: '2024-01-25T10:20:00Z'
  },
  {
    id: '3',
    name: 'Robert Wilson',
    email: 'robert.wilson@email.com',
    phone: '(555) 555-6666',
    message: 'Interested in luxury waterfront properties in Miami.',
    propertyId: '3',
    agentId: '1',
    status: 'qualified',
    source: 'social',
    createdAt: '2024-01-23T16:45:00Z',
    updatedAt: '2024-01-25T11:30:00Z'
  }
];

export const users: User[] = [
  {
    id: '1',
    name: 'Admin User',
    email: 'admin@realestate.com',
    role: 'admin',
    avatar: 'https://images.pexels.com/photos/3756679/pexels-photo-3756679.jpeg',
    createdAt: '2023-01-01T10:00:00Z',
    lastLogin: '2024-01-25T08:00:00Z'
  },
  {
    id: '2',
    name: 'Sarah Johnson',
    email: 'sarah.johnson@realestate.com',
    role: 'agent',
    avatar: 'https://images.pexels.com/photos/3756679/pexels-photo-3756679.jpeg',
    createdAt: '2020-03-15T10:00:00Z',
    lastLogin: '2024-01-25T09:15:00Z'
  },
  {
    id: '3',
    name: 'Michael Chen',
    email: 'michael.chen@realestate.com',
    role: 'agent',
    avatar: 'https://images.pexels.com/photos/2379004/pexels-photo-2379004.jpeg',
    createdAt: '2018-06-20T10:00:00Z',
    lastLogin: '2024-01-24T17:30:00Z'
  },
  {
    id: '4',
    name: 'Emily Rodriguez',
    email: 'emily.rodriguez@realestate.com',
    role: 'agent',
    avatar: 'https://images.pexels.com/photos/3844788/pexels-photo-3844788.jpeg',
    createdAt: '2021-01-10T10:00:00Z',
    lastLogin: '2024-01-25T07:45:00Z'
  }
];
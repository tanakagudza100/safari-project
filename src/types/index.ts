// ===== WILDERNESS NAMIBIA TYPE DEFINITIONS =====
// Core types for camps, experiences, accommodations, and user management

export interface Camp {
  id: string;
  name: string;
  slug: string;
  tagline: string;
  description: string;
  location: string;
  region: 'Damaraland' | 'Skeleton Coast' | 'Sossusvlei' | 'Hoanib';
  maxGuests: number;
  roomCount: number;
  latitude?: number;
  longitude?: number;
  heroImage: string;
  gallery: CampImage[];
  accommodation: Accommodation;
  experiences: Experience[];
  wildlife: Wildlife[];
  facilities: Facility[];
  cuisine: CuisineInfo;
  rates: Rate[];
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
}

export interface CampImage {
  id: string;
  campId: string;
  src: string;
  alt: string;
  category: 'hero' | 'accommodation' | 'cuisine' | 'wildlife' | 'activities' | 'gallery' | 'experience';
  isFeatured: boolean;
  sortOrder: number;
  caption?: string;
}

export interface Accommodation {
  roomCount: number;
  description: string;
  features: string[];
  roomTypes: RoomType[];
  amenities: string[];
}

export interface RoomType {
  name: string;
  description: string;
  capacity: number;
  features: string[];
  images: string[];
}

export interface Experience {
  id: string;
  campId: string;
  title: string;
  description: string;
  category: 'wildlife' | 'cultural' | 'adventure' | 'wellness' | 'scenic';
  duration: string;
  difficulty?: 'Easy' | 'Moderate' | 'Challenging';
  images: string[];
  highlights: string[];
  included: string[];
  seasonality?: string;
}

export interface Wildlife {
  name: string;
  description: string;
  scientificName?: string;
  category: 'mammal' | 'bird' | 'reptile' | 'amphibian' | 'fish';
  conservationStatus?: string;
  bestTimeToSee?: string;
  image?: string;
}

export interface Facility {
  id: string;
  name: string;
  description: string;
  icon: string;
  category: 'accommodation' | 'dining' | 'wellness' | 'activities' | 'services';
}

export interface CuisineInfo {
  description: string;
  philosophy: string;
  highlights: string[];
  dietaryOptions: string[];
  localIngredients: string[];
  diningExperiences: DiningExperience[];
}

export interface DiningExperience {
  name: string;
  description: string;
  time: string;
  setting: string;
  image?: string;
}

export interface Rate {
  id: string;
  campId: string;
  season: string;
  ratePerPersonPerNight: number;
  currency: 'ZAR' | 'USD';
  validFrom: Date;
  validTo: Date;
  includes: string[];
  excludes?: string[];
  minimumStay?: number;
  notes?: string;
}

export interface User {
  id: string;
  auth0Id: string;
  email: string;
  name: string;
  role: 'admin' | 'user';
  avatar?: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface Inquiry {
  id: string;
  name: string;
  email: string;
  phone?: string;
  campIds: string[];
  preferredDates: {
    checkin: Date;
    checkout: Date;
  };
  guests: number;
  message: string;
  status: 'new' | 'contacted' | 'quoted' | 'booked' | 'closed';
  createdAt: Date;
}

// ===== UI COMPONENT TYPES =====

export interface ButtonProps {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  children: React.ReactNode;
  onClick?: () => void;
  disabled?: boolean;
  type?: 'button' | 'submit' | 'reset';
  className?: string;
}

export interface CardProps {
  children: React.ReactNode;
  className?: string;
  hover?: boolean;
}

export interface ImageProps {
  src: string;
  alt: string;
  width?: number;
  height?: number;
  className?: string;
  priority?: boolean;
  fill?: boolean;
}

// ===== API RESPONSE TYPES =====

export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  message?: string;
  error?: string;
}

export interface PaginatedResponse<T> {
  success: boolean;
  data: T[];
  pagination: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
}

// ===== FORM TYPES =====

export interface ContactFormData {
  name: string;
  email: string;
  phone?: string;
  campId?: string;
  preferredDates?: {
    checkin: string;
    checkout: string;
  };
  guests: number;
  message: string;
}

export interface NewsletterFormData {
  firstName: string;
  lastName: string;
  email: string;
  country: string;
}

// ===== UTILITY TYPES =====

export type CampSlug = 'doro-nawas' | 'damaraland-camp' | 'hoanib-skeleton-coast' | 'little-kulala';

export type ImageCategory = CampImage['category'];

export type ExperienceCategory = Experience['category'];

export type Region = Camp['region'];

export type UserRole = User['role'];

export type InquiryStatus = Inquiry['status'];
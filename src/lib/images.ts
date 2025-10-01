// ===== IMAGE UTILITIES =====
// Utilities for handling camp images, optimization, and galleries

import { CampImage, ImageCategory } from '@/types';

// Image base paths for different camps
export const IMAGE_PATHS = {
  'doro-nawas': '/images/doro-nawas-camp',
  'damaraland-camp': '/images/damaraland-camp',
  'hoanib-skeleton-coast': '/images/hoanib-skeleton-camp',
  'little-kulala': '/images/kulala-camp',
  'experiences': '/images/experience-camps',
  'hero': '/images/home-page'
} as const;

// Image file mappings for each camp
export const CAMP_IMAGES = {
  'doro-nawas': [
    'Wilderness Doro Nawas_1.jpg',
    'Wilderness Doro Nawas_2.jpg',
    'Wilderness Doro Nawas_3.jpg',
    'Wilderness Doro Nawas_4.jpg',
    'Wilderness Doro Nawas_5.jpg',
    'Wilderness Doro Nawas_6.jpg',
    'Wilderness Doro Nawas_7.jpg',
    'Wilderness Doro Nawas_8.JPG',
    'Wilderness Doro Nawas_9.jpg',
    'Wilderness Doro Nawas_10.jpg'
  ],
  'damaraland-camp': [
    'Wilderness Damaraland Camp_1.jpg',
    'Wilderness Damaraland Camp_2.jpg',
    'Wilderness Damaraland Camp_3.jpg',
    'Wilderness Damaraland Camp_4.jpg',
    'Wilderness Damaraland Camp_5.jpg',
    'Wilderness Damaraland Camp_6.jpg',
    'Wilderness Damaraland Camp_7.jpg',
    'Wilderness Damaraland Camp_8.jpg',
    'Wilderness Damaraland Camp_9.jpg',
    'Wilderness Damaraland Camp_10.jpg'
  ],
  'hoanib-skeleton-coast': [
    'Wilderness Hoanib Skeleton Coast Camp_1.jpg',
    'Wilderness Hoanib Skeleton Coast Camp_2.jpg',
    'Wilderness Hoanib Skeleton Coast Camp_3.jpg',
    'Wilderness Hoanib Skeleton Coast Camp.jpg'
  ],
  'little-kulala': [
    'units_family_littlekulala_teagancunniffe_064.jpg',
    'Wilderness Little Kulala_1.jpg',
    'Wilderness Little Kulala_2.jpg',
    'Wilderness Little Kulala_3.jpg',
    'Wilderness Little Kulala_4.jpg',
    'Wilderness Little Kulala.jpg'
  ],
  'experiences': [
    '1758190858744doronawas-namibia07-25n-rix61.jpg',
    '1758191407155standardroomdoronawastcunniffe016.jpg',
    '1758191407156db2041.jpg',
    '1758191665162oevans-1636.jpg',
    '1758192020545flower-2.jpg',
    'doronawas_02-19-27e.jpg',
    'Wilderness Doro Nawas_1.jpg',
    'Wilderness Doro Nawas_2.jpg',
    'Wilderness Doro Nawas.jpg'
  ]
} as const;

// Hero image for homepage
export const HERO_IMAGE = '/images/home-page/1741347488261_Final-Hoanib-11.jpg';

// ===== UTILITY FUNCTIONS =====

/**
 * Get the full image path for a camp and filename
 */
export const getCampImagePath = (campSlug: keyof typeof IMAGE_PATHS, filename: string): string => {
  return `${IMAGE_PATHS[campSlug]}/${filename}`;
};

/**
 * Get all images for a specific camp
 */
export const getCampImages = (campSlug: keyof typeof CAMP_IMAGES): string[] => {
  const images = CAMP_IMAGES[campSlug];
  const basePath = IMAGE_PATHS[campSlug];
  return images.map(image => `${basePath}/${image}`);
};

/**
 * Get hero image for a camp (first image)
 */
export const getCampHeroImage = (campSlug: keyof typeof CAMP_IMAGES): string => {
  const images = getCampImages(campSlug);
  return images[0] || '/images/placeholder.jpg';
};

/**
 * Get images by category for a camp
 */
export const getImagesByCategory = (images: CampImage[], category: ImageCategory): CampImage[] => {
  return images.filter(image => image.category === category);
};

/**
 * Get featured images for a camp
 */
export const getFeaturedImages = (images: CampImage[]): CampImage[] => {
  return images.filter(image => image.isFeatured).sort((a, b) => a.sortOrder - b.sortOrder);
};

/**
 * Generate srcSet for responsive images
 */
export const generateSrcSet = (src: string, sizes: number[] = [640, 750, 828, 1080, 1200]): string => {
  return sizes
    .map(size => `${src}?w=${size} ${size}w`)
    .join(', ');
};

/**
 * Generate image alt text based on camp and category
 */
export const generateAltText = (campName: string, category: ImageCategory, index?: number): string => {
  const categoryMap = {
    hero: 'overview',
    accommodation: 'accommodation',
    cuisine: 'dining experience',
    wildlife: 'wildlife viewing',
    activities: 'activities',
    gallery: 'gallery image',
    experience: 'experience'
  };
  
  const suffix = index ? ` ${index}` : '';
  return `${campName} ${categoryMap[category]}${suffix}`;
};

/**
 * Optimize image loading with Next.js Image component props
 */
export const getOptimizedImageProps = (src: string, alt: string, priority = false) => {
  return {
    src,
    alt,
    priority,
    quality: 85,
    placeholder: 'blur' as const,
    blurDataURL: 'data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDAAYEBQYFBAYGBQYHBwYIChAKCgkJChQODwwQFxQYGBcUFhYaHSUfGhsjHBYWICwgIyYnKSopGR8tMC0oMCUoKSj/2wBDAQcHBwoIChMKChMoGhYaKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCj/wAARCAAIAAoDASIAAhEBAxEB/8QAFQABAQAAAAAAAAAAAAAAAAAAAAv/xAAhEAACAQMDBQAAAAAAAAAAAAABAgMABAUGIWGRkqGx0f/EABUBAQEAAAAAAAAAAAAAAAAAAAMF/8QAGhEAAgIDAAAAAAAAAAAAAAAAAAECEgMRkf/aAAwDAQACEQMRAD8AltJagyeH0AthI5xdrLcNM91BF5pX2HaH9bcfaSXWGaRmknyJckliyjqTzSlT54b6bk+h0R//2Q==',
    sizes: '(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw'
  };
};

/**
 * Image loading states
 */
export const IMAGE_LOADING_STATES = {
  LOADING: 'loading',
  LOADED: 'loaded',
  ERROR: 'error'
} as const;

export type ImageLoadingState = typeof IMAGE_LOADING_STATES[keyof typeof IMAGE_LOADING_STATES];
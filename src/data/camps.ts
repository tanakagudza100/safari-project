import { Camp } from '@/types';

// ===== WILDERNESS NAMIBIA CAMP DATA =====
// Based on official Wilderness Destinations information

export const camps: Camp[] = [
  {
    id: '1',
    name: 'Wilderness Doro Nawas',
    slug: 'doro-nawas',
    tagline: 'A place of community, culture and curious creatures',
    description: 'Feast your eyes on otherworldly panoramas, populated by intriguing desert-adapted wildlife and unusual flora. Engage with the local Doro !Nawas Conservancy. Discover the fascinating ancient history and incredible geological phenomena of Damaraland. Glimpse black rhinos, desert-adapted elephants and more. Discover a diversity you never knew existed in the desertscape of Namibia at Doro Nawas.',
    location: 'Damaraland, Namibia',
    region: 'Damaraland',
    maxGuests: 32,
    roomCount: 16,
    latitude: -20.4489,
    longitude: 14.5794,
    heroImage: '/images/doro-nawas-camp/Wilderness Doro Nawas_1.jpg',
    gallery: [
      {
        id: '1-1',
        campId: '1',
        src: '/images/doro-nawas-camp/Wilderness Doro Nawas_1.jpg',
        alt: 'Wilderness Doro Nawas main area',
        category: 'hero',
        isFeatured: true,
        sortOrder: 1
      },
      {
        id: '1-2',
        campId: '1',
        src: '/images/doro-nawas-camp/Wilderness Doro Nawas_2.jpg',
        alt: 'Doro Nawas accommodation',
        category: 'accommodation',
        isFeatured: true,
        sortOrder: 2
      },
      {
        id: '1-3',
        campId: '1',
        src: '/images/doro-nawas-camp/Wilderness Doro Nawas_3.jpg',
        alt: 'Desert landscape view',
        category: 'gallery',
        isFeatured: false,
        sortOrder: 3
      }
    ],
    accommodation: {
      roomCount: 16,
      description: 'A fortress on a rocky outcrop, the 16 wood, canvas, and thatch guest rooms at Doro Nawas open to the desert with glorious views in every direction.',
      features: ['Private outdoor shower', 'Sleep-out deck', 'Desert views', 'Star gazing platform'],
      roomTypes: [
        {
          name: 'Standard Room',
          description: 'Spacious canvas and thatch accommodation with private deck',
          capacity: 2,
          features: ['King bed', 'Private bathroom', 'Outdoor shower', 'Viewing deck'],
          images: ['/images/doro-nawas-camp/Wilderness Doro Nawas_4.jpg']
        }
      ],
      amenities: ['Wi-Fi', 'Laundry service', 'Room service', 'Turndown service']
    },
    experiences: [
      {
        id: 'exp-1-1',
        campId: '1',
        title: 'Cultural Excursion',
        description: 'Gain rewarding insights into the community and Damara culture',
        category: 'cultural',
        duration: 'Half day',
        images: ['/images/experience-camps/doronawas_02-19-27e.jpg'],
        highlights: ['Damara Living Museum', 'Traditional crafts', 'Local community interaction'],
        included: ['Guide', 'Transportation', 'Entry fees']
      },
      {
        id: 'exp-1-2',
        campId: '1',
        title: 'Nature Drives',
        description: 'Combine drives with a river lunch or scenic walk',
        category: 'wildlife',
        duration: 'Full day',
        images: ['/images/doro-nawas-camp/Wilderness Doro Nawas_5.jpg'],
        highlights: ['Desert-adapted elephants', 'Black rhino tracking', 'Twyfelfontein rock art'],
        included: ['Game drive vehicle', 'Professional guide', 'Refreshments']
      },
      {
        id: 'exp-1-3',
        campId: '1',
        title: 'Stargazing',
        description: 'Look up at the cosmic ocean high above',
        category: 'scenic',
        duration: '2 hours',
        images: ['/images/doro-nawas-camp/Wilderness Doro Nawas_6.jpg'],
        highlights: ['Southern hemisphere stars', 'Constellation stories', 'Astronomy basics'],
        included: ['Telescope', 'Astronomer guide', 'Hot beverages']
      }
    ],
    wildlife: [
      {
        name: 'Desert Elephant',
        description: 'A unique and special sighting on the dusty plains',
        category: 'mammal',
        conservationStatus: 'Vulnerable',
        bestTimeToSee: 'Year-round, especially dry season'
      },
      {
        name: 'Black Rhino',
        description: 'Track these magnificent creatures with expert guides',
        category: 'mammal',
        conservationStatus: 'Critically Endangered',
        bestTimeToSee: 'Early morning and late afternoon'
      },
      {
        name: 'Kudu',
        description: 'Their spiral horns are an iconic sight on safari',
        category: 'mammal',
        bestTimeToSee: 'Throughout the day'
      }
    ],
    facilities: [
      {
        id: 'fac-1-1',
        name: 'Swimming Pool',
        description: 'Take a refreshing dip for some respite from the African sun',
        icon: 'pool',
        category: 'wellness'
      },
      {
        id: 'fac-1-2',
        name: 'Wi-Fi',
        description: 'Stay in touch with friends and family, and share your sightings',
        icon: 'wifi',
        category: 'services'
      },
      {
        id: 'fac-1-3',
        name: 'Safari Store',
        description: 'Pick out a locally crafted keepsake for a reminder of your desert safari',
        icon: 'store',
        category: 'services'
      }
    ],
    cuisine: {
      description: 'To reduce our foodprint, strengthen our ties with the community, and create a healthier environment for all of us, we use locally grown ingredients in traditional recipes.',
      philosophy: 'Local ingredients, traditional recipes, sustainable practices',
      highlights: ['Indigenous venison', 'Local dates and spinach', 'Open fire cooking', 'Rooftop dining under stars'],
      dietaryOptions: ['Vegetarian', 'Vegan', 'Gluten-free', 'Halal'],
      localIngredients: ['Venison', 'Dates', 'Local spinach', 'Desert beans'],
      diningExperiences: [
        {
          name: 'Rooftop Dinner',
          description: 'Dine under a canopy of infinite stars',
          time: 'Evening',
          setting: 'Rooftop terrace'
        },
        {
          name: 'Boma Dining',
          description: 'Traditional cooking on an open fire',
          time: 'Dinner',
          setting: 'Traditional boma'
        }
      ]
    },
    rates: [
      {
        id: 'rate-1-1',
        campId: '1',
        season: 'High Season',
        ratePerPersonPerNight: 8500,
        currency: 'ZAR',
        validFrom: new Date('2025-05-01'),
        validTo: new Date('2025-10-31'),
        includes: ['All meals', 'Activities', 'Local beverages', 'Park fees'],
        minimumStay: 2
      }
    ],
    isActive: true,
    createdAt: new Date('2024-01-01'),
    updatedAt: new Date('2025-09-30')
  },
  {
    id: '2',
    name: 'Wilderness Damaraland Camp',
    slug: 'damaraland-camp',
    tagline: 'Cultural immersion in ancient landscapes',
    description: 'Experience the raw beauty of Damaraland where ancient cultures meet dramatic desert landscapes. This intimate camp offers unparalleled access to desert-adapted wildlife and rich cultural heritage.',
    location: 'Damaraland, Namibia',
    region: 'Damaraland',
    maxGuests: 20,
    roomCount: 10,
    heroImage: '/images/damaraland-camp/Wilderness Damaraland Camp_1.jpg',
    gallery: [
      {
        id: '2-1',
        campId: '2',
        src: '/images/damaraland-camp/Wilderness Damaraland Camp_1.jpg',
        alt: 'Damaraland Camp overview',
        category: 'hero',
        isFeatured: true,
        sortOrder: 1
      }
    ],
    accommodation: {
      roomCount: 10,
      description: 'Elevated tented accommodation offering panoramic views of the surrounding landscape',
      features: ['Elevated position', 'Canvas construction', 'Private deck', 'En-suite bathroom'],
      roomTypes: [
        {
          name: 'Tented Room',
          description: 'Comfortable canvas accommodation with modern amenities',
          capacity: 2,
          features: ['Twin beds', 'Private bathroom', 'Deck with views'],
          images: ['/images/damaraland-camp/Wilderness Damaraland Camp_2.jpg']
        }
      ],
      amenities: ['Dining area', 'Lounge', 'Library']
    },
    experiences: [],
    wildlife: [],
    facilities: [],
    cuisine: {
      description: 'Fresh, locally-sourced cuisine celebrating Namibian flavors',
      philosophy: 'Simple, fresh, local',
      highlights: ['Local game', 'Fresh vegetables', 'Traditional preparation'],
      dietaryOptions: ['Vegetarian', 'Special dietary requirements on request'],
      localIngredients: ['Local game', 'Desert vegetables'],
      diningExperiences: []
    },
    rates: [],
    isActive: true,
    createdAt: new Date('2024-01-01'),
    updatedAt: new Date('2025-09-30')
  },
  {
    id: '3',
    name: 'Wilderness Hoanib Skeleton Coast Camp',
    slug: 'hoanib-skeleton-coast',
    tagline: 'Dramatic Skeleton Coast adventures',
    description: 'Venture into one of the most remote and pristine wilderness areas on Earth. The Skeleton Coast offers a landscape so alien and dramatic that it feels like stepping onto another planet.',
    location: 'Skeleton Coast, Namibia',
    region: 'Skeleton Coast',
    maxGuests: 16,
    roomCount: 8,
    heroImage: '/images/hoanib-skeleton-camp/Wilderness Hoanib Skeleton Coast Camp_1.jpg',
    gallery: [
      {
        id: '3-1',
        campId: '3',
        src: '/images/hoanib-skeleton-camp/Wilderness Hoanib Skeleton Coast Camp_1.jpg',
        alt: 'Hoanib Skeleton Coast Camp',
        category: 'hero',
        isFeatured: true,
        sortOrder: 1
      }
    ],
    accommodation: {
      roomCount: 8,
      description: 'Luxury tented accommodation in one of Africa\'s most remote locations',
      features: ['Solar power', 'Eco-friendly design', 'Panoramic views', 'Climate control'],
      roomTypes: [
        {
          name: 'Desert Tent',
          description: 'Spacious tented accommodation with modern comforts',
          capacity: 2,
          features: ['King bed', 'En-suite bathroom', 'Private deck'],
          images: ['/images/hoanib-skeleton-camp/Wilderness Hoanib Skeleton Coast Camp_2.jpg']
        }
      ],
      amenities: ['Solar power', 'Eco-toiletries', 'Telescope']
    },
    experiences: [],
    wildlife: [],
    facilities: [],
    cuisine: {
      description: 'Exceptional cuisine in an extraordinary setting',
      philosophy: 'Sustainability meets excellence',
      highlights: ['Fresh ingredients', 'Creative presentation', 'Sustainable practices'],
      dietaryOptions: ['All dietary requirements accommodated'],
      localIngredients: ['Sustainable seafood', 'Local produce'],
      diningExperiences: []
    },
    rates: [],
    isActive: true,
    createdAt: new Date('2024-01-01'),
    updatedAt: new Date('2025-09-30')
  },
  {
    id: '4',
    name: 'Wilderness Little Kulala',
    slug: 'little-kulala',
    tagline: 'Sossusvlei dunes and stargazing',
    description: 'Experience the iconic red dunes of Sossusvlei and the stark beauty of the Namib Desert. Little Kulala offers exclusive access to this UNESCO World Heritage site and some of the world\'s best stargazing.',
    location: 'Sossusvlei, Namibia',
    region: 'Sossusvlei',
    maxGuests: 22,
    roomCount: 11,
    heroImage: '/images/kulala-camp/Wilderness Little Kulala_1.jpg',
    gallery: [
      {
        id: '4-1',
        campId: '4',
        src: '/images/kulala-camp/Wilderness Little Kulala_1.jpg',
        alt: 'Little Kulala camp overview',
        category: 'hero',
        isFeatured: true,
        sortOrder: 1
      }
    ],
    accommodation: {
      roomCount: 11,
      description: 'Desert pavilions with private pools and rooftop star beds',
      features: ['Private plunge pool', 'Rooftop star bed', 'Air conditioning', 'Desert views'],
      roomTypes: [
        {
          name: 'Desert Villa',
          description: 'Luxury desert accommodation with private amenities',
          capacity: 2,
          features: ['King bed', 'Private pool', 'Rooftop deck', 'Air conditioning'],
          images: ['/images/kulala-camp/Wilderness Little Kulala_2.jpg']
        }
      ],
      amenities: ['Air conditioning', 'Private pools', 'Star beds', 'Desert transfers']
    },
    experiences: [],
    wildlife: [],
    facilities: [],
    cuisine: {
      description: 'World-class cuisine in the heart of the Namib Desert',
      philosophy: 'Desert luxury dining',
      highlights: ['International cuisine', 'Local specialties', 'Al fresco dining'],
      dietaryOptions: ['Comprehensive dietary accommodation'],
      localIngredients: ['Desert-adapted ingredients', 'Imported fresh produce'],
      diningExperiences: []
    },
    rates: [],
    isActive: true,
    createdAt: new Date('2024-01-01'),
    updatedAt: new Date('2025-09-30')
  }
];

// ===== UTILITY FUNCTIONS =====

export const getCampBySlug = (slug: string): Camp | undefined => {
  return camps.find(camp => camp.slug === slug);
};

export const getCampById = (id: string): Camp | undefined => {
  return camps.find(camp => camp.id === id);
};

export const getCampsByRegion = (region: string): Camp[] => {
  return camps.filter(camp => camp.region === region);
};

export const getActiveCamps = (): Camp[] => {
  return camps.filter(camp => camp.isActive);
};

export const getFeaturedCamps = (): Camp[] => {
  return camps.slice(0, 3); // Return first 3 camps as featured
};
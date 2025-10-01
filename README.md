# Wilderness Namibia - Safari Tourism Platform

![Wilderness Namibia Hero](./public/images/hero-home/1741347488261_Final-Hoanib-11.jpg)

> A premium Next.js tourism website showcasing Wilderness Namibia's exclusive safari camps: Doro Nawas, Damaraland Camp, Hoanib Skeleton Coast Camp, and Little Kulala.

## 🌍 Project Overview

This project builds a luxury safari tourism platform for Wilderness Namibia, following the high standards and brand guidelines of [Wilderness Destinations](https://www.wildernessdestinations.com/africa/namibia). The application showcases four exclusive wilderness camps across Namibia's most spectacular landscapes.

### Featured Wilderness Camps

1. **[Wilderness Doro Nawas](https://wetu.com/iBrochure/en/Photos/1637/wilderness_doro_nawas)** - Damaraland desert experience
2. **[Wilderness Damaraland Camp](https://wetu.com/iBrochure/en/Photos/1627/wilderness_damaraland_camp)** - Cultural immersion in ancient landscapes  
3. **[Wilderness Hoanib Skeleton Coast Camp](https://wetu.com/iBrochure/en/Photos/6914_28944/hoanib_skeleton_coast_camp)** - Dramatic Skeleton Coast adventures
4. **[Wilderness Little Kulala](https://wetu.com/iBrochure/en/Photos/31405_1519/little_kulala)** - Sossusvlei dunes and stargazing

## 🏗️ Technical Architecture

### Tech Stack

- **Frontend**: Next.js 14+ with TypeScript, Tailwind CSS
- **Authentication**: Auth0 with NextAuth.js
- **Database**: Amazon RDS MySQL 8.x
- **Storage**: Amazon S3 for images
- **Hosting**: AWS Amplify Gen 2
- **CI/CD**: GitHub Actions + Amplify Console

### Architecture Diagram

```
┌─────────────────┐    ┌─────────────────┐    ┌─────────────────┐
│   Next.js App   │    │   AWS Amplify   │    │   Amazon RDS    │
│   (Frontend)    │◄──►│   (Hosting)     │◄──►│   (MySQL DB)    │
└─────────────────┘    └─────────────────┘    └─────────────────┘
         ▲                        ▲                        ▲
         │                        │                        │
         ▼                        ▼                        ▼
┌─────────────────┐    ┌─────────────────┐    ┌─────────────────┐
│     Auth0       │    │   Amazon S3     │    │   CloudFront    │
│ (Authentication)│    │ (Image Storage) │    │      (CDN)      │
└─────────────────┘    └─────────────────┘    └─────────────────┘
```

## 📊 Database Schema

### Core Tables

```sql
-- Camps (Main entity for wilderness camps)
CREATE TABLE camps (
  id INT PRIMARY KEY AUTO_INCREMENT,
  name VARCHAR(255) NOT NULL,
  slug VARCHAR(255) UNIQUE,
  tagline VARCHAR(500),
  description TEXT,
  location VARCHAR(255),
  region ENUM('Damaraland', 'Skeleton Coast', 'Sossusvlei', 'Hoanib'),
  max_guests INT,
  room_count INT,
  latitude DECIMAL(10, 8),
  longitude DECIMAL(11, 8),
  is_active BOOLEAN DEFAULT TRUE,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Camp Images (S3 references with categorization)
CREATE TABLE camp_images (
  id INT PRIMARY KEY AUTO_INCREMENT,
  camp_id INT,
  s3_key VARCHAR(500),
  alt_text VARCHAR(255),
  category ENUM('hero', 'accommodation', 'cuisine', 'wildlife', 'activities', 'gallery'),
  is_featured BOOLEAN DEFAULT FALSE,
  sort_order INT,
  FOREIGN KEY (camp_id) REFERENCES camps(id)
);

-- Experiences & Activities
CREATE TABLE experiences (
  id INT PRIMARY KEY AUTO_INCREMENT,
  camp_id INT,
  title VARCHAR(255),
  description TEXT,
  category ENUM('wildlife', 'cultural', 'adventure', 'wellness', 'scenic'),
  duration VARCHAR(100),
  FOREIGN KEY (camp_id) REFERENCES camps(id)
);

-- Pricing Structure
CREATE TABLE rates (
  id INT PRIMARY KEY AUTO_INCREMENT,
  camp_id INT,
  season VARCHAR(100),
  rate_per_person_per_night DECIMAL(10,2),
  valid_from DATE,
  valid_to DATE,
  includes TEXT,
  FOREIGN KEY (camp_id) REFERENCES camps(id)
);

-- Camp Facilities
CREATE TABLE facilities (
  id INT PRIMARY KEY AUTO_INCREMENT,
  camp_id INT,
  name VARCHAR(255),
  description TEXT,
  icon VARCHAR(100),
  FOREIGN KEY (camp_id) REFERENCES camps(id)
);

-- User Management
CREATE TABLE users (
  id INT PRIMARY KEY AUTO_INCREMENT,
  auth0_id VARCHAR(255) UNIQUE,
  email VARCHAR(255),
  name VARCHAR(255),
  role ENUM('admin', 'user') DEFAULT 'user',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

## 🎨 Design System & Color Palette

### SANParks-Inspired Color Scheme

Based on the SANParks design language and African safari aesthetics:

```css
/* Primary Colors - Earth Tones */
:root {
  /* Nature Greens - From SANParks branding */
  --color-primary: #2D5016;        /* Deep forest green */
  --color-primary-light: #4A7C23;  /* Safari green */
  --color-primary-lighter: #7BA05B; /* Light sage */
  
  /* Secondary Colors - Desert & Safari */
  --color-secondary: #8B4513;      /* Saddle brown */
  --color-secondary-light: #CD853F; /* Peru/sandy brown */
  --color-accent: #DAA520;          /* Goldenrod */
  
  /* Neutral Colors */
  --color-neutral-900: #1A1A1A;    /* Near black */
  --color-neutral-800: #2D2D2D;    /* Dark gray */
  --color-neutral-700: #4A4A4A;    /* Medium gray */
  --color-neutral-600: #6B6B6B;    /* Gray */
  --color-neutral-500: #9CA3AF;    /* Light gray */
  --color-neutral-400: #D1D5DB;    /* Lighter gray */
  --color-neutral-300: #E5E7EB;    /* Very light gray */
  --color-neutral-200: #F3F4F6;    /* Off white */
  --color-neutral-100: #F9FAFB;    /* Almost white */
  --color-white: #FFFFFF;          /* Pure white */
  
  /* Accent Colors - Wildlife & Nature */
  --color-sunset: #FF6B35;         /* African sunset orange */
  --color-sky: #87CEEB;            /* Sky blue */
  --color-earth: #A0522D;          /* Sienna earth */
  --color-sand: #F4E4BC;           /* Desert sand */
  
  /* Status Colors */
  --color-success: #10B981;        /* Emerald green */
  --color-warning: #F59E0B;        /* Amber */
  --color-error: #EF4444;          /* Red */
  --color-info: #3B82F6;           /* Blue */
}

/* Tailwind CSS Custom Colors */
module.exports = {
  theme: {
    extend: {
      colors: {
        primary: {
          50: '#f0f7e8',
          100: '#ddecc4',
          200: '#c7e09c',
          300: '#b0d374',
          400: '#9cc856',
          500: '#7ba05b',
          600: '#4a7c23',
          700: '#2d5016',
          800: '#1e3b0f',
          900: '#0f1d08',
        },
        secondary: {
          50: '#fdf6f0',
          100: '#f7e6d3',
          200: '#f0d5b5',
          300: '#e8c497',
          400: '#deb887',
          500: '#cd853f',
          600: '#8b4513',
          700: '#723a0f',
          800: '#592e0c',
          900: '#401708',
        },
        accent: {
          50: '#fffbf0',
          100: '#fef3c7',
          200: '#fde68a',
          300: '#fcd34d',
          400: '#fbbf24',
          500: '#daa520',
          600: '#d97706',
          700: '#b45309',
          800: '#92400e',
          900: '#78350f',
        },
        neutral: {
          50: '#f9fafb',
          100: '#f3f4f6',
          200: '#e5e7eb',
          300: '#d1d5db',
          400: '#9ca3af',
          500: '#6b7280',
          600: '#4b5563',
          700: '#374151',
          800: '#1f2937',
          900: '#111827',
        }
      }
    }
  }
}
```

### Typography Scale

```css
/* Font Families */
--font-primary: 'Inter', -apple-system, BlinkMacSystemFont, sans-serif;
--font-heading: 'Playfair Display', serif;
--font-mono: 'JetBrains Mono', monospace;

/* Font Sizes */
--text-xs: 0.75rem;     /* 12px */
--text-sm: 0.875rem;    /* 14px */
--text-base: 1rem;      /* 16px */
--text-lg: 1.125rem;    /* 18px */
--text-xl: 1.25rem;     /* 20px */
--text-2xl: 1.5rem;     /* 24px */
--text-3xl: 1.875rem;   /* 30px */
--text-4xl: 2.25rem;    /* 36px */
--text-5xl: 3rem;       /* 48px */
--text-6xl: 3.75rem;    /* 60px */
```

### Spacing & Layout

```css
/* Spacing Scale */
--space-1: 0.25rem;     /* 4px */
--space-2: 0.5rem;      /* 8px */
--space-3: 0.75rem;     /* 12px */
--space-4: 1rem;        /* 16px */
--space-5: 1.25rem;     /* 20px */
--space-6: 1.5rem;      /* 24px */
--space-8: 2rem;        /* 32px */
--space-10: 2.5rem;     /* 40px */
--space-12: 3rem;       /* 48px */
--space-16: 4rem;       /* 64px */
--space-20: 5rem;       /* 80px */
--space-24: 6rem;       /* 96px */

/* Border Radius */
--radius-sm: 0.125rem;   /* 2px */
--radius-md: 0.375rem;   /* 6px */
--radius-lg: 0.5rem;     /* 8px */
--radius-xl: 0.75rem;    /* 12px */
--radius-2xl: 1rem;      /* 16px */
--radius-full: 9999px;   /* Full rounded */

/* Shadows */
--shadow-sm: 0 1px 2px 0 rgb(0 0 0 / 0.05);
--shadow-md: 0 4px 6px -1px rgb(0 0 0 / 0.1);
--shadow-lg: 0 10px 15px -3px rgb(0 0 0 / 0.1);
--shadow-xl: 0 20px 25px -5px rgb(0 0 0 / 0.1);
```

## 🎨 Component Architecture

### Frontend Structure

```
src/
├── components/
│   ├── camps/
│   │   ├── CampHero.tsx          # Hero section with main image
│   │   ├── CampGallery.tsx       # Image gallery with lightbox
│   │   ├── CampAccommodation.tsx # Room details & amenities
│   │   ├── CampCuisine.tsx       # Dining experience
│   │   ├── CampExperiences.tsx   # Activities & excursions
│   │   ├── CampFacilities.tsx    # Camp facilities & amenities
│   │   ├── CampWildlife.tsx      # Wildlife viewing opportunities
│   │   └── CampTestimonials.tsx  # Guest reviews
│   ├── shared/
│   │   ├── Navigation.tsx        # Site navigation
│   │   ├── Footer.tsx           # Site footer
│   │   ├── ImageOptimized.tsx   # S3-optimized images
│   │   └── LoadingSpinner.tsx   # Loading states
│   └── admin/
│       ├── CampManagement.tsx   # Admin camp editing
│       ├── ImageUpload.tsx      # S3 image upload
│       └── RateManagement.tsx   # Pricing management
├── pages/
│   ├── index.tsx                # Home with all camps overview
│   ├── camps/
│   │   ├── [slug].tsx          # Individual camp pages
│   │   └── index.tsx           # All camps listing
│   ├── admin/
│   │   ├── index.tsx           # Admin dashboard
│   │   ├── camps/
│   │   │   ├── index.tsx       # Manage camps
│   │   │   ├── [id]/edit.tsx   # Edit camp details
│   │   │   └── new.tsx         # Create new camp
│   │   └── images.tsx          # Image management
│   └── api/
│       ├── auth/[...nextauth].ts # NextAuth.js configuration
│       ├── camps/
│       │   ├── index.ts        # GET/POST camps
│       │   └── [id].ts         # GET/PUT/DELETE specific camp
│       ├── images/
│       │   ├── upload.ts       # S3 upload endpoint
│       │   └── [campId].ts     # Get camp images
│       └── rates/
│           └── [campId].ts     # Camp pricing
├── lib/
│   ├── db.ts                   # MySQL connection utilities
│   ├── auth.ts                 # Auth0 configuration
│   ├── s3.ts                   # S3 utilities
│   └── types.ts               # TypeScript definitions
└── styles/
    └── globals.css            # Tailwind CSS styles
```

## 🚀 Implementation Phases

### Phase 1: Foundation Setup (Week 1)
- [x] AWS Account & IAM Setup
- [x] GitHub Repository Configuration
- [ ] Next.js Project Scaffolding
- [ ] Amplify Gen 2 Initialization
- [ ] RDS MySQL Instance Setup
- [ ] S3 Bucket Configuration

### Phase 2: Core Development (Week 2)
- [ ] Auth0 Integration with NextAuth.js
- [ ] Database Schema Implementation
- [ ] Basic Camp Listing & Detail Pages
- [ ] Image Upload & Management System
- [ ] API Endpoints Development

### Phase 3: UI/UX Implementation (Week 3)
- [ ] Wilderness Brand-Compliant Components
- [ ] Responsive Design Implementation
- [ ] Admin Dashboard Development
- [ ] Search & Filtering Functionality
- [ ] Rate Management System

### Phase 4: Deployment & Optimization (Week 4)
- [ ] CI/CD Pipeline Configuration
- [ ] Performance Optimization
- [ ] SEO Implementation
- [ ] Security Hardening
- [ ] Production Deployment

## 🛠️ Development Setup

### Prerequisites

- Node.js 18+
- AWS CLI configured with `amplify-dev` profile
- Auth0 account
- GitHub repository access

### Environment Variables

```env
# Auth0 Configuration
AUTH0_CLIENT_ID=your_auth0_client_id
AUTH0_CLIENT_SECRET=your_auth0_client_secret
AUTH0_ISSUER=https://your-domain.auth0.com
NEXTAUTH_URL=http://localhost:3000
NEXTAUTH_SECRET=your_nextauth_secret

# Database Configuration
DB_HOST=your-rds-endpoint.region.rds.amazonaws.com
DB_USER=admin
DB_PASSWORD=your_secure_password
DB_NAME=wilderness_namibia

# AWS Configuration
AWS_REGION=us-east-1
S3_BUCKET_NAME=wilderness-namibia-images-unique
AWS_ACCESS_KEY_ID=your_access_key
AWS_SECRET_ACCESS_KEY=your_secret_key
```

### Installation & Setup

1. **Clone Repository**
   ```bash
   git clone https://github.com/brito79/saf-bar-namibia.git
   cd saf-bar-namibia
   ```

2. **Install Dependencies**
   ```bash
   npm install aws-amplify @aws-amplify/ui-react next-auth @next-auth/auth0 mysql2
   ```

3. **Initialize Amplify**
   ```bash
   amplify init --amplify "{\"envName\":\"dev\"}" \
     --frontend "{\"framework\":\"javascript\",\"config\":{\"SourceDir\":\"src\",\"DistributionDir\":\"out\",\"BuildCommand\":\"npm run build\",\"StartCommand\":\"npm run dev\"}}" \
     --providers "{\"awscloudformation\":{}}"
   ```

4. **Add Hosting**
   ```bash
   amplify add hosting --hosting-type amplify-console --amplify-console-type FULL_STACK
   ```

5. **Deploy Infrastructure**
   ```bash
   amplify push --yes
   ```

## 📸 Image Assets & Content Strategy

### Complete Image Inventory

The project includes a comprehensive collection of high-quality professional photography for all four Wilderness camps:

```
public/images/
├── hero-home/
│   └── 1741347488261_Final-Hoanib-11.jpg    # Main website hero image
├── damaraland-camp/ (10 images)
│   ├── Wilderness Damaraland Camp_1.jpg     # Hero/primary image
│   ├── Wilderness Damaraland Camp_2.jpg     # Accommodation views
│   ├── Wilderness Damaraland Camp_3.jpg     # Landscape/setting
│   ├── Wilderness Damaraland Camp_4.jpg     # Wildlife/activities
│   ├── Wilderness Damaraland Camp_5.jpg     # Guest areas
│   ├── Wilderness Damaraland Camp_6.jpg     # Dining/cuisine
│   ├── Wilderness Damaraland Camp_7.jpg     # Suites/rooms
│   ├── Wilderness Damaraland Camp_8.jpg     # Pool/facilities
│   ├── Wilderness Damaraland Camp_9.jpg     # Scenic views
│   └── Wilderness Damaraland Camp_10.jpg    # Guest experiences
├── doro-nawas-camp/ (10 images)
│   ├── Wilderness Doro Nawas_1.jpg          # Hero/primary image
│   ├── Wilderness Doro Nawas_2.jpg          # Desert landscapes
│   ├── Wilderness Doro Nawas_3.jpg          # Accommodation exterior
│   ├── Wilderness Doro Nawas_4.jpg          # Wildlife viewing
│   ├── Wilderness Doro Nawas_5.jpg          # Guest areas
│   ├── Wilderness Doro Nawas_6.jpg          # Dining experiences
│   ├── Wilderness Doro Nawas_7.jpg          # Room interiors
│   ├── Wilderness Doro Nawas_8.JPG          # Facilities
│   ├── Wilderness Doro Nawas_9.jpg          # Scenic views
│   └── Wilderness Doro Nawas_10.jpg         # Guest activities
├── hoanib-skeleton-camp/ (4 base images + activity folders)
│   ├── Wilderness Hoanib Skeleton Coast Camp_1.jpg  # Hero image
│   ├── Wilderness Hoanib Skeleton Coast Camp_2.jpg  # Camp views
│   ├── Wilderness Hoanib Skeleton Coast Camp_3.jpg  # Accommodation
│   ├── Wilderness Hoanib Skeleton Coast Camp.jpg    # Primary camp image
│   ├── birding/ (3 images)
│   │   ├── b_lark-1.jpg
│   │   ├── desert_rhino_camp_2014-08-108e.jpg
│   │   └── korhaan-1.jpg
│   ├── day-excursions/ (3 images)
│   │   ├── 1741347436974_Final-Hoanib-64.jpg
│   │   ├── 1741347488261_Final-Hoanib-11.jpg
│   │   └── 1741348474453_Final-Hoanib-42.jpg
│   ├── family-accommodation/ (2+ images)
│   │   └── familytent_hoanib_081.jpg
│   ├── guided-nature-walks/
│   ├── nature-drives/
│   ├── skeleton-coast-excursions/
│   ├── standard-twin/
│   └── wilderlife-researchers/
├── kulala-camp/ (6 base images + activity folders)
│   ├── Wilderness Little Kulala_1.jpg       # Hero image
│   ├── Wilderness Little Kulala_2.jpg       # Desert dunes
│   ├── Wilderness Little Kulala_3.jpg       # Accommodation
│   ├── Wilderness Little Kulala_4.jpg       # Facilities
│   ├── Wilderness Little Kulala.jpg         # Primary camp image
│   ├── units_family_littlekulala_teagancunniffe_064.jpg
│   ├── family-accommodation/
│   ├── guided-nature-trails/
│   ├── hot-air-balloon/
│   ├── nature-drives/
│   ├── quad-bikes/
│   ├── scenic-sundowner/
│   ├── scorpion-night-walks/
│   ├── sleep-out-experience/
│   ├── sossusvlei-dead-vlei/
│   └── stargazing/
└── experiences/ (9 images)
    ├── 1758190858744doronawas-namibia07-25n-rix61.jpg
    ├── 1758191407155standardroomdoronawastcunniffe016.jpg
    ├── 1758191407156db2041.jpg
    ├── 1758191665162oevans-1636.jpg
    ├── 1758192020545flower-2.jpg
    ├── doronawas_02-19-27e.jpg
    ├── Wilderness Doro Nawas_1.jpg
    ├── Wilderness Doro Nawas_2.jpg
    └── Wilderness Doro Nawas.jpg
```

### Image Implementation Strategy

#### **Homepage Hero Section**
```typescript
// Main hero image
heroImage: "/images/hero-home/1741347488261_Final-Hoanib-11.jpg"
```

#### **Camp Card Grid (Homepage)**
```typescript
const campCards = [
  {
    slug: "doro-nawas",
    name: "Wilderness Doro Nawas",
    heroImage: "/images/doro-nawas-camp/Wilderness Doro Nawas_1.jpg",
    location: "Damaraland",
    tagline: "A place of community, culture and curious creatures"
  },
  {
    slug: "damaraland-camp",
    name: "Wilderness Damaraland Camp", 
    heroImage: "/images/damaraland-camp/Wilderness Damaraland Camp_1.jpg",
    location: "Damaraland",
    tagline: "Cultural immersion in ancient landscapes"
  },
  {
    slug: "hoanib-skeleton-coast",
    name: "Wilderness Hoanib Skeleton Coast Camp",
    heroImage: "/images/hoanib-skeleton-camp/Wilderness Hoanib Skeleton Coast Camp_1.jpg",
    location: "Skeleton Coast", 
    tagline: "Dramatic coastal wilderness adventures"
  },
  {
    slug: "little-kulala",
    name: "Wilderness Little Kulala",
    heroImage: "/images/kulala-camp/Wilderness Little Kulala_1.jpg",
    location: "Sossusvlei",
    tagline: "Desert dunes and infinite stargazing"
  }
]
```

#### **Camp Detail Page Structure**
```typescript
// Example: Doro Nawas Camp Page
const doroNawasImages = {
  hero: "/images/doro-nawas-camp/Wilderness Doro Nawas_1.jpg",
  gallery: [
    "/images/doro-nawas-camp/Wilderness Doro Nawas_2.jpg",  // Landscape
    "/images/doro-nawas-camp/Wilderness Doro Nawas_3.jpg",  // Architecture
    "/images/doro-nawas-camp/Wilderness Doro Nawas_4.jpg",  // Wildlife
    "/images/doro-nawas-camp/Wilderness Doro Nawas_5.jpg",  // Guest areas
    "/images/doro-nawas-camp/Wilderness Doro Nawas_6.jpg",  // Dining
    "/images/doro-nawas-camp/Wilderness Doro Nawas_7.jpg",  // Rooms
    "/images/doro-nawas-camp/Wilderness Doro Nawas_8.JPG", // Pool
    "/images/doro-nawas-camp/Wilderness Doro Nawas_9.jpg",  // Views
    "/images/doro-nawas-camp/Wilderness Doro Nawas_10.jpg"  // Activities
  ],
  accommodation: "/images/doro-nawas-camp/Wilderness Doro Nawas_7.jpg",
  cuisine: "/images/doro-nawas-camp/Wilderness Doro Nawas_6.jpg",
  facilities: "/images/doro-nawas-camp/Wilderness Doro Nawas_8.JPG"
}
```

#### **Activity & Experience Images**

**Hoanib Skeleton Coast Activities:**
```typescript
const hoanibActivities = {
  birding: [
    "/images/hoanib-skeleton-camp/birding/b_lark-1.jpg",
    "/images/hoanib-skeleton-camp/birding/korhaan-1.jpg"
  ],
  dayExcursions: [
    "/images/hoanib-skeleton-camp/day-excursions/1741347436974_Final-Hoanib-64.jpg",
    "/images/hoanib-skeleton-camp/day-excursions/1741348474453_Final-Hoanib-42.jpg"
  ],
  familyAccommodation: [
    "/images/hoanib-skeleton-camp/family-accommodation/familytent_hoanib_081.jpg"
  ]
}
```

**Little Kulala Activities:**
```typescript
const kulalaActivities = {
  hotAirBalloon: "/images/kulala-camp/hot-air-balloon/",
  sossusvleiDeadVlei: "/images/kulala-camp/sossusvlei-dead-vlei/",
  stargazing: "/images/kulala-camp/stargazing/",
  sleepOutExperience: "/images/kulala-camp/sleep-out-experience/",
  quadBikes: "/images/kulala-camp/quad-bikes/",
  scenicSundowner: "/images/kulala-camp/scenic-sundowner/"
}
```

### Next.js Image Optimization Strategy

```typescript
// components/shared/ImageOptimized.tsx
import Image from 'next/image'

interface WildernessImageProps {
  src: string
  alt: string
  category: 'hero' | 'gallery' | 'card' | 'activity'
  priority?: boolean
}

export function WildernessImage({ src, alt, category, priority = false }: WildernessImageProps) {
  const getDimensions = (category: string) => {
    switch (category) {
      case 'hero': return { width: 1920, height: 1080 }
      case 'card': return { width: 600, height: 400 }
      case 'gallery': return { width: 800, height: 600 }
      case 'activity': return { width: 400, height: 300 }
      default: return { width: 800, height: 600 }
    }
  }

  const { width, height } = getDimensions(category)

  return (
    <Image
      src={src}
      alt={alt}
      width={width}
      height={height}
      priority={priority}
      className={`wilderness-image wilderness-image--${category}`}
      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
    />
  )
}
```

### SEO & Performance Optimization

```typescript
// Image preloading for critical images
const criticalImages = [
  "/images/hero-home/1741347488261_Final-Hoanib-11.jpg",
  "/images/doro-nawas-camp/Wilderness Doro Nawas_1.jpg",
  "/images/damaraland-camp/Wilderness Damaraland Camp_1.jpg",
  "/images/hoanib-skeleton-camp/Wilderness Hoanib Skeleton Coast Camp_1.jpg",
  "/images/kulala-camp/Wilderness Little Kulala_1.jpg"
]

// Alt text strategy for accessibility and SEO
const generateAltText = (campName: string, imageType: string, index?: number) => {
  const baseAlt = `${campName} luxury safari camp in Namibia`
  
  switch (imageType) {
    case 'hero': return `${baseAlt} - stunning landscape and accommodation overview`
    case 'accommodation': return `${baseAlt} - luxury tent accommodation with desert views`
    case 'wildlife': return `${baseAlt} - wildlife viewing and safari experiences`
    case 'dining': return `${baseAlt} - gourmet dining under African stars`
    case 'activities': return `${baseAlt} - guided nature activities and excursions`
    default: return `${baseAlt} - image ${index || ''}`
  }
}
```

## 📸 Image Assets & Content Strategy

## 🔒 Security Features

- **Authentication**: Auth0 with JWT tokens
- **Authorization**: Role-based access control (Admin/User)
- **Database**: VPC-secured RDS with no public access
- **Storage**: S3 with IAM-based access control
- **API**: Rate limiting and input validation
- **Environment**: Secure environment variable management

## 📈 Performance Optimizations

- **Image Optimization**: Next.js Image component with S3 CDN
- **Caching**: CloudFront CDN and Next.js caching strategies
- **Database**: Proper indexing and connection pooling
- **Bundle**: Code splitting and lazy loading
- **SEO**: Server-side rendering for camp pages

## 🌟 Brand Compliance

Following [Wilderness Destinations](https://www.wildernessdestinations.com/africa/namibia) standards:

- **Visual Design**: Premium photography and elegant layouts
- **Content Tone**: Poetic, immersive descriptions
- **User Experience**: Smooth navigation and responsive design
- **Quality Standards**: Professional presentation matching luxury safari brand

## 📱 Responsive Design

- **Mobile-First**: Optimized for all device sizes
- **Breakpoints**: 320px, 640px, 1024px, 1440px+
- **Touch-Friendly**: Optimized for mobile interactions
- **Performance**: Fast loading on all connections

## 🚦 Testing Strategy

- **Unit Tests**: Jest + React Testing Library
- **Integration Tests**: API endpoint testing
- **E2E Tests**: Cypress for user workflows
- **Performance**: Lighthouse audits
- **Security**: Vulnerability scanning

## 📊 Analytics & Monitoring

- **User Analytics**: Google Analytics 4
- **Performance**: CloudWatch metrics
- **Error Tracking**: Sentry integration
- **Database**: RDS Performance Insights
- **Deployment**: Amplify Console monitoring

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit changes (`git commit -m 'Add amazing feature'`)
4. Push to branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 📞 Support

For support and questions:
- Email: support@wilderness-namibia.com
- GitHub Issues: [Report a bug](https://github.com/brito79/saf-bar-namibia/issues)

---

**Built with ❤️ for Wilderness Namibia** - Showcasing the untamed beauty of Namibian wilderness.

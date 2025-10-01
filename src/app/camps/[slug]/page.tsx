// ===== INDIVIDUAL CAMP DETAIL PAGE =====
// Dynamic route for individual camp details with gallery and experiences

import { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { getCampBySlug, getActiveCamps } from '@/data/camps';
import { CampHero } from '@/components/camps/CampHero';
import { CampGallery } from '@/components/camps/CampGallery';
import { CampExperiences } from '@/components/camps/CampExperiences';
import { CampAccommodation } from '@/components/camps/CampAccommodation';
import { CampBooking } from '@/components/camps/CampBooking';

interface CampPageProps {
  params: {
    slug: string;
  };
}

export async function generateStaticParams() {
  const camps = getActiveCamps();
  return camps.map((camp) => ({
    slug: camp.slug,
  }));
}

export async function generateMetadata({ params }: CampPageProps): Promise<Metadata> {
  const camp = await getCampBySlug(params.slug);
  
  if (!camp) {
    return {
      title: 'Camp Not Found',
    };
  }
  
  return {
    title: camp.name,
    description: camp.description,
    keywords: [camp.region, 'Namibia safari', 'luxury camp', camp.name],
    openGraph: {
      title: camp.name,
      description: camp.tagline,
      images: [camp.heroImage],
    },
  };
}

export default async function CampPage({ params }: CampPageProps) {
  const camp = await getCampBySlug(params.slug);
  
  if (!camp) {
    notFound();
  }
  
  return (
    <main>
      <CampHero camp={camp} />
      <CampAccommodation camp={camp} />
      <CampGallery camp={camp} />
      <CampExperiences camp={camp} />
      <CampBooking camp={camp} />
    </main>
  );
}
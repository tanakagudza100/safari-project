// ===== FEATURED CAMPS SECTION =====
// Showcase of featured camps on homepage

import { CampCard } from '@/components/camps/CampCard';
import { getFeaturedCamps } from '@/data/camps';
import Link from 'next/link';

export function FeaturedCampsSection() {
  const featuredCamps = getFeaturedCamps();
  
  return (
    <section className="py-16 bg-wilderness-cream-50">
      <div className="wilderness-container">
        <div className="text-center mb-12">
          <h2 className="font-playfair text-4xl font-bold text-wilderness-charcoal-900 mb-4">
            Our Exclusive Camps
          </h2>
          <p className="text-xl text-wilderness-charcoal-700 max-w-3xl mx-auto">
            Four extraordinary destinations in Namibia&apos;s most pristine wilderness areas. 
            Each camp offers unique experiences and unparalleled luxury in the heart of Africa.
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {featuredCamps.map((camp, index) => (
            <CampCard
              key={camp.id}
              camp={camp}
              featured={index === 0}
            />
          ))}
        </div>
        
        <div className="text-center mt-12">
          <Link 
            href="/camps" 
            className="wilderness-link-primary text-lg font-semibold"
          >
            Discover All Our Camps →
          </Link>
        </div>
      </div>
    </section>
  );
}
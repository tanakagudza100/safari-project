// ===== CAMPS LISTING PAGE =====
// Overview of all Wilderness Namibia camps

import { Metadata } from 'next';
import { CampCard } from '@/components/camps/CampCard';
import { getActiveCamps } from '@/data/camps';
import { WildernessImage } from '@/components/ui/Image';

export const metadata: Metadata = {
  title: 'Our Camps',
  description: 'Discover our four exclusive safari camps across Namibia\'s most pristine wilderness areas. Each camp offers unique experiences and luxury accommodation.',
  keywords: ['Namibia safari camps', 'luxury safari', 'Doro Nawas', 'Damaraland', 'Skeleton Coast', 'Sossusvlei']
};

export default function CampsPage() {
  const camps = getActiveCamps();
  
  return (
    <main className="pt-24">
      {/* Hero Section */}
      <section className="relative h-96 flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <WildernessImage
            src="/images/home-page/1741347488261_Final-Hoanib-11.jpg"
            alt="Wilderness Namibia Camps"
            fill
            priority
            className="object-cover"
          />
          <div className="absolute inset-0 bg-black/50" />
        </div>
        
        <div className="relative z-10 text-center text-white max-w-4xl mx-auto px-6">
          <h1 className="font-playfair text-5xl md:text-6xl font-bold mb-4">
            Our Camps
          </h1>
          <p className="text-xl md:text-2xl text-gray-200 max-w-2xl mx-auto">
            Four extraordinary destinations in Namibia&apos;s most pristine wilderness areas
          </p>
        </div>
      </section>
      
      {/* Camps Grid */}
      <section className="py-16 bg-wilderness-cream-50">
        <div className="wilderness-container">
          <div className="text-center mb-12">
            <h2 className="font-playfair text-3xl font-bold text-wilderness-charcoal-900 mb-4">
              Choose Your Wilderness Adventure
            </h2>
            <p className="text-lg text-wilderness-charcoal-700 max-w-3xl mx-auto">
              Each camp provides exclusive access to unique ecosystems, from the dramatic Skeleton Coast 
              to the towering dunes of Sossusvlei, offering intimate encounters with desert-adapted wildlife 
              and unforgettable cultural experiences.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {camps.map((camp) => (
              <CampCard
                key={camp.id}
                camp={camp}
                featured={false}
              />
            ))}
          </div>
        </div>
      </section>
      
      {/* Why Choose Wilderness */}
      <section className="py-16 bg-white">
        <div className="wilderness-container">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="font-playfair text-3xl font-bold text-wilderness-charcoal-900 mb-6">
                Why Choose Wilderness Namibia?
              </h2>
              <div className="space-y-4">
                <div className="flex items-start space-x-3">
                  <div className="w-6 h-6 bg-wilderness-sand-600 rounded-full flex-shrink-0 mt-1"></div>
                  <div>
                    <h3 className="font-semibold text-wilderness-charcoal-900 mb-1">Exclusive Access</h3>
                    <p className="text-wilderness-charcoal-700">Prime locations in private concessions with minimal environmental impact</p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <div className="w-6 h-6 bg-wilderness-sand-600 rounded-full flex-shrink-0 mt-1"></div>
                  <div>
                    <h3 className="font-semibold text-wilderness-charcoal-900 mb-1">Expert Guides</h3>
                    <p className="text-wilderness-charcoal-700">Passionate local guides with deep knowledge of wildlife and culture</p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <div className="w-6 h-6 bg-wilderness-sand-600 rounded-full flex-shrink-0 mt-1"></div>
                  <div>
                    <h3 className="font-semibold text-wilderness-charcoal-900 mb-1">Conservation Focus</h3>
                    <p className="text-wilderness-charcoal-700">Supporting local communities and wildlife conservation initiatives</p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <div className="w-6 h-6 bg-wilderness-sand-600 rounded-full flex-shrink-0 mt-1"></div>
                  <div>
                    <h3 className="font-semibold text-wilderness-charcoal-900 mb-1">Luxury Comfort</h3>
                    <p className="text-wilderness-charcoal-700">Sophisticated accommodation with modern amenities in remote locations</p>
                  </div>
                </div>
              </div>
            </div>
            <div className="relative h-96 rounded-lg overflow-hidden">
              <WildernessImage
                src="/images/experience-camps/1758191665162oevans-1636.jpg"
                alt="Wilderness experience"
                fill
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
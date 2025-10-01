// ===== CAMP HERO COMPONENT =====
// Hero section for individual camp pages

import { Camp } from '@/types';
import { WildernessImage } from '@/components/ui/Image';
import { Button } from '@/components/ui/Button';

interface CampHeroProps {
  camp: Camp;
}

export function CampHero({ camp }: CampHeroProps) {
  return (
    <section className="relative h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <WildernessImage
          src={camp.heroImage}
          alt={`${camp.name} overview`}
          fill
          priority
          className="object-cover"
        />
        <div className="absolute inset-0 bg-black/40" />
      </div>
      
      {/* Content */}
      <div className="relative z-10 text-center text-white max-w-4xl mx-auto px-6">
        <div className="wilderness-badge mb-4">
          {camp.region}
        </div>
        
        <h1 className="font-playfair text-4xl md:text-6xl font-bold mb-4">
          {camp.name}
        </h1>
        
        <p className="text-xl md:text-2xl mb-6 text-wilderness-sand-200 italic">
          {camp.tagline}
        </p>
        
        <p className="text-lg md:text-xl mb-8 text-gray-200 max-w-2xl mx-auto">
          {camp.description.substring(0, 200)}...
        </p>
        
        <div className="flex flex-col sm:flex-row gap-4 justify-center mb-8">
          <Button 
            variant="primary" 
            size="lg"
            className="wilderness-cta"
          >
            Book Your Stay
          </Button>
          <Button 
            variant="outline" 
            size="lg"
            className="border-white text-white hover:bg-white hover:text-wilderness-charcoal-900"
          >
            View Gallery
          </Button>
        </div>
        
        {/* Quick Info */}
        <div className="flex flex-wrap justify-center gap-8 text-sm">
          <div className="text-center">
            <div className="font-semibold">Guests</div>
            <div className="text-wilderness-sand-200">Up to {camp.maxGuests}</div>
          </div>
          <div className="text-center">
            <div className="font-semibold">Rooms</div>
            <div className="text-wilderness-sand-200">{camp.roomCount} suites</div>
          </div>
          <div className="text-center">
            <div className="font-semibold">Location</div>
            <div className="text-wilderness-sand-200">{camp.location}</div>
          </div>
        </div>
      </div>
    </section>
  );
}
// ===== HERO SECTION COMPONENT =====
// Main hero section for homepage with background image and CTA

import { Button } from '@/components/ui/Button';
import { WildernessImage } from '@/components/ui/Image';
import { HERO_IMAGE } from '@/lib/images';

export function HeroSection() {
  return (
    <section className="relative h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <WildernessImage
          src={HERO_IMAGE}
          alt="Wilderness Namibia - Luxury Safari Experience"
          fill
          priority
          className="object-cover"
        />
        <div className="absolute inset-0 bg-black/40" />
      </div>
      
      {/* Content */}
      <div className="relative z-10 text-center text-white max-w-4xl mx-auto px-6">
        <h1 className="font-playfair text-5xl md:text-7xl font-bold mb-6">
          Wilderness
          <span className="block text-wilderness-sand-300">Namibia</span>
        </h1>
        
        <p className="text-xl md:text-2xl mb-8 text-gray-200 max-w-2xl mx-auto">
          Experience the raw beauty of Namibia&apos;s most exclusive safari destinations. 
          Four extraordinary camps in the heart of Africa&apos;s last great wilderness.
        </p>
        
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button 
            variant="primary" 
            size="lg"
            className="wilderness-cta"
          >
            Explore Our Camps
          </Button>
          <Button 
            variant="outline" 
            size="lg"
            className="border-white text-white hover:bg-white hover:text-wilderness-charcoal-900"
          >
            Plan Your Journey
          </Button>
        </div>
      </div>
      
      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-10">
        <div className="wilderness-scroll-indicator">
          <div className="w-6 h-10 border-2 border-white rounded-full flex justify-center">
            <div className="w-1 h-3 bg-white rounded-full mt-2 animate-bounce"></div>
          </div>
        </div>
      </div>
    </section>
  );
}
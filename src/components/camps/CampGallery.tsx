// ===== CAMP GALLERY COMPONENT =====
// Image gallery for camp detail pages

'use client';

import { useState } from 'react';
import { Camp } from '@/types';
import { WildernessImage } from '@/components/ui/Image';
import { getCampImages } from '@/lib/images';
import { cn } from '@/lib/utils';

interface CampGalleryProps {
  camp: Camp;
}

export function CampGallery({ camp }: CampGalleryProps) {
  const [selectedImage, setSelectedImage] = useState(0);
  
  // Create a type-safe way to get camp images
  const getCampImageSafely = (slug: string): string[] => {
    const imageMap = {
      'doro-nawas': getCampImages('doro-nawas'),
      'damaraland-camp': getCampImages('damaraland-camp'),
      'hoanib-skeleton-coast': getCampImages('hoanib-skeleton-coast'),
      'little-kulala': getCampImages('little-kulala')
    };
    
    return imageMap[slug as keyof typeof imageMap] || [];
  };
  
  const images = getCampImageSafely(camp.slug);
  
  if (images.length === 0) {
    return null;
  }
  
  return (
    <section className="py-16 bg-white">
      <div className="wilderness-container">
        <div className="text-center mb-12">
          <h2 className="font-playfair text-3xl font-bold text-wilderness-charcoal-900 mb-4">
            Gallery
          </h2>
          <p className="text-lg text-wilderness-charcoal-700">
            Explore the beauty and luxury of {camp.name}
          </p>
        </div>
        
        {/* Main Image */}
        <div className="relative h-96 md:h-[500px] mb-6 rounded-lg overflow-hidden">
          <WildernessImage
            src={images[selectedImage]}
            alt={`${camp.name} gallery image ${selectedImage + 1}`}
            fill
            className="object-cover"
          />
        </div>
        
        {/* Thumbnail Grid */}
        <div className="grid grid-cols-4 md:grid-cols-6 lg:grid-cols-8 gap-4">
          {images.slice(0, 8).map((image, index) => (
            <button
              key={index}
              onClick={() => setSelectedImage(index)}
              className={cn(
                "relative h-20 rounded-lg overflow-hidden transition-all",
                selectedImage === index
                  ? "ring-4 ring-wilderness-sand-600 opacity-100"
                  : "opacity-70 hover:opacity-100"
              )}
            >
              <WildernessImage
                src={image}
                alt={`${camp.name} thumbnail ${index + 1}`}
                fill
                className="object-cover"
              />
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
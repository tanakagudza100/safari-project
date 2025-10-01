// ===== CAMP CARD COMPONENT =====
// Featured camp display card with image, details, and CTA

import Link from 'next/link';
import { Camp } from '@/types';
import { Card, CardContent, CardFooter } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { WildernessImage } from '@/components/ui/Image';
import { generateExcerpt } from '@/lib/utils';

interface CampCardProps {
  camp: Camp;
  featured?: boolean;
}

export function CampCard({ camp, featured = false }: CampCardProps) {
  return (
    <Card hover className={featured ? 'wilderness-featured-card' : ''}>
      <div className="relative h-64 mb-4 rounded-lg overflow-hidden">
        <WildernessImage
          src={camp.heroImage}
          alt={`${camp.name} overview`}
          fill
          priority={featured}
          className="transition-transform duration-300 hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
        <div className="absolute bottom-4 left-4 text-white">
          <span className="wilderness-badge">{camp.region}</span>
        </div>
      </div>
      
      <CardContent>
        <h3 className="text-xl font-playfair font-semibold text-wilderness-charcoal-900 mb-2">
          {camp.name}
        </h3>
        
        <p className="text-wilderness-sand-600 text-sm mb-3 italic">
          {camp.tagline}
        </p>
        
        <p className="text-wilderness-charcoal-700 mb-4">
          {generateExcerpt(camp.description, 20)}
        </p>
        
        <div className="flex items-center justify-between text-sm text-wilderness-charcoal-600 mb-4">
          <span>Up to {camp.maxGuests} guests</span>
          <span>{camp.roomCount} rooms</span>
        </div>
      </CardContent>
      
      <CardFooter>
        <Link href={`/camps/${camp.slug}`} className="w-full">
          <Button variant="primary" className="w-full">
            Explore {camp.name.replace('Wilderness ', '')}
          </Button>
        </Link>
      </CardFooter>
    </Card>
  );
}
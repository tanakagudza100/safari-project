// ===== CAMP ACCOMMODATION COMPONENT =====
// Showcase accommodation details and amenities

import { Camp } from '@/types';
import { WildernessImage } from '@/components/ui/Image';

interface CampAccommodationProps {
  camp: Camp;
}

export function CampAccommodation({ camp }: CampAccommodationProps) {
  return (
    <section className="py-16 bg-white">
      <div className="wilderness-container">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <div>
            <h2 className="font-playfair text-3xl font-bold text-wilderness-charcoal-900 mb-6">
              Accommodation
            </h2>
            
            <p className="text-lg text-wilderness-charcoal-700 mb-6">
              {camp.accommodation.description}
            </p>
            
            {/* Features */}
            <div className="mb-8">
              <h3 className="font-semibold text-wilderness-charcoal-900 mb-4">Key Features</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {camp.accommodation.features.map((feature, index) => (
                  <div key={index} className="flex items-center">
                    <span className="w-2 h-2 bg-wilderness-sand-600 rounded-full mr-3"></span>
                    <span className="text-wilderness-charcoal-700">{feature}</span>
                  </div>
                ))}
              </div>
            </div>
            
            {/* Amenities */}
            {camp.accommodation.amenities.length > 0 && (
              <div className="mb-8">
                <h3 className="font-semibold text-wilderness-charcoal-900 mb-4">Amenities</h3>
                <div className="flex flex-wrap gap-2">
                  {camp.accommodation.amenities.map((amenity, index) => (
                    <span
                      key={index}
                      className="wilderness-badge text-sm"
                    >
                      {amenity}
                    </span>
                  ))}
                </div>
              </div>
            )}
            
            {/* Room Stats */}
            <div className="grid grid-cols-3 gap-6 pt-6 border-t border-wilderness-sand-200">
              <div className="text-center">
                <div className="text-2xl font-bold text-wilderness-sand-600">
                  {camp.roomCount}
                </div>
                <div className="text-sm text-wilderness-charcoal-600">Rooms</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-wilderness-sand-600">
                  {camp.maxGuests}
                </div>
                <div className="text-sm text-wilderness-charcoal-600">Max Guests</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-wilderness-sand-600">
                  {camp.accommodation.roomTypes[0]?.capacity || 2}
                </div>
                <div className="text-sm text-wilderness-charcoal-600">Per Room</div>
              </div>
            </div>
          </div>
          
          {/* Images */}
          <div className="space-y-4">
            {camp.accommodation.roomTypes[0]?.images[0] && (
              <div className="relative h-64 rounded-lg overflow-hidden">
                <WildernessImage
                  src={camp.accommodation.roomTypes[0].images[0]}
                  alt={`${camp.name} accommodation`}
                  fill
                  className="object-cover"
                />
              </div>
            )}
            
            <div className="grid grid-cols-2 gap-4">
              {camp.gallery.slice(1, 3).map((image, index) => (
                <div key={index} className="relative h-32 rounded-lg overflow-hidden">
                  <WildernessImage
                    src={image.src}
                    alt={image.alt}
                    fill
                    className="object-cover"
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
// ===== CAMP EXPERIENCES COMPONENT =====
// Showcase of experiences and activities for each camp

import { Camp } from '@/types';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card';
import { WildernessImage } from '@/components/ui/Image';

interface CampExperiencesProps {
  camp: Camp;
}

export function CampExperiences({ camp }: CampExperiencesProps) {
  if (camp.experiences.length === 0) {
    return null;
  }
  
  return (
    <section className="py-16 bg-wilderness-cream-50">
      <div className="wilderness-container">
        <div className="text-center mb-12">
          <h2 className="font-playfair text-3xl font-bold text-wilderness-charcoal-900 mb-4">
            Experiences & Activities
          </h2>
          <p className="text-lg text-wilderness-charcoal-700 max-w-2xl mx-auto">
            Discover the unique adventures that await you at {camp.name}
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {camp.experiences.map((experience) => (
            <Card key={experience.id} hover>
              {experience.images.length > 0 && (
                <div className="relative h-48 mb-4 rounded-lg overflow-hidden">
                  <WildernessImage
                    src={experience.images[0]}
                    alt={experience.title}
                    fill
                    className="object-cover"
                  />
                </div>
              )}
              
              <CardHeader>
                <div className="flex items-center justify-between mb-2">
                  <span className="wilderness-badge text-xs">
                    {experience.category}
                  </span>
                  <span className="text-sm text-wilderness-charcoal-600">
                    {experience.duration}
                  </span>
                </div>
                <CardTitle>{experience.title}</CardTitle>
              </CardHeader>
              
              <CardContent>
                <p className="text-wilderness-charcoal-700 mb-4">
                  {experience.description}
                </p>
                
                {experience.highlights.length > 0 && (
                  <div>
                    <h4 className="font-semibold text-wilderness-charcoal-900 mb-2">Highlights:</h4>
                    <ul className="text-sm text-wilderness-charcoal-700 space-y-1">
                      {experience.highlights.slice(0, 3).map((highlight, index) => (
                        <li key={index} className="flex items-center">
                          <span className="w-1.5 h-1.5 bg-wilderness-sand-600 rounded-full mr-2"></span>
                          {highlight}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
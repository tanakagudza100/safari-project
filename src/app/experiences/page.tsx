// ===== EXPERIENCES PAGE =====
// Overview of all experiences and activities across camps

import { Metadata } from 'next';
import { WildernessImage } from '@/components/ui/Image';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';

export const metadata: Metadata = {
  title: 'Experiences',
  description: 'Discover unique safari experiences across our Namibian camps. From wildlife tracking to cultural encounters, stargazing to scenic flights.',
  keywords: ['Namibia experiences', 'safari activities', 'wildlife viewing', 'cultural tours', 'stargazing', 'desert adventures']
};

const experienceCategories = [
  {
    id: 'wildlife',
    title: 'Wildlife Encounters',
    description: 'Track desert-adapted elephants, black rhinos, and unique species in their natural habitat',
    image: '/images/experience-camps/1758191665162oevans-1636.jpg',
    highlights: ['Desert elephants', 'Black rhino tracking', 'Bird watching', 'Night game drives']
  },
  {
    id: 'cultural',
    title: 'Cultural Immersion',
    description: 'Engage with local communities and discover ancient traditions and living heritage',
    image: '/images/experience-camps/doronawas_02-19-27e.jpg',
    highlights: ['Damara Living Museum', 'Traditional crafts', 'Rock art sites', 'Community visits']
  },
  {
    id: 'scenic',
    title: 'Scenic Adventures',
    description: 'Experience breathtaking landscapes from towering dunes to dramatic coastlines',
    image: '/images/hoanib-skeleton-camp/day-excursions/1741347488261_Final-Hoanib-11.jpg',
    highlights: ['Sossusvlei dunes', 'Skeleton Coast', 'Scenic flights', 'Sunset drives']
  },
  {
    id: 'stargazing',
    title: 'Astronomy & Stargazing',
    description: 'Discover the southern skies in one of the world\'s premier dark sky destinations',
    image: '/images/experience-camps/1758192020545flower-2.jpg',
    highlights: ['Southern Cross', 'Milky Way viewing', 'Telescope sessions', 'Night sky photography']
  }
];

const campExperiences = [
  {
    camp: 'Doro Nawas',
    region: 'Damaraland',
    image: '/images/doro-nawas-camp/Wilderness Doro Nawas_1.jpg',
    experiences: [
      'Desert elephant tracking',
      'Cultural excursions to Damara communities',
      'Twyfelfontein rock art visits',
      'Stargazing from rooftop decks'
    ]
  },
  {
    camp: 'Damaraland Camp',
    region: 'Damaraland',
    image: '/images/damaraland-camp/Wilderness Damaraland Camp_1.jpg',
    experiences: [
      'Black rhino tracking',
      'Geological exploration',
      'Desert-adapted wildlife viewing',
      'Photography workshops'
    ]
  },
  {
    camp: 'Hoanib Skeleton Coast',
    region: 'Skeleton Coast',
    image: '/images/hoanib-skeleton-camp/Wilderness Hoanib Skeleton Coast Camp_1.jpg',
    experiences: [
      'Skeleton Coast excursions',
      'Seal colony visits',
      'Desert research activities',
      'Coastal nature walks'
    ]
  },
  {
    camp: 'Little Kulala',
    region: 'Sossusvlei',
    image: '/images/kulala-camp/Wilderness Little Kulala_1.jpg',
    experiences: [
      'Hot air balloon flights',
      'Sossusvlei and Dead Vlei exploration',
      'Quad biking adventures',
      'Sleep-out experiences under stars'
    ]
  }
];

export default function ExperiencesPage() {
  return (
    <main className="pt-24">
      {/* Hero Section */}
      <section className="relative h-96 flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <WildernessImage
            src="/images/experience-camps/1758190858744doronawas-namibia07-25n-rix61.jpg"
            alt="Wilderness Namibia Experiences"
            fill
            priority
            className="object-cover"
          />
          <div className="absolute inset-0 bg-black/50" />
        </div>
        
        <div className="relative z-10 text-center text-white max-w-4xl mx-auto px-6">
          <h1 className="font-playfair text-5xl md:text-6xl font-bold mb-4">
            Experiences
          </h1>
          <p className="text-xl md:text-2xl text-gray-200 max-w-2xl mx-auto">
            Unforgettable adventures in Namibia&apos;s pristine wilderness
          </p>
        </div>
      </section>

      {/* Experience Categories */}
      <section className="py-16 bg-wilderness-cream-50">
        <div className="wilderness-container">
          <div className="text-center mb-12">
            <h2 className="font-playfair text-3xl font-bold text-wilderness-charcoal-900 mb-4">
              Types of Experiences
            </h2>
            <p className="text-lg text-wilderness-charcoal-700 max-w-3xl mx-auto">
              Each camp offers unique experiences tailored to its ecosystem and location. 
              Discover what makes each destination special.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {experienceCategories.map((category) => (
              <Card key={category.id} hover>
                <div className="relative h-48 mb-4 rounded-lg overflow-hidden">
                  <WildernessImage
                    src={category.image}
                    alt={category.title}
                    fill
                    className="object-cover"
                  />
                </div>
                
                <CardHeader>
                  <CardTitle>{category.title}</CardTitle>
                </CardHeader>
                
                <CardContent>
                  <p className="text-wilderness-charcoal-700 mb-4">
                    {category.description}
                  </p>
                  
                  <div>
                    <h4 className="font-semibold text-wilderness-charcoal-900 mb-2">Highlights:</h4>
                    <ul className="text-sm text-wilderness-charcoal-700 space-y-1">
                      {category.highlights.map((highlight, index) => (
                        <li key={index} className="flex items-center">
                          <span className="w-1.5 h-1.5 bg-wilderness-sand-600 rounded-full mr-2"></span>
                          {highlight}
                        </li>
                      ))}
                    </ul>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Experiences by Camp */}
      <section className="py-16 bg-white">
        <div className="wilderness-container">
          <div className="text-center mb-12">
            <h2 className="font-playfair text-3xl font-bold text-wilderness-charcoal-900 mb-4">
              Experiences by Camp
            </h2>
            <p className="text-lg text-wilderness-charcoal-700 max-w-3xl mx-auto">
              Each of our camps offers access to unique ecosystems and experiences. 
              Explore what awaits you at each destination.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {campExperiences.map((camp) => (
              <Card key={camp.camp} hover>
                <div className="relative h-48 mb-4 rounded-lg overflow-hidden">
                  <WildernessImage
                    src={camp.image}
                    alt={camp.camp}
                    fill
                    className="object-cover"
                  />
                  <div className="absolute top-4 left-4">
                    <span className="wilderness-badge">{camp.region}</span>
                  </div>
                </div>
                
                <CardHeader>
                  <CardTitle>{camp.camp}</CardTitle>
                </CardHeader>
                
                <CardContent>
                  <ul className="space-y-2 mb-6">
                    {camp.experiences.map((experience, index) => (
                      <li key={index} className="flex items-center text-wilderness-charcoal-700">
                        <span className="w-1.5 h-1.5 bg-wilderness-sand-600 rounded-full mr-3"></span>
                        {experience}
                      </li>
                    ))}
                  </ul>
                  
                  <Button variant="outline" className="w-full">
                    Explore {camp.camp}
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-16 bg-wilderness-charcoal-900 text-white">
        <div className="wilderness-container text-center">
          <h2 className="font-playfair text-3xl font-bold mb-4">
            Ready to Experience Namibia?
          </h2>
          <p className="text-xl text-wilderness-cream-200 mb-8 max-w-2xl mx-auto">
            Let our expert guides create a personalized safari experience 
            tailored to your interests and preferences.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button variant="primary" size="lg" className="wilderness-cta">
              Plan Your Safari
            </Button>
            <Button 
              variant="outline" 
              size="lg"
              className="border-white text-white hover:bg-white hover:text-wilderness-charcoal-900"
            >
              Download Brochure
            </Button>
          </div>
        </div>
      </section>
    </main>
  );
}
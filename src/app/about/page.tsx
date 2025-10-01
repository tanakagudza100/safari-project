// ===== ABOUT PAGE =====
// About Wilderness Namibia, conservation, and our mission

import { Metadata } from 'next';
import { WildernessImage } from '@/components/ui/Image';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card';

export const metadata: Metadata = {
  title: 'About',
  description: 'Learn about Wilderness Namibia\'s commitment to conservation, sustainable tourism, and supporting local communities in Namibia\'s pristine wilderness areas.',
  keywords: ['Wilderness Namibia', 'conservation', 'sustainable tourism', 'local communities', 'wildlife protection']
};

const values = [
  {
    title: 'Conservation',
    description: 'Protecting Namibia\'s unique wildlife and ecosystems through responsible tourism and research initiatives.',
    icon: '🌿'
  },
  {
    title: 'Community',
    description: 'Supporting local communities through employment, skills development, and cultural preservation programs.',
    icon: '🤝'
  },
  {
    title: 'Sustainability',
    description: 'Operating with minimal environmental impact while maximizing positive outcomes for wildlife and people.',
    icon: '♻️'
  },
  {
    title: 'Education',
    description: 'Sharing knowledge about Namibia\'s remarkable natural heritage and the importance of conservation.',
    icon: '📚'
  }
];

const achievements = [
  {
    number: '25+',
    label: 'Years of Conservation',
    description: 'Supporting wildlife and community programs'
  },
  {
    number: '100+',
    label: 'Local Jobs',
    description: 'Created across our four camps'
  },
  {
    number: '4',
    label: 'Private Concessions',
    description: 'Protecting pristine wilderness areas'
  },
  {
    number: '1000s',
    label: 'Wildlife Sightings',
    description: 'Documented for research purposes'
  }
];

export default function AboutPage() {
  return (
    <main className="pt-24">
      {/* Hero Section */}
      <section className="relative h-96 flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <WildernessImage
            src="/images/experience-camps/1758191407156db2041.jpg"
            alt="About Wilderness Namibia"
            fill
            priority
            className="object-cover"
          />
          <div className="absolute inset-0 bg-black/50" />
        </div>
        
        <div className="relative z-10 text-center text-white max-w-4xl mx-auto px-6">
          <h1 className="font-playfair text-5xl md:text-6xl font-bold mb-4">
            About Wilderness
          </h1>
          <p className="text-xl md:text-2xl text-gray-200 max-w-2xl mx-auto">
            Protecting Africa&apos;s wilderness for future generations
          </p>
        </div>
      </section>

      {/* Our Story */}
      <section className="py-16 bg-white">
        <div className="wilderness-container">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="font-playfair text-3xl font-bold text-wilderness-charcoal-900 mb-6">
                Our Story
              </h2>
              
              <div className="space-y-4 text-lg text-wilderness-charcoal-700">
                <p>
                  Wilderness Namibia has been a pioneer in responsible tourism for over two decades, 
                  creating meaningful connections between travelers, wildlife, and local communities 
                  in some of Africa&apos;s most pristine wilderness areas.
                </p>
                
                <p>
                  Our four exclusive camps are strategically located in private concessions across 
                  Namibia&apos;s most spectacular regions - from the dramatic Skeleton Coast to the 
                  towering dunes of Sossusvlei, and the cultural landscapes of Damaraland.
                </p>
                
                <p>
                  We believe that tourism should be a force for conservation and community development. 
                  Every safari with us contributes directly to wildlife protection, community empowerment, 
                  and the preservation of Namibia&apos;s extraordinary natural and cultural heritage.
                </p>
              </div>
            </div>
            
            <div className="relative h-96 rounded-lg overflow-hidden">
              <WildernessImage
                src="/images/experience-camps/Wilderness Doro Nawas_2.jpg"
                alt="Wilderness conservation efforts"
                fill
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Our Values */}
      <section className="py-16 bg-wilderness-cream-50">
        <div className="wilderness-container">
          <div className="text-center mb-12">
            <h2 className="font-playfair text-3xl font-bold text-wilderness-charcoal-900 mb-4">
              Our Values
            </h2>
            <p className="text-lg text-wilderness-charcoal-700 max-w-3xl mx-auto">
              Everything we do is guided by our commitment to conservation, community, 
              sustainability, and education.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value) => (
              <Card key={value.title}>
                <CardHeader className="text-center">
                  <div className="text-4xl mb-4">{value.icon}</div>
                  <CardTitle>{value.title}</CardTitle>
                </CardHeader>
                
                <CardContent>
                  <p className="text-wilderness-charcoal-700 text-center">
                    {value.description}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Achievements */}
      <section className="py-16 bg-wilderness-charcoal-900 text-white">
        <div className="wilderness-container">
          <div className="text-center mb-12">
            <h2 className="font-playfair text-3xl font-bold mb-4">
              Our Impact
            </h2>
            <p className="text-xl text-wilderness-cream-200 max-w-3xl mx-auto">
              Measurable conservation and community outcomes across our operations
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {achievements.map((achievement, index) => (
              <div key={index} className="text-center">
                <div className="text-4xl font-bold text-wilderness-sand-300 mb-2">
                  {achievement.number}
                </div>
                <div className="font-semibold text-white mb-2">
                  {achievement.label}
                </div>
                <div className="text-wilderness-cream-200 text-sm">
                  {achievement.description}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Conservation Initiatives */}
      <section className="py-16 bg-white">
        <div className="wilderness-container">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="relative h-96 rounded-lg overflow-hidden">
              <WildernessImage
                src="/images/experience-camps/1758191407155standardroomdoronawastcunniffe016.jpg"
                alt="Conservation research"
                fill
                className="object-cover"
              />
            </div>
            
            <div>
              <h2 className="font-playfair text-3xl font-bold text-wilderness-charcoal-900 mb-6">
                Conservation Initiatives
              </h2>
              
              <div className="space-y-6">
                <div>
                  <h3 className="font-semibold text-wilderness-charcoal-900 mb-2">Wildlife Research</h3>
                  <p className="text-wilderness-charcoal-700">
                    Our camps serve as research stations for studying desert-adapted wildlife, 
                    including elephants, rhinos, and endemic species.
                  </p>
                </div>
                
                <div>
                  <h3 className="font-semibold text-wilderness-charcoal-900 mb-2">Community Conservancies</h3>
                  <p className="text-wilderness-charcoal-700">
                    We work directly with local conservancies to ensure tourism benefits 
                    flow to communities and support conservation goals.
                  </p>
                </div>
                
                <div>
                  <h3 className="font-semibold text-wilderness-charcoal-900 mb-2">Sustainable Operations</h3>
                  <p className="text-wilderness-charcoal-700">
                    Solar power, water conservation, and minimal environmental impact 
                    guide all our operations and infrastructure development.
                  </p>
                </div>
                
                <div>
                  <h3 className="font-semibold text-wilderness-charcoal-900 mb-2">Education Programs</h3>
                  <p className="text-wilderness-charcoal-700">
                    Environmental education initiatives for local schools and 
                    youth conservation programs create future conservation leaders.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-16 bg-wilderness-cream-50">
        <div className="wilderness-container">
          <div className="text-center mb-12">
            <h2 className="font-playfair text-3xl font-bold text-wilderness-charcoal-900 mb-4">
              Our Team
            </h2>
            <p className="text-lg text-wilderness-charcoal-700 max-w-3xl mx-auto">
              Passionate local guides, researchers, and hospitality professionals 
              dedicated to sharing Namibia&apos;s natural wonders.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            <div>
              <div className="relative h-64 w-48 mx-auto mb-4 rounded-lg overflow-hidden">
                <WildernessImage
                  src="/images/experience-camps/doronawas_02-19-27e.jpg"
                  alt="Local guide"
                  fill
                  className="object-cover"
                />
              </div>
              <h3 className="font-semibold text-wilderness-charcoal-900 mb-2">Expert Guides</h3>
              <p className="text-wilderness-charcoal-700">
                Local naturalists with deep knowledge of wildlife behavior, 
                cultural heritage, and conservation practices.
              </p>
            </div>
            
            <div>
              <div className="relative h-64 w-48 mx-auto mb-4 rounded-lg overflow-hidden">
                <WildernessImage
                  src="/images/experience-camps/Wilderness Doro Nawas_1.jpg"
                  alt="Research team"
                  fill
                  className="object-cover"
                />
              </div>
              <h3 className="font-semibold text-wilderness-charcoal-900 mb-2">Research Team</h3>
              <p className="text-wilderness-charcoal-700">
                Wildlife biologists and conservation researchers advancing 
                our understanding of desert ecosystems.
              </p>
            </div>
            
            <div>
              <div className="relative h-64 w-48 mx-auto mb-4 rounded-lg overflow-hidden">
                <WildernessImage
                  src="/images/experience-camps/Wilderness Doro Nawas.jpg"
                  alt="Hospitality team"
                  fill
                  className="object-cover"
                />
              </div>
              <h3 className="font-semibold text-wilderness-charcoal-900 mb-2">Hospitality Team</h3>
              <p className="text-wilderness-charcoal-700">
                Dedicated staff ensuring every guest experiences the highest 
                levels of comfort and authentic Namibian hospitality.
              </p>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
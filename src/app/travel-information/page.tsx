// ===== TRAVEL INFORMATION PAGE =====
// Essential travel information for visiting Namibia

import { Metadata } from 'next';
import { WildernessImage } from '@/components/ui/Image';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';

export const metadata: Metadata = {
  title: 'Travel Information',
  description: 'Essential travel information for your Namibian safari. Visa requirements, health guidelines, packing lists, and practical travel tips.',
  keywords: ['Namibia travel', 'safari travel tips', 'visa requirements', 'health guidelines', 'packing list']
};

const travelSections = [
  {
    title: 'Getting There',
    icon: '✈️',
    content: [
      'International flights arrive at Hosea Kutako International Airport (WDH), 45km from Windhoek',
      'Most guests fly via South Africa (Johannesburg or Cape Town) with Air Namibia or South African Airways',
      'Light aircraft transfers are arranged from Windhoek to our camps',
      'Self-drive options available with 4WD vehicle rental in Windhoek'
    ]
  },
  {
    title: 'Visa Requirements',
    icon: '📋',
    content: [
      'Citizens of most countries receive a 90-day tourist visa on arrival',
      'Passport must be valid for at least 6 months beyond intended departure',
      'At least 2 blank pages required in passport for entry stamps',
      'Check with Namibian embassy for specific requirements for your nationality'
    ]
  },
  {
    title: 'Health & Safety',
    icon: '🏥',
    content: [
      'No mandatory vaccinations required for most travelers',
      'Yellow fever certificate required if arriving from infected areas',
      'Malaria risk is low in our camp areas but consult your doctor',
      'Comprehensive travel insurance strongly recommended'
    ]
  },
  {
    title: 'What to Pack',
    icon: '🎒',
    content: [
      'Neutral-colored clothing for game drives (khaki, olive, brown)',
      'Warm layers for cool mornings and evenings (May-September)',
      'Comfortable walking boots and sandals',
      'Hat, sunglasses, and high SPF sunscreen',
      'Camera with extra batteries and memory cards',
      'Binoculars for wildlife viewing'
    ]
  }
];

const weatherData = [
  {
    season: 'Summer (Oct-Apr)',
    temp: '25-35°C',
    rainfall: 'Rainy season',
    description: 'Hot days, afternoon thunderstorms, lush landscapes, excellent for photography'
  },
  {
    season: 'Winter (May-Sep)',
    temp: '5-25°C',
    rainfall: 'Dry season',
    description: 'Cool mornings, warm days, clear skies, optimal for wildlife viewing'
  }
];

const currencies = [
  {
    name: 'Namibian Dollar (NAD)',
    symbol: 'N$',
    note: 'Primary currency, pegged 1:1 with South African Rand'
  },
  {
    name: 'South African Rand (ZAR)',
    symbol: 'R',
    note: 'Widely accepted, same value as Namibian Dollar'
  }
];

export default function TravelInformationPage() {
  return (
    <main className="pt-24">
      {/* Hero Section */}
      <section className="relative h-96 flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <WildernessImage
            src="/images/hoanib-skeleton-camp/day-excursions/1741348474453_Final-Hoanib-42.jpg"
            alt="Travel to Namibia"
            fill
            priority
            className="object-cover"
          />
          <div className="absolute inset-0 bg-black/50" />
        </div>
        
        <div className="relative z-10 text-center text-white max-w-4xl mx-auto px-6">
          <h1 className="font-playfair text-5xl md:text-6xl font-bold mb-4">
            Travel Information
          </h1>
          <p className="text-xl md:text-2xl text-gray-200 max-w-2xl mx-auto">
            Everything you need to know for your Namibian adventure
          </p>
        </div>
      </section>

      {/* Essential Information */}
      <section className="py-16 bg-white">
        <div className="wilderness-container">
          <div className="text-center mb-12">
            <h2 className="font-playfair text-3xl font-bold text-wilderness-charcoal-900 mb-4">
              Essential Information
            </h2>
            <p className="text-lg text-wilderness-charcoal-700 max-w-3xl mx-auto">
              Practical information to help you prepare for your safari adventure in Namibia
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {travelSections.map((section) => (
              <Card key={section.title}>
                <CardHeader>
                  <div className="flex items-center mb-2">
                    <span className="text-2xl mr-3">{section.icon}</span>
                    <CardTitle>{section.title}</CardTitle>
                  </div>
                </CardHeader>
                
                <CardContent>
                  <ul className="space-y-3">
                    {section.content.map((item, index) => (
                      <li key={index} className="flex items-start">
                        <span className="w-1.5 h-1.5 bg-wilderness-sand-600 rounded-full mr-3 mt-2 flex-shrink-0"></span>
                        <span className="text-wilderness-charcoal-700">{item}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Weather & Best Time to Visit */}
      <section className="py-16 bg-wilderness-cream-50">
        <div className="wilderness-container">
          <div className="text-center mb-12">
            <h2 className="font-playfair text-3xl font-bold text-wilderness-charcoal-900 mb-4">
              Weather & Best Time to Visit
            </h2>
            <p className="text-lg text-wilderness-charcoal-700 max-w-3xl mx-auto">
              Namibia offers excellent wildlife experiences year-round, with each season bringing unique advantages
            </p>
          </div>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {weatherData.map((season) => (
              <Card key={season.season}>
                <CardHeader>
                  <CardTitle>{season.season}</CardTitle>
                  <div className="flex gap-4 text-sm text-wilderness-charcoal-600">
                    <span>🌡️ {season.temp}</span>
                    <span>🌧️ {season.rainfall}</span>
                  </div>
                </CardHeader>
                
                <CardContent>
                  <p className="text-wilderness-charcoal-700">{season.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Currency & Money */}
      <section className="py-16 bg-white">
        <div className="wilderness-container">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="font-playfair text-3xl font-bold text-wilderness-charcoal-900 mb-6">
                Currency & Money
              </h2>
              
              <div className="space-y-6">
                {currencies.map((currency) => (
                  <div key={currency.name}>
                    <h3 className="font-semibold text-wilderness-charcoal-900 mb-2">
                      {currency.name} ({currency.symbol})
                    </h3>
                    <p className="text-wilderness-charcoal-700">{currency.note}</p>
                  </div>
                ))}
                
                <div className="space-y-3 pt-4 border-t border-wilderness-sand-200">
                  <div className="flex items-start">
                    <span className="w-1.5 h-1.5 bg-wilderness-sand-600 rounded-full mr-3 mt-2"></span>
                    <span className="text-wilderness-charcoal-700">Credit cards widely accepted in cities and camps</span>
                  </div>
                  <div className="flex items-start">
                    <span className="w-1.5 h-1.5 bg-wilderness-sand-600 rounded-full mr-3 mt-2"></span>
                    <span className="text-wilderness-charcoal-700">ATMs available in Windhoek and major towns</span>
                  </div>
                  <div className="flex items-start">
                    <span className="w-1.5 h-1.5 bg-wilderness-sand-600 rounded-full mr-3 mt-2"></span>
                    <span className="text-wilderness-charcoal-700">USD and EUR accepted at most tourism establishments</span>
                  </div>
                  <div className="flex items-start">
                    <span className="w-1.5 h-1.5 bg-wilderness-sand-600 rounded-full mr-3 mt-2"></span>
                    <span className="text-wilderness-charcoal-700">Tips for guides and staff are appreciated (USD or NAD)</span>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="relative h-96 rounded-lg overflow-hidden">
              <WildernessImage
                src="/images/hoanib-skeleton-camp/day-excursions/1741347436974_Final-Hoanib-64.jpg"
                alt="Namibian landscape"
                fill
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Communication & Technology */}
      <section className="py-16 bg-wilderness-cream-50">
        <div className="wilderness-container">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <Card>
              <CardHeader>
                <CardTitle>📱 Communication</CardTitle>
              </CardHeader>
              
              <CardContent>
                <ul className="space-y-3">
                  <li className="flex items-start">
                    <span className="w-1.5 h-1.5 bg-wilderness-sand-600 rounded-full mr-3 mt-2"></span>
                    <span className="text-wilderness-charcoal-700">Limited cell coverage in remote areas</span>
                  </li>
                  <li className="flex items-start">
                    <span className="w-1.5 h-1.5 bg-wilderness-sand-600 rounded-full mr-3 mt-2"></span>
                    <span className="text-wilderness-charcoal-700">Satellite internet available at all camps</span>
                  </li>
                  <li className="flex items-start">
                    <span className="w-1.5 h-1.5 bg-wilderness-sand-600 rounded-full mr-3 mt-2"></span>
                    <span className="text-wilderness-charcoal-700">International roaming charges may apply</span>
                  </li>
                  <li className="flex items-start">
                    <span className="w-1.5 h-1.5 bg-wilderness-sand-600 rounded-full mr-3 mt-2"></span>
                    <span className="text-wilderness-charcoal-700">Local SIM cards available in Windhoek</span>
                  </li>
                </ul>
              </CardContent>
            </Card>
            
            <Card>
              <CardHeader>
                <CardTitle>🔌 Power & Charging</CardTitle>
              </CardHeader>
              
              <CardContent>
                <ul className="space-y-3">
                  <li className="flex items-start">
                    <span className="w-1.5 h-1.5 bg-wilderness-sand-600 rounded-full mr-3 mt-2"></span>
                    <span className="text-wilderness-charcoal-700">220V electrical supply (South African 3-pin plugs)</span>
                  </li>
                  <li className="flex items-start">
                    <span className="w-1.5 h-1.5 bg-wilderness-sand-600 rounded-full mr-3 mt-2"></span>
                    <span className="text-wilderness-charcoal-700">Universal adapters recommended</span>
                  </li>
                  <li className="flex items-start">
                    <span className="w-1.5 h-1.5 bg-wilderness-sand-600 rounded-full mr-3 mt-2"></span>
                    <span className="text-wilderness-charcoal-700">Solar power systems at all camps</span>
                  </li>
                  <li className="flex items-start">
                    <span className="w-1.5 h-1.5 bg-wilderness-sand-600 rounded-full mr-3 mt-2"></span>
                    <span className="text-wilderness-charcoal-700">Charging stations available in rooms and common areas</span>
                  </li>
                </ul>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-16 bg-wilderness-charcoal-900 text-white">
        <div className="wilderness-container text-center">
          <h2 className="font-playfair text-3xl font-bold mb-4">
            Ready to Plan Your Safari?
          </h2>
          <p className="text-xl text-wilderness-cream-200 mb-8 max-w-2xl mx-auto">
            Our team is here to help you plan every detail of your Namibian adventure. 
            Get in touch for personalized assistance.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button variant="primary" size="lg" className="wilderness-cta">
              Contact Our Team
            </Button>
            <Button 
              variant="outline" 
              size="lg"
              className="border-white text-white hover:bg-white hover:text-wilderness-charcoal-900"
            >
              Download Travel Guide
            </Button>
          </div>
        </div>
      </section>
    </main>
  );
}
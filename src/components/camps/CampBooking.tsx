// ===== CAMP BOOKING COMPONENT =====
// Booking inquiry section for camp detail pages

import { Camp } from '@/types';
import { Button } from '@/components/ui/Button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card';
import { formatCurrency } from '@/lib/utils';

interface CampBookingProps {
  camp: Camp;
}

export function CampBooking({ camp }: CampBookingProps) {
  const currentRate = camp.rates[0]; // Get the first available rate
  
  return (
    <section className="py-16 bg-wilderness-charcoal-900 text-white">
      <div className="wilderness-container">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <div>
            <h2 className="font-playfair text-3xl font-bold mb-6">
              Ready for Your Wilderness Adventure?
            </h2>
            
            <p className="text-xl text-wilderness-cream-200 mb-6">
              Experience the magic of {camp.name} with our expert guides and luxury accommodation. 
              Let us create an unforgettable safari experience tailored to your interests.
            </p>
            
            <div className="space-y-4 mb-8">
              <div className="flex items-center">
                <span className="w-6 h-6 bg-wilderness-sand-600 rounded-full flex-shrink-0 mr-3"></span>
                <span className="text-wilderness-cream-200">All meals and activities included</span>
              </div>
              <div className="flex items-center">
                <span className="w-6 h-6 bg-wilderness-sand-600 rounded-full flex-shrink-0 mr-3"></span>
                <span className="text-wilderness-cream-200">Expert local guides</span>
              </div>
              <div className="flex items-center">
                <span className="w-6 h-6 bg-wilderness-sand-600 rounded-full flex-shrink-0 mr-3"></span>
                <span className="text-wilderness-cream-200">Sustainable tourism practices</span>
              </div>
              <div className="flex items-center">
                <span className="w-6 h-6 bg-wilderness-sand-600 rounded-full flex-shrink-0 mr-3"></span>
                <span className="text-wilderness-cream-200">Support for local communities</span>
              </div>
            </div>
            
            <div className="flex flex-col sm:flex-row gap-4">
              <Button 
                variant="primary" 
                size="lg"
                className="wilderness-cta"
              >
                Request Quote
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
          
          {/* Booking Card */}
          <Card className="bg-white text-wilderness-charcoal-900">
            <CardHeader>
              <CardTitle className="text-center">
                Plan Your Stay
              </CardTitle>
            </CardHeader>
            
            <CardContent>
              {/* Pricing */}
              {currentRate && (
                <div className="text-center mb-6 p-4 bg-wilderness-cream-50 rounded-lg">
                  <div className="text-sm text-wilderness-charcoal-600 mb-1">From</div>
                  <div className="text-2xl font-bold text-wilderness-sand-600">
                    {formatCurrency(currentRate.ratePerPersonPerNight, currentRate.currency)}
                  </div>
                  <div className="text-sm text-wilderness-charcoal-600">per person per night</div>
                  {currentRate.minimumStay && (
                    <div className="text-xs text-wilderness-charcoal-500 mt-1">
                      Minimum {currentRate.minimumStay} nights
                    </div>
                  )}
                </div>
              )}
              
              {/* Quick Contact Form */}
              <form className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-wilderness-charcoal-700 mb-1">
                    Name
                  </label>
                  <input
                    type="text"
                    className="w-full px-3 py-2 border border-wilderness-sand-300 rounded-md focus:outline-none focus:ring-2 focus:ring-wilderness-sand-600"
                    placeholder="Your full name"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-wilderness-charcoal-700 mb-1">
                    Email
                  </label>
                  <input
                    type="email"
                    className="w-full px-3 py-2 border border-wilderness-sand-300 rounded-md focus:outline-none focus:ring-2 focus:ring-wilderness-sand-600"
                    placeholder="your@email.com"
                  />
                </div>
                
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-wilderness-charcoal-700 mb-1">
                      Check-in
                    </label>
                    <input
                      type="date"
                      className="w-full px-3 py-2 border border-wilderness-sand-300 rounded-md focus:outline-none focus:ring-2 focus:ring-wilderness-sand-600"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-wilderness-charcoal-700 mb-1">
                      Guests
                    </label>
                    <select className="w-full px-3 py-2 border border-wilderness-sand-300 rounded-md focus:outline-none focus:ring-2 focus:ring-wilderness-sand-600">
                      <option>2 guests</option>
                      <option>4 guests</option>
                      <option>6 guests</option>
                      <option>8+ guests</option>
                    </select>
                  </div>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-wilderness-charcoal-700 mb-1">
                    Message
                  </label>
                  <textarea
                    rows={3}
                    className="w-full px-3 py-2 border border-wilderness-sand-300 rounded-md focus:outline-none focus:ring-2 focus:ring-wilderness-sand-600"
                    placeholder="Tell us about your ideal safari experience..."
                  ></textarea>
                </div>
                
                <Button type="submit" variant="primary" className="w-full">
                  Send Inquiry
                </Button>
              </form>
              
              <div className="text-center mt-4 text-xs text-wilderness-charcoal-500">
                We&apos;ll respond within 24 hours with a personalized quote
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}
// ===== FOOTER COMPONENT =====
// Site footer with contact info and links

import Link from 'next/link';

export function Footer() {
  const currentYear = new Date().getFullYear();
  
  return (
    <footer className="bg-wilderness-charcoal-900 text-white">
      <div className="wilderness-container py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="md:col-span-2">
            <h3 className="font-playfair text-2xl font-bold mb-4">
              Wilderness Namibia
            </h3>
            <p className="text-wilderness-cream-200 mb-4 max-w-md">
              Experience the raw beauty of Namibia with our exclusive safari camps. 
              Four extraordinary destinations in Africa&apos;s last great wilderness.
            </p>
            <div className="flex space-x-4">
              {/* Social Media Icons */}
              <a href="#" className="text-wilderness-cream-200 hover:text-wilderness-sand-300 transition-colors">
                <span className="sr-only">Facebook</span>
                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                </svg>
              </a>
              <a href="#" className="text-wilderness-cream-200 hover:text-wilderness-sand-300 transition-colors">
                <span className="sr-only">Instagram</span>
                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12.017 0C5.396 0 .029 5.367.029 11.987c0 6.62 5.367 11.987 11.987 11.987s11.987-5.367 11.987-11.987C24.014 5.367 18.647.001 12.017.001zM8.23 16.738c-2.297 0-4.156-1.859-4.156-4.156s1.859-4.156 4.156-4.156 4.156 1.859 4.156 4.156-1.859 4.156-4.156 4.156z"/>
                </svg>
              </a>
            </div>
          </div>
          
          {/* Quick Links */}
          <div>
            <h4 className="font-semibold mb-4">Our Camps</h4>
            <ul className="space-y-2 text-wilderness-cream-200">
              <li><Link href="/camps/doro-nawas" className="hover:text-wilderness-sand-300 transition-colors">Doro Nawas</Link></li>
              <li><Link href="/camps/damaraland-camp" className="hover:text-wilderness-sand-300 transition-colors">Damaraland Camp</Link></li>
              <li><Link href="/camps/hoanib-skeleton-coast" className="hover:text-wilderness-sand-300 transition-colors">Hoanib Skeleton Coast</Link></li>
              <li><Link href="/camps/little-kulala" className="hover:text-wilderness-sand-300 transition-colors">Little Kulala</Link></li>
            </ul>
          </div>
          
          {/* Contact Info */}
          <div>
            <h4 className="font-semibold mb-4">Contact</h4>
            <div className="space-y-2 text-wilderness-cream-200">
              <p>Windhoek, Namibia</p>
              <p>+264 61 274 500</p>
              <p>reservations@wilderness-namibia.com</p>
            </div>
          </div>
        </div>
        
        {/* Bottom Bar */}
        <div className="border-t border-wilderness-charcoal-700 mt-8 pt-8 flex flex-col md:flex-row justify-between items-center text-wilderness-cream-300">
          <p>&copy; {currentYear} Wilderness Namibia. All rights reserved.</p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <Link href="/privacy" className="hover:text-wilderness-sand-300 transition-colors">Privacy Policy</Link>
            <Link href="/terms" className="hover:text-wilderness-sand-300 transition-colors">Terms & Conditions</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
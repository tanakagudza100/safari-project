// ===== HOMEPAGE =====
// Main landing page showcasing Wilderness Namibia camps

import { HeroSection } from '@/components/sections/HeroSection';
import { FeaturedCampsSection } from '@/components/sections/FeaturedCampsSection';

export default function HomePage() {
  return (
    <main>
      <HeroSection />
      <FeaturedCampsSection />
    </main>
  );
}

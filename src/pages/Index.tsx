import { Navigation } from '@/components/layout/Navigation';
import { HeroSection } from '@/components/home/HeroSection';
import { FeaturedCollections } from '@/components/home/FeaturedCollections';
import { ArtworkShowcase } from '@/components/home/ArtworkShowcase';
import { TrustSection } from '@/components/home/TrustSection';
import { Footer } from '@/components/home/Footer';

const Index = () => {
  return (
    <main className="min-h-screen bg-background">
      <Navigation />
      <HeroSection />
      <FeaturedCollections />
      <ArtworkShowcase />
      <TrustSection />
      <Footer />
    </main>
  );
};

export default Index;

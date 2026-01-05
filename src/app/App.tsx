import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { AsSeenOnSection } from './components/AsSeenOnSection';
import { AboutSection } from './components/AboutSection';
import { AuthorSection } from './components/AuthorSection';
import { ReviewsSection } from './components/ReviewsSection';
import { PurchaseSection } from './components/PurchaseSection';
import { Footer } from './components/Footer';

export default function App() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Header />
      <main>
        <HeroSection />
        <AsSeenOnSection />
        <AboutSection />
        <AuthorSection />
        
        <PurchaseSection />
      </main>
      <Footer />
    </div>
  );
}

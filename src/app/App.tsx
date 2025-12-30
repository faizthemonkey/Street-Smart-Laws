import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { AboutSection } from './components/AboutSection';
import { AuthorSection } from './components/AuthorSection';
import { ReviewsSection } from './components/ReviewsSection';
import { PurchaseSection } from './components/PurchaseSection';
import { Footer } from './components/Footer';

export default function App() {
  return (
    <div className="min-h-screen bg-[#1a0f0f] text-white">
      <Header />
      <main>
        <HeroSection />
        <AboutSection />
        <AuthorSection />
        
        <PurchaseSection />
      </main>
      <Footer />
    </div>
  );
}

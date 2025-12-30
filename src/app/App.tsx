import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { AboutSection } from './components/AboutSection';
import { AuthorSection } from './components/AuthorSection';
import { ReviewsSection } from './components/ReviewsSection';
import { PurchaseSection } from './components/PurchaseSection';
import { Footer } from './components/Footer';

export default function App() {
  return (
    <div className="min-h-screen theme-page-root text-white">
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

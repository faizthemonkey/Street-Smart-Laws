import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { Button } from './ui/button';

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setMobileMenuOpen(false);
    }
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-background/95 backdrop-blur-sm border-b border-red-900/20">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-red-600 flex items-center justify-center">
             <img
             src="/book-cover.png"
             alt="Street Smart Laws Book Cover"
             className="w-full max-w-sm mx-auto drop-shadow-2xl transform hover:scale-105 transition-transform duration-500"
             />
            </div>
            <div>
              <div className="uppercase tracking-wider">Street Smart Laws</div>
              <div className="text-xs text-red-600 uppercase tracking-wider">Criminal Edition</div>
            </div>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8">
            <button
              onClick={() => scrollToSection('about')}
              className="text-gray-300 hover:text-white transition-colors"
            >
              About the Book
            </button>
            <button
              onClick={() => scrollToSection('author')}
              className="text-gray-300 hover:text-white transition-colors"
            >
              About the Author
            </button>
            <button
              onClick={() => scrollToSection('reviews')}
              className="text-gray-300 hover:text-white transition-colors"
            >
              Reviews
            </button>
            <Button
              onClick={() => scrollToSection('purchase')}
              className="bg-red-600 hover:bg-red-700 text-white"
            >
              Get Your Copy
            </Button>
          </nav>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden text-white p-2"
          >
            {mobileMenuOpen ? <X /> : <Menu />}
          </button>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <nav className="md:hidden mt-4 pb-4 flex flex-col gap-4">
            <button
              onClick={() => scrollToSection('about')}
              className="text-gray-300 hover:text-white transition-colors text-left"
            >
              About the Book
            </button>
            <button
              onClick={() => scrollToSection('author')}
              className="text-gray-300 hover:text-white transition-colors text-left"
            >
              About the Author
            </button>
            <button
              onClick={() => scrollToSection('reviews')}
              className="text-gray-300 hover:text-white transition-colors text-left"
            >
              Reviews
            </button>
            <Button
              onClick={() => scrollToSection('purchase')}
              className="bg-red-600 hover:bg-red-700 text-white w-full"
            >
              Get Your Copy
            </Button>
          </nav>
        )}
      </div>
    </header>
  );
}

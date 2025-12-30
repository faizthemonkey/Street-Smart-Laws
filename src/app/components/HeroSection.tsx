import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { ArrowRight, Star, BookOpen } from 'lucide-react';
import { motion } from 'motion/react';

export function HeroSection() {
  const scrollToPurchase = () => {
    const element = document.getElementById('purchase');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="relative min-h-screen flex items-center pt-20 pb-16 overflow-hidden bg-gradient-to-b from-[#1a0f0f] via-[#2d1414] to-[#1a0f0f]">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0" style={{
          backgroundImage: 'repeating-linear-gradient(45deg, transparent, transparent 35px, rgba(255,255,255,.05) 35px, rgba(255,255,255,.05) 70px)',
        }}></div>
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <motion.div
            className="space-y-8"
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.6 }}
            transition={{ duration: 0.6 }}
          >
            {/* Badges */}
            <div className="flex flex-wrap gap-3">
              <Badge variant="outline" className="border-yellow-600 text-yellow-600 bg-yellow-600/10">
                <span className="mr-1">🏆</span> #1 Best Seller in Law
              </Badge>
              <Badge variant="outline" className="border-red-600 text-red-600 bg-red-600/10">
                <span className="mr-1">📖</span> Annotated Guide
              </Badge>
            </div>

            {/* Main Heading */}
            <div>
              <h1 className="mb-4">
                <span className="block text-white">Defend Your</span>
                <span className="block text-red-600">Rights.</span>
              </h1>
              <p className="text-xl text-gray-300 italic">
                Navigate the penal code with absolute authority.
              </p>
            </div>

            {/* Description */}
            <p className="text-gray-400 max-w-xl">
              "Street Smart Laws – Criminal Edition" is the definitive manual for understanding criminal law on the ground level. 
              Written by Siddhant Pandey, this guide strips away the jargon and hands you the power of knowledge.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-wrap gap-4">
              <Button
                onClick={scrollToPurchase}
                size="lg"
                className="bg-red-600 hover:bg-red-700 text-white group"
              >
                Purchase Copy - $29.99
                <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
              </Button>
              <Button
                variant="outline"
                size="lg"
                className="border-white/20 text-white hover:bg-white/10"
              >
                <BookOpen className="mr-2 h-4 w-4" />
                Read Preview
              </Button>
            </div>

            {/* Rating */}
            <div className="flex items-center gap-4 pt-4">
              <div className="flex items-center gap-1">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-yellow-500 text-yellow-500" />
                ))}
              </div>
              <div className="text-white">
                <span className="mr-1">4.9/5</span>
                <span className="text-gray-400">from 1,240 reviews</span>
              </div>
            </div>
          </motion.div>

          {/* Right Content - Book Cover */}
          <motion.div
            className="relative"
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.6 }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <div className="relative perspective-1000">
              {/* Glow Effect */}
              <div className="absolute inset-0 bg-red-600/20 blur-[100px] rounded-full"></div>
              
              {/* Book Cover */}
              <div className="relative z-10 transform hover:scale-105 transition-transform duration-500">
                <img
                  src="/book-cover.png"
                  alt="Street Smart Laws - Criminal Edition Book Cover"
                  className="w-full max-w-md mx-auto drop-shadow-2xl"
                />
              </div>

              {/* Floating Elements */}
              <div className="absolute top-10 -left-10 w-20 h-20 bg-red-600/20 rounded-full blur-xl animate-pulse"></div>
              <div className="absolute bottom-10 -right-10 w-32 h-32 bg-yellow-600/20 rounded-full blur-xl animate-pulse" style={{ animationDelay: '1s' }}></div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

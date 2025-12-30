import { Button } from './ui/button';
import { ArrowRight, Check } from 'lucide-react';
import { motion } from 'motion/react';

export function PurchaseSection() {
  const benefits = [
    'Instant digital download',
    'Real case studies & examples',
    'Practical scripts & templates',
    'Clear legal breakdowns',
    'Step-by-step action plans',
    'Lifetime access to updates',
  ];

  return (
    <motion.section
      id="purchase"
      className="py-24 bg-gradient-to-b from-[#0f0a0a] via-[#2d1414] to-[#1a0f0f] relative overflow-hidden"
      initial={{ opacity: 0, y: 60 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.6 }}
    >
      {/* Background Effects */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-red-600 rounded-full blur-[150px]"></div>
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-yellow-600 rounded-full blur-[150px]"></div>
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="mb-4">
              <span className="text-white">Secure Your </span>
              <span className="text-red-600">Legal Advantage</span>
            </h2>
            <p className="text-xl text-gray-400">
              Don't wait until it's too late. Arm yourself with knowledge today.
            </p>
          </div>

          <div className="bg-gradient-to-br from-[#2d1414] to-[#1a0f0f] border border-red-900/30 rounded-2xl p-8 md:p-12">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              {/* Left - Book Cover */}
              <motion.div
                className="order-2 lg:order-1"
                initial={{ opacity: 0, x: -40 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.4 }}
                transition={{ duration: 0.5 }}
              >
                <img
                  src="/book-cover.png"
                  alt="Street Smart Laws Book Cover"
                  className="w-full max-w-sm mx-auto drop-shadow-2xl transform hover:scale-105 transition-transform duration-500"
                />
              </motion.div>

              {/* Right - Purchase Details */}
              <motion.div
                className="order-1 lg:order-2 space-y-8"
                initial={{ opacity: 0, x: 40 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.4 }}
                transition={{ duration: 0.5, delay: 0.1 }}
              >
                <div>
                  <h3 className="text-white mb-2">Street Smart Laws</h3>
                  <p className="text-red-500 italic">Criminal Edition</p>
                  <p className="text-gray-400 mt-4">by Siddhant Pandey</p>
                </div>

                {/* What's Included */}
                <div className="space-y-3">
                  {benefits.map((benefit, index) => (
                    <div key={index} className="flex items-center gap-3">
                      <div className="w-5 h-5 bg-red-600/20 rounded-full flex items-center justify-center flex-shrink-0">
                        <Check className="w-3 h-3 text-red-600" />
                      </div>
                      <span className="text-gray-300">{benefit}</span>
                    </div>
                  ))}
                </div>

                {/* Price */}
                <div className="border-t border-red-900/20 pt-8">
                  <div className="flex items-baseline gap-2 mb-6">
                    <span className="text-red-600 line-through">$49.99</span>
                    <span className="text-white">$29.99</span>
                    <span className="text-xs text-gray-400 bg-red-600/20 px-2 py-1 rounded">
                      Limited Time Offer
                    </span>
                  </div>

                  <Button
                    size="lg"
                    className="w-full bg-red-600 hover:bg-red-700 text-white group"
                  >
                    Purchase Now - $29.99
                    <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                  </Button>

                  <p className="text-xs text-center text-gray-500 mt-4">
                    Secure checkout • 30-day money-back guarantee
                  </p>
                </div>

                {/* Additional Info */}
                <div className="bg-yellow-900/20 border border-yellow-900/30 rounded-lg p-4">
                  <p className="text-sm text-yellow-200">
                    <strong>Exclusive Distribution:</strong> Available through Nu Voice Press and Penguin Random House India
                  </p>
                </div>
              </motion.div>
            </div>
          </div>

          {/* Trust Signals */}
          <div className="mt-12 text-center">
            <p className="text-gray-400 mb-4">Trusted by legal professionals and citizens across India</p>
            <div className="flex justify-center items-center gap-8 flex-wrap opacity-50">
              <div className="text-white">Nu Voice Press</div>
              <div className="text-white">•</div>
              <div className="text-white">Penguin Random House India</div>
            </div>
          </div>
        </div>
      </div>
    </motion.section>
  );
}

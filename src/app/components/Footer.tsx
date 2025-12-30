import { motion } from 'motion/react';

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <motion.footer
      className="theme-section-alt border-t border-red-900/20 py-12"
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.5 }}
    >
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-3 gap-8 mb-8">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 bg-red-600 flex items-center justify-center">
                <span className="text-white">⚖️</span>
              </div>
              <div>
                <div className="uppercase tracking-wider text-white">Street Smart Laws</div>
                <div className="text-xs text-red-600 uppercase tracking-wider">Criminal Edition</div>
              </div>
            </div>
            <p className="text-gray-400 text-sm">
              Survive the System. Outsmart the Street.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white mb-4">Quick Links</h4>
            <ul className="space-y-2 text-gray-400 text-sm">
              <li>
                <button onClick={() => document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' })} className="hover:text-white transition-colors">
                  About the Book
                </button>
              </li>
              <li>
                <button onClick={() => document.getElementById('author')?.scrollIntoView({ behavior: 'smooth' })} className="hover:text-white transition-colors">
                  About the Author
                </button>
              </li>
              <li>
                <button onClick={() => document.getElementById('reviews')?.scrollIntoView({ behavior: 'smooth' })} className="hover:text-white transition-colors">
                  Reviews
                </button>
              </li>
              <li>
                <button onClick={() => document.getElementById('purchase')?.scrollIntoView({ behavior: 'smooth' })} className="hover:text-white transition-colors">
                  Purchase
                </button>
              </li>
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h4 className="text-white mb-4">Legal</h4>
            <ul className="space-y-2 text-gray-400 text-sm">
              <li>
                <a href="#" className="hover:text-white transition-colors">
                  Privacy Policy
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white transition-colors">
                  Terms of Service
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white transition-colors">
                  Refund Policy
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white transition-colors">
                  Contact Us
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Copyright */}
        <div className="border-t border-red-900/20 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-gray-400 text-sm">
            © {currentYear} Siddhant Pandey. All rights reserved.
          </p>
          <p className="text-gray-500 text-xs">
            Exclusive distribution by Nu Voice Press • Penguin Random House India
          </p>
        </div>
      </div>
    </motion.footer>
  );
}

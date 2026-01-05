import { motion } from 'motion/react';

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <motion.footer
      className="bg-background border-t border-red-900/20 py-12"
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ amount: 0.2 }}
      transition={{ duration: 0.5 }}
    >
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-5 gap-10 mb-10">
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

          {/* Empty middle columns for spacing */}
          <div aria-hidden="true" />

          <div aria-hidden="true" />

          {/* Legal */}
          <div>
            <h4 className="text-white mb-4">Legal</h4>
            <ul className="space-y-2 text-gray-400 text-xs">
              <li>
                <a href="#" className="hover:text-white transition-colors px-1 py-0.5 inline-flex rounded-full">
                  Privacy Policy
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white transition-colors px-1 py-0.5 inline-flex rounded-full">
                  Terms of Service
                </a>
              </li>
            </ul>
          </div>

          {/* Support */}
          <div>
            <h4 className="text-white mb-4">Support</h4>
            <div className="text-gray-400 text-xs space-y-1 mb-3">
              <p>Email: contact@streetsmartlaws.com</p>
              <p>Phone: +91-XXXXXXXXXX</p>
            </div>
            <ul className="space-y-2 text-gray-400 text-xs">
              <li>
                <a href="#" className="hover:text-white transition-colors px-1 py-0.5 inline-flex rounded-full">
                  Refund Policy
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white transition-colors px-1 py-0.5 inline-flex rounded-full">
                  Contact Us
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Copyright */}
        <div className="border-t border-red-900/20 pt-8 flex flex-row flex-wrap justify-between items-center gap-4">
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

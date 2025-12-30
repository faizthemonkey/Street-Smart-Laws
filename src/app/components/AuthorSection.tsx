import { motion } from 'motion/react';

export function AuthorSection() {
  return (
    <motion.section
      id="author"
      className="py-24 bg-gradient-to-b from-[#0f0a0a] via-[#1a0f0f] to-[#0f0a0a]"
      initial={{ opacity: 0, y: 60 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.6 }}
    >
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Illustration */}
          <div className="order-2 lg:order-1">
            <div className="relative">
              <div className="absolute inset-0 bg-white/5 blur-3xl rounded-full"></div>
              <img
                src="/author-illustration.png"
                alt="Strategic thinking illustration"
                className="relative z-10 w-full max-w-lg mx-auto drop-shadow-2xl"
              />
            </div>
          </div>

          {/* Content */}
          <div className="order-1 lg:order-2 space-y-6">
            <div>
              <h2 className="mb-4">
                <span className="text-white">About the </span>
                <span className="text-red-600">Author</span>
              </h2>
              <p className="text-xl text-red-500 mb-2">Siddhant Pandey</p>
            </div>

            <div className="space-y-4 text-gray-300">
              <p>
                Siddhant Pandey is a legal strategist and author dedicated to demystifying India's complex 
                legal system for everyday citizens. With years of experience studying criminal law and real-world 
                cases, Siddhant has developed a unique approach to legal education that cuts through the complexity.
              </p>
              
              <p>
                His mission is simple: <span className="text-white">empower people with knowledge that protects them 
                when it matters most</span>. Through extensive research and analysis of actual cases, he's created 
                a guide that transforms intimidating legal concepts into actionable survival strategies.
              </p>

              <p>
                <span className="text-red-500 italic">"Street Smart Laws"</span> represents his commitment to 
                making legal knowledge accessible, practical, and powerful for those who need it most.
              </p>
            </div>

            <div className="pt-6">
              <div className="bg-red-900/20 border border-red-900/30 rounded-lg p-6">
                <p className="text-gray-300 italic">
                  "In the game of law, knowledge isn't just power—it's survival. This book is your strategy guide."
                </p>
                <p className="text-red-500 mt-2">— Siddhant Pandey</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </motion.section>
  );
}

import { Star } from 'lucide-react';
import { Card, CardContent } from './ui/card';
import { motion } from 'motion/react';

export function ReviewsSection() {
  const reviews = [
    {
      name: 'Rahul Sharma',
      role: 'Entrepreneur',
      rating: 5,
      text: 'This book literally saved me during a false accusation case. The scripts and strategies are pure gold. Every Indian should read this.',
    },
    {
      name: 'Priya Mehta',
      role: 'Legal Consultant',
      rating: 5,
      text: 'Finally, a legal guide that speaks plain language. Siddhant has done an incredible job breaking down complex laws into actionable advice.',
    },
    {
      name: 'Arjun Verma',
      role: 'Business Owner',
      rating: 5,
      text: 'Street Smart Laws is not just a book, it\'s a survival manual. The real case examples make it incredibly practical and relatable.',
    },
    {
      name: 'Anjali Kapoor',
      role: 'Software Engineer',
      rating: 5,
      text: 'Empowering and eye-opening. This book gave me confidence to understand my rights and navigate legal situations with clarity.',
    },
  ];

  return (
    <motion.section
      id="reviews"
      className="py-24 bg-[#0f0a0a]"
      initial={{ opacity: 0, y: 60 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.6 }}
    >
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="mb-4">
            <span className="text-white">What Readers Are </span>
            <span className="text-red-600">Saying</span>
          </h2>
          <p className="text-xl text-gray-400">
            Join thousands who've armed themselves with knowledge
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6 max-w-5xl mx-auto">
          {reviews.map((review, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.4, delay: index * 0.08 }}
            >
              <Card className="bg-gradient-to-br from-[#2d1414] to-[#1a0f0f] border-red-900/30 hover:border-red-600/50 transition-all duration-300">
                <CardContent className="p-6">
                  <div className="flex items-center gap-1 mb-4">
                    {[...Array(review.rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-yellow-500 text-yellow-500" />
                    ))}
                  </div>
                  <p className="text-gray-300 mb-4 italic">"{review.text}"</p>
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-white">{review.name}</p>
                      <p className="text-sm text-gray-500">{review.role}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* Stats */}
        <div className="grid grid-cols-3 gap-6 max-w-3xl mx-auto mt-16 pt-16 border-t border-red-900/20">
          <div className="text-center">
            <div className="text-red-600 mb-2">1,240+</div>
            <p className="text-gray-400 text-sm">Reviews</p>
          </div>
          <div className="text-center">
            <div className="text-red-600 mb-2">4.9/5</div>
            <p className="text-gray-400 text-sm">Average Rating</p>
          </div>
          <div className="text-center">
            <div className="text-red-600 mb-2">5,000+</div>
            <p className="text-gray-400 text-sm">Copies Sold</p>
          </div>
        </div>
      </div>
    </motion.section>
  );
}

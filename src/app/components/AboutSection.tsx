import { ShieldCheck, BookOpen, Scale, Lightbulb } from 'lucide-react';
import { Card, CardContent } from './ui/card';
import { motion } from 'motion/react';

export function AboutSection() {
  const features = [
    {
      icon: ShieldCheck,
      title: 'Practical Scripts',
      description: 'Ready-to-use scripts for handling police and authorities with confidence and clarity.',
    },
    {
      icon: Scale,
      title: 'Legal Breakdowns',
      description: 'Clear explanations of BNS, BNSS, and BSA without the legalese.',
    },
    {
      icon: BookOpen,
      title: 'Action Plans',
      description: 'Step-by-step strategies for high-pressure scenarios and critical situations.',
    },
    {
      icon: Lightbulb,
      title: 'Smart Mindset',
      description: 'Mental frameworks to stay calm, think smart, and avoid fatal mistakes.',
    },
  ];

  return (
    <motion.section
      id="about"
      className="py-24 bg-background"
      initial={{ opacity: 0, y: 60 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ amount: 0.3 }}
      transition={{ duration: 0.6 }}
    >
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="mb-4">
            <span className="text-white">When life blindsides you with a </span>
            <span className="text-red-600">legal nightmare</span>
            <span className="text-white">,</span>
          </h2>
          <p className="text-xl text-stone-50 max-w-3xl mx-auto">
            this is the book that keeps you standing.
          </p>
        </div>

        <div className="max-w-4xl mx-auto mb-16">
          <div className="bg-gradient-to-r from-red-900/20 to-transparent border border-red-900/30 rounded-lg p-8">
            <p className="text-stone-50 mb-6">
              <span className="text-red-500 italic">Street Smart Laws: Criminal Edition</span> turns India's most 
              intimidating criminal laws into sharp, street-ready survival tactics. Packed with real cases, 
              fast-paced storytelling, and brutally clear guidance, it shows exactly how people get trapped, 
              and how to stay three steps ahead!
            </p>
            <p className="text-stone-100">
              No jargon. No lectures. Just the truth about what really happens when the system comes knocking, 
              and how to walk out safe, sane, and smarter.
            </p>
          </div>
        </div>

        <div className="mb-12">
          <h3 className="text-center text-white mb-8">This Book Offers:</h3>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ amount: 0.3 }}
              transition={{ duration: 0.4, delay: index * 0.08 }}
            >
              <Card className="border-red-900/30 hover:border-red-600/50 transition-all duration-300 group">
                <CardContent className="p-6">
                  <div className="w-12 h-12 bg-red-600/20 rounded-lg flex items-center justify-center mb-4 group-hover:bg-red-600/30 transition-colors">
                    <feature.icon className="w-6 h-6 text-red-600" />
                  </div>
                  <h4 className="text-stone-50 mb-2">{feature.title}</h4>
                  <p className="text-stone-100 text-sm">{feature.description}</p>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* Author Illustration below About section */}
        <div className="mt-20 flex justify-center">
          <div className="relative max-w-3xl w-full px-4">
            <div className="absolute inset-0 bg-white/5 blur-3xl rounded-full" aria-hidden="true"></div>
            <img
              src="/author-illustration.png"
              alt="Illustration representing Street Smart Laws"
              className="relative z-10 w-full max-w-2xl mx-auto drop-shadow-2xl rounded-2xl transform transition-transform duration-500 hover:scale-105"
            />
          </div>
        </div>
      </div>
    </motion.section>
  );
}

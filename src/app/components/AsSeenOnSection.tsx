import { motion } from 'motion/react';
import amazonLogo from '../../svgicons/amazon-icon-logo-svgrepo-com.svg';
import googlePlayLogo from '../../svgicons/google-play-svgrepo-com.svg';
import appleLogo from '../../svgicons/apple-svgrepo-com.svg';
import penguin from '../../svgicons/penguin-books.png';
import goodreads from '../../svgicons/goodreads.svg';

export function AsSeenOnSection() {
  const platforms = [
    { name: 'Amazon', label: 'Amazon', icon: amazonLogo },
    { name: 'Penguin Books', label: 'Penguin Books', icon: penguin },
    { name: 'Goodreads', label: 'Goodreads', icon: goodreads },
    { name: 'Kindle', label: 'Kindle Edition', icon: amazonLogo },
    { name: 'Google Play Books', label: 'Google Play Books', icon: googlePlayLogo },
    { name: 'Apple Books', label: 'Apple Books', icon: appleLogo },
  ];

  return (
    <motion.section
      aria-label="As seen on"
      className="py-10 bg-background"
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ amount: 0.3 }}
      transition={{ duration: 0.5 }}
    >
      <div className="container mx-auto px-4">
        <div className="flex flex-col items-center gap-10">
          <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground">As seen on</p>
          <div className="flex flex-wrap justify-center gap-10 md:gap-20">
            {platforms.map((platform) => (
              <div
                key={platform.name}
                className="flex flex-col items-center justify-between w-32 h-28 md:w-40 md:h-32 rounded-2xl bg-card/70 px-4 py-4 border border-border text-xs md:text-sm text-foreground/80 shadow-sm transition-transform duration-300 hover:-translate-y-1 hover:shadow-lg hover:border-red-500/60"
              >
                <span className="h-12 w-12 rounded-full bg-white flex items-center justify-center shadow-md">
                  <img src={platform.icon} alt={platform.label} className="h-7 w-7" />
                </span>
                <span className="text-xs md:text-sm text-foreground/80 text-center">{platform.label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </motion.section>
  );
}

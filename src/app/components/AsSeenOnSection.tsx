import { motion } from 'motion/react';
import amazonLogo from '../../svgicons/amazon-icon-logo-svgrepo-com.svg';
import googlePlayLogo from '../../svgicons/google-play-svgrepo-com.svg';
import appleLogo from '../../svgicons/apple-svgrepo-com.svg';

export function AsSeenOnSection() {
  const platforms = [
    { name: 'Amazon', label: 'Amazon', icon: amazonLogo },
    { name: 'Kindle', label: 'Kindle Edition', icon: amazonLogo },
    { name: 'Google Play Books', label: 'Google Play Books', icon: googlePlayLogo },
    { name: 'Apple Books', label: 'Apple Books', icon: appleLogo },
  ];

  return (
    <motion.section
      aria-label="As seen on"
      className="py-10 bg-background border-b border-red-900/20"
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.5 }}
    >
      <div className="container mx-auto px-4">
        <div className="flex flex-col items-center gap-10">
          <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground">As seen on</p>
          <div className="flex flex-wrap justify-center gap-10 md:gap-40">
            {platforms.map((platform) => (
              <div
                key={platform.name}
                className="flex flex-col items-center gap-3 rounded-2xl bg-card/70 px-6 py-4 border border-border text-xs md:text-sm text-foreground/80 shadow-sm"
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

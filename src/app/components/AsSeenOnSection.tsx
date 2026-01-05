import { motion } from 'motion/react';

export function AsSeenOnSection() {
  const platforms = [
    { name: 'Amazon', label: 'Amazon', short: 'Amazon' },
    { name: 'Kindle', label: 'Kindle Edition', short: 'Kindle' },
    { name: 'Google Play Books', label: 'Google Play Books', short: 'Google Play Books' },
    { name: 'Apple Books', label: 'Apple Books', short: 'Apple Books' },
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
        <div className="flex flex-col items-center gap-6">
          <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground">As seen on</p>
          <div className="flex flex-wrap justify-center gap-6 md:gap-10">
            {platforms.map((platform) => (
              <div
                key={platform.name}
                className="inline-flex items-center gap-2 rounded-full bg-card/60 px-4 py-2 border border-border text-xs md:text-sm text-foreground/80"
              >
                <span className="h-6 w-6 rounded-full bg-destructive/20 flex items-center justify-center text-[0.65rem] font-semibold text-destructive">
                  {platform.short[0]}
                </span>
                <span>{platform.label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </motion.section>
  );
}

import { motion } from 'motion/react';
import { fabricsData } from '../data/fabrics';

export function Hero() {
  // Create duplicate array for seamless loop
  const swatches = [...fabricsData, ...fabricsData, ...fabricsData];

  return (
    <section className="relative overflow-hidden border-b border-[var(--border-subtle)] py-16 md:py-24 px-6">
      <div className="max-w-7xl mx-auto text-center relative z-10">
        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="mb-4 text-5xl md:text-6xl lg:text-7xl"
          style={{ 
            fontFamily: "'Playfair Display', serif", 
            lineHeight: '1.1',
            letterSpacing: '-0.02em',
          }}
        >
          Find Your Fabric
        </motion.h1>
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-[var(--text-muted)] mb-12 text-base md:text-lg"
          style={{ fontFamily: "'Inter', sans-serif" }}
        >
          Select materials that match your vision
        </motion.p>
      </div>

      {/* Animated fabric swatch strip */}
      <div className="absolute bottom-0 left-0 w-full overflow-hidden h-16 md:h-20 opacity-60">
        <motion.div
          className="flex gap-2 h-full"
          animate={{
            x: [0, -2880],
          }}
          transition={{
            duration: 60,
            repeat: Infinity,
            ease: 'linear',
          }}
        >
          {swatches.map((fabric, index) => (
            <div
              key={`${fabric.id}-${index}`}
              className="h-full w-24 md:w-32 flex-shrink-0 bg-cover bg-center"
              style={{ backgroundImage: `url(${fabric.image})` }}
            />
          ))}
        </motion.div>
      </div>
    </section>
  );
}
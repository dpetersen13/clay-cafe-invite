import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import confetti from 'canvas-confetti';
import { MugIllustration } from './illustrations/MugIllustration';
import { PaintbrushIllustration } from './illustrations/PaintbrushIllustration';
import { SuccessState } from './SuccessState';

export const FinalInvitation: React.FC = () => {
  const [accepted, setAccepted] = useState(false);

  const triggerConfetti = () => {
    // Custom artisan pottery color palette confetti
    const colors = ['#C66B4B', '#788B70', '#DCA03B', '#6B8BA4', '#9C8EB9', '#FAF6EF', '#29231F'];

    // Left blast
    confetti({
      particleCount: 50,
      angle: 60,
      spread: 65,
      origin: { x: 0.2, y: 0.7 },
      colors: colors,
      disableForReducedMotion: true,
    });

    // Right blast
    confetti({
      particleCount: 50,
      angle: 120,
      spread: 65,
      origin: { x: 0.8, y: 0.7 },
      colors: colors,
      disableForReducedMotion: true,
    });

    // Gentle rain
    setTimeout(() => {
      confetti({
        particleCount: 40,
        spread: 100,
        origin: { y: 0.6 },
        colors: colors,
        disableForReducedMotion: true,
      });
    }, 250);
  };

  const handleAccept = () => {
    triggerConfetti();
    setAccepted(true);
  };

  return (
    <section id="final-invitation-section" className="py-24 px-6 max-w-lg mx-auto text-center">
      <AnimatePresence mode="wait">
        {!accepted ? (
          <motion.div
            key="invitation-card"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 0.7 }}
            className="flex flex-col items-center"
          >
            {/* Centerpiece Handmade Ceramic Object */}
            <div className="w-36 h-36 sm:w-40 sm:h-40 mb-6 relative flex items-center justify-center">
              <div className="absolute inset-0 bg-clay-soft/50 rounded-full blur-xl transform scale-90 -z-10" />
              <MugIllustration color="#C66B4B" accentColor="#A55234" highlight />
              <div className="absolute -top-2 -right-2 w-14 h-14 pointer-events-none drop-shadow-md rotate-12">
                <PaintbrushIllustration tipColor="#788B70" />
              </div>
            </div>

            {/* Introductory Teaser */}
            <span className="font-handwritten text-2xl text-clay mb-2 block rotate-[-1deg]">
              So...
            </span>

            {/* Main Headline */}
            <h2 className="font-serif text-3xl sm:text-4xl text-earth font-normal tracking-tight leading-tight max-w-sm mb-4">
              Come paint some pottery with me?
            </h2>

            {/* Clean Subtitle */}
            <p className="text-xs sm:text-sm font-semibold tracking-[0.2em] uppercase text-earth-muted mb-8">
              Thursday · 17:30 · Illovo
            </p>

            {/* Primary Confident CTA Button */}
            <motion.button
              onClick={handleAccept}
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.96 }}
              className="w-full sm:w-auto min-w-[260px] py-4 px-10 rounded-full bg-clay text-white font-medium text-base tracking-wide shadow-tactile-lg hover:bg-clay-dark transition-all flex items-center justify-center gap-3 focus:outline-none ring-4 ring-clay/20"
            >
              <span className="text-lg">I'm in 🎨</span>
            </motion.button>

            <p className="text-earth-muted/70 text-xs mt-4 font-sans">
              Low pressure, great snacks, guaranteed fun.
            </p>
          </motion.div>
        ) : (
          <SuccessState key="success-state" />
        )}
      </AnimatePresence>
    </section>
  );
};

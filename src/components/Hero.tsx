import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowDown } from 'lucide-react';
import { MugIllustration } from './illustrations/MugIllustration';
import { PaintbrushIllustration } from './illustrations/PaintbrushIllustration';

export const Hero: React.FC = () => {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section className="relative min-h-[92vh] flex flex-col justify-between pt-10 pb-8 px-6 max-w-lg mx-auto text-center">
      {/* Top minimal teaser */}
      <motion.div
        initial={{ opacity: 0, y: shouldReduceMotion ? 0 : -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="pt-4"
      >
        <h2 className="font-serif text-2xl sm:text-3xl text-earth font-normal mt-5 tracking-tight italic">
          "I've got an idea..."
        </h2>
      </motion.div>

      {/* Central Tactile Ceramic & Title Reveal */}
      <div className="my-auto py-8">
        {/* Floating Ceramic Illustration */}
        <motion.div
          initial={{ opacity: 0, scale: 0.85 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          className="relative w-44 h-44 mx-auto mb-6"
        >
          {/* Background soft glow blob */}
          <div className="absolute inset-0 bg-clay-soft/60 rounded-full blur-2xl transform scale-90 -z-10" />

          {/* Ceramic Pot */}
          <div className={shouldReduceMotion ? "" : "animate-float"}>
            <MugIllustration color="#C66B4B" accentColor="#A55234" highlight />
          </div>

          {/* Little Paintbrush Accent */}
          <motion.div
            initial={{ opacity: 0, rotate: -20, x: -10 }}
            animate={{ opacity: 1, rotate: 12, x: 0 }}
            transition={{ duration: 0.7, delay: 0.5 }}
            className="absolute -top-3 -right-2 w-16 h-16 pointer-events-none drop-shadow-md"
          >
            <PaintbrushIllustration tipColor="#788B70" />
          </motion.div>

          {/* Little handmade tag */}
          <div className="absolute -bottom-2 -left-3 rotate-[-6deg] bg-white/90 backdrop-blur-sm px-2.5 py-0.5 rounded-md border border-earth/10 text-[11px] font-handwritten text-earth shadow-sm">
            handmade vibes ☕
          </div>
        </motion.div>

        {/* Date & Time reveal badge */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.4 }}
          className="inline-block mb-3"
        >
          <p className="text-xs sm:text-sm font-semibold tracking-widest uppercase text-clay">
            Thursday, 3 September · 17:30
          </p>
        </motion.div>

        {/* The Invitation Line */}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.55 }}
          className="font-serif text-3xl sm:text-4xl text-earth font-normal leading-[1.18] tracking-tight px-2"
        >
          Come paint some pottery with me? 🎨
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.75 }}
          className="text-earth-muted text-sm sm:text-base mt-4 font-normal max-w-xs mx-auto leading-relaxed"
        >
          A relaxed evening of ceramic painting, drinks, and creating questionable art together.
        </motion.p>
      </div>

      {/* Subtle Scroll Cue */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8, delay: 1 }}
        className="flex flex-col items-center gap-1.5 text-earth-muted text-xs"
      >
        <span className="font-handwritten text-sm text-earth-muted/80">scroll to explore</span>
        <motion.div
          animate={shouldReduceMotion ? {} : { y: [0, 4, 0] }}
          transition={{ repeat: Infinity, duration: 1.8, ease: "easeInOut" }}
        >
          <ArrowDown className="w-4 h-4 text-clay/70" />
        </motion.div>
      </motion.div>
    </section>
  );
};

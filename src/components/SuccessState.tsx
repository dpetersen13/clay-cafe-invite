import React from 'react';
import { motion } from 'framer-motion';
import { Calendar, CheckCircle2, ExternalLink } from 'lucide-react';
import { MugIllustration } from './illustrations/MugIllustration';
import { PaintbrushIllustration } from './illustrations/PaintbrushIllustration';
import { getGoogleCalendarUrl } from '../utils/calendar';

export const SuccessState: React.FC = () => {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      className="bg-white/95 backdrop-blur-md rounded-3xl p-7 sm:p-9 border border-earth/10 shadow-tactile-lg text-center max-w-md mx-auto"
    >
      {/* Success Badge */}
      <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-sage-soft text-sage-dark text-xs font-semibold uppercase tracking-wider mb-4">
        <CheckCircle2 className="w-4 h-4" />
        Reservation Saved
      </div>

      <h2 className="font-serif text-3xl sm:text-4xl text-earth font-normal tracking-tight">
        Perfect.
      </h2>
      
      <p className="font-handwritten text-2xl text-clay mt-1 mb-6 rotate-[-1deg]">
        See you Thursday. :)
      </p>

      {/* Ceramic Preview Centerpiece */}
      <div className="w-36 h-36 mx-auto mb-6 relative flex items-center justify-center">
        <div className="absolute inset-0 bg-clay-soft/60 rounded-full blur-xl scale-90 -z-10" />
        <MugIllustration color="#C66B4B" accentColor="#A55234" highlight />
        <div className="absolute -top-2 -right-2 w-14 h-14 pointer-events-none drop-shadow-md rotate-12">
          <PaintbrushIllustration tipColor="#788B70" />
        </div>
      </div>

      <div className="bg-cream/60 rounded-2xl p-3.5 mb-7 border border-cream">
        <p className="font-serif text-sm text-earth font-medium">
          Thursday, 3 September · 17:30 – 20:30
        </p>
        <p className="text-xs text-earth-muted mt-0.5">
          Clay Café Illovo · Casual attire
        </p>
      </div>

      {/* Calendar Action */}
      <div>
        <a
          href={getGoogleCalendarUrl()}
          target="_blank"
          rel="noopener noreferrer"
          className="w-full py-4 px-6 rounded-2xl bg-earth text-white font-medium text-sm shadow-tactile hover:bg-earth/90 active:scale-[0.98] transition-all flex items-center justify-center gap-2.5 focus:outline-none"
        >
          <Calendar className="w-4 h-4 text-ochre" />
          <span>Add to Google Calendar</span>
          <ExternalLink className="w-3.5 h-3.5 opacity-60 ml-0.5" />
        </a>
      </div>
    </motion.div>
  );
};

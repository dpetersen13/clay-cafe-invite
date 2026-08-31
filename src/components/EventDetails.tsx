import React from 'react';
import { motion } from 'framer-motion';
import { MapPin, Clock, Calendar, ExternalLink, Sparkles } from 'lucide-react';

export const EventDetails: React.FC = () => {
  const googleMapsUrl = "https://www.google.com/maps/search/?api=1&query=Clay+Cafe+Illovo+Johannesburg";

  return (
    <section id="event-details-section" className="py-20 px-6 max-w-lg mx-auto">
      {/* Heading */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-60px" }}
        transition={{ duration: 0.7 }}
        className="text-center mb-8"
      >
        <span className="font-handwritten text-lg text-sage block mb-1">
          The practicals
        </span>
        <h2 className="font-serif text-3xl text-earth font-normal tracking-tight">
          So, here's the deal.
        </h2>
      </motion.div>

      {/* Main Details Card */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-40px" }}
        transition={{ duration: 0.7, delay: 0.1 }}
        className="bg-white/90 backdrop-blur-sm rounded-3xl p-6 sm:p-7 border border-earth/5 shadow-tactile-card space-y-6"
      >
        {/* Location Row */}
        <div className="flex items-start gap-4">
          <div className="w-10 h-10 rounded-2xl bg-clay-soft text-clay flex items-center justify-center flex-shrink-0 mt-0.5">
            <MapPin className="w-5 h-5" />
          </div>
          <div className="flex-1">
            <h3 className="font-serif text-lg text-earth font-medium">
              Clay Café Illovo
            </h3>
            <p className="text-earth-muted text-xs sm:text-sm mt-0.5">
              Illovo Post Office Centre, Rudd Rd, Illovo, Johannesburg
            </p>
            <a
              href={googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-clay text-xs font-semibold mt-2 hover:underline focus:outline-none"
            >
              <span>View on Google Maps</span>
              <ExternalLink className="w-3 h-3" />
            </a>
          </div>
        </div>

        <div className="h-px bg-earth/5" />

        {/* Date & Time Row */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="flex items-start gap-3.5">
            <div className="w-10 h-10 rounded-2xl bg-sage-soft text-sage flex items-center justify-center flex-shrink-0">
              <Calendar className="w-5 h-5" />
            </div>
            <div>
              <span className="text-[11px] text-earth-muted uppercase tracking-wider font-semibold block">
                Date
              </span>
              <span className="font-serif text-base text-earth font-medium">
                Thursday, 3 September
              </span>
            </div>
          </div>

          <div className="flex items-start gap-3.5">
            <div className="w-10 h-10 rounded-2xl bg-ochre-soft text-ochre flex items-center justify-center flex-shrink-0">
              <Clock className="w-5 h-5" />
            </div>
            <div>
              <span className="text-[11px] text-earth-muted uppercase tracking-wider font-semibold block">
                Time Window
              </span>
              <span className="font-serif text-base text-earth font-medium">
                17:30 – 20:30
              </span>
              <span className="text-[11px] text-earth-muted block mt-0.5">
                (~3 hrs reserved)
              </span>
            </div>
          </div>
        </div>

        {/* The Relaxed Dress Code Note (without quotes) */}
        <div className="bg-cream/70 rounded-2xl p-4 sm:p-5 border border-cream text-center sm:text-left">
          <div className="flex items-center justify-center sm:justify-start gap-1.5 text-xs text-clay font-medium mb-1.5">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Dress Code</span>
          </div>
          <p className="text-earth text-sm sm:text-base leading-relaxed font-serif">
            I'll be coming straight from work, so no need to dress up. We're painting pottery, not attending the Met Gala.
          </p>
          <p className="text-earth-muted text-xs mt-2 font-sans font-normal">
            Comfortable casual clothes are 100% ideal (and we get studio aprons!).
          </p>
        </div>
      </motion.div>
    </section>
  );
};

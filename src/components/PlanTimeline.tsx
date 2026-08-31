import React from 'react';
import { motion } from 'framer-motion';
import { MapPin, Sparkles, Paintbrush, Utensils, HeartHandshake } from 'lucide-react';

interface Step {
  time: string;
  title: string;
  description: string;
  icon: React.ReactNode;
  tag?: string;
}

export const PlanTimeline: React.FC = () => {
  const steps: Step[] = [
    {
      time: "17:30",
      title: "Arrive at Clay Café",
      description: "Find a cozy table, grab our aprons, and soak in the studio atmosphere.",
      icon: <MapPin className="w-4 h-4 text-clay" />,
      tag: "Illovo Studio",
    },
    {
      time: "17:45-ish",
      title: "Pick something to paint",
      description: "Browse the shelves for mugs, bowls, or something delightfully weird.",
      icon: <Sparkles className="w-4 h-4 text-ochre" />,
    },
    {
      time: "18:00",
      title: "Paint",
      description: "Select glazes, test colors, and put our questionable painting skills to work.",
      icon: <Paintbrush className="w-4 h-4 text-sage" />,
      tag: "The main event",
    },
    {
      time: "19:30-ish",
      title: "Food / drinks / pretend we're artists",
      description: "Order some pizza, tapas, and drinks while admiring our artisanal handiwork.",
      icon: <Utensils className="w-4 h-4 text-dustyBlue" />,
    },
    {
      time: "20:30",
      title: "Head home with questionable pottery",
      description: "Studio fires and glazes the pieces (ready to collect in a couple of weeks!).",
      icon: <HeartHandshake className="w-4 h-4 text-clay" />,
      tag: "Masterpieces safely secured",
    },
  ];

  return (
    <section className="py-20 px-6 max-w-lg mx-auto">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-60px" }}
        transition={{ duration: 0.7 }}
        className="text-center mb-12"
      >
        <span className="font-handwritten text-lg text-sage block mb-1">
          How the evening looks
        </span>
        <h2 className="font-serif text-3xl text-earth font-normal tracking-tight">
          The Plan
        </h2>
        <p className="text-earth-muted text-xs sm:text-sm mt-1.5">
          Approximately 3 hours of pure unhurried leisure.
        </p>
      </motion.div>

      {/* Vertical Timeline container */}
      <div className="relative pl-6 sm:pl-8">
        {/* Animated Connecting Line */}
        <div className="absolute left-[17px] sm:left-[21px] top-4 bottom-8 w-[2px] bg-gradient-to-b from-clay/40 via-sage/40 to-ochre/40 rounded-full" />

        {/* Timeline Items */}
        <div className="space-y-8">
          {steps.map((step, idx) => (
            <motion.div
              key={step.time}
              initial={{ opacity: 0, x: -15 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-30px" }}
              transition={{ duration: 0.5, delay: idx * 0.12 }}
              className="relative flex items-start gap-4 group"
            >
              {/* Node Icon on Timeline */}
              <div className="relative z-10 -ml-[23px] sm:-ml-[27px] w-9 h-9 rounded-full bg-cream border-2 border-white shadow-tactile flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform">
                {step.icon}
              </div>

              {/* Event Card */}
              <div className="flex-1 bg-white/85 backdrop-blur-sm rounded-2xl p-4 sm:p-5 border border-earth/5 shadow-tactile group-hover:shadow-tactile-lg transition-all">
                <div className="flex items-center justify-between gap-2 mb-1">
                  <span className="font-serif text-sm font-semibold text-clay tracking-wide">
                    {step.time}
                  </span>
                  {step.tag && (
                    <span className="text-[10px] font-medium tracking-wide uppercase px-2 py-0.5 rounded-full bg-cream text-earth-muted">
                      {step.tag}
                    </span>
                  )}
                </div>

                <h3 className="font-serif text-base sm:text-lg text-earth font-medium leading-snug">
                  {step.title}
                </h3>
                
                <p className="text-earth-muted text-xs sm:text-sm mt-1 leading-relaxed">
                  {step.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

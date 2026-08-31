import React from 'react';
import { Hero } from './components/Hero';
import { PotteryIntro } from './components/PotteryIntro';
import { PlanTimeline } from './components/PlanTimeline';
import { EventDetails } from './components/EventDetails';
import { FinalInvitation } from './components/FinalInvitation';

export const App: React.FC = () => {
  return (
    <div className="relative min-h-screen bg-bg text-earth paper-texture overflow-x-hidden selection:bg-clay-soft selection:text-earth">
      {/* Subtle Top Navigation Accent */}
      <header className="sticky top-0 z-40 bg-bg/80 backdrop-blur-md border-b border-earth/5 py-3 px-6 transition-all">
        <div className="max-w-lg mx-auto flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-clay animate-pulse" />
            <span className="font-serif text-sm font-semibold tracking-tight text-earth">
              Clay Café
            </span>
          </div>
          <span className="text-[11px] font-medium tracking-wider uppercase text-earth-muted px-2.5 py-0.5 rounded-full bg-cream">
            Thu · 3 Sept
          </span>
        </div>
      </header>

      {/* Main Single Page Content Stream */}
      <main className="relative z-10">
        {/* Section 1: Minimalist Opening Hero */}
        <Hero />

        {/* Section 2: Pottery Showcase Intro */}
        <PotteryIntro />

        {/* Section 3: The Plan Timeline */}
        <PlanTimeline />

        {/* Section 4: Practical Details & Casual Dress Code */}
        <EventDetails />

        {/* Section 5: Final Invitation CTA & Calendar Success State */}
        <FinalInvitation />
      </main>

      {/* Warm Handmade Footer */}
      <footer className="py-10 px-6 text-center text-xs text-earth-muted border-t border-earth/5">
        <div className="max-w-lg mx-auto space-y-2">
          <p className="font-handwritten text-base text-clay">
            See you at the pottery studio 🎨
          </p>
          <p className="text-[11px] opacity-70">
            Clay Café Illovo · Thursday, 3 September 2026 · 17:30 – 20:30
          </p>
        </div>
      </footer>
    </div>
  );
};

export default App;

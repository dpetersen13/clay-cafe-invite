import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, Check, ChevronDown } from 'lucide-react';
import { PotteryType, GlazeColor } from '../types';
import { MugIllustration } from './illustrations/MugIllustration';
import { BowlIllustration } from './illustrations/BowlIllustration';
import { VaseIllustration } from './illustrations/VaseIllustration';
import { QuestionableIllustration } from './illustrations/QuestionableIllustration';
import { PaintSplatter } from './illustrations/PaintSplatter';

interface Props {
  selectedPottery: PotteryType;
  selectedColor: GlazeColor;
  onSelectPottery: (pottery: PotteryType) => void;
  onSelectColor: (color: GlazeColor) => void;
  onContinue: () => void;
}

export const GLAZE_COLORS: GlazeColor[] = [
  {
    id: 'terracotta',
    name: 'Terracotta',
    colorName: 'Warm Clay',
    hex: '#C66B4B',
    accentHex: '#A55234',
    description: 'Rustic, warm & deeply grounded',
  },
  {
    id: 'sage',
    name: 'Eucalyptus Sage',
    colorName: 'Sage Green',
    hex: '#788B70',
    accentHex: '#586A51',
    description: 'Botanical, calm & studio favorite',
  },
  {
    id: 'dustyBlue',
    name: 'Aegean Mist',
    colorName: 'Dusty Blue',
    hex: '#6B8BA4',
    accentHex: '#4C6C85',
    description: 'Muted coastal Mediterranean vibe',
  },
  {
    id: 'ochre',
    name: 'Sunset Ochre',
    colorName: 'Golden Honey',
    hex: '#DCA03B',
    accentHex: '#B88022',
    description: 'Vibrant, sunny & cheerful',
  },
  {
    id: 'lavender',
    name: 'Lavender Haze',
    colorName: 'Soft Lilac',
    hex: '#9C8EB9',
    accentHex: '#7A6B98',
    description: 'Playful, dreamy & charming',
  },
  {
    id: 'rawWhite',
    name: 'Raw Speckle',
    colorName: 'Stoneware Cream',
    hex: '#FAF6EF',
    accentHex: '#DFE7DD',
    description: 'Clean Scandinavian ceramic minimalism',
  },
];

export const PotteryPicker: React.FC<Props> = ({
  selectedPottery,
  selectedColor,
  onSelectPottery,
  onSelectColor,
  onContinue,
}) => {
  const [splatterKey, setSplatterKey] = useState(0);

  const potteryOptions: { id: PotteryType; name: string; subtitle: string; tag?: string }[] = [
    {
      id: 'mug',
      name: 'Mug',
      subtitle: 'For morning coffee & cozy tea',
    },
    {
      id: 'bowl',
      name: 'Bowl',
      subtitle: 'Cereal, pasta or trinkets',
    },
    {
      id: 'vase',
      name: 'Vase',
      subtitle: 'For fresh wildflowers',
    },
    {
      id: 'questionable',
      name: 'Something questionable',
      subtitle: 'A quirky handcrafted creature',
      tag: 'Cheeky choice',
    },
  ];

  const handleColorPick = (color: GlazeColor) => {
    onSelectColor(color);
    setSplatterKey((prev) => prev + 1);
  };

  const renderActiveIllustration = (type: PotteryType, color: GlazeColor) => {
    switch (type) {
      case 'mug':
        return <MugIllustration color={color.hex} accentColor={color.accentHex} highlight />;
      case 'bowl':
        return <BowlIllustration color={color.hex} accentColor={color.accentHex} highlight />;
      case 'vase':
        return <VaseIllustration color={color.hex} accentColor={color.accentHex} highlight />;
      case 'questionable':
        return <QuestionableIllustration color={color.hex} accentColor={color.accentHex} highlight />;
    }
  };

  const getCheekyComment = () => {
    if (selectedPottery === 'questionable') {
      return `A majestic ${selectedColor.name.toLowerCase()} creature. Belonging directly in a modern art museum.`;
    }
    if (selectedPottery === 'mug') {
      return `A custom ${selectedColor.name.toLowerCase()} mug. Morning coffee will automatically taste 20% better.`;
    }
    if (selectedPottery === 'bowl') {
      return `Artisanal ${selectedColor.name.toLowerCase()} bowl. Destined for glorious snack sessions.`;
    }
    return `An elegant ${selectedColor.name.toLowerCase()} vase. Ready for wildflowers and great conversations.`;
  };

  return (
    <section id="pottery-picker-section" className="py-20 px-6 max-w-lg mx-auto">
      {/* Section Heading */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-60px' }}
        transition={{ duration: 0.7 }}
        className="text-center mb-8"
      >
        <span className="font-handwritten text-lg text-clay block mb-1">
          Interactive studio preview
        </span>
        <h2 className="font-serif text-3xl text-earth font-normal tracking-tight">
          Okay, important question.
        </h2>
        <p className="font-serif text-xl sm:text-2xl text-clay font-normal mt-1 italic">
          What are you painting?
        </p>
      </motion.div>

      {/* Step 1: 4 Pottery Cards */}
      <div className="grid grid-cols-2 gap-3.5 mb-10">
        {potteryOptions.map((opt) => {
          const isSelected = selectedPottery === opt.id;
          return (
            <motion.button
              key={opt.id}
              onClick={() => onSelectPottery(opt.id)}
              whileTap={{ scale: 0.96 }}
              className={`relative rounded-2xl p-4 flex flex-col items-center text-center transition-all duration-300 border ${
                isSelected
                  ? 'bg-white shadow-tactile-lg border-clay ring-2 ring-clay/20 scale-[1.02]'
                  : 'bg-white/70 hover:bg-white/90 border-earth/10 opacity-75 hover:opacity-100 shadow-sm'
              }`}
            >
              {opt.tag && (
                <span className="absolute -top-2.5 right-2 bg-clay text-white text-[10px] font-medium tracking-wide uppercase px-2 py-0.5 rounded-full shadow-sm">
                  {opt.tag}
                </span>
              )}

              {/* Mini Icon Illustration preview */}
              <div className="w-20 h-20 sm:w-24 sm:h-24 mb-2 flex items-center justify-center">
                {opt.id === 'mug' && (
                  <MugIllustration
                    color={isSelected ? selectedColor.hex : '#C66B4B'}
                    accentColor={isSelected ? selectedColor.accentHex : '#A55234'}
                  />
                )}
                {opt.id === 'bowl' && (
                  <BowlIllustration
                    color={isSelected ? selectedColor.hex : '#788B70'}
                    accentColor={isSelected ? selectedColor.accentHex : '#586A51'}
                  />
                )}
                {opt.id === 'vase' && (
                  <VaseIllustration
                    color={isSelected ? selectedColor.hex : '#6B8BA4'}
                    accentColor={isSelected ? selectedColor.accentHex : '#4C6C85'}
                  />
                )}
                {opt.id === 'questionable' && (
                  <QuestionableIllustration
                    color={isSelected ? selectedColor.hex : '#9C8EB9'}
                    accentColor={isSelected ? selectedColor.accentHex : '#7A6B98'}
                  />
                )}
              </div>

              <span className="font-serif text-sm sm:text-base text-earth font-medium leading-tight">
                {opt.name}
              </span>
              <span className="text-[11px] text-earth-muted mt-1 leading-snug">
                {opt.subtitle}
              </span>

              {isSelected && (
                <motion.div
                  layoutId="potteryCheck"
                  className="absolute bottom-2 right-2 w-5 h-5 rounded-full bg-clay text-white flex items-center justify-center shadow-sm"
                >
                  <Check className="w-3 h-3 stroke-[3]" />
                </motion.div>
              )}
            </motion.button>
          );
        })}
      </div>

      {/* Step 2: Glaze Colour Section */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="bg-white/90 backdrop-blur-md rounded-3xl p-6 border border-earth/5 shadow-tactile-card text-center"
      >
        <div className="flex items-center justify-center gap-1.5 text-xs uppercase tracking-widest text-sage font-semibold mb-1">
          <Sparkles className="w-3.5 h-3.5" />
          Excellent choice
        </div>

        <h3 className="font-serif text-2xl text-earth font-normal tracking-tight mb-2">
          Now pick a colour.
        </h3>
        <p className="text-earth-muted text-xs sm:text-sm mb-6">
          Glazes develop a glossy, vibrant finish once fired in the kiln.
        </p>

        {/* Live Active Ceramic Preview with Paint Splatter */}
        <div className="relative w-40 h-40 sm:w-44 sm:h-44 mx-auto mb-6 flex items-center justify-center">
          <AnimatePresence mode="wait">
            <motion.div
              key={`${selectedPottery}-${selectedColor.id}`}
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              transition={{ type: 'spring', stiffness: 300, damping: 20 }}
              className="w-full h-full"
            >
              {renderActiveIllustration(selectedPottery, selectedColor)}
            </motion.div>
          </AnimatePresence>

          {/* Tiny Splatter on Color Change */}
          <AnimatePresence>
            <motion.div
              key={splatterKey}
              initial={{ scale: 0, opacity: 0.8 }}
              animate={{ scale: [0, 1.2, 0.9], opacity: [0.8, 1, 0] }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.6 }}
              className="absolute -top-2 -right-2 pointer-events-none"
            >
              <PaintSplatter color={selectedColor.hex} className="w-14 h-14" />
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Dynamic Cheeky Annotation */}
        <div className="min-h-[44px] mb-6 flex items-center justify-center">
          <p className="font-handwritten text-base text-earth italic max-w-xs leading-tight">
            "{getCheekyComment()}"
          </p>
        </div>

        {/* Color Swatch Circles */}
        <div className="flex flex-wrap justify-center items-center gap-3.5 sm:gap-4 mb-8">
          {GLAZE_COLORS.map((glaze) => {
            const isPicked = selectedColor.id === glaze.id;
            return (
              <button
                key={glaze.id}
                onClick={() => handleColorPick(glaze)}
                title={glaze.name}
                className="group relative flex flex-col items-center focus:outline-none"
              >
                <div
                  className={`w-11 h-11 sm:w-12 sm:h-12 rounded-full flex items-center justify-center transition-all duration-200 border-2 ${
                    isPicked
                      ? 'scale-110 shadow-tactile-lg border-earth ring-4 ring-earth/10'
                      : 'border-white shadow-tactile hover:scale-105'
                  }`}
                  style={{ backgroundColor: glaze.hex }}
                >
                  {isPicked && (
                    <Check
                      className={`w-5 h-5 stroke-[2.5] ${
                        glaze.id === 'rawWhite' ? 'text-earth' : 'text-white'
                      }`}
                    />
                  )}
                </div>
                <span className="text-[10px] font-medium text-earth-muted mt-1.5 opacity-80 group-hover:opacity-100 transition-opacity">
                  {glaze.name.split(' ')[0]}
                </span>
              </button>
            );
          })}
        </div>

        {/* Ready to continue banner & button */}
        <div className="border-t border-earth/5 pt-5">
          <p className="font-serif text-sm text-earth mb-3 italic">
            I think we're ready.
          </p>
          <button
            onClick={onContinue}
            className="w-full sm:w-auto px-8 py-3.5 rounded-full bg-clay text-white font-medium text-sm tracking-wide shadow-tactile hover:bg-clay-dark active:scale-[0.98] transition-all flex items-center justify-center gap-2 mx-auto"
          >
            <span>Continue 🎨</span>
            <ChevronDown className="w-4 h-4" />
          </button>
        </div>
      </motion.div>
    </section>
  );
};

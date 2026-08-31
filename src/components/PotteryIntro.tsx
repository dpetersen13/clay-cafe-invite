import React from 'react';
import { motion } from 'framer-motion';
import { MugIllustration } from './illustrations/MugIllustration';
import { BowlIllustration } from './illustrations/BowlIllustration';
import { VaseIllustration } from './illustrations/VaseIllustration';
import { QuestionableIllustration } from './illustrations/QuestionableIllustration';

export const PotteryIntro: React.FC = () => {
  const items = [
    {
      title: "Cozy Mug",
      note: "Morning coffee & desk buddy",
      color: "#C66B4B",
      accent: "#A55234",
      render: (c: string, a: string) => <MugIllustration color={c} accentColor={a} />,
    },
    {
      title: "Rustic Bowl",
      note: "Cereal, soup & snacks",
      color: "#788B70",
      accent: "#586A51",
      render: (c: string, a: string) => <BowlIllustration color={c} accentColor={a} />,
    },
    {
      title: "Organic Vase",
      note: "For botanical aspirations",
      color: "#6B8BA4",
      accent: "#4C6C85",
      render: (c: string, a: string) => <VaseIllustration color={c} accentColor={a} />,
    },
    {
      title: "Something Questionable",
      note: "A wobbly handcrafted creature",
      color: "#9C8EB9",
      accent: "#7A6B98",
      render: (c: string, a: string) => <QuestionableIllustration color={c} accentColor={a} />,
      tag: "Cheeky pick",
    },
  ];

  return (
    <section className="py-20 px-6 max-w-lg mx-auto">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.7 }}
        className="text-center mb-10"
      >
        <span className="font-handwritten text-lg text-clay block mb-1 rotate-[-2deg]">
          First things first...
        </span>
        <h2 className="font-serif text-3xl text-earth font-normal tracking-tight">
          We get to pick something to paint.
        </h2>
        <p className="text-earth-muted text-sm mt-2 max-w-xs mx-auto">
          Dozens of blank stoneware pieces ready for wild brushstrokes.
        </p>
      </motion.div>

      {/* Grid of ceramic items */}
      <div className="grid grid-cols-2 gap-3.5 sm:gap-4">
        {items.map((item, idx) => (
          <motion.div
            key={item.title}
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.6, delay: idx * 0.1 }}
            className="relative bg-white/80 backdrop-blur-sm rounded-2xl p-4 flex flex-col items-center text-center border border-earth/5 shadow-tactile hover:shadow-tactile-lg transition-all duration-300 group"
          >
            {item.tag && (
              <span className="absolute -top-2 right-2 bg-clay text-white text-[9px] font-semibold tracking-wider uppercase px-2 py-0.5 rounded-full shadow-sm">
                {item.tag}
              </span>
            )}
            <div className="w-24 h-24 sm:w-28 sm:h-28 mb-2 transform group-hover:scale-105 transition-transform duration-300">
              {item.render(item.color, item.accent)}
            </div>
            <h3 className="font-serif text-base text-earth font-medium">{item.title}</h3>
            <p className="text-earth-muted text-xs mt-0.5 font-normal leading-tight">
              {item.note}
            </p>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

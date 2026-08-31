import React from 'react';

interface Props {
  color?: string;
  accentColor?: string;
  className?: string;
  highlight?: boolean;
}

export const QuestionableIllustration: React.FC<Props> = ({
  color = '#9C8EB9',
  accentColor = '#7A6B98',
  className = 'w-full h-full',
  highlight = false,
}) => {
  return (
    <svg
      viewBox="0 0 160 140"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      {/* Floor shadow */}
      <ellipse cx="80" cy="126" rx="58" ry="8" fill="#29231F" fillOpacity="0.08" />

      {/* Spines / Wobbly Ridges on back */}
      <path
        d="M48 48 C42 42 44 32 50 36 C56 40 54 48 54 48"
        fill={accentColor}
        stroke="#29231F"
        strokeWidth="2.5"
      />
      <path
        d="M62 42 C60 32 68 28 72 34 C76 38 72 44 72 44"
        fill={accentColor}
        stroke="#29231F"
        strokeWidth="2.5"
      />
      <path
        d="M80 44 C82 34 92 34 92 42 C92 48 88 50 88 50"
        fill={accentColor}
        stroke="#29231F"
        strokeWidth="2.5"
      />

      {/* Little Tail */}
      <path
        d="M36 96 C24 96 20 84 22 76 C24 82 30 86 38 88 Z"
        fill={color}
        stroke="#29231F"
        strokeWidth="3.5"
        strokeLinejoin="round"
      />

      {/* Quirky Creature Body (a delightfully lopsided ceramic dino / duck sculpture) */}
      <path
        d="M36 86 C34 60 48 44 74 46 C94 48 108 58 116 72 C126 72 136 78 134 88 C130 96 122 96 116 94 C112 110 96 122 74 122 C48 122 36 106 36 86 Z"
        fill={color}
        stroke="#29231F"
        strokeWidth="3.5"
        strokeLinejoin="round"
      />

      {/* Shading */}
      <path
        d="M50 114 C70 122 94 118 108 100 C98 116 80 120 50 114 Z"
        fill="#29231F"
        fillOpacity="0.1"
      />

      {/* Stubby Little Clay Feet */}
      <path
        d="M52 118 L50 126 C50 128 58 128 58 126 L58 118"
        fill={accentColor}
        stroke="#29231F"
        strokeWidth="3"
      />
      <path
        d="M88 118 L90 126 C90 128 98 128 98 126 L96 118"
        fill={accentColor}
        stroke="#29231F"
        strokeWidth="3"
      />

      {/* Cute Googly / Hand-Painted Eyes */}
      <ellipse cx="112" cy="68" rx="6" ry="7" fill="#FAF6EF" stroke="#29231F" strokeWidth="2.5" />
      <circle cx="114" cy="67" r="3" fill="#29231F" />
      <circle cx="115.5" cy="65.5" r="1" fill="#FFFFFF" />

      {/* Second eye peeking behind */}
      <ellipse cx="102" cy="62" rx="4.5" ry="5.5" fill="#FAF6EF" stroke="#29231F" strokeWidth="2" />
      <circle cx="103" cy="61" r="2.2" fill="#29231F" />

      {/* Cheeky Handmade Smile */}
      <path
        d="M118 84 C124 88 128 86 130 82"
        stroke="#29231F"
        strokeWidth="2.5"
        strokeLinecap="round"
      />

      {/* Cute blush spot */}
      <ellipse cx="108" cy="80" rx="4" ry="2.5" fill="#C66B4B" fillOpacity="0.3" />

      {/* Handmade texture & glaze shine */}
      <path
        d="M48 68 C44 80 50 98 64 108"
        stroke="#FFFFFF"
        strokeWidth="3.5"
        strokeLinecap="round"
        strokeOpacity={highlight ? "0.75" : "0.4"}
      />
      <circle cx="72" cy="74" r="1.6" fill="#29231F" fillOpacity="0.25" />
      <circle cx="86" cy="88" r="1.5" fill="#29231F" fillOpacity="0.25" />
      <circle cx="68" cy="94" r="1.5" fill="#29231F" fillOpacity="0.25" />
    </svg>
  );
};

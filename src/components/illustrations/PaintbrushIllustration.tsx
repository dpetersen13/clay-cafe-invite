import React from 'react';

interface Props {
  tipColor?: string;
  className?: string;
}

export const PaintbrushIllustration: React.FC<Props> = ({
  tipColor = '#C66B4B',
  className = 'w-full h-full',
}) => {
  return (
    <svg
      viewBox="0 0 100 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      {/* Brush Handle */}
      <path
        d="M20 80 L62 38"
        stroke="#A55234"
        strokeWidth="8"
        strokeLinecap="round"
      />
      {/* Ferrule (Metal band) */}
      <path
        d="M62 38 L72 28"
        stroke="#C4BAD9"
        strokeWidth="9"
        strokeLinecap="square"
      />
      {/* Bristles Dipped in Paint */}
      <path
        d="M72 28 C74 20 84 14 88 12 C86 20 80 26 76 32 Z"
        fill={tipColor}
        stroke="#29231F"
        strokeWidth="2.5"
      />
      {/* Wet paint drip */}
      <circle cx="88" cy="24" r="3" fill={tipColor} />
      <circle cx="92" cy="34" r="1.8" fill={tipColor} />
    </svg>
  );
};

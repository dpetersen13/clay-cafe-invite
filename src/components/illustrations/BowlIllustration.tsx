import React from 'react';

interface Props {
  color?: string;
  accentColor?: string;
  className?: string;
  highlight?: boolean;
}

export const BowlIllustration: React.FC<Props> = ({
  color = '#788B70',
  accentColor = '#586A51',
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
      {/* Soft floor shadow */}
      <ellipse cx="80" cy="126" rx="60" ry="8" fill="#29231F" fillOpacity="0.08" />

      {/* Bowl Base / Foot */}
      <path
        d="M58 116 L102 116 C102 122 96 126 80 126 C64 126 58 122 58 116 Z"
        fill={accentColor}
        stroke="#29231F"
        strokeWidth="3.5"
      />

      {/* Bowl Outer Shell */}
      <path
        d="M18 52 C18 96 46 118 80 118 C114 118 142 96 142 52 Z"
        fill={color}
        stroke="#29231F"
        strokeWidth="3.5"
        strokeLinejoin="round"
      />

      {/* Glaze Contour */}
      <path
        d="M24 54 C26 90 50 112 80 112 C110 112 134 90 136 54 C120 70 98 78 80 78 C62 78 40 70 24 54 Z"
        fill="black"
        fillOpacity="0.07"
      />

      {/* Bowl Rim */}
      <ellipse
        cx="80"
        cy="52"
        rx="62"
        ry="16"
        fill={accentColor}
        stroke="#29231F"
        strokeWidth="3.5"
      />
      {/* Bowl Interior */}
      <ellipse
        cx="80"
        cy="52"
        rx="57"
        ry="13"
        fill="#29231F"
        fillOpacity="0.1"
      />

      {/* Tactile Highlight & Specks */}
      <path
        d="M34 68 C42 92 60 106 80 106"
        stroke="#FFFFFF"
        strokeWidth="3.5"
        strokeLinecap="round"
        strokeOpacity={highlight ? "0.75" : "0.4"}
      />
      <circle cx="70" cy="88" r="1.8" fill="#29231F" fillOpacity="0.25" />
      <circle cx="95" cy="94" r="1.5" fill="#29231F" fillOpacity="0.25" />
      <circle cx="55" cy="80" r="1.4" fill="#29231F" fillOpacity="0.25" />
    </svg>
  );
};

import React from 'react';

interface Props {
  color?: string;
  accentColor?: string;
  className?: string;
  highlight?: boolean;
}

export const MugIllustration: React.FC<Props> = ({
  color = '#C66B4B',
  accentColor = '#A55234',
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
      <ellipse cx="75" cy="126" rx="55" ry="8" fill="#29231F" fillOpacity="0.08" />

      {/* Mug Handle */}
      <path
        d="M102 46 C128 46 138 62 138 80 C138 98 122 108 100 108"
        stroke={accentColor}
        strokeWidth="14"
        strokeLinecap="round"
        fill="none"
      />
      <path
        d="M102 46 C128 46 138 62 138 80 C138 98 122 108 100 108"
        stroke={color}
        strokeWidth="10"
        strokeLinecap="round"
        fill="none"
      />

      {/* Mug Body */}
      <path
        d="M34 38 C34 35 36 32 40 32 L110 32 C114 32 116 35 116 38 L110 114 C109 122 102 126 94 126 L56 126 C48 126 41 122 40 114 Z"
        fill={color}
        stroke="#29231F"
        strokeWidth="3.5"
        strokeLinejoin="round"
      />

      {/* Ceramic Glaze Shadow / Depth */}
      <path
        d="M40 34 L110 34 C108 80 104 116 94 124 L56 124 C46 116 42 80 40 34 Z"
        fill="black"
        fillOpacity="0.06"
      />

      {/* Rim Opening */}
      <ellipse
        cx="75"
        cy="34"
        rx="38"
        ry="8.5"
        fill={accentColor}
        stroke="#29231F"
        strokeWidth="3.5"
      />
      <ellipse
        cx="75"
        cy="34"
        rx="34"
        ry="6.5"
        fill="#29231F"
        fillOpacity="0.12"
      />

      {/* Handmade Speckles & Glaze Shine */}
      <path
        d="M48 48 C46 64 47 88 51 106"
        stroke="#FFFFFF"
        strokeWidth="3.5"
        strokeLinecap="round"
        strokeOpacity={highlight ? "0.75" : "0.4"}
      />
      <circle cx="68" cy="72" r="1.8" fill="#29231F" fillOpacity="0.25" />
      <circle cx="88" cy="85" r="1.5" fill="#29231F" fillOpacity="0.25" />
      <circle cx="60" cy="98" r="1.6" fill="#29231F" fillOpacity="0.25" />
      <circle cx="92" cy="58" r="1.4" fill="#29231F" fillOpacity="0.25" />
    </svg>
  );
};

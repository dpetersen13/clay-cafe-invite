import React from 'react';

interface Props {
  color?: string;
  accentColor?: string;
  className?: string;
  highlight?: boolean;
}

export const VaseIllustration: React.FC<Props> = ({
  color = '#6B8BA4',
  accentColor = '#4C6C85',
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
      <ellipse cx="80" cy="128" rx="46" ry="7" fill="#29231F" fillOpacity="0.08" />

      {/* Vase Body */}
      <path
        d="M62 26 C62 38 42 56 40 84 C38 108 52 126 80 126 C108 126 122 108 120 84 C118 56 98 38 98 26 Z"
        fill={color}
        stroke="#29231F"
        strokeWidth="3.5"
        strokeLinejoin="round"
      />

      {/* Depth Shadow */}
      <path
        d="M80 26 C98 38 118 56 120 84 C122 108 108 126 80 126 C96 122 108 106 106 84 C104 60 88 42 80 26 Z"
        fill="black"
        fillOpacity="0.08"
      />

      {/* Fluted Lip / Rim */}
      <ellipse
        cx="80"
        cy="24"
        rx="22"
        ry="6.5"
        fill={accentColor}
        stroke="#29231F"
        strokeWidth="3.5"
      />
      <ellipse
        cx="80"
        cy="24"
        rx="18"
        ry="4.5"
        fill="#29231F"
        fillOpacity="0.14"
      />

      {/* Glaze Highlight & specks */}
      <path
        d="M50 78 C48 94 58 114 74 120"
        stroke="#FFFFFF"
        strokeWidth="3.5"
        strokeLinecap="round"
        strokeOpacity={highlight ? "0.75" : "0.4"}
      />
      <circle cx="76" cy="62" r="1.6" fill="#29231F" fillOpacity="0.25" />
      <circle cx="88" cy="88" r="1.8" fill="#29231F" fillOpacity="0.25" />
      <circle cx="70" cy="100" r="1.5" fill="#29231F" fillOpacity="0.25" />
    </svg>
  );
};

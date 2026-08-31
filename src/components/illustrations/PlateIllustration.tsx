import React from 'react';

interface Props {
  color?: string;
  accentColor?: string;
  className?: string;
  highlight?: boolean;
}

export const PlateIllustration: React.FC<Props> = ({
  color = '#DCA03B',
  accentColor = '#B88022',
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
      {/* Shadow */}
      <ellipse cx="80" cy="94" rx="64" ry="24" fill="#29231F" fillOpacity="0.08" />

      {/* Outer Rim */}
      <ellipse
        cx="80"
        cy="86"
        rx="64"
        ry="25"
        fill={color}
        stroke="#29231F"
        strokeWidth="3.5"
      />

      {/* Inner Basin */}
      <ellipse
        cx="80"
        cy="86"
        rx="46"
        ry="17"
        fill={accentColor}
        stroke="#29231F"
        strokeWidth="2.5"
      />

      {/* Center glaze depth */}
      <ellipse
        cx="80"
        cy="86"
        rx="42"
        ry="14.5"
        fill="#29231F"
        fillOpacity="0.06"
      />

      {/* Rim Highlight */}
      <path
        d="M28 84 C42 96 70 104 100 102"
        stroke="#FFFFFF"
        strokeWidth="3"
        strokeLinecap="round"
        strokeOpacity={highlight ? "0.75" : "0.4"}
      />
      <circle cx="68" cy="84" r="1.5" fill="#29231F" fillOpacity="0.2" />
      <circle cx="86" cy="88" r="1.5" fill="#29231F" fillOpacity="0.2" />
      <circle cx="98" cy="80" r="1.5" fill="#29231F" fillOpacity="0.2" />
    </svg>
  );
};

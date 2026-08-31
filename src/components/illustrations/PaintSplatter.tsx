import React from 'react';

interface Props {
  color?: string;
  className?: string;
}

export const PaintSplatter: React.FC<Props> = ({
  color = '#C66B4B',
  className = 'w-16 h-16',
}) => {
  return (
    <svg
      viewBox="0 0 80 80"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      {/* Organic paint blob */}
      <path
        d="M40 22 C48 18 56 24 58 32 C60 40 68 44 64 54 C60 64 48 62 42 60 C36 58 26 64 22 56 C18 48 24 38 28 32 C32 26 32 26 40 22 Z"
        fill={color}
      />
      {/* Tiny droplet splatters */}
      <circle cx="68" cy="24" r="3.2" fill={color} />
      <circle cx="18" cy="28" r="2.4" fill={color} />
      <circle cx="20" cy="66" r="3.5" fill={color} />
      <circle cx="58" cy="68" r="2.8" fill={color} />
      <circle cx="72" cy="46" r="2" fill={color} />
      <circle cx="34" cy="14" r="2" fill={color} />
    </svg>
  );
};

import React from 'react';

/**
 * Refined Kashmiri Chinar & Mughal architectural ornaments.
 * Kept understated so photography and typography remain focal.
 */
export const ChinarDivider: React.FC<{
  tone?: 'gold' | 'ivory' | 'burgundy';
  className?: string;
}> = ({ tone = 'gold', className = '' }) => {
  const strokeColor =
    tone === 'ivory' ? '#F8F3E9' : tone === 'burgundy' ? '#581D2B' : '#C99A35';

  return (
    <div className={`flex items-center justify-center gap-4 ${className}`} aria-hidden="true">
      <span
        className="h-px w-12 sm:w-20 opacity-45"
        style={{ backgroundColor: strokeColor }}
      />
      <svg
        width="26"
        height="26"
        viewBox="0 0 32 32"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="opacity-80"
      >
        <path
          d="M16 3L17.8 11.2L24.5 6.8L20.5 14L28.5 13.8L21.5 18.4L25.5 24L18 22L16 29L14 22L6.5 24L10.5 18.4L3.5 13.8L11.5 14L7.5 6.8L14.2 11.2L16 3Z"
          stroke={strokeColor}
          strokeWidth="1.2"
          strokeLinejoin="round"
        />
        <circle cx="16" cy="16.5" r="1.5" fill={strokeColor} />
      </svg>
      <span
        className="h-px w-12 sm:w-20 opacity-45"
        style={{ backgroundColor: strokeColor }}
      />
    </div>
  );
};

export const ChinarWatermarkPattern: React.FC<{ className?: string }> = ({
  className = '',
}) => (
  <svg
    className={`pointer-events-none select-none ${className}`}
    viewBox="0 0 400 400"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    aria-hidden="true"
  >
    <g stroke="#C99A35" strokeOpacity="0.14" strokeWidth="1">
      <circle cx="200" cy="200" r="175" strokeDasharray="3 6" />
      <circle cx="200" cy="200" r="138" />
      <path d="M200 22L218 116L298 62L248 152L356 146L264 202L322 284L224 252L200 356L176 252L78 284L136 202L44 146L152 152L102 62L182 116L200 22Z" />
      <path
        d="M200 302C200 302 126 244 126 174C126 138 150 112 170 112C184 112 194 124 200 138C206 124 216 112 230 112C250 112 274 138 274 174C274 244 200 302 200 302Z"
        strokeOpacity="0.18"
      />
    </g>
  </svg>
);

export const MughalCornerFiligree: React.FC<{
  position?: 'tl' | 'tr' | 'bl' | 'br';
  color?: string;
}> = ({ position = 'tl', color = '#C99A35' }) => {
  const rotateMap = {
    tl: 'rotate(0deg)',
    tr: 'rotate(90deg)',
    br: 'rotate(180deg)',
    bl: 'rotate(270deg)',
  };

  return (
    <svg
      width="42"
      height="42"
      viewBox="0 0 48 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      style={{ transform: rotateMap[position] }}
      aria-hidden="true"
      className="opacity-55"
    >
      <path d="M2 24V8C2 4.686 4.686 2 8 2H24" stroke={color} strokeWidth="1.2" />
      <path d="M8 20V11C8 9.343 9.343 8 11 8H20" stroke={color} strokeWidth="0.9" strokeOpacity="0.7" />
      <circle cx="13" cy="13" r="1.5" fill={color} />
    </svg>
  );
};

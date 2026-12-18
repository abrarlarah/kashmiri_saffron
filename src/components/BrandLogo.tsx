import React from 'react';
import { BUSINESS_CONFIG } from '../config/business';

export type BrandLogoVariant = 'light' | 'dark' | 'burgundy' | 'monogram';

interface BrandLogoProps {
  variant?: BrandLogoVariant;
  showDescriptor?: boolean;
  compact?: boolean;
  className?: string;
}

/**
 * Custom KONG POSH botanical crest combining a stylized five-lobed
 * Kashmiri Chinar leaf silhouette with a blooming saffron crocus chalice
 * and three crimson-gold stigmas.
 */
export const BrandCrest: React.FC<{
  variant?: BrandLogoVariant;
  size?: number;
  className?: string;
}> = ({ variant = 'dark', size = 44, className = '' }) => {
  const isLight = variant === 'light';
  const primaryStroke = isLight ? '#F8F3E9' : '#581D2B';
  const accentGold = '#C99A35';
  const stigmaColor = isLight ? '#DFB963' : '#581D2B';

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Subtle outer heirloom ring */}
      <circle
        cx="32"
        cy="32"
        r="29.5"
        stroke={accentGold}
        strokeWidth="0.9"
        strokeOpacity={isLight ? 0.5 : 0.45}
      />
      <circle
        cx="32"
        cy="32"
        r="26.5"
        stroke={accentGold}
        strokeWidth="0.5"
        strokeDasharray="2 3"
        strokeOpacity={isLight ? 0.45 : 0.4}
      />

      {/* Five-lobed Chinar leaf heritage aura */}
      <path
        d="M32 9L34.5 20.5L43.5 14L38.2 24.8L49.5 24.2L39.8 30.8L45.5 38.5L34.8 36L32 47.5L29.2 36L18.5 38.5L24.2 30.8L14.5 24.2L25.8 24.8L20.5 14L29.5 20.5L32 9Z"
        stroke={accentGold}
        strokeWidth="1.05"
        strokeOpacity={isLight ? 0.42 : 0.35}
        strokeLinejoin="round"
      />

      {/* Saffron Crocus outer petals */}
      <path
        d="M32 49.5C32 49.5 19.2 39.8 19.2 27.2C19.2 21.8 23.2 17.5 26.8 17.5C29.4 17.5 31.1 19.4 32 21.6C32.9 19.4 34.6 17.5 37.2 17.5C40.8 17.5 44.8 21.8 44.8 27.2C44.8 39.8 32 49.5 32 49.5Z"
        stroke={primaryStroke}
        strokeWidth="1.65"
        strokeLinejoin="round"
      />

      {/* Inner saffron chalice */}
      <path
        d="M32 46.5C32 46.5 24.2 37.6 24.2 28C24.2 23.8 26.6 20.8 29.1 20.8C30.7 20.8 31.5 22.1 32 23.5C32.5 22.1 33.3 20.8 34.9 20.8C37.4 20.8 39.8 23.8 39.8 28C39.8 37.6 32 46.5 32 46.5Z"
        stroke={accentGold}
        strokeWidth="1.15"
        strokeLinejoin="round"
      />

      {/* Three signature crimson-gold stigmas */}
      <path
        d="M32 41.5V16.5"
        stroke={accentGold}
        strokeWidth="1.65"
        strokeLinecap="round"
      />
      <path
        d="M32 37.5C29.2 31.8 26.8 25 24.8 15"
        stroke={stigmaColor}
        strokeWidth="1.55"
        strokeLinecap="round"
      />
      <path
        d="M32 37.5C34.8 31.8 37.2 25 39.2 15"
        stroke={stigmaColor}
        strokeWidth="1.55"
        strokeLinecap="round"
      />
      <circle cx="32" cy="14.2" r="1.75" fill={accentGold} />
      <circle cx="24.5" cy="13.8" r="1.6" fill={accentGold} />
      <circle cx="39.5" cy="13.8" r="1.6" fill={accentGold} />

      {/* Base stem anchor */}
      <path
        d="M32 49.5V54.5"
        stroke={accentGold}
        strokeWidth="1.4"
        strokeLinecap="round"
      />
    </svg>
  );
};

export const BrandLogo: React.FC<BrandLogoProps> = ({
  variant = 'dark',
  showDescriptor = true,
  compact = false,
  className = '',
}) => {
  const isLight = variant === 'light';
  const titleColor = isLight
    ? 'text-[#F8F3E9]'
    : variant === 'burgundy'
      ? 'text-[#581D2B]'
      : 'text-[#29251F]';
  const descriptorColor = isLight ? 'text-[#DFB963]' : 'text-[#A97E24]';

  if (variant === 'monogram') {
    return (
      <div className={`inline-flex items-center justify-center ${className}`}>
        <BrandCrest variant="dark" size={compact ? 38 : 48} />
      </div>
    );
  }

  return (
    <div className={`inline-flex items-center gap-3 ${className}`}>
      <BrandCrest variant={variant} size={compact ? 38 : 46} className="shrink-0" />
      <div className="flex flex-col leading-none">
        <span
          className={`font-[var(--font-display)] font-medium tracking-[0.22em] ${
            compact ? 'text-base sm:text-lg' : 'text-lg sm:text-xl'
          } ${titleColor}`}
        >
          {BUSINESS_CONFIG.brandName}
        </span>
        {showDescriptor && (
          <span
            className={`mt-1.5 font-[var(--font-sans)] uppercase tracking-[0.26em] ${
              compact ? 'text-[8.5px]' : 'text-[9.5px]'
            } font-medium ${descriptorColor}`}
          >
            {BUSINESS_CONFIG.brandDescriptor}
          </span>
        )}
      </div>
    </div>
  );
};

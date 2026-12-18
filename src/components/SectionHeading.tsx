import React from 'react';
import { motion } from 'framer-motion';
import { ChinarDivider } from './ChinarOrnament';

interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  subtitle?: string;
  align?: 'center' | 'left';
  tone?: 'dark' | 'light';
  showDivider?: boolean;
}

export const SectionHeading: React.FC<SectionHeadingProps> = ({
  eyebrow,
  title,
  subtitle,
  align = 'center',
  tone = 'dark',
  showDivider = true,
}) => {
  const isLight = tone === 'light';
  const alignClasses = align === 'center' ? 'text-center mx-auto' : 'text-left';

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      className={`max-w-3xl ${alignClasses}`}
    >
      <p
        className={`text-[11px] font-medium uppercase tracking-[0.32em] ${
          isLight ? 'text-[#DFB963]' : 'text-[#A97E24]'
        }`}
      >
        {eyebrow}
      </p>
      <h2
        className={`mt-3 font-[var(--font-serif)] text-3xl font-normal leading-[1.15] sm:text-4xl lg:text-5xl ${
          isLight ? 'text-[#F8F3E9]' : 'text-[#29251F]'
        }`}
      >
        {title}
      </h2>
      {showDivider && align === 'center' && (
        <ChinarDivider tone={isLight ? 'ivory' : 'gold'} className="mt-5" />
      )}
      {subtitle && (
        <p
          className={`mt-5 text-base leading-relaxed sm:text-lg ${
            isLight ? 'text-[#F8F3E9]/80' : 'text-[#544D44]'
          }`}
        >
          {subtitle}
        </p>
      )}
    </motion.div>
  );
};

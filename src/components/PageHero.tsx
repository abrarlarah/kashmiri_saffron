import React from 'react';
import { motion } from 'framer-motion';
import { ChinarDivider } from './ChinarOrnament';

interface PageHeroProps {
  eyebrow: string;
  title: string;
  subtitle: string;
  imageSrc: string;
  imageAlt: string;
}

export const PageHero: React.FC<PageHeroProps> = ({
  eyebrow,
  title,
  subtitle,
  imageSrc,
  imageAlt,
}) => {
  return (
    <section className="relative flex min-h-[54vh] items-end overflow-hidden bg-[#29251F] pb-16 pt-32 sm:min-h-[60vh] sm:pb-20 sm:pt-40">
      <img
        src={imageSrc}
        alt={imageAlt}
        className="absolute inset-0 h-full w-full object-cover object-center opacity-70"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-[#29251F] via-[#29251F]/55 to-[#29251F]/50" />
      <div className="absolute inset-0 bg-gradient-to-r from-[#581D2B]/35 via-transparent to-transparent" />

      <div className="relative mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-10">
        <motion.div
          initial={{ opacity: 0, y: 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-3xl"
        >
          <p className="text-[11px] font-medium uppercase tracking-[0.32em] text-[#DFB963]">
            {eyebrow}
          </p>
          <h1 className="mt-3 font-[var(--font-serif)] text-4xl font-normal leading-[1.1] text-[#F8F3E9] sm:text-5xl lg:text-6xl">
            {title}
          </h1>
          <ChinarDivider tone="ivory" className="mt-5 justify-start" />
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#F8F3E9]/85 sm:text-lg">
            {subtitle}
          </p>
        </motion.div>
      </div>
    </section>
  );
};

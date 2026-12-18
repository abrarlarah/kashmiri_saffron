import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { HARVEST_STAGES } from '../config/story';
import { MEDIA_ASSETS } from '../config/media';
import { SectionHeading } from './SectionHeading';

export const FourStageJourney: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const activeStage = HARVEST_STAGES[activeIndex];
  const activeImage = MEDIA_ASSETS[activeStage.imageKey];

  return (
    <section
      id="journey"
      className="relative overflow-hidden bg-[#29251F] py-20 text-[#F8F3E9] sm:py-28"
    >
      <div className="kashmiri-lattice pointer-events-none absolute inset-0 opacity-30" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        <SectionHeading
          eyebrow="The Craft & Season"
          title="From the Fields to Your Home"
          subtitle="Every delicate crimson thread passes through four quiet seasons of care before it reaches your table."
          tone="light"
        />

        <div className="mt-14 grid items-center gap-10 lg:grid-cols-12 lg:gap-14">
          {/* Interactive Sticky-style Editorial Visual Frame */}
          <div className="lg:col-span-6">
            <div className="relative aspect-[4/5] overflow-hidden rounded-2xl border border-[#C99A35]/30 bg-[#1F1C18] shadow-2xl">
              <AnimatePresence mode="wait">
                <motion.img
                  key={activeStage.number}
                  src={activeImage}
                  alt={activeStage.imageAlt}
                  initial={{ opacity: 0.2, scale: 1.04 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0.2 }}
                  transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
                  className="h-full w-full object-cover"
                />
              </AnimatePresence>

              <div className="absolute inset-0 bg-gradient-to-t from-[#29251F] via-[#29251F]/15 to-transparent" />

              <div className="absolute inset-x-0 bottom-0 p-6 sm:p-8">
                <span className="inline-block rounded-full border border-[#DFB963]/50 bg-[#29251F]/75 px-3.5 py-1 text-[10px] font-medium uppercase tracking-[0.26em] text-[#DFB963] backdrop-blur-sm">
                  Stage {activeStage.number} · {activeStage.poeticNote}
                </span>
                <h3 className="mt-3 font-[var(--font-serif)] text-3xl text-[#F8F3E9]">
                  {activeStage.number} — {activeStage.title}
                </h3>
                <p className="mt-1.5 text-sm text-[#F8F3E9]/80">{activeStage.subtitle}</p>
              </div>
            </div>
          </div>

          {/* Four Stage Selector & Narrative */}
          <div className="space-y-4 lg:col-span-6">
            {HARVEST_STAGES.map((stage, idx) => {
              const isActive = idx === activeIndex;
              return (
                <motion.button
                  key={stage.number}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  onMouseEnter={() => setActiveIndex(idx)}
                  initial={{ opacity: 0, x: 18 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.5, delay: idx * 0.08 }}
                  className={`w-full rounded-2xl border p-6 text-left transition-all duration-300 ${
                    isActive
                      ? 'border-[#C99A35] bg-[#581D2B]/45 shadow-[0_12px_32px_rgba(0,0,0,0.22)]'
                      : 'border-[#F8F3E9]/10 bg-[#F8F3E9]/[0.03] hover:border-[#C99A35]/40 hover:bg-[#F8F3E9]/[0.06]'
                  }`}
                >
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex items-baseline gap-4">
                      <span
                        className={`font-[var(--font-display)] text-2xl transition ${
                          isActive ? 'text-[#DFB963]' : 'text-[#C99A35]/60'
                        }`}
                      >
                        {stage.number}
                      </span>
                      <div>
                        <h4 className="font-[var(--font-serif)] text-2xl text-[#F8F3E9]">
                          {stage.title}
                        </h4>
                        <p className="mt-0.5 text-xs uppercase tracking-[0.2em] text-[#DFB963]/85">
                          {stage.subtitle}
                        </p>
                      </div>
                    </div>
                    <span
                      className={`mt-2 h-2 w-2 rounded-full transition ${
                        isActive ? 'bg-[#DFB963]' : 'bg-[#F8F3E9]/20'
                      }`}
                    />
                  </div>
                  <p className="mt-3.5 text-sm leading-relaxed text-[#F8F3E9]/75">
                    {stage.summary}
                  </p>
                </motion.button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

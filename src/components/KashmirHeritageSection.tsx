import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { MEDIA_ASSETS } from '../config/media';
import { ChinarDivider, MughalCornerFiligree } from './ChinarOrnament';

export const KashmirHeritageSection: React.FC<{ showCta?: boolean }> = ({
  showCta = true,
}) => {
  const motifs = [
    {
      title: 'The Autumn Chinar',
      caption:
        'As saffron blooms across Pampore in late autumn, Kashmir’s Chinar trees turn burnished copper and burgundy—the seasonal twin of our house palette.',
    },
    {
      title: 'Mughal Botanical Geometry',
      caption:
        'Inspired by Kashmir’s terraced gardens and delicate lattice stonework, every KONG POSH crest balances symmetry with botanical grace.',
    },
    {
      title: 'Quiet Natural Abundance',
      caption:
        'Nothing rushed, nothing artificial: sunlit Karewa terraces, crisp mountain air, and crimson stigmas respected at every step.',
    },
  ];

  return (
    <section
      id="kashmir-heritage"
      className="relative overflow-hidden bg-[#F1E9DA] py-20 text-[#29251F] sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        <div className="grid items-center gap-12 lg:grid-cols-12">
          {/* Editorial Arch Imagery */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.75 }}
            className="relative lg:col-span-6"
          >
            <div className="relative overflow-hidden rounded-t-[200px] rounded-b-2xl border border-[#C99A35]/40 bg-[#263D32] p-3 shadow-[0_24px_60px_rgba(41,37,31,0.12)]">
              <div className="overflow-hidden rounded-t-[188px] rounded-b-xl">
                <img
                  src={MEDIA_ASSETS.kashmirChinar}
                  alt="Autumn Chinar branches overlooking terraced Kashmir landscape and misty snow-dusted mountain ridges"
                  loading="lazy"
                  className="aspect-[4/3] w-full object-cover transition duration-700 hover:scale-105"
                />
              </div>
            </div>

            {/* Subtle floating botanical inset */}
            <div className="mt-5 grid grid-cols-2 gap-4 sm:mx-6 sm:-mt-12 sm:relative sm:z-10">
              <div className="rounded-xl border border-[#C99A35]/35 bg-[#F8F3E9] p-4 shadow-lg">
                <p className="text-[10px] uppercase tracking-[0.24em] text-[#A97E24]">
                  Botanical Emblem
                </p>
                <p className="mt-1 font-[var(--font-serif)] text-lg text-[#581D2B]">
                  Crocus sativus & Chinar
                </p>
              </div>
              <div className="rounded-xl border border-[#C99A35]/35 bg-[#263D32] p-4 text-[#F8F3E9] shadow-lg">
                <p className="text-[10px] uppercase tracking-[0.24em] text-[#DFB963]">
                  Valley Origin
                </p>
                <p className="mt-1 font-[var(--font-serif)] text-lg">
                  Kashmir, India
                </p>
              </div>
            </div>
          </motion.div>

          {/* Poetic Copy & Cultural Pillars */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.75, delay: 0.1 }}
            className="lg:col-span-6"
          >
            <p className="text-[11px] font-medium uppercase tracking-[0.32em] text-[#A97E24]">
              Kashmir Heritage
            </p>
            <h2 className="mt-3 font-[var(--font-serif)] text-3xl font-normal leading-[1.15] text-[#29251F] sm:text-4xl lg:text-5xl">
              A Little Piece of Kashmir, In Every Strand.
            </h2>
            <ChinarDivider tone="burgundy" className="mt-5 justify-start" />
            <p className="mt-5 text-base leading-relaxed text-[#544D44] sm:text-lg">
              In Kashmiri culture, saffron—known locally as <span className="italic text-[#581D2B]">Kong</span>—is
              far more than an ingredient. It welcomes honored guests in steaming brass samovars of
              kahwa, marks sacred celebrations, and carries the unmistakable fragrance of autumn
              across the valley.
            </p>

            <div className="mt-8 space-y-4">
              {motifs.map((motif) => (
                <div
                  key={motif.title}
                  className="relative rounded-xl border border-[#C99A35]/25 bg-[#F8F3E9]/85 p-5"
                >
                  <div className="pointer-events-none absolute right-2 top-2">
                    <MughalCornerFiligree position="tr" />
                  </div>
                  <h3 className="font-[var(--font-serif)] text-xl text-[#581D2B]">
                    {motif.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#544D44]">
                    {motif.caption}
                  </p>
                </div>
              ))}
            </div>

            {showCta && (
              <div className="mt-8">
                <Link
                  to="/kashmir"
                  className="inline-flex items-center gap-2 rounded-full bg-[#581D2B] px-7 py-3.5 text-xs font-medium uppercase tracking-[0.2em] text-[#F8F3E9] transition hover:bg-[#3E121D]"
                >
                  Discover Kashmir Heritage
                  <ArrowRight className="h-4 w-4 text-[#DFB963]" />
                </Link>
              </div>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
};

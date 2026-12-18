import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { KashmirHeritageSection } from '../components/KashmirHeritageSection';
import { PageHero } from '../components/PageHero';
import { ChinarDivider } from '../components/ChinarOrnament';
import { SEOHead } from '../components/SEOHead';
import { MEDIA_ASSETS } from '../config/media';

export const KashmirPage: React.FC = () => {
  return (
    <>
      <SEOHead
        title="Kashmir Heritage — KONG POSH | A Little Piece of Kashmir, In Every Strand"
        description="Explore the Chinar leaves, autumn Pampore fields, Mughal botanical motifs, and landscape heritage that inspire KONG POSH."
      />

      <PageHero
        eyebrow="Origin & Culture"
        title="A Little Piece of Kashmir, In Every Strand."
        subtitle="Where amber Chinar canopies meet terraced saffron earth and crisp Himalayan mornings."
        imageSrc={MEDIA_ASSETS.kashmirChinar}
        imageAlt="Autumn Chinar branches framing misty mountain ridges and terraced fields in Kashmir"
      />

      <KashmirHeritageSection showCta={false} />

      {/* Visual Gallery Diptych */}
      <section className="bg-[#263D32] py-20 text-[#F8F3E9] sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-[11px] uppercase tracking-[0.3em] text-[#DFB963]">
              Seasonal Visual Studies
            </p>
            <h2 className="mt-3 font-[var(--font-serif)] text-3xl sm:text-4xl lg:text-5xl">
              Autumn Across the Valley
            </h2>
            <ChinarDivider tone="ivory" className="mt-5" />
          </div>

          <div className="mt-12 grid gap-8 lg:grid-cols-12">
            <figure className="overflow-hidden rounded-2xl border border-[#C99A35]/35 bg-[#1B2C24] lg:col-span-7">
              <img
                src={MEDIA_ASSETS.heroPampore}
                alt="Terraced Pampore saffron fields carpeted in violet blooms at sunrise"
                loading="lazy"
                className="aspect-[16/10] w-full object-cover"
              />
              <figcaption className="p-6">
                <p className="text-[10px] uppercase tracking-[0.24em] text-[#DFB963]">
                  Pampore Plateaus
                </p>
                <p className="mt-1.5 font-[var(--font-serif)] text-2xl">
                  Sunrise Over Violet Terraces
                </p>
                <p className="mt-2 text-sm text-[#F8F3E9]/75">
                  Morning light rolling over high-altitude saffron beds framed by distant snow peaks.
                </p>
              </figcaption>
            </figure>

            <figure className="overflow-hidden rounded-2xl border border-[#C99A35]/35 bg-[#1B2C24] lg:col-span-5">
              <img
                src={MEDIA_ASSETS.saffronBloom}
                alt="Single Crocus sativus blossom revealing crimson saffron threads"
                loading="lazy"
                className="aspect-[3/4] max-h-[420px] w-full object-cover"
              />
              <figcaption className="p-6">
                <p className="text-[10px] uppercase tracking-[0.24em] text-[#DFB963]">
                  Crocus sativus
                </p>
                <p className="mt-1.5 font-[var(--font-serif)] text-2xl">
                  Three Crimson Stigmas
                </p>
                <p className="mt-2 text-sm text-[#F8F3E9]/75">
                  Every blossom reveals three delicate threads, inspiring our house crest and color
                  harmony.
                </p>
              </figcaption>
            </figure>
          </div>

          <div className="mt-12 text-center">
            <Link
              to="/our-saffron"
              className="inline-flex items-center gap-2 rounded-full bg-[#C99A35] px-8 py-3.5 text-xs font-semibold uppercase tracking-[0.2em] text-[#29251F] transition hover:bg-[#DFB963]"
            >
              Bring Kashmir Home
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
};

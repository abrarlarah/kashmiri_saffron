import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowDown, ArrowRight, Sparkles } from 'lucide-react';
import { BUSINESS_CONFIG } from '../config/business';
import { MEDIA_ASSETS } from '../config/media';
import { CURRENCY_CONFIG, PRODUCTS } from '../config/products';
import { BestSellerSpotlight } from '../components/BestSellerSpotlight';
import { ChinarDivider, MughalCornerFiligree } from '../components/ChinarOrnament';
import { ContactConciergeSection } from '../components/ContactConciergeSection';
import { FourStageJourney } from '../components/FourStageJourney';
import { KashmirHeritageSection } from '../components/KashmirHeritageSection';
import { LuxuryGiftShowcase } from '../components/LuxuryGiftShowcase';
import { ProductCard } from '../components/ProductCard';
import { SectionHeading } from '../components/SectionHeading';
import { SEOHead } from '../components/SEOHead';

export const HomePage: React.FC = () => {
  return (
    <>
      <SEOHead
        title="KONG POSH — The Saffron House of Kashmir | A Golden Treasure, Rooted in Kashmir"
        description="Discover the timeless richness of pure Kashmiri saffron from Pampore, presented in luxury glass vessels and royal burgundy gift boxes by KONG POSH."
      />

      {/* 1. CINEMATIC HERO — KASHMIR */}
      <section className="relative flex min-h-screen items-center overflow-hidden bg-[#29251F] pt-24 pb-20 text-[#F8F3E9]">
        {/* Hero Background Photograph with gentle luxury zoom */}
        <motion.div
          initial={{ scale: 1.07, opacity: 0.7 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 1.6, ease: [0.22, 1, 0.36, 1] }}
          className="absolute inset-0"
        >
          <img
            src={MEDIA_ASSETS.heroPampore}
            alt="Golden hour view over Pampore saffron fields in Kashmir with purple crocus flowers, crimson stigmas, and Himalayan peaks"
            className="h-full w-full object-cover object-center"
          />
        </motion.div>

        {/* Rich Editorial Gradients */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#29251F]/85 via-[#29251F]/55 to-[#29251F]/25" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#29251F] via-transparent to-[#29251F]/45" />
        <div className="pointer-events-none absolute inset-6 hidden border border-[#C99A35]/20 sm:block" />

        {/* Subtle Corner Ornamental Filigree */}
        <div className="pointer-events-none absolute left-7 top-24 hidden sm:block">
          <MughalCornerFiligree position="tl" />
        </div>
        <div className="pointer-events-none absolute bottom-7 right-7 hidden sm:block">
          <MughalCornerFiligree position="br" />
        </div>

        <div className="relative mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-10">
          <div className="max-w-3xl">
            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.1 }}
              className="text-[11px] font-medium uppercase tracking-[0.34em] text-[#DFB963]"
            >
              {BUSINESS_CONFIG.brandName} · {BUSINESS_CONFIG.brandDescriptor}
            </motion.p>

            <motion.h1
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.85, delay: 0.22 }}
              className="mt-5 font-[var(--font-serif)] text-4xl font-normal leading-[1.06] text-[#F8F3E9] sm:text-6xl lg:text-7xl"
            >
              A Golden Treasure,{' '}
              <span className="italic text-[#DFB963]">Rooted in Kashmir.</span>
            </motion.h1>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.35 }}
            >
              <ChinarDivider tone="ivory" className="mt-6 justify-start" />
            </motion.div>

            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.42 }}
              className="mt-6 max-w-xl text-base leading-relaxed text-[#F8F3E9]/88 sm:text-lg"
            >
              Discover the timeless richness of Kashmiri saffron, carefully selected from the heart
              of Kashmir.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.55 }}
              className="mt-9 flex flex-wrap items-center gap-4"
            >
              <Link
                to="/our-saffron"
                className="inline-flex items-center gap-2.5 rounded-full bg-[#C99A35] px-8 py-4 text-xs font-semibold uppercase tracking-[0.22em] text-[#29251F] shadow-lg transition duration-300 hover:bg-[#DFB963]"
              >
                Explore Our Saffron
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                to="/our-story"
                className="inline-flex items-center gap-2.5 rounded-full border border-[#F8F3E9]/45 bg-[#29251F]/35 px-8 py-4 text-xs font-medium uppercase tracking-[0.22em] text-[#F8F3E9] backdrop-blur-sm transition duration-300 hover:border-[#DFB963] hover:bg-[#581D2B]/70"
              >
                Discover Our Story
              </Link>
            </motion.div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <a
          href="#heritage"
          aria-label="Scroll to Our Heritage"
          className="absolute bottom-7 left-1/2 flex -translate-x-1/2 flex-col items-center gap-1.5 text-[10px] uppercase tracking-[0.28em] text-[#DFB963]/85 transition hover:text-[#F8F3E9]"
        >
          <span>Scroll</span>
          <motion.span
            animate={{ y: [0, 5, 0] }}
            transition={{ repeat: Infinity, duration: 2, ease: 'easeInOut' }}
          >
            <ArrowDown className="h-4 w-4" />
          </motion.span>
        </a>
      </section>

      {/* 2. OUR HERITAGE — STORYTELLING SECTION */}
      <section
        id="heritage"
        className="relative bg-[#F8F3E9] py-20 text-[#29251F] sm:py-28"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
          <div className="grid items-center gap-12 lg:grid-cols-12">
            {/* Editorial Visual Collage */}
            <motion.div
              initial={{ opacity: 0, y: 26 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.75 }}
              className="grid gap-5 sm:grid-cols-12 lg:col-span-6"
            >
              <div className="overflow-hidden rounded-t-[180px] rounded-b-2xl border border-[#C99A35]/35 bg-[#F1E9DA] p-2.5 sm:col-span-7">
                <div className="overflow-hidden rounded-t-[170px] rounded-b-xl">
                  <img
                    src={MEDIA_ASSETS.heritageHarvest}
                    alt="Hand-harvested violet saffron crocus flowers inside a woven Kashmiri willow basket in Pampore"
                    loading="lazy"
                    className="aspect-[3/4] w-full object-cover transition duration-700 hover:scale-105"
                  />
                </div>
              </div>

              <div className="flex flex-col justify-end gap-5 sm:col-span-5">
                <div className="overflow-hidden rounded-2xl border border-[#C99A35]/30 bg-[#29251F]">
                  <img
                    src={MEDIA_ASSETS.saffronMacro}
                    alt="Pure deep-crimson Kashmiri saffron stigmas arranged in a hammered antique brass vessel"
                    loading="lazy"
                    className="aspect-[4/3] w-full object-cover transition duration-700 hover:scale-105"
                  />
                </div>
                <div className="rounded-2xl border border-[#C99A35]/30 bg-[#F1E9DA] p-5">
                  <p className="text-[10px] font-medium uppercase tracking-[0.26em] text-[#A97E24]">
                    Origin & Reverence
                  </p>
                  <p className="mt-2 font-[var(--font-serif)] text-xl leading-snug text-[#581D2B]">
                    Known in Kashmir as “Kong”, every crimson stigma is gathered by hand during the
                    fleeting autumn bloom.
                  </p>
                </div>
              </div>
            </motion.div>

            {/* Storytelling Copy */}
            <motion.div
              initial={{ opacity: 0, y: 26 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.75, delay: 0.1 }}
              className="lg:col-span-6"
            >
              <p className="text-[11px] font-medium uppercase tracking-[0.32em] text-[#A97E24]">
                Our Heritage
              </p>
              <h2 className="mt-3 font-[var(--font-serif)] text-3xl font-normal leading-[1.15] text-[#29251F] sm:text-4xl lg:text-5xl">
                Rooted in Kashmir. Crafted by Nature.
              </h2>
              <ChinarDivider tone="burgundy" className="mt-5 justify-start" />

              <div className="mt-6 space-y-4 text-base leading-relaxed text-[#544D44] sm:text-lg">
                <p>
                  For centuries, the alluvial plateaus surrounding Pampore in Kashmir have cradled
                  one of the world’s most prized botanical treasures. Each autumn, beneath crisp
                  mountain skies and golden light, fields turn violet with delicate{' '}
                  <span className="italic text-[#581D2B]">Crocus sativus</span> blooms.
                </p>
                <p>
                  Inside every blossom lie three vivid crimson stigmas—never hastened by machines,
                  always gathered gently by hand at daybreak. At <strong className="font-medium text-[#29251F]">KONG POSH</strong>,
                  we honor that quiet cadence by presenting pure Kashmiri saffron in sealed crystal
                  jars and heirloom burgundy packaging worthy of its origin.
                </p>
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <Link
                  to="/our-story"
                  className="inline-flex items-center gap-2 rounded-full bg-[#581D2B] px-7 py-3.5 text-xs font-medium uppercase tracking-[0.2em] text-[#F8F3E9] transition hover:bg-[#3E121D]"
                >
                  Read Our Full Story
                  <ArrowRight className="h-4 w-4 text-[#DFB963]" />
                </Link>
                <Link
                  to="/kashmir"
                  className="inline-flex items-center gap-2 rounded-full border border-[#581D2B]/30 px-6 py-3.5 text-xs font-medium uppercase tracking-[0.18em] text-[#581D2B] transition hover:border-[#581D2B] hover:bg-[#581D2B]/5"
                >
                  Explore Kashmir Heritage
                </Link>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 3. OUR PRODUCT COLLECTION */}
      <section
        id="collection"
        className="relative border-y border-[#C99A35]/20 bg-[#F1E9DA] py-20 text-[#29251F] sm:py-28"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
          <SectionHeading
            eyebrow="Our Product Collection"
            title="Curated Saffron & Keepsake Vessels"
            subtitle="Pure Kashmiri saffron threads weighed with care and sealed in crystal glass apothecary jars and burgundy presentation boxes."
          />

          <BestSellerSpotlight />

          <div className="mt-12 grid gap-7 sm:grid-cols-2 lg:grid-cols-4">
            {PRODUCTS.map((product, index) => (
              <ProductCard key={product.id} product={product} index={index} />
            ))}
          </div>

          <div className="mt-10 flex flex-col items-center justify-between gap-4 rounded-2xl border border-[#C99A35]/30 bg-[#F8F3E9] px-6 py-5 text-center sm:flex-row sm:text-left">
            <div className="flex items-center gap-3 text-sm text-[#544D44]">
              <Sparkles className="h-4 w-4 shrink-0 text-[#A97E24]" />
              <span>{CURRENCY_CONFIG.pricingNote}</span>
            </div>
            <Link
              to="/our-saffron"
              className="inline-flex shrink-0 items-center gap-2 rounded-full bg-[#581D2B] px-6 py-2.5 text-[11px] font-medium uppercase tracking-[0.2em] text-[#F8F3E9] transition hover:bg-[#3E121D]"
            >
              View Full Catalogue
              <ArrowRight className="h-3.5 w-3.5 text-[#DFB963]" />
            </Link>
          </div>
        </div>
      </section>

      {/* 4. LUXURY GIFT COLLECTION */}
      <LuxuryGiftShowcase />

      {/* 5. FROM THE FIELDS TO YOUR HOME */}
      <FourStageJourney />

      {/* 6. KASHMIR HERITAGE */}
      <KashmirHeritageSection />

      {/* 7. ORDERING, CONCIERGE & ENQUIRIES */}
      <ContactConciergeSection compact />
    </>
  );
};

import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { FourStageJourney } from '../components/FourStageJourney';
import { PageHero } from '../components/PageHero';
import { ChinarDivider } from '../components/ChinarOrnament';
import { DualWhatsAppButtons } from '../components/DualWhatsAppButtons';
import { SEOHead } from '../components/SEOHead';
import { MEDIA_ASSETS } from '../config/media';
import { buildGeneralWhatsAppMessage } from '../utils/whatsapp';

export const OurStoryPage: React.FC = () => {
  const whatsappMessage = buildGeneralWhatsAppMessage();

  const rituals = [
    {
      title: 'Warm Infusion Before Cooking',
      detail:
        'Steep a few crimson threads in warm water or warm milk for 15–20 minutes prior to adding them to rice, breads, or sweets so both aroma and amber colour unfold evenly.',
    },
    {
      title: 'Kashmiri Kahwa Hospitality',
      detail:
        'Add two or three threads to gently brewed green tea with cardamom and crushed almonds for the quintessential welcome served across Kashmiri homes.',
    },
    {
      title: 'Thoughtful Preservation',
      detail:
        'Keep your crystal saffron jar tightly capped away from kitchen steam and direct daylight to preserve its volatile fragrance across seasons.',
    },
  ];

  return (
    <>
      <SEOHead
        title="Our Story — KONG POSH | Rooted in Kashmir. Crafted by Nature."
        description="Discover the story behind KONG POSH — The Saffron House of Kashmir, our reverence for Pampore’s autumn saffron harvest, and our luxury presentation."
      />

      <PageHero
        eyebrow="Our Story & Philosophy"
        title="Rooted in Kashmir. Crafted by Nature."
        subtitle="A celebration of Pampore’s autumn crocus harvest, patient hand selection, and quiet luxury rooted in Kashmiri hospitality."
        imageSrc={MEDIA_ASSETS.heritageHarvest}
        imageAlt="Woven willow basket filled with freshly harvested Kashmiri saffron flowers in Pampore"
      />

      {/* Editorial Story Body */}
      <section className="bg-[#F8F3E9] py-20 text-[#29251F] sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
          <div className="grid items-center gap-12 lg:grid-cols-12">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.7 }}
              className="lg:col-span-6"
            >
              <p className="text-[11px] font-medium uppercase tracking-[0.3em] text-[#A97E24]">
                The House of Kong Posh
              </p>
              <h2 className="mt-3 font-[var(--font-serif)] text-3xl leading-[1.15] sm:text-4xl lg:text-5xl">
                Named for the Blossom Itself
              </h2>
              <ChinarDivider tone="burgundy" className="mt-5 justify-start" />

              <div className="mt-6 space-y-5 text-base leading-relaxed text-[#544D44] sm:text-lg">
                <p>
                  In the Kashmiri tongue, <span className="italic text-[#581D2B]">Kong Posh</span> evokes the
                  saffron flower—an emblem of autumn beauty, warmth, and generosity across the valley.
                </p>
                <p>
                  Unlike ordinary spices gathered year-round, Kashmiri saffron awaits one fleeting
                  window in late autumn. Across Pampore’s elevated Karewa lands, violet petals open
                  briefly against crisp mountain air, each blossom offering only three fragile crimson
                  stigmas.
                </p>
                <p>
                  Our house exists to treat those strands with the reverence they deserve: selected
                  cleanly, kept whole, and enclosed in crystal glass and royal burgundy keepsake boxes
                  rather than disposable packets.
                </p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.7, delay: 0.1 }}
              className="grid gap-5 sm:grid-cols-2 lg:col-span-6"
            >
              <div className="overflow-hidden rounded-2xl border border-[#C99A35]/30 bg-[#F1E9DA]">
                <img
                  src={MEDIA_ASSETS.saffronBloom}
                  alt="Purple Kashmiri Crocus sativus blossom with vivid red stigmas"
                  loading="lazy"
                  className="aspect-[3/4] h-full w-full object-cover"
                />
              </div>
              <div className="overflow-hidden rounded-2xl border border-[#C99A35]/30 bg-[#29251F]">
                <img
                  src={MEDIA_ASSETS.saffronMacro}
                  alt="Pure red Kashmiri saffron stigmas inside a hammered brass vessel"
                  loading="lazy"
                  className="aspect-[3/4] h-full w-full object-cover"
                />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Four Stage Journey */}
      <FourStageJourney />

      {/* Culinary & Hospitality Rituals */}
      <section className="bg-[#F1E9DA] py-20 text-[#29251F] sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-[11px] font-medium uppercase tracking-[0.3em] text-[#A97E24]">
              Care & Infusion
            </p>
            <h2 className="mt-3 font-[var(--font-serif)] text-3xl sm:text-4xl">
              Honoring Every Strand at Home
            </h2>
            <ChinarDivider tone="gold" className="mt-5" />
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {rituals.map((item) => (
              <div
                key={item.title}
                className="rounded-2xl border border-[#C99A35]/30 bg-[#F8F3E9] p-7"
              >
                <h3 className="font-[var(--font-serif)] text-2xl text-[#581D2B]">
                  {item.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#544D44]">
                  {item.detail}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-12 flex flex-col items-center gap-4">
            <Link
              to="/our-saffron"
              className="inline-flex items-center gap-2 rounded-full bg-[#581D2B] px-7 py-3.5 text-xs font-medium uppercase tracking-[0.2em] text-[#F8F3E9] transition hover:bg-[#3E121D]"
            >
              Explore Our Saffron
              <ArrowRight className="h-4 w-4 text-[#DFB963]" />
            </Link>
            <DualWhatsAppButtons
              message={whatsappMessage}
              labelPrefix="Speak With Us on WhatsApp"
              modalTitle="Chat on WhatsApp"
              layout="row"
            />
          </div>
        </div>
      </section>
    </>
  );
};

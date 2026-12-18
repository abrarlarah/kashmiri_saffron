import React from 'react';
import { Link } from 'react-router-dom';
import { Facebook, Instagram, Mail, MapPin, Phone } from 'lucide-react';
import { BrandLogo } from './BrandLogo';
import { WhatsAppSign } from './WhatsAppSign';
import { ChinarWatermarkPattern } from './ChinarOrnament';
import { BUSINESS_CONFIG, PHONE_LINES } from '../config/business';
import { useWhatsAppModal } from '../context/WhatsAppContext';
import { buildGeneralWhatsAppMessage, buildWhatsAppUrl } from '../utils/whatsapp';

export const Footer: React.FC = () => {
  const generalMessage = buildGeneralWhatsAppMessage();
  const { openWhatsAppModal } = useWhatsAppModal();

  return (
    <footer className="relative overflow-hidden bg-[#581D2B] text-[#F8F3E9]">
      {/* Subtle Chinar-inspired background motif */}
      <ChinarWatermarkPattern className="absolute -right-24 -top-24 h-[440px] w-[440px] opacity-60" />
      <ChinarWatermarkPattern className="absolute -bottom-32 -left-24 h-[380px] w-[380px] opacity-40" />

      <div className="relative mx-auto max-w-7xl px-4 pb-10 pt-16 sm:px-6 lg:px-10 lg:pt-20">
        {/* Top border accent */}
        <div className="grid gap-12 border-b border-[#C99A35]/25 pb-14 lg:grid-cols-12">
          {/* Brand Column */}
          <div className="lg:col-span-4">
            <BrandLogo variant="light" />
            <p className="mt-5 font-[var(--font-serif)] text-xl italic text-[#DFB963]">
              “{BUSINESS_CONFIG.tagline}”
            </p>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-[#F8F3E9]/75">
              Presenting authentic Kashmiri saffron from Pampore in heritage glass vessels and
              bespoke burgundy-and-gold keepsake packaging.
            </p>

            {/* Social Links */}
            <div className="mt-6 flex items-center gap-3">
              <a
                href={BUSINESS_CONFIG.social.instagram.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="KONG POSH on Instagram"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#C99A35]/35 text-[#F8F3E9] transition hover:border-[#DFB963] hover:bg-[#C99A35] hover:text-[#29251F]"
              >
                <Instagram className="h-4 w-4" />
              </a>
              <a
                href={BUSINESS_CONFIG.social.facebook.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="KONG POSH on Facebook"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#C99A35]/35 text-[#F8F3E9] transition hover:border-[#DFB963] hover:bg-[#C99A35] hover:text-[#29251F]"
              >
                <Facebook className="h-4 w-4" />
              </a>
              <button
                type="button"
                onClick={() =>
                  openWhatsAppModal({
                    title: 'Chat on WhatsApp',
                    subtitle: 'Both official KONG POSH lines are available on WhatsApp.',
                    message: generalMessage,
                  })
                }
                aria-label="KONG POSH on WhatsApp"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#C99A35]/35 text-[#F8F3E9] transition hover:border-[#DFB963] hover:bg-[#263D32]"
              >
                <WhatsAppSign className="h-4 w-4" />
              </button>
            </div>
          </div>

          {/* Navigation Column */}
          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:col-span-8">
            <div>
              <p className="text-[11px] font-medium uppercase tracking-[0.28em] text-[#DFB963]">
                Explore
              </p>
              <ul className="mt-4 space-y-2.5 text-sm text-[#F8F3E9]/80">
                <li>
                  <Link to="/" className="transition hover:text-[#DFB963]">
                    Home
                  </Link>
                </li>
                <li>
                  <Link to="/our-story" className="transition hover:text-[#DFB963]">
                    Our Story
                  </Link>
                </li>
                <li>
                  <Link to="/our-saffron" className="transition hover:text-[#DFB963]">
                    Our Saffron
                  </Link>
                </li>
                <li>
                  <Link to="/gift-collection" className="transition hover:text-[#DFB963]">
                    Gift Collection
                  </Link>
                </li>
                <li>
                  <Link to="/kashmir" className="transition hover:text-[#DFB963]">
                    Kashmir Heritage
                  </Link>
                </li>
                <li>
                  <Link to="/contact" className="transition hover:text-[#DFB963]">
                    Contact & Enquiries
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <p className="text-[11px] font-medium uppercase tracking-[0.28em] text-[#DFB963]">
                Collection
              </p>
              <ul className="mt-4 space-y-2.5 text-sm text-[#F8F3E9]/80">
                <li>
                  <Link
                    to="/saffron/premium-kashmiri-saffron-1g"
                    className="transition hover:text-[#DFB963]"
                  >
                    Kashmiri Saffron — 1 Gram
                  </Link>
                </li>
                <li>
                  <Link
                    to="/saffron/premium-kashmiri-saffron-2g"
                    className="transition hover:text-[#DFB963]"
                  >
                    Kashmiri Saffron — 2 Grams
                  </Link>
                </li>
                <li>
                  <Link
                    to="/saffron/premium-kashmiri-saffron-5g"
                    className="transition hover:text-[#DFB963]"
                  >
                    Kashmiri Saffron — 5 Grams
                  </Link>
                </li>
                <li>
                  <Link
                    to="/saffron/kong-posh-luxury-gift-box"
                    className="transition hover:text-[#DFB963]"
                  >
                    KONG POSH Luxury Gift Box
                  </Link>
                </li>
              </ul>
            </div>

            <div className="col-span-2 sm:col-span-1">
              <p className="text-[11px] font-medium uppercase tracking-[0.28em] text-[#DFB963]">
                Kashmir House
              </p>
              <ul className="mt-4 space-y-3 text-sm text-[#F8F3E9]/80">
                <li className="flex items-start gap-2.5">
                  <Phone className="mt-0.5 h-4 w-4 shrink-0 text-[#C99A35]" />
                  <div className="space-y-1">
                    <a
                      href={BUSINESS_CONFIG.phones.primary.telHref}
                      className="block transition hover:text-[#DFB963]"
                    >
                      {BUSINESS_CONFIG.phones.primary.display}
                    </a>
                    <a
                      href={BUSINESS_CONFIG.phones.secondary.telHref}
                      className="block transition hover:text-[#DFB963]"
                    >
                      {BUSINESS_CONFIG.phones.secondary.display}
                    </a>
                  </div>
                </li>
                <li className="flex items-start gap-2.5">
                  <WhatsAppSign className="mt-0.5 h-4 w-4 shrink-0 text-[#C99A35]" />
                  <div className="space-y-1">
                    {PHONE_LINES.map((line) => (
                      <a
                        key={line.rawDigits}
                        href={buildWhatsAppUrl(generalMessage, line)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="block transition hover:text-[#DFB963]"
                      >
                        WhatsApp · {line.shortTitle}
                      </a>
                    ))}
                  </div>
                </li>
                <li className="flex items-start gap-2.5">
                  <Mail className="mt-0.5 h-4 w-4 shrink-0 text-[#C99A35]" />
                  <a
                    href={`mailto:${BUSINESS_CONFIG.email}`}
                    className="break-all transition hover:text-[#DFB963]"
                  >
                    {BUSINESS_CONFIG.email}
                  </a>
                </li>
                <li className="flex items-start gap-2.5">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#C99A35]" />
                  <span>{BUSINESS_CONFIG.location.fullAddress}</span>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Bottom Copyright Row */}
        <div className="mt-8 flex flex-col items-center justify-between gap-3 text-xs text-[#F8F3E9]/60 sm:flex-row">
          <p>
            © {new Date().getFullYear()} {BUSINESS_CONFIG.brandName} — {BUSINESS_CONFIG.brandDescriptor}.
          </p>
          <p className="tracking-[0.15em] uppercase text-[#DFB963]/80">
            Rooted in Kashmir
          </p>
        </div>
      </div>
    </footer>
  );
};

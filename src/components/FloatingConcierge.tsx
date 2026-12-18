import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { X } from 'lucide-react';
import { PHONE_LINES } from '../config/business';
import { buildGeneralWhatsAppMessage, buildWhatsAppUrl } from '../utils/whatsapp';
import { WhatsAppSign } from './WhatsAppSign';

export const WhatsAppIcon: React.FC<{ className?: string }> = ({
  className = 'w-5 h-5',
}) => <WhatsAppSign className={className} />;

export const FloatingConcierge: React.FC = () => {
  const [open, setOpen] = useState(false);
  const message = buildGeneralWhatsAppMessage();

  return (
    <div className="fixed bottom-5 right-5 z-40 flex flex-col items-end gap-3 sm:bottom-7 sm:right-7">
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 12, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.96 }}
            transition={{ duration: 0.22 }}
            className="w-72 rounded-2xl border border-[#C99A35]/45 bg-[#F8F3E9] p-4 text-[#29251F] shadow-2xl"
          >
            <div className="flex items-center justify-between border-b border-[#C99A35]/20 pb-2.5">
              <div>
                <p className="text-[10px] font-medium uppercase tracking-[0.24em] text-[#A97E24]">
                  WhatsApp Concierge
                </p>
                <p className="font-[var(--font-serif)] text-lg text-[#581D2B]">
                  Choose a Kashmir Line
                </p>
              </div>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close WhatsApp concierge menu"
                className="flex h-7 w-7 items-center justify-center rounded-full border border-[#29251F]/15 text-[#29251F]"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            </div>

            <div className="mt-3 space-y-2">
              {PHONE_LINES.map((line) => (
                <a
                  key={line.rawDigits}
                  href={buildWhatsAppUrl(message, line)}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setOpen(false)}
                  aria-label={`Chat on WhatsApp ${line.shortTitle} (${line.display})`}
                  className="flex items-center gap-3 rounded-xl bg-[#263D32] px-3.5 py-2.5 text-[#F8F3E9] transition hover:bg-[#581D2B]"
                >
                  <WhatsAppSign className="h-4 w-4 shrink-0 text-[#25D366]" />
                  <div>
                    <span className="block text-xs font-semibold">WhatsApp · {line.shortTitle}</span>
                    <span className="block text-[10px] text-[#DFB963]">{line.label}</span>
                  </div>
                </a>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-expanded={open}
        aria-label="Open KONG POSH WhatsApp ordering options"
        className="group flex items-center gap-3 rounded-full border border-[#C99A35]/60 bg-[#263D32] px-4 py-3 text-[#F8F3E9] shadow-[0_14px_34px_rgba(25,20,15,0.28)] transition-all duration-300 hover:-translate-y-0.5 hover:border-[#DFB963] hover:bg-[#581D2B]"
      >
        <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#C99A35] text-[#29251F] transition-transform duration-300 group-hover:scale-105">
          {open ? <X className="h-4 w-4" strokeWidth={2} /> : <WhatsAppSign className="h-4 w-4" />}
        </span>
        <span className="hidden pr-1 text-left sm:block">
          <span className="block text-[10px] uppercase tracking-[0.22em] text-[#DFB963]">
            WhatsApp Desk
          </span>
          <span className="block text-xs font-medium tracking-wide text-[#F8F3E9]">
            Order & Concierge
          </span>
        </span>
      </button>
    </div>
  );
};

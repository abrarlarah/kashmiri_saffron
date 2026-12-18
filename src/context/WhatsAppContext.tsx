import React, { createContext, useContext, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Mail, X } from 'lucide-react';
import { BUSINESS_CONFIG, PHONE_LINES } from '../config/business';
import { buildWhatsAppUrl } from '../utils/whatsapp';
import { WhatsAppSign } from '../components/WhatsAppSign';

interface WhatsAppPromptOptions {
  title: string;
  subtitle?: string;
  message: string;
  emailHref?: string;
}

interface WhatsAppContextValue {
  openWhatsAppModal: (options: WhatsAppPromptOptions) => void;
  closeWhatsAppModal: () => void;
}

const WhatsAppContext = createContext<WhatsAppContextValue | null>(null);

export const WhatsAppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [prompt, setPrompt] = useState<WhatsAppPromptOptions | null>(null);

  return (
    <WhatsAppContext.Provider
      value={{
        openWhatsAppModal: (options) => setPrompt(options),
        closeWhatsAppModal: () => setPrompt(null),
      }}
    >
      {children}

      <AnimatePresence>
        {prompt && (
          <div className="fixed inset-0 z-[70] flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setPrompt(null)}
              className="fixed inset-0 bg-[#29251F]/65 backdrop-blur-sm"
            />
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-label={prompt.title}
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              transition={{ duration: 0.25 }}
              className="relative z-10 w-full max-w-md rounded-2xl border border-[#C99A35]/40 bg-[#F8F3E9] p-6 text-[#29251F] shadow-2xl sm:p-7"
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-[10.5px] font-medium uppercase tracking-[0.26em] text-[#A97E24]">
                    WhatsApp Order Desk
                  </p>
                  <h3 className="mt-1 font-[var(--font-serif)] text-2xl text-[#581D2B]">
                    {prompt.title}
                  </h3>
                  {prompt.subtitle && (
                    <p className="mt-1 text-xs text-[#544D44]">{prompt.subtitle}</p>
                  )}
                </div>
                <button
                  type="button"
                  onClick={() => setPrompt(null)}
                  aria-label="Close WhatsApp options"
                  className="flex h-8 w-8 items-center justify-center rounded-full border border-[#29251F]/15 text-[#29251F] hover:border-[#581D2B] hover:text-[#581D2B]"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="mt-4 rounded-xl border border-[#C99A35]/25 bg-[#F1E9DA] p-3.5">
                <p className="text-[10px] uppercase tracking-[0.2em] text-[#544D44]">
                  Pre-filled Message Preview
                </p>
                <pre className="mt-1.5 max-h-32 overflow-y-auto whitespace-pre-wrap font-[var(--font-sans)] text-xs leading-relaxed text-[#29251F]">
                  {prompt.message}
                </pre>
              </div>

              <p className="mt-5 text-[11px] font-medium uppercase tracking-[0.2em] text-[#544D44]">
                Choose a WhatsApp number to chat
              </p>
              <div className="mt-2.5 space-y-2.5">
                {PHONE_LINES.map((line) => (
                  <a
                    key={line.rawDigits}
                    href={buildWhatsAppUrl(prompt.message, line)}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => setPrompt(null)}
                    className="flex w-full items-center justify-between gap-3 rounded-xl bg-[#263D32] px-4 py-3.5 text-[#F8F3E9] transition hover:bg-[#581D2B]"
                  >
                    <div className="flex items-center gap-3">
                      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#C99A35] text-[#29251F]">
                        <WhatsAppSign className="h-4 w-4" />
                      </span>
                      <div className="text-left">
                        <span className="block text-xs font-semibold tracking-wide text-[#F8F3E9]">
                          WhatsApp · {line.shortTitle} ({line.display})
                        </span>
                        <span className="block text-[10.5px] text-[#DFB963]">
                          {line.label}
                        </span>
                      </div>
                    </div>
                  </a>
                ))}
              </div>

              {prompt.emailHref && (
                <div className="mt-4 border-t border-[#C99A35]/25 pt-4">
                  <a
                    href={prompt.emailHref}
                    onClick={() => setPrompt(null)}
                    className="flex w-full items-center justify-center gap-2 rounded-xl border border-[#581D2B]/30 bg-white/75 px-4 py-3 text-xs font-medium uppercase tracking-[0.16em] text-[#581D2B] transition hover:bg-[#581D2B] hover:text-[#F8F3E9]"
                  >
                    <Mail className="h-4 w-4" />
                    Order by Email · {BUSINESS_CONFIG.email}
                  </a>
                </div>
              )}
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </WhatsAppContext.Provider>
  );
};

export function useWhatsAppModal(): WhatsAppContextValue {
  const ctx = useContext(WhatsAppContext);
  if (!ctx) {
    throw new Error('useWhatsAppModal must be used within a WhatsAppProvider');
  }
  return ctx;
}

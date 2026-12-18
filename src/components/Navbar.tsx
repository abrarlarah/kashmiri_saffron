import React, { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, Phone, ShoppingBag, X } from 'lucide-react';
import { BrandLogo } from './BrandLogo';
import { WhatsAppSign } from './WhatsAppSign';
import { BUSINESS_CONFIG } from '../config/business';
import { useCart } from '../context/CartContext';
import { useWhatsAppModal } from '../context/WhatsAppContext';
import { buildGeneralWhatsAppMessage } from '../utils/whatsapp';

const NAV_LINKS = [
  { label: 'Home', to: '/' },
  { label: 'Our Story', to: '/our-story' },
  { label: 'Our Saffron', to: '/our-saffron' },
  { label: 'Gift Collection', to: '/gift-collection' },
  { label: 'Kashmir', to: '/kashmir' },
  { label: 'Contact', to: '/contact' },
];

export const Navbar: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { pathname } = useLocation();
  const { totalQuantity, openCart } = useCart();
  const { openWhatsAppModal } = useWhatsAppModal();

  // Product detail pages start with an ivory background header, so keep header dark-text there
  const isLightTopPage = pathname.startsWith('/saffron/');
  const useSolidSurface = scrolled || isLightTopPage;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  const generalMessage = buildGeneralWhatsAppMessage();

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
          useSolidSurface
            ? 'border-b border-[#C99A35]/20 bg-[#F8F3E9]/95 py-3 shadow-[0_8px_30px_rgba(41,37,31,0.06)] backdrop-blur-md'
            : 'bg-gradient-to-b from-[#29251F]/70 via-[#29251F]/30 to-transparent py-5'
        }`}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-10">
          {/* Brand Logo */}
          <Link
            to="/"
            aria-label="KONG POSH — Home"
            className="focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C99A35] rounded"
          >
            <BrandLogo variant={useSolidSurface ? 'dark' : 'light'} compact />
          </Link>

          {/* Desktop Navigation */}
          <nav aria-label="Primary Navigation" className="hidden items-center gap-7 lg:flex">
            {NAV_LINKS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                className={({ isActive }) =>
                  `relative py-1 text-[11.5px] font-medium uppercase tracking-[0.2em] transition-colors duration-300 ${
                    useSolidSurface
                      ? isActive
                        ? 'text-[#581D2B]'
                        : 'text-[#29251F]/80 hover:text-[#581D2B]'
                      : isActive
                        ? 'text-[#DFB963]'
                        : 'text-[#F8F3E9]/90 hover:text-[#DFB963]'
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    <span>{item.label}</span>
                    {isActive && (
                      <motion.span
                        layoutId="navbar-active-underline"
                        className={`absolute inset-x-0 -bottom-1 h-[1.5px] ${
                          useSolidSurface ? 'bg-[#C99A35]' : 'bg-[#DFB963]'
                        }`}
                      />
                    )}
                  </>
                )}
              </NavLink>
            ))}
          </nav>

          {/* Right Actions */}
          <div className="flex items-center gap-2 sm:gap-3">
            {/* Cart / Selection Bag */}
            <button
              type="button"
              onClick={openCart}
              aria-label={`Open selection bag (${totalQuantity} items)`}
              className={`relative flex h-10 w-10 items-center justify-center rounded-full border transition duration-300 ${
                useSolidSurface
                  ? 'border-[#29251F]/15 text-[#29251F] hover:border-[#581D2B] hover:text-[#581D2B]'
                  : 'border-[#F8F3E9]/30 text-[#F8F3E9] hover:border-[#DFB963] hover:text-[#DFB963]'
              }`}
            >
              <ShoppingBag className="h-4 w-4" />
              {totalQuantity > 0 && (
                <span className="absolute -right-1 -top-1 flex h-4 min-w-4 items-center justify-center rounded-full bg-[#581D2B] px-1 text-[10px] font-semibold text-[#F8F3E9] ring-2 ring-[#F8F3E9]">
                  {totalQuantity}
                </span>
              )}
            </button>

            {/* WhatsApp Ordering Icon */}
            <button
              type="button"
              onClick={() =>
                openWhatsAppModal({
                  title: 'Chat on WhatsApp',
                  subtitle: 'Select either Kashmir order desk line below.',
                  message: generalMessage,
                })
              }
              aria-label="Order via WhatsApp"
              title="Order on WhatsApp"
              className={`flex h-10 w-10 items-center justify-center rounded-full border transition duration-300 ${
                useSolidSurface
                  ? 'border-[#263D32]/25 bg-[#263D32]/5 text-[#263D32] hover:bg-[#263D32] hover:text-[#F8F3E9]'
                  : 'border-[#DFB963]/45 bg-[#263D32]/60 text-[#DFB963] hover:bg-[#263D32] hover:text-[#F8F3E9]'
              }`}
            >
              <WhatsAppSign className="h-4 w-4" />
            </button>

            {/* Order Now CTA */}
            <Link
              to="/our-saffron"
              className={`hidden rounded-full px-5 py-2.5 text-[11px] font-medium uppercase tracking-[0.2em] transition duration-300 sm:inline-flex items-center ${
                useSolidSurface
                  ? 'bg-[#581D2B] text-[#F8F3E9] hover:bg-[#3E121D]'
                  : 'border border-[#DFB963]/70 bg-[#581D2B]/90 text-[#F8F3E9] hover:bg-[#C99A35] hover:text-[#29251F] hover:border-[#C99A35]'
              }`}
            >
              Order Now
            </Link>

            {/* Mobile Menu Toggle */}
            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open menu"
              aria-expanded={mobileOpen}
              className={`flex h-10 w-10 items-center justify-center rounded-full border lg:hidden ${
                useSolidSurface
                  ? 'border-[#29251F]/15 text-[#29251F]'
                  : 'border-[#F8F3E9]/30 text-[#F8F3E9]'
              }`}
            >
              <Menu className="h-5 w-5" />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-[#29251F]/65 backdrop-blur-sm lg:hidden"
          >
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 28, stiffness: 260 }}
              className="ml-auto flex h-full w-[86%] max-w-sm flex-col justify-between bg-[#581D2B] p-6 text-[#F8F3E9] shadow-2xl"
            >
              <div>
                <div className="flex items-center justify-between border-b border-[#C99A35]/25 pb-5">
                  <BrandLogo variant="light" compact />
                  <button
                    type="button"
                    onClick={() => setMobileOpen(false)}
                    aria-label="Close navigation menu"
                    className="flex h-9 w-9 items-center justify-center rounded-full border border-[#F8F3E9]/25 text-[#F8F3E9]"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>

                <nav aria-label="Mobile Navigation" className="mt-7 flex flex-col gap-1">
                  {NAV_LINKS.map((item) => (
                    <NavLink
                      key={item.to}
                      to={item.to}
                      end={item.to === '/'}
                      className={({ isActive }) =>
                        `rounded-xl px-4 py-3.5 font-[var(--font-serif)] text-2xl transition ${
                          isActive
                            ? 'bg-[#F8F3E9]/10 text-[#DFB963]'
                            : 'text-[#F8F3E9]/90 hover:bg-[#F8F3E9]/5 hover:text-[#DFB963]'
                        }`
                      }
                    >
                      {item.label}
                    </NavLink>
                  ))}
                </nav>
              </div>

              <div className="border-t border-[#C99A35]/25 pt-5 space-y-3">
                <p className="text-[10px] uppercase tracking-[0.26em] text-[#DFB963]">
                  Direct Kashmir Concierge
                </p>
                <div className="flex flex-col gap-2 text-xs text-[#F8F3E9]/85">
                  <a
                    href={BUSINESS_CONFIG.phones.primary.telHref}
                    className="inline-flex items-center gap-2 hover:text-[#DFB963]"
                  >
                    <Phone className="h-3.5 w-3.5 text-[#C99A35]" />
                    {BUSINESS_CONFIG.phones.primary.display}
                  </a>
                  <a
                    href={BUSINESS_CONFIG.phones.secondary.telHref}
                    className="inline-flex items-center gap-2 hover:text-[#DFB963]"
                  >
                    <Phone className="h-3.5 w-3.5 text-[#C99A35]" />
                    {BUSINESS_CONFIG.phones.secondary.display}
                  </a>
                </div>

                <div className="grid grid-cols-2 gap-2.5 pt-2">
                  <button
                    type="button"
                    onClick={() => {
                      setMobileOpen(false);
                      openWhatsAppModal({
                        title: 'Chat on WhatsApp',
                        subtitle: 'Select either Kashmir order desk line below.',
                        message: generalMessage,
                      });
                    }}
                    className="inline-flex items-center justify-center gap-2 rounded-full bg-[#263D32] px-4 py-2.5 text-[11px] font-medium uppercase tracking-[0.14em] text-[#F8F3E9]"
                  >
                    <WhatsAppSign className="h-3.5 w-3.5 text-[#25D366]" />
                    WhatsApp
                  </button>
                  <Link
                    to="/our-saffron"
                    className="inline-flex items-center justify-center rounded-full bg-[#C99A35] px-4 py-2.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#29251F]"
                  >
                    Order Now
                  </Link>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

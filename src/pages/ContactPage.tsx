import React, { useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Loader2, Search } from 'lucide-react';
import { ContactConciergeSection } from '../components/ContactConciergeSection';
import { PageHero } from '../components/PageHero';
import { SEOHead } from '../components/SEOHead';
import { BUSINESS_CONFIG } from '../config/business';
import { MEDIA_ASSETS } from '../config/media';
import { formatPrice } from '../config/products';
import { useCart } from '../context/CartContext';

interface LookupResult {
  id: string;
  status: string;
  submittedAt: string;
  product: string;
  quantity: string;
}

export const ContactPage: React.FC = () => {
  const [searchParams] = useSearchParams();
  const { items } = useCart();

  const fromCart = searchParams.get('from') === 'cart';
  const paramProduct = searchParams.get('product') || undefined;
  const paramQty = searchParams.get('qty') || undefined;

  const derivedDefaults = useMemo(() => {
    if (fromCart && items.length > 0) {
      const totalQty = items.reduce((s, item) => s + item.quantity, 0);
      const summary = items
        .map(
          (item) =>
            `${item.product.name} (${item.product.weight}) × ${item.quantity} = ${formatPrice(
              item.product.price * item.quantity,
            )}`,
        )
        .join('\n');
      return {
        product: items.length === 1 ? items[0].product.name : 'Bespoke Bulk / Wedding Order',
        quantity: `${totalQty} Item${totalQty > 1 ? 's' : ''}`,
        message: `Order enquiry for selected items:\n${summary}`,
        cartSnapshot: items,
      };
    }

    return {
      product: paramProduct,
      quantity: paramQty,
      message: paramProduct
        ? `I would like to enquire about ${paramProduct}${paramQty ? ` (${paramQty})` : ''}.`
        : '',
      cartSnapshot: undefined,
    };
  }, [fromCart, items, paramProduct, paramQty]);

  const [lookupId, setLookupId] = useState('');
  const [lookupLoading, setLookupLoading] = useState(false);
  const [lookupError, setLookupError] = useState<string | null>(null);
  const [lookupResult, setLookupResult] = useState<LookupResult | null>(null);

  const handleLookup = async (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = lookupId.trim();
    if (!cleaned) return;
    setLookupLoading(true);
    setLookupError(null);
    setLookupResult(null);

    try {
      const res = await fetch(
        `${BUSINESS_CONFIG.enquiry.lookupEndpointBase}/${encodeURIComponent(cleaned)}`,
      );
      const json = await res.json();
      if (!res.ok || !json.ok) {
        throw new Error(json.error || 'No enquiry found with that reference ID.');
      }
      setLookupResult(json.enquiry);
    } catch (err) {
      setLookupError(
        err instanceof Error ? err.message : 'Unable to check reference ID right now.',
      );
    } finally {
      setLookupLoading(false);
    }
  };

  return (
    <>
      <SEOHead
        title="Contact & Order Enquiries — KONG POSH | The Saffron House of Kashmir"
        description="Contact KONG POSH in Kashmir via WhatsApp, phone (+91 78894 00477 / +91 70066 02895), or submit a website order enquiry."
      />

      <PageHero
        eyebrow="Kashmir House Concierge"
        title="Contact & Enquiries"
        subtitle="Direct WhatsApp ordering, dedicated phone lines, and personal attention for retail jars and bespoke luxury gifting."
        imageSrc={MEDIA_ASSETS.heroPampore}
        imageAlt="Pampore saffron fields in Kashmir under golden sunlight"
      />

      <ContactConciergeSection
        defaultProduct={derivedDefaults.product}
        defaultQuantity={derivedDefaults.quantity}
        defaultMessage={derivedDefaults.message}
        cartSnapshot={derivedDefaults.cartSnapshot}
      />

      {/* Enquiry Reference Status Check (Architecture foundation for future order tracking) */}
      <section className="border-t border-[#C99A35]/20 bg-[#F1E9DA] py-16 text-[#29251F]">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-10">
          <div className="rounded-2xl border border-[#C99A35]/30 bg-[#F8F3E9] p-6 sm:p-8">
            <p className="text-[10.5px] font-medium uppercase tracking-[0.26em] text-[#A97E24]">
              Reference Verification
            </p>
            <h2 className="mt-1.5 font-[var(--font-serif)] text-2xl text-[#29251F]">
              Check a Submitted Enquiry Reference
            </h2>
            <p className="mt-2 text-sm text-[#544D44]">
              Enter the reference ID returned after submitting the form (for example,{' '}
              <span className="font-mono text-xs text-[#581D2B]">KP-YYYYMMDD-XXXXXX</span>) to
              verify receipt on our server.
            </p>

            <form onSubmit={handleLookup} className="mt-5 flex flex-col gap-3 sm:flex-row">
              <input
                type="text"
                value={lookupId}
                onChange={(e) => setLookupId(e.target.value)}
                placeholder="Enter Enquiry Reference ID"
                aria-label="Enquiry Reference ID"
                className="flex-1 rounded-full border border-[#29251F]/20 bg-white px-5 py-3 text-sm font-mono uppercase text-[#29251F] placeholder:normal-case placeholder:font-sans focus:border-[#581D2B] focus:outline-none"
              />
              <button
                type="submit"
                disabled={lookupLoading}
                className="inline-flex items-center justify-center gap-2 rounded-full bg-[#581D2B] px-6 py-3 text-xs font-medium uppercase tracking-[0.18em] text-[#F8F3E9] transition hover:bg-[#3E121D] disabled:opacity-60"
              >
                {lookupLoading ? (
                  <Loader2 className="h-4 w-4 animate-spin" />
                ) : (
                  <Search className="h-4 w-4 text-[#DFB963]" />
                )}
                Check Status
              </button>
            </form>

            {lookupError && (
              <p role="alert" className="mt-4 text-sm text-[#581D2B]">
                {lookupError}
              </p>
            )}

            {lookupResult && (
              <div className="mt-5 rounded-xl border border-[#263D32]/25 bg-[#263D32]/5 p-4 text-sm">
                <div className="grid gap-3 sm:grid-cols-2">
                  <div>
                    <span className="block text-[10px] uppercase tracking-[0.2em] text-[#544D44]">
                      Reference
                    </span>
                    <span className="font-mono font-semibold text-[#581D2B]">
                      {lookupResult.id}
                    </span>
                  </div>
                  <div>
                    <span className="block text-[10px] uppercase tracking-[0.2em] text-[#544D44]">
                      Status
                    </span>
                    <span className="font-medium capitalize text-[#263D32]">
                      {lookupResult.status}
                    </span>
                  </div>
                  <div>
                    <span className="block text-[10px] uppercase tracking-[0.2em] text-[#544D44]">
                      Product
                    </span>
                    <span>{lookupResult.product}</span>
                  </div>
                  <div>
                    <span className="block text-[10px] uppercase tracking-[0.2em] text-[#544D44]">
                      Quantity
                    </span>
                    <span>{lookupResult.quantity}</span>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>
    </>
  );
};

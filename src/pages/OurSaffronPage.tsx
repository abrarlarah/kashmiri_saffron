import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Crown, Phone, Sparkles } from 'lucide-react';
import { BestSellerSpotlight } from '../components/BestSellerSpotlight';
import { DualWhatsAppButtons } from '../components/DualWhatsAppButtons';
import { PageHero } from '../components/PageHero';
import { ProductCard } from '../components/ProductCard';
import { SEOHead } from '../components/SEOHead';
import { PHONE_LINES } from '../config/business';
import { MEDIA_ASSETS } from '../config/media';
import { CURRENCY_CONFIG, PRODUCTS, formatPrice, getDiscountInfo } from '../config/products';
import { buildGeneralWhatsAppMessage } from '../utils/whatsapp';

type FilterTab = 'All' | 'Pure Saffron' | 'Gift Collection';

export const OurSaffronPage: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<FilterTab>('All');

  const filteredProducts =
    activeCategory === 'All'
      ? PRODUCTS
      : PRODUCTS.filter((product) => product.category === activeCategory);

  const tabs: FilterTab[] = ['All', 'Pure Saffron', 'Gift Collection'];
  const generalMessage = buildGeneralWhatsAppMessage();

  return (
    <>
      <SEOHead
        title="Our Saffron Collection — KONG POSH | Pure Kashmiri Saffron"
        description="Shop pure Kashmiri saffron in 1 Gram, 2 Grams, and 5 Grams crystal apothecary jars or our burgundy and gold Luxury Gift Box. Order directly on WhatsApp or via enquiry."
      />

      <PageHero
        eyebrow="The House Collection"
        title="Our Saffron"
        subtitle="Pure Kashmiri saffron presented in weighted crystal vessels and royal burgundy keepsake boxes."
        imageSrc={MEDIA_ASSETS.saffronMacro}
        imageAlt="Macro photograph of pure Kashmiri saffron threads in an antique brass dish"
      />

      <section className="bg-[#F8F3E9] py-16 text-[#29251F] sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
          {/* Filter Bar */}
          <div className="flex flex-col items-start justify-between gap-4 border-b border-[#C99A35]/25 pb-6 sm:flex-row sm:items-center">
            <div className="flex flex-wrap gap-2" role="tablist" aria-label="Filter collection">
              {tabs.map((tab) => {
                const isSelected = activeCategory === tab;
                return (
                  <button
                    key={tab}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => setActiveCategory(tab)}
                    className={`rounded-full px-5 py-2 text-xs font-medium uppercase tracking-[0.18em] transition ${
                      isSelected
                        ? 'bg-[#581D2B] text-[#F8F3E9]'
                        : 'border border-[#C99A35]/35 bg-[#F1E9DA] text-[#29251F] hover:border-[#581D2B]'
                    }`}
                  >
                    {tab}
                  </button>
                );
              })}
            </div>

            <p className="text-xs text-[#544D44]">
              Showing {filteredProducts.length} edition{filteredProducts.length === 1 ? '' : 's'}
            </p>
          </div>

          {/* Best Seller Spotlight */}
          {activeCategory !== 'Gift Collection' && <BestSellerSpotlight />}

          {/* Product Grid */}
          <div className="mt-10 grid gap-7 sm:grid-cols-2 lg:grid-cols-4">
            {filteredProducts.map((product, index) => (
              <ProductCard key={product.id} product={product} index={index} />
            ))}
          </div>

          {/* Pricing & Edition Comparison Table */}
          <div className="mt-16 overflow-hidden rounded-2xl border border-[#C99A35]/30 bg-[#F1E9DA]">
            <div className="border-b border-[#C99A35]/25 px-6 py-5 sm:px-8">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <p className="text-[10.5px] uppercase tracking-[0.26em] text-[#A97E24]">
                    Edition Guide
                  </p>
                  <h2 className="mt-1 font-[var(--font-serif)] text-2xl text-[#29251F]">
                    Compare Weights & Vessels
                  </h2>
                </div>
                <span className="inline-flex items-center gap-2 text-xs text-[#544D44]">
                  <Sparkles className="h-4 w-4 text-[#A97E24]" />
                  {CURRENCY_CONFIG.pricingNote}
                </span>
              </div>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead className="bg-[#581D2B]/5 text-[11px] uppercase tracking-[0.18em] text-[#581D2B]">
                  <tr>
                    <th className="px-6 py-4 font-medium">Edition</th>
                    <th className="px-6 py-4 font-medium">SKU</th>
                    <th className="px-6 py-4 font-medium">Weight</th>
                    <th className="px-6 py-4 font-medium">Status</th>
                    <th className="px-6 py-4 font-medium">Indicative Price</th>
                    <th className="px-6 py-4 font-medium text-right">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#C99A35]/20">
                  {PRODUCTS.map((item) => {
                    const discount = getDiscountInfo(item);
                    const isBest = Boolean(item.bestSeller);
                    return (
                    <tr
                      key={item.id}
                      className={
                        isBest
                          ? 'bg-[#581D2B]/[0.06] hover:bg-[#581D2B]/[0.09]'
                          : 'hover:bg-[#F8F3E9]/70'
                      }
                    >
                      <td className="px-6 py-4 font-[var(--font-serif)] text-lg text-[#29251F]">
                        <div className="flex flex-wrap items-center gap-2.5">
                          <Link to={`/saffron/${item.slug}`} className="font-medium hover:text-[#581D2B]">
                            {item.name}
                          </Link>
                          {isBest && (
                            <span className="inline-flex items-center gap-1 rounded-full bg-[#581D2B] px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-[0.15em] text-[#DFB963]">
                              <Crown className="h-3 w-3" />
                              Best Seller
                            </span>
                          )}
                        </div>
                      </td>
                      <td className="px-6 py-4 font-mono text-xs text-[#544D44]">{item.sku}</td>
                      <td className="px-6 py-4 text-[#544D44]">{item.weight}</td>
                      <td className="px-6 py-4">
                        <span
                          className={`rounded-full px-3 py-1 text-xs font-medium ${
                            isBest
                              ? 'bg-[#C99A35]/25 text-[#581D2B]'
                              : 'bg-[#263D32]/10 text-[#263D32]'
                          }`}
                        >
                          {item.availabilityLabel}
                        </span>
                      </td>
                      <td className="px-6 py-4 font-medium text-[#581D2B]">
                        <div className="flex flex-wrap items-baseline gap-2">
                          <span>{formatPrice(item.price)}</span>
                          {discount.hasDiscount && discount.originalPrice && (
                            <>
                              <span className="text-xs font-normal text-[#544D44]/70 line-through">
                                {formatPrice(discount.originalPrice)}
                              </span>
                              <span className="rounded-full bg-[#581D2B]/10 px-2 py-0.5 text-[10px] font-semibold text-[#581D2B]">
                                {discount.savingsPercent}% Off
                              </span>
                            </>
                          )}
                        </div>
                      </td>
                      <td className="px-6 py-4 text-right">
                        <Link
                          to={`/saffron/${item.slug}`}
                          className="text-xs font-medium uppercase tracking-[0.16em] text-[#581D2B] underline decoration-[#C99A35] underline-offset-4 hover:text-[#3E121D]"
                        >
                          Select
                        </Link>
                      </td>
                    </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>

          {/* Direct Ordering Banner */}
          <div className="mt-12 flex flex-col items-start justify-between gap-6 rounded-2xl bg-[#263D32] p-7 text-[#F8F3E9] sm:flex-row sm:items-center sm:p-9">
            <div>
              <p className="text-[10.5px] uppercase tracking-[0.26em] text-[#DFB963]">
                Concierge Assistance
              </p>
              <h3 className="mt-1.5 font-[var(--font-serif)] text-2xl sm:text-3xl">
                Need custom weights or wedding quantities?
              </h3>
              <p className="mt-2 max-w-xl text-sm text-[#F8F3E9]/80">
                Speak directly with our Kashmir house desk on WhatsApp or phone for immediate dispatch
                details and bespoke curation.
              </p>
            </div>
            <div className="space-y-3">
              <DualWhatsAppButtons
                message={generalMessage}
                labelPrefix="Order on WhatsApp"
                modalTitle="Order on WhatsApp"
                variant="gold"
              />
              <div className="flex flex-wrap gap-2.5">
                {PHONE_LINES.map((line) => (
                  <a
                    key={line.rawDigits}
                    href={line.telHref}
                    className="inline-flex items-center gap-2 rounded-full border border-[#F8F3E9]/35 px-5 py-2.5 text-xs font-medium uppercase tracking-[0.16em] text-[#F8F3E9] transition hover:border-[#DFB963]"
                  >
                    <Phone className="h-3.5 w-3.5 text-[#DFB963]" />
                    {line.display}
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

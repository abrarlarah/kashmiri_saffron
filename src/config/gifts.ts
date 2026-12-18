export interface GiftOccasion {
  id: string;
  title: string;
  tag: string;
  description: string;
  presentationDetails: string[];
  recommendedWeight: string;
}

export const GIFT_OCCASIONS: GiftOccasion[] = [
  {
    id: 'weddings',
    title: 'Weddings & Trousseau',
    tag: 'Heirloom Favours',
    description:
      'Celebrate unions with royal burgundy keepsake boxes finished in antique gold foil—designed for family welcome hampers, Mehndi favours, and auspicious wedding invitations.',
    presentationDetails: [
      'Burgundy rigid box with gold botanical crest',
      'Tailored ivory suede insert & satin ribbon tie',
      'Custom occasion note card included upon enquiry',
    ],
    recommendedWeight: '1 Gram · 2 Grams · Custom Box Sets',
  },
  {
    id: 'festivals',
    title: 'Festivals & Celebrations',
    tag: 'Sacred Hospitality',
    description:
      'From Eid and Diwali to Navroz and winter gatherings, offer guests the unmistakable warmth of pure Kashmiri saffron steeped in tradition and abundance.',
    presentationDetails: [
      'Festive burgundy & gold gift sleeve',
      'Crystal jar of long-strand Kashmiri saffron',
      'Paired with miniature brass saffron spoon',
    ],
    recommendedWeight: '2 Grams · 5 Grams Reserve Editions',
  },
  {
    id: 'corporate',
    title: 'Corporate & Diplomatic Gifting',
    tag: 'Executive Prestige',
    description:
      'Represent grace and distinction with thoughtfully curated saffron gift editions tailored for leadership milestones, seasonal appreciation, and distinguished guests.',
    presentationDetails: [
      'Structured boutique ivory carry bag with gold cords',
      'Consistent batch presentation for bulk orders',
      'Dedicated concierge coordination for multi-city delivery',
    ],
    recommendedWeight: 'Bulk & Bespoke Quantities',
  },
  {
    id: 'special-occasions',
    title: 'Special Occasions & Milestones',
    tag: 'Personal Keepsakes',
    description:
      'Whether marking a housewarming, anniversary, or heartfelt gesture of gratitude, a KONG POSH gift box carries a quiet piece of Kashmir into someone’s home.',
    presentationDetails: [
      'Chinar-inspired ornamental border detailing',
      'Airtight clear glass jar preserving full aroma',
      'Direct WhatsApp & concierge assistance for gifting notes',
    ],
    recommendedWeight: '2 Grams Luxury Gift Box',
  },
];

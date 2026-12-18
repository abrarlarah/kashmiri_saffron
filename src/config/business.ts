export interface PhoneContact {
  shortTitle: string;
  label: string;
  display: string;
  rawDigits: string;
  telHref: string;
  whatsappDigits: string;
}

export const BUSINESS_CONFIG = {
  brandName: 'KONG POSH',
  brandDescriptor: 'THE SAFFRON HOUSE OF KASHMIR',
  tagline: 'A Golden Treasure, Rooted in Kashmir.',
  designLanguage: 'Luxury Kashmiri Heritage',
  location: {
    cityRegion: 'Pampore & Srinagar, Kashmir',
    fullAddress: 'Kashmir, Jammu & Kashmir, India',
    country: 'India',
  },
  phones: {
    primary: {
      shortTitle: 'Line 1',
      label: 'Primary Order & WhatsApp Desk',
      display: '+91 78894 00477',
      rawDigits: '7889400477',
      telHref: 'tel:+917889400477',
      whatsappDigits: '917889400477',
    } satisfies PhoneContact,
    secondary: {
      shortTitle: 'Line 2',
      label: 'Concierge & Gifting Enquiries',
      display: '+91 70066 02895',
      rawDigits: '7006602895',
      telHref: 'tel:+917006602895',
      whatsappDigits: '917006602895',
    } satisfies PhoneContact,
  },
  /**
   * Editable business email & social profiles.
   * Update these values directly before launching to production.
   */
  email: 'kongposhwork@gmail.com',
  hours: 'Monday – Saturday · 10:00 AM – 7:00 PM IST',
  social: {
    instagram: {
      handle: '@kongposhkashmir',
      url: 'https://instagram.com/kongposhkashmir',
    },
    facebook: {
      handle: 'Kong Posh Kashmir',
      url: 'https://facebook.com/kongposhkashmir',
    },
  },
  /**
   * Configurable backend endpoint for website enquiries.
   * Defaults to the integrated `/api/enquiries` endpoint.
   * Set VITE_ENQUIRY_ENDPOINT in `.env` to point at an external endpoint if needed.
   */
  enquiry: {
    endpointUrl: import.meta.env.VITE_ENQUIRY_ENDPOINT || '/api/enquiries',
    lookupEndpointBase: '/api/enquiries',
  },
} as const;

export const PHONE_LINES: readonly PhoneContact[] = [
  BUSINESS_CONFIG.phones.primary,
  BUSINESS_CONFIG.phones.secondary,
];

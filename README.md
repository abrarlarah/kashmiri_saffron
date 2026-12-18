# KONG POSH — The Saffron House of Kashmir

> *A Golden Treasure, Rooted in Kashmir.*

Luxury Kashmiri saffron storefront, product showcase, gift collection, and WhatsApp/enquiry ordering system built with React, TypeScript, Tailwind CSS, Framer Motion, and Node/Express + Vercel Serverless API routes.

## Quick Start

```bash
npm install
npm run dev
```

For production preview locally:

```bash
npm run build
npm start
```

## Configuration

- **Business, Phone Numbers & WhatsApp**: Edit `src/config/business.ts` (`+91 78894 00477` and `+91 70066 02895`, email, social handles, and optional `VITE_ENQUIRY_ENDPOINT`).
- **Products & Discount Pricing**: Edit `src/config/products.ts` (`price`, `originalPrice`, `sku`, `weight`, `availability`, descriptions, and gallery imagery).
- **Gift Occasions & Story**: Edit `src/config/gifts.ts` and `src/config/story.ts`.

## Deploying to Vercel

1. Import this repository in Vercel (`Framework Preset: Vite`, `Build Command: npm run build`, `Output Directory: dist`).
2. `vercel.json` handles SPA client routing while keeping `/api/*` routed to `api/health.js`, `api/enquiries.js`, and `api/enquiries/[id].js`.
3. **(Recommended for Production Enquiries)**: Set `ENQUIRY_WEBHOOK_URL` in Vercel Environment Variables to forward every validated website enquiry to your CRM, Zapier/Make webhook, Slack, or Formspree endpoint, or set `VITE_ENQUIRY_ENDPOINT` to post directly to an external enquiry endpoint.

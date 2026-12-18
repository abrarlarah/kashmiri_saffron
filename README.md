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
3. **Gmail SMTP Email Delivery**: Add these environment variables in **Vercel → Settings → Environment Variables**:
   - `SMTP_USER`: `kongposhwork@gmail.com`
   - `SMTP_PASS`: Your 16-character Google App Password
   - `ENQUIRY_TO_EMAIL`: `kongposhwork@gmail.com` (optional, defaults to `SMTP_USER`)
   When configured, every submitted order enquiry sends an HTML notification to `kongposhwork@gmail.com` and a confirmation email to the customer (when provided).

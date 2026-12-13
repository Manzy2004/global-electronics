# Global Electronics — McCOY Air Conditioning Website

A responsive business website for **Global Electronics Ltd** (Blantyre, Malawi), an authorized McCOY air conditioner dealer. The site showcases air conditioning products, service offerings, and allows customers to prepare quote/service requests for confirmation via WhatsApp or phone.

## Features

- **Product catalogue**: Browse McCOY air conditioning systems with search and filters (brand, type, capacity, price, inverter, availability).
- **Quote list**: Add products to a quote list and submit a quote request (no online payment).
- **Service booking**: Request installation, repair, maintenance, cleaning, inspection, or commercial support with validated form details.
- **WhatsApp handoff**: Prepared requests can be sent directly to the business on WhatsApp for confirmation.
- **Contact & location**: Business phone numbers, WhatsApp, address, hours, and map link.
- **Responsive UI**: Mobile-first layout with desktop/tablet/mobile navigation.
- **Dark mode**: User-toggleable light/dark theme (saved locally).
- **Local demo dashboard**: Password-gated internal view for locally saved requests/inventory (browser `localStorage` demo only).

## Tech Stack

- **Frontend**: React 19, TypeScript, Vite
- **Styling**: Tailwind CSS (CDN) + custom design tokens (`bento.css`)
- **Icons/UI**: Custom SVG icon components
- **PDF export (dashboard)**: jsPDF + jsPDF-AutoTable

## Project Structure

```text
.
├── App.tsx                 # App state, navigation, cart drawer
├── index.tsx               # React entry point
├── index.html              # HTML shell, meta tags, fonts, Tailwind config
├── bento.css               # Design system / theme styles
├── types.ts                # Shared TypeScript types
├── constants.ts            # Business details, products, services, helpers
├── components/             # Reusable UI components
├── pages/                  # Home, Shop, Services, Checkout (quote request), Dashboard
├── public/                 # Static assets
└── vite.config.ts          # Vite configuration
```

## Getting Started

### Prerequisites
- Node.js (LTS recommended)
- npm

### Install and run

```bash
npm install
npm run dev
```

Then open the local URL shown by Vite (usually `http://localhost:5173`).

### Build for production

```bash
npm run build
npm run preview
```

## Configuration Notes

- **Business details** (phone, WhatsApp, address, hours, map link) are defined in `constants.ts`.
- **Product catalogue** and **service pricing/catalogue** are defined in `constants.ts`.
- **Quote/service requests** are stored in browser `localStorage` for demo purposes (`gel_requests`). There is no backend submission configured.
- **Dashboard** is a local demo view (client-side passkey). It is not a secure production admin system.

## Deployment

The project builds as a static Vite site (`dist/`). It can be deployed to static hosting (e.g. Vercel) using the included `vercel.json`.

## Important

- No online payments are collected by this website.
- Request submissions are prepared for WhatsApp confirmation; connect a real backend/form service before treating submissions as server-side records.

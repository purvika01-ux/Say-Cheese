# Say Cheese 🍰 — ONE BITE. ONE SMILE.

Website for the Say Cheese cheesecake boutique, with a cart and WhatsApp ordering.

Built with React + Vite, Tailwind CSS v4, Motion (Framer Motion) and Lucide icons. No backend, no payment gateway, no login.

## Run it

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # production build in dist/
npm run preview  # preview the production build
```

## ⚠️ Before going live

Open `src/data/site.js` and set your WhatsApp number:

```js
export const WHATSAPP_BUSINESS_NUMBER = '91XXXXXXXXXX' // ← country code + number, digits only
```

e.g. `'919876543210'` (no `+`, spaces or dashes). Every order and "Chat on WhatsApp" link uses this one value.
While it's still the placeholder, the checkout shows a small developer reminder (only in `npm run dev`).

Also in that file: Instagram handle, phone, email, location and opening hours.

## How ordering works

1. Customer taps **Add to Cart** on any cheesecake (same item again → quantity goes up).
2. Cart drawer: change quantities, remove items, see the subtotal. The cart is saved in the browser (`localStorage`), so it survives a refresh.
3. **Proceed to Checkout** → name, WhatsApp number and address (all required) plus optional instructions.
4. **Place Order on WhatsApp** opens WhatsApp with the full order already typed: customer details, each item, quantities, prices, subtotals and the total.
5. The customer presses **Send** in WhatsApp. The site never claims the order was placed. The cart is only cleared when the customer taps "I've sent my order".

The message is built in `src/lib/order.js` (`buildOrderMessage`). Edit the wording there.

## Editing content

| What | Where |
| --- | --- |
| WhatsApp number, Instagram, contact details | `src/data/site.js` |
| **Cheesecakes**: name, description, price (₹), category, badge, photo | `src/data/products.js` (the only product list; cards, cart, checkout and WhatsApp all read it) |
| Gallery photos + captions, customer reviews (currently samples) | `src/data/content.js` |
| Logo files | `public/brand/` + `brandLogo` in `src/data/site.js` |
| Colours + fonts | `src/index.css` → `@theme` |

Product photos are Unsplash photo ids, served in responsive sizes by `src/components/Img.jsx`.

## Logo

`public/brand/` holds the official logo:

- `say-cheese-logo-800.webp`, `say-cheese-wordmark-120/240.webp`: the original artwork (cream background), cropped.
- `*-transparent.webp`: the same artwork with the cream background removed, so it blends into every cream section. This is what the site uses.

If your designer gives you an official transparent PNG/SVG, drop it in `public/brand/` and update the paths in `brandLogo` (`src/data/site.js`). The logo is always shown at its true aspect ratio (`object-contain`), never stretched.

## Structure

```
src/
  components/         Navbar, Logo (BrandLogo, Tagline), Button, Img, Reveal, SectionHeading, Marquee, Doodles…
  components/cart/    CartButton, CartDrawer, CheckoutModal, CartToast, MobileCartBar, QuantityStepper
  context/            CartProvider (cart state + localStorage), cart.js (useCart hook)
  hooks/useOverlay.js scroll lock, Escape to close, focus handling for drawer/modal
  lib/order.js        price formatting, validation, WhatsApp message builder
  sections/           Hero, Products, WhyUs, Story, Gallery, Reviews, CallToAction, Footer
  data/               site.js (config), products.js (menu), content.js (gallery, reviews)
```

Animations respect the visitor's reduced-motion setting.

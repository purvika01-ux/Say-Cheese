# Say Cheese 🍰 — ONE BITE. ONE SMILE.

Website for the Say Cheese cheesecake boutique in Agra, with a cart, combo boxes and WhatsApp ordering.

Built with React + Vite, Tailwind CSS v4, Motion (Framer Motion) and Lucide icons. No backend, no payment gateway, no login.

## Run it

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # production build in dist/
npm run preview  # preview the production build
npm run lint     # oxlint
```

## What's on the site

| Section | What it shows |
| --- | --- |
| Offer bar + navbar | "Free delivery on orders above ₹500", links to every section, cart button |
| Hero | Headline, "Order Your Happiness" button, two cheesecake photos |
| **The collection** | Launch offer card, category filter (All / Indulgent / Fruity / Special / Combos), the five cheesecakes and the combo boxes |
| Why Say Cheese, Our Story | Brand story with kitchen photos |
| Gallery | Real Say Cheese photos (separate layouts for desktop, tablet and phone) |
| Love Notes | Customer reviews |
| Contact + footer | WhatsApp, Instagram, phone, email, location, opening hours |

### The menu

Five tubs, each with a fun name and the plain flavour underneath:

| Name | Flavour | Price | Was (MRP) |
| --- | --- | --- | --- |
| Golden Smile | Lotus Biscoff Cheesecake | ₹199 | ₹299 |
| Cookie Smile | Oreo Cheesecake | ₹199 | ₹299 |
| Blue Moon Smile | Blueberry Cheesecake | ₹199 | ₹299 |
| Hazel Smile | Nutella Cheesecake | ₹199 | ₹299 |
| Power Smile (Say Cheese Special) | Dark Chocolate Cheesecake, 30 g protein | ₹269 | ₹369 |

### Combo boxes ("Smile Boxes")

| Combo | What's in it | Price | How it's ordered |
| --- | --- | --- | --- |
| **Smile Duo** | Cookie Smile + Golden Smile (fixed pair) | ₹398 | One tap: **Add to Cart** |
| **Smile Trio** | Power Smile + any 2 tubs | ₹599 | **Build your box**: pick the 2 tubs (repeats are allowed) |
| **High Five Box** | Power Smile + any 4 tubs | ₹999 | **Build your box**: pick the 4 tubs (repeats are allowed) |

Each card shows the box price, the full MRP struck through and "Save ₹…+".

## Prices, offer and delivery

- **Launch offer:** a tub's `mrp` in `src/data/products.js` is shown struck through next to its `price`, with "Save ₹…". Remove `mrp` to end the offer for that tub; the launch offer card disappears once no tub has an `mrp`. The card's wording ("₹100 off on every tub", "Only till 31st December") is in `src/sections/Products.jsx`.
- **Delivery:** a flat ₹45 per order (`deliveryCharge` in `src/data/site.js`).
- **Free delivery** when any of these is true (`cartTotals` in `src/lib/order.js`):
  - the items total is ₹500 or more (`freeDeliveryFrom` in `site.js`);
  - the cart has any combo box;
  - the cart has every tub of a fixed combo as single tubs, e.g. a Cookie Smile and a Golden Smile added separately (same as a Smile Duo).

The cart drawer, checkout and WhatsApp message all use this one function, so they always agree.

## How ordering works

1. Customer taps **Add to Cart** on a cheesecake or the Smile Duo, or fills a box with **Build your box**. Adding the same thing again raises the quantity.
2. Cart drawer: change quantities, remove items, see the subtotal, delivery (or "FREE") and total. The cart is saved in the browser (`localStorage`), so it survives a refresh and stays in sync across tabs.
3. **Proceed to Checkout** → name, WhatsApp number and address (all required) plus optional instructions.
4. **Place Order on WhatsApp** opens WhatsApp with the full order already typed: customer details, each item (combos list their tubs), quantities, prices, delivery and the total.
5. The customer presses **Send** in WhatsApp. The site never claims the order was placed; the cart is only cleared when the customer taps "I've sent my order".

The message is built in `src/lib/order.js` (`buildOrderMessage`). Edit the wording there.

## Editing content

| What | Where |
| --- | --- |
| WhatsApp number, Instagram, phone, email, location, hours, delivery charge, free-delivery limit, offer bar text | `src/data/site.js` |
| **Cheesecakes**: name, flavour, description, price, MRP, category, badge, photo | `src/data/products.js` (the only product list; cards, cart, checkout and WhatsApp all read it) |
| **Combo boxes**: name, tubs included, size, price, badge, description, photo | `src/data/combos.js` |
| Gallery photos, captions and layout; customer reviews | `src/data/content.js` |
| "Build your box" window wording | `src/components/cart/ComboBuilder.jsx` |
| Launch offer card wording, card layout | `src/sections/Products.jsx` |
| Logo files | `public/brand/` + `brandLogo` in `src/data/site.js` |
| Colours + fonts | `src/index.css` → `@theme` |

The WhatsApp number is already set. If it ever goes back to a placeholder, the checkout shows a small reminder (only in `npm run dev`).

## Photos

All photos are real Say Cheese photos in `public/images/`, each saved in three widths: `name-600.webp`, `name-900.webp` and `name-1200.webp`. In the data files a photo is written without the ending, e.g. `src: '/images/golden-smile-v2'`; `src/components/Img.jsx` picks the right size for the screen.

| Where | Shape | Size to export |
| --- | --- | --- |
| Cheesecake and combo cards | 20 : 17 | 1200 × 1020 |
| Hero, Our Story | 4 : 5 (and one square in Our Story) | — |
| Cart and "added" pop-up thumbnails | square, cropped from the middle | uses the card photo |
| Gallery | each photo's own shape | — |

Card photos zoom in slightly on hover, so keep the important part away from the very edges. To make the three sizes from a 1200 × 1020 crop:

```bash
for w in 600 900 1200; do cwebp -q 84 -resize $w $((w*17/20)) photo.jpg -o public/images/name-$w.webp; done
```

Give a changed photo a new name (e.g. `-v2`) so visitors don't see the old one from their browser cache. Original, uncropped photos go in `assets/real-media/` (not committed).

## Logo

`public/brand/` holds the official logo. The `*-transparent.webp` files have the cream background removed, so the logo blends into every cream section. To use a new export from your designer, drop it in `public/brand/` and update the paths in `brandLogo` (`src/data/site.js`). The logo is always shown at its true aspect ratio, never stretched.

## Structure

```
src/
  components/         Navbar, OfferBar, Logo, Button, Img, Amount (price style), Reveal, SectionHeading, Marquee, Doodles…
  components/cart/    CartButton, CartDrawer, CheckoutModal, ComboBuilder, CartToast, MobileCartBar, QuantityStepper
  context/            CartProvider (cart state + localStorage), cart.js (useCart hook)
  hooks/useOverlay.js scroll lock, Escape to close, focus handling for drawer/modal
  lib/order.js        price formatting, validation, delivery rules, WhatsApp message builder
  sections/           Hero, Products (menu + combos), WhyUs, Story, Gallery, Reviews, CallToAction, Footer
  data/               site.js (config), products.js (menu), combos.js (combo boxes), content.js (gallery, reviews)
public/
  images/             all site photos (600 / 900 / 1200 px webp)
  brand/              logo, favicon, social share image
```

Animations respect the visitor's reduced-motion setting.

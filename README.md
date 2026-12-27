# Say Cheese 🍰 — ONE BITE. ONE SMILE.

Website for the Say Cheese cheesecake boutique in Agra: menu, combo boxes, cart and WhatsApp ordering.
React + Vite, Tailwind CSS v4, Motion and Lucide icons. No backend, payments or login.

## Run it

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # production build in dist/
```

## Menu and combos

- **Five tubs:** Golden Smile (Biscoff), Cookie Smile (Oreo), Blue Moon Smile (Blueberry), Hazel Smile (Nutella) at ₹199, and Power Smile (Dark Chocolate, 30 g protein) at ₹269. Launch offer: MRP shown struck through.
- **Combos:** Smile Duo (Cookie + Golden Smile, ₹398, one tap), Smile Trio (Power Smile + any 2, ₹599) and High Five Box (Power Smile + any 4, ₹999), built in the "Build your box" window.
- **Delivery:** ₹45 per order, free when the items total is ₹500+, the cart has a combo, or it has a Cookie Smile and a Golden Smile.

## Ordering

Add to cart → cart drawer (saved in the browser) → checkout (name, WhatsApp number, address) → **Place Order on WhatsApp** opens WhatsApp with the full order typed out. The customer presses Send.

## Where to edit

| What | File |
| --- | --- |
| WhatsApp number, contact details, hours, delivery charge, offer bar | `src/data/site.js` |
| Cheesecakes (name, description, price, MRP, photo) | `src/data/products.js` |
| Combo boxes | `src/data/combos.js` |
| Gallery and reviews | `src/data/content.js` |
| Delivery rules, WhatsApp message | `src/lib/order.js` |
| Launch offer card | `src/sections/Products.jsx` |
| Colours and fonts | `src/index.css` |

## Photos

Photos live in `public/images/` in three widths (`name-600.webp`, `-900`, `-1200`) and are referenced without the ending, e.g. `/images/golden-smile-v2`. Card photos are 20 : 17 (export at 1200 × 1020). Give a changed photo a new name so browsers don't show the cached one.

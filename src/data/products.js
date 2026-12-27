// ─────────────────────────────────────────────────────────────
// THE MENU — the single source of truth for every cheesecake.
// Cards, cart, checkout and the WhatsApp order message all read from here.
//
//   id          unique, never change once customers have it in their cart
//   flavour     plain flavour name shown under the fun name (and in the order)
//   price       in ₹ (number), what the customer pays
//   mrp         optional original price in ₹, shown struck through (launch offer); remove to hide
//   image       Unsplash photo id (see src/components/Img.jsx)
//   src         OR a local photo in /public/images, given without the "-600.webp" ending
//   badge       optional label on the card, or null
//   special     true = shown as the wide "Say Cheese Special" card
//   highlight   optional short claim shown top-right of the photo and beside the name
//
// Cards appear in this order. Add a product by copying a block; remove one by deleting it.
// ─────────────────────────────────────────────────────────────

export const products = [
  {
    id: 'biscoff-dream',
    name: 'Golden Smile',
    flavour: 'Lotus Biscoff Cheesecake',
    description: 'Creamy cheesecake with irresistible Biscoff and caramelised biscuit goodness.',
    price: 199,
    mrp: 299,
    badge: 'Bestseller',
    category: 'Indulgent',
    src: '/images/golden-smile-v2',
    alt: 'Say Cheese Lotus Biscoff cheesecake tub: biscuit base, creamy layer, Biscoff spread and a Biscoff biscuit on top',
  },
  {
    id: 'oreo',
    name: 'Cookie Smile',
    flavour: 'Oreo Cheesecake',
    description: 'Smooth, creamy cheesecake with crunchy Oreo cookie goodness.',
    price: 199,
    mrp: 299,
    badge: 'Crowd Pleaser',
    category: 'Indulgent',
    src: '/images/cookie-smile-v2',
    alt: 'Say Cheese Oreo cheesecake tub with a chocolate Oreo layer and a whole Oreo cookie on top',
  },
  {
    id: 'blueberry',
    name: 'Blue Moon Smile',
    flavour: 'Blueberry Cheesecake',
    description: 'Creamy cheesecake topped with a vibrant blueberry swirl.',
    price: 199,
    mrp: 299,
    badge: 'Fresh & Fruity',
    category: 'Fruity',
    src: '/images/blue-moon-smile-v2',
    alt: 'Say Cheese blueberry cheesecake tub with glossy blueberry compote over a creamy cheesecake layer',
  },
  {
    id: 'nutella',
    name: 'Hazel Smile',
    flavour: 'Nutella Cheesecake',
    description: 'Silky cheesecake blended with rich Nutella and hazelnut goodness.',
    price: 199,
    mrp: 299,
    badge: 'New',
    category: 'Indulgent',
    src: '/images/hazel-smile-v2',
    alt: 'Say Cheese Nutella cheesecake tub with a glossy Nutella layer and chopped hazelnuts on top',
  },
  {
    id: 'power-protein',
    name: 'Power Smile',
    flavour: 'Dark Chocolate Cheesecake',
    description: 'Our signature rich dark chocolate cheesecake, packed with 30 g of protein.',
    price: 269,
    mrp: 369,
    badge: 'Say Cheese Special',
    category: 'Special',
    special: true,
    highlight: '30 g+ protein',
    src: '/images/power-smile-v2',
    alt: 'Say Cheese dark chocolate cheesecake tub with a thick dark chocolate layer over creamy cheesecake',
  },
]

export const productById = Object.fromEntries(products.map((p) => [p.id, p]))

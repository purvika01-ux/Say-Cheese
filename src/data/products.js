// ─────────────────────────────────────────────────────────────
// THE MENU — the single source of truth for every cheesecake.
// Cards, cart, checkout and the WhatsApp order message all read from here.
//
//   id          unique, never change once customers have it in their cart
//   flavour     plain flavour name shown under the fun name (and in the order)
//   price       in ₹ (number), per 250 g tub
//   image       Unsplash photo id (see src/components/Img.jsx)
//   src         OR a local photo in /public/images, given without the "-600.webp" ending
//   badge       optional label on the card, or null
//   special     true = shown as the wide "Say Cheese Special" card
//
// Cards appear in this order. Add a product by copying a block; remove one by deleting it.
// ─────────────────────────────────────────────────────────────

export const products = [
  {
    id: 'biscoff-dream',
    name: 'Golden Smile',
    flavour: 'Lotus Biscoff Cheesecake',
    description: 'A creamy cheesecake loaded with irresistible Biscoff flavour.',
    price: 299,
    badge: 'Bestseller',
    category: 'Indulgent',
    src: '/images/golden-smile',
    alt: 'Lotus Biscoff cheesecake in a clear tub with a Biscoff biscuit and crumble on top',
  },
  {
    id: 'oreo',
    name: 'Cookie Smile',
    flavour: 'Oreo Cheesecake',
    description: 'Chocolatey, crunchy and creamy in every bite.',
    price: 299,
    badge: 'Crowd Pleaser',
    category: 'Indulgent',
    src: '/images/cookie-smile',
    alt: 'Oreo cheesecake in a clear tub, layered with Oreo crumb and topped with an Oreo cookie',
  },
  {
    id: 'blueberry',
    name: 'Blue Moon Smile',
    flavour: 'Blueberry Cheesecake',
    description: 'A dreamy creamy bite with a fruity blueberry topping.',
    price: 299,
    badge: 'Fresh & Fruity',
    category: 'Fruity',
    src: '/images/blue-moon-smile',
    alt: 'Blueberry cheesecake in a clear tub topped with glossy blueberry compote',
  },
  {
    id: 'nutella',
    name: 'Hazel Smile',
    flavour: 'Nutella Cheesecake',
    description: 'Silky cheesecake swirled with rich, chocolatey Nutella hazelnut goodness.',
    price: 299,
    badge: 'New',
    category: 'Indulgent',
    src: '/images/hazel-smile',
    alt: 'Nutella cheesecake in a clear tub with a Nutella layer and chopped hazelnuts on top',
  },
  {
    id: 'power-protein',
    name: 'Power Smile',
    flavour: 'Dark Chocolate Cheesecake',
    description: 'Our signature special: rich chocolate cheesecake with an added protein boost.',
    price: 369,
    badge: 'Say Cheese Special',
    category: 'Special',
    special: true,
    tags: ['High protein', 'Chocolate'],
    src: '/images/power-smile',
    alt: 'Dark chocolate cheesecake in a clear tub topped with chocolate chunks and chips',
  },
]

export const productById = Object.fromEntries(products.map((p) => [p.id, p]))

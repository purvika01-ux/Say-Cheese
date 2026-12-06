// ─────────────────────────────────────────────────────────────
// THE MENU — the single source of truth for every cheesecake.
// Cards, cart, checkout and the WhatsApp order message all read from here.
//
//   id          unique, never change once customers have it in their cart
//   flavour     plain flavour name shown under the fun name (and in the order)
//   price       in ₹ (number), per slice
//   image       Unsplash photo id (see src/components/Img.jsx)
//   badge       optional label on the card, or null
//
// Add a product by copying a block; remove one by deleting it.
// ─────────────────────────────────────────────────────────────

export const products = [
  {
    id: 'nutella',
    name: 'Hazel Smile',
    flavour: 'Nutella Cheesecake',
    description: 'Silky cheesecake swirled with rich, chocolatey Nutella hazelnut goodness.',
    price: 379,
    badge: 'New',
    category: 'Indulgent',
    image: '1683654974368-23a8b4386b41',
    alt: 'Slice of cheesecake topped with piped chocolate hazelnut cream',
  },
  {
    id: 'oreo',
    name: 'Cookie Smile',
    flavour: 'Oreo Cheesecake',
    description: 'Chocolatey, crunchy and creamy in every bite.',
    price: 349,
    badge: 'Crowd Pleaser',
    category: 'Indulgent',
    image: '1623548694299-c3eb13a26c5b',
    alt: 'Cookies and cream cheesecake slice decorated with an Oreo cookie',
  },
  {
    id: 'biscoff-dream',
    name: 'Golden Smile',
    flavour: 'Lotus Biscoff Cheesecake',
    description: 'A creamy cheesecake loaded with irresistible Biscoff flavour.',
    price: 379,
    badge: 'Must Try',
    category: 'Indulgent',
    image: '1771220433638-173b9579d199',
    alt: 'Biscoff cheesecake slice with caramel biscuit crumble on top',
  },
  {
    id: 'blueberry',
    name: 'Blue Moon Smile',
    flavour: 'Blueberry Cheesecake',
    description: 'A dreamy creamy bite with a fruity blueberry topping.',
    price: 349,
    badge: null,
    category: 'Fruity',
    image: '1533134242443-d4fd215305ad',
    alt: 'Blueberry cheesecake slice with a jammy blueberry layer',
  },
]

export const productById = Object.fromEntries(products.map((p) => [p.id, p]))

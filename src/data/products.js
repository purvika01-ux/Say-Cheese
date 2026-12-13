// ─────────────────────────────────────────────────────────────
// THE MENU — the single source of truth for every cheesecake.
// Cards, cart, checkout and the WhatsApp order message all read from here.
//
//   id          unique, never change once customers have it in their cart
//   flavour     plain flavour name shown under the fun name (and in the order)
//   price       in ₹ (number), per 100 g tub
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
    price: 200,
    badge: 'Bestseller',
    category: 'Indulgent',
    image: '1771220433638-173b9579d199',
    alt: 'Biscoff cheesecake slice with caramel biscuit crumble on top',
  },
  {
    id: 'oreo',
    name: 'Cookie Smile',
    flavour: 'Oreo Cheesecake',
    description: 'Chocolatey, crunchy and creamy in every bite.',
    price: 200,
    badge: 'Crowd Pleaser',
    category: 'Indulgent',
    image: '1594137466068-52fc4a194492',
    focusY: 0.62,
    alt: 'Slice of white cheesecake on an Oreo crust with an Oreo cookie on top',
  },
  {
    id: 'blueberry',
    name: 'Blue Moon Smile',
    flavour: 'Blueberry Cheesecake',
    description: 'A dreamy creamy bite with a fruity blueberry topping.',
    price: 200,
    badge: 'Fresh & Fruity',
    category: 'Fruity',
    image: '1533134242443-d4fd215305ad',
    alt: 'Blueberry cheesecake slice with a jammy blueberry layer',
  },
  {
    id: 'nutella',
    name: 'Hazel Smile',
    flavour: 'Nutella Cheesecake',
    description: 'Silky cheesecake swirled with rich, chocolatey Nutella hazelnut goodness.',
    price: 200,
    badge: 'New',
    category: 'Indulgent',
    src: '/images/nutella',
    alt: 'Slice of Nutella cheesecake with piped chocolate hazelnut topping on a white plate',
  },
  {
    id: 'power-protein',
    name: 'Power Smile',
    flavour: 'Chocolate Protein Cheesecake',
    description: 'Our signature special: rich chocolate cheesecake with an added protein boost.',
    price: 250,
    badge: 'Say Cheese Special',
    category: 'Special',
    special: true,
    tags: ['High protein', 'Chocolate'],
    image: '1648471233533-a13856a7f3ab',
    alt: 'Slice of rich chocolate cheesecake on a dark plate, with the whole cake behind',
  },
]

export const productById = Object.fromEntries(products.map((p) => [p.id, p]))

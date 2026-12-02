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
    id: 'classic-new-york',
    name: 'First Smile',
    flavour: 'Classic New York Cheesecake',
    description: 'Rich, creamy and timeless. The original love story.',
    price: 299,
    badge: 'Bestseller',
    category: 'Classics',
    image: '1702920375096-5ae53044d11c',
    alt: 'A tall slice of classic New York cheesecake with a golden biscuit crust',
  },
  {
    id: 'strawberry-bliss',
    name: 'Blushing Smile',
    flavour: 'Strawberry Cheesecake',
    description: 'Smooth cheesecake with sweet strawberry goodness.',
    price: 349,
    badge: 'Customer Favourite',
    category: 'Fruity',
    image: '1621955511667-e2c316e4575d',
    alt: 'Cheesecake slice topped with glossy strawberry compote',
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
    id: 'chocolate-overload',
    name: 'Midnight Smile',
    flavour: 'Chocolate Cheesecake',
    description: 'For the chocolate lovers who believe there is no such thing as too much chocolate.',
    price: 359,
    badge: 'Choco Crush',
    category: 'Indulgent',
    image: '1673551494394-23b13e77e58b',
    alt: 'Chocolate cheesecake slice with a fresh strawberry on top',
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
]

export const productById = Object.fromEntries(products.map((p) => [p.id, p]))

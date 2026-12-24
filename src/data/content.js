// ─────────────────────────────────────────────────────────────
// Gallery and review content. Products live in ./products.js.
// `src` is a real Say Cheese photo in /public/images (saved as -600/-900/-1200.webp).
// `ratio` is the photo's height ÷ width, used to stack the gallery into even columns.
// ─────────────────────────────────────────────────────────────

// Desktop/tablet order (chosen so the columns end level).
// `web: false` = left out of the desktop/tablet gallery (phones show only what galleryMobileOrder lists).
export const gallery = [
  { src: '/images/g-new-nutella', ratio: 1.25, caption: 'Nutella love', alt: 'Nutella cheesecake tub topped with hazelnuts, showing the cheesecake and biscuit base layers' },
  { src: '/images/g-bases-bowls', ratio: 1.25, caption: 'Crumbs, crumbs, crumbs', alt: 'Three bowls of crushed biscuit for the cheesecake bases' },
  { src: '/images/g-nutella-card', ratio: 1.25, web: false, caption: 'Hazelnut crunch', alt: 'Nutella cheesecake tub with chopped hazelnuts beside a Say Cheese card' },
  { src: '/images/v-piping', ratio: 1.25, caption: 'Piping every layer', alt: 'Piping creamy filling into cheesecake tubs' },
  { src: '/images/g-lineup', ratio: 0.62, caption: 'Fresh batch', alt: 'Five Say Cheese cheesecake tubs lined up on a kitchen counter' },
  { src: '/images/v-oreo-base', ratio: 1.25, caption: 'Oreo base going in', alt: 'Spooning Oreo crumb into a tub while other tubs hold biscuit bases' },
  { src: '/images/g-new-darkchoc', ratio: 1.0, caption: 'Chocolate mood', alt: 'Dark chocolate cheesecake tub with chocolate ganache and chocolate shavings' },
  { src: '/images/g-oreo-card', ratio: 1.25, web: false, caption: 'Oreo time', alt: 'Oreo cheesecake tub beside a Say Cheese card' },
  { src: '/images/g-blueberry-card', ratio: 1.1, web: false, caption: 'Blueberry crush', alt: 'Blueberry cheesecake tub beside a Say Cheese card' },
  { src: '/images/g-new-blueberry', ratio: 1.1, caption: 'Berry good', alt: 'Blueberry cheesecake tub topped with glossy blueberry compote' },
  { src: '/images/g-new-biscoff', ratio: 1.15, caption: 'Biscoff layers', alt: 'Lotus Biscoff cheesecake tub with a Biscoff biscuit, crumbs and spread on top' },
  { src: '/images/g-biscoff-card', ratio: 1.25, web: false, caption: 'Golden smile', alt: 'Biscoff cheesecake tub beside a Say Cheese card' },
  { src: '/images/v-blueberry-layers', ratio: 1.2, web: false, caption: 'Layer by layer', alt: 'Side view of a blueberry cheesecake tub showing the compote, creamy filling and biscuit base' },
  { src: '/images/g-flatlay-five', ratio: 1.1, caption: 'All five smiles', alt: 'Top view of five Say Cheese cheesecake tubs around a Say Cheese card' },
  { src: '/images/g-five-top-white', ratio: 1.15, caption: 'Pick your smile', alt: 'Top view of five Say Cheese cheesecake tubs on a white table' },
  { src: '/images/v-whipping', ratio: 1.25, caption: 'Whipping the cream cheese', alt: 'Hand mixer whipping cream cheese filling in a bowl' },
  { src: '/images/g-new-oreo', ratio: 1.25, caption: 'Cookies & cream', alt: 'Oreo cheesecake tub topped with Oreo crumbs and a whole Oreo cookie' },
  { src: '/images/v-bases-ready', ratio: 1.0, caption: 'Bases ready', alt: 'Rows of tubs filled with biscuit and Oreo bases' },
  { src: '/images/g-smile-trail', ratio: 0.657, caption: 'Smile trail', alt: 'Five Say Cheese cheesecake tubs arranged in a smile on a black counter' },
  { src: '/images/v-oreo-layers', ratio: 1.2, web: false, caption: 'Oreo on top', alt: 'Side view of an Oreo cheesecake tub with a whole Oreo cookie on top' },
  { src: '/images/g-darkchoc-card', ratio: 1.0, web: false, caption: 'Dark & dreamy', alt: 'Dark chocolate cheesecake tub beside a Say Cheese card' },
]

// Desktop (4 columns) and tablet (3 columns) layouts: which photos go in each column, top to bottom.
// Chosen so the columns end level and the five single-tub photos (Biscoff layers, Cookies & cream,
// Nutella love, Chocolate mood, Berry good) are spread out: no two of them touch, above, below or side by side.
// Biscoff layers is the first photo; Smile trail and Fresh batch never touch.
// Hazelnut crunch, Blueberry crush, Golden smile and Layer by layer are not shown at all.
export const galleryColumns = {
  4: [
    ['/images/g-new-biscoff', '/images/g-flatlay-five', '/images/g-lineup', '/images/g-new-darkchoc'],
    ['/images/g-five-top-white', '/images/g-smile-trail', '/images/g-new-blueberry', '/images/v-bases-ready'],
    ['/images/g-bases-bowls', '/images/v-oreo-base', '/images/v-piping'],
    ['/images/g-new-oreo', '/images/v-whipping', '/images/g-new-nutella'],
  ],
  3: [
    ['/images/g-new-biscoff', '/images/v-piping', '/images/g-lineup', '/images/g-flatlay-five', '/images/g-new-darkchoc'],
    ['/images/v-oreo-base', '/images/g-bases-bowls', '/images/g-new-nutella', '/images/v-whipping'],
    ['/images/g-five-top-white', '/images/g-new-blueberry', '/images/v-bases-ready', '/images/g-smile-trail', '/images/g-new-oreo'],
  ],
}

// Phone order (all photos show; there is no “View more”). The first `galleryMobileVisible` photos fill the rows left, right, left, right…
// Phones show two photos per row, left then right, so this list is the reading order.
// (Dark & dreamy, Oreo on top, Layer by layer, Oreo time, Hazelnut crunch, Blueberry crush and Golden smile
// are left out on phones.)
export const galleryMobileVisible = 12
export const galleryMobileOrder = [
  '/images/g-new-oreo',
  '/images/v-bases-ready',
  '/images/v-piping',
  '/images/g-new-darkchoc',
  '/images/g-new-nutella',
  '/images/g-bases-bowls',
  '/images/g-flatlay-five',
  '/images/v-whipping',
  '/images/g-new-blueberry',
  '/images/v-oreo-base',
  '/images/g-lineup',
  '/images/g-new-biscoff',
  // ── last photos (column placement below in galleryMobileMore) ──
  '/images/g-five-top-white',
  '/images/g-smile-trail',
]

// Phones, the last photos: which go in the left / right column.
// Pick your smile goes under Fresh batch (left), Smile trail under Biscoff layers (right).
export const galleryMobileMore = [
  ['/images/g-five-top-white'],
  ['/images/g-smile-trail'],
]

// Customer love notes, from people who tasted Say Cheese in person.
export const reviews = [
  { quote: 'The Biscoff cheesecake is literally heaven!', name: 'Ritika Sharma', note: 'Golden Smile' },
  { quote: 'Not me finishing the entire tub in five minutes.', name: 'Aarav Mahajan', note: 'Hazel Smile' },
  { quote: 'Pretty, delicious and totally worth it.', name: 'Simran Kaur', note: 'Blue Moon Smile' },
  { quote: 'Ordered for my bestie’s birthday and now we’re both obsessed.', name: 'Ishita Goyal', note: 'Golden Smile' },
  { quote: 'Creamiest cheesecake in town. My hostel group chat agrees.', name: 'Kabir Jain', note: 'Cookie Smile' },
  { quote: 'The packaging is so cute I almost didn’t open it. Almost.', name: 'Meher Agarwal', note: 'Blue Moon Smile' },
]

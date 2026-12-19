// ─────────────────────────────────────────────────────────────
// Brand + contact settings. Replace the placeholders with your
// real details — every link and order on the site reads from here.
// ─────────────────────────────────────────────────────────────

/**
 * WhatsApp number that receives every order.
 * Country code + number, DIGITS ONLY — no "+", spaces or dashes.
 * Example for India: "919876543210"
 */
export const WHATSAPP_BUSINESS_NUMBER = '919837182378'

export const site = {
  name: 'Say Cheese',
  tagline: 'ONE BITE. ONE SMILE.',

  // Instagram
  instagramHandle: 'saycheese_agra',
  get instagramUrl() {
    return `https://www.instagram.com/${this.instagramHandle}/`
  },

  phone: '+91 98371 82378',
  email: 'saycheeseagra@gmail.com',
  location: 'Sanjay Place, Agra',
  hours: 'Open every day · 5pm – 12am',
  currency: '₹',
  deliveryCharge: 45, // flat ₹ per order, added once at checkout
  freeDeliveryFrom: 500, // cart subtotal (₹) at which delivery becomes free
}

/**
 * Official logo files (in /public/brand).
 *
 * The "-transparent" files are your logo with its cream background removed
 * (generated from the original so it blends into every cream section).
 * When you get an official transparent PNG/WebP export from your designer,
 * just drop it into /public/brand and update these paths.
 */
export const brandLogo = {
  // Official logo (from extras/print-labels/logo/say-cheese-logo-round-square.png), cream background cut away
  full: '/brand/say-cheese-logo-official-transparent.webp', // wordmark + tagline (1450 × 923)
  fullRatio: 1450 / 923,
  // navbar: the same full logo with the tagline 1.25x larger (same gap), sized for the navbar (125 × 80)
  fullSmall: '/brand/say-cheese-logo-nav-80.webp',
  fullSmall2x: '/brand/say-cheese-logo-nav-160.webp',
  fullSmallRatio: 1472 / 939,
  wordmark: '/brand/say-cheese-wordmark-official-120.webp', // no tagline (215 × 120)
  wordmark2x: '/brand/say-cheese-wordmark-official-240.webp',
  wordmarkRatio: 1450 / 809,
  transparent: true,
}

/**
 * Thin offer bar at the very top of the page.
 * Edit the text here, or set `show: false` to hide it.
 */
export const offerBar = {
  show: true,
  text: 'Free delivery on orders above ₹500',
  shortText: 'Free delivery on orders above ₹500', // used on small phones
  linkLabel: 'Order now',
  href: '#cheesecakes',
}

/** True once a real number has been entered above. */
export const isWhatsappConfigured = /^\d{8,15}$/.test(WHATSAPP_BUSINESS_NUMBER)

/** WhatsApp click-to-chat link with a pre-typed message. */
export const whatsappLink = (message = "Hi Say Cheese! ♡ I'd love to know more about your cheesecakes.") =>
  `https://wa.me/${WHATSAPP_BUSINESS_NUMBER}?text=${encodeURIComponent(message)}`

export const navLinks = [
  { href: '#home', label: 'Home' },
  { href: '#cheesecakes', label: 'Our Cheesecakes' },
  { href: '#story', label: 'Our Story' },
  { href: '#gallery', label: 'Gallery' },
  { href: '#love-notes', label: 'Love Notes' },
  { href: '#contact', label: 'Contact' },
]

export const microcopy = [
  'Cheesecake fixes everything ♡',
  'One bite closer to happiness',
  'Made for your sweet tooth',
  'You had me at cheesecake',
  'Good things come in tubs',
  'Made fresh in small batches',
]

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

  // Instagram (placeholder handle)
  instagramHandle: 'saycheese.cakes',
  get instagramUrl() {
    return `https://www.instagram.com/${this.instagramHandle}/`
  },

  phone: '+91 98371 82378',
  email: 'hello@saycheese.in',
  location: 'Sanjay Place, Agra',
  hours: 'Tue – Sun · 11am – 9pm',
  currency: '₹',
}

/**
 * Official logo files (in /public/brand).
 *
 * The "-transparent" files are your logo with its cream background removed
 * (generated from the original so it blends into every cream section).
 * When you get an official transparent PNG/WebP export from your designer,
 * just drop it into /public/brand and update these paths.
 * The original cream-background versions are kept as *-800.webp / *-120.webp /
 * *-240.webp — to use them, point the paths back and set `transparent: false`.
 */
export const brandLogo = {
  full: '/brand/say-cheese-logo-800-transparent.webp', // wordmark + tagline (1083 × 676)
  fullRatio: 1083 / 676,
  wordmark: '/brand/say-cheese-wordmark-120-transparent.webp', // no tagline (1051 × 596)
  wordmark2x: '/brand/say-cheese-wordmark-240-transparent.webp',
  wordmarkRatio: 1051 / 596,
  transparent: true,
}

/**
 * Thin offer bar at the very top of the page.
 * Edit the text here, or set `show: false` to hide it.
 */
export const offerBar = {
  show: true,
  text: 'Flat 20% off on your first order',
  shortText: 'Flat 20% off on your first order', // used on small phones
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
  { href: '#contact', label: 'Contact' },
]

export const microcopy = [
  'Cheesecake fixes everything ♡',
  'One bite closer to happiness',
  'Made for your sweet tooth',
  'You had me at cheesecake',
  'Good things come in slices',
  'Baked fresh in small batches',
]

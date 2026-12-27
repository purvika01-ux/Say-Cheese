// ─────────────────────────────────────────────────────────────
// COMBOS ("Smile Boxes") — fixed-price boxes the customer fills themselves.
//
//   id         unique, never change once customers have it in their cart
//   size       how many tubs are in the box
//   price      the box price in ₹
//   included   product ids that are always in the box (the customer can't remove them)
//   badge      label on the card
//   photos     local photos for the card: one photo, or several shown side by side
//
// The customer picks the rest (size − included) from any product in products.js,
// the same flavour more than once included. When every tub is included (size === included.length)
// the card adds the box straight to the cart. Every combo order gets free delivery.
// ─────────────────────────────────────────────────────────────
import { productById, products } from './products'

export const combos = [
  {
    // a fixed pair: both tubs are included, so there is nothing to pick (one tap adds it to the cart)
    id: 'smile-duo',
    name: 'Smile Duo',
    size: 2,
    price: 398,
    included: ['oreo', 'biscoff-dream'],
    badge: 'Combo of 2',
    description: 'Two bestsellers, together in one delightful box. Free delivery included.',
    photos: ['/images/smile-duo'],
    alt: 'Say Cheese Lotus Biscoff cheesecake tub and Oreo cheesecake tub together, with Biscoff biscuits and Oreo cookies beside them',
  },
  {
    id: 'smile-trio',
    name: 'Smile Trio',
    size: 3,
    price: 599,
    included: ['power-protein'],
    badge: 'Combo of 3',
    description: 'One protein-packed Power Smile, paired with any two favourites.',
    photos: ['/images/smile-trio-v2'],
    alt: 'Three Say Cheese cheesecake tubs together: Biscoff, blueberry and dark chocolate',
  },
  {
    id: 'high-five-box',
    name: 'High Five Box',
    size: 5,
    price: 999,
    included: ['power-protein'],
    badge: 'Combo of 5',
    description: 'One protein-packed Power Smile, plus four favourites. Perfect for sharing!',
    photos: ['/images/high-five-box-v8'],
    alt: 'Five Say Cheese cheesecake tubs together: Biscoff, Oreo, blueberry, Nutella and dark chocolate',
  },
]

export const comboById = Object.fromEntries(combos.map((c) => [c.id, c]))

/** How many tubs the customer chooses themselves. */
export const picksNeeded = (combo) => combo.size - combo.included.length

/** A tub's original price (MRP, before any launch offer), used for a box's "worth". */
export const mrpOf = (id) => productById[id].mrp ?? productById[id].price

/** What the box's tubs cost at their original MRP (cheapest picks). */
export function comboWorthFrom(combo) {
  const cheapest = Math.min(...products.map((p) => mrpOf(p.id)))
  return combo.included.reduce((sum, id) => sum + mrpOf(id), 0) + picksNeeded(combo) * cheapest
}

/** True when `picks` is a valid, complete choice for this combo. */
export function validPicks(combo, picks) {
  return Array.isArray(picks) && picks.length === picksNeeded(combo) && picks.every((id) => productById[id])
}

/** Cart key for a combo with these picks: same box + same picks = same cart line. */
export const comboKey = (comboId, picks) => `${comboId}:${[...picks].sort().join('+')}`

/**
 * Turns a combo + the customer's picks into a cart "product", so the cart,
 * checkout and WhatsApp message can show it like any other line.
 */
export function comboProduct(comboId, picks) {
  const combo = comboById[comboId]
  if (!combo || !validPicks(combo, picks)) return null
  const tubs = [...combo.included, ...picks]
  // group the same flavour together, in menu order: "Power Smile ×2, Golden Smile"
  const counts = products
    .map((p) => ({ product: p, n: tubs.filter((id) => id === p.id).length }))
    .filter((c) => c.n > 0)
  return {
    id: comboKey(comboId, picks),
    comboId,
    picks: [...picks].sort(),
    combo: true,
    tubs: combo.size,
    name: combo.name,
    flavour: counts.map(({ product, n }) => `${product.name}${n > 1 ? ` ×${n}` : ''}`).join(', '),
    contents: counts.map(({ product, n }) => `${n} × ${product.name} (${product.flavour})`),
    price: combo.price,
    worth: tubs.reduce((sum, id) => sum + mrpOf(id), 0),
    src: combo.photos[0],
    alt: combo.alt,
  }
}

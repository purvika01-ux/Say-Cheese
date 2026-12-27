import { site, whatsappLink } from '../data/site'
import { combos, picksNeeded } from '../data/combos'

// Fixed pairs like the Smile Duo (every tub set, nothing to pick): ordering the same tubs one by one
// gets the same free delivery as ordering the pair from the combo card.
const fixedCombos = combos.filter((c) => picksNeeded(c) === 0)

export const formatPrice = (amount) => `${site.currency}${Number(amount).toLocaleString('en-IN')}`

/** Keeps digits only, e.g. "+91 98765-43210" → "919876543210". */
export const digitsOnly = (value = '') => value.replace(/\D/g, '')

/**
 * Validates checkout details. Returns an object of { field: message } —
 * empty when everything is fine.
 */
export function validateCustomer({ name = '', phone = '', address = '' }) {
  const errors = {}
  if (name.trim().length < 2) errors.name = 'Please tell us your name.'
  const digits = digitsOnly(phone)
  if (!digits) errors.phone = 'We need a number to confirm your order.'
  else if (digits.length < 10 || digits.length > 13)
    errors.phone = 'Please enter a valid 10-digit mobile number (country code optional).'
  if (address.trim().length < 10) errors.address = 'Please add your full delivery address.'
  return errors
}

/**
 * Sums a list of { product, qty } lines, plus the flat delivery charge (once per order).
 * `count` is tubs, so a combo box counts as all the tubs in it.
 * Delivery is free once the subtotal reaches site.freeDeliveryFrom, when the order has a combo box,
 * or when the single tubs in the cart include every tub of a fixed pair (e.g. Oreo + Biscoff = Smile Duo).
 */
export function cartTotals(items) {
  const { count, subtotal } = items.reduce(
    (acc, { product, qty }) => ({
      count: acc.count + qty * (product.tubs ?? 1),
      subtotal: acc.subtotal + product.price * qty,
    }),
    { count: 0, subtotal: 0 },
  )
  const hasCombo = items.some(({ product }) => product.combo)
  const singles = new Set(items.filter(({ product }) => !product.combo).map(({ product }) => product.id))
  const hasFixedPair = fixedCombos.some((c) => c.included.every((id) => singles.has(id)))
  const freeDelivery = count > 0 && (hasCombo || hasFixedPair || subtotal >= site.freeDeliveryFrom)
  const delivery = count > 0 && !freeDelivery ? site.deliveryCharge : 0
  const toFreeDelivery = count > 0 && !freeDelivery ? site.freeDeliveryFrom - subtotal : 0
  return { count, subtotal, delivery, freeDelivery, toFreeDelivery, total: subtotal + delivery }
}

/**
 * Builds the WhatsApp order message from the live cart + checkout details.
 * Nothing in here is hard-coded — every line comes from the arguments.
 */
export function buildOrderMessage(items, customer) {
  const { count, subtotal, delivery, freeDelivery, total } = cartTotals(items)
  const notes = customer.notes?.trim()

  const lines = [
    'Hello Say Cheese! ♡',
    'I would like to place an order.',
    '',
    '*CUSTOMER DETAILS*',
    `Name: ${customer.name.trim()}`,
    `Contact Number: ${customer.phone.trim()}`,
    `Delivery Address: ${customer.address.trim()}`,
    '',
    '*MY ORDER*',
    '',
  ]

  items.forEach(({ product, qty }, i) => {
    if (product.combo) {
      lines.push(
        `${i + 1}. ${product.name} (combo of ${product.tubs} tubs)`,
        ...product.contents.map((c) => `   • ${c}`),
        `Quantity: ${qty}`,
        `Price: ${formatPrice(product.price)} each (worth ${formatPrice(product.worth)} separately)`,
        `Subtotal: ${formatPrice(product.price * qty)}`,
        '',
      )
      return
    }
    lines.push(
      `${i + 1}. ${product.name}${product.flavour ? ` (${product.flavour})` : ''}`,
      `Quantity: ${qty}`,
      `Price: ${formatPrice(product.price)} each${product.mrp ? ` (launch offer, was ${formatPrice(product.mrp)})` : ''}`,
      `Subtotal: ${formatPrice(product.price * qty)}`,
      '',
    )
  })

  lines.push(
    `Total Tubs: ${count}`,
    `Items Total: ${formatPrice(subtotal)}`,
    `Delivery Charges: ${freeDelivery ? 'FREE' : formatPrice(delivery)}`,
    `*TOTAL AMOUNT: ${formatPrice(total)}*`,
    '',
    `Special Instructions: ${notes || 'None'}`,
    '',
    'Please confirm my order and let me know the delivery details.',
    'Thank you!',
    '',
    'Say Cheese ♡',
    site.tagline,
  )

  return lines.join('\n')
}

/** Full wa.me URL for the order (number from the central config). */
export const buildOrderUrl = (items, customer) => whatsappLink(buildOrderMessage(items, customer))

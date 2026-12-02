import { site, whatsappLink } from '../data/site'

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

/** Sums a list of { product, qty } lines. */
export function cartTotals(items) {
  return items.reduce(
    (acc, { product, qty }) => ({
      count: acc.count + qty,
      subtotal: acc.subtotal + product.price * qty,
    }),
    { count: 0, subtotal: 0 },
  )
}

/**
 * Builds the WhatsApp order message from the live cart + checkout details.
 * Nothing in here is hard-coded — every line comes from the arguments.
 */
export function buildOrderMessage(items, customer) {
  const { count, subtotal } = cartTotals(items)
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
    lines.push(
      `${i + 1}. ${product.name}${product.flavour ? ` (${product.flavour})` : ''}`,
      `Quantity: ${qty}`,
      `Price: ${formatPrice(product.price)} each`,
      `Subtotal: ${formatPrice(product.price * qty)}`,
      '',
    )
  })

  lines.push(
    `Total Items: ${count}`,
    `*TOTAL AMOUNT: ${formatPrice(subtotal)}*`,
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

import { useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { AlertCircle, ArrowLeft, ExternalLink, Send, X } from 'lucide-react'
import { useCart } from '../../context/cart'
import useOverlay from '../../hooks/useOverlay'
import Amount from '../Amount'
import { buildOrderUrl, formatPrice, validateCustomer } from '../../lib/order'
import { isWhatsappConfigured } from '../../data/site'
import { ease } from '../motion'
import { WhatsAppIcon } from '../BrandIcons'
import { Tagline } from '../Logo'

const fields = [
  { name: 'name', label: 'Full name', type: 'text', autoComplete: 'name', placeholder: 'e.g. Riya Sharma', required: true },
  {
    name: 'phone',
    label: 'WhatsApp / contact number',
    type: 'tel',
    autoComplete: 'tel',
    inputMode: 'tel',
    placeholder: 'e.g. 98765 43210',
    required: true,
  },
  {
    name: 'address',
    label: 'Delivery address',
    textarea: true,
    rows: 3,
    autoComplete: 'street-address',
    placeholder: 'House / flat, street, area, city, pincode',
    required: true,
  },
  {
    name: 'notes',
    label: 'Special instructions',
    textarea: true,
    rows: 2,
    placeholder: 'Birthday message, delivery time… (optional)',
  },
]

function Field({ field, value, error, onChange, onBlur }) {
  const id = `checkout-${field.name}`
  const common = {
    id,
    name: field.name,
    value,
    onChange: (e) => onChange(field.name, e.target.value),
    onBlur: () => onBlur(field.name),
    placeholder: field.placeholder,
    autoComplete: field.autoComplete,
    'aria-invalid': Boolean(error),
    'aria-describedby': error ? `${id}-error` : undefined,
    'aria-required': field.required || undefined,
    className: `w-full rounded-2xl border bg-ivory px-4 py-3 text-base text-cocoa placeholder:text-cocoa/40 transition-colors outline-none focus:border-caramel focus:ring-4 focus:ring-butter/60 ${
      error ? 'border-strawberry/70' : 'border-cocoa/15'
    }`,
  }
  return (
    <div>
      <label htmlFor={id} className="mb-1.5 flex items-baseline justify-between text-sm font-semibold">
        <span>
          {field.label}
          {field.required && <span className="text-strawberry"> *</span>}
        </span>
        {!field.required && <span className="text-xs font-normal text-cocoa/50">optional</span>}
      </label>
      {field.textarea ? (
        <textarea rows={field.rows} {...common} className={`${common.className} resize-none`} />
      ) : (
        <input type={field.type} inputMode={field.inputMode} {...common} />
      )}
      {error && (
        <p id={`${id}-error`} className="mt-1.5 flex items-center gap-1.5 text-sm text-strawberry">
          <AlertCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
          {error}
        </p>
      )}
    </div>
  )
}

function OrderSummary({ items, count, subtotal, delivery, freeDelivery, total }) {
  return (
    <section aria-labelledby="summary-title" className="rounded-[1.6rem] bg-vanilla/70 p-5 ring-1 ring-cocoa/10">
      <h3 id="summary-title" className="font-serif text-xl font-medium">
        Order summary
      </h3>
      <ul className="mt-4 space-y-3">
        {items.map(({ product, qty }) => (
          <li key={product.id} className="flex items-start justify-between gap-3 text-sm">
            <span className="min-w-0">
              <span className="block font-semibold">{product.name}</span>
              {product.flavour && <span className="block text-xs text-cocoa/55">{product.flavour}</span>}
              <span className="text-cocoa/65">
                {qty} × {formatPrice(product.price)}
              </span>
            </span>
            <span className="shrink-0 font-semibold tabular-nums">{formatPrice(product.price * qty)}</span>
          </li>
        ))}
      </ul>
      <dl className="mt-4 space-y-1.5 border-t border-dashed border-cocoa/20 pt-4 text-sm">
        <div className="flex justify-between">
          <dt className="text-cocoa/70">Total items</dt>
          <dd className="font-semibold tabular-nums">{count}</dd>
        </div>
        <div className="flex justify-between">
          <dt className="text-cocoa/70">Subtotal</dt>
          <dd className="font-semibold tabular-nums">{formatPrice(subtotal)}</dd>
        </div>
        <div className="flex justify-between">
          <dt className="text-cocoa/70">Delivery charges</dt>
          <dd className="font-semibold tabular-nums">
            {freeDelivery ? <span className="text-honey">FREE</span> : formatPrice(delivery)}
          </dd>
        </div>
        <div className="flex items-baseline justify-between">
          <dt className="font-semibold">Order total</dt>
          <dd className="text-2xl font-bold tracking-tight">
            <Amount value={total} />
          </dd>
        </div>
      </dl>
    </section>
  )
}

export default function CheckoutModal() {
  const { items, count, subtotal, delivery, freeDelivery, total, isCheckoutOpen, closeCheckout, openCart, customer, setCustomer, clearCart, showToast } =
    useCart()
  const [errors, setErrors] = useState({})
  const [touched, setTouched] = useState({})
  const [sentUrl, setSentUrl] = useState(null) // set once WhatsApp has been opened
  const panelRef = useOverlay(isCheckoutOpen, closeCheckout)

  const update = (name, value) => {
    setCustomer((c) => ({ ...c, [name]: value }))
    if (touched[name]) setErrors(validateCustomer({ ...customer, [name]: value }))
  }
  const blur = (name) => {
    setTouched((t) => ({ ...t, [name]: true }))
    setErrors(validateCustomer(customer))
  }

  const close = () => {
    closeCheckout()
    setSentUrl(null)
  }

  const placeOrder = (e) => {
    e.preventDefault()
    if (!items.length) return
    const found = validateCustomer(customer)
    setErrors(found)
    setTouched({ name: true, phone: true, address: true })
    const firstInvalid = fields.find((f) => found[f.name])
    if (firstInvalid) {
      document.getElementById(`checkout-${firstInvalid.name}`)?.focus()
      return
    }
    const url = buildOrderUrl(items, customer)
    window.open(url, '_blank', 'noopener,noreferrer')
    setSentUrl(url)
  }

  const finish = () => {
    clearCart()
    close()
    showToast({ message: 'Thank you! We’ll confirm your order on WhatsApp ♡' })
  }

  return (
    <AnimatePresence>
      {isCheckoutOpen && (
        <div className="fixed inset-0 z-[75] flex items-end justify-center sm:items-center sm:p-6">
          <motion.div
            className="absolute inset-0 bg-cocoa-deep/50 backdrop-blur-[3px]"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={close}
            aria-hidden="true"
          />
          <motion.div
            ref={panelRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby="checkout-title"
            tabIndex={-1}
            initial={{ opacity: 0, y: 60 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 60 }}
            transition={{ duration: 0.45, ease }}
            className="grain relative flex max-h-[94dvh] outline-none w-full max-w-4xl flex-col overflow-hidden rounded-t-[2rem] bg-cream shadow-[var(--shadow-lift)] sm:rounded-[2rem]"
          >
            {/* header */}
            <div className="flex items-center justify-between gap-3 border-b border-dashed border-cocoa/15 px-5 py-4 sm:px-8">
              <button
                type="button"
                onClick={() => {
                  close()
                  openCart()
                }}
                className="inline-flex min-h-11 items-center gap-1.5 rounded-full px-2 text-sm font-semibold text-cocoa/75 hover:text-cocoa"
              >
                <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                <span className="hidden sm:inline">Back to cart</span>
                <span className="sm:hidden">Cart</span>
              </button>
              <h2 id="checkout-title" className="font-serif text-xl font-medium sm:text-2xl">
                {sentUrl ? 'Almost there!' : 'Checkout'}
              </h2>
              <button
                type="button"
                onClick={close}
                aria-label="Close checkout"
                className="grid h-11 w-11 place-items-center rounded-full bg-vanilla transition-colors hover:bg-butter"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            <div className="overflow-y-auto overscroll-contain">
              {sentUrl ? (
                /* ── after WhatsApp opened ── */
                <div className="mx-auto max-w-lg px-6 py-10 text-center sm:py-14">
                  <span className="mx-auto grid h-20 w-20 place-items-center rounded-full bg-[#25D366]/15 text-[#128C4A]">
                    <WhatsAppIcon className="h-10 w-10" />
                  </span>
                  <h3 className="mt-6 font-serif text-3xl font-medium">One last step — press Send ♡</h3>
                  <p className="mt-4 leading-relaxed text-cocoa/75">
                    We’ve opened WhatsApp with your order already typed out. <strong className="text-cocoa">Your order is only
                    placed once you press Send in WhatsApp.</strong> We’ll reply there to confirm availability and delivery.
                  </p>
                  <div className="mt-8 flex flex-col gap-3">
                    <a
                      href={sentUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-13 items-center justify-center gap-2 rounded-full bg-[#1f9e55] px-6 py-3.5 font-semibold text-white transition-colors hover:bg-[#178746]"
                    >
                      <ExternalLink className="h-4 w-4" aria-hidden="true" />
                      WhatsApp didn’t open? Open it again
                    </a>
                    <button
                      type="button"
                      onClick={finish}
                      className="min-h-12 rounded-full border-2 border-cocoa/80 px-6 font-semibold transition-colors hover:bg-cocoa hover:text-cream"
                    >
                      I’ve sent my order — clear my cart
                    </button>
                    <button
                      type="button"
                      onClick={() => setSentUrl(null)}
                      className="min-h-11 text-sm font-medium text-cocoa/70 underline-offset-4 hover:underline"
                    >
                      Go back and edit my order
                    </button>
                  </div>
                  <Tagline className="mt-10 justify-center text-cocoa/80" lineClass="w-8" />
                </div>
              ) : items.length === 0 ? (
                <div className="px-6 py-16 text-center">
                  <p className="font-serif text-2xl">Your cart is empty.</p>
                  <a href="#cheesecakes" onClick={close} className="mt-4 inline-block font-semibold text-honey underline underline-offset-4">
                    Browse cheesecakes
                  </a>
                </div>
              ) : (
                /* ── form ── */
                <form noValidate onSubmit={placeOrder} className="grid gap-8 px-5 py-6 sm:px-8 sm:py-8 md:grid-cols-[1.2fr_1fr]">
                  <div className="space-y-5">
                    <div>
                      <p className="font-script text-2xl leading-none text-honey">almost yours…</p>
                      <p className="mt-2 text-cocoa/70">Tell us where to bring the happiness. No account needed.</p>
                    </div>
                    {fields.map((f) => (
                      <Field
                        key={f.name}
                        field={f}
                        value={customer[f.name]}
                        error={touched[f.name] ? errors[f.name] : undefined}
                        onChange={update}
                        onBlur={blur}
                      />
                    ))}
                  </div>

                  <div className="flex flex-col gap-5 md:sticky md:top-0 md:self-start">
                    <OrderSummary items={items} count={count} subtotal={subtotal} delivery={delivery} freeDelivery={freeDelivery} total={total} />

                    {!isWhatsappConfigured && import.meta.env.DEV && (
                      <p className="rounded-xl bg-blush px-4 py-3 text-xs text-cocoa">
                        <strong>Developer note:</strong> set <code>WHATSAPP_BUSINESS_NUMBER</code> in{' '}
                        <code>src/data/site.js</code> — WhatsApp can’t open a chat until it’s a real number.
                      </p>
                    )}

                    <div>
                      <motion.button
                        type="submit"
                        whileTap={{ scale: 0.97 }}
                        className="flex min-h-14 w-full items-center justify-center gap-2.5 rounded-full bg-[#1f9e55] px-6 text-base font-semibold text-white shadow-[0_14px_30px_-14px_rgb(31_158_85/0.9)] transition-colors hover:bg-[#178746]"
                      >
                        <WhatsAppIcon className="h-5 w-5" />
                        Place Order on WhatsApp
                      </motion.button>
                      <p className="mt-3 flex items-start gap-2 text-xs leading-relaxed text-cocoa/65">
                        <Send className="mt-0.5 h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                        <span>
                          WhatsApp will open with your order pre-filled. Just press <strong>Send</strong> to place it —
                          we’ll confirm the details with you there. No payment is taken on this website.
                        </span>
                      </p>
                    </div>
                  </div>
                </form>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  )
}

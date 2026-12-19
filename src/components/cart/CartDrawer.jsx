import { AnimatePresence, motion } from 'motion/react'
import { ArrowRight, ShoppingBag, Trash2, X } from 'lucide-react'
import { useCart } from '../../context/cart'
import useOverlay from '../../hooks/useOverlay'
import { formatPrice } from '../../lib/order'
import { site } from '../../data/site'
import { ease } from '../motion'
import Img from '../Img'
import QuantityStepper from './QuantityStepper'
import { Heart, Sparkle } from '../Doodles'

function EmptyCart({ onBrowse }) {
  return (
    <div className="flex flex-1 flex-col items-center justify-center px-8 py-16 text-center">
      <div className="relative grid h-28 w-28 place-items-center rounded-full bg-vanilla">
        <ShoppingBag className="h-11 w-11 text-cocoa/70" strokeWidth={1.4} aria-hidden="true" />
        <Sparkle className="absolute -top-1 right-1 h-6 w-6 text-caramel" />
        <Heart className="absolute bottom-2 -left-2 h-6 w-6 text-caramel" filled />
      </div>
      <h3 className="mt-7 font-serif text-3xl font-medium">Your cart is feeling a little empty.</h3>
      <p className="mt-3 max-w-xs text-cocoa/70">Good things come in tubs — pick your favourites and we’ll do the rest.</p>
      <a
        href="#cheesecakes"
        onClick={onBrowse}
        className="mt-8 inline-flex min-h-12 items-center gap-2 rounded-full bg-cocoa px-6 font-semibold text-cream transition-colors hover:bg-cocoa-deep"
      >
        Browse cheesecakes <ArrowRight className="h-4 w-4" aria-hidden="true" />
      </a>
    </div>
  )
}

export default function CartDrawer() {
  const { items, count, subtotal, delivery, freeDelivery, toFreeDelivery, total, isCartOpen, closeCart, increment, decrement, removeItem, openCheckout, maxQty } =
    useCart()
  const panelRef = useOverlay(isCartOpen, closeCart)

  return (
    <AnimatePresence>
      {isCartOpen && (
        <div className="fixed inset-0 z-[70]">
          <motion.div
            className="absolute inset-0 bg-cocoa-deep/45 backdrop-blur-[2px]"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            onClick={closeCart}
            aria-hidden="true"
          />
          <motion.aside
            ref={panelRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby="cart-title"
            tabIndex={-1}
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.5, ease }}
            className="grain absolute inset-y-0 right-0 flex outline-none w-full max-w-md flex-col bg-cream shadow-[-20px_0_60px_-20px_rgb(50_25_15/0.4)] sm:rounded-l-[2rem]"
          >
            {/* header */}
            <div className="flex items-center justify-between border-b border-dashed border-cocoa/15 px-6 py-5">
              <div>
                <p className="font-script text-xl leading-none text-honey">your sweet cart</p>
                <h2 id="cart-title" className="mt-1 font-serif text-2xl font-medium">
                  {count ? `${count} little tub${count === 1 ? '' : 's'} of happiness` : 'Your Cart'}
                </h2>
              </div>
              <button
                type="button"
                onClick={closeCart}
                aria-label="Close cart"
                className="grid h-11 w-11 place-items-center rounded-full bg-vanilla transition-colors hover:bg-butter"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            {items.length === 0 ? (
              <EmptyCart onBrowse={closeCart} />
            ) : (
              <>
                <ul className="flex-1 space-y-3 overflow-y-auto overscroll-contain px-4 py-5 sm:px-6">
                  <AnimatePresence initial={false}>
                    {items.map(({ product, qty }) => (
                      <motion.li
                        key={product.id}
                        layout
                        initial={{ opacity: 0, y: 12 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, x: 60, transition: { duration: 0.25 } }}
                        transition={{ duration: 0.35, ease }}
                        className="flex gap-4 rounded-[1.4rem] border border-cocoa/10 bg-ivory p-3"
                      >
                        <Img
                          id={product.image}
                          src={product.src}
                          alt=""
                          ratio={1}
                          widths={[160, 240]}
                          sizes="96px"
                          className="h-24 w-24 shrink-0 rounded-2xl object-cover"
                        />
                        <div className="flex min-w-0 flex-1 flex-col">
                          <div className="flex items-start justify-between gap-2">
                            <div className="min-w-0">
                              <h3 className="font-serif text-lg leading-snug font-medium">{product.name}</h3>
                              {product.flavour && <p className="text-xs text-cocoa/55">{product.flavour}</p>}
                            </div>
                            <button
                              type="button"
                              onClick={() => removeItem(product.id)}
                              aria-label={`Remove ${product.name} from cart`}
                              className="-mt-1 -mr-1 grid h-9 w-9 shrink-0 place-items-center rounded-full text-cocoa/55 transition-colors hover:bg-blush hover:text-strawberry"
                            >
                              <Trash2 className="h-4 w-4" aria-hidden="true" />
                            </button>
                          </div>
                          <p className="text-sm text-cocoa/65">{formatPrice(product.price)} each</p>
                          <div className="mt-auto flex items-end justify-between gap-2 pt-2">
                            <QuantityStepper
                              size="sm"
                              qty={qty}
                              max={maxQty}
                              label={product.name}
                              onIncrement={() => increment(product.id)}
                              onDecrement={() => decrement(product.id)}
                            />
                            <span className="font-serif text-lg font-semibold tabular-nums">
                              {formatPrice(product.price * qty)}
                            </span>
                          </div>
                        </div>
                      </motion.li>
                    ))}
                  </AnimatePresence>
                </ul>

                {/* footer */}
                <div className="border-t border-cocoa/10 bg-ivory/80 px-6 pt-5 pb-[max(1.25rem,env(safe-area-inset-bottom))] backdrop-blur">
                  <dl className="space-y-1.5 text-sm">
                    <div className="flex justify-between">
                      <dt className="text-cocoa/70">
                        Subtotal · {count} item{count === 1 ? '' : 's'}
                      </dt>
                      <dd className="font-semibold tabular-nums">{formatPrice(subtotal)}</dd>
                    </div>
                    <div className="flex justify-between">
                      <dt className="text-cocoa/70">Delivery charges</dt>
                      <dd className="font-semibold tabular-nums">
                        {freeDelivery ? (
                          <>
                            <s className="mr-1.5 font-normal text-cocoa/45">{formatPrice(site.deliveryCharge)}</s>
                            <span className="text-honey">FREE</span>
                          </>
                        ) : (
                          formatPrice(delivery)
                        )}
                      </dd>
                    </div>
                  </dl>
                  <p className={`mt-2 rounded-xl px-3 py-2 text-xs font-semibold ${freeDelivery ? 'bg-butter/50 text-cocoa' : 'bg-blush/40 text-cocoa/80'}`}>
                    {freeDelivery
                      ? 'Yay! You’ve unlocked free delivery ♡'
                      : `Add ${formatPrice(toFreeDelivery)} more for free delivery`}
                  </p>
                  <div className="mt-2 flex items-baseline justify-between border-t border-dashed border-cocoa/20 pt-2">
                    <span className="font-semibold">Total</span>
                    <motion.span
                      key={total}
                      initial={{ scale: 1.08 }}
                      animate={{ scale: 1 }}
                      className="font-serif text-2xl font-semibold tabular-nums"
                    >
                      {formatPrice(total)}
                    </motion.span>
                  </div>
                  <p className="mt-1 text-xs text-cocoa/55">Delivery details are confirmed with you on WhatsApp.</p>
                  <motion.button
                    type="button"
                    onClick={openCheckout}
                    whileTap={{ scale: 0.97 }}
                    className="group mt-4 flex min-h-14 w-full items-center justify-center gap-2 rounded-full bg-cocoa text-base font-semibold text-cream shadow-[0_12px_28px_-12px_rgb(50_25_15/0.7)] transition-colors hover:bg-cocoa-deep"
                  >
                    Proceed to Checkout
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                  </motion.button>
                  <button
                    type="button"
                    onClick={closeCart}
                    className="mt-2 min-h-11 w-full text-sm font-medium text-cocoa/70 underline-offset-4 hover:underline"
                  >
                    Keep browsing
                  </button>
                </div>
              </>
            )}
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  )
}

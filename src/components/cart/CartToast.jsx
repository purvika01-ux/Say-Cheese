import { AnimatePresence, motion } from 'motion/react'
import { Check } from 'lucide-react'
import { useCart } from '../../context/cart'
import Img from '../Img'

/** "Added to your sweet cart ♡" notification. */
export default function CartToast() {
  const { toast, openCart, dismissToast, isCartOpen, isCheckoutOpen } = useCart()
  const visible = toast && !isCartOpen && !isCheckoutOpen

  return (
    <div
      aria-live="polite"
      className="pointer-events-none fixed inset-x-0 bottom-24 z-[80] grid justify-items-center px-4 lg:bottom-8"
    >
      <AnimatePresence>
        {visible && (
          <motion.div
            key={toast.key}
            role="status"
            initial={{ opacity: 0, y: 24, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.97 }}
            transition={{ type: 'spring', stiffness: 380, damping: 26 }}
            className="pointer-events-auto col-start-1 row-start-1 flex w-full max-w-sm items-center gap-3 rounded-[1.4rem] border border-cocoa/10 bg-ivory p-2.5 pr-3 shadow-[var(--shadow-lift)]"
          >
            {toast.product ? (
              <span className="relative shrink-0">
                <Img id={toast.product.image} src={toast.product.src} alt="" ratio={1} widths={[120]} sizes="56px" className="h-14 w-14 rounded-xl object-cover" />
                <span className="absolute -right-1.5 -bottom-1.5 grid h-6 w-6 place-items-center rounded-full bg-caramel text-cocoa-deep ring-2 ring-ivory">
                  <Check className="h-3.5 w-3.5" strokeWidth={3} aria-hidden="true" />
                </span>
              </span>
            ) : null}
            <div className="min-w-0 flex-1">
              <p className="font-semibold">{toast.message}</p>
              {toast.product && <p className="truncate text-sm text-cocoa/65">{toast.product.name}{toast.product.flavour ? ` · ${toast.product.flavour}` : ''}</p>}
            </div>
            {toast.product && (
              <button
                type="button"
                onClick={() => {
                  dismissToast()
                  openCart()
                }}
                className="min-h-10 shrink-0 rounded-full bg-cocoa px-4 text-sm font-semibold text-cream transition-colors hover:bg-cocoa-deep"
              >
                View cart
              </button>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

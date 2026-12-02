import { AnimatePresence, motion } from 'motion/react'
import { ArrowRight, ShoppingBag } from 'lucide-react'
import { useCart } from '../../context/cart'
import { formatPrice } from '../../lib/order'

/** Sticky "view cart" bar on phones & tablets whenever the cart has items. */
export default function MobileCartBar() {
  const { count, subtotal, openCart, isCartOpen, isCheckoutOpen } = useCart()
  const show = count > 0 && !isCartOpen && !isCheckoutOpen

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          initial={{ y: 120 }}
          animate={{ y: 0 }}
          exit={{ y: 120 }}
          transition={{ type: 'spring', stiffness: 260, damping: 28 }}
          className="fixed inset-x-0 bottom-0 z-40 px-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] lg:hidden"
        >
          <button
            type="button"
            onClick={openCart}
            className="flex min-h-14 w-full items-center gap-3 rounded-full bg-cocoa py-2 pr-5 pl-2 text-left text-cream shadow-[0_16px_40px_-12px_rgb(50_25_15/0.7)] active:scale-[0.98]"
          >
            <span className="relative grid h-11 w-11 shrink-0 place-items-center rounded-full bg-caramel text-cocoa-deep">
              <ShoppingBag className="h-5 w-5" aria-hidden="true" />
            </span>
            <span className="flex-1 leading-tight">
              <span className="block text-sm text-cream/75">
                {count} item{count === 1 ? '' : 's'} in your cart
              </span>
              <span className="font-serif text-lg font-semibold">{formatPrice(subtotal)}</span>
            </span>
            <span className="flex items-center gap-1.5 font-semibold">
              View cart <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </span>
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

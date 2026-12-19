import { AnimatePresence, motion } from 'motion/react'
import { ShoppingBag } from 'lucide-react'
import { useCart } from '../../context/cart'

/** Navbar bag icon with an animated item count. */
export default function CartButton() {
  const { count, openCart } = useCart()
  return (
    <button
      type="button"
      onClick={openCart}
      aria-label={count ? `Open cart, ${count} item${count === 1 ? '' : 's'}` : 'Open cart (empty)'}
      className="relative grid h-10 w-10 shrink-0 sm:h-11 sm:w-11 place-items-center rounded-full border border-cocoa/15 bg-ivory text-cocoa transition-colors hover:bg-butter active:scale-95"
    >
      <motion.span key={`bag-${count}`} initial={{ rotate: count ? -14 : 0 }} animate={{ rotate: 0 }} transition={{ type: 'spring', stiffness: 300, damping: 10 }}>
        <ShoppingBag className="h-5 w-5" strokeWidth={1.9} aria-hidden="true" />
      </motion.span>
      <AnimatePresence>
        {count > 0 && (
          <motion.span
            key={count}
            initial={{ scale: 0.3, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.3, opacity: 0 }}
            transition={{ type: 'spring', stiffness: 500, damping: 18 }}
            className="absolute -top-1 -right-1 grid h-5 min-w-5 place-items-center rounded-full bg-caramel px-1 text-[0.7rem] font-bold text-cocoa-deep ring-2 ring-cream"
            aria-hidden="true"
          >
            {count}
          </motion.span>
        )}
      </AnimatePresence>
    </button>
  )
}

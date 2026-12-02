import { Minus, Plus } from 'lucide-react'
import { AnimatePresence, motion } from 'motion/react'

export default function QuantityStepper({ qty, onIncrement, onDecrement, max = 20, label, size = 'md' }) {
  const btn =
    size === 'sm'
      ? 'h-9 w-9'
      : 'h-10 w-10'
  return (
    <div
      role="group"
      aria-label={`Quantity for ${label}`}
      className="inline-flex items-center rounded-full border border-cocoa/15 bg-ivory p-0.5"
    >
      <button
        type="button"
        onClick={onDecrement}
        disabled={qty <= 1}
        aria-label={`Decrease quantity of ${label}`}
        className={`grid ${btn} place-items-center rounded-full transition-colors hover:bg-butter active:scale-90 disabled:cursor-not-allowed disabled:opacity-35 disabled:hover:bg-transparent`}
      >
        <Minus className="h-4 w-4" aria-hidden="true" />
      </button>
      <span className="relative grid w-8 place-items-center overflow-hidden font-semibold tabular-nums" aria-live="polite">
        <AnimatePresence mode="popLayout" initial={false}>
          <motion.span
            key={qty}
            initial={{ y: 12, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -12, opacity: 0 }}
            transition={{ duration: 0.18 }}
          >
            {qty}
          </motion.span>
        </AnimatePresence>
      </span>
      <button
        type="button"
        onClick={onIncrement}
        disabled={qty >= max}
        aria-label={`Increase quantity of ${label}`}
        className={`grid ${btn} place-items-center rounded-full transition-colors hover:bg-butter active:scale-90 disabled:cursor-not-allowed disabled:opacity-35`}
      >
        <Plus className="h-4 w-4" aria-hidden="true" />
      </button>
    </div>
  )
}

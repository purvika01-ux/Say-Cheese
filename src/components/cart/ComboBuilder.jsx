import { useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { Lock, Minus, Plus, ShoppingBag, Truck, X } from 'lucide-react'
import { useCart } from '../../context/cart'
import useOverlay from '../../hooks/useOverlay'
import { products, productById } from '../../data/products'
import { mrpOf, picksNeeded } from '../../data/combos'
import { formatPrice } from '../../lib/order'
import { ease } from '../motion'
import Img from '../Img'
import Amount from '../Amount'

/**
 * "Build your box" window: the included tub is locked in, the customer fills the other slots
 * (the same flavour more than once is fine), then adds the whole box to the cart.
 */
function Builder({ combo, onClose }) {
  const { addCombo } = useCart()
  const [counts, setCounts] = useState({}) // product id → how many picked
  const needed = picksNeeded(combo)
  const picked = Object.values(counts).reduce((a, b) => a + b, 0)
  const full = picked === needed
  const picks = Object.entries(counts).flatMap(([id, n]) => Array(n).fill(id))
  const worth =
    combo.included.reduce((sum, id) => sum + mrpOf(id), 0) + picks.reduce((sum, id) => sum + mrpOf(id), 0)

  const change = (id, d) =>
    setCounts((c) => {
      const n = (c[id] ?? 0) + d
      if (n < 0 || (d > 0 && picked >= needed)) return c
      return { ...c, [id]: n }
    })

  const add = () => {
    if (!full) return
    addCombo(combo.id, picks)
    onClose()
  }

  return (
    <>
      {/* header */}
      <div className="flex items-start justify-between gap-3 border-b border-dashed border-cocoa/15 px-5 py-4 sm:px-7">
        <div className="min-w-0">
          <p className="font-script text-xl leading-none text-honey">build your box</p>
          <h2 id="combo-title" className="mt-1 font-serif text-2xl font-medium">
            {combo.name} · <Amount value={combo.price} className="font-bold tracking-tight text-cocoa" />
          </h2>
        </div>
        <button
          type="button"
          onClick={onClose}
          aria-label="Close"
          className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-vanilla transition-colors hover:bg-butter"
        >
          <X className="h-5 w-5" aria-hidden="true" />
        </button>
      </div>

      <div className="flex-1 overflow-y-auto overscroll-contain px-5 py-5 sm:px-7">
        {/* always included */}
        {combo.included.map((id) => {
          const p = productById[id]
          return (
            <div key={id} className="flex items-center gap-3 rounded-[1.2rem] bg-cocoa p-2.5 pr-4 text-cream">
              <Img src={p.src} alt="" sizes="64px" className="h-14 w-14 shrink-0 rounded-xl object-cover" />
              <div className="min-w-0 flex-1">
                <p className="font-serif text-lg leading-tight">{p.name}</p>
                <p className="text-xs text-cream/70">{p.flavour} · always in the box</p>
              </div>
              <Lock className="h-4 w-4 shrink-0 text-butter" aria-label="Included" />
            </div>
          )
        })}

        {/* picks counter */}
        <div className="mt-6 flex items-center justify-between gap-3">
          <p className="font-semibold">
            Pick any {needed} <span className="font-normal text-cocoa/60">(the same one twice is fine)</span>
          </p>
          <p className="shrink-0 text-sm font-semibold tabular-nums text-honey" aria-live="polite">
            {picked} of {needed}
          </p>
        </div>
        <div className="mt-2 flex gap-1.5" aria-hidden="true">
          {Array.from({ length: needed }).map((_, i) => (
            <span key={i} className={`h-1.5 flex-1 rounded-full transition-colors duration-300 ${i < picked ? 'bg-caramel' : 'bg-cocoa/10'}`} />
          ))}
        </div>

        {/* flavours */}
        <ul className="mt-4 space-y-2.5">
          {products.map((p) => {
            const n = counts[p.id] ?? 0
            return (
              <li
                key={p.id}
                className={`flex items-center gap-3 rounded-[1.2rem] border p-2.5 transition-colors ${n ? 'border-caramel bg-butter/30' : 'border-cocoa/10 bg-ivory'}`}
              >
                <Img src={p.src} alt="" sizes="64px" className="h-14 w-14 shrink-0 rounded-xl object-cover" />
                <div className="min-w-0 flex-1">
                  <p className="font-serif text-lg leading-tight">{p.name}</p>
                  <p className="truncate text-xs text-cocoa/60">{p.flavour}</p>
                </div>
                <div role="group" aria-label={`How many ${p.name}`} className="inline-flex shrink-0 items-center rounded-full border border-cocoa/15 bg-ivory p-0.5">
                  <button
                    type="button"
                    onClick={() => change(p.id, -1)}
                    disabled={n === 0}
                    aria-label={`One less ${p.name}`}
                    className="grid h-9 w-9 place-items-center rounded-full transition-colors hover:bg-butter disabled:cursor-not-allowed disabled:opacity-30 disabled:hover:bg-transparent"
                  >
                    <Minus className="h-4 w-4" aria-hidden="true" />
                  </button>
                  <span className="w-6 text-center font-semibold tabular-nums">{n}</span>
                  <button
                    type="button"
                    onClick={() => change(p.id, 1)}
                    disabled={full}
                    aria-label={`One more ${p.name}`}
                    className="grid h-9 w-9 place-items-center rounded-full transition-colors hover:bg-butter disabled:cursor-not-allowed disabled:opacity-30 disabled:hover:bg-transparent"
                  >
                    <Plus className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              </li>
            )
          })}
        </ul>
      </div>

      {/* footer */}
      <div className="border-t border-cocoa/10 bg-ivory/80 px-5 pt-4 pb-[max(1rem,env(safe-area-inset-bottom))] backdrop-blur sm:px-7">
        <div className="flex items-center justify-between gap-3 text-sm">
          <span className="inline-flex items-center gap-1.5 font-semibold text-honey">
            <Truck className="h-4 w-4" aria-hidden="true" /> Free delivery
          </span>
          {full && worth > combo.price && (
            <span className="text-cocoa/65">
              Worth <s>{formatPrice(worth)}</s> · you save <strong className="text-cocoa">{formatPrice(worth - combo.price)}</strong>
            </span>
          )}
        </div>
        <motion.button
          type="button"
          onClick={add}
          disabled={!full}
          whileTap={full ? { scale: 0.97 } : undefined}
          className="mt-3 flex min-h-14 w-full items-center justify-center gap-2 rounded-full bg-cocoa text-base font-semibold text-cream shadow-[0_12px_28px_-12px_rgb(50_25_15/0.7)] transition-colors hover:bg-cocoa-deep disabled:cursor-not-allowed disabled:bg-cocoa/35 disabled:shadow-none"
        >
          <ShoppingBag className="h-4 w-4" aria-hidden="true" />
          {full ? (
            <>
              Add box to cart · <Amount value={combo.price} />
            </>
          ) : (
            `Pick ${needed - picked} more`
          )}
        </motion.button>
      </div>
    </>
  )
}

export default function ComboBuilder({ combo, onClose }) {
  const open = Boolean(combo)
  const panelRef = useOverlay(open, onClose)

  return (
    <AnimatePresence>
      {open && (
        <div className="fixed inset-0 z-[75] flex items-end justify-center sm:items-center sm:p-6">
          <motion.div
            className="absolute inset-0 bg-cocoa-deep/50 backdrop-blur-[3px]"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            aria-hidden="true"
          />
          <motion.div
            ref={panelRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby="combo-title"
            tabIndex={-1}
            initial={{ opacity: 0, y: 60 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 60 }}
            transition={{ duration: 0.45, ease }}
            className="grain relative flex max-h-[92dvh] w-full max-w-lg flex-col overflow-hidden rounded-t-[2rem] bg-cream shadow-[var(--shadow-lift)] outline-none sm:rounded-[2rem]"
          >
            {/* key: a fresh, empty box every time it opens */}
            <Builder key={combo.id} combo={combo} onClose={onClose} />
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  )
}

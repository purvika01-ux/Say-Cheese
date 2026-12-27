import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, LayoutGroup, motion } from 'motion/react'
import { Check, ShoppingBag, Truck } from 'lucide-react'
import Img from '../components/Img'
import Amount from '../components/Amount'
import SectionHeading from '../components/SectionHeading'
import Reveal from '../components/Reveal'
import { ease } from '../components/motion'
import { Heart, Sparkle } from '../components/Doodles'
import { productById, products } from '../data/products'
import { combos, comboWorthFrom, picksNeeded } from '../data/combos'
import ComboBuilder from '../components/cart/ComboBuilder'
import { useCart } from '../context/cart'

const categories = ['All', ...new Set(products.map((p) => p.category)), ...(combos.length ? ['Combos'] : [])]
const hasLaunchOffer = products.some((p) => p.mrp && p.mrp > p.price)

// Cards sit on a 4-column (tablet) / 6-column (desktop) grid, two columns each,
// so a short last row (e.g. 3 + 2) is centred instead of leaving a gap.
function placementFor(i, n) {
  const cls = []
  const smCentre = n % 2 === 1 && i === n - 1
  if (smCentre) cls.push('sm:col-start-2')
  const r = n % 3
  if (r === 2 && i === n - 2) cls.push('lg:col-start-2')
  else if (r === 1 && i === n - 1) cls.push('lg:col-start-3')
  else if (smCentre) cls.push('lg:col-start-auto')
  return cls.join(' ')
}

function AddToCartButton({ product }) {
  const { addItem } = useCart()
  const [justAdded, setJustAdded] = useState(false)
  const timer = useRef()
  useEffect(() => () => clearTimeout(timer.current), [])

  const add = () => {
    addItem(product.id)
    setJustAdded(true)
    clearTimeout(timer.current)
    timer.current = setTimeout(() => setJustAdded(false), 1400)
  }

  return (
    <motion.button
      type="button"
      onClick={add}
      whileTap={{ scale: 0.93 }}
      aria-label={`Add ${product.name} to cart`}
      className={`relative inline-flex min-h-12 shrink-0 items-center gap-2 overflow-hidden rounded-full px-5 text-sm font-semibold transition-colors duration-300 ${
        justAdded ? 'bg-caramel text-cocoa-deep' : 'bg-cocoa text-cream hover:bg-cocoa-deep'
      }`}
    >
      <AnimatePresence mode="wait" initial={false}>
        <motion.span
          key={justAdded ? 'added' : 'add'}
          initial={{ y: 14, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: -14, opacity: 0 }}
          transition={{ duration: 0.18 }}
          className="flex items-center gap-2"
        >
          {justAdded ? (
            <>
              <Check className="h-4 w-4" strokeWidth={3} aria-hidden="true" /> Added
            </>
          ) : (
            <>
              <ShoppingBag className="h-4 w-4" aria-hidden="true" /> Add to Cart
            </>
          )}
        </motion.span>
      </AnimatePresence>
    </motion.button>
  )
}

function Price({ product }) {
  const { price, mrp } = product
  const onOffer = mrp && mrp > price
  return (
    <p className="leading-none">
      <span className="sr-only">{onOffer ? `Launch price ₹${price}, was ₹${mrp}` : `Price ₹${price}`}</span>
      <span aria-hidden="true" className="flex items-baseline gap-2">
        <Amount value={price} className="text-[1.75rem] font-bold tracking-tight text-cocoa" />
        {onOffer && (
          // One text run, so the line-through is a single unbroken strike across ₹ and digits.
          <s className="font-sans text-lg font-medium text-neutral-400 tabular-nums decoration-neutral-400 decoration-[1.5px]">
            ₹{Number(mrp).toLocaleString('en-IN')}
          </s>
        )}
      </span>
      {onOffer && (
        <span aria-hidden="true" className="mt-2 block whitespace-nowrap text-[0.66rem] font-bold tracking-[0.12em] text-honey uppercase">
          Save ₹{mrp - price}
        </span>
      )}
    </p>
  )
}

function ProductCard({ product, number, placement = '' }) {
  const { qtyOf } = useCart()
  const inCart = qtyOf(product.id)
  const special = product.special
  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 36 }}
      whileInView={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.95, transition: { duration: 0.2 } }}
      viewport={{ once: false, margin: '0px 0px -60px 0px' }}
      transition={{ duration: 0.7, ease }}
      className={`group relative flex flex-col rounded-[2rem] bg-ivory p-3 shadow-[var(--shadow-soft)] ring-1 ring-cocoa/10 transition-shadow duration-500 hover:shadow-[var(--shadow-lift)] ${placement}`}
    >
      {/* image */}
      <div className="relative overflow-hidden rounded-[1.6rem] bg-vanilla">
        <Img
          id={product.image}
          src={product.src}
          focusY={product.focusY}
          alt={product.alt}
          ratio={0.85}
          widths={[600, 900, 1200]}
          sizes="(min-width: 1024px) 400px, (min-width: 640px) 45vw, 92vw"
          className={`aspect-[20/17] w-full object-cover transition-transform duration-[1.2s] ease-[cubic-bezier(.22,1,.36,1)] group-hover:scale-110`}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-linear-to-t from-cocoa-deep/25 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100"
        />
        {product.badge && (
          <span className={`absolute top-3 left-3 inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[0.58rem] font-bold tracking-[0.12em] sm:top-4 sm:left-4 sm:px-3 sm:text-[0.6rem] uppercase shadow-sm ${special ? 'bg-caramel text-cocoa-deep' : 'bg-cocoa text-butter'}`}>
            <Sparkle className={`h-2.5 w-2.5 ${special ? 'text-cocoa-deep' : 'text-caramel'}`} />
            {product.badge}
          </span>
        )}
        {product.highlight && (
          <span className="absolute top-3 right-3 inline-flex items-center rounded-full bg-cocoa px-2.5 py-1 text-[0.58rem] font-bold tracking-[0.12em] text-butter uppercase shadow-sm sm:top-4 sm:right-4 sm:px-3 sm:text-[0.6rem]">
            {product.highlight}
          </span>
        )}
        <AnimatePresence>
          {inCart > 0 && (
            <motion.span
              initial={{ scale: 0.5, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.5, opacity: 0 }}
              className={`absolute right-4 ${product.highlight ? 'bottom-4' : 'top-4'} rounded-full bg-ivory/95 px-3 py-1.5 text-xs font-semibold shadow-sm backdrop-blur`}
            >
              {inCart} in cart ♡
            </motion.span>
          )}
        </AnimatePresence>
      </div>

      {/* text */}
      <div className="flex flex-1 flex-col px-3 pt-5 pb-3">
        <div className="flex items-center gap-3 text-[0.7rem] font-semibold tracking-[0.2em] text-honey uppercase">
          <span>No. {String(number).padStart(2, '0')}</span>
          <span className="h-px flex-1 bg-caramel/40" aria-hidden="true" />
          <span>{product.category}</span>
        </div>
        <div className="mt-3 flex items-center justify-between gap-3">
          <h3 className="min-w-0 font-serif text-[1.6rem] leading-tight font-medium">{product.name}</h3>
          {product.highlight && (
            <span className="shrink-0 rounded-full border border-caramel/60 px-2.5 py-1 text-[0.62rem] font-bold tracking-[0.12em] whitespace-nowrap text-honey uppercase">
              {product.highlight}
            </span>
          )}
        </div>
        {product.flavour && (
          // 22px flavour line on a 32px line with no top margin: the same height as a 4px gap + 28px line,
          // so the description stays put and the bigger text sits closer to the name.
          <p className="font-script text-[1.375rem] leading-8 text-honey">{product.flavour}</p>
        )}
        <p className="mt-2 flex-1 text-[0.95rem] leading-relaxed text-cocoa/70">{product.description}</p>
        <div className="mt-5 flex items-center justify-between gap-3 border-t border-dashed border-cocoa/15 pt-4">
          <Price product={product} />
          <AddToCartButton product={product} />
        </div>
      </div>
    </motion.article>
  )
}

// "Add to Cart" for a fixed combo (every tub included, nothing to pick)
function AddComboButton({ combo }) {
  const { addCombo } = useCart()
  const [justAdded, setJustAdded] = useState(false)
  const timer = useRef()
  useEffect(() => () => clearTimeout(timer.current), [])

  const add = () => {
    addCombo(combo.id, [])
    setJustAdded(true)
    clearTimeout(timer.current)
    timer.current = setTimeout(() => setJustAdded(false), 1400)
  }

  return (
    <motion.button
      type="button"
      onClick={add}
      whileTap={{ scale: 0.93 }}
      aria-label={`Add ${combo.name} to cart`}
      className={`inline-flex min-h-12 shrink-0 items-center gap-2 rounded-full px-5 text-sm font-semibold transition-colors duration-300 ${
        justAdded ? 'bg-caramel text-cocoa-deep' : 'bg-cocoa text-cream hover:bg-cocoa-deep'
      }`}
    >
      {justAdded ? (
        <>
          <Check className="h-4 w-4" strokeWidth={3} aria-hidden="true" /> Added
        </>
      ) : (
        <>
          <ShoppingBag className="h-4 w-4" aria-hidden="true" /> Add to Cart
        </>
      )}
    </motion.button>
  )
}

function ComboCard({ combo, onBuild, placement = '' }) {
  const worth = comboWorthFrom(combo)
  const needed = picksNeeded(combo)
  const fixed = needed === 0 // every tub is already chosen
  const included = combo.included.map((id) => productById[id].name).join(' + ')
  return (
    <motion.article
      initial={{ opacity: 0, y: 36 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: false, margin: '0px 0px -60px 0px' }}
      transition={{ duration: 0.7, ease }}
      className={`group relative flex flex-col rounded-[2rem] bg-ivory p-3 shadow-[var(--shadow-soft)] ring-2 ring-caramel/50 transition-shadow duration-500 hover:shadow-[var(--shadow-lift)] ${placement}`}
    >
      {/* image: one photo, or several side by side */}
      <div className="relative flex aspect-[20/17] gap-1 overflow-hidden rounded-[1.6rem] bg-vanilla">
        {combo.photos.map((src, i) => (
          <Img
            key={src}
            src={src}
            alt={i === 0 ? combo.alt : ''}
            sizes={`(min-width: 1024px) ${Math.round(560 / combo.photos.length)}px, ${Math.round(92 / combo.photos.length)}vw`}
            className="h-full min-w-0 flex-1 object-cover transition-transform duration-[1.2s] ease-[cubic-bezier(.22,1,.36,1)] group-hover:scale-110"
          />
        ))}
        <span className="absolute top-3 left-3 inline-flex items-center gap-1 rounded-full bg-caramel px-2.5 py-1 text-[0.58rem] font-bold tracking-[0.12em] text-cocoa-deep uppercase shadow-sm sm:top-4 sm:left-4 sm:px-3 sm:text-[0.6rem]">
          <Sparkle className="h-2.5 w-2.5 text-cocoa-deep" />
          {combo.badge}
        </span>
        <span className="absolute top-3 right-3 inline-flex items-center gap-1 rounded-full bg-cocoa px-2.5 py-1 text-[0.58rem] font-bold tracking-[0.12em] text-butter uppercase shadow-sm sm:top-4 sm:right-4 sm:px-3 sm:text-[0.6rem]">
          <Truck className="h-3 w-3" aria-hidden="true" /> Free delivery
        </span>
      </div>

      {/* text */}
      <div className="flex flex-1 flex-col px-3 pt-5 pb-3">
        <h3 className="font-serif text-[1.6rem] leading-tight font-medium">{combo.name}</h3>
        {/* same as the menu cards: 22px on a 32px line, no top margin (so the description stays put);
            18px below 360px wide, where "2 tubs · Cookie Smile + Golden Smile" would wrap at 22px */}
        <p className="font-script text-lg leading-8 text-honey min-[360px]:text-[1.375rem]">
          {combo.size} tubs · {included}
          {fixed ? '' : ` + any ${needed}`}
        </p>
        <p className="mt-2 flex-1 text-[0.95rem] leading-relaxed text-cocoa/70">{combo.description}</p>
        <div className="mt-5 flex items-center justify-between gap-3 border-t border-dashed border-cocoa/15 pt-4">
          <p className="leading-none">
            <span className="sr-only">
              {fixed ? `Pair price ₹${combo.price}, was ₹${worth}` : `Box price ₹${combo.price}, worth ₹${worth} or more`}
            </span>
            <span aria-hidden="true" className="flex items-baseline gap-2">
              <Amount value={combo.price} className="text-[1.75rem] font-bold tracking-tight text-cocoa" />
              {worth > combo.price && (
                <s className="font-sans text-lg font-medium text-neutral-400 tabular-nums decoration-neutral-400 decoration-[1.5px]">
                  ₹{Number(worth).toLocaleString('en-IN')}
                </s>
              )}
            </span>
            {worth > combo.price && (
              <span aria-hidden="true" className="mt-2 block whitespace-nowrap text-[0.66rem] font-bold tracking-[0.12em] text-honey uppercase">
                Save ₹{worth - combo.price}+
              </span>
            )}
          </p>
          {fixed ? (
            <AddComboButton combo={combo} />
          ) : (
            <motion.button
              type="button"
              onClick={() => onBuild(combo)}
              whileTap={{ scale: 0.93 }}
              className="inline-flex min-h-12 shrink-0 items-center gap-2 rounded-full bg-cocoa px-5 text-sm font-semibold text-cream transition-colors duration-300 hover:bg-cocoa-deep"
            >
              <ShoppingBag className="h-4 w-4" aria-hidden="true" /> Build your box
            </motion.button>
          )}
        </div>
      </div>
    </motion.article>
  )
}

export default function Products() {
  const [active, setActive] = useState('All')
  const [building, setBuilding] = useState(null) // combo whose "build your box" window is open
  const shown = active === 'All' ? products : products.filter((p) => p.category === active)
  const showCombos = combos.length > 0 && (active === 'All' || active === 'Combos')

  return (
    <section id="cheesecakes" aria-labelledby="cheesecakes-title" className="relative -scroll-mt-10 pt-16 pb-6 sm:pt-20 sm:pb-8">
      <Sparkle className="absolute top-24 left-[8%] hidden h-8 w-8 text-caramel md:block" />
      <Heart className="absolute top-40 right-[10%] hidden h-7 w-7 rotate-12 text-caramel md:block" />

      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          id="cheesecakes-title"
          eyebrow="the collection"
          title="A little tub of happiness."
          subtitle="Meet your new favourite obsession."
        />

        {/* launch offer + category filter share one column, so the offer card is exactly as wide as the filter */}
        <div className={`${hasLaunchOffer ? 'mt-8' : 'mt-10'} flex justify-center`}>
          <div className="inline-grid">
            {hasLaunchOffer && (
              // w-0 + min-w-full: the card adds no width of its own and stretches to the filter's width
              <Reveal delay={0.05} className="w-0 min-w-full">
                <p className="flex w-full flex-col items-center gap-1 rounded-[1.4rem] bg-cocoa px-6 py-3.5 text-center text-cream shadow-[var(--shadow-soft)]">
                  <span className="inline-flex items-center gap-1.5 whitespace-nowrap text-[0.8rem] font-bold tracking-[0.2em] text-butter uppercase">
                    <Sparkle className="h-3.5 w-3.5 text-caramel" /> Launch offer <Sparkle className="h-3.5 w-3.5 text-caramel" />
                  </span>
                  <span className="text-sm">
                    <strong className="font-semibold text-butter">₹100 off on every tub ♡</strong>
                  </span>
                  <span className="text-sm text-cream/85">Only till 31st December</span>
                </p>
              </Reveal>
            )}

            {/* category filter */}
            <Reveal delay={0.1} className={`${hasLaunchOffer ? 'mt-6' : ''} flex justify-center`}>
              <LayoutGroup id="filters">
                <div
                  role="group"
                  aria-label="Filter cheesecakes by category"
                  className="flex flex-wrap justify-center gap-0.5 rounded-full bg-vanilla p-1.5 ring-1 ring-cocoa/10 sm:gap-1"
                >
                  {categories.map((c) => (
                    <button
                      key={c}
                      type="button"
                      aria-pressed={active === c}
                      onClick={() => setActive(c)}
                      className={`relative min-h-10 rounded-full px-2 text-[0.8rem] font-semibold whitespace-nowrap transition-colors min-[400px]:px-3.5 sm:px-5 sm:text-sm ${
                        active === c ? 'text-cream' : 'text-cocoa/75 hover:text-cocoa'
                      }`}
                    >
                      {active === c && (
                        <motion.span
                          layoutId="filter-pill"
                          className="absolute inset-0 rounded-full bg-cocoa"
                          transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                        />
                      )}
                      <span className="relative">{c}</span>
                    </button>
                  ))}
                </div>
              </LayoutGroup>
            </Reveal>
          </div>
        </div>

        <motion.div layout className="mt-10 grid gap-7 sm:auto-rows-fr sm:grid-cols-4 lg:grid-cols-6 lg:gap-8">
          <AnimatePresence mode="popLayout">
            {shown.map((p, i) => (
              <ProductCard
                key={p.id}
                product={p}
                number={products.indexOf(p) + 1}
                placement={`sm:col-span-2 ${placementFor(i, shown.length)}`}
              />
            ))}
          </AnimatePresence>
        </motion.div>

        {showCombos && (
          <div className={active === 'Combos' ? '' : 'mt-8 sm:mt-10'}>
            {active === 'All' && (
              <Reveal className="text-center">
                <p className="font-script text-2xl text-honey">smile boxes</p>
                <h3 className="mt-1 font-serif text-3xl font-medium sm:text-4xl">Bigger box, bigger smile.</h3>
                {/* phones: text shrinks with the screen so it stays on one line */}
                <p className="mt-2 text-[clamp(11px,calc((100vw_-_40px)/25),16px)] whitespace-nowrap text-cocoa/70 sm:text-base">
                  Pick your favourites, save more, and get free delivery.
                </p>
              </Reveal>
            )}
            {/* same grid as the menu cards, so 3 boxes sit in one row on desktop and the odd one is centred on tablets */}
            <div className={`${active === 'All' ? 'mt-8' : ''} grid gap-7 sm:auto-rows-fr sm:grid-cols-4 lg:grid-cols-6 lg:gap-8`}>
              {combos.map((c, i) => (
                <ComboCard key={c.id} combo={c} onBuild={setBuilding} placement={`sm:col-span-2 ${placementFor(i, combos.length)}`} />
              ))}
            </div>
          </div>
        )}

        <ComboBuilder combo={building} onClose={() => setBuilding(null)} />

        <Reveal className="mt-10 text-center">
          <p className="font-script text-2xl text-cocoa/80">
            Can’t decide? <span className="text-honey">Good things come in tubs</span> — mix &amp; match as many as you
            like ♡
          </p>
        </Reveal>
      </div>
    </section>
  )
}

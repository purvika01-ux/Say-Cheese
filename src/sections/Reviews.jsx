import { motion } from 'motion/react'
import { Star } from 'lucide-react'
import SectionHeading from '../components/SectionHeading'
import { staggerChild, staggerParent } from '../components/motion'
import { Heart, Sparkle } from '../components/Doodles'
import { reviews } from '../data/content'

const cardTones = ['bg-cream', 'bg-butter/45', 'bg-blush/45', 'bg-cream', 'bg-blush/45', 'bg-butter/45']
const tilts = ['md:-rotate-2', 'md:rotate-1', 'md:-rotate-1', 'md:rotate-2', 'md:-rotate-1', 'md:rotate-1']

export default function Reviews() {
  return (
    <section id="love-notes" aria-labelledby="reviews-title" className="grain relative -scroll-mt-8 overflow-hidden bg-vanilla pt-10 pb-8 sm:pt-12 sm:pb-20">
      <Sparkle className="absolute top-20 right-[12%] h-9 w-9 text-butter" />
      <Heart className="absolute bottom-24 left-[6%] hidden h-8 w-8 -rotate-12 text-caramel md:block" filled />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading id="reviews-title" eyebrow="love notes" title="Sweet words from sweet people." />

        <motion.ul
          variants={staggerParent}
          initial="hidden"
          whileInView="show"
          viewport={{ once: false, margin: '0px 0px -80px 0px' }}
          className="mt-10 grid grid-cols-2 gap-3 sm:mt-12 sm:gap-6 lg:grid-cols-3 lg:gap-8"
        >
          {reviews.map((r, i) => (
            <motion.li
              key={r.name}
              variants={staggerChild}
              className={`group relative flex flex-col rounded-[1.2rem] border border-cocoa/10 p-4 pt-5 shadow-[var(--shadow-soft)] transition-[rotate,translate,box-shadow] duration-500 hover:-translate-y-1.5 hover:shadow-[var(--shadow-lift)] sm:rounded-[1.8rem] sm:p-7 md:hover:rotate-0 ${cardTones[i]} ${tilts[i]}`}
            >
              <span
                aria-hidden="true"
                className="absolute -top-3 left-4 font-serif text-5xl leading-none text-caramel/70 sm:-top-4 sm:left-7 sm:text-7xl"
              >
                “
              </span>
              <div className="flex gap-0.5 text-cocoa sm:gap-1" aria-label="5 out of 5 stars">
                {Array.from({ length: 5 }).map((_, s) => (
                  <Star key={s} className="h-3 w-3 fill-butter sm:h-4 sm:w-4 text-cocoa/70" strokeWidth={1.5} aria-hidden="true" />
                ))}
              </div>
              <blockquote className="mt-3 flex-1 font-serif text-[1.02rem] leading-snug font-medium sm:mt-4 sm:text-[1.45rem]">
                {r.quote}
              </blockquote>
              <footer className="mt-4 flex items-center gap-2 sm:mt-6 sm:gap-3">
                <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-cocoa font-serif text-sm text-cream sm:h-10 sm:w-10 sm:text-base">
                  {r.name.charAt(0)}
                </span>
                <span className="min-w-0 text-xs leading-tight sm:text-sm">
                  <span className="block font-semibold">{r.name}</span>
                  <span className="text-cocoa/60">loves the {r.note}</span>
                </span>
              </footer>
            </motion.li>
          ))}
        </motion.ul>

        <p className="mt-8 text-center text-xs tracking-wide text-cocoa/50">
          Sample reviews for illustration — real customer love notes coming soon ♡
        </p>
      </div>
    </section>
  )
}

import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'motion/react'
import Img from '../components/Img'
import Button from '../components/Button'
import Reveal from '../components/Reveal'
import { ease } from '../components/motion'
import { Float, Heart, Smiley, Sparkle } from '../components/Doodles'
import { ShoppingBag } from 'lucide-react'
import { useCart } from '../context/cart'

export default function CallToAction() {
  const { count, openCart } = useCart()
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const imgY = useTransform(scrollYProgress, [0, 1], [50, -50])
  const rotate = useTransform(scrollYProgress, [0, 1], [-8, 8])

  return (
    <section ref={ref} aria-labelledby="cta-title" className="px-3 py-12 sm:px-5 sm:py-16">
      <motion.div
        initial={{ opacity: 0, scale: 0.96 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 1, ease }}
        className="grain relative mx-auto max-w-7xl overflow-hidden rounded-[2.5rem] bg-butter px-6 py-16 sm:px-12 sm:py-20 lg:rounded-[3.5rem] lg:px-20"
      >
        <div className="dotted-bg absolute inset-0 opacity-60" aria-hidden="true" />
        <div className="absolute -top-24 -left-24 h-72 w-72 rounded-full bg-blush/50 blur-3xl" aria-hidden="true" />

        <div className="relative grid items-center gap-14 lg:grid-cols-[1.15fr_1fr]">
          <div className="text-center lg:text-left">
            <Reveal y={16}>
              <p className="font-script text-[1.7rem] text-cocoa/80">psst… you deserve this</p>
            </Reveal>
            <Reveal delay={0.1}>
              <h2
                id="cta-title"
                className="text-balance mt-2 font-serif text-[2.6rem] leading-[1.02] font-medium tracking-tight sm:text-6xl lg:text-7xl"
              >
                Having a bad day? <em className="font-semibold">Have cheesecake.</em>
              </h2>
            </Reveal>
            <Reveal delay={0.2}>
              <p className="mx-auto mt-6 max-w-md text-lg text-cocoa/80 lg:mx-0">
                Your happiness is just one slice away.
              </p>
            </Reveal>
            <Reveal delay={0.3} className="mt-9 flex flex-col items-center gap-4 sm:flex-row sm:justify-center lg:justify-start">
              <Button
                href="#cheesecakes"
                onClick={(e) => {
                  if (count > 0) {
                    e.preventDefault()
                    openCart()
                  }
                }}
                size="lg"
                icon={ShoppingBag}
                arrow
              >
                Order Your Cheesecake
              </Button>
              <span className="font-script text-2xl text-cocoa/80">you had me at cheesecake ♡</span>
            </Reveal>
          </div>

          <div className="relative mx-auto h-72 w-72 sm:h-96 sm:w-96">
            <motion.div style={{ rotate }} className="absolute inset-0 rounded-full bg-cream" aria-hidden="true" />
            <motion.div
              style={{ y: imgY }}
              className="absolute inset-4 overflow-hidden rounded-full border-[6px] border-cream shadow-[var(--shadow-lift)]"
            >
              <Img
                id="1660099034167-dfc8d706594a"
                alt="Whole Oreo cheesecake topped with cookie crumbs"
                ratio={1}
                widths={[320, 500, 800]}
                sizes="(min-width: 640px) 384px, 288px"
                className="h-full w-full object-cover"
              />
            </motion.div>
            <motion.span
              initial={{ opacity: 0, scale: 0.5 }}
              whileInView={{ opacity: 1, scale: 1, rotate: -10 }}
              viewport={{ once: true }}
              transition={{ type: 'spring', stiffness: 200, damping: 12, delay: 0.5 }}
              className="absolute -top-2 -left-4 rounded-full bg-cocoa px-4 py-2 text-sm font-bold tracking-wide text-cream uppercase shadow-[var(--shadow-soft)]"
            >
              Mood: fixed ✓
            </motion.span>
            <Float className="right-0 -bottom-2 text-cocoa" delay={0.4}>
              <Smiley className="h-12 w-12" />
            </Float>
            <Float className="top-6 -right-6 text-cream" delay={0.8} duration={7}>
              <Sparkle className="h-9 w-9" />
            </Float>
            <Float className="bottom-16 -left-8 text-caramel" delay={1.1}>
              <Heart className="h-8 w-8" filled />
            </Float>
          </div>
        </div>
      </motion.div>
    </section>
  )
}

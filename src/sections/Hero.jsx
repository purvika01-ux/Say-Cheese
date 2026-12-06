import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'motion/react'
import Img from '../components/Img'
import Button from '../components/Button'
import { ease } from '../components/motion'
import { DrawnUnderline, Float, Heart, Rays, Smiley, Sparkle, SpinBadge } from '../components/Doodles'
import { useCart } from '../context/cart'
import { offerBar } from '../data/site'

const lead = ['Life', 'is', 'better', 'with', 'a', 'little']

const word = {
  hidden: { y: '110%' },
  show: (i) => ({ y: '0%', transition: { duration: 0.9, ease, delay: 0.25 + i * 0.07 } }),
}

const fadeUp = (delay) => ({
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.8, ease, delay },
})

export default function Hero() {
  const { count, openCart } = useCart()
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  // whole pixels only, so the photo is never resampled (blurred) mid-pixel while scrolling
  const imgY = useTransform(scrollYProgress, (v) => Math.round(v * 90))
  const blobY = useTransform(scrollYProgress, [0, 1], [0, -60])

  return (
    <section
      id="home"
      ref={ref}
      aria-labelledby="hero-title"
      className={`grain relative isolate overflow-hidden pb-16 lg:pb-20 ${
        offerBar.show ? 'pt-[8.5rem] sm:pt-[9.5rem] lg:pt-[10.5rem]' : 'pt-28 sm:pt-32 lg:pt-36'
      }`}
    >
      {/* soft background shapes */}
      <motion.div style={{ y: blobY }} aria-hidden="true" className="absolute inset-0 -z-10">
        <div className="absolute -top-24 -right-32 h-[34rem] w-[34rem] rounded-full bg-vanilla blur-2xl" />
        <div className="absolute top-1/2 -left-40 h-80 w-80 rounded-full bg-butter/30 blur-3xl" />
        <div className="dotted-bg absolute right-0 bottom-0 h-64 w-1/2 [mask-image:linear-gradient(to_top,black,transparent)]" />
      </motion.div>

      <div className="mx-auto grid max-w-7xl items-center gap-16 px-5 sm:px-8 lg:grid-cols-[1.08fr_1fr] lg:gap-10">
        {/* ── Copy ── */}
        <div className="relative text-center lg:text-left">

          <h1
            id="hero-title"
            className="mt-2 font-serif text-[2.9rem] leading-[1.02] font-medium tracking-tight sm:text-7xl lg:text-[5.1rem] xl:text-[5.6rem]"
          >
            <span className="sr-only">Life is better with a little cheesecake.</span>
            <span aria-hidden="true">
              {lead.map((w, i) => (
                <span key={w + i} className="inline-block overflow-hidden pb-[0.12em] align-bottom">
                  <motion.span className="inline-block" variants={word} initial="hidden" animate="show" custom={i}>
                    {w}&nbsp;
                  </motion.span>
                </span>
              ))}
              <span className="relative inline-block overflow-hidden pb-[0.12em] align-bottom">
                <motion.span
                  className="relative z-10 inline-block font-semibold italic"
                  variants={word}
                  initial="hidden"
                  animate="show"
                  custom={lead.length}
                >
                  cheesecake.
                </motion.span>
                <DrawnUnderline className="absolute right-0 bottom-[0.14em] left-0 h-[0.32em] w-full text-butter" />
              </span>
            </span>
          </h1>

          <motion.p
            {...fadeUp(0.9)}
            className="mx-auto mt-7 max-w-md text-lg leading-relaxed text-cocoa/75 lg:mx-0"
          >
            Made with love, topped with happiness, and baked to make your day a little sweeter.
          </motion.p>

          <motion.div
            {...fadeUp(1.05)}
            className="mt-9 flex flex-col items-center gap-3 sm:flex-row sm:justify-center lg:justify-start"
          >
            <Button href="#cheesecakes" size="lg" arrow className="w-full sm:w-auto">
              Explore Cheesecakes
            </Button>
            <Button
              href="#cheesecakes"
              onClick={(e) => {
                if (count > 0) {
                  e.preventDefault()
                  openCart()
                }
              }}
              variant="butter"
              size="lg"
              icon={Heart}
              className="w-full sm:w-auto"
            >
              Order Your Happiness
            </Button>
          </motion.div>

          <motion.ul
            {...fadeUp(1.2)}
            className="mt-10 flex flex-wrap justify-center gap-x-6 gap-y-2 text-sm text-cocoa/70 lg:justify-start"
          >
            {['Baked fresh daily', 'Small batches', 'Made with real love'].map((t) => (
              <li key={t} className="flex items-center gap-2">
                <Sparkle className="h-3.5 w-3.5 text-caramel" />
                {t}
              </li>
            ))}
          </motion.ul>
        </div>

        {/* ── Image composition ── */}
        <div className="relative mx-auto w-full max-w-[19rem] sm:max-w-sm lg:max-w-[27rem]">
          {/* butter arch behind */}
          <motion.div
            aria-hidden="true"
            initial={{ opacity: 0, rotate: 0 }}
            animate={{ opacity: 1, rotate: 6 }}
            transition={{ duration: 1.2, ease, delay: 0.4 }}
            className="absolute inset-0 rounded-t-full rounded-b-[2.5rem] bg-butter"
          />
          <motion.div
            initial={{ opacity: 0, scale: 1.08 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.4, ease, delay: 0.2 }}
            className="relative aspect-[4/5] overflow-hidden rounded-t-full rounded-b-[2.5rem] border-[6px] border-cream shadow-[var(--shadow-lift)]"
          >
            <motion.div style={{ y: imgY }} className="absolute -inset-y-12 inset-x-0">
              {/* Sharpened from the full-resolution original; files in /public/images */}
              <img
                src="/images/hero-biscoff-slice-900.webp"
                srcSet="/images/hero-biscoff-slice-900.webp 900w, /images/hero-biscoff-slice-1300.webp 1300w"
                sizes="(min-width: 1024px) 420px, 80vw"
                alt="Slice of Lotus Biscoff cheesecake with caramel drizzle and a Biscoff biscuit"
                width={900}
                height={1305}
                loading="eager"
                fetchPriority="high"
                decoding="async"
                className="h-full w-full object-cover"
              />
            </motion.div>
          </motion.div>

          {/* round slice photo */}
          <motion.div
            initial={{ opacity: 0, scale: 0.6, rotate: -20 }}
            animate={{ opacity: 1, scale: 1, rotate: -6 }}
            transition={{ duration: 1, ease, delay: 0.9 }}
            className="absolute -bottom-8 -left-6 h-32 w-32 overflow-hidden rounded-full border-[5px] border-cream shadow-[var(--shadow-soft)] sm:-left-12 sm:h-40 sm:w-40"
          >
            <Img
              id="1708175313814-679cb8e90d2e"
              alt="Slice of cheesecake drizzled with chocolate"
              ratio={1}
              widths={[200, 320, 480]}
              sizes="160px"
              eager
              className="h-full w-full object-cover"
            />
          </motion.div>

          {/* rotating badge */}
          <motion.div
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, ease, delay: 1.1 }}
            className="absolute -top-4 -right-3 sm:-right-8"
          >
            <SpinBadge className="h-24 w-24 bg-cocoa text-cream sm:h-28 sm:w-28">
              <Heart className="h-7 w-7 text-strawberry" filled />
            </SpinBadge>
          </motion.div>

          {/* floating doodles */}
          <Float className="-top-8 left-6 text-caramel" delay={1.5}>
            <Sparkle className="h-7 w-7" />
          </Float>
          <Float className="right-1/4 -bottom-12 text-caramel" delay={1.7} duration={7}>
            <Heart className="h-8 w-8" filled />
          </Float>
          <Float className="top-1/2 -right-4 text-cocoa sm:-right-14" delay={1.9} duration={8}>
            <Smiley className="h-9 w-9" />
          </Float>
          <Float className="-top-14 right-1/4 text-caramel" delay={2.1} duration={6.5} rotate={3}>
            <Rays className="h-12 w-14" />
          </Float>
        </div>
      </div>
    </section>
  )
}

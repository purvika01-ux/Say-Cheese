import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'motion/react'
import Img from '../components/Img'
import Reveal from '../components/Reveal'
import { ease } from '../components/motion'
import Button from '../components/Button'
import { Heart, Sparkle, Squiggle } from '../components/Doodles'
import { whatsappLink } from '../data/site'

const values = ['Small batches', 'Fresh every day', 'Real ingredients', 'Zero shortcuts']

export default function Story() {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const polaroidY = useTransform(scrollYProgress, [0, 1], [60, -60])

  return (
    <section id="story" ref={ref} aria-labelledby="story-title" className="relative -scroll-mt-2 overflow-hidden lg:-scroll-mt-10 pt-16 pb-12 sm:pt-20 sm:pb-14">
      <div className="mx-auto grid max-w-7xl items-center gap-20 px-5 sm:px-8 lg:grid-cols-2 lg:gap-16">
        {/* Images */}
        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: false, amount: 0.15 }}
          className="relative mx-auto w-full max-w-md lg:mx-0"
        >
          <motion.div
            variants={{
              hidden: { opacity: 0, clipPath: 'inset(100% 0% 0% 0% round 2rem)' },
              show: { opacity: 1, clipPath: 'inset(0% 0% 0% 0% round 2rem)' },
            }}
            transition={{ duration: 1.3, ease }}
            className="relative overflow-hidden rounded-[2rem] shadow-[var(--shadow-lift)]"
          >
            <Img
              src="/images/v-piping"
              alt="Piping creamy cheesecake filling into Say Cheese tubs"
              sizes="(min-width: 1024px) 448px, 90vw"
              className="aspect-[4/5] w-full object-cover"
            />
          </motion.div>

          {/* polaroid */}
          <motion.figure
            style={{ y: polaroidY }}
            initial={{ opacity: 0, rotate: 0 }}
            whileInView={{ opacity: 1, rotate: 7 }}
            viewport={{ once: false }}
            transition={{ duration: 1, ease, delay: 0.4 }}
            className="absolute -right-2 -bottom-10 w-32 bg-white p-2 pb-2.5 sm:-right-12 sm:-bottom-14 sm:w-52 sm:p-2.5 sm:pb-3 shadow-[var(--shadow-lift)]"
          >
            <Img
              src="/images/v-bases-ready"
              alt="Rows of tubs filled with biscuit and Oreo bases"
              sizes="208px"
              className="aspect-square w-full object-cover"
            />
            <figcaption className="pt-1.5 text-center font-script text-base leading-none sm:pt-2 sm:text-xl">bases ready, layers next!</figcaption>
          </motion.figure>

          {/* tape + doodles */}
          <span
            aria-hidden="true"
            className="absolute -top-3 left-10 h-7 w-24 -rotate-6 bg-butter/80 shadow-sm"
          />
          <p
            aria-hidden="true"
            className="absolute -top-12 left-0 -rotate-6 font-script text-2xl text-honey"
          >
            where the magic happens ↓
          </p>
          <Heart className="absolute -bottom-6 -left-4 h-10 w-10 -rotate-12 text-caramel" filled />
        </motion.div>

        {/* Copy */}
        <div className="relative">
          <Reveal y={16}>
            <p className="font-script text-[1.7rem] text-honey">our story</p>
          </Reveal>
          <Reveal delay={0.08}>
            <h2
              id="story-title"
              className="text-balance mt-1 font-serif text-[2.4rem] leading-[1.05] font-medium tracking-tight sm:text-5xl lg:text-6xl"
            >
              Every cheesecake has a <em className="font-semibold text-honey">little story.</em>
            </h2>
          </Reveal>
          <Reveal delay={0.12} y={12}>
            <Squiggle className="mt-5 h-3 w-20 text-caramel" />
          </Reveal>
          <Reveal delay={0.18}>
            <p className="mt-7 text-lg leading-relaxed text-cocoa/80">
              At Say Cheese, we believe happiness comes in little tubs. What started with a love for
              creamy, delicious cheesecakes turned into a dream of sharing that happiness with everyone.
            </p>
          </Reveal>
          <Reveal delay={0.24}>
            <p className="mt-5 text-lg leading-relaxed text-cocoa/80">
              From classic favourites to fun new flavours, every cheesecake is made to make your sweetest
              moments even sweeter.
            </p>
          </Reveal>

          <Reveal delay={0.3}>
            <ul className="mt-8 flex flex-wrap gap-2.5">
              {values.map((v) => (
                <li
                  key={v}
                  className="flex items-center gap-2 rounded-full border border-cocoa/15 bg-ivory px-4 py-2 text-sm font-medium"
                >
                  <Sparkle className="h-3 w-3 text-caramel" />
                  {v}
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal delay={0.36} className="mt-10 flex flex-col gap-6 border-t border-dashed border-cocoa/15 pt-8 sm:flex-row sm:items-center sm:gap-8">
            <div className="flex flex-col items-start gap-4">
              <p className="font-script text-3xl leading-none -rotate-2">
                with love, <span className="text-honey">the Say Cheese team ♡</span>
              </p>
              <Button href={whatsappLink()} variant="outline" arrow>
                Say hi to us
              </Button>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}

import { motion } from 'motion/react'
import { CakeSlice, HeartHandshake, PartyPopper, Sparkles } from 'lucide-react'
import Img from '../components/Img'
import SectionHeading from '../components/SectionHeading'
import { ease } from '../components/motion'
import { Float, Heart, Smiley, Sparkle, SpinBadge } from '../components/Doodles'

const features = [
  {
    icon: HeartHandshake,
    title: 'Made With Love',
    text: 'Every tub is prepared with care.',
    color: 'bg-blush',
    tilt: 'lg:-rotate-2',
  },
  {
    icon: CakeSlice,
    title: 'Creamy Goodness',
    text: 'Smooth, rich and delicious textures.',
    color: 'bg-butter',
    tilt: 'lg:rotate-2',
  },
  {
    icon: PartyPopper,
    title: 'Little Moments, Big Happiness',
    text: 'Perfect for celebrations or everyday cravings.',
    color: 'bg-caramel',
    tilt: 'lg:rotate-1',
  },
  {
    icon: Sparkles,
    title: 'Too Pretty To Resist',
    text: 'Desserts that taste as good as they look.',
    color: 'bg-vanilla',
    tilt: 'lg:-rotate-2',
  },
]

const ORDER = ['order-1', 'order-2', 'order-3', 'order-4']

function Feature({ f, i, align }) {
  const Icon = f.icon
  return (
    <motion.div
      initial={{ opacity: 0, y: 40, x: align === 'left' ? -20 : 20 }}
      whileInView={{ opacity: 1, y: 0, x: 0 }}
      viewport={{ once: false, margin: '0px 0px -60px 0px' }}
      transition={{ duration: 0.8, ease, delay: (i % 2) * 0.15 }}
      className={`group relative rounded-[1.4rem] border border-cocoa/10 bg-cream p-4 shadow-[var(--shadow-soft)] transition-transform duration-500 sm:rounded-[2rem] sm:p-7 lg:order-none lg:hover:rotate-0 ${ORDER[i]} ${f.tilt}`}
    >
      <div
        className={`grid h-11 w-11 place-items-center rounded-[0.9rem] sm:h-14 sm:w-14 sm:rounded-[1.1rem] ${f.color} ring-1 ring-cocoa/10 transition-transform duration-500 group-hover:-rotate-12 group-hover:scale-110`}
      >
        <Icon className="h-5 w-5 sm:h-6 sm:w-6" strokeWidth={1.8} aria-hidden="true" />
      </div>
      <h3 className="mt-3 font-serif text-lg leading-tight font-medium sm:mt-5 sm:text-2xl">{f.title}</h3>
      <p className="mt-1.5 text-sm leading-snug text-cocoa/70 sm:mt-2 sm:text-base">{f.text}</p>
    </motion.div>
  )
}

export default function WhyUs() {
  return (
    <section aria-labelledby="why-title" className="grain relative overflow-hidden bg-vanilla pt-10 pb-16 sm:pt-12 sm:pb-20">
      <div className="absolute inset-x-0 top-0 h-24 bg-linear-to-b from-cream to-transparent" aria-hidden="true" />
      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          id="why-title"
          eyebrow="why say cheese?"
          title={
            <>
              Not just cheesecake. <em className="font-semibold text-honey">It’s a whole mood.</em>
            </>
          }
        />

        <div className="mt-12 grid grid-cols-2 items-stretch gap-3 sm:gap-7 lg:grid-cols-[1fr_auto_1fr] lg:items-center lg:gap-10">
          <div className="contents lg:grid lg:gap-10">
            <Feature f={features[0]} i={0} align="left" />
            <Feature f={features[2]} i={2} align="left" />
          </div>

          {/* centre plate */}
          <motion.div
            initial={{ opacity: 0, scale: 0.85 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: false }}
            transition={{ duration: 1.1, ease }}
            className="relative order-first col-span-2 mx-auto my-6 h-64 w-64 sm:h-80 sm:w-80 lg:order-none lg:col-span-1 lg:h-[24rem] lg:w-[24rem]"
          >
            <div className="absolute -inset-5 rounded-full border-2 border-dashed border-caramel/60" aria-hidden="true" />
            <div className="h-full w-full overflow-hidden rounded-full border-[6px] border-cream shadow-[var(--shadow-lift)]">
              <Img
                src="/images/biscoff-new-square"
                alt="Say Cheese Lotus Biscoff cheesecake tub with a Biscoff biscuit and crumbs on top"
                sizes="(min-width: 1024px) 384px, 320px"
                className="h-full w-full object-cover"
              />
            </div>
            <div className="absolute -right-2 -bottom-1 sm:-right-4 sm:-bottom-2">
              <SpinBadge
                text="too pretty • to resist • too good • to share • "
                className="h-[4.5rem] w-[4.5rem] bg-butter text-cocoa sm:h-24 sm:w-24"
              >
                <Smiley className="h-6 w-6 text-cocoa sm:h-8 sm:w-8" />
              </SpinBadge>
            </div>
            <Float className="-top-6 -left-2 text-cocoa" delay={0.3}>
              <Sparkle className="h-7 w-7" />
            </Float>
            <Float className="bottom-10 -left-8 text-caramel" delay={0.6} duration={7}>
              <Heart className="h-7 w-7" filled />
            </Float>
          </motion.div>

          <div className="contents lg:grid lg:gap-10">
            <Feature f={features[1]} i={1} align="right" />
            <Feature f={features[3]} i={3} align="right" />
          </div>
        </div>
      </div>
    </section>
  )
}

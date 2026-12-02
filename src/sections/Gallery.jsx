import { motion } from 'motion/react'
import { Heart as HeartIcon } from 'lucide-react'
import Img from '../components/Img'
import SectionHeading from '../components/SectionHeading'
import Button from '../components/Button'
import Reveal from '../components/Reveal'
import { ease } from '../components/motion'
import { InstagramIcon } from '../components/BrandIcons'
import { gallery } from '../data/content'
import { site } from '../data/site'

export default function Gallery() {
  return (
    <section id="gallery" aria-labelledby="gallery-title" className="relative bg-cream py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          id="gallery-title"
          eyebrow={`@${site.instagramHandle}`}
          title="Too cute not to share!"
          subtitle="Because every cheesecake deserves a little photoshoot."
        />

        <ul className="mt-12 columns-2 gap-3 sm:gap-5 md:columns-3 lg:columns-4">
          {gallery.map((g, i) => (
            <motion.li
              key={g.image}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '0px 0px -40px 0px' }}
              transition={{ duration: 0.8, ease, delay: (i % 4) * 0.08 }}
              className="group relative mb-3 break-inside-avoid overflow-hidden rounded-[1.4rem] bg-vanilla sm:mb-5"
            >
              <a href={site.instagramUrl} target="_blank" rel="noopener noreferrer" className="block">
                <Img
                  id={g.image}
                  alt={g.alt}
                  ratio={g.ratio}
                  widths={[300, 500, 700]}
                  sizes="(min-width: 1024px) 300px, (min-width: 768px) 33vw, 50vw"
                  className="w-full object-cover transition-transform duration-[1.1s] ease-[cubic-bezier(.22,1,.36,1)] group-hover:scale-105"
                />
                <span className="absolute inset-0 flex flex-col justify-end bg-linear-to-t from-cocoa/70 via-cocoa/0 to-transparent p-4 opacity-0 transition-opacity duration-500 group-hover:opacity-100 group-focus-visible:opacity-100">
                  <span className="flex items-center justify-between text-cream">
                    <span className="font-script text-xl sm:text-2xl">{g.caption}</span>
                    <HeartIcon className="h-5 w-5 fill-caramel text-caramel" aria-hidden="true" />
                  </span>
                </span>
                <span className="sr-only">View on Instagram</span>
              </a>
            </motion.li>
          ))}
        </ul>

        <Reveal className="mt-10 flex flex-col items-center gap-4 text-center">
          <Button href={site.instagramUrl} size="lg" icon={InstagramIcon}>
            Follow Our Sweet Journey
          </Button>
          <p className="font-script text-2xl text-cocoa/70">tag us for a little feature ♡</p>
        </Reveal>
      </div>
    </section>
  )
}

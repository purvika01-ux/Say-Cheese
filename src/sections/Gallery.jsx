import { useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react'
import { motion } from 'motion/react'
import { ChevronDown, Heart as HeartIcon } from 'lucide-react'
import Img from '../components/Img'
import SectionHeading from '../components/SectionHeading'
import Button from '../components/Button'
import Reveal from '../components/Reveal'
import { ease } from '../components/motion'
import { InstagramIcon } from '../components/BrandIcons'
import { gallery, galleryColumns, galleryMobileMore, galleryMobileOrder, galleryMobileVisible } from '../data/content'
import { site } from '../data/site'

// 2 columns on phones, 3 on tablets, 4 on laptops (matches Tailwind md / lg)
const QUERIES = [
  ['(min-width: 1024px)', 4],
  ['(min-width: 768px)', 3],
]
const getColumns = () => QUERIES.find(([q]) => window.matchMedia(q).matches)?.[1] ?? 2

function useColumns() {
  const [cols, setCols] = useState(getColumns)
  useEffect(() => {
    const lists = QUERIES.map(([q]) => window.matchMedia(q))
    const update = () => setCols(getColumns())
    lists.forEach((m) => m.addEventListener('change', update))
    window.addEventListener('resize', update, { passive: true })
    return () => {
      lists.forEach((m) => m.removeEventListener('change', update))
      window.removeEventListener('resize', update)
    }
  }, [])
  return cols
}

/**
 * Masonry that keeps reading order: each photo goes into the shortest column so far.
 * Photos in a shorter column share the spare height, so all columns end level.
 */
function toColumns(items, n) {
  const cols = Array.from({ length: n }, () => ({ h: 0, items: [] }))
  items.forEach((item) => {
    const col = cols.reduce((a, b) => (b.h < a.h ? b : a))
    col.items.push(item)
    col.h += item.ratio + 0.06 // + gap, in column widths (same weights the orders in content.js were tuned with)
  })
  return cols.map((c) => c.items)
}

const bySrc = Object.fromEntries(gallery.map((g) => [g.src, g]))
const mobileOrder = galleryMobileOrder.map((src) => bySrc[src]).filter(Boolean)
const webItems = gallery.filter((g) => g.web !== false)
// phones: first photos strictly left, right, left, right… (list order = reading order),
// then the "View more" photos in the fixed left / right columns from content.js
const phoneFirst = mobileOrder.slice(0, galleryMobileVisible)
const phoneCollapsed = [phoneFirst.filter((_, i) => i % 2 === 0), phoneFirst.filter((_, i) => i % 2 === 1)]
const phoneExpanded = phoneCollapsed.map((col, c) => [
  ...col,
  ...(galleryMobileMore[c] ?? []).map((src) => bySrc[src]).filter(Boolean),
])
// desktop / tablet use the hand-balanced column layouts from content.js when there is one
const fixedColumns = Object.fromEntries(
  Object.entries(galleryColumns).map(([n, cols]) => [n, cols.map((col) => col.map((src) => bySrc[src]).filter(Boolean))]),
)

export default function Gallery() {
  const cols = useColumns()
  const isPhone = cols === 2
  const [expanded, setExpanded] = useState(false)
  const [tapped, setTapped] = useState(null) // touch screens: photo whose caption is showing
  // where the page was when "View more" was tapped, so "View less" can return to exactly that view
  const savedScroll = useRef(null)
  const restoreScroll = useRef(false)

  useLayoutEffect(() => {
    if (!expanded && restoreScroll.current && savedScroll.current != null) {
      window.scrollTo({ top: savedScroll.current, behavior: 'instant' })
    }
    restoreScroll.current = false
  }, [expanded])

  const columns = useMemo(
    () => (isPhone ? (expanded ? phoneExpanded : phoneCollapsed) : fixedColumns[cols] || toColumns(webItems, cols)),
    [isPhone, expanded, cols],
  )
  const hasMore = isPhone && mobileOrder.length > galleryMobileVisible

  return (
    <section id="gallery" aria-labelledby="gallery-title" className="relative bg-cream pt-8 pb-6 sm:pt-10 sm:pb-8">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          id="gallery-title"
          eyebrow={`@${site.instagramHandle}`}
          title="Too cute not to share!"
          subtitle="Because every cheesecake deserves a little photoshoot."
        />

        <div className="mt-12 flex gap-3 sm:gap-5">
          {columns.map((col, c) => (
            <ul key={c} className="flex min-w-0 flex-1 flex-col gap-3 sm:gap-5">
              {col.map((g) => (
                <motion.li
                  key={g.src}
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: false, margin: '0px 0px -40px 0px' }}
                  transition={{ duration: 0.8, ease, delay: c * 0.08 }}
                  // Columns end level: any spare height is shared by all photos in the column (taller photos
                  // take more, a few px each) so nothing gets visibly cropped; wide photos never stretch.
                  style={{ aspectRatio: `1 / ${g.ratio}`, flexGrow: g.ratio < 0.8 ? 0 : g.ratio }}
                  className="group relative shrink-0 overflow-hidden rounded-[1.1rem] bg-vanilla sm:rounded-[1.4rem]"
                >
                  <a
                    href={site.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="absolute inset-0 block"
                    onClick={(e) => {
                      // no hover on touch screens: first tap shows the caption, a second tap opens Instagram
                      if (window.matchMedia('(hover: none)').matches && tapped !== g.src) {
                        e.preventDefault()
                        setTapped(g.src)
                      }
                    }}
                  >
                    <Img
                      src={g.src}
                      alt={g.alt}
                      sizes="(min-width: 1024px) 300px, (min-width: 768px) 33vw, 50vw"
                      className="h-full w-full object-cover transition-transform duration-[1.1s] ease-[cubic-bezier(.22,1,.36,1)] group-hover:scale-105"
                    />
                    {/* caption: shown on hover (mouse) or on tap (touch screens) */}
                    <span
                      className={`absolute inset-0 flex flex-col justify-end bg-linear-to-t from-cocoa/70 via-cocoa/0 to-transparent p-2.5 transition-opacity duration-500 group-hover:opacity-100 group-focus-visible:opacity-100 sm:p-4 ${
                        tapped === g.src ? 'opacity-100' : 'opacity-0'
                      }`}
                    >
                      <span className="flex items-end justify-between gap-2 text-cream">
                        <span className="font-script text-lg leading-none sm:text-2xl">{g.caption}</span>
                        <HeartIcon className="h-4 w-4 shrink-0 fill-caramel text-caramel sm:h-5 sm:w-5" aria-hidden="true" />
                      </span>
                    </span>
                    <span className="sr-only">View on Instagram</span>
                  </a>
                </motion.li>
              ))}
            </ul>
          ))}
        </div>

        {hasMore && (
          <div className="mt-6 flex justify-center">
            <Button
              variant="outline"
              size="md"
              className="!py-3 !pr-5 !pl-6"
              aria-expanded={expanded}
              onClick={() => {
                if (expanded) restoreScroll.current = true
                else savedScroll.current = window.scrollY
                setExpanded((e) => !e)
              }}
            >
              <span className="inline-flex items-center gap-2">
                {expanded ? 'View less' : 'View more'}
                <ChevronDown
                  className={`h-4 w-4 shrink-0 transition-transform duration-300 ${expanded ? 'rotate-180' : ''}`}
                  aria-hidden="true"
                />
              </span>
            </Button>
          </div>
        )}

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

import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { Menu, X } from 'lucide-react'
import { InstagramIcon, WhatsAppIcon } from './BrandIcons'
import Logo from './Logo'
import OfferBar from './OfferBar'
import CartButton from './cart/CartButton'
import Button from './Button'
import { Heart, Sparkle } from './Doodles'
import { navLinks, site, whatsappLink } from '../data/site'
import { ease } from './motion'

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Lock scroll + close on Escape while the mobile menu is open
  useEffect(() => {
    if (!open) return
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const onKey = (e) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = prev
      window.removeEventListener('keydown', onKey)
    }
  }, [open])

  return (
    <motion.header
      initial={{ y: -40, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease }}
      className="fixed inset-x-0 top-0 z-50"
    >
      {/* offer strip — stays pinned above the navbar while scrolling; folds away only while the mobile menu is open */}
      <div className={`overflow-hidden transition-[max-height] duration-500 ${open ? 'max-h-0' : 'max-h-9'}`}>
        <OfferBar />
      </div>
      <div className="px-3 pt-1.5 sm:px-5">
      <nav
        aria-label="Main"
        className={`relative z-50 mx-auto flex max-w-7xl items-center justify-between gap-3 rounded-[2rem] px-3 transition-all duration-500 sm:px-5 ${
          scrolled || open
            ? 'bg-cream/95 py-1.5 backdrop-blur-sm shadow-[0_8px_30px_-12px_rgb(72_39_25/0.25)] ring-1 ring-cocoa/5'
            : 'py-2'
        }`}
      >
        <Logo variant="wordmark" withTagline className="h-10 sm:h-12" />

        <ul className="hidden items-center gap-1 lg:flex">
          {navLinks.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                className="group relative px-3.5 py-2 text-[0.95rem] font-medium text-cocoa/85 transition-colors hover:text-cocoa"
              >
                {l.label}
                <span className="absolute inset-x-3.5 -bottom-0.5 h-[2px] origin-left scale-x-0 rounded-full bg-caramel transition-transform duration-300 ease-out group-hover:scale-x-100" />
              </a>
            </li>
          ))}
        </ul>

        <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
          <Button
            href="#cheesecakes"
            size="sm"
            icon={Heart}
            className="!min-h-10 !px-4 !text-[0.8rem] max-sm:[&>svg]:hidden sm:!min-h-11 sm:!px-5 sm:!text-sm"
          >
            Order Now
          </Button>
          <CartButton />
          <button
            type="button"
            onClick={() => setOpen((o) => !o)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? 'Close menu' : 'Open menu'}
            className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-butter sm:h-11 sm:w-11 text-cocoa transition-transform active:scale-90 lg:hidden"
          >
            <AnimatePresence mode="wait" initial={false}>
              <motion.span
                key={open ? 'x' : 'menu'}
                initial={{ rotate: -90, opacity: 0 }}
                animate={{ rotate: 0, opacity: 1 }}
                exit={{ rotate: 90, opacity: 0 }}
                transition={{ duration: 0.2 }}
              >
                {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
              </motion.span>
            </AnimatePresence>
          </button>
        </div>
      </nav>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            initial={{ clipPath: 'circle(0% at calc(100% - 3rem) 2.5rem)' }}
            animate={{ clipPath: 'circle(150% at calc(100% - 3rem) 2.5rem)' }}
            exit={{ clipPath: 'circle(0% at calc(100% - 3rem) 2.5rem)' }}
            transition={{ duration: 0.6, ease }}
            className="grain fixed inset-0 z-40 flex flex-col overflow-y-auto bg-vanilla px-6 pt-28 pb-10 lg:hidden"
          >
            <Sparkle className="absolute top-32 right-10 h-8 w-8 text-butter" />
            <ul className="flex flex-col gap-1">
              {navLinks.map((l, i) => (
                <motion.li
                  key={l.href}
                  initial={{ opacity: 0, x: -24 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.15 + i * 0.07, duration: 0.5, ease }}
                >
                  <a
                    href={l.href}
                    onClick={(e) => {
                      // Close the menu first, then scroll once the page is unlocked and the offer
                      // strip is back — otherwise the strip slides in afterwards and hides the top of the section.
                      e.preventDefault()
                      setOpen(false)
                      setTimeout(() => {
                        document.querySelector(l.href)?.scrollIntoView({ behavior: 'smooth' })
                        history.replaceState(null, '', l.href)
                      }, 60)
                    }}
                    className="flex items-baseline gap-4 py-2.5 font-serif text-[2.4rem] leading-tight font-medium italic"
                  >
                    <span aria-hidden="true" className="font-sans text-sm not-italic text-honey">0{i + 1}</span>
                    {l.label}
                  </a>
                </motion.li>
              ))}
            </ul>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.55, duration: 0.5 }}
              className="mt-auto pt-10"
            >
              <p className="font-script text-2xl text-honey">Cheesecake fixes everything ♡</p>
              <div className="mt-4 flex flex-wrap gap-3">
                <Button href={whatsappLink()} variant="outline" icon={WhatsAppIcon} size="lg" className="!gap-2.5 !text-[1.12rem] [&>svg]:!h-[1.4rem] [&>svg]:!w-[1.4rem]">
                  Chat with us
                </Button>
                <Button href={site.instagramUrl} variant="outline" icon={InstagramIcon} size="lg" aria-label="Instagram" className="!gap-2.5 !text-[1.12rem] [&>svg]:!h-[1.4rem] [&>svg]:!w-[1.4rem]">
                  Instagram
                </Button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  )
}

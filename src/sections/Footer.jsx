import { Clock, Mail, MapPin, Phone } from 'lucide-react'
import { BrandLogo } from '../components/Logo'
import Button from '../components/Button'
import { Heart, Sparkle } from '../components/Doodles'
import { InstagramIcon, WhatsAppIcon } from '../components/BrandIcons'
import { navLinks, site, whatsappLink } from '../data/site'
import { useCart } from '../context/cart'

const year = new Date().getFullYear()

export default function Footer() {
  const { count } = useCart()
  const contact = [
    { icon: Phone, label: site.phone, href: `tel:${site.phone.replace(/\s/g, '')}` },
    { icon: Mail, label: site.email, href: `mailto:${site.email}` },
    { icon: MapPin, label: site.location },
    { icon: Clock, label: site.hours },
  ]

  return (
    <footer id="contact" aria-labelledby="contact-title" className="relative -scroll-mt-10 overflow-hidden bg-cream text-cocoa">
      <div aria-hidden="true" className="mx-auto h-px max-w-7xl bg-linear-to-r from-transparent via-caramel/60 to-transparent" />
      <Sparkle className="absolute top-20 right-[8%] h-9 w-9 text-caramel/70" />
      <Heart className="absolute top-44 left-[5%] hidden h-7 w-7 -rotate-12 text-caramel/60 md:block" />

      <div className="mx-auto max-w-7xl px-5 pt-14 pb-10 sm:px-8 lg:pt-16">
        {/* sign-off */}
        <div className="flex flex-col items-center gap-8 text-center">
          <BrandLogo variant="full" className="h-40 sm:h-52 lg:h-60" />
          <h2 id="contact-title" className="text-balance max-w-2xl font-serif text-[2.2rem] leading-[1.08] font-medium sm:text-5xl">
            Let’s make your day <em className="text-honey">a little sweeter.</em>
          </h2>
          <div className="flex flex-wrap justify-center gap-3">
            <Button href={whatsappLink()} variant="butter" size="lg" icon={WhatsAppIcon}>
              Chat on WhatsApp
            </Button>
            <Button href={site.instagramUrl} variant="outline" size="lg" icon={InstagramIcon}>
              @{site.instagramHandle}
            </Button>
          </div>
        </div>

        <div className="mt-12 grid gap-12 border-t border-dashed border-cocoa/20 pt-10 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1.3fr]">
          <div>
            <p className="font-serif text-2xl font-medium">Say Cheese</p>
            <p className="mt-4 max-w-xs leading-relaxed text-cocoa/75">
              Handcrafted no-bake cheesecakes made in small batches — creamy, dreamy and made to turn ordinary days into little
              celebrations.
            </p>
            <p className="mt-5 font-script text-2xl text-honey">Cheesecake fixes everything ♡</p>
          </div>

          <nav aria-label="Footer">
            <h3 className="text-xs font-bold tracking-[0.22em] text-honey uppercase">Explore</h3>
            <ul className="mt-5 space-y-3">
              {navLinks.map((l) => (
                <li key={l.href}>
                  <a href={l.href} className="text-cocoa/80 transition-colors hover:text-honey">
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h3 className="text-xs font-bold tracking-[0.22em] text-honey uppercase">Say hello</h3>
            <ul className="mt-5 space-y-3.5">
              {contact.map(({ icon: Icon, label, href }) => (
                <li key={label} className="flex items-start gap-3 text-cocoa/80">
                  <Icon className="mt-0.5 h-4 w-4 shrink-0 text-caramel" aria-hidden="true" />
                  {href ? (
                    <a href={href} className="transition-colors hover:text-honey">
                      {label}
                    </a>
                  ) : (
                    <span>{label}</span>
                  )}
                </li>
              ))}
              <li className="flex items-start gap-3 text-cocoa/80">
                <WhatsAppIcon className="mt-0.5 h-4 w-4 shrink-0 text-caramel" />
                <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="hover:text-honey">
                  Order on WhatsApp
                </a>
              </li>
              <li className="flex items-start gap-3 text-cocoa/80">
                <InstagramIcon className="mt-0.5 h-4 w-4 shrink-0 text-caramel" />
                <a href={site.instagramUrl} target="_blank" rel="noopener noreferrer" className="hover:text-honey">
                  @{site.instagramHandle}
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* chocolate base strip */}
      <div className={`bg-cocoa text-cream ${count > 0 ? 'pb-24 lg:pb-0' : 'pb-[env(safe-area-inset-bottom)]'}`}>
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-2 px-5 py-6 text-center text-sm sm:flex-row sm:px-8 sm:text-left">
          <p className="text-cream/65">© {year} Say Cheese. All rights reserved.</p>
          <p className="font-script text-xl text-butter">Made with love &amp; a whole lot of cheesecake ♡</p>
        </div>
      </div>
    </footer>
  )
}

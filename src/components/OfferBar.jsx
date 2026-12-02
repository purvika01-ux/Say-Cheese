import { ArrowRight } from 'lucide-react'
import { Sparkle } from './Doodles'
import { offerBar } from '../data/site'

/** Thin chocolate strip above the navbar announcing the current offer. */
export default function OfferBar() {
  if (!offerBar.show) return null

  return (
    <a
      href={offerBar.href}
      className="group flex h-9 items-center justify-center gap-2 bg-cocoa px-3 text-[0.78rem] text-cream sm:gap-2.5 sm:px-4 sm:text-sm"
    >
      <Sparkle className="hidden h-3 w-3 shrink-0 text-caramel min-[380px]:block" />
      <span className="truncate">
        <span className="hidden sm:inline">{offerBar.text}</span>
        <span className="sm:hidden">{offerBar.shortText}</span>
        <span className="font-script text-base text-butter sm:text-lg"> ♡</span>
      </span>
      <span aria-hidden="true" className="hidden h-3.5 w-px bg-cream/25 sm:block" />
      <span className="flex shrink-0 items-center gap-1 font-semibold text-butter underline-offset-4 group-hover:underline">
        {offerBar.linkLabel}
        <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
      </span>
      <Sparkle className="hidden h-3 w-3 shrink-0 text-caramel sm:block" />
    </a>
  )
}

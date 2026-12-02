import { Sparkle } from './Doodles'
import { microcopy } from '../data/site'

/** Endless ribbon of playful microcopy. */
export default function Marquee({ items = microcopy, tilt = '-rotate-1', tone = 'cocoa' }) {
  const toneClass = tone === 'cocoa' ? 'bg-cocoa text-cream' : 'bg-butter text-cocoa'
  const row = [...items, ...items]
  return (
    <div className={`relative z-10 -mx-4 ${tilt} overflow-hidden py-4 ${toneClass}`} aria-hidden="true">
      <div className="flex w-max animate-marquee items-center gap-8 whitespace-nowrap hover:[animation-play-state:paused]">
        {row.map((t, i) => (
          <span key={i} className="flex items-center gap-8">
            <span className="font-serif text-xl italic sm:text-2xl">{t}</span>
            <Sparkle className={`h-4 w-4 ${tone === 'cocoa' ? 'text-butter' : 'text-cocoa'}`} />
          </span>
        ))}
      </div>
    </div>
  )
}

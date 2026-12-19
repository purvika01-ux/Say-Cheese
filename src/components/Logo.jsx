import { brandLogo, site } from '../data/site'

/**
 * The official Say Cheese logo image — never redrawn, never stretched.
 *
 * variant="wordmark" → "Say Cheese" lettering + slice, no tagline
 * variant="full"     → wordmark + "ONE BITE. ONE SMILE." tagline (footer, story)
 * variant="nav"      → the same full logo with a slightly larger tagline, sized for the navbar
 *
 * Size it with a height class (e.g. "h-12"); width follows the true aspect ratio.
 * With `brandLogo.transparent: false` (cream-background file) the logo should
 * only be placed on bg-cream, which matches the logo's own background exactly.
 */
export function BrandLogo({ variant = 'wordmark', className = 'h-12', eager = false }) {
  const isFull = variant === 'full' || variant === 'nav'
  const src = variant === 'nav' ? brandLogo.fullSmall : isFull ? brandLogo.full : brandLogo.wordmark
  const srcSet =
    variant === 'nav'
      ? `${brandLogo.fullSmall} 1x, ${brandLogo.fullSmall2x} 2x`
      : isFull
        ? undefined
        : `${brandLogo.wordmark} 1x, ${brandLogo.wordmark2x} 2x`
  const ratio = variant === 'nav' ? brandLogo.fullSmallRatio : isFull ? brandLogo.fullRatio : brandLogo.wordmarkRatio
  const baseH = variant === 'nav' ? 80 : isFull ? 923 : 120
  return (
    <img
      src={src}
      srcSet={srcSet}
      alt={isFull ? `${site.name} — ${site.tagline}` : site.name}
      width={Math.round(baseH * ratio)}
      height={baseH}
      loading={eager ? 'eager' : 'lazy'}
      decoding="async"
      draggable="false"
      style={{ aspectRatio: ratio }}
      className={`w-auto max-w-full object-contain select-none ${className}`}
    />
  )
}

/**
 * Logo that links back to the top of the page.
 * `withTagline` adds "— ONE BITE. ONE SMILE. —" beneath the wordmark as crisp
 * text in the logo's engraved style (the tagline inside the artwork is too
 * small to read at navbar size).
 */
export default function Logo({ className = 'h-12 sm:h-14', withTagline = false, variant = 'wordmark' }) {
  return (
    <a
      href="#home"
      aria-label={`${site.name} — ${site.tagline} — back to top`}
      className="group inline-flex shrink-0 flex-col items-center"
    >
      <BrandLogo
        eager
        variant={variant}
        className={`${className} transition-transform duration-500 ease-out group-hover:scale-[1.04]`}
      />
      {withTagline && (
        <span
          aria-hidden="true"
          className="mt-0.5 flex items-center gap-1 font-serif text-[0.56rem] leading-none font-bold tracking-[0.04em] sm:tracking-[0.08em] whitespace-nowrap text-cocoa uppercase sm:text-[0.64rem]"
        >
          <span className="h-px w-1.5 bg-caramel sm:w-2.5" />
          {site.tagline}
          <span className="h-px w-1.5 bg-caramel sm:w-2.5" />
        </span>
      )}
    </a>
  )
}

/** "—— ONE BITE. ONE SMILE. ——" in the logo's engraved style. */
export function Tagline({ className = '', lineClass = 'w-10 sm:w-14' }) {
  return (
    <p className={`flex items-center gap-3 font-serif text-[0.8rem] font-semibold tracking-[0.32em] uppercase sm:text-sm ${className}`}>
      <span aria-hidden="true" className={`h-px bg-caramel ${lineClass}`} />
      <span className="whitespace-nowrap">{site.tagline}</span>
      <span aria-hidden="true" className={`h-px bg-caramel ${lineClass}`} />
    </p>
  )
}

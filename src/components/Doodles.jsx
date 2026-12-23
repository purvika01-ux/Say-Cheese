import { useId } from 'react'
import { motion } from 'motion/react'

// Hand-drawn style decorative doodles. All are aria-hidden.

const stroke = {
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 2.2,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
}

export const Sparkle = ({ className = 'h-6 w-6', filled = true }) => (
  <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
    <path
      d="M12 2.5c.6 4.6 2.4 7.6 9.5 9.5-7.1 1.9-8.9 4.9-9.5 9.5-.6-4.6-2.4-7.6-9.5-9.5 7.1-1.9 8.9-4.9 9.5-9.5z"
      {...stroke}
      strokeWidth={1.8}
      fill={filled ? 'currentColor' : 'none'}
    />
  </svg>
)

export const Heart = ({ className = 'h-6 w-6', filled = false }) => (
  <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
    <path
      d="M12 20.2s-7.6-4.6-8.7-9.6C2.6 7.2 5.3 4 8.4 4.5c1.6.2 2.8 1.3 3.6 2.7.8-1.4 2-2.5 3.6-2.7 3.1-.5 5.8 2.7 5.1 6.1-1.1 5-8.7 9.6-8.7 9.6z"
      {...stroke}
      fill={filled ? 'currentColor' : 'none'}
    />
  </svg>
)

export const Smiley = ({ className = 'h-8 w-8' }) => (
  <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
    <path d="M16 3.5c7.3-.3 12.6 5.3 12.4 12.6-.2 7-5.8 12.5-12.6 12.4C8.9 28.4 3.4 23 3.6 16 3.8 9 8.9 3.8 16 3.5z" {...stroke} />
    <path d="M11.5 12.5v2M20.5 12.5v2" {...stroke} strokeWidth={2.6} />
    <path d="M10 19c3.5 4 8.5 4 12 0" {...stroke} />
  </svg>
)

export const Squiggle = ({ className = 'h-4 w-24' }) => (
  <svg viewBox="0 0 120 16" className={className} aria-hidden="true" preserveAspectRatio="none">
    <path d="M2 9c8-8 14 6 22 0s14-8 22 0 14 6 22 0 14-8 22 0 14 6 22 0" {...stroke} />
  </svg>
)

export const Swirl = ({ className = 'h-10 w-10' }) => (
  <svg viewBox="0 0 40 40" className={className} aria-hidden="true">
    <path d="M20 21c0-2 2.6-2.4 3.4-.6 1.2 2.6-1.4 5.4-4.4 4.8-4-.8-5-5.8-2.4-8.8 3.4-4 10-3 12.2 1.6 2.8 5.8-1.6 12.4-8 12.6-7.4.2-12.4-6.6-10.6-13.6" {...stroke} />
  </svg>
)

export const Flower = ({ className = 'h-8 w-8' }) => (
  <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
    {[0, 72, 144, 216, 288].map((r) => (
      <ellipse
        key={r}
        cx="16"
        cy="9"
        rx="4.4"
        ry="6.2"
        transform={`rotate(${r} 16 16)`}
        fill="currentColor"
        opacity="0.9"
      />
    ))}
    <circle cx="16" cy="16" r="3.6" fill="var(--color-butter)" stroke="var(--color-cocoa)" strokeWidth="1.4" />
  </svg>
)

/** Three golden "shine" rays, borrowed from the logo. */
export const Rays = ({ className = 'h-12 w-14' }) => (
  <svg viewBox="0 0 56 48" className={className} aria-hidden="true">
    <path d="M8 30 L2 10 M26 26 L30 4 M40 34 L54 22" {...stroke} strokeWidth={6} />
  </svg>
)

/** Hand-drawn underline that "draws" itself in. */
export const DrawnUnderline = ({ className = '', delay = 0.9 }) => (
  <svg viewBox="0 0 300 24" className={className} aria-hidden="true" preserveAspectRatio="none">
    <motion.path
      d="M4 16c50-9 120-14 190-10 34 2 68 6 102 4"
      fill="none"
      stroke="currentColor"
      strokeWidth="9"
      strokeLinecap="round"
      initial={{ pathLength: 0 }}
      animate={{ pathLength: 1 }}
      transition={{ duration: 1, delay, ease: [0.65, 0, 0.35, 1] }}
    />
  </svg>
)

/** Gentle floating wrapper for decorative elements. */
export function Float({ children, className = '', duration = 6, delay = 0, distance = 10, rotate = 6 }) {
  return (
    <motion.div
      aria-hidden="true"
      className={`pointer-events-none absolute ${className}`}
      initial={{ opacity: 0, scale: 0.6 }}
      animate={{
        opacity: 1,
        scale: 1,
        y: [0, -distance, 0],
        rotate: [0, rotate, 0],
      }}
      transition={{
        opacity: { duration: 0.6, delay },
        scale: { duration: 0.6, delay },
        y: { duration, repeat: Infinity, ease: 'easeInOut', delay },
        rotate: { duration: duration * 1.3, repeat: Infinity, ease: 'easeInOut', delay },
      }}
    >
      {children}
    </motion.div>
  )
}

// Length of the badge's circle (radius 46): the text is spaced to fill it exactly,
// so its end never runs over its start.
const BADGE_CIRCLE = 2 * Math.PI * 46 - 1

/** Circular rotating text badge. Keep the text short (about 38 characters) so it reads well. */
export function SpinBadge({ text = 'say cheese • freshly made with love • ', className = '', children }) {
  const pathId = `circle-${useId().replace(/:/g, '')}`
  return (
    <div className={`relative grid place-items-center rounded-full ${className}`} aria-hidden="true">
      <svg viewBox="0 0 120 120" className="absolute inset-0 h-full w-full animate-spin-slow">
        <defs>
          <path id={pathId} d="M60 60 m-46 0 a46 46 0 1 1 92 0 a46 46 0 1 1 -92 0" />
        </defs>
        <text className="fill-current font-sans text-[10.5px] font-semibold uppercase tracking-[0.2em]">
          <textPath href={`#${pathId}`} textLength={BADGE_CIRCLE} lengthAdjust="spacing">
            {text}
          </textPath>
        </text>
      </svg>
      {children}
    </div>
  )
}

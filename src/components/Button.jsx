import { motion } from 'motion/react'
import { ArrowRight } from 'lucide-react'

const variants = {
  primary:
    'bg-cocoa text-cream shadow-[0_10px_24px_-10px_rgb(72_39_25/0.6)] hover:bg-cocoa-deep',
  butter: 'bg-caramel text-cocoa-deep shadow-[0_10px_24px_-12px_rgb(72_39_25/0.45)] hover:bg-[#e0aa48]',
  outline: 'border-2 border-cocoa/80 text-cocoa hover:bg-cocoa hover:text-cream',
  light: 'bg-cream text-cocoa hover:bg-white',
}

const sizes = {
  sm: 'px-5 py-2.5 text-sm',
  md: 'px-6 py-3.5 text-[0.95rem]',
  lg: 'px-7 py-4 text-base',
}

/**
 * Pill button. Renders a link when given `href` (external links open in a
 * new tab), otherwise a real <button>.
 */
export default function Button({
  href,
  children,
  variant = 'primary',
  size = 'md',
  arrow = false,
  icon: Icon,
  className = '',
  ...rest
}) {
  const external = /^https?:/.test(href ?? '')
  const Tag = href ? motion.a : motion.button
  const linkProps = href
    ? { href, target: external ? '_blank' : undefined, rel: external ? 'noopener noreferrer' : undefined }
    : { type: 'button' }
  return (
    <Tag
      {...linkProps}
      whileHover={{ y: -2 }}
      whileTap={{ scale: 0.96 }}
      transition={{ type: 'spring', stiffness: 400, damping: 22 }}
      className={`group inline-flex min-h-11 items-center whitespace-nowrap justify-center gap-2 rounded-full font-semibold tracking-wide transition-colors duration-300 ${variants[variant]} ${sizes[size]} ${className}`}
      {...rest}
    >
      {Icon && <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />}
      <span>{children}</span>
      {arrow && (
        <ArrowRight
          className="h-4 w-4 shrink-0 transition-transform duration-300 group-hover:translate-x-1"
          aria-hidden="true"
        />
      )}
    </Tag>
  )
}

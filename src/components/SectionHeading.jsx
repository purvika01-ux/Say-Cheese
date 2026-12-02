import Reveal from './Reveal'
import { Squiggle } from './Doodles'

export default function SectionHeading({ eyebrow, title, subtitle, align = 'center', className = '', id }) {
  const centered = align === 'center'
  return (
    <div className={`${centered ? 'mx-auto text-center' : ''} max-w-2xl ${className}`}>
      {eyebrow && (
        <Reveal y={16}>
          <p className="font-script text-2xl text-honey sm:text-[1.7rem]">{eyebrow}</p>
        </Reveal>
      )}
      <Reveal delay={0.08}>
        <h2
          id={id}
          className="text-balance mt-1 font-serif text-[2.4rem] leading-[1.05] font-medium tracking-tight sm:text-5xl lg:text-6xl"
        >
          {title}
        </h2>
      </Reveal>
      <Reveal delay={0.16} y={16}>
        <Squiggle className={`mt-5 h-3 w-20 text-caramel ${centered ? 'mx-auto' : ''}`} />
      </Reveal>
      {subtitle && (
        <Reveal delay={0.22} y={16}>
          <p className="mt-4 text-base text-cocoa/75 sm:text-lg">{subtitle}</p>
        </Reveal>
      )}
    </div>
  )
}

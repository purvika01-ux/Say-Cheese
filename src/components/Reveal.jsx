import { motion } from 'motion/react'
import { ease } from './motion'

/** Fades + lifts its children in every time they scroll into view (down or back up). */
export default function Reveal({ children, delay = 0, y = 32, className = '', as = 'div', ...rest }) {
  const Tag = motion[as]
  return (
    <Tag
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: false, margin: '0px 0px -80px 0px' }}
      transition={{ duration: 0.85, ease, delay }}
      {...rest}
    >
      {children}
    </Tag>
  )
}

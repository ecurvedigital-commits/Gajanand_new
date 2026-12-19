import { motion } from 'framer-motion'

/** Fade + slide up when scrolled into view. `as` picks the HTML tag (keeps markup semantic). */
export default function Reveal({ as = 'div', delay = 0, y = 40, x = 0, className, children, ...rest }) {
  const Tag = motion[as]
  return (
    <Tag
      initial={{ opacity: 0, y, x }}
      whileInView={{ opacity: 1, y: 0, x: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.75, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
      {...rest}
    >
      {children}
    </Tag>
  )
}

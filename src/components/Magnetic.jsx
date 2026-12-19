import { motion, useMotionValue, useSpring } from 'framer-motion'

/** Wraps a button so it gently follows the cursor. Mouse only. */
export default function Magnetic({ children, strength = 0.3, className = 'inline-block' }) {
  const x = useMotionValue(0)
  const y = useMotionValue(0)
  const sx = useSpring(x, { stiffness: 220, damping: 14 })
  const sy = useSpring(y, { stiffness: 220, damping: 14 })
  const move = (e) => {
    if (e.pointerType !== 'mouse') return
    const r = e.currentTarget.getBoundingClientRect()
    x.set((e.clientX - (r.left + r.width / 2)) * strength)
    y.set((e.clientY - (r.top + r.height / 2)) * strength)
  }
  return (
    <motion.span onPointerMove={move} onPointerLeave={() => { x.set(0); y.set(0) }} style={{ x: sx, y: sy }} className={className}>
      {children}
    </motion.span>
  )
}

import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion'

/** 3D tilt that follows the mouse. Touch devices simply get a normal card. */
export default function Tilt({ children, className, max = 7 }) {
  const x = useMotionValue(0)
  const y = useMotionValue(0)
  const rotateX = useSpring(useTransform(y, [-0.5, 0.5], [max, -max]), { stiffness: 200, damping: 20 })
  const rotateY = useSpring(useTransform(x, [-0.5, 0.5], [-max, max]), { stiffness: 200, damping: 20 })
  const move = (e) => {
    if (e.pointerType === 'touch') return
    const r = e.currentTarget.getBoundingClientRect()
    x.set((e.clientX - r.left) / r.width - 0.5)
    y.set((e.clientY - r.top) / r.height - 0.5)
  }
  const leave = () => { x.set(0); y.set(0) }
  return (
    <motion.div onPointerMove={move} onPointerLeave={leave} style={{ rotateX, rotateY, transformPerspective: 900 }} className={className}>
      {children}
    </motion.div>
  )
}

import { useRef } from 'react'
import { motion, useScroll, useSpring } from 'framer-motion'
import Reveal from './Reveal'
import { YATRA } from '../data/site'

/** Scroll-linked "your day" timeline: a line draws itself as the visitor scrolls. */
export default function YatraTimeline() {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 70%', 'end 60%'] })
  const h = useSpring(scrollYProgress, { stiffness: 90, damping: 22 })
  return (
    <section className="section overflow-hidden bg-night text-white" aria-labelledby="yatra-h">
      <div className="wrap">
        <Reveal as="h2" id="yatra-h" className="h2 !text-white">Your Omkareshwar yatra, made simple</Reveal>
        <Reveal as="p" className="sub text-white/80">From the moment you arrive to a quiet night's rest, here is how a day with us usually flows.</Reveal>
        <div ref={ref} className="relative mx-auto max-w-3xl">
          <div className="absolute top-2 bottom-2 left-6 w-0.5 bg-white/15 md:left-1/2" />
          <motion.div style={{ scaleY: h }} className="absolute top-2 bottom-2 left-6 w-0.5 origin-top bg-linear-to-b from-marigold to-saffron md:left-1/2" />
          <ol className="grid gap-10">
            {YATRA.map((s, i) => (
              <Reveal as="li" key={s.title} x={i % 2 ? 40 : -40} y={0} className={`relative pl-16 md:w-1/2 md:pl-0 ${i % 2 ? 'md:ml-auto md:pl-12' : 'md:pr-12 md:text-right'}`}>
                <span className={`absolute top-0 left-0 grid h-12 w-12 place-items-center rounded-full bg-marigold text-2xl shadow-lg md:left-auto ${i % 2 ? 'md:-left-6' : 'md:-right-6'}`} aria-hidden="true">{s.icon}</span>
                <h3 className="text-2xl text-marigold">{s.title}</h3>
                <p className="mt-1 text-white/80">{s.text}</p>
              </Reveal>
            ))}
          </ol>
        </div>
      </div>
    </section>
  )
}

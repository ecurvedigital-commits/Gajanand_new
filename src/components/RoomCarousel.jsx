import { useRef } from 'react'
import { motion, useScroll } from 'framer-motion'
import RoomCard from './RoomCard'
import { ROOMS } from '../data/site'

/** Swipeable, scroll-snap room carousel with arrows and a progress line. */
export default function RoomCarousel() {
  const ref = useRef(null)
  const { scrollXProgress } = useScroll({ container: ref })
  const by = (d) => ref.current?.scrollBy({ left: d * Math.min(ref.current.clientWidth * 0.8, 720), behavior: 'smooth' })
  return (
    <div>
      <div
        ref={ref} role="region" aria-roledescription="carousel" aria-label="Our rooms" tabIndex={0}
        className="no-scrollbar -mx-[4%] flex snap-x snap-mandatory gap-6 overflow-x-auto scroll-smooth px-[4%] pt-3 pb-8"
      >
        {ROOMS.map((r, i) => (
          <div key={r.slug} className="w-[80%] shrink-0 snap-start sm:w-[330px]"><RoomCard room={r} index={i} /></div>
        ))}
      </div>
      <div className="mt-2 flex items-center gap-4">
        <div className="h-1 flex-1 overflow-hidden rounded bg-night/10"><motion.div style={{ scaleX: scrollXProgress }} className="h-full origin-left bg-linear-to-r from-saffron to-marigold" /></div>
        {[[-1, '‹', 'Previous rooms'], [1, '›', 'Next rooms']].map(([d, ch, l]) => (
          <motion.button key={l} whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }} type="button" aria-label={l} onClick={() => by(d)}
            className="grid h-12 w-12 cursor-pointer place-items-center rounded-full bg-night text-2xl text-white hover:bg-kumkum">{ch}</motion.button>
        ))}
      </div>
    </div>
  )
}

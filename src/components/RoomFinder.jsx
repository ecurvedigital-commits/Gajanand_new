import { useState } from 'react'
import { Link } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import Reveal from './Reveal'
import { useBooking } from '../context/Booking'
import { ROOMS, money } from '../data/site'

const SIZES = [['1 – 2', 2], ['3 – 4', 4], ['5 – 6', 6], ['7+', 8]]
const PREFS = [['❄️ AC comfort', 'ac'], ['💰 Best price', 'budget']]

function pick(guests, pref) {
  const fit = ROOMS.filter((r) => r.cap >= guests)
  const pool = pref === 'ac' ? fit.filter((r) => r.ac) : fit
  return [...(pool.length ? pool : fit)].sort((a, b) => a.price - b.price)[0] || ROOMS[ROOMS.length - 1]
}

/** Segmented control with a sliding gold pill. */
function Segment({ label, options, value, onChange, id }) {
  return (
    <div>
      <p className="mb-3 text-sm font-semibold tracking-[0.2em] text-marigold uppercase">{label}</p>
      <div role="radiogroup" aria-label={label} className="relative inline-flex flex-wrap gap-1 rounded-full border border-white/15 bg-white/5 p-1.5 backdrop-blur">
        {options.map(([l, v]) => (
          <button key={v} type="button" role="radio" aria-checked={value === v} onClick={() => onChange(v)}
            className={`relative cursor-pointer rounded-full px-5 py-2.5 font-semibold transition-colors ${value === v ? 'text-night' : 'text-white/85 hover:text-white'}`}>
            {value === v && <motion.span layoutId={id} transition={{ type: 'spring', stiffness: 400, damping: 32 }} className="absolute inset-0 rounded-full bg-linear-to-r from-saffron to-marigold" />}
            <span className="relative">{l}</span>
          </button>
        ))}
      </div>
    </div>
  )
}

/** Pick group size + preference; a large room card updates instantly. Always shows a match. */
export default function RoomFinder() {
  const { update, openDrawer } = useBooking()
  const [size, setSize] = useState(4)
  const [pref, setPref] = useState('ac')
  const rec = pick(size, pref)
  const need = Math.ceil(size / rec.cap)

  return (
    <section id="find-room" className="relative overflow-hidden bg-night-deep py-24 text-white">
      {/* blurred backdrop follows the chosen room */}
      <AnimatePresence initial={false}>
        <motion.img key={rec.slug} src={rec.img} alt="" aria-hidden="true" initial={{ opacity: 0 }} animate={{ opacity: 0.3 }} exit={{ opacity: 0 }} transition={{ duration: 0.9 }}
          className="absolute inset-0 h-full w-full scale-125 object-cover blur-3xl" />
      </AnimatePresence>
      <div className="absolute inset-0 bg-linear-to-r from-night-deep via-night-deep/80 to-night-deep/40" />

      <div className="wrap relative grid items-center gap-12 lg:grid-cols-[1fr_1.15fr]">
        <div>
          <Reveal as="p" className="text-sm font-semibold tracking-[0.25em] text-marigold uppercase">Room matchmaker</Reveal>
          <Reveal as="h2" delay={0.08} className="h2 mt-2 !text-white">Find your perfect room in 5 seconds</Reveal>
          <Reveal as="p" delay={0.14} className="mt-4 mb-9 max-w-md text-lg text-white/80">Tell us who is travelling. We match the best room and price, and update it instantly.</Reveal>
          <Reveal delay={0.2} className="grid gap-7">
            <Segment id="seg-size" label="Guests" options={SIZES} value={size} onChange={setSize} />
            <Segment id="seg-pref" label="I care about" options={PREFS} value={pref} onChange={setPref} />
          </Reveal>
        </div>

        <Reveal x={50} y={0} aria-live="polite">
          <div className="relative aspect-[4/3] overflow-hidden rounded-[2rem] border border-white/15 shadow-[0_30px_80px_#000a] sm:aspect-[16/11]">
            <AnimatePresence initial={false}>
              <motion.div key={rec.slug} className="absolute inset-0" initial={{ opacity: 0, scale: 1.08 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.7, ease: 'easeOut' }}>
                <img src={rec.img} alt={`${rec.name} at Bhakt Niwas, Omkareshwar`} width={rec.w} height={rec.h} loading="lazy" className="h-full w-full object-cover" />
                <div className="absolute inset-0 bg-linear-to-t from-night-deep via-night-deep/40 to-transparent" />
              </motion.div>
            </AnimatePresence>

            <span className="absolute top-4 left-4 flex items-center gap-2 rounded-full bg-[#1fa855] px-4 py-1.5 text-sm font-bold shadow-lg">✓ Best match for {size === 8 ? '7+' : `up to ${size}`} guests</span>
            <span className="absolute top-4 right-4 rounded-full bg-night/70 px-3 py-1.5 text-sm backdrop-blur">{rec.ac ? '❄️ AC' : 'Non-AC'}</span>

            <AnimatePresence mode="wait">
              <motion.div key={rec.slug} initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} transition={{ duration: 0.4 }} className="absolute inset-x-0 bottom-0 p-6 sm:p-8">
                <h3 className="text-3xl sm:text-4xl">{rec.name}</h3>
                <p className="mt-1 max-w-md text-white/80">{rec.blurb}</p>
                <div className="mt-4 flex flex-wrap items-center gap-x-6 gap-y-3">
                  <p className="font-display text-4xl text-marigold">{money(rec.price)}<small className="font-sans text-sm text-white/75"> / night{need > 1 ? ` · ${need} rooms` : ''}</small></p>
                  <div className="flex gap-3">
                    <button type="button" className="btn shimmer !py-2.5" onClick={() => { update({ room: rec.slug, guests: size, rooms: need }); openDrawer({ step: 0 }) }}>Book this room</button>
                    <Link to={`/room/${rec.slug}/`} className="btn btn-ghost !py-2.5">Details</Link>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </Reveal>
      </div>
    </section>
  )
}

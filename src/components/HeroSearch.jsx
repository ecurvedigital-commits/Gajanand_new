import { motion } from 'framer-motion'
import { useBooking, iso, addDays } from '../context/Booking'

/** Glass search card in the hero: dates + guests, then opens the booking drawer at "Choose room". */
export default function HeroSearch() {
  const { b, update, nights, openDrawer } = useBooking()
  const today = iso(new Date())
  const f = 'rounded-xl border-0 bg-white/90 px-3 py-2.5 text-base font-normal text-ink'
  return (
    <form
      onSubmit={(e) => { e.preventDefault(); openDrawer({ step: nights > 0 ? 1 : 0 }) }}
      className="grid max-w-4xl grid-cols-2 items-end gap-3 rounded-3xl border border-white/25 bg-night-deep/55 p-4 shadow-2xl backdrop-blur-md md:grid-cols-[1fr_1fr_110px_auto]"
      aria-label="Check availability"
    >
      <label className="grid gap-1 text-xs font-semibold tracking-wide text-white/80 uppercase">Check-in
        <input type="date" min={today} value={b.cin} onChange={(e) => update({ cin: e.target.value })} className={f} />
      </label>
      <label className="grid gap-1 text-xs font-semibold tracking-wide text-white/80 uppercase">Check-out
        <input type="date" min={b.cin ? addDays(b.cin, 1) : today} value={b.cout} onChange={(e) => update({ cout: e.target.value })} className={f} />
      </label>
      <label className="grid gap-1 text-xs font-semibold tracking-wide text-white/80 uppercase">Guests
        <input type="number" min="1" max="40" value={b.guests} onChange={(e) => update({ guests: Math.max(1, +e.target.value || 1) })} className={f} />
      </label>
      <motion.button whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.96 }} className="btn col-span-2 md:col-span-1">
        Check rooms & prices
      </motion.button>
    </form>
  )
}

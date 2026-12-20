import { motion } from 'framer-motion'
import { useBooking, iso, addDays } from '../context/Booking'
import { SITE, money, waLink } from '../data/site'
import WhatsAppIcon from './WhatsAppIcon'

/** Sticky price + dates card on room pages. Stays on screen while the visitor reads. */
export default function BookCard({ room }) {
  const { b, update, nights, openDrawer } = useBooking()
  const today = iso(new Date())
  const f = 'rounded-xl border border-slate-200 bg-cream px-3 py-2.5 text-base font-normal'
  const need = Math.max(1, Math.ceil(b.guests / room.cap))
  return (
    <aside className="rounded-3xl bg-white p-6 shadow-[0_20px_50px_#10243a25] lg:sticky lg:top-24" aria-label="Book this room">
      <p className="font-display text-5xl text-kumkum">{money(room.price)} <small className="font-sans text-base text-ink">/ night</small></p>
      <div className="mt-4 grid grid-cols-2 gap-3">
        <label className="grid gap-1 text-xs font-semibold uppercase">Check-in<input type="date" min={today} value={b.cin} onChange={(e) => update({ cin: e.target.value })} className={f} /></label>
        <label className="grid gap-1 text-xs font-semibold uppercase">Check-out<input type="date" min={b.cin ? addDays(b.cin, 1) : today} value={b.cout} onChange={(e) => update({ cout: e.target.value })} className={f} /></label>
        <label className="col-span-2 grid gap-1 text-xs font-semibold uppercase">Guests<input type="number" min="1" max="40" value={b.guests} onChange={(e) => update({ guests: Math.max(1, +e.target.value || 1) })} className={f} /></label>
      </div>
      {nights > 0 && (
        <motion.div key={nights + '-' + need} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className="mt-4 rounded-xl bg-saffron/15 p-3 text-sm">
          {money(room.price)} × {nights} night{nights > 1 ? 's' : ''}{need > 1 ? ` × ${need} rooms` : ''}
          <p className="mt-1 text-lg font-bold text-kumkum">≈ {money(room.price * nights * need)}</p>
        </motion.div>
      )}
      <motion.button whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }} type="button" className="btn mt-4 w-full" onClick={() => openDrawer({ room: room.slug, step: 2 })}>Book this room</motion.button>
      <div className="mt-3 grid grid-cols-1 gap-2 text-center text-sm font-semibold">
        <a className="inline-flex items-center justify-center rounded-full border border-slate-300 py-2" href={waLink(`Namaste, I want to book the ${room.name} at ${SITE.name}.`)} target="_blank" rel="noopener noreferrer"><WhatsAppIcon online className="mr-1.5 text-[#1fa855]" /> WhatsApp · Online</a>
      </div>
      <p className="mt-3 text-center text-xs text-slate-500">🔒 No payment now. Final tariff confirmed on WhatsApp.</p>
    </aside>
  )
}

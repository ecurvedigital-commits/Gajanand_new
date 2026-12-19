import { useEffect, useMemo, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { useBooking, iso, addDays, prettyDate } from '../context/Booking'
import { ROOMS, SITE, money, waLink } from '../data/site'

const STEPS = ['Dates & guests', 'Choose room', 'Confirm']

function Stepper({ label, value, min, max, onChange }) {
  return (
    <div className="flex items-center justify-between rounded-2xl bg-white px-4 py-3 shadow-sm">
      <span className="font-semibold">{label}</span>
      <div className="flex items-center gap-3">
        <button type="button" aria-label={`Fewer ${label}`} disabled={value <= min} onClick={() => onChange(value - 1)} className="grid h-9 w-9 cursor-pointer place-items-center rounded-full bg-night text-xl text-white disabled:opacity-30">−</button>
        <motion.b key={value} initial={{ y: -8, opacity: 0 }} animate={{ y: 0, opacity: 1 }} className="w-6 text-center text-xl">{value}</motion.b>
        <button type="button" aria-label={`More ${label}`} disabled={value >= max} onClick={() => onChange(value + 1)} className="grid h-9 w-9 cursor-pointer place-items-center rounded-full bg-night text-xl text-white disabled:opacity-30">+</button>
      </div>
    </div>
  )
}

function StepDates() {
  const { b, update, nights } = useBooking()
  const today = iso(new Date())
  return (
    <div className="grid gap-4">
      <div className="grid grid-cols-2 gap-3">
        <label className="grid gap-1 text-sm font-semibold">Check-in
          <input type="date" min={today} value={b.cin} onChange={(e) => update({ cin: e.target.value })} className="rounded-xl border border-slate-200 bg-white px-3 py-3 text-base font-normal" />
        </label>
        <label className="grid gap-1 text-sm font-semibold">Check-out
          <input type="date" min={b.cin ? addDays(b.cin, 1) : today} value={b.cout} onChange={(e) => update({ cout: e.target.value })} className="rounded-xl border border-slate-200 bg-white px-3 py-3 text-base font-normal" />
        </label>
      </div>
      <div className="flex flex-wrap items-center gap-2">
        <span className="text-sm text-slate-500">Quick stay:</span>
        {[1, 2, 3, 5].map((n) => (
          <button key={n} type="button" onClick={() => update({ cout: addDays(b.cin, n) })}
            className={`cursor-pointer rounded-full border px-4 py-1.5 text-sm font-semibold ${nights === n ? 'border-saffron bg-saffron text-night' : 'border-slate-300 bg-white'}`}>
            {n} night{n > 1 ? 's' : ''}
          </button>
        ))}
      </div>
      <Stepper label="Guests" value={b.guests} min={1} max={40} onChange={(v) => update({ guests: v })} />
      <motion.p key={nights} initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="rounded-xl bg-saffron/15 px-4 py-3 text-sm">
        {nights > 0 ? <>📅 <b>{prettyDate(b.cin)}</b> to <b>{prettyDate(b.cout)}</b> · {nights} night{nights > 1 ? 's' : ''} · {b.guests} guest{b.guests > 1 ? 's' : ''}</> : 'Choose a check-out date after check-in.'}
      </motion.p>
    </div>
  )
}

function StepRoom() {
  const { b, update, nights } = useBooking()
  const list = useMemo(() => {
    const fit = ROOMS.filter((r) => r.cap >= b.guests).sort((a, c) => a.price - c.price)[0]
    return ROOMS.map((r) => ({ r, fits: r.cap >= b.guests, best: fit && r.slug === fit.slug }))
  }, [b.guests])
  return (
    <div className="grid gap-3" role="radiogroup" aria-label="Room type">
      {list.map(({ r, fits, best }, i) => {
        const need = Math.max(1, Math.ceil(b.guests / r.cap))
        const sel = b.room === r.slug
        return (
          <motion.button key={r.slug} type="button" role="radio" aria-checked={sel}
            initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.04 }}
            onClick={() => update({ room: r.slug, rooms: need })}
            className={`flex cursor-pointer gap-3 rounded-2xl border-2 bg-white p-2.5 text-left transition-colors ${sel ? 'border-saffron shadow-lg' : 'border-transparent'}`}>
            <img src={r.img} alt="" width="96" height="72" loading="lazy" className="h-[72px] w-24 shrink-0 rounded-xl object-cover" />
            <span className="min-w-0 flex-1">
              <span className="flex flex-wrap items-center gap-x-2">
                <b className="text-base leading-tight">{r.name}</b>
                {best && <span className="rounded-full bg-[#1fa855] px-2 py-0.5 text-[11px] font-bold text-white">Best fit</span>}
              </span>
              <span className="block text-xs text-slate-500">{r.note} · sleeps {r.sleeps.toLowerCase()}</span>
              <span className="mt-0.5 block text-sm">
                <b className="text-kumkum">{money(r.price)}</b>/night
                {nights > 0 && <span className="text-slate-500"> · {money(r.price * nights * need)} for {nights}n{need > 1 ? ` (${need} rooms)` : ''}</span>}
              </span>
              {!fits && <span className="text-xs text-slate-500">Need {need} rooms for {b.guests} guests</span>}
            </span>
            <span aria-hidden="true" className={`mt-1 grid h-6 w-6 shrink-0 place-items-center rounded-full border-2 ${sel ? 'border-saffron bg-saffron text-night' : 'border-slate-300'}`}>{sel && '✓'}</span>
          </motion.button>
        )
      })}
    </div>
  )
}

function StepConfirm({ onSent }) {
  const { b, update, room, nights } = useBooking()
  const [err, setErr] = useState('')
  const total = room.price * nights * b.rooms
  const message = `Namaste ${SITE.name}, I am ${b.name}.\nRoom: ${room.name} x ${b.rooms}\nCheck-in: ${b.cin}\nCheck-out: ${b.cout} (${nights} night${nights > 1 ? 's' : ''})\nGuests: ${b.guests}\nEstimate: ${money(total)}${b.phone ? `\nMy number: ${b.phone}` : ''}\nIs it available?`
  const submit = (e) => {
    e.preventDefault()
    if (nights < 1) return setErr('Please go back and choose valid dates.')
    window.open(waLink(message), '_blank', 'noopener')
    onSent(message)
  }
  return (
    <form onSubmit={submit} className="grid gap-4">
      <div className="rounded-2xl bg-white p-4 shadow-sm">
        <div className="flex gap-3">
          <img src={room.img} alt="" width="96" height="72" className="h-[72px] w-24 rounded-xl object-cover" />
          <div><b>{room.name}</b><p className="text-sm text-slate-500">{prettyDate(b.cin)} → {prettyDate(b.cout)}<br />{b.guests} guest{b.guests > 1 ? 's' : ''}</p></div>
        </div>
        <dl className="mt-3 grid gap-1 border-t border-dashed border-slate-300 pt-3 text-sm">
          <div className="flex justify-between"><dt>{money(room.price)} × {nights} night{nights > 1 ? 's' : ''}</dt><dd>{money(room.price * nights)}</dd></div>
          <div className="flex items-center justify-between"><dt>Rooms</dt>
            <dd className="flex items-center gap-2">
              <button type="button" aria-label="Fewer rooms" onClick={() => update({ rooms: Math.max(1, b.rooms - 1) })} className="h-6 w-6 cursor-pointer rounded-full bg-night text-white">−</button>
              <b>{b.rooms}</b>
              <button type="button" aria-label="More rooms" onClick={() => update({ rooms: Math.min(10, b.rooms + 1) })} className="h-6 w-6 cursor-pointer rounded-full bg-night text-white">+</button>
            </dd></div>
          <div className="mt-1 flex justify-between border-t border-slate-200 pt-2 text-lg"><dt className="font-bold">Estimated total</dt>
            <motion.dd key={total} initial={{ scale: 1.2, color: '#f28c1b' }} animate={{ scale: 1, color: '#b8321f' }} className="font-display text-2xl">{money(total)}</motion.dd></div>
        </dl>
      </div>
      <label className="grid gap-1 text-sm font-semibold">Your name
        <input required autoComplete="name" value={b.name} onChange={(e) => update({ name: e.target.value })} className="rounded-xl border border-slate-200 bg-white px-3 py-3 text-base font-normal" />
      </label>
      <label className="grid gap-1 text-sm font-semibold">Phone number <span className="font-normal text-slate-500">(optional)</span>
        <input type="tel" autoComplete="tel" inputMode="tel" value={b.phone} onChange={(e) => update({ phone: e.target.value })} className="rounded-xl border border-slate-200 bg-white px-3 py-3 text-base font-normal" />
      </label>
      {err && <p className="text-kumkum" role="alert">{err}</p>}
      <motion.button whileTap={{ scale: 0.97 }} className="btn !bg-[#1fa855] !text-white !shadow-[0_10px_25px_#1fa85566] !animate-none">💬 Confirm on WhatsApp</motion.button>
      <p className="text-center text-xs text-slate-500">🔒 Nothing is charged here. We confirm availability and the final tariff on WhatsApp before you pay.</p>
      <a href={`tel:${SITE.phone}`} className="text-center text-sm font-semibold text-night underline">Prefer to talk? Call {SITE.phoneDisplay}</a>
    </form>
  )
}

function Sent({ message, onClose }) {
  const [copied, setCopied] = useState(false)
  return (
    <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="grid place-items-center gap-3 py-8 text-center">
      <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: 'spring', delay: 0.15 }} className="grid h-20 w-20 place-items-center rounded-full bg-[#1fa855] text-4xl text-white">✓</motion.div>
      <h3 className="text-3xl">Almost done</h3>
      <p>WhatsApp has opened with your booking details. Just press <b>Send</b>, and we will reply to confirm your room.</p>
      <div className="mt-2 flex flex-wrap justify-center gap-3">
        <a href={waLink(message)} target="_blank" rel="noopener noreferrer" className="btn !py-2.5">Open WhatsApp again</a>
        <button type="button" className="btn btn-ghost-dark !py-2.5 cursor-pointer" onClick={() => { navigator.clipboard?.writeText(message); setCopied(true) }}>{copied ? 'Copied ✓' : 'Copy details'}</button>
      </div>
      <button type="button" onClick={onClose} className="mt-2 cursor-pointer text-sm underline">Close</button>
    </motion.div>
  )
}

export default function BookingDrawer() {
  const { drawer, closeDrawer, setStep, nights, b, room } = useBooking()
  const [sent, setSent] = useState(null)
  const ref = useRef(null)
  const { open, step } = drawer
  const total = room.price * nights * b.rooms

  useEffect(() => {
    if (!open) return
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const k = (e) => e.key === 'Escape' && closeDrawer()
    window.addEventListener('keydown', k)
    ref.current?.focus()
    return () => { document.body.style.overflow = prev; window.removeEventListener('keydown', k) }
  }, [open, closeDrawer])
  useEffect(() => { if (open) setSent(null) }, [open])

  const canNext = step === 0 ? nights > 0 : true

  return (
    <AnimatePresence>
      {open && (
        <div className="fixed inset-0 z-[70]" role="dialog" aria-modal="true" aria-label="Book your stay">
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={closeDrawer} className="absolute inset-0 bg-night-deep/70 backdrop-blur-sm" />
          <motion.aside ref={ref} tabIndex={-1}
            initial={{ x: '100%' }} animate={{ x: 0 }} exit={{ x: '100%' }} transition={{ type: 'spring', damping: 32, stiffness: 300 }}
            className="absolute inset-y-0 right-0 flex w-full max-w-[480px] flex-col bg-cream shadow-2xl outline-none">
            <div className="bg-night px-6 pt-5 pb-4 text-white">
              <div className="flex items-center justify-between">
                <h2 className="text-2xl">Book your stay</h2>
                <button type="button" aria-label="Close booking" onClick={closeDrawer} className="grid h-9 w-9 cursor-pointer place-items-center rounded-full bg-white/10 text-2xl hover:bg-white/20">×</button>
              </div>
              {!sent && (
                <ol className="mt-4 grid grid-cols-3 gap-2 text-xs">
                  {STEPS.map((s, i) => (
                    <li key={s}>
                      <div className="h-1.5 overflow-hidden rounded bg-white/20"><motion.div className="h-full bg-marigold" initial={false} animate={{ width: i <= step ? '100%' : '0%' }} /></div>
                      <button type="button" disabled={i > step} onClick={() => setStep(i)} className={`mt-1 cursor-pointer ${i === step ? 'text-marigold' : 'text-white/70'}`}>{i + 1}. {s}</button>
                    </li>
                  ))}
                </ol>
              )}
            </div>

            <div className="flex-1 overflow-y-auto px-6 py-5">
              <AnimatePresence mode="wait" initial={false}>
                <motion.div key={sent ? 'sent' : step} initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -30 }} transition={{ duration: 0.25 }}>
                  {sent ? <Sent message={sent} onClose={closeDrawer} />
                    : step === 0 ? <StepDates />
                    : step === 1 ? <StepRoom />
                    : <StepConfirm onSent={setSent} />}
                </motion.div>
              </AnimatePresence>
            </div>

            {!sent && step < 2 && (
              <div className="flex items-center gap-3 border-t border-slate-200 bg-white px-6 py-4">
                {step > 0 && <button type="button" onClick={() => setStep(step - 1)} className="cursor-pointer rounded-full px-4 py-2 font-semibold underline">Back</button>}
                <div className="mr-auto text-sm leading-tight">{step === 1 && nights > 0 && <><span className="text-slate-500">Estimate</span><br /><b className="text-lg text-kumkum">{money(total)}</b></>}</div>
                <motion.button whileTap={{ scale: 0.96 }} disabled={!canNext} onClick={() => setStep(step + 1)} className="btn !py-2.5 disabled:opacity-40">
                  {step === 0 ? 'See rooms' : 'Continue'} →
                </motion.button>
              </div>
            )}
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  )
}

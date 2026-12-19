import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react'
import { ROOMS } from '../data/site'

export const iso = (d) => new Date(d - d.getTimezoneOffset() * 6e4).toISOString().slice(0, 10)
export const addDays = (s, n) => {
  const d = new Date(s + 'T00:00:00')
  d.setDate(d.getDate() + n)
  return iso(d)
}
export const prettyDate = (s) =>
  s ? new Date(s + 'T00:00:00').toLocaleDateString('en-IN', { weekday: 'short', day: 'numeric', month: 'short' }) : ''

const KEY = 'bn_booking_v1'
const Ctx = createContext(null)
export const useBooking = () => useContext(Ctx)

/** Booking state shared by every page, the hero search, room cards and the drawer. */
export function BookingProvider({ children }) {
  const [b, setB] = useState({ cin: '', cout: '', guests: 2, rooms: 1, room: 'ac-room', name: '', phone: '' })
  const [drawer, setDrawer] = useState({ open: false, step: 0 })

  // Client only: restore the guest's last plan so it follows them across pages and visits.
  useEffect(() => {
    const today = iso(new Date())
    let saved = {}
    try { saved = JSON.parse(localStorage.getItem(KEY) || '{}') } catch { /* ignore */ }
    const ok = saved.cin && saved.cin >= today && saved.cout > saved.cin
    setB((s) => ({ ...s, ...saved, cin: ok ? saved.cin : addDays(today, 1), cout: ok ? saved.cout : addDays(today, 2) }))
  }, [])
  useEffect(() => {
    if (b.cin) try { localStorage.setItem(KEY, JSON.stringify(b)) } catch { /* ignore */ }
  }, [b])

  const update = useCallback((patch) => {
    setB((s) => {
      const n = { ...s, ...patch }
      if ('cin' in patch && !('cout' in patch) && n.cout <= n.cin) n.cout = addDays(n.cin, 1)
      return n
    })
  }, [])

  const openDrawer = useCallback((opts = {}) => {
    if (opts.room) update({ room: opts.room })
    setDrawer({ open: true, step: opts.step ?? 0 })
  }, [update])
  const closeDrawer = useCallback(() => setDrawer((d) => ({ ...d, open: false })), [])
  const setStep = useCallback((step) => setDrawer((d) => ({ ...d, step })), [])

  const value = useMemo(() => {
    const room = ROOMS.find((r) => r.slug === b.room) || ROOMS[1]
    const nights = b.cin && b.cout ? Math.round((new Date(b.cout) - new Date(b.cin)) / 864e5) : 0
    const roomsNeeded = Math.max(1, Math.ceil(b.guests / room.cap))
    return { b, update, room, nights, roomsNeeded, drawer, openDrawer, closeDrawer, setStep }
  }, [b, update, drawer, openDrawer, closeDrawer, setStep])

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>
}

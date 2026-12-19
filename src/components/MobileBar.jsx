import { motion } from 'framer-motion'
import { useBooking } from '../context/Booking'
import { SITE, waLink } from '../data/site'

/** Thumb-reach action bar on phones: most pilgrims browse and book from mobile. */
export default function MobileBar() {
  const { openDrawer } = useBooking()
  return (
    <motion.div
      initial={{ y: 80 }} animate={{ y: 0 }} transition={{ delay: 0.8, type: 'spring' }}
      className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-[auto_auto_1fr] gap-2 border-t border-white/10 bg-night/95 p-2.5 backdrop-blur-md sm:hidden"
    >
      <a href={`tel:${SITE.phone}`} aria-label="Call us" className="grid h-12 w-12 place-items-center rounded-xl bg-white/10 text-xl">📞</a>
      <a href={waLink()} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp" className="grid h-12 w-12 place-items-center rounded-xl bg-[#1fa855] text-xl">💬</a>
      <button type="button" onClick={() => openDrawer()} className="btn !rounded-xl">Book your stay</button>
    </motion.div>
  )
}

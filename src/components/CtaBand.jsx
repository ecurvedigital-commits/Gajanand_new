import { motion } from 'framer-motion'
import Reveal from './Reveal'
import Magnetic from './Magnetic'
import { useBooking } from '../context/Booking'
import { SITE, waLink } from '../data/site'

/** Closing call-to-action, reused at the bottom of pages. */
export default function CtaBand({ title = 'Ready for your Omkareshwar darshan?', text = 'Pick your dates, choose a room and send the details on WhatsApp. It takes about two minutes.' }) {
  const { openDrawer } = useBooking()
  return (
    <section className="relative overflow-hidden bg-linear-to-br from-kumkum via-[#d4561d] to-saffron py-20 text-white">
      <motion.span aria-hidden="true" className="absolute -left-10 -top-16 font-display text-[18rem] leading-none text-white/10" animate={{ rotate: [0, 8, 0] }} transition={{ duration: 14, repeat: Infinity }}>ॐ</motion.span>
      <div className="wrap relative text-center">
        <Reveal as="h2" className="mx-auto max-w-2xl text-4xl sm:text-5xl">{title}</Reveal>
        <Reveal as="p" delay={0.1} className="mx-auto mt-4 max-w-xl text-lg text-white/90">{text}</Reveal>
        <Reveal delay={0.2} className="mt-8 flex flex-wrap justify-center gap-4">
          <Magnetic><motion.button whileTap={{ scale: 0.96 }} type="button" onClick={() => openDrawer()} className="btn shimmer !bg-white !text-kumkum !animate-none !shadow-2xl">Book your stay</motion.button></Magnetic>
          <a href={waLink()} target="_blank" rel="noopener noreferrer" className="btn btn-ghost">💬 WhatsApp us</a>
          <a href={`tel:${SITE.phone}`} className="btn btn-ghost">📞 {SITE.phoneDisplay}</a>
        </Reveal>
        <Reveal delay={0.3} as="p" className="mt-6 text-sm text-white/80">🔒 No payment on the website · 24x7 check-in · Final tariff confirmed before you pay</Reveal>
      </div>
    </section>
  )
}

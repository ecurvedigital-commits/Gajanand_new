import { useEffect, useState } from 'react'
import { Link, NavLink, Outlet, ScrollRestoration, useLocation } from 'react-router-dom'
import { AnimatePresence, MotionConfig, motion, useScroll, useSpring } from 'framer-motion'
import { NAV, SITE, waLink } from '../data/site'
import { BookingProvider, useBooking } from '../context/Booking'
import BookingDrawer from './BookingDrawer'
import MobileBar from './MobileBar'
import HelpNudge from './HelpNudge'
import WhatsAppIcon from './WhatsAppIcon'

function Header() {
  const [solid, setSolid] = useState(false)
  const [open, setOpen] = useState(false)
  const { pathname } = useLocation()
  const { openDrawer } = useBooking()

  useEffect(() => {
    const on = () => setSolid(window.scrollY > 40)
    on()
    window.addEventListener('scroll', on, { passive: true })
    return () => window.removeEventListener('scroll', on)
  }, [])
  useEffect(() => setOpen(false), [pathname])

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 text-white transition-all duration-300 ${
        solid || open ? 'bg-night/95 shadow-[0_6px_24px_#0004] backdrop-blur-md' : ''
      }`}
    >
      <nav className="wrap flex h-[72px] items-center gap-6" aria-label="Main">
        <Link to="/" className="mr-auto flex items-center gap-3 font-display leading-tight">
          <img src="/img/logo.webp" alt="Shri Gajanan Maharaj Sansthan Bhakt Niwas logo" width="42" height="42" className="h-[42px] w-[42px] rounded-full bg-white object-cover" />
          <span className="text-base sm:text-lg">Gajanan Maharaj Sansthan<br /><b className="font-normal text-marigold">Bhakt Niwas</b></span>
        </Link>

        <ul className="hidden gap-7 lg:flex">
          {NAV.map((n) => (
            <li key={n.to}>
              <NavLink to={n.to} className="relative py-1 hover:text-marigold">
                {({ isActive }) => (
                  <>
                    {n.label}
                    {isActive && (
                      <motion.span layoutId="nav-underline" className="absolute inset-x-0 -bottom-0.5 h-0.5 rounded bg-marigold" />
                    )}
                  </>
                )}
              </NavLink>
            </li>
          ))}
        </ul>
        <a href={waLink()} target="_blank" rel="noopener noreferrer" aria-label="Chat on WhatsApp" className="hidden items-center gap-2 rounded-full bg-[#1fa855] px-4 py-2 text-sm font-bold text-white hover:brightness-110 md:inline-flex"><WhatsAppIcon online size={18} /> WhatsApp</a>
        <button type="button" onClick={() => openDrawer()} className="btn hidden !px-5 !py-2 sm:inline-flex">Book a room</button>

        <button
          type="button" aria-label="Menu" aria-expanded={open} onClick={() => setOpen(!open)}
          className="grid h-10 w-10 place-items-center lg:hidden"
        >
          <span className="relative block h-4 w-6">
            <motion.span className="absolute left-0 h-0.5 w-6 rounded bg-white" animate={{ top: open ? 7 : 0, rotate: open ? 45 : 0 }} />
            <motion.span className="absolute left-0 top-[7px] h-0.5 w-6 rounded bg-white" animate={{ opacity: open ? 0 : 1 }} />
            <motion.span className="absolute left-0 h-0.5 w-6 rounded bg-white" animate={{ top: open ? 7 : 14, rotate: open ? -45 : 0 }} />
          </span>
        </button>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden lg:hidden"
          >
            <ul className="wrap grid gap-1 pb-6">
              {[{ to: '/', label: 'Home' }, ...NAV].map((n, i) => (
                <motion.li key={n.to} initial={{ x: -20, opacity: 0 }} animate={{ x: 0, opacity: 1 }} transition={{ delay: i * 0.05 }}>
                  <Link to={n.to} className="block rounded-lg px-3 py-3 text-lg hover:bg-white/10">{n.label}</Link>
                </motion.li>
              ))}
              <li className="pt-2"><button type="button" onClick={() => { setOpen(false); openDrawer() }} className="btn w-full">Book a room</button></li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}

function Footer() {
  return (
    <footer className="bg-night pt-16 pb-28 text-slate-300">
      <div className="wrap grid gap-10 md:grid-cols-3">
        <div>
          <p className="font-display text-2xl text-white">{SITE.name}</p>
          <p className="mt-3 max-w-xs">A peaceful, affordable stay for pilgrims and families visiting Omkareshwar Jyotirlinga.</p>
        </div>
        <div>
          <h2 className="font-sans text-lg font-bold text-marigold">Contact</h2>
          <address className="mt-3 not-italic">
            Bhakt Niwas, {SITE.address.street},<br />
            {SITE.address.locality}, {SITE.address.region} {SITE.address.postalCode}
            <br />
            <a className="text-marigold" href={waLink()} target="_blank" rel="noopener noreferrer"><WhatsAppIcon online className="mr-1.5" /> Chat on WhatsApp · Online now</a>
          </address>
        </div>
        <div>
          <h2 className="font-sans text-lg font-bold text-marigold">Quick links</h2>
          <ul className="mt-3 grid gap-1">
            {[['/room/', 'Rooms'], ['/about-us/', 'About Us'], ['/omkareshwar-travel-guide/', 'Omkareshwar Travel Guide'], ['/gallery/', 'Gallery'], ['/hotel-near-omkareshwar-temple/', 'Hotel Near Temple'], ['/omkareshwar-yatra-plan-2-days/', '2 Day Yatra Plan'], ['/omkareshwar-jyotirlinga-darshan-timing/', 'Darshan Timing'], ['/family-stay-omkareshwar/', 'Family Stay'], ['/omkareshwar-bhakt-niwas-booking/', 'How to Book'], ['/contact-us/', 'Contact'], ['/privacy-policy/', 'Privacy Policy'], ['/terms-and-conditions/', 'Terms and Conditions']].map(([to, l]) => (
              <li key={to}><Link to={to} className="hover:text-marigold">{l}</Link></li>
            ))}
          </ul>
        </div>
      </div>
      <p className="wrap mt-12 border-t border-white/10 pt-6 text-center text-sm">
        © {new Date().getFullYear()} {SITE.name}, Omkareshwar
      </p>
    </footer>
  )
}

function WhatsAppFloat() {
  return (
    <motion.a
      href={waLink()} target="_blank" rel="noopener noreferrer" aria-label="Book on WhatsApp"
      initial={{ y: 100, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 1.2, type: 'spring' }}
      whileHover={{ scale: 1.06 }}
      className="fixed right-5 bottom-5 z-40 hidden animate-ring items-center gap-2 rounded-full bg-[#1fa855] px-5 py-3.5 font-bold text-white shadow-xl sm:flex"
    >
      <WhatsAppIcon online size={24} /> <span className="leading-tight">Book on WhatsApp<small className="block text-[11px] font-normal opacity-90">Online · Reply in minutes</small></span>
    </motion.a>
  )
}

export default function Layout() {
  const { scrollYProgress } = useScroll()
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 24 })
  const { pathname } = useLocation()
  return (
    <MotionConfig reducedMotion="user">
      <BookingProvider>
      <motion.div style={{ scaleX: progress }} className="fixed inset-x-0 top-0 z-50 h-1 origin-left bg-linear-to-r from-saffron to-marigold" />
      <Header />
      <motion.main key={pathname} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.4 }}>
        <Outlet />
      </motion.main>
      <Footer />
      <WhatsAppFloat />
      <MobileBar />
      <HelpNudge />
      <BookingDrawer />
      <ScrollRestoration />
      </BookingProvider>
    </MotionConfig>
  )
}

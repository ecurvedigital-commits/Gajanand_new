import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'

/** One gentle, dismissible hint per visit for people who browse a while without booking. */
export default function HelpNudge() {
  const [show, setShow] = useState(false)
  useEffect(() => {
    if (sessionStorage.getItem('bn_nudged')) return
    const t = setTimeout(() => { setShow(true); sessionStorage.setItem('bn_nudged', '1') }, 35000)
    return () => clearTimeout(t)
  }, [])
  return (
    <AnimatePresence>
      {show && (
        <motion.div initial={{ opacity: 0, y: 30, scale: 0.95 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 30 }}
          className="fixed bottom-24 left-3 z-40 w-[min(320px,calc(100%-24px))] rounded-2xl bg-white p-4 shadow-2xl sm:bottom-6 sm:left-5">
          <button type="button" aria-label="Dismiss" onClick={() => setShow(false)} className="absolute top-2 right-3 cursor-pointer text-xl text-slate-400">×</button>
          <p className="font-display text-xl text-night">Not sure which room?</p>
          <p className="mt-1 text-sm">Tell us your group size and we will suggest the best fit.</p>
          <Link to="/#find-room" onClick={() => setShow(false)} className="btn mt-3 !py-2 text-sm">Help me choose</Link>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

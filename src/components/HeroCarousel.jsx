import { useCallback, useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { AnimatePresence, motion, useScroll, useTransform } from 'framer-motion'
import HeroSearch from './HeroSearch'
import Magnetic from './Magnetic'
import Embers from './Embers'
import { useBooking } from '../context/Booking'
import { SLIDES, slideSet, slideSrc, waLink } from '../data/site'
import WhatsAppIcon from './WhatsAppIcon'

const DUR = 6.5 // seconds per slide
const container = { hidden: {}, show: { transition: { staggerChildren: 0.12, delayChildren: 0.25 } } }
const item = { hidden: { opacity: 0, y: 30 }, show: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] } } }
const pad = (n) => String(n).padStart(2, '0')

/** Full-screen Full HD carousel: crossfade + Ken Burns zoom, synced progress, swipe, arrows, keyboard. */
export default function HeroCarousel() {
  const { openDrawer } = useBooking()
  const [i, setI] = useState(0)
  const [paused, setPaused] = useState(false)
  const n = SLIDES.length
  const ref = useRef(null)
  const go = useCallback((d) => setI((x) => (x + d + n) % n), [n])
  const slide = SLIDES[i]

  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], ['0%', '18%'])
  const fade = useTransform(scrollYProgress, [0, 0.7], [1, 0])

  // Warm the next image so the crossfade never shows a blank frame.
  useEffect(() => { new Image().src = slideSrc(SLIDES[(i + 1) % n], 1280) }, [i, n])
  useEffect(() => {
    const key = (e) => {
      if (/INPUT|SELECT|TEXTAREA/.test(e.target.tagName)) return
      if (e.key === 'ArrowRight') go(1)
      if (e.key === 'ArrowLeft') go(-1)
    }
    const vis = () => setPaused(document.hidden)
    window.addEventListener('keydown', key)
    document.addEventListener('visibilitychange', vis)
    return () => { window.removeEventListener('keydown', key); document.removeEventListener('visibilitychange', vis) }
  }, [go])

  return (
    <section
      ref={ref} aria-roledescription="carousel" aria-label="Photos of Bhakt Niwas and Omkareshwar"
      onPointerEnter={(e) => e.pointerType === 'mouse' && setPaused(true)} onPointerLeave={() => setPaused(false)}
      onPanEnd={(_, p) => { if (p.offset.x < -70) go(1); else if (p.offset.x > 70) go(-1) }}
      style={{ touchAction: 'pan-y' }}
      className="grain relative flex min-h-[max(100svh,720px)] items-center overflow-hidden bg-night-deep text-white"
    >
      {/* slides */}
      <motion.div style={{ y }} className="absolute inset-x-0 -top-[9%] h-[118%]">
        <AnimatePresence initial={false}>
          <motion.div key={slide.id} className="absolute inset-0" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 1.4, ease: 'easeInOut' }}>
            <img
              src={slideSrc(slide, 1920)} srcSet={slideSet(slide)} sizes="100vw" alt={slide.alt}
              width="1920" height="1080" fetchpriority={i === 0 ? 'high' : 'auto'} decoding="async"
              className="kenburns h-full w-full object-cover"
              style={{ objectPosition: slide.pos, '--kx': i % 2 ? '1.6%' : '-1.6%', '--ky': i % 3 ? '-1%' : '1%' }}
            />
          </motion.div>
        </AnimatePresence>
      </motion.div>

      {/* cinematic grading */}
      <div className="absolute inset-0 bg-linear-to-r from-night-deep/90 via-night-deep/50 to-night-deep/10" />
      <div className="absolute inset-0 bg-linear-to-t from-night-deep via-transparent to-night-deep/60" />
      <div className="pointer-events-none absolute inset-0 shadow-[inset_0_0_220px_#000b]" />
      <div className="pointer-events-none absolute inset-4 hidden rounded-[2rem] border border-marigold/25 md:block" />
      <Embers />
      <span aria-hidden="true" className="absolute right-[5%] top-[18%] hidden animate-float font-display text-[12rem] leading-none text-marigold/15 lg:block">ॐ</span>

      {/* content */}
      <motion.div style={{ opacity: fade }} className="wrap relative pt-28 pb-28 sm:pb-36">
        <motion.div variants={container} initial="hidden" animate="show">
          <motion.p variants={item} className="inline-flex items-center gap-2 rounded-full border border-marigold/40 bg-night-deep/40 px-4 py-1 text-sm tracking-[0.18em] text-marigold uppercase backdrop-blur">
            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-marigold" /> Mamleshwar Rd, Omkareshwar
          </motion.p>
          <h1 className="mt-5 max-w-4xl text-4xl leading-[1.05] sm:text-5xl md:text-6xl [text-shadow:0_4px_40px_#000a]">
            {'Shri Gajanan Maharaj Sansthan Omkareshwar:'.split(' ').map((w, k) => (
              <span key={k} className="inline-block overflow-hidden pb-1 align-bottom">
                <motion.span className="inline-block" initial={{ y: '115%' }} animate={{ y: 0 }} transition={{ duration: 0.9, delay: 0.35 + k * 0.09, ease: [0.22, 1, 0.36, 1] }}>{w}&nbsp;</motion.span>
              </span>
            ))}
            <br />
            {'Bhakt Niwas Hotel & Rooms'.split(' ').map((w, k) => (
              <span key={k} className="inline-block overflow-hidden pb-1 align-bottom">
                <motion.span className="gold-text inline-block" initial={{ y: '115%' }} animate={{ y: 0 }} transition={{ duration: 0.9, delay: 0.8 + k * 0.1, ease: [0.22, 1, 0.36, 1] }}>{w}&nbsp;</motion.span>
              </span>
            ))}
          </h1>
          <motion.p variants={item} className="mt-5 max-w-xl text-lg text-white/90 sm:text-xl [text-shadow:0_2px_12px_#000a]">
            Clean, comfortable AC and non-AC rooms run by Shri Gajanan Maharaj Sansthan, for pilgrims and families visiting the Jyotirlinga.
          </motion.p>
          <motion.div variants={item} className="mt-7 flex flex-wrap items-center gap-4">
            <Magnetic><button type="button" onClick={() => openDrawer()} className="btn shimmer">Book your stay</button></Magnetic>
            <a href={waLink()} target="_blank" rel="noopener noreferrer" className="btn btn-ghost"><WhatsAppIcon online className="mr-2" /> WhatsApp us · Online</a>
            <span className="hidden text-sm text-marigold sm:inline">Rooms from <b className="font-display text-xl">₹1,550</b> / night</span>
          </motion.div>
          <motion.div variants={item} className="mt-8"><HeroSearch /></motion.div>
        </motion.div>
      </motion.div>

      {/* carousel controls */}
      <div className="absolute inset-x-0 bottom-0 z-10 hidden pb-8 sm:block">
        <div className="wrap flex flex-wrap items-end justify-between gap-5">
          <div aria-live="off" className="min-w-0">
            <AnimatePresence mode="wait">
              <motion.div key={slide.id} initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} transition={{ duration: 0.45 }}>
                <p className="text-xs tracking-[0.25em] text-marigold uppercase">{pad(i + 1)} · {slide.sub}</p>
                <p className="font-display text-2xl sm:text-3xl">{slide.title}</p>
                <Link to={slide.to} className="mt-1 inline-block text-sm underline decoration-marigold underline-offset-4 hover:text-marigold">{slide.cta} →</Link>
              </motion.div>
            </AnimatePresence>
          </div>

          <div className="flex items-center gap-4 sm:mr-48">
            <ol className="hidden items-center gap-2 md:flex" aria-label="Choose slide">
              {SLIDES.map((s, k) => (
                <li key={s.id}>
                  <button type="button" onClick={() => setI(k)} aria-label={`Show slide ${k + 1}: ${s.title}`} aria-current={k === i} className="grid h-6 w-10 cursor-pointer place-items-center">
                    <span className="relative block h-1 w-full overflow-hidden rounded bg-white/30">
                      {k === i && (
                        <span key={i} onAnimationEnd={() => go(1)} className="progress-bar absolute inset-0 block rounded bg-marigold"
                          style={{ '--dur': `${DUR}s`, animationPlayState: paused ? 'paused' : 'running' }} />
                      )}
                      {k < i && <span className="absolute inset-0 rounded bg-white/70" />}
                    </span>
                  </button>
                </li>
              ))}
            </ol>
            <span className="hidden font-display text-lg tabular-nums sm:inline md:hidden">{pad(i + 1)}<span className="text-white/50"> / {pad(n)}</span></span>
            <div className="flex gap-2">
              {[[-1, '‹', 'Previous slide'], [1, '›', 'Next slide']].map(([d, ch, l]) => (
                <motion.button key={l} whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }} type="button" aria-label={l} onClick={() => go(d)}
                  className="grid h-11 w-11 cursor-pointer place-items-center rounded-full border border-white/40 bg-night-deep/40 text-2xl backdrop-blur hover:border-marigold hover:text-marigold">{ch}</motion.button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

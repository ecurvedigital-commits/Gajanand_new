import { useCallback, useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import Seo, { breadcrumbSchema } from '../lib/seo'
import PageHero from '../components/PageHero'
import Reveal from '../components/Reveal'
import { GALLERY, SITE } from '../data/site'

const crumbs = [{ name: 'Home', path: '/' }, { name: 'Gallery', path: '/gallery/' }]
const CATS = ['All', ...new Set(GALLERY.map((g) => g.cat))]

export default function Gallery() {
  const [cat, setCat] = useState('All')
  const [sel, setSel] = useState(null)
  const list = cat === 'All' ? GALLERY : GALLERY.filter((g) => g.cat === cat)
  const move = useCallback((d) => setSel((s) => (s === null ? s : (s + d + list.length) % list.length)), [list.length])

  useEffect(() => {
    if (sel === null) return
    const k = (e) => (e.key === 'Escape' ? setSel(null) : e.key === 'ArrowRight' ? move(1) : e.key === 'ArrowLeft' ? move(-1) : null)
    window.addEventListener('keydown', k)
    return () => window.removeEventListener('keydown', k)
  }, [sel, move])

  return (
    <>
      <Seo
        title="Photo Gallery | Shri Gajanan Maharaj Sansthan Omkareshwar"
        description="Photos of rooms, temple, gardens and Narmada surroundings at Shri Gajanan Maharaj Sansthan Omkareshwar Bhakt Niwas."
        path="/gallery/"
        schema={[{ '@type': 'ImageGallery', name: 'Bhakt Niwas Omkareshwar gallery', url: SITE.url + '/gallery/' }, breadcrumbSchema(crumbs)]}
      />
      <PageHero crumbs={crumbs} eyebrow="Our memories" title="Photo gallery" text="Rooms, premises and the peaceful surroundings of the Sansthan at Omkareshwar." image="/img/omkareshwar.webp" />
      <section className="section">
        <div className="wrap">
          <div className="mb-8 flex flex-wrap gap-2" role="group" aria-label="Filter photos">
            {CATS.map((c) => (
              <button key={c} type="button" onClick={() => setCat(c)} aria-pressed={cat === c}
                className={`relative cursor-pointer rounded-full px-5 py-2 font-semibold ${cat === c ? 'text-night' : 'bg-white'}`}>
                {cat === c && <motion.span layoutId="gal-pill" className="absolute inset-0 rounded-full bg-marigold" />}
                <span className="relative">{c}</span>
              </button>
            ))}
          </div>
          <motion.ul layout className="columns-1 gap-4 sm:columns-2 lg:columns-3">
            <AnimatePresence mode="popLayout">
              {list.map((g, i) => (
                <motion.li layout key={g.src} initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.9 }} transition={{ duration: 0.4 }} className="mb-4 break-inside-avoid">
                  <button type="button" onClick={() => setSel(i)} className="group block w-full cursor-zoom-in overflow-hidden rounded-2xl" aria-label={`Open photo: ${g.alt}`}>
                    <img src={g.src} alt={g.alt} width={g.w} height={g.h} loading="lazy" className="w-full object-cover transition-transform duration-500 group-hover:scale-110" />
                  </button>
                  <p className="mt-2 px-1 text-sm">{g.caption}</p>
                </motion.li>
              ))}
            </AnimatePresence>
          </motion.ul>
        </div>
      </section>

      <AnimatePresence>
        {sel !== null && list[sel] && (
          <motion.div role="dialog" aria-modal="true" aria-label="Photo viewer" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="fixed inset-0 z-[60] grid place-items-center bg-black/90 p-4" onClick={() => setSel(null)}>
            <motion.img key={list[sel].src} initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} src={list[sel].src} alt={list[sel].alt}
              className="max-h-[85vh] max-w-full rounded-2xl object-contain" onClick={(e) => e.stopPropagation()} />
            <p className="absolute bottom-6 max-w-xl px-4 text-center text-white">{list[sel].caption || list[sel].alt}</p>
            <button aria-label="Close" className="absolute top-5 right-6 cursor-pointer text-4xl text-white" onClick={() => setSel(null)}>×</button>
            <button aria-label="Previous photo" className="absolute left-4 cursor-pointer text-5xl text-white" onClick={(e) => { e.stopPropagation(); move(-1) }}>‹</button>
            <button aria-label="Next photo" className="absolute right-4 cursor-pointer text-5xl text-white" onClick={(e) => { e.stopPropagation(); move(1) }}>›</button>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}

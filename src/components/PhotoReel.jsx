import { Link } from 'react-router-dom'
import Reveal from './Reveal'
import { GALLERY } from '../data/site'

/** Two endless photo rows moving in opposite directions. Pauses on hover. */
export default function PhotoReel() {
  const a = GALLERY.slice(0, 8)
  const b = GALLERY.slice(8, 16).concat(GALLERY.slice(0, 2))
  const row = (list, cls) => (
    <div className="fade-edges overflow-hidden">
      <div className={`flex w-max gap-4 ${cls}`}>
        {[...list, ...list].map((g, i) => (
          <Link key={i} to="/gallery/" tabIndex={i >= list.length ? -1 : 0} aria-hidden={i >= list.length} className="group relative block shrink-0 overflow-hidden rounded-2xl">
            <img src={g.src} alt={i >= list.length ? '' : g.alt} width={g.w} height={g.h} loading="lazy" decoding="async"
              className="h-44 w-auto object-cover transition-transform duration-700 group-hover:scale-110 sm:h-60" />
            <span className="absolute inset-0 bg-night/0 transition-colors group-hover:bg-night/25" />
          </Link>
        ))}
      </div>
    </div>
  )
  return (
    <section className="section overflow-hidden !px-0 bg-night-deep text-white" aria-labelledby="reel-h">
      <div className="wrap">
        <Reveal as="h2" id="reel-h" className="h2 !text-white">Glimpses of Bhakt Niwas</Reveal>
        <Reveal as="p" className="sub text-white/75">Temple, lake, ghats and rooms: a look at what waits for you at Omkareshwar.</Reveal>
      </div>
      <div className="grid gap-4">{row(a, 'marquee')}{row(b, 'marquee-rev')}</div>
      <Reveal className="wrap mt-10 text-center"><Link to="/gallery/" className="btn">Open the full gallery</Link></Reveal>
    </section>
  )
}

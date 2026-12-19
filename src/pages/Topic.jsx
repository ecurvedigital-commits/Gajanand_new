import { Link } from 'react-router-dom'
import Seo, { breadcrumbSchema, faqSchema, hotelSchema } from '../lib/seo'
import PageHero from '../components/PageHero'
import Reveal from '../components/Reveal'
import FAQ from '../components/FAQ'
import CtaBand from '../components/CtaBand'
import RoomCard from '../components/RoomCard'
import { ROOMS, SITE } from '../data/site'
import { TOPIC_PAGES } from '../data/pages'

const RELATED = [
  ['/room/', 'All rooms and tariff'],
  ['/omkareshwar-travel-guide/', 'Omkareshwar travel guide'],
  ['/omkareshwar-yatra-plan-2-days/', '2 day yatra plan'],
  ['/omkareshwar-jyotirlinga-darshan-timing/', 'Darshan timing and aarti'],
  ['/family-stay-omkareshwar/', 'Family stay'],
  ['/omkareshwar-bhakt-niwas-booking/', 'How to book'],
  ['/hotel-near-omkareshwar-temple/', 'Hotel near the temple'],
]

/** One keyword landing page, driven by src/data/pages.js. */
export default function Topic({ slug }) {
  const p = TOPIC_PAGES[slug]
  const path = `/${slug}/`
  const crumbs = [{ name: 'Home', path: '/' }, { name: p.h1, path }]
  const rooms = p.rooms === 'family' ? ROOMS.filter((r) => r.cap >= 5) : p.rooms ? ROOMS.slice(0, 4) : []
  const d = SITE.distances
  return (
    <>
      <Seo title={p.title} description={p.description} path={path}
        schema={[hotelSchema(), faqSchema(p.faqs), breadcrumbSchema(crumbs)]} />
      <PageHero crumbs={crumbs} eyebrow={p.eyebrow} title={p.h1} text={p.lead} image="/img/omkareshwar.webp" />
      <section className="section">
        <div className="wrap max-w-[820px]">
          {p.distances && (d.jyotirlinga || d.mamleshwar) && (
            <Reveal as="ul" className="mb-8 grid gap-2">
              {d.jyotirlinga && <li>🛕 Omkareshwar Jyotirlinga temple: {d.jyotirlinga}</li>}
              {d.mamleshwar && <li>🛕 Mamleshwar temple: {d.mamleshwar}</li>}
            </Reveal>
          )}
          {p.sections.map(([h, paras]) => (
            <Reveal key={h} className="mb-8">
              <h2 className="text-2xl text-night">{h}</h2>
              {paras.map((t) => <p key={t.slice(0, 24)} className="mt-2">{t}</p>)}
            </Reveal>
          ))}
        </div>
      </section>
      {rooms.length > 0 && (
        <section className="section !pt-0">
          <div className="wrap">
            <Reveal as="h2" className="h2 mb-8">Rooms you can book</Reveal>
            <div className="grid grid-cols-[repeat(auto-fill,minmax(255px,1fr))] gap-7">
              {rooms.map((r, i) => <RoomCard key={r.slug} room={r} index={i} />)}
            </div>
            <p className="mt-8 text-center"><Link to="/room/" className="btn btn-ghost-dark">Compare all rooms</Link></p>
          </div>
        </section>
      )}
      <section className="section !pt-0">
        <div className="wrap max-w-[820px]">
          <Reveal as="h2" className="h2 mb-8">FAQs</Reveal>
          <FAQ items={p.faqs} />
          <Reveal as="h2" className="mt-12 mb-4 text-2xl text-night">More for your yatra</Reveal>
          <ul className="grid gap-2 sm:grid-cols-2">
            {RELATED.filter(([to]) => to !== path).map(([to, l]) => <li key={to}><Link to={to} className="text-kumkum underline">{l}</Link></li>)}
          </ul>
        </div>
      </section>
      <CtaBand title="Send your booking enquiry" />
    </>
  )
}

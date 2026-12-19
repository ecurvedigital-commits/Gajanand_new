import Seo, { breadcrumbSchema, faqSchema, hotelSchema } from '../lib/seo'
import PageHero from '../components/PageHero'
import Reveal from '../components/Reveal'
import CountUp from '../components/CountUp'
import FAQ from '../components/FAQ'
import CtaBand from '../components/CtaBand'
import { FAQS, SITE } from '../data/site'

const crumbs = [{ name: 'Home', path: '/' }, { name: 'Omkareshwar Travel Guide', path: '/omkareshwar-travel-guide/' }]
const STEPS = [
  ['By road', 'Omkareshwar is roughly 80 km from Indore, usually a 2 to 3 hour drive. Our Bhakt Niwas is on Mamleshwar Rd, Brahmapuri, and has safe parking.'],
  ['By train', 'The nearest railway station is Omkareshwar Road at Mortakka, about 12 km away. Check current train services before you travel, then continue by road.'],
  ['To the temple', 'The Jyotirlinga stands on Mandhata island in the Narmada. Pilgrims cross by footbridge or boat. Mamleshwar temple is on the south bank.'],
  ['Parikrama', 'Many pilgrims walk the parikrama around the island, about 7 km. Start early, carry water and wear comfortable footwear.'],
]

export default function Guide() {
  const faqs = FAQS.slice(0, 4)
  return (
    <>
      <Seo
        title="Omkareshwar Travel Guide | How to Reach, Darshan & Where to Stay"
        description="Plan your Omkareshwar Jyotirlinga yatra: distance from Indore, nearest railway station, how to reach the temple, parikrama and where to stay at Bhakt Niwas."
        path="/omkareshwar-travel-guide/"
        schema={[{ '@type': 'Article', headline: 'Omkareshwar travel guide', dateModified: SITE.lastmod, author: { '@type': 'Organization', name: SITE.name }, mainEntityOfPage: SITE.url + '/omkareshwar-travel-guide/' }, faqSchema(faqs), hotelSchema(), breadcrumbSchema(crumbs)]}
      />
      <PageHero crumbs={crumbs} eyebrow="Yatra planner" title="Omkareshwar travel guide" text="How to reach Omkareshwar, what to expect at darshan and where to rest afterwards." image="/img/omkareshwar.webp" />
      <section className="section">
        <div className="wrap">
          <ul className="mb-14 grid grid-cols-[repeat(auto-fit,minmax(200px,1fr))] gap-5">
            {[[80, 'km from Indore'], [12, 'km from Omkareshwar Road station'], [7, 'km parikrama']].map(([n, t], i) => (
              <Reveal as="li" key={t} delay={i * 0.1} className="rounded-3xl bg-white p-6 text-center shadow-sm">
                <b className="block font-display text-5xl font-normal text-kumkum"><CountUp to={n} /></b>{t}
              </Reveal>
            ))}
          </ul>
          <div className="grid gap-6 md:grid-cols-2">
            {STEPS.map(([t, p], i) => (
              <Reveal key={t} delay={(i % 2) * 0.1} className="rounded-3xl border-l-4 border-saffron bg-white p-7 shadow-sm">
                <h2 className="text-2xl text-night">{t}</h2><p className="mt-2">{p}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
      <section className="pb-20">
        <div className="wrap max-w-[820px]">
          <Reveal as="h2" className="h2 mb-8">Common questions</Reveal>
          <FAQ items={faqs} />
        </div>
      </section>
      <CtaBand title="Stay close to the temple" text="AC and non-AC rooms with 24x7 check-in, parking and attached bathrooms." />
    </>
  )
}

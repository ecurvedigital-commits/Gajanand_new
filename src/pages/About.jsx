import { Link } from 'react-router-dom'
import Seo, { breadcrumbSchema, hotelSchema } from '../lib/seo'
import PageHero from '../components/PageHero'
import Reveal from '../components/Reveal'
import CtaBand from '../components/CtaBand'
import { SITE } from '../data/site'

const crumbs = [{ name: 'Home', path: '/' }, { name: 'About Us', path: '/about-us/' }]
const GROUPS = [
  ['🛏️', 'Accommodation', ['Well-furnished AC and non-AC rooms', 'Attached bathrooms with hot and cold water', 'Rooms for families and larger groups']],
  ['🙏', 'Spiritual setting', ['Run by Shri Gajanan Maharaj Sansthan', 'Close to Omkareshwar and Mamleshwar temples', 'A calm base on the banks of the Narmada']],
  ['🚗', 'Practical comforts', ['24x7 check-in and check-out', 'Vehicle parking and power backup', '24-hour security and free Wi-Fi in public areas']],
]

export default function About() {
  return (
    <>
      <Seo
        title="About Us | Shri Gajanan Maharaj Sansthan Bhakt Niwas Omkareshwar"
        description="Learn about Shri Gajanan Maharaj Sansthan and its Bhakt Niwas at Omkareshwar: a peaceful, affordable place for pilgrims to stay beside the Narmada."
        path="/about-us/"
        schema={[{ '@type': 'AboutPage', name: 'About Us', url: SITE.url + '/about-us/' }, hotelSchema(), breadcrumbSchema(crumbs)]}
      />
      <PageHero crumbs={crumbs} eyebrow="Our story" title="About Shri Gajanan Maharaj Sansthan" text="A spiritual institution devoted to the teachings of Saint Gajanan Maharaj, welcoming pilgrims at Omkareshwar." image="/img/about.webp" />
      <section className="section">
        <div className="wrap grid items-center gap-12 md:grid-cols-2">
          <div>
            <Reveal as="h2" className="h2">A sacred haven where spirituality meets serenity</Reveal>
            <Reveal as="p" className="mt-4">Shri Gajanan Maharaj Sansthan is a renowned spiritual and religious institution, dedicated to the worship and teachings of Saint Gajanan Maharaj, with its head temple in Shegaon. Thousands of devotees visit every day for blessings and spiritual solace.</Reveal>
            <Reveal as="p" className="mt-3">Beyond worship, the Sansthan is known for charitable and social work, and for its message of selfless service, devotion and spiritual growth.</Reveal>
            <Reveal as="p" className="mt-3">At Omkareshwar, our Bhakt Niwas gives devotees a quiet, well-kept place to rest on the banks of the holy Narmada, close to the Jyotirlinga.</Reveal>
          </div>
          <Reveal x={50} y={0}><img src="/img/temple.webp" alt="Sansthan temple at Omkareshwar" width="550" height="316" loading="lazy" className="w-full rounded-3xl shadow-[0_20px_50px_#10243a30]" /></Reveal>
        </div>
      </section>
      <section className="section bg-white !py-20">
        <div className="wrap">
          <Reveal as="h2" className="h2 mb-10">What you will find at Bhakt Niwas</Reveal>
          <div className="grid gap-6 md:grid-cols-3">
            {GROUPS.map(([ic, t, li], i) => (
              <Reveal key={t} delay={i * 0.1} className="rounded-3xl border-b-4 border-saffron bg-cream p-7">
                <span className="text-4xl" aria-hidden="true">{ic}</span>
                <h3 className="mt-2 mb-3 text-2xl">{t}</h3>
                <ul className="grid gap-1.5">{li.map((x) => <li key={x} className="flex gap-2"><span className="text-saffron">✦</span>{x}</li>)}</ul>
              </Reveal>
            ))}
          </div>
          <Reveal className="mt-10 flex flex-wrap justify-center gap-4">
            <Link to="/room/" className="btn">View rooms</Link>
            <Link to="/contact-us/" className="btn btn-ghost-dark">Contact us</Link>
          </Reveal>
        </div>
      </section>
      <CtaBand />
    </>
  )
}

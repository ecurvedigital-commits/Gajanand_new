import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import Seo, { hotelSchema, websiteSchema, faqSchema } from '../lib/seo'
import Reveal from '../components/Reveal'
import CountUp from '../components/CountUp'
import FAQ from '../components/FAQ'
import HeroCarousel from '../components/HeroCarousel'
import RoomCarousel from '../components/RoomCarousel'
import PhotoReel from '../components/PhotoReel'
import TrustStrip from '../components/TrustStrip'
import RoomFinder from '../components/RoomFinder'
import YatraTimeline from '../components/YatraTimeline'
import CtaBand from '../components/CtaBand'
import { useBooking } from '../context/Booking'
import { FACILITIES, FAQS, SITE, waLink } from '../data/site'
import WhatsAppIcon from '../components/WhatsAppIcon'

const STRIP = ['Har Har Mahadev', 'Narmade Har', 'Omkareshwar Jyotirlinga', 'Mamleshwar Darshan', 'Jai Gajanan Maharaj', 'Narmada Parikrama']
function Strip() {
  const row = [...STRIP, ...STRIP]
  return (
    <div className="overflow-hidden bg-kumkum py-3 font-semibold tracking-wide whitespace-nowrap text-white" aria-hidden="true">
      <div className="inline-block animate-flow">
        {[...row, ...row].map((t, i) => (
          <span key={i} className="mx-5"><span className="mr-11 text-marigold">✦</span>{t}</span>
        ))}
      </div>
    </div>
  )
}

export default function Home() {
  return (
    <>
      <Seo
        title="Shri Gajanan Maharaj Sansthan Omkareshwar | Bhakt Niwas Rooms"
        description="Shri Gajanan Maharaj Sansthan Omkareshwar Bhakt Niwas: clean AC and non-AC rooms near the Jyotirlinga on Mamleshwar Rd. 24x7 check-in. Book on WhatsApp."
        path="/"
        schema={[hotelSchema(), websiteSchema(), faqSchema(FAQS)]}
      />
      <HeroCarousel />
      <Strip />

      <TrustStrip />

      <section id="rooms" className="section">
        <div className="wrap">
          <Reveal as="h2" className="h2">Our Rooms</Reveal>
          <Reveal as="p" className="sub">Prices are per room per night. We confirm the final tariff on WhatsApp before you pay anything.</Reveal>
          <RoomCarousel />
          <Reveal className="mt-10 text-center"><Link to="/room/" className="btn btn-ghost-dark">Compare all rooms</Link></Reveal>
        </div>
      </section>

      <RoomFinder />

      <section id="why" className="section !pt-2">
        <div className="wrap">
          <Reveal as="h2" className="h2">Why Stay With Us</Reveal>
          <Reveal as="p" className="sub">Simple comforts, so your energy goes into darshan.</Reveal>
          <div className="grid grid-cols-[repeat(auto-fit,minmax(220px,1fr))] gap-5">
            {FACILITIES.map((f, i) => (
              <Reveal key={f.title} delay={(i % 4) * 0.07}>
                <motion.div whileHover={{ y: -8 }} className="h-full rounded-3xl border-b-4 border-saffron bg-white p-7 shadow-sm">
                  <motion.span whileHover={{ rotate: [0, -12, 12, 0], scale: 1.2 }} className="inline-block text-4xl" aria-hidden="true">{f.icon}</motion.span>
                  <h3 className="mt-2 mb-1 text-xl">{f.title}</h3>
                  <p>{f.text}</p>
                </motion.div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section id="about" className="section bg-white">
        <div className="wrap">
          <div className="grid items-center gap-12 md:grid-cols-2">
            <div>
              <Reveal as="h2" className="h2">Shri Gajanan Maharaj Sansthan</Reveal>
              <Reveal as="p" className="sub !mb-3">A sacred haven where spirituality meets serenity.</Reveal>
              <Reveal as="p">Shri Gajanan Maharaj Sansthan is a renowned spiritual institution devoted to the teachings of Saint Gajanan Maharaj, with a head temple in Shegaon. Its Bhakt Niwas at Omkareshwar offers devotees a quiet, well-kept place to stay beside the Narmada.</Reveal>
              <Reveal as="p" className="mt-3">The Sansthan is known for selfless service and for regular bhajans, kirtans and festivals, among them Prakatdin, the day Gajanan Maharaj is believed to have first appeared in Shegaon.</Reveal>
              <Reveal className="mt-6"><Link to="/about-us/" className="btn btn-ghost-dark">Read more about us</Link></Reveal>
            </div>
            <Reveal x={50} y={0} className="overflow-hidden rounded-3xl shadow-[0_20px_50px_#10243a30]">
              <motion.img whileHover={{ scale: 1.05 }} transition={{ duration: 0.6 }} src="/img/about.webp" alt="Shri Gajanan Maharaj Sansthan at Omkareshwar" width="640" height="440" loading="lazy" className="h-[420px] w-full object-cover max-md:h-72" />
            </Reveal>
          </div>
          <div className="mt-12 grid grid-cols-3 gap-3.5 max-sm:grid-cols-2">
            {[['/img/lake.webp', 'Lake and temple at the Sansthan', 900, 676], ['/img/temple.webp', 'Sansthan temple', 550, 316], ['/img/omkareshwar.webp', 'Omkareshwar on the Narmada', 900, 658]].map(([s, a, w, h], i) => (
              <Reveal key={s} delay={i * 0.1} className={`overflow-hidden rounded-2xl ${i === 2 ? 'max-sm:hidden' : ''}`}>
                <img src={s} alt={a} width={w} height={h} loading="lazy" className="h-56 w-full object-cover transition-transform duration-500 hover:scale-110" />
              </Reveal>
            ))}
          </div>
          <Reveal className="mt-6 text-center"><Link to="/gallery/" className="btn">See full gallery</Link></Reveal>
        </div>
      </section>

      <YatraTimeline />

      <PhotoReel />

      <section id="darshan" className="section overflow-hidden bg-linear-to-br from-river to-night text-white">
        <span aria-hidden="true" className="absolute -right-20 -bottom-24 animate-spin-slow font-display text-[22rem] leading-none text-white/5">ॐ</span>
        <div className="wrap relative">
          <Reveal as="h2" className="h2 !text-white">Distance from Omkareshwar Temple</Reveal>
          <Reveal as="p" className="sub">The Jyotirlinga stands on Mandhata island in the Narmada. Reach it by footbridge or boat, and visit Mamleshwar on the south bank.</Reveal>
          <ul className="grid grid-cols-[repeat(auto-fit,minmax(220px,1fr))] gap-5">
            {[[80, 'From Indore by road, about 2 to 3 hours.'], [12, 'From Omkareshwar Road station, Mortakka. Check current trains.'], [7, 'Approximate length of the parikrama around the island.']].map(([n, t], i) => (
              <Reveal as="li" key={n} delay={i * 0.12} className="rounded-3xl border border-white/20 bg-white/5 p-6 backdrop-blur-sm">
                <b className="block font-display text-4xl font-normal text-marigold"><CountUp to={n} /> km</b>
                {t}
              </Reveal>
            ))}
          </ul>
          {(SITE.distances.jyotirlinga || SITE.distances.mamleshwar) && (
            <ul className="mt-6 grid gap-1 text-lg">
              {SITE.distances.jyotirlinga && <li>Omkareshwar Jyotirlinga temple from Bhakt Niwas: <b>{SITE.distances.jyotirlinga}</b></li>}
              {SITE.distances.mamleshwar && <li>Mamleshwar temple from Bhakt Niwas: <b>{SITE.distances.mamleshwar}</b></li>}
            </ul>
          )}
          <Reveal className="mt-8"><Link to="/omkareshwar-travel-guide/" className="btn">Read the travel guide</Link></Reveal>
        </div>
      </section>

      <section id="faq" className="section">
        <div className="wrap max-w-[820px]">
          <Reveal as="h2" className="h2 mb-8">FAQs</Reveal>
          <FAQ items={FAQS} />
        </div>
      </section>

      <CtaBand />

      <section id="contact" className="section bg-white">
        <div className="wrap grid gap-10 md:grid-cols-[1fr_1.2fr]">
          <div>
            <Reveal as="h2" className="h2">Contact &amp; Location</Reveal>
            <Reveal as="address" className="mt-4 not-italic"><b>Bhakt Niwas</b><br />{SITE.address.street},<br />{SITE.address.locality}, {SITE.address.region} {SITE.address.postalCode}</Reveal>
            <Reveal as="p" className="mt-3 flex items-center gap-2"><WhatsAppIcon online className="text-[#1fa855]" /> Book and enquire on WhatsApp · Online now</Reveal>
            <Reveal className="mt-5"><a className="btn" href={waLink()} target="_blank" rel="noopener noreferrer"><WhatsAppIcon className="mr-2" /> Chat on WhatsApp</a></Reveal>
          </div>
          <Reveal x={40} y={0}>
            <iframe title="Map of Bhakt Niwas, Omkareshwar" loading="lazy" referrerPolicy="no-referrer-when-downgrade" src={SITE.mapEmbed} className="h-[340px] w-full rounded-3xl border-0" />
          </Reveal>
        </div>
      </section>
    </>
  )
}

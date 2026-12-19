import { Link, useParams } from 'react-router-dom'
import { motion } from 'framer-motion'
import Seo, { breadcrumbSchema, hotelSchema, roomSchema, faqSchema } from '../lib/seo'
import PageHero from '../components/PageHero'
import Reveal from '../components/Reveal'
import BookCard from '../components/BookCard'
import CtaBand from '../components/CtaBand'
import RoomCard from '../components/RoomCard'
import FAQ from '../components/FAQ'
import NotFound from './NotFound'
import { ROOMS, ROOM_FEATURES, FAQS, money } from '../data/site'

export default function RoomDetail() {
  const { slug } = useParams()
  const idx = ROOMS.findIndex((r) => r.slug === slug)
  if (idx < 0) return <NotFound />
  const room = ROOMS[idx]
  const others = ROOMS.filter((r) => r.slug !== slug).slice(0, 4)
  const path = `/room/${room.slug}/`
  const crumbs = [{ name: 'Home', path: '/' }, { name: 'Rooms', path: '/room/' }, { name: room.name, path }]
  const faqs = [
    { q: `What is the price of the ${room.name}?`, a: `The ${room.name} is ${money(room.price)} per night per room. We confirm the final tariff on WhatsApp before you pay.` },
    { q: 'What are the check-in and check-out times?', a: 'We offer 24x7 check-in and check-out, so late arrivals are welcome.' },
    ...FAQS.slice(4, 5),
  ]

  return (
    <>
      <Seo
        title={`${room.name} in Omkareshwar | ${money(room.price)} per night`}
        description={`${room.name} at Bhakt Niwas, Omkareshwar. Sleeps ${room.sleeps.toLowerCase()}, attached bathroom, parking and 24x7 check-in. ${money(room.price)} per night. Book on WhatsApp.`}
        path={path} image={room.img}
        schema={[hotelSchema(), roomSchema(room), faqSchema(faqs), breadcrumbSchema(crumbs)]}
      />
      <PageHero crumbs={crumbs} eyebrow={room.note} title={`${room.name} in Omkareshwar`} text={room.blurb} image={room.img} />

      <section className="section">
        <div className="wrap grid items-start gap-12 lg:grid-cols-[1.2fr_1fr]">
          <Reveal x={-40} y={0} className="overflow-hidden rounded-3xl shadow-[0_20px_50px_#10243a30]">
            <motion.img whileHover={{ scale: 1.04 }} transition={{ duration: 0.7 }} src={room.img} alt={`${room.name} at Bhakt Niwas, Omkareshwar`} width={room.w} height={room.h} className="w-full object-cover" />
          </Reveal>
          <BookCard room={room} />
        </div>
        <div className="wrap mt-12 max-w-[820px] lg:ml-[max(4%,calc((100%-1140px)/2))] lg:mr-auto">
          <Reveal as="h2" className="h2">About this room</Reveal>
          <Reveal as="p" className="mt-3 text-lg">{room.blurb} It sleeps {room.sleeps.toLowerCase()} and is a short ride from the Omkareshwar and Mamleshwar temples.</Reveal>
          <Reveal as="ul" className="mt-5 grid gap-2 sm:grid-cols-2">
            {[room.note, `Sleeps ${room.sleeps}`, ...ROOM_FEATURES].map((f) => <li key={f} className="flex gap-2"><span className="text-saffron">✦</span>{f}</li>)}
          </Reveal>
        </div>
      </section>

      <section className="section">
        <div className="wrap max-w-[820px]">
          <Reveal as="h2" className="h2 mb-8">Good to know</Reveal>
          <FAQ items={faqs} />
        </div>
      </section>

      <section className="section !pt-0">
        <div className="wrap">
          <Reveal as="h2" className="h2 mb-8">Other rooms you may like</Reveal>
          <div className="grid grid-cols-[repeat(auto-fill,minmax(255px,1fr))] gap-7">
            {others.map((r, i) => <RoomCard key={r.slug} room={r} index={i} />)}
          </div>
          <p className="mt-8 text-center"><Link to="/room/" className="btn btn-ghost-dark">All rooms</Link></p>
        </div>
      </section>
      <CtaBand title={`Book the ${room.name} today`} />
    </>
  )
}

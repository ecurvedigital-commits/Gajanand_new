import { Link } from 'react-router-dom'
import Seo, { breadcrumbSchema, hotelSchema, roomListSchema } from '../lib/seo'
import PageHero from '../components/PageHero'
import Reveal from '../components/Reveal'
import RoomCard from '../components/RoomCard'
import RoomFinder from '../components/RoomFinder'
import CtaBand from '../components/CtaBand'
import { ROOMS, ROOM_FEATURES } from '../data/site'

const crumbs = [{ name: 'Home', path: '/' }, { name: 'Rooms', path: '/room/' }]

export default function Rooms() {
  return (
    <>
      <Seo
        title="Hotel Rooms in Omkareshwar | AC, Deluxe & Family Rooms"
        description="Compare AC, deluxe, super deluxe and family rooms at Bhakt Niwas, Omkareshwar. Rooms from ₹1,350 a night with attached bath, parking and 24x7 check-in. Book on WhatsApp."
        path="/room/"
        schema={[hotelSchema(), roomListSchema(), breadcrumbSchema(crumbs)]}
      />
      <PageHero
        crumbs={crumbs} eyebrow="Rooms & tariff" title="Find your perfect room in Omkareshwar"
        text="From a single-bed AC room to a family room for large groups, every room has an attached bathroom and 24x7 check-in. Non-AC rooms start from about ₹1,350 a night."
        image="/img/lake.webp"
      />
      <section className="section">
        <div className="wrap">
          <div className="grid grid-cols-[repeat(auto-fill,minmax(255px,1fr))] gap-7">
            {ROOMS.map((r, i) => <RoomCard key={r.slug} room={r} index={i} />)}
          </div>
          <Reveal className="mt-14 rounded-3xl bg-white p-8 shadow-sm">
            <h2 className="text-3xl text-night">Included with every room</h2>
            <ul className="mt-4 grid gap-2 sm:grid-cols-2">
              {ROOM_FEATURES.map((f) => <li key={f} className="flex gap-2"><span className="text-saffron">✦</span>{f}</li>)}
            </ul>
            <p className="mt-5">Prices are per room per night and may change in festival season. We always confirm the final tariff on WhatsApp before you pay. <Link to="/contact-us/" className="font-bold text-kumkum underline">Contact us</Link> for non-AC rooms and group stays.</p>
          </Reveal>
        </div>
      </section>
      <RoomFinder />
      <CtaBand />
    </>
  )
}

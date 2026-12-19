import { Link } from 'react-router-dom'
import Reveal from './Reveal'
import Tilt from './Tilt'
import { useBooking } from '../context/Booking'
import { money } from '../data/site'

export default function RoomCard({ room, index = 0 }) {
  const { nights, b, openDrawer } = useBooking()
  const need = Math.max(1, Math.ceil(b.guests / room.cap))
  return (
    <Reveal as="article" delay={(index % 4) * 0.08} className="[perspective:900px]">
      <Tilt className="group flex h-full flex-col overflow-hidden rounded-3xl bg-white shadow-[0_14px_36px_#10243a1c] transition-shadow hover:shadow-[0_24px_46px_#10243a38]">
        <Link to={`/room/${room.slug}/`} className="relative block overflow-hidden" aria-label={`View ${room.name}`}>
          <img src={room.img} alt={`${room.name} at Bhakt Niwas, Omkareshwar`} width={room.w} height={room.h} loading="lazy" decoding="async"
            className="h-52 w-full object-cover transition-transform duration-700 group-hover:scale-110" />
          <span className="absolute top-3 left-3 rounded-full bg-night/80 px-3 py-1 text-xs font-semibold text-white backdrop-blur">{room.ac ? '❄️ AC' : 'Non-AC'}</span>
          <span className="absolute right-3 bottom-3 rounded-full bg-white/90 px-3 py-1 text-xs font-semibold">👥 {room.sleeps}</span>
        </Link>
        <div className="flex flex-1 flex-col gap-1 px-6 pt-5 pb-6">
          <h3 className="text-xl"><Link to={`/room/${room.slug}/`}>{room.name}</Link></h3>
          <span className="text-sm text-slate-500">{room.note}</span>
          <p className="mt-1 font-display text-3xl text-kumkum">{money(room.price)} <small className="font-sans text-sm text-ink">/ night</small></p>
          {nights > 0 && <p className="text-sm text-slate-600">≈ <b>{money(room.price * nights * need)}</b> for {nights} night{nights > 1 ? 's' : ''}{need > 1 ? ` (${need} rooms)` : ''}</p>}
          <div className="mt-auto grid grid-cols-[1fr_auto] gap-2 pt-3">
            <button type="button" onClick={() => openDrawer({ room: room.slug, step: 0 })} className="btn !py-2.5">Book now</button>
            <Link to={`/room/${room.slug}/`} className="btn btn-ghost-dark !px-4 !py-2.5" aria-label={`Details of ${room.name}`}>Details</Link>
          </div>
        </div>
      </Tilt>
    </Reveal>
  )
}

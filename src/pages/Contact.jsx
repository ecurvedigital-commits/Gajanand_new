import Seo, { breadcrumbSchema, hotelSchema } from '../lib/seo'
import PageHero from '../components/PageHero'
import Reveal from '../components/Reveal'
import CtaBand from '../components/CtaBand'
import { SITE, waLink } from '../data/site'

const crumbs = [{ name: 'Home', path: '/' }, { name: 'Contact Us', path: '/contact-us/' }]

export default function Contact() {
  return (
    <>
      <Seo
        title="Contact Us & Location | Hotel Booking in Omkareshwar"
        description="Call, WhatsApp or visit Bhakt Niwas on Mamleshwar Rd, Brahmapuri, Omkareshwar 450554. Book a room for your Omkareshwar darshan."
        path="/contact-us/"
        schema={[{ '@type': 'ContactPage', name: 'Contact Us', url: SITE.url + '/contact-us/' }, hotelSchema(), breadcrumbSchema(crumbs)]}
      />
      <PageHero crumbs={crumbs} eyebrow="Get in touch" title="Contact Bhakt Niwas, Omkareshwar" text="Questions about rooms, dates or reaching us? Call or message on WhatsApp, we reply quickly." image="/img/lake.webp" />
      <section className="section">
        <div className="wrap grid gap-10 md:grid-cols-[1fr_1.2fr]">
          <div className="grid content-start gap-5">
            {[
              ['📍', 'Address', <address key="a" className="not-italic">Bhakt Niwas, {SITE.address.street},<br />{SITE.address.locality}, {SITE.address.region} {SITE.address.postalCode}</address>],
              ['📞', 'Phone', <span key="p"><a href={`tel:${SITE.phone}`} className="font-bold">{SITE.phoneDisplay}</a><br /><a href={`tel:${SITE.phone2}`} className="font-bold">{SITE.phone2Display}</a></span>],
              ['💬', 'WhatsApp', <a key="w" href={waLink()} target="_blank" rel="noopener noreferrer" className="font-bold text-kumkum underline">Chat with us now</a>],
              ['🕐', 'Hours', 'Open 24x7, check-in and check-out at any time.'],
            ].map(([ic, t, body], i) => (
              <Reveal key={t} delay={i * 0.08} className="flex gap-4 rounded-2xl bg-white p-5 shadow-sm">
                <span className="text-3xl" aria-hidden="true">{ic}</span>
                <div><h2 className="font-sans text-lg font-bold">{t}</h2>{body}</div>
              </Reveal>
            ))}
          </div>
          <Reveal x={40} y={0}>
            <iframe title="Map of Bhakt Niwas, Omkareshwar" loading="lazy" referrerPolicy="no-referrer-when-downgrade" src={SITE.mapEmbed} className="h-full min-h-[380px] w-full rounded-3xl border-0" />
          </Reveal>
        </div>
      </section>
      <CtaBand title="Send your booking enquiry" />
    </>
  )
}

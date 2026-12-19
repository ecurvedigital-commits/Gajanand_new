import Seo, { breadcrumbSchema } from '../lib/seo'
import PageHero from '../components/PageHero'
import Reveal from '../components/Reveal'
import { SITE } from '../data/site'

function Doc({ crumbs, title, seoTitle, description, path, sections }) {
  return (
    <>
      <Seo title={seoTitle} description={description} path={path} schema={[breadcrumbSchema(crumbs)]} />
      <PageHero crumbs={crumbs} title={title} />
      <section className="section">
        <div className="wrap max-w-[820px]">
          {sections.map(([h, p]) => (
            <Reveal key={h} className="mb-8"><h2 className="text-2xl text-night">{h}</h2><p className="mt-2">{p}</p></Reveal>
          ))}
          <p className="text-sm text-slate-500">Questions? Call {SITE.phoneDisplay}. Last updated {SITE.lastmod}.</p>
        </div>
      </section>
    </>
  )
}

// NOTE: summary text, please have the Sansthan review and approve the final wording.
export function Privacy() {
  const crumbs = [{ name: 'Home', path: '/' }, { name: 'Privacy Policy', path: '/privacy-policy/' }]
  return <Doc crumbs={crumbs} title="Privacy Policy" path="/privacy-policy/"
    seoTitle="Privacy Policy | Shri Gajanan Maharaj Sansthan Bhakt Niwas Omkareshwar"
    description="How Bhakt Niwas, Omkareshwar collects, uses and protects guest information for room bookings and enquiries."
    sections={[
      ['Information we collect', 'When you enquire or book, we may receive your name, phone number, travel dates and number of guests, usually through WhatsApp or a phone call.'],
      ['How we use it', 'We use this information only to confirm availability, quote the tariff, manage your stay and reply to your questions.'],
      ['Sharing', 'We do not sell your information. It is shared only where the law requires it, or with staff who need it to serve you.'],
      ['Third-party services', 'This website uses an embedded Google Map, and enquiries open in WhatsApp. These services have their own privacy policies.'],
      ['Your choices', 'You can ask us to correct or delete your enquiry details at any time by calling or messaging us.'],
    ]} />
}

export function Terms() {
  const crumbs = [{ name: 'Home', path: '/' }, { name: 'Terms and Conditions', path: '/terms-and-conditions/' }]
  return <Doc crumbs={crumbs} title="Terms and Conditions" path="/terms-and-conditions/"
    seoTitle="Terms and Conditions | Bhakt Niwas Room Booking Omkareshwar"
    description="Terms for room reservations at Shri Gajanan Maharaj Sansthan Bhakt Niwas, Omkareshwar: booking, check-in, payment and conduct."
    sections={[
      ['Bookings', 'A room is confirmed only after we confirm availability and the final tariff with you on WhatsApp or by phone.'],
      ['Tariff', 'Prices shown on the website are per room per night and may change during festivals and peak season.'],
      ['Check-in and check-out', 'We offer 24x7 check-in and check-out. Please carry a valid photo ID for every guest.'],
      ['Conduct', 'Bhakt Niwas is a religious institution. Guests are asked to keep the premises clean and peaceful and to respect the sanctity of the place.'],
      ['Liability', 'Please look after your belongings. The Sansthan is not responsible for items lost or left unattended.'],
    ]} />
}

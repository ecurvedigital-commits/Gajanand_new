import { Head } from 'vite-react-ssg'
import { SITE, ROOMS, FACILITIES } from '../data/site'

const abs = (p) => (p.startsWith('http') ? p : SITE.url + p)

/** Per-page <head>: title, description, canonical, Open Graph, Twitter and JSON-LD. */
export default function Seo({ title, description, path = '/', image, schema = [], noindex = false, keywords }) {
  const url = abs(path)
  const img = abs(image || SITE.ogImage)
  const graph = schema.filter(Boolean)
  return (
    <Head>
      <title>{title}</title>
      <meta name="description" content={description} />
      <meta
        name="robots"
        content={noindex ? 'noindex, follow' : 'index, follow, max-image-preview:large, max-snippet:-1'}
      />
      <link rel="canonical" href={url} />
      <meta name="keywords" content={keywords ? `${keywords}, ${SITE.keywords}` : SITE.keywords} />
      <meta name="author" content={SITE.brand} />
      <meta name="publisher" content={SITE.brand} />
      <meta name="copyright" content={SITE.brand} />
      <meta name="application-name" content={SITE.brand} />
      <meta name="apple-mobile-web-app-title" content={SITE.short} />
      <meta name="language" content="English" />
      <meta http-equiv="content-language" content="en-IN" />
      <meta name="rating" content="general" />
      <meta name="distribution" content="global" />
      <meta name="revisit-after" content="7 days" />
      <meta name="googlebot" content="index, follow, max-image-preview:large, max-snippet:-1" />
      <meta name="bingbot" content="index, follow" />
      <meta name="format-detection" content="telephone=yes" />
      <meta name="theme-color" content="#10243a" />
      <meta name="geo.region" content="IN-MP" />
      <meta name="geo.placename" content="Omkareshwar, Madhya Pradesh" />
      <meta name="geo.position" content={`${SITE.geo.lat};${SITE.geo.lng}`} />
      <meta name="ICBM" content={`${SITE.geo.lat}, ${SITE.geo.lng}`} />
      <link rel="alternate" hreflang="en-IN" href={url} />
      <link rel="alternate" hreflang="x-default" href={url} />

      <meta property="og:locale" content="en_IN" />
      <meta property="og:type" content="website" />
      <meta property="og:site_name" content={SITE.brand} />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:url" content={url} />
      <meta property="og:image" content={img} />
      <meta property="og:image:alt" content={title} />
      <meta property="og:updated_time" content={SITE.lastmod} />
      {!image && <meta property="og:image:width" content="1200" />}
      {!image && <meta property="og:image:height" content="630" />}

      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={img} />
      <meta name="twitter:image:alt" content={title} />

      {graph.length > 0 && (
        <script type="application/ld+json">
          {JSON.stringify({ '@context': 'https://schema.org', '@graph': graph })}
        </script>
      )}
    </Head>
  )
}

// ---------- JSON-LD builders ----------

export const hotelSchema = () => ({
  '@type': 'Hotel',
  '@id': SITE.url + '/#hotel',
  name: SITE.name,
  alternateName: [SITE.brand, 'Gajanan Maharaj Sansthan Omkareshwar', 'Bhakt Niwas Omkareshwar'],
  description: 'Bhakt Niwas run by Shri Gajanan Maharaj Sansthan at Omkareshwar, offering AC and non-AC rooms for pilgrims.',
  parentOrganization: { '@type': 'Organization', name: 'Shri Gajanan Maharaj Sansthan' },
  url: SITE.url + '/',
  telephone: SITE.phone,
  image: abs(SITE.ogImage),
  logo: abs('/img/logo.webp'),
  priceRange: '₹1550 - ₹3150',
  currenciesAccepted: 'INR',
  checkinTime: '00:00',
  checkoutTime: '23:59',
  openingHours: 'Mo-Su 00:00-23:59',
  geo: { '@type': 'GeoCoordinates', latitude: SITE.geo.lat, longitude: SITE.geo.lng },
  hasMap: SITE.mapLink,
  address: {
    '@type': 'PostalAddress',
    streetAddress: SITE.address.street,
    addressLocality: SITE.address.locality,
    addressRegion: SITE.address.region,
    postalCode: SITE.address.postalCode,
    addressCountry: SITE.address.country,
  },
  amenityFeature: FACILITIES.map((f) => ({
    '@type': 'LocationFeatureSpecification',
    name: f.title,
    value: true,
  })),
  containsPlace: ROOMS.map((r) => ({ '@type': 'HotelRoom', name: r.name, url: `${SITE.url}/room/${r.slug}/` })),
})

export const websiteSchema = () => ({
  '@type': 'WebSite',
  '@id': SITE.url + '/#website',
  url: SITE.url + '/',
  name: SITE.brand,
  alternateName: SITE.name,
  inLanguage: 'en-IN',
})

export const faqSchema = (faqs) => ({
  '@type': 'FAQPage',
  mainEntity: faqs.map((f) => ({
    '@type': 'Question',
    name: f.q,
    acceptedAnswer: { '@type': 'Answer', text: f.a },
  })),
})

export const breadcrumbSchema = (items) => ({
  '@type': 'BreadcrumbList',
  itemListElement: items.map((it, i) => ({
    '@type': 'ListItem',
    position: i + 1,
    name: it.name,
    item: abs(it.path),
  })),
})

export const roomSchema = (room) => ({
  '@type': 'HotelRoom',
  name: room.name,
  description: room.blurb,
  url: `${SITE.url}/room/${room.slug}/`,
  image: abs(room.img),
  occupancy: { '@type': 'QuantitativeValue', maxValue: room.beds + 1 },
  bed: { '@type': 'BedDetails', numberOfBeds: room.beds },
  offers: {
    '@type': 'Offer',
    price: room.price,
    priceCurrency: 'INR',
    availability: 'https://schema.org/InStock',
    url: `${SITE.url}/room/${room.slug}/`,
  },
  containedInPlace: { '@id': SITE.url + '/#hotel' },
})

export const roomListSchema = () => ({
  '@type': 'ItemList',
  name: 'Rooms at Bhakt Niwas, Omkareshwar',
  itemListElement: ROOMS.map((r, i) => ({
    '@type': 'ListItem',
    position: i + 1,
    url: `${SITE.url}/room/${r.slug}/`,
    name: r.name,
  })),
})

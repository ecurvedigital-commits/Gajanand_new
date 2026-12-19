// Generates public/sitemap.xml and public/robots.txt from the site data, before every build.
import { writeFileSync } from 'node:fs'
import { SITE, ROOMS } from '../src/data/site.js'
import { TOPIC_PAGES } from '../src/data/pages.js'

const pages = [
  ['/', '1.0', 'weekly'],
  ['/room/', '0.9', 'weekly'],
  ...ROOMS.map((r) => [`/room/${r.slug}/`, '0.8', 'weekly']),
  ['/omkareshwar-travel-guide/', '0.8', 'monthly'],
  ...Object.keys(TOPIC_PAGES).map((s) => [`/${s}/`, '0.8', 'monthly']),
  ['/about-us/', '0.7', 'monthly'],
  ['/gallery/', '0.6', 'monthly'],
  ['/contact-us/', '0.7', 'monthly'],
  ['/privacy-policy/', '0.3', 'yearly'],
  ['/terms-and-conditions/', '0.3', 'yearly'],
]

const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${pages
  .map(
    ([p, pr, cf]) => `  <url>
    <loc>${SITE.url}${p}</loc>
    <lastmod>${SITE.lastmod}</lastmod>
    <changefreq>${cf}</changefreq>
    <priority>${pr}</priority>
  </url>`,
  )
  .join('\n')}
</urlset>
`
writeFileSync('public/sitemap.xml', xml)

writeFileSync(
  'public/robots.txt',
  `User-agent: *
Allow: /

Sitemap: ${SITE.url}/sitemap.xml
`,
)
console.log(`sitemap.xml: ${pages.length} URLs`)

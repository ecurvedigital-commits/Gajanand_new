# Bhakt Niwas Omkareshwar - React + Tailwind (SEO-first)

Vite + React 18 + Tailwind CSS v4 + Framer Motion + vite-react-ssg (static pre-rendering).

    npm install
    npm run dev       # local development
    npm run build     # pre-renders every page to dist/ (real HTML for Google)

Deploy the `dist/` folder to any static host (Netlify, Vercel, Cloudflare Pages, cPanel).

## Where to edit
- `src/data/site.js`  phone, address, rooms, prices, FAQs (one place)
- `src/lib/seo.jsx`   meta tags + JSON-LD schema (Hotel, HotelRoom, FAQPage, Breadcrumb)
- `src/pages/*`       one file per page; each calls `<Seo title description path />`
- `scripts/seo-assets.mjs` regenerates sitemap.xml and robots.txt on every build

## Adding a room
Add an object to `ROOMS` in `src/data/site.js`. Its page, sitemap entry and schema are created automatically.

## URLs
Same as the old site: /room/, /about-us/, /gallery/, /contact-us/, /privacy-policy/, /terms-and-conditions/.
Old /room/ac-room.html, /deluxe-room.html, /super-deluxe-room.html now live at /room/ac-room/ etc. -
add 301 redirects on the host for those three.

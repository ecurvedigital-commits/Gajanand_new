import { motion } from 'framer-motion'
import Breadcrumbs from './Breadcrumbs'

/** Dark banner at the top of every inner page. Contains the page's single <h1>. */
export default function PageHero({ eyebrow, title, text, crumbs, image }) {
  return (
    <section className="relative overflow-hidden bg-night pt-36 pb-20 text-white">
      {image && (
        <img src={image} alt="" aria-hidden="true" className="absolute inset-0 h-full w-full object-cover opacity-25" />
      )}
      <div className="absolute inset-0 bg-linear-to-br from-night-deep/95 via-night/80 to-river/60" />
      <motion.div
        aria-hidden="true"
        className="absolute -right-24 -top-24 h-96 w-96 rounded-full bg-saffron/20 blur-3xl"
        animate={{ scale: [1, 1.2, 1], opacity: [0.5, 0.8, 0.5] }}
        transition={{ duration: 9, repeat: Infinity }}
      />
      <div className="wrap relative">
        {crumbs && (
          <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <Breadcrumbs items={crumbs} />
          </motion.div>
        )}
        {eyebrow && (
          <motion.p
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.15 }}
            className="mt-6 inline-block rounded-full border border-white/25 bg-white/10 px-4 py-1 text-sm backdrop-blur"
          >
            {eyebrow}
          </motion.p>
        )}
        <motion.h1
          initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          className="mt-3 max-w-3xl text-4xl sm:text-5xl md:text-6xl"
        >
          {title}
        </motion.h1>
        {text && (
          <motion.p
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.4 }}
            className="mt-5 max-w-2xl text-lg text-white/85"
          >
            {text}
          </motion.p>
        )}
      </div>
    </section>
  )
}

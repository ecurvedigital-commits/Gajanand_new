import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import Seo from '../lib/seo'

export default function NotFound() {
  return (
    <>
      <Seo title="Page not found | Bhakt Niwas Omkareshwar" description="This page could not be found." path="/404/" noindex />
      <section className="grid min-h-screen place-items-center bg-night px-4 text-center text-white">
        <div>
          <motion.p initial={{ scale: 0.5, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="font-display text-8xl text-marigold">404</motion.p>
          <h1 className="mt-2 text-3xl">This page could not be found</h1>
          <p className="mt-3 mb-6">The link may be old. Let us take you back to the rooms or the homepage.</p>
          <div className="flex justify-center gap-3"><Link to="/" className="btn">Home</Link><Link to="/room/" className="btn btn-ghost">Rooms</Link></div>
        </div>
      </section>
    </>
  )
}

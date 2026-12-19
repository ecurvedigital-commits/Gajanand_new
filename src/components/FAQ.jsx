import { useState } from 'react'
import { motion } from 'framer-motion'
import Reveal from './Reveal'

/** Accordion. Answers stay in the DOM (just collapsed) so search engines can read them. */
export default function FAQ({ items }) {
  const [open, setOpen] = useState(0)
  return (
    <div className="grid gap-3">
      {items.map((f, i) => {
        const isOpen = open === i
        return (
          <Reveal key={f.q} delay={i * 0.05} y={24} className="overflow-hidden rounded-2xl bg-white shadow-sm">
            <h3 className="font-sans text-lg font-bold">
              <button
                type="button"
                aria-expanded={isOpen}
                aria-controls={`faq-${i}`}
                onClick={() => setOpen(isOpen ? -1 : i)}
                className="flex w-full cursor-pointer items-center justify-between gap-4 px-6 py-5 text-left"
              >
                {f.q}
                <motion.span
                  aria-hidden="true"
                  animate={{ rotate: isOpen ? 45 : 0 }}
                  className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-saffron/20 text-2xl leading-none text-kumkum"
                >
                  +
                </motion.span>
              </button>
            </h3>
            <motion.div
              id={`faq-${i}`}
              initial={false}
              animate={{ height: isOpen ? 'auto' : 0, opacity: isOpen ? 1 : 0 }}
              transition={{ duration: 0.35, ease: 'easeInOut' }}
              className="overflow-hidden"
            >
              <p className="px-6 pb-5">{f.a}</p>
            </motion.div>
          </Reveal>
        )
      })}
    </div>
  )
}

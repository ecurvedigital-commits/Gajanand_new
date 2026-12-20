import WhatsAppIcon from './WhatsAppIcon'
import Reveal from './Reveal'
import { TRUST } from '../data/site'

export default function TrustStrip() {
  return (
    <section aria-label="Why book with us" className="relative z-10 -mt-1 bg-white">
      <ul className="wrap grid gap-6 py-8 sm:grid-cols-2 lg:grid-cols-4">
        {TRUST.map((t, i) => (
          <Reveal as="li" key={t.title} delay={i * 0.08} y={20} className="flex items-start gap-3">
            <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-saffron/15 text-2xl" aria-hidden="true">{t.icon === 'wa' ? <WhatsAppIcon online size={28} className="text-[#1fa855]" /> : t.icon}</span>
            <div><h3 className="font-sans text-base font-bold">{t.title}</h3><p className="text-sm text-slate-600">{t.text}</p></div>
          </Reveal>
        ))}
      </ul>
    </section>
  )
}

import { motion } from 'framer-motion'
import { ArrowUpRight, Check } from 'lucide-react'
import SectionHeading from './SectionHeading'
import { DIVISIONS, type Division } from '../data/divisions'
import { fadeUp, stagger, viewportOnce } from '../data/motion'
import { waLink } from '../data/site'

function DivisionCard({ d }: { d: Division }) {
  const isGold = d.accent === 'gold'
  return (
    <motion.div
      variants={fadeUp}
      className="group relative flex flex-col overflow-hidden rounded-2xl border border-primary/10 bg-white shadow-sm transition-all duration-500 hover:-translate-y-2 hover:shadow-luxury"
    >
      {/* Image */}
      <div className="relative h-44 overflow-hidden">
        <img
          src={d.image}
          alt={d.title}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-primary/90 via-primary/20 to-transparent" />
        <div
          className={`absolute left-4 top-4 grid h-12 w-12 place-items-center rounded-xl text-white shadow-lg ${
            isGold ? 'bg-gold-gradient !text-primary' : 'bg-accent-gradient'
          }`}
        >
          <d.icon size={24} />
        </div>
        <span className="absolute right-4 top-4 rounded-full bg-white/15 px-3 py-1 text-lg backdrop-blur-md">
          {d.emoji}
        </span>
        <div className="absolute bottom-3 left-4 right-4">
          <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-gold">{d.brand}</p>
          <h3 className="heading-font text-lg font-bold leading-tight text-white">{d.title}</h3>
        </div>
      </div>

      {/* Body */}
      <div className="flex flex-1 flex-col p-5">
        <p className="text-sm text-grayx">{d.description}</p>

        <ul className="mt-4 flex flex-1 flex-wrap gap-2">
          {d.items.map((item) => (
            <li
              key={item}
              className="inline-flex items-center gap-1 rounded-full bg-bg px-2.5 py-1 text-[11px] font-medium text-primary"
            >
              <Check size={11} className={isGold ? 'text-gold' : 'text-accent'} />
              {item}
            </li>
          ))}
        </ul>

        <a
          href={waLink(`Hello ONEIRO, I'm interested in ${d.brand} — ${d.title}. Please share details.`)}
          target="_blank"
          rel="noreferrer"
          className={`mt-5 inline-flex items-center justify-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold transition-all duration-300 ${
            isGold
              ? 'bg-primary text-white hover:bg-gold hover:text-primary'
              : 'bg-accent/10 text-accent hover:bg-accent hover:text-white'
          }`}
        >
          {d.cta}
          <ArrowUpRight size={16} />
        </a>
      </div>
    </motion.div>
  )
}

export default function Divisions() {
  return (
    <section id="divisions" className="relative bg-white py-24">
      <div className="container-x">
        <SectionHeading
          eyebrow="Our Business Divisions"
          title={<>Every Mobility Need, <span className="gold-text">One Trusted Group</span></>}
          subtitle="Explore ONEIRO's specialized divisions — each built to deliver premium, professional service across Kerala."
        />

        <motion.div
          variants={stagger}
          initial="hidden"
          whileInView="show"
          viewport={viewportOnce}
          className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
        >
          {DIVISIONS.map((d) => (
            <DivisionCard key={d.id} d={d} />
          ))}
        </motion.div>
      </div>
    </section>
  )
}

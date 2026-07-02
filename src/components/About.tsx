import { motion } from 'framer-motion'
import { CheckCircle2, Building2, Users, Award } from 'lucide-react'
import SectionHeading from './SectionHeading'
import { fadeUp, stagger, viewportOnce } from '../data/motion'

const highlights = [
  'Trust, quality & innovation at the core',
  'Specialized divisions for every mobility need',
  'Serving individuals, businesses, tourists & farmers',
  'Complete solutions under one trusted umbrella',
]

const badges = [
  { icon: Building2, label: 'Multi-Brand Group' },
  { icon: Users, label: 'Customer First' },
  { icon: Award, label: 'Trusted Across Kerala' },
]

export default function About() {
  return (
    <section id="about" className="relative overflow-hidden bg-bg py-24">
      <div className="container-x grid items-center gap-14 lg:grid-cols-2">
        {/* Image collage */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={viewportOnce}
          className="relative"
        >
          <div className="overflow-hidden rounded-3xl shadow-luxury">
            <img
              src="https://images.unsplash.com/photo-1502877338535-766e1452684a?auto=format&fit=crop&w=1200&q=80"
              alt="ONEIRO premium fleet"
              className="h-[460px] w-full object-cover transition-transform duration-700 hover:scale-105"
            />
          </div>
          <div className="absolute -bottom-8 -left-4 hidden w-56 rotate-[-4deg] overflow-hidden rounded-2xl border-4 border-white shadow-luxury sm:block">
            <img
              src="https://images.unsplash.com/photo-1449965408869-eaa3f722e40d?auto=format&fit=crop&w=600&q=80"
              alt="Kerala landscape"
              className="h-40 w-full object-cover"
            />
          </div>
          <div className="glass-card absolute -right-2 -top-6 flex items-center gap-3 px-5 py-4 sm:right-6">
            <div className="grid h-11 w-11 place-items-center rounded-full bg-gold-gradient text-primary">
              <Award size={20} />
            </div>
            <div>
              <p className="heading-font text-lg font-bold text-primary">12+ Divisions</p>
              <p className="text-xs text-grayx">One trusted brand</p>
            </div>
          </div>
        </motion.div>

        {/* Text */}
        <div>
          <SectionHeading
            center={false}
            eyebrow="About ONEIRO"
            title={<>One Group. <span className="gold-text">Endless Mobility Solutions.</span></>}
          />
          <div className="space-y-4 text-grayx">
            <p>
              ONEIRO GROUP OF CONCERNS is a diversified mobility and transportation company based in Kottayam,
              Kerala, offering reliable and professional services across the state.
            </p>
            <p>
              Built on trust, quality, innovation, and customer satisfaction, ONEIRO has grown into a multi-brand
              organization serving individuals, businesses, tourists, farmers, and corporate clients through
              specialized divisions.
            </p>
            <p>
              Whether it's renting a car, booking a tour, hiring a premium wedding vehicle, transporting goods,
              renting harvesters, purchasing pre-owned vehicles, or getting insurance assistance — ONEIRO provides
              complete mobility solutions under one trusted umbrella.
            </p>
          </div>

          <motion.ul
            variants={stagger}
            initial="hidden"
            whileInView="show"
            viewport={viewportOnce}
            className="mt-7 grid gap-3 sm:grid-cols-2"
          >
            {highlights.map((h) => (
              <motion.li key={h} variants={fadeUp} className="flex items-start gap-2 text-sm text-primary">
                <CheckCircle2 size={18} className="mt-0.5 shrink-0 text-gold" />
                {h}
              </motion.li>
            ))}
          </motion.ul>

          <div className="mt-8 flex flex-wrap gap-3">
            {badges.map((b) => (
              <div key={b.label} className="flex items-center gap-2 rounded-full border border-primary/10 bg-white px-4 py-2 shadow-sm">
                <b.icon size={16} className="text-accent" />
                <span className="text-xs font-semibold text-primary">{b.label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

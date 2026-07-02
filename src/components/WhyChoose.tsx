import { motion } from 'framer-motion'
import {
  Layers, MapPin, Users, BadgeIndianRupee, Car, ShieldCheck,
  Building2, Crown, Clock, Star,
} from 'lucide-react'
import SectionHeading from './SectionHeading'
import { fadeUp, stagger, viewportOnce } from '../data/motion'

const reasons = [
  { icon: Layers, title: 'One Company, Multiple Services' },
  { icon: MapPin, title: 'Kerala Wide Network' },
  { icon: Users, title: 'Experienced Team' },
  { icon: BadgeIndianRupee, title: 'Affordable Pricing' },
  { icon: Car, title: 'Premium Fleet' },
  { icon: ShieldCheck, title: 'Verified Drivers' },
  { icon: Building2, title: 'Corporate Solutions' },
  { icon: Crown, title: 'Wedding Specialists' },
  { icon: Clock, title: '24×7 Support' },
  { icon: Star, title: 'Trusted Brand' },
]

export default function WhyChoose() {
  return (
    <section className="relative overflow-hidden bg-hero-gradient py-24 text-white">
      <div className="pointer-events-none absolute -right-32 top-0 h-96 w-96 rounded-full bg-accent/10 blur-3xl" />
      <div className="pointer-events-none absolute -left-32 bottom-0 h-96 w-96 rounded-full bg-gold/10 blur-3xl" />

      <div className="container-x relative">
        <SectionHeading
          light
          eyebrow="Why Choose ONEIRO"
          title={<>The ONEIRO <span className="gold-text">Advantage</span></>}
          subtitle="A trusted, full-spectrum mobility partner engineered for reliability, comfort and value."
        />

        <motion.div
          variants={stagger}
          initial="hidden"
          whileInView="show"
          viewport={viewportOnce}
          className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5"
        >
          {reasons.map((r) => (
            <motion.div
              key={r.title}
              variants={fadeUp}
              className="glass-card !bg-white/5 group flex flex-col items-center gap-3 border-white/10 p-6 text-center transition-all duration-500 hover:!bg-white/10 hover:-translate-y-1"
            >
              <div className="grid h-14 w-14 place-items-center rounded-2xl bg-gold-gradient text-primary transition-transform duration-500 group-hover:rotate-6">
                <r.icon size={26} />
              </div>
              <p className="heading-font text-sm font-semibold text-white">{r.title}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}

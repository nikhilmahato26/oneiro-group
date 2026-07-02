import { motion } from 'framer-motion'
import { MousePointerClick, PhoneCall, FileText, CalendarCheck, Smile } from 'lucide-react'
import SectionHeading from './SectionHeading'
import { fadeUp, stagger, viewportOnce } from '../data/motion'

const steps = [
  { icon: MousePointerClick, title: 'Choose Service', text: 'Pick the division that fits your need.' },
  { icon: PhoneCall, title: 'Contact ONEIRO', text: 'Reach us via call or WhatsApp instantly.' },
  { icon: FileText, title: 'Get Instant Quote', text: 'Receive transparent, fair pricing.' },
  { icon: CalendarCheck, title: 'Confirm Booking', text: 'Lock in your service in minutes.' },
  { icon: Smile, title: 'Hassle-Free Service', text: 'Sit back and enjoy the ONEIRO experience.' },
]

export default function Process() {
  return (
    <section className="bg-bg py-24">
      <div className="container-x">
        <SectionHeading
          eyebrow="Service Process"
          title={<>Booking Made <span className="gold-text">Effortless</span></>}
          subtitle="Five simple steps from selection to a seamless journey."
        />

        <motion.div
          variants={stagger}
          initial="hidden"
          whileInView="show"
          viewport={viewportOnce}
          className="relative grid gap-6 md:grid-cols-5"
        >
          {/* connecting line */}
          <div className="absolute left-0 right-0 top-9 hidden h-[2px] bg-gradient-to-r from-gold/0 via-gold/40 to-gold/0 md:block" />

          {steps.map((s, i) => (
            <motion.div key={s.title} variants={fadeUp} className="relative flex flex-col items-center text-center">
              <div className="relative z-10 grid h-[72px] w-[72px] place-items-center rounded-2xl bg-white shadow-luxury ring-1 ring-primary/5">
                <s.icon size={28} className="text-accent" />
                <span className="heading-font absolute -right-2 -top-2 grid h-7 w-7 place-items-center rounded-full bg-gold-gradient text-xs font-bold text-primary">
                  {i + 1}
                </span>
              </div>
              <h3 className="heading-font mt-4 text-base font-bold text-primary">{s.title}</h3>
              <p className="mt-1 text-sm text-grayx">{s.text}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}

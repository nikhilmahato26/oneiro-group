import { motion } from 'framer-motion'
import { MapPin, Navigation } from 'lucide-react'
import SectionHeading from './SectionHeading'
import { fadeUp, stagger, viewportOnce } from '../data/motion'

const districts = [
  'Kottayam', 'Kochi', 'Trivandrum', 'Kozhikode', 'Kannur', 'Thrissur',
  'Alappuzha', 'Pathanamthitta', 'Idukki', 'Ernakulam', 'Palakkad', 'Malappuram',
]

export default function Coverage() {
  return (
    <section id="coverage" className="relative overflow-hidden bg-white py-24">
      <div className="container-x grid items-center gap-14 lg:grid-cols-2">
        <div>
          <SectionHeading
            center={false}
            eyebrow="Kerala Coverage"
            title={<>Serving Every <span className="gold-text">Corner of Kerala</span></>}
            subtitle="From the backwaters of Alappuzha to the hills of Idukki — ONEIRO is always within reach."
          />

          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="show"
            viewport={viewportOnce}
            className="grid grid-cols-2 gap-3 sm:grid-cols-3"
          >
            {districts.map((d) => (
              <motion.div
                key={d}
                variants={fadeUp}
                className="group flex items-center gap-2 rounded-xl border border-primary/10 bg-bg px-4 py-3 transition-all duration-300 hover:border-gold hover:bg-primary hover:text-white"
              >
                <MapPin size={16} className="text-gold" />
                <span className="text-sm font-semibold text-primary group-hover:text-white">{d}</span>
              </motion.div>
            ))}
          </motion.div>
        </div>

        {/* Map visual */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={viewportOnce}
          className="relative"
        >
          <div className="relative overflow-hidden rounded-3xl border border-primary/10 shadow-luxury">
            <iframe
              title="Kerala Coverage Map"
              src="https://www.google.com/maps/embed?pb=!1m14!1m12!1m3!1d2036000!2d76.2!3d10.3!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!5e0!3m2!1sen!2sin!4v1700000000000"
              className="h-[420px] w-full"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
            <div className="pointer-events-none absolute inset-0 ring-1 ring-inset ring-primary/10" />
          </div>
          <div className="glass-card absolute bottom-5 left-5 flex items-center gap-3 px-5 py-3">
            <div className="grid h-10 w-10 place-items-center rounded-full bg-accent-gradient text-white">
              <Navigation size={18} />
            </div>
            <div>
              <p className="heading-font text-sm font-bold text-primary">14 Districts</p>
              <p className="text-xs text-grayx">Statewide network</p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

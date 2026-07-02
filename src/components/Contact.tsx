import { useForm } from 'react-hook-form'
import { motion } from 'framer-motion'
import { Phone, MessageCircle, Send, User, Crown, Building2, Globe2, type LucideIcon } from 'lucide-react'
import SectionHeading from './SectionHeading'
import { CONTACT, waLink, telLink } from '../data/site'
import { fadeUp, viewportOnce } from '../data/motion'

interface FormValues {
  name: string
  phone: string
  service: string
  message: string
}

const services = [
  'Rent A Cab', 'Taxi Service', 'Mini Bus', 'Tourist Bus', 'Bike Rental',
  'Harvesters', 'Logistics', 'Wedding Cars', 'Used Cars', 'Workshop',
  'Tour Packages', 'Insurance / DrivePro', 'Drive Connect',
]

export default function Contact() {
  const { register, handleSubmit, formState: { errors }, reset } = useForm<FormValues>()

  const onSubmit = (data: FormValues) => {
    const msg = `New Enquiry — ONEIRO%0A%0AName: ${data.name}%0APhone: ${data.phone}%0AService: ${data.service}%0AMessage: ${data.message}`
    window.open(`https://wa.me/${CONTACT.whatsapp}?text=${msg}`, '_blank')
    reset()
  }

  return (
    <section id="contact" className="relative overflow-hidden bg-white py-24">
      <div className="container-x">
        <SectionHeading
          eyebrow="Contact Us"
          title={<>Let's Get You <span className="gold-text">Moving</span></>}
          subtitle="Reach the right division instantly via WhatsApp or call. We respond fast."
        />

        <div className="grid gap-8 lg:grid-cols-2">
          {/* Info + CTA cards */}
          <motion.div variants={fadeUp} initial="hidden" whileInView="show" viewport={viewportOnce} className="space-y-4">
            <div className="rounded-3xl bg-hero-gradient p-8 text-white shadow-luxury">
              <h3 className="heading-font text-2xl font-bold">{CONTACT.business}</h3>
              <p className="mt-1 text-sm text-white/60">One Group. Endless Mobility Solutions.</p>

              <div className="mt-7 space-y-5">
                <InfoRow icon={Crown} label="Founder" value={CONTACT.founder} href={telLink(CONTACT.founder)} />
                <InfoRow icon={Phone} label="Office" value={CONTACT.office.join('  ·  ')} href={telLink(CONTACT.office[0])} />
                <InfoRow icon={Building2} label="Head Office" value={CONTACT.headquarters} />
                <InfoRow icon={Globe2} label="Service Area" value={CONTACT.serviceArea} />
              </div>

              <div className="mt-8 flex flex-wrap gap-3">
                <a href={waLink('Hello ONEIRO, I would like to get a quote.')} target="_blank" rel="noreferrer" className="btn-gold !py-2.5 text-sm">
                  <MessageCircle size={16} /> WhatsApp
                </a>
                <a href={telLink(CONTACT.office[0])} className="btn-outline !py-2.5 text-sm">
                  <Phone size={16} /> Call Now
                </a>
              </div>
            </div>

            <div className="overflow-hidden rounded-3xl border border-primary/10 shadow-sm">
              <iframe
                title="ONEIRO Head Office Kottayam"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3934!2d76.5!3d9.591!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0!2sKottayam!5e0!3m2!1sen!2sin!4v1700000000000"
                className="h-56 w-full"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </motion.div>

          {/* Form */}
          <motion.form
            variants={fadeUp}
            initial="hidden"
            whileInView="show"
            viewport={viewportOnce}
            onSubmit={handleSubmit(onSubmit)}
            className="glass-card flex flex-col gap-5 p-8"
          >
            <div>
              <label className="mb-1.5 block text-sm font-semibold text-primary">Full Name</label>
              <div className="flex items-center gap-2 rounded-xl border border-primary/15 bg-white px-4 focus-within:border-gold">
                <User size={18} className="text-grayx" />
                <input
                  {...register('name', { required: 'Name is required' })}
                  placeholder="Your name"
                  className="w-full bg-transparent py-3 text-sm outline-none"
                />
              </div>
              {errors.name && <p className="mt-1 text-xs text-red-500">{errors.name.message}</p>}
            </div>

            <div>
              <label className="mb-1.5 block text-sm font-semibold text-primary">Phone Number</label>
              <div className="flex items-center gap-2 rounded-xl border border-primary/15 bg-white px-4 focus-within:border-gold">
                <Phone size={18} className="text-grayx" />
                <input
                  {...register('phone', {
                    required: 'Phone is required',
                    pattern: { value: /^[0-9+\s-]{7,15}$/, message: 'Enter a valid phone number' },
                  })}
                  placeholder="+91 ..."
                  className="w-full bg-transparent py-3 text-sm outline-none"
                />
              </div>
              {errors.phone && <p className="mt-1 text-xs text-red-500">{errors.phone.message}</p>}
            </div>

            <div>
              <label className="mb-1.5 block text-sm font-semibold text-primary">Service Required</label>
              <select
                {...register('service', { required: 'Please select a service' })}
                className="w-full rounded-xl border border-primary/15 bg-white px-4 py-3 text-sm outline-none focus:border-gold"
                defaultValue=""
              >
                <option value="" disabled>Select a service</option>
                {services.map((s) => (
                  <option key={s} value={s}>{s}</option>
                ))}
              </select>
              {errors.service && <p className="mt-1 text-xs text-red-500">{errors.service.message}</p>}
            </div>

            <div>
              <label className="mb-1.5 block text-sm font-semibold text-primary">Message</label>
              <textarea
                {...register('message', { required: 'Please add a message' })}
                rows={3}
                placeholder="Tell us what you need..."
                className="w-full rounded-xl border border-primary/15 bg-white px-4 py-3 text-sm outline-none focus:border-gold"
              />
              {errors.message && <p className="mt-1 text-xs text-red-500">{errors.message.message}</p>}
            </div>

            <button type="submit" className="btn-gold w-full">
              <Send size={16} /> Send Enquiry via WhatsApp
            </button>
          </motion.form>
        </div>
      </div>
    </section>
  )
}

function InfoRow({
  icon: Icon,
  label,
  value,
  href,
}: {
  icon: LucideIcon
  label: string
  value: string
  href?: string
}) {
  const content = (
    <div className="flex items-center gap-3">
      <div className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-white/10 text-gold">
        <Icon size={18} />
      </div>
      <div>
        <p className="text-[11px] uppercase tracking-[0.18em] text-white/50">{label}</p>
        <p className="text-sm font-semibold text-white">{value}</p>
      </div>
    </div>
  )
  return href ? (
    <a href={href} className="block transition-opacity hover:opacity-80">{content}</a>
  ) : (
    content
  )
}

import { motion } from 'framer-motion'
import { ArrowRight, PhoneCall, Sparkles } from 'lucide-react'
import { CONTACT, waLink } from '../data/site'

const stats = [
  { value: '12+', label: 'Divisions' },
  { value: '14', label: 'Districts' },
  { value: '24×7', label: 'Support' },
]

export default function Hero() {
  return (
    <section id="home" className="relative flex min-h-screen items-center overflow-hidden bg-primary">
      {/* Background video with cinematic poster fallback */}
      <video
        className="absolute inset-0 h-full w-full object-cover"
        autoPlay
        muted
        loop
        playsInline
        poster="https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=1920&q=80"
      >
        <source
          src="https://assets.mixkit.co/videos/preview/mixkit-white-car-driving-through-a-tunnel-34556-large.mp4"
          type="video/mp4"
        />
      </video>

      {/* Overlays */}
      <div className="absolute inset-0 bg-gradient-to-r from-primary/95 via-primary/80 to-primary/40" />
      <div className="absolute inset-0 bg-gradient-to-t from-primary via-transparent to-primary/30" />

      {/* Floating gold orbs */}
      <div className="pointer-events-none absolute -left-20 top-1/4 h-72 w-72 rounded-full bg-gold/20 blur-3xl animate-float" />
      <div className="pointer-events-none absolute right-0 top-1/3 h-80 w-80 rounded-full bg-accent/20 blur-3xl animate-float" style={{ animationDelay: '1.5s' }} />

      <div className="container-x relative z-10 pt-28">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-3xl"
        >
          <span className="section-eyebrow">
            <Sparkles size={14} /> Kottayam · Serving Entire Kerala
          </span>

          <h1 className="heading-font mt-4 text-4xl font-extrabold leading-[1.1] text-white sm:text-5xl md:text-6xl lg:text-[4.2rem]">
            Kerala's Complete <span className="gold-text">Mobility &amp; Travel</span> Ecosystem
          </h1>

          <p className="mt-6 max-w-2xl text-base leading-relaxed text-white/80 sm:text-lg">
            From car rentals and premium wedding vehicles to logistics, harvesters, bike rentals, insurance,
            travel packages, buses, workshops, and used cars — ONEIRO delivers every transportation solution
            under one trusted brand.
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-4">
            <a href="#divisions" className="btn-gold group">
              Explore Our Services
              <ArrowRight size={18} className="transition-transform group-hover:translate-x-1" />
            </a>
            <a href={waLink('Hello ONEIRO, I would like to know more about your services.')} target="_blank" rel="noreferrer" className="btn-outline">
              <PhoneCall size={18} /> Contact Us
            </a>
          </div>

          <div className="mt-14 flex flex-wrap gap-8">
            {stats.map((s) => (
              <div key={s.label} className="flex flex-col">
                <span className="heading-font text-3xl font-bold text-gold sm:text-4xl">{s.value}</span>
                <span className="text-xs uppercase tracking-[0.2em] text-white/60">{s.label}</span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Scroll cue */}
      <div className="absolute bottom-6 left-1/2 z-10 -translate-x-1/2">
        <div className="flex h-10 w-6 items-start justify-center rounded-full border-2 border-white/40 p-1">
          <motion.span
            className="h-2 w-1 rounded-full bg-gold"
            animate={{ y: [0, 12, 0] }}
            transition={{ repeat: Infinity, duration: 1.6 }}
          />
        </div>
      </div>
    </section>
  )
}

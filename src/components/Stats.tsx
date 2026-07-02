import { useEffect, useRef, useState } from 'react'
import { motion, useInView } from 'framer-motion'

interface Stat {
  target: number
  suffix?: string
  display?: string
  label: string
}

const stats: Stat[] = [
  { target: 1000, suffix: '+', label: 'Happy Customers' },
  { target: 500, suffix: '+', label: 'Vehicles' },
  { target: 12, suffix: '+', label: 'Business Divisions' },
  { target: 14, label: 'District Coverage' },
  { target: 0, display: '24×7', label: 'Support' },
]

function Counter({ stat }: { stat: Stat }) {
  const [value, setValue] = useState(0)
  const ref = useRef<HTMLSpanElement>(null)
  const inView = useInView(ref, { once: true, amount: 0.5 })

  useEffect(() => {
    if (!inView || stat.display) return
    let start: number | null = null
    const duration = 1800
    const step = (t: number) => {
      if (start === null) start = t
      const progress = Math.min((t - start) / duration, 1)
      const eased = 1 - Math.pow(1 - progress, 3)
      setValue(Math.floor(eased * stat.target))
      if (progress < 1) requestAnimationFrame(step)
    }
    requestAnimationFrame(step)
  }, [inView, stat])

  return (
    <span ref={ref} className="heading-font text-4xl font-extrabold text-gold sm:text-5xl">
      {stat.display ?? `${value.toLocaleString()}${stat.suffix ?? ''}`}
    </span>
  )
}

export default function Stats() {
  return (
    <section className="relative overflow-hidden bg-primary py-16">
      <div
        className="absolute inset-0 opacity-10"
        style={{
          backgroundImage:
            'url(https://images.unsplash.com/photo-1449965408869-eaa3f722e40d?auto=format&fit=crop&w=1600&q=80)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      />
      <div className="container-x relative grid grid-cols-2 gap-8 text-center md:grid-cols-5">
        {stats.map((s) => (
          <motion.div
            key={s.label}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="flex flex-col items-center"
          >
            <Counter stat={s} />
            <span className="mt-2 text-xs uppercase tracking-[0.15em] text-white/60 sm:text-sm">{s.label}</span>
          </motion.div>
        ))}
      </div>
    </section>
  )
}

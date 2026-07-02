import { motion } from 'framer-motion'
import { fadeUp, viewportOnce } from '../data/motion'

interface Props {
  eyebrow?: string
  title: React.ReactNode
  subtitle?: string
  light?: boolean
  center?: boolean
}

export default function SectionHeading({ eyebrow, title, subtitle, light, center = true }: Props) {
  return (
    <motion.div
      variants={fadeUp}
      initial="hidden"
      whileInView="show"
      viewport={viewportOnce}
      className={`${center ? 'mx-auto text-center' : 'text-left'} mb-12 max-w-3xl`}
    >
      {eyebrow && <span className="section-eyebrow">{eyebrow}</span>}
      <h2
        className={`heading-font text-3xl font-bold leading-tight sm:text-4xl md:text-[2.75rem] ${
          light ? 'text-white' : 'text-primary'
        }`}
      >
        {title}
      </h2>
      {subtitle && (
        <p className={`mt-4 text-base leading-relaxed sm:text-lg ${light ? 'text-white/70' : 'text-grayx'}`}>
          {subtitle}
        </p>
      )}
    </motion.div>
  )
}

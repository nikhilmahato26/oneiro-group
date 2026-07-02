import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Plus, Minus } from 'lucide-react'
import SectionHeading from './SectionHeading'

const faqs = [
  {
    q: 'Do you provide services across Kerala?',
    a: 'Yes. ONEIRO operates a statewide network covering all 14 districts of Kerala, with our headquarters in Kottayam.',
  },
  {
    q: 'Can I rent vehicles with drivers?',
    a: 'Absolutely. We offer both self-drive and chauffeur-driven options across cars, mini buses and tourist buses.',
  },
  {
    q: 'Do you provide corporate rentals?',
    a: 'Yes, we offer dedicated corporate rental and travel solutions, including monthly rentals and employee transport.',
  },
  {
    q: 'Can I book wedding cars?',
    a: 'Our ONEIRO Premium Cars division offers luxury and decorated wedding vehicles including BMW, Mercedes, Audi and vintage cars.',
  },
  {
    q: 'How do I rent harvesters?',
    a: 'Simply contact ONEIRO Harvesters via WhatsApp or call. We provide paddy harvesters and agricultural equipment on flexible rental.',
  },
  {
    q: 'Do you offer insurance services?',
    a: 'Yes. DrivePro by ONEIRO assists with vehicle insurance, claims, loans, registration and complete documentation.',
  },
  {
    q: 'Can I sell my used car?',
    a: 'Yes. ONEIRO Used Cars helps you buy or sell certified pre-owned vehicles with inspection and finance assistance.',
  },
]

export default function FAQ() {
  const [open, setOpen] = useState<number | null>(0)

  return (
    <section id="faq" className="bg-bg py-24">
      <div className="container-x max-w-3xl">
        <SectionHeading
          eyebrow="FAQ"
          title={<>Questions? <span className="gold-text">We've Got Answers</span></>}
        />

        <div className="space-y-3">
          {faqs.map((f, i) => {
            const isOpen = open === i
            return (
              <div
                key={i}
                className={`overflow-hidden rounded-2xl border bg-white transition-all duration-300 ${
                  isOpen ? 'border-gold shadow-luxury' : 'border-primary/10'
                }`}
              >
                <button
                  onClick={() => setOpen(isOpen ? null : i)}
                  className="flex w-full items-center justify-between gap-4 px-5 py-5 text-left"
                >
                  <span className="heading-font text-base font-semibold text-primary">{f.q}</span>
                  <span
                    className={`grid h-8 w-8 shrink-0 place-items-center rounded-full transition-colors ${
                      isOpen ? 'bg-gold-gradient text-primary' : 'bg-bg text-accent'
                    }`}
                  >
                    {isOpen ? <Minus size={16} /> : <Plus size={16} />}
                  </span>
                </button>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3 }}
                    >
                      <p className="px-5 pb-5 text-sm leading-relaxed text-grayx">{f.a}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

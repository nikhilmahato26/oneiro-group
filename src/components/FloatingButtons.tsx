import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { MessageCircle, Phone } from 'lucide-react'
import { CONTACT, waLink, telLink } from '../data/site'

export default function FloatingButtons() {
  const [show, setShow] = useState(false)

  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 400)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <div className="fixed bottom-5 right-5 z-50 flex flex-col items-end gap-3">
      <AnimatePresence>
        {show && (
          <motion.a
            key="call"
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.5 }}
            href={telLink(CONTACT.office[0])}
            className="grid h-12 w-12 place-items-center rounded-full bg-accent text-white shadow-luxury"
            aria-label="Call ONEIRO"
          >
            <Phone size={20} />
          </motion.a>
        )}
      </AnimatePresence>

      <a
        href={waLink('Hello ONEIRO, I would like to know more about your services.')}
        target="_blank"
        rel="noreferrer"
        className="group relative grid h-14 w-14 place-items-center rounded-full bg-[#25D366] text-white shadow-luxury"
        aria-label="WhatsApp ONEIRO"
      >
        <span className="absolute inset-0 animate-ping rounded-full bg-[#25D366] opacity-40" />
        <MessageCircle size={26} className="relative" />
        <span className="pointer-events-none absolute right-16 whitespace-nowrap rounded-lg bg-primary px-3 py-1.5 text-xs font-semibold text-white opacity-0 shadow-luxury transition-opacity group-hover:opacity-100">
          Chat on WhatsApp
        </span>
      </a>
    </div>
  )
}

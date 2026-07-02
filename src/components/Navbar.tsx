import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X, Phone } from 'lucide-react'
import { NAV_LINKS, CONTACT, telLink } from '../data/site'

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    onScroll()
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <motion.header
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        scrolled ? 'bg-primary/90 py-2 shadow-luxury backdrop-blur-xl' : 'bg-transparent py-4'
      }`}
    >
      <nav className="container-x flex items-center justify-between">
        <a href="#home" className="flex items-center gap-3">
          <img src="/assets/logo.png" alt="ONEIRO Group of Concerns" className="h-12 w-12 rounded-full object-cover ring-1 ring-gold/40 sm:h-14 sm:w-14" />
          <span className="hidden flex-col leading-none sm:flex">
            <span className="heading-font text-lg font-bold tracking-wide text-white">ONEIRO</span>
            <span className="text-[10px] uppercase tracking-[0.28em] text-gold">Group of Concerns</span>
          </span>
        </a>

        <ul className="hidden items-center gap-7 lg:flex">
          {NAV_LINKS.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                className="heading-font text-sm font-medium text-white/85 transition-colors hover:text-gold"
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-3">
          <a href={telLink(CONTACT.office[0])} className="btn-gold hidden !py-2.5 !px-5 text-sm md:inline-flex">
            <Phone size={16} /> Call Now
          </a>
          <button
            onClick={() => setOpen((o) => !o)}
            className="grid h-11 w-11 place-items-center rounded-full border border-white/20 text-white lg:hidden"
            aria-label="Toggle menu"
          >
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="overflow-hidden bg-primary/95 backdrop-blur-xl lg:hidden"
          >
            <ul className="container-x flex flex-col gap-1 py-5">
              {NAV_LINKS.map((l) => (
                <li key={l.href}>
                  <a
                    href={l.href}
                    onClick={() => setOpen(false)}
                    className="heading-font block rounded-lg px-3 py-3 text-white/90 transition-colors hover:bg-white/5 hover:text-gold"
                  >
                    {l.label}
                  </a>
                </li>
              ))}
              <li className="mt-2">
                <a href={telLink(CONTACT.office[0])} className="btn-gold w-full">
                  <Phone size={16} /> Call Now
                </a>
              </li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  )
}

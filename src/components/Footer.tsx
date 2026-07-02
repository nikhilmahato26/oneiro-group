import { MapPin, Phone, Mail, Facebook, Instagram, Youtube, Linkedin, ArrowUp } from 'lucide-react'
import { CONTACT, NAV_LINKS, telLink, waLink } from '../data/site'
import { DIVISIONS } from '../data/divisions'

export default function Footer() {
  return (
    <footer className="relative overflow-hidden bg-dark text-white">
      <div className="pointer-events-none absolute -right-20 -top-20 h-72 w-72 rounded-full bg-gold/5 blur-3xl" />
      <div className="container-x relative grid gap-10 py-16 md:grid-cols-2 lg:grid-cols-4">
        {/* Brand */}
        <div>
          <div className="flex items-center gap-3">
            <img src="/assets/logo.png" alt="ONEIRO" className="h-14 w-14 rounded-full ring-1 ring-gold/40" />
            <div>
              <p className="heading-font text-lg font-bold">ONEIRO</p>
              <p className="text-[10px] uppercase tracking-[0.25em] text-gold">Group of Concerns</p>
            </div>
          </div>
          <p className="mt-4 text-sm leading-relaxed text-white/60">
            Kerala's all-in-one mobility, travel, automotive, logistics and transportation solutions provider.
            One name, many solutions.
          </p>
          <div className="mt-5 flex gap-3">
            {[Facebook, Instagram, Youtube, Linkedin].map((Icon, i) => (
              <a
                key={i}
                href="#"
                className="grid h-9 w-9 place-items-center rounded-full border border-white/15 text-white/70 transition-all hover:border-gold hover:bg-gold hover:text-primary"
              >
                <Icon size={16} />
              </a>
            ))}
          </div>
        </div>

        {/* Divisions */}
        <div>
          <h4 className="heading-font mb-4 text-sm font-bold uppercase tracking-wider text-gold">Business Divisions</h4>
          <ul className="grid gap-2 text-sm text-white/60">
            {DIVISIONS.slice(0, 8).map((d) => (
              <li key={d.id}>
                <a href="#divisions" className="transition-colors hover:text-gold">{d.brand}</a>
              </li>
            ))}
          </ul>
        </div>

        {/* Quick Links */}
        <div>
          <h4 className="heading-font mb-4 text-sm font-bold uppercase tracking-wider text-gold">Quick Links</h4>
          <ul className="grid gap-2 text-sm text-white/60">
            {NAV_LINKS.map((l) => (
              <li key={l.href}>
                <a href={l.href} className="transition-colors hover:text-gold">{l.label}</a>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h4 className="heading-font mb-4 text-sm font-bold uppercase tracking-wider text-gold">Contact</h4>
          <ul className="grid gap-3 text-sm text-white/60">
            <li className="flex items-start gap-2">
              <MapPin size={16} className="mt-0.5 text-gold" /> {CONTACT.headquarters}
            </li>
            <li className="flex items-center gap-2">
              <Phone size={16} className="text-gold" />
              <a href={telLink(CONTACT.founder)} className="hover:text-gold">{CONTACT.founder}</a>
            </li>
            {CONTACT.office.map((o) => (
              <li key={o} className="flex items-center gap-2">
                <Phone size={16} className="text-gold" />
                <a href={telLink(o)} className="hover:text-gold">{o}</a>
              </li>
            ))}
            <li>
              <a href={waLink('Hello ONEIRO!')} target="_blank" rel="noreferrer" className="btn-gold mt-2 !py-2 !px-5 text-xs">
                <Mail size={14} /> Get a Quote
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="container-x flex flex-col items-center justify-between gap-3 py-5 text-center sm:flex-row sm:text-left">
          <p className="text-xs text-white/50">
            © 2026 ONEIRO GROUP OF CONCERNS. All Rights Reserved.
          </p>
          <a href="#home" className="flex items-center gap-2 text-xs text-white/60 transition-colors hover:text-gold">
            Back to top <ArrowUp size={14} />
          </a>
        </div>
      </div>
    </footer>
  )
}

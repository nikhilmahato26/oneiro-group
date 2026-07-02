export const CONTACT = {
  business: 'ONEIRO GROUP OF CONCERNS',
  founder: '+91 7306844861',
  office: ['+91 7510960082', '+91 7592930082'],
  headquarters: 'Kottayam, Kerala',
  serviceArea: 'Entire Kerala',
  // Primary WhatsApp number (founder), digits only for wa.me links
  whatsapp: '917306844861',
}

// Build a WhatsApp deep link with a prefilled message
export const waLink = (message: string, number: string = CONTACT.whatsapp) =>
  `https://wa.me/${number}?text=${encodeURIComponent(message)}`

export const telLink = (num: string) => `tel:${num.replace(/\s+/g, '')}`

export const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Divisions', href: '#divisions' },
  { label: 'Fleet', href: '#fleet' },
  { label: 'Coverage', href: '#coverage' },
  { label: 'FAQ', href: '#faq' },
  { label: 'Contact', href: '#contact' },
]

import { Swiper, SwiperSlide } from 'swiper/react'
import { Autoplay, Pagination } from 'swiper/modules'
import 'swiper/css'
import 'swiper/css/pagination'
import { Star, Quote } from 'lucide-react'
import SectionHeading from './SectionHeading'

const reviews = [
  { text: 'Excellent service and professional team.', name: 'Arun Nair', role: 'Corporate Client' },
  { text: 'Best rental company in Kerala.', name: 'Meera Krishnan', role: 'Self Drive Customer' },
  { text: 'Luxury wedding car was amazing.', name: 'Rahul & Anjali', role: 'Wedding Booking' },
  { text: 'Very reliable logistics partner.', name: 'Suresh Kumar', role: 'Business Owner' },
  { text: 'Affordable and trustworthy.', name: 'Fathima Rasheed', role: 'Tour Package' },
]

export default function Testimonials() {
  return (
    <section className="relative overflow-hidden bg-hero-gradient py-24 text-white">
      <div className="pointer-events-none absolute -left-24 top-10 h-72 w-72 rounded-full bg-gold/10 blur-3xl" />
      <div className="container-x">
        <SectionHeading
          light
          eyebrow="Testimonials"
          title={<>Loved Across <span className="gold-text">Kerala</span></>}
          subtitle="Real experiences from customers who trust ONEIRO for their mobility needs."
        />

        <Swiper
          modules={[Autoplay, Pagination]}
          loop
          slidesPerView={1}
          spaceBetween={24}
          autoplay={{ delay: 3500, disableOnInteraction: false }}
          pagination={{ clickable: true }}
          breakpoints={{ 768: { slidesPerView: 2 }, 1024: { slidesPerView: 3 } }}
          className="!pb-14"
        >
          {reviews.map((r, i) => (
            <SwiperSlide key={i}>
              <div className="glass-card !bg-white/5 flex h-full flex-col border-white/10 p-7">
                <Quote size={34} className="text-gold/60" />
                <div className="mt-3 flex gap-1">
                  {Array.from({ length: 5 }).map((_, s) => (
                    <Star key={s} size={16} className="fill-gold text-gold" />
                  ))}
                </div>
                <p className="mt-4 flex-1 text-lg font-medium leading-relaxed text-white/90">"{r.text}"</p>
                <div className="mt-6 flex items-center gap-3">
                  <div className="grid h-11 w-11 place-items-center rounded-full bg-gold-gradient heading-font font-bold text-primary">
                    {r.name.charAt(0)}
                  </div>
                  <div>
                    <p className="heading-font text-sm font-bold text-white">{r.name}</p>
                    <p className="text-xs text-white/60">{r.role}</p>
                  </div>
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  )
}

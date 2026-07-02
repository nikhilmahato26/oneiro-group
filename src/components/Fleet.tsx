import { Swiper, SwiperSlide } from 'swiper/react'
import { Autoplay, Pagination, EffectCoverflow } from 'swiper/modules'
import 'swiper/css'
import 'swiper/css/pagination'
import 'swiper/css/effect-coverflow'
import SectionHeading from './SectionHeading'

const fleet = [
  { name: 'Sedans', img: 'https://images.unsplash.com/photo-1550355291-bbee04a92027?auto=format&fit=crop&w=900&q=80' },
  { name: 'SUVs', img: 'https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?auto=format&fit=crop&w=900&q=80' },
  { name: 'Luxury Cars', img: 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=900&q=80' },
  { name: 'Mini Bus', img: 'https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?auto=format&fit=crop&w=900&q=80' },
  { name: 'Tourist Bus', img: 'https://images.unsplash.com/photo-1570125909232-eb263c188f7e?auto=format&fit=crop&w=900&q=80' },
  { name: 'Trucks', img: 'https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?auto=format&fit=crop&w=900&q=80' },
  { name: 'Bikes', img: 'https://images.unsplash.com/photo-1558981403-c5f9899a28bc?auto=format&fit=crop&w=900&q=80' },
  { name: 'Harvesters', img: 'https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=900&q=80' },
]

export default function Fleet() {
  return (
    <section id="fleet" className="overflow-hidden bg-bg py-24">
      <div className="container-x">
        <SectionHeading
          eyebrow="Fleet Showcase"
          title={<>A Fleet For <span className="gold-text">Every Journey</span></>}
          subtitle="Premium, well-maintained vehicles across every category — ready when you are."
        />
      </div>

      <Swiper
        modules={[Autoplay, Pagination, EffectCoverflow]}
        effect="coverflow"
        grabCursor
        centeredSlides
        loop
        slidesPerView={1.2}
        spaceBetween={20}
        autoplay={{ delay: 2800, disableOnInteraction: false }}
        pagination={{ clickable: true }}
        coverflowEffect={{ rotate: 0, stretch: 0, depth: 120, modifier: 2, slideShadows: false }}
        breakpoints={{
          640: { slidesPerView: 2.2 },
          1024: { slidesPerView: 3.2 },
        }}
        className="!px-5 !pb-14"
      >
        {fleet.map((f) => (
          <SwiperSlide key={f.name}>
            <div className="group relative h-72 overflow-hidden rounded-2xl shadow-luxury">
              <img
                src={f.img}
                alt={f.name}
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-primary via-primary/20 to-transparent" />
              <div className="absolute bottom-5 left-5">
                <p className="text-[11px] uppercase tracking-[0.2em] text-gold">ONEIRO Fleet</p>
                <h3 className="heading-font text-2xl font-bold text-white">{f.name}</h3>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </section>
  )
}

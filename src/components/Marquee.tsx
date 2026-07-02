import { DIVISIONS } from '../data/divisions'

export default function Marquee() {
  const items = [...DIVISIONS, ...DIVISIONS]
  return (
    <div className="border-y border-white/10 bg-primary py-5">
      <div className="relative flex overflow-hidden">
        <div className="flex min-w-full shrink-0 animate-marquee items-center gap-12 pr-12">
          {items.map((d, i) => (
            <div key={i} className="flex items-center gap-2 whitespace-nowrap">
              <d.icon size={18} className="text-gold" />
              <span className="heading-font text-sm font-medium uppercase tracking-[0.18em] text-white/70">
                {d.brand}
              </span>
              <span className="text-gold/40">◆</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

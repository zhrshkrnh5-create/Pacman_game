import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'
import Reveal from '../components/ui/Reveal.jsx'
import { collections } from '../data/content.js'
import { products } from '../data/products.js'

export default function Collections() {
  const countFor = (slug) => products.filter((p) => p.collections.includes(slug)).length

  return (
    <div>
      <section className="border-b border-beige/60 bg-ivory">
        <div className="shell py-10 lg:py-14">
          <p className="eyebrow mb-3 flex items-center gap-3">
            <span className="h-px w-8 bg-terracotta/60" />
            Collections
          </p>
          <h1 className="display max-w-2xl text-balance text-[38px] sm:text-[48px] lg:text-[56px]">
            Curated for the heart of your home
          </h1>
          <p className="mt-4 max-w-xl text-[15px] leading-relaxed text-brown/80">
            Four small collections, each built around a mood — a texture, a colour, a slower kind of morning.
          </p>
        </div>
      </section>

      <section className="shell py-10 lg:py-14">
        <div className="grid gap-5 lg:grid-cols-2">
          {collections.map((col, i) => (
            <Reveal key={col.slug} delay={i * 80} className={col.span === 'wide' ? 'lg:col-span-2' : ''}>
              <Link
                to={`/shop?collection=${col.slug}`}
                className={`zoom-frame group relative flex overflow-hidden rounded-[28px] bg-charcoal shadow-card ring-1 ring-beige/60 ${
                  col.span === 'wide' ? 'min-h-[380px] lg:min-h-[440px]' : 'min-h-[380px] lg:min-h-[460px]'
                }`}
              >
                <img
                  src={col.image}
                  alt={col.title}
                  loading="lazy"
                  className="absolute inset-0 h-full w-full object-cover"
                />
                <span
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-charcoal/85 via-charcoal/25 to-charcoal/5"
                />
                <span className="relative mt-auto flex w-full items-end justify-between gap-6 p-7 lg:p-9">
                  <span className="max-w-md">
                    <span className="text-[11px] font-medium uppercase tracking-[0.18em] text-beige">
                      {col.subtitle} · {countFor(col.slug)} pieces
                    </span>
                    <span className="mt-2 block font-display text-[30px] leading-tight text-ivory lg:text-[38px]">
                      {col.title}
                    </span>
                    <span className="mt-2 block text-[14px] leading-relaxed text-ivory/80">{col.description}</span>
                  </span>
                  <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-ivory/95 text-charcoal transition-all duration-300 group-hover:bg-terracotta group-hover:text-ivory">
                    <ArrowUpRight size={18} strokeWidth={1.8} />
                  </span>
                </span>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>
    </div>
  )
}

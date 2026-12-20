import { CookingPot, Layers, Leaf } from 'lucide-react'
import { brandValues } from '../../data/content.js'
import Reveal from '../ui/Reveal.jsx'

const icons = {
  leaf: Leaf,
  layers: Layers,
  pot: CookingPot,
}

export default function BrandValues() {
  return (
    <section className="border-y border-beige/60 bg-ivory py-16 lg:py-20" aria-labelledby="brand-values">
      <div className="shell">
        <div className="mx-auto mb-10 max-w-xl text-center">
          <p className="eyebrow mb-3">The Terra &amp; Thread Promise</p>
          <h2 id="brand-values" className="display text-balance text-[32px] sm:text-[40px]">
            Made slowly, made to be lived with
          </h2>
        </div>

        <div className="grid gap-4 md:grid-cols-3 lg:gap-6">
          {brandValues.map((value, i) => {
            const Icon = icons[value.icon] || Leaf
            return (
              <Reveal key={value.title} delay={i * 90}>
                <article className="flex h-full flex-col items-center rounded-card border border-beige/70 bg-cream/70 px-7 py-10 text-center transition-colors duration-500 hover:border-terracotta/30">
                  <span className="grid h-14 w-14 place-items-center rounded-full border border-terracotta/25 bg-ivory text-terracotta">
                    <Icon size={24} strokeWidth={1.4} />
                  </span>
                  <h3 className="mt-6 font-display text-[22px] text-charcoal">{value.title}</h3>
                  <p className="mt-3 max-w-[260px] text-[14.5px] leading-relaxed text-brown/80">
                    {value.text}
                  </p>
                </article>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}

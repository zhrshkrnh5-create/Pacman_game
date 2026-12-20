import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import BrandValues from '../components/home/BrandValues.jsx'
import Button from '../components/ui/Button.jsx'
import Reveal from '../components/ui/Reveal.jsx'

const pillars = [
  {
    label: '01 — Brand philosophy',
    title: 'Slower, warmer living',
    text: 'A kitchen towel is one of the most-used things in your home. We think it should feel wonderful in the hand, look beautiful on the rail, and quietly do its job for years. That belief guides every weave, colour and finish we choose.',
  },
  {
    label: '02 — Material selection',
    title: 'Honest, natural fibres',
    text: 'We work with long-staple cotton, European flax and hand-carved olive wood — materials that age gracefully and feel better with every use. Nothing synthetic, nothing fussy.',
  },
  {
    label: '03 — Product quality',
    title: 'Woven in small batches',
    text: 'Our textiles are woven by family-run mills in northern Portugal. Each piece is pre-washed, checked by hand and finished with details — a knotted fringe, a woven label — that reward a closer look.',
  },
]

export default function About() {
  return (
    <div>
      {/* Hero */}
      <section className="border-b border-beige/60 bg-ivory">
        <div className="shell grid items-center gap-10 py-12 lg:grid-cols-[1.05fr_1fr] lg:gap-16 lg:py-16">
          <div>
            <p className="eyebrow mb-4 flex items-center gap-3">
              <span className="h-px w-8 bg-terracotta/60" />
              About Us
            </p>
            <h1 className="display text-balance text-[40px] uppercase sm:text-[52px] lg:text-[60px]">
              More than just{' '}
              <em className="font-light normal-case italic text-terracotta">kitchen textiles.</em>
            </h1>
            <p className="mt-6 max-w-lg text-[16px] leading-relaxed text-brown/85">
              We believe that the smallest details make a house feel like home. Our kitchen textiles are
              thoughtfully selected to bring warmth, functionality, and timeless beauty into everyday spaces.
            </p>
            <div className="mt-8 flex flex-wrap gap-8">
              <div>
                <p className="font-display text-[34px] leading-none text-charcoal">2,400+</p>
                <p className="mt-1.5 text-[12px] uppercase tracking-[0.14em] text-brown/65">Happy kitchens</p>
              </div>
              <div>
                <p className="font-display text-[34px] leading-none text-charcoal">100%</p>
                <p className="mt-1.5 text-[12px] uppercase tracking-[0.14em] text-brown/65">Natural fibres</p>
              </div>
              <div>
                <p className="font-display text-[34px] leading-none text-charcoal">4.8★</p>
                <p className="mt-1.5 text-[12px] uppercase tracking-[0.14em] text-brown/65">Average rating</p>
              </div>
            </div>
          </div>
          <Reveal className="relative">
            <div className="zoom-frame overflow-hidden rounded-[30px] shadow-soft ring-1 ring-beige/60">
              <img
                src="/images/cat-striped.jpg"
                alt="Cream and rust striped tea towels hanging in a sunlit kitchen"
                className="aspect-[4/4.6] w-full object-cover"
              />
            </div>
            <div className="absolute -bottom-6 -left-4 hidden w-40 overflow-hidden rounded-2xl border-4 border-cream shadow-float sm:block lg:w-48">
              <img src="/images/hero-detail-waffle.jpg" alt="Macro of terracotta waffle weave" className="aspect-square w-full object-cover" />
            </div>
          </Reveal>
        </div>
      </section>

      {/* Pillars */}
      <section className="py-16 lg:py-24">
        <div className="shell">
          <div className="mx-auto mb-12 max-w-xl text-center">
            <p className="eyebrow mb-3">What guides us</p>
            <h2 className="display text-balance text-[32px] sm:text-[40px]">
              A quiet obsession with the everyday
            </h2>
          </div>
          <div className="space-y-12 lg:space-y-16">
            {pillars.map((pillar, i) => (
              <Reveal key={pillar.title}>
                <div
                  className={`grid items-center gap-8 lg:grid-cols-2 lg:gap-16 ${
                    i % 2 === 1 ? 'lg:[&>*:first-child]:order-2' : ''
                  }`}
                >
                  <div className="zoom-frame overflow-hidden rounded-[28px] shadow-card ring-1 ring-beige/60">
                    <img
                      src={['/images/cat-waffle.jpg', '/images/cat-cotton.jpg', '/images/hero-main.jpg'][i]}
                      alt={pillar.title}
                      loading="lazy"
                      className="aspect-[4/3] w-full object-cover"
                    />
                  </div>
                  <div className="max-w-lg">
                    <p className="eyebrow mb-3">{pillar.label}</p>
                    <h3 className="display text-[30px] sm:text-[36px]">{pillar.title}</h3>
                    <p className="mt-4 text-[15.5px] leading-relaxed text-brown/85">{pillar.text}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <BrandValues />

      {/* CTA */}
      <section className="py-16 lg:py-20">
        <div className="shell">
          <div className="flex flex-col items-center gap-6 rounded-[30px] border border-beige/70 bg-ivory px-6 py-12 text-center lg:py-16">
            <p className="eyebrow">Bring a little warmth home</p>
            <h2 className="display max-w-xl text-balance text-[32px] sm:text-[40px]">
              Find the piece your kitchen has been waiting for
            </h2>
            <Button as={Link} to="/shop" size="lg">
              Explore the Collection
              <ArrowRight size={15} />
            </Button>
          </div>
        </div>
      </section>
    </div>
  )
}

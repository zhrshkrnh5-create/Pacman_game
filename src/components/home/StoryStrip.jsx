import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import Button from '../ui/Button.jsx'
import Reveal from '../ui/Reveal.jsx'

export default function StoryStrip() {
  return (
    <section className="py-16 lg:py-24" aria-labelledby="story-strip">
      <div className="shell grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
        <Reveal className="relative order-2 lg:order-1">
          <div className="zoom-frame overflow-hidden rounded-[28px] shadow-soft ring-1 ring-beige/60">
            <img
              src="/images/cat-waffle.jpg"
              alt="Terracotta waffle towels draped over a wooden rail beside a ceramic jug"
              loading="lazy"
              className="aspect-[4/3.4] w-full object-cover"
            />
          </div>
          <div className="absolute -bottom-7 -right-3 hidden w-44 overflow-hidden rounded-2xl border-4 border-cream shadow-float sm:block lg:-right-7 lg:w-52">
            <img
              src="/images/hero-detail-stripe.jpg"
              alt="Folded striped tea towel beside a wooden spoon"
              loading="lazy"
              className="aspect-square w-full object-cover"
            />
          </div>
        </Reveal>

        <Reveal className="order-1 lg:order-2" delay={100}>
          <p className="eyebrow mb-3 flex items-center gap-3">
            <span className="h-px w-8 bg-terracotta/60" />
            Our Story
          </p>
          <h2 id="story-strip" className="display text-balance text-[34px] uppercase sm:text-[42px] lg:text-[46px]">
            More than just <em className="font-light normal-case italic text-terracotta">kitchen textiles.</em>
          </h2>
          <p className="mt-5 max-w-lg text-[16px] leading-relaxed text-brown/85">
            We believe that the smallest details make a house feel like home. Our kitchen textiles are
            thoughtfully selected to bring warmth, functionality, and timeless beauty into everyday spaces.
          </p>
          <p className="mt-4 max-w-lg text-[15px] leading-relaxed text-brown/70">
            Woven in small batches from natural cotton and European linen, every piece is designed to be
            used, washed, loved — and kept for years.
          </p>
          <div className="mt-8">
            <Button as={Link} to="/about" variant="secondary" size="lg">
              Discover Our Story
              <ArrowRight size={15} />
            </Button>
          </div>
        </Reveal>
      </div>
    </section>
  )
}

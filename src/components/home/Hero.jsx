import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, ShieldCheck, Sparkles } from 'lucide-react'
import Button from '../ui/Button.jsx'

export default function Hero() {
  const [tilt, setTilt] = useState({ x: 0, y: 0 })

  const handleMove = (e) => {
    if (window.matchMedia('(pointer: coarse)').matches) return
    const rect = e.currentTarget.getBoundingClientRect()
    setTilt({
      x: (e.clientX - rect.left) / rect.width - 0.5,
      y: (e.clientY - rect.top) / rect.height - 0.5,
    })
  }

  const float = (px, py, depth = 1) => ({
    transform: `translate3d(${tilt.x * px * depth}px, ${tilt.y * py * depth}px, 0)`,
    transition: 'transform 0.5s cubic-bezier(0.22, 0.61, 0.36, 1)',
  })

  return (
    <section className="relative overflow-hidden">
      {/* Soft background wash */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-40 top-0 h-[560px] w-[560px] rounded-full bg-beige/35 blur-3xl"
      />
      <div className="shell relative grid items-center gap-12 py-10 lg:grid-cols-[1.02fr_1fr] lg:gap-14 lg:py-16">
        {/* Left: editorial copy */}
        <div className="max-w-xl">
          <p className="eyebrow flex items-center gap-3 animate-fade-up">
            <span className="h-px w-8 bg-terracotta" />
            Made for slower, warmer moments
          </p>

          <h1 className="display mt-6 animate-fade-up text-[46px] uppercase sm:text-[60px] lg:text-[68px] xl:text-[76px] [animation-delay:80ms]">
            The art of
            <br />
            a beautiful
            <br />
            <em className="font-light normal-case italic text-terracotta">Kitchen.</em>
          </h1>

          <p className="mt-6 max-w-md animate-fade-up text-[16px] leading-relaxed text-brown/85 [animation-delay:160ms] sm:text-[17px]">
            Thoughtfully crafted kitchen textiles that bring warmth, beauty, and everyday comfort to your
            home.
          </p>

          <div className="mt-8 flex animate-fade-up flex-wrap items-center gap-3 [animation-delay:240ms]">
            <Button as={Link} to="/shop" size="lg">
              Explore Collection
              <ArrowRight size={15} />
            </Button>
            <Button as={Link} to="/about" variant="secondary" size="lg">
              Discover Our Story
            </Button>
          </div>

          <div className="mt-9 flex animate-fade-up items-center gap-3 [animation-delay:320ms]">
            <span className="grid h-8 w-8 place-items-center rounded-full bg-ivory text-terracotta ring-1 ring-beige">
              <Sparkles size={14} strokeWidth={1.7} />
            </span>
            <p className="text-[13px] tracking-wide text-brown/80">
              Made for everyday moments. Designed to last.
            </p>
          </div>
        </div>

        {/* Right: lifestyle composition */}
        <div
          className="relative mx-auto w-full max-w-[560px] lg:max-w-none"
          onMouseMove={handleMove}
          onMouseLeave={() => setTilt({ x: 0, y: 0 })}
        >
          {/* Image card */}
          <div
            className="relative overflow-hidden rounded-[32px] bg-ivory shadow-float ring-1 ring-beige/60"
            style={float(6, 5)}
          >
            <img
              src="/images/hero-main.jpg"
              alt="Terracotta waffle and striped kitchen towels hanging on a wooden rail in a sunlit kitchen"
              className="aspect-[4/5] w-full object-cover sm:aspect-[5/5.4]"
              fetchpriority="high"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-t from-charcoal/25 via-transparent to-transparent"
            />

            {/* Trust chip */}
            <div className="absolute bottom-5 left-5 flex items-center gap-2.5 rounded-pill bg-ivory/90 px-4 py-2.5 shadow-soft backdrop-blur-md">
              <ShieldCheck size={16} strokeWidth={1.7} className="text-terracotta" />
              <span className="text-[12px] font-medium tracking-wide text-charcoal">
                Pre-washed · 100% natural cotton
              </span>
            </div>
          </div>

          {/* Floating card: New arrivals */}
          <div
            className="absolute -right-2 top-6 z-10 hidden w-[228px] animate-fade-up rounded-2xl border border-ivory/70 bg-ivory/85 p-3 shadow-float backdrop-blur-md sm:block lg:-right-6 lg:top-10 [animation-delay:380ms]"
            style={float(-18, -12)}
          >
            <div className="flex items-center gap-3">
              <img
                src="/images/hero-detail-waffle.jpg"
                alt=""
                className="h-14 w-14 shrink-0 rounded-xl object-cover"
              />
              <div>
                <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-terracotta">
                  New Arrivals
                </p>
                <p className="mt-1 font-display text-[14px] leading-snug text-charcoal">
                  Discover our latest kitchen collection.
                </p>
              </div>
            </div>
            <Link
              to="/shop?sort=newest"
              className="mt-3 flex items-center justify-between rounded-xl bg-cream px-3 py-2 text-[11px] font-medium uppercase tracking-[0.14em] text-charcoal transition hover:bg-beige/60"
            >
              Shop new in
              <ArrowRight size={13} />
            </Link>
          </div>

          {/* Floating card: Premium quality */}
          <div
            className="absolute -left-2 bottom-16 z-10 w-[236px] animate-fade-up rounded-2xl border border-ivory/70 bg-ivory/88 p-4 shadow-float backdrop-blur-md sm:-left-4 lg:-left-8 [animation-delay:460ms]"
            style={float(16, 12)}
          >
            <div className="flex items-start gap-3">
              <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-terracotta/10 text-terracotta">
                <Sparkles size={16} strokeWidth={1.7} />
              </span>
              <div>
                <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-terracotta">
                  Premium Quality
                </p>
                <p className="mt-1 font-display text-[14px] leading-snug text-charcoal">
                  Soft, absorbent &amp; thoughtfully designed.
                </p>
              </div>
            </div>
          </div>

          {/* Small detail tile */}
          <div
            className="absolute -bottom-5 right-8 z-10 hidden h-24 w-24 overflow-hidden rounded-2xl border-4 border-cream shadow-float md:block"
            style={float(-8, 6)}
          >
            <img src="/images/hero-detail-stripe.jpg" alt="" className="h-full w-full object-cover" />
          </div>
        </div>
      </div>
    </section>
  )
}

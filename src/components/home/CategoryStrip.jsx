import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'
import { categories } from '../../data/products.js'
import Reveal from '../ui/Reveal.jsx'

export default function CategoryStrip() {
  return (
    <section className="py-12 lg:py-16" aria-labelledby="shop-by-category">
      <div className="shell">
        <div className="mb-7 flex items-end justify-between gap-4">
          <div>
            <p className="eyebrow mb-2">خرید بر اساس دسته‌بندی</p>
            <h2 id="shop-by-category" className="display text-[28px] sm:text-[34px]">
              محبوب همیشگی‌تان را پیدا کنید
            </h2>
          </div>
          <Link
            to="/shop"
            className="hidden items-center gap-1.5 whitespace-nowrap text-[12px] font-medium text-brown transition hover:text-terracotta sm:inline-flex"
          >
            مشاهده همه محصولات
            <ArrowUpRight size={14} className="rtl:-scale-x-100" />
          </Link>
        </div>

        <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4 lg:gap-5">
          {categories.map((cat, i) => (
            <Reveal key={cat.slug} delay={i * 80}>
              <Link
                to={`/shop?category=${cat.slug}`}
                className="group flex h-full flex-col rounded-card border border-beige/60 bg-ivory p-2.5 shadow-card transition-all duration-500 ease-silk hover:-translate-y-1 hover:border-terracotta/30 hover:shadow-soft sm:p-3"
              >
                <div className="zoom-frame relative aspect-[4/5] overflow-hidden rounded-[18px] bg-cream">
                  <img
                    src={cat.image}
                    alt={cat.name}
                    loading="lazy"
                    className="h-full w-full object-cover"
                  />
                </div>
                <div className="flex flex-1 items-end justify-between gap-3 px-1.5 pb-1.5 pt-4">
                  <div className="min-w-0">
                    <h3 className="font-display text-[17px] font-medium leading-snug text-charcoal sm:text-[19px]">
                      {cat.name}
                    </h3>
                    <p className="mt-1.5 hidden text-[12.5px] leading-snug text-brown/70 sm:block">
                      {cat.description}
                    </p>
                  </div>
                  <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full border border-charcoal/15 text-charcoal transition-all duration-300 group-hover:border-terracotta group-hover:bg-terracotta group-hover:text-ivory">
                    <ArrowUpRight size={15} strokeWidth={1.8} className="rtl:-scale-x-100" />
                  </span>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

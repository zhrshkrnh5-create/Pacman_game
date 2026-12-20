import { useEffect, useMemo, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import {
  ArrowRight,
  Check,
  ChevronDown,
  Heart,
  Leaf,
  RotateCcw,
  ShieldCheck,
  ShoppingBag,
  Truck,
  ZoomIn,
} from 'lucide-react'
import { useStore } from '../context/StoreContext.jsx'
import {
  getCategoryBySlug,
  getProductById,
  getProductBySlug,
  getRelatedProducts,
} from '../data/products.js'
import { discountPercent, formatNumber, formatPrice, formatRating, toPersianDigits } from '../lib/format.js'
import ProductCard from '../components/product/ProductCard.jsx'
import Button from '../components/ui/Button.jsx'
import QuantityStepper from '../components/ui/QuantityStepper.jsx'
import Reveal from '../components/ui/Reveal.jsx'
import SectionHeading from '../components/ui/SectionHeading.jsx'
import Stars from '../components/ui/Stars.jsx'

const FEEL_PILLS = [
  { icon: Leaf, label: 'پیش‌شسته' },
  { icon: ShieldCheck, label: 'الیاف طبیعی' },
  { icon: RotateCcw, label: 'ساخت پرتغال' },
]

function Accordion({ items }) {
  const [open, setOpen] = useState(0)
  return (
    <div className="divide-y divide-beige/70 border-y border-beige/70">
      {items.map((item, i) => {
        const isOpen = open === i
        return (
          <div key={item.title}>
            <button
              type="button"
              onClick={() => setOpen(isOpen ? -1 : i)}
              aria-expanded={isOpen}
              className="flex w-full items-center justify-between gap-4 py-4 text-start"
            >
              <span className="text-[13px] font-semibold text-charcoal">{item.title}</span>
              <ChevronDown
                size={16}
                strokeWidth={1.7}
                className={`shrink-0 text-brown transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`}
              />
            </button>
            <div
              className={`grid transition-all duration-500 ease-silk ${
                isOpen ? 'grid-rows-[1fr] pb-4 opacity-100' : 'grid-rows-[0fr] opacity-0'
              }`}
            >
              <div className="overflow-hidden">
                <p className="text-[14.5px] leading-relaxed text-brown/85">{item.body}</p>
              </div>
            </div>
          </div>
        )
      })}
    </div>
  )
}

export default function ProductDetail() {
  const { slug } = useParams()
  const product = getProductBySlug(slug)
  const { addToCart, toggleWishlist, wishlist, addRecentlyViewed, recentlyViewed } = useStore()

  const [activeImage, setActiveImage] = useState(0)
  const [colorIndex, setColorIndex] = useState(0)
  const [qty, setQty] = useState(1)
  const [zoom, setZoom] = useState({ active: false, x: 50, y: 50 })

  useEffect(() => {
    if (!product) return
    addRecentlyViewed(product.id)
    setActiveImage(0)
    setColorIndex(0)
    setQty(1)
  }, [product, addRecentlyViewed])

  const related = useMemo(() => (product ? getRelatedProducts(product, 4) : []), [product])
  const recent = useMemo(
    () =>
      recentlyViewed
        .filter((id) => id !== product?.id)
        .map(getProductById)
        .filter(Boolean)
        .slice(0, 4),
    [recentlyViewed, product],
  )

  if (!product) {
    return (
      <section className="shell flex flex-col items-center py-28 text-center">
        <p className="eyebrow mb-3">پیدا نشد</p>
        <h1 className="display text-[32px] sm:text-[38px]">این محصول را پیدا نکردیم</h1>
        <p className="mt-3 max-w-md text-[15px] leading-relaxed text-brown/75">
          شاید جابه‌جا یا تغییرنام داده شده است. همه مجموعه را ببینید تا چیز به‌همان‌زیبایی کشف کنید.
        </p>
        <Button as={Link} to="/shop" className="mt-7">
          بازگشت به فروشگاه
          <ArrowRight size={14} className="rtl:rotate-180" />
        </Button>
      </section>
    )
  }

  const category = getCategoryBySlug(product.category)
  const discount = discountPercent(product.price, product.compareAt)
  const selectedColor = product.colors[colorIndex]
  const wished = wishlist.includes(product.id)

  const accordionItems = [
    { title: 'توضیحات محصول', body: product.description },
    {
      title: 'جنس و پارچه',
      body: `${product.material}. در دسته‌های کوچک از الیاف طبیعی بافته و با دست تکمیل شده تا حسی نرم و ماندگار داشته باشد.`,
    },
    {
      title: 'ابعاد',
      body: `${product.dimensions}. اندازه‌ها به‌صورت تخت گرفته شده‌اند؛ تغییرات جزئی بخشی طبیعی از فرآیند بافت است.`,
    },
    { title: 'راهنمای شست‌وشو', body: product.care },
    { title: 'اطلاعات ارسال', body: product.shipping },
  ]

  return (
    <div>
      {/* Breadcrumbs */}
      <nav aria-label="مسیر صفحه" className="shell pt-6">
        <ol className="flex flex-wrap items-center gap-2 text-[12px] text-brown/65">
          <li>
            <Link to="/" className="transition hover:text-terracotta">
              خانه
            </Link>
          </li>
          <li aria-hidden="true">/</li>
          <li>
            <Link to="/shop" className="transition hover:text-terracotta">
              فروشگاه
            </Link>
          </li>
          <li aria-hidden="true">/</li>
          <li>
            <Link to={`/shop?category=${product.category}`} className="transition hover:text-terracotta">
              {category?.name}
            </Link>
          </li>
          <li aria-hidden="true">/</li>
          <li className="text-charcoal">{product.name}</li>
        </ol>
      </nav>

      <section className="shell grid gap-10 py-8 lg:grid-cols-[1.05fr_1fr] lg:gap-14 lg:py-12">
        {/* Gallery */}
        <div className="flex flex-col-reverse gap-4 sm:flex-row">
          <div className="no-scrollbar flex gap-3 overflow-x-auto sm:flex-col sm:overflow-visible">
            {product.images.map((img, i) => (
              <button
                key={img + i}
                type="button"
                onClick={() => setActiveImage(i)}
                aria-label={`مشاهده تصویر ${toPersianDigits(i + 1)} از ${toPersianDigits(product.images.length)}`}
                aria-current={activeImage === i}
                className={`h-20 w-16 shrink-0 overflow-hidden rounded-xl bg-ivory ring-1 transition-all duration-300 sm:h-24 sm:w-20 ${
                  activeImage === i
                    ? 'ring-2 ring-terracotta'
                    : 'opacity-70 ring-beige/70 hover:opacity-100'
                }`}
              >
                <img src={img} alt="" className="h-full w-full object-cover" loading="lazy" />
              </button>
            ))}
          </div>

          <div className="relative flex-1">
            <div
              className="group relative aspect-[4/5] cursor-zoom-in overflow-hidden rounded-[28px] bg-ivory shadow-card ring-1 ring-beige/60"
              onMouseEnter={() => setZoom((z) => ({ ...z, active: true }))}
              onMouseLeave={() => setZoom({ active: false, x: 50, y: 50 })}
              onMouseMove={(e) => {
                const rect = e.currentTarget.getBoundingClientRect()
                setZoom({
                  active: true,
                  x: ((e.clientX - rect.left) / rect.width) * 100,
                  y: ((e.clientY - rect.top) / rect.height) * 100,
                })
              }}
            >
              <img
                key={product.images[activeImage]}
                src={product.images[activeImage]}
                alt={`${product.name} — تصویر ${toPersianDigits(activeImage + 1)}`}
                className="h-full w-full animate-fade-in object-cover transition-transform duration-200 ease-out"
                style={
                  zoom.active
                    ? { transform: 'scale(1.9)', transformOrigin: `${zoom.x}% ${zoom.y}%` }
                    : undefined
                }
              />
              {discount && (
                <span className="pointer-events-none absolute start-4 top-4 rounded-pill bg-terracotta px-3 py-1.5 text-[11px] font-semibold text-ivory">
                  {toPersianDigits(discount)}٪ تخفیف
                </span>
              )}
              {!product.inStock && (
                <span className="pointer-events-none absolute start-4 top-4 rounded-pill bg-charcoal px-3 py-1.5 text-[11px] font-semibold text-ivory">
                  ناموجود
                </span>
              )}
              <span className="pointer-events-none absolute bottom-4 end-4 hidden items-center gap-1.5 rounded-pill bg-ivory/90 px-3 py-1.5 text-[11px] font-medium text-charcoal backdrop-blur transition-opacity duration-300 group-hover:opacity-0 sm:inline-flex">
                <ZoomIn size={13} /> بزرگ‌نمایی با حرکت موس
              </span>
            </div>
          </div>
        </div>

        {/* Purchase panel */}
        <div className="lg:sticky lg:top-24 lg:self-start">
          <p className="eyebrow mb-3">{category?.name}</p>
          <h1 className="display text-balance text-[30px] sm:text-[38px]">{product.name}</h1>

          <div className="mt-3 flex flex-wrap items-center gap-3">
            <Stars rating={product.rating} size={15} showValue />
            <a
              href="#reviews"
              className="text-[13px] text-brown/70 underline-offset-2 hover:text-terracotta hover:underline"
            >
              {formatNumber(product.reviewCount)} نظر
            </a>
          </div>

          <div className="mt-5 flex flex-wrap items-baseline gap-3">
            <span className="font-display text-[26px] font-semibold text-charcoal">
              {formatPrice(product.price)}
            </span>
            {product.compareAt && (
              <span className="text-[16px] text-taupe line-through">{formatPrice(product.compareAt)}</span>
            )}
            {discount && (
              <span className="rounded-pill bg-terracotta/10 px-2.5 py-1 text-[11px] font-semibold text-terracotta">
                {toPersianDigits(discount)}٪ صرفه‌جویی
              </span>
            )}
          </div>

          <p className="mt-5 max-w-lg text-[15.5px] leading-relaxed text-brown/85">{product.tagline}</p>

          {/* Colour */}
          <div className="mt-7">
            <p className="mb-3 text-[13px] font-semibold text-charcoal">
              رنگ: <span className="font-normal text-brown">{selectedColor.name}</span>
            </p>
            <div className="flex flex-wrap items-center gap-2.5">
              {product.colors.map((color, i) => (
                <button
                  key={color.name}
                  type="button"
                  onClick={() => setColorIndex(i)}
                  aria-label={color.name}
                  aria-pressed={colorIndex === i}
                  title={color.name}
                  className={`grid h-10 w-10 place-items-center rounded-full transition-all duration-300 ${
                    colorIndex === i
                      ? 'ring-2 ring-terracotta ring-offset-2 ring-offset-cream'
                      : 'ring-1 ring-charcoal/15 hover:ring-charcoal/35'
                  }`}
                  style={{ backgroundColor: color.hex }}
                >
                  {colorIndex === i && (
                    <Check
                      size={14}
                      strokeWidth={2.4}
                      className={color.light ? 'text-charcoal' : 'text-ivory'}
                    />
                  )}
                </button>
              ))}
            </div>
          </div>

          {/* Qty + actions */}
          <div className="mt-7 flex flex-wrap items-center gap-3">
            <QuantityStepper value={qty} onChange={setQty} label="تعداد" />
            <Button
              type="button"
              size="lg"
              className="min-w-[200px] flex-1"
              disabled={!product.inStock}
              onClick={() => addToCart(product, { color: selectedColor, qty })}
            >
              <ShoppingBag size={15} />
              {product.inStock ? 'افزودن به سبد خرید' : 'ناموجود'}
            </Button>
            <button
              type="button"
              onClick={() => toggleWishlist(product)}
              aria-pressed={wished}
              aria-label={wished ? 'حذف از علاقه‌مندی‌ها' : 'افزودن به علاقه‌مندی‌ها'}
              className={`grid h-12 w-12 shrink-0 place-items-center rounded-full border transition-all duration-300 ${
                wished
                  ? 'border-terracotta bg-terracotta/10 text-terracotta'
                  : 'border-charcoal/20 text-charcoal hover:border-terracotta hover:text-terracotta'
              }`}
            >
              <Heart size={18} strokeWidth={1.7} className={wished ? 'fill-terracotta' : ''} />
            </button>
          </div>

          {/* Feel pills */}
          <div className="mt-6 flex flex-wrap gap-2">
            {FEEL_PILLS.map((pill) => (
              <span
                key={pill.label}
                className="inline-flex items-center gap-1.5 rounded-pill border border-beige bg-ivory px-3 py-1.5 text-[12px] text-brown"
              >
                <pill.icon size={13} strokeWidth={1.7} className="text-terracotta" />
                {pill.label}
              </span>
            ))}
          </div>

          {/* Shipping note */}
          <div className="mt-6 flex items-start gap-3 rounded-2xl bg-ivory px-4 py-3.5 ring-1 ring-beige/60">
            <Truck size={18} strokeWidth={1.5} className="mt-0.5 shrink-0 text-terracotta" />
            <p className="text-[13px] leading-relaxed text-brown/85">
              ارسال عادی رایگان برای سفارش‌های بالای ۷۵۰٬۰۰۰ تومان. ارسال از استودیوی ما در لیسبون طی ۱
              تا ۲ روز کاری.
            </p>
          </div>

          {/* Accordions */}
          <div className="mt-7">
            <Accordion items={accordionItems} />
          </div>
        </div>
      </section>

      {/* Reviews */}
      <section id="reviews" className="border-y border-beige/60 bg-ivory py-14 lg:py-20">
        <div className="shell">
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="eyebrow mb-3">نظرات مشتریان</p>
              <h2 className="display text-[28px] sm:text-[34px]">دوست‌داشته‌شده در آشپزخانه‌های واقعی</h2>
            </div>
            <div className="flex items-center gap-4 rounded-2xl border border-beige/70 bg-cream px-5 py-4">
              <span className="font-display text-[36px] font-semibold leading-none text-charcoal">
                {formatRating(product.rating)}
              </span>
              <div>
                <Stars rating={product.rating} size={15} />
                <p className="mt-1 text-[12px] text-brown/70">
                  بر اساس {formatNumber(product.reviewCount)} نظر
                </p>
              </div>
            </div>
          </div>

          <div className="mt-9 grid gap-4 md:grid-cols-3 lg:gap-5">
            {product.reviews.map((review, i) => (
              <Reveal key={review.author + i} delay={i * 80}>
                <article className="flex h-full flex-col rounded-card border border-beige/70 bg-cream/70 p-6">
                  <Stars rating={review.rating} size={13} />
                  <h3 className="mt-3 font-display text-[18px] font-medium text-charcoal">{review.title}</h3>
                  <p className="mt-2 flex-1 text-[14px] leading-relaxed text-brown/85">{review.text}</p>
                  <p className="mt-5 text-[12px] text-brown/60">
                    {review.author} · {review.city} · {review.date}
                  </p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Related */}
      <section className="py-14 lg:py-20">
        <div className="shell">
          <SectionHeading
            eyebrow="شاید این‌ها را هم دوست داشته باشید"
            title="محصولات مرتبط"
            action={
              <Button as={Link} to={`/shop?category=${product.category}`} variant="outline">
                محصولات بیشتر در {category?.short}
                <ArrowRight size={14} className="rtl:rotate-180" />
              </Button>
            }
          />
          <div className="mt-9 grid grid-cols-2 gap-x-3 gap-y-9 sm:gap-x-5 lg:grid-cols-4 lg:gap-x-6">
            {related.map((item, i) => (
              <Reveal key={item.id} delay={(i % 4) * 70}>
                <ProductCard product={item} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Recently viewed */}
      {recent.length > 0 && (
        <section className="border-t border-beige/60 py-14 lg:py-16">
          <div className="shell">
            <SectionHeading eyebrow="از همان‌جا که رها کردید" title="بازدیدهای اخیر" />
            <div className="mt-8 grid grid-cols-2 gap-x-3 gap-y-9 sm:gap-x-5 lg:grid-cols-4 lg:gap-x-6">
              {recent.map((item) => (
                <ProductCard key={item.id} product={item} />
              ))}
            </div>
          </div>
        </section>
      )}
    </div>
  )
}

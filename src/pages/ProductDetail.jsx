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
import { discountPercent, formatPrice } from '../lib/format.js'
import ProductCard from '../components/product/ProductCard.jsx'
import Button from '../components/ui/Button.jsx'
import QuantityStepper from '../components/ui/QuantityStepper.jsx'
import Reveal from '../components/ui/Reveal.jsx'
import SectionHeading from '../components/ui/SectionHeading.jsx'
import Stars from '../components/ui/Stars.jsx'

const FEEL_PILLS = [
  { icon: Leaf, label: 'Pre-washed' },
  { icon: ShieldCheck, label: 'Natural fibres' },
  { icon: RotateCcw, label: 'Made in Portugal' },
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
              className="flex w-full items-center justify-between gap-4 py-4 text-left"
            >
              <span className="text-[12px] font-semibold uppercase tracking-[0.16em] text-charcoal">
                {item.title}
              </span>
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
        <p className="eyebrow mb-3">Not found</p>
        <h1 className="display text-[38px]">We couldn’t find that piece</h1>
        <p className="mt-3 max-w-md text-[15px] text-brown/75">
          It may have been moved or renamed. Explore the full collection to discover something just as lovely.
        </p>
        <Button as={Link} to="/shop" className="mt-7">
          Back to the shop
          <ArrowRight size={14} />
        </Button>
      </section>
    )
  }

  const category = getCategoryBySlug(product.category)
  const discount = discountPercent(product.price, product.compareAt)
  const selectedColor = product.colors[colorIndex]
  const wished = wishlist.includes(product.id)

  const accordionItems = [
    { title: 'Product Description', body: product.description },
    { title: 'Material & Fabric', body: `${product.material}. Woven in small batches from natural fibres and finished by hand for a soft, durable handfeel.` },
    { title: 'Dimensions', body: `${product.dimensions}. Measurements are taken flat; small variations are a natural part of the weaving process.` },
    { title: 'Care Instructions', body: product.care },
    { title: 'Shipping Information', body: product.shipping },
  ]

  return (
    <div>
      {/* Breadcrumbs */}
      <nav aria-label="Breadcrumb" className="shell pt-6">
        <ol className="flex flex-wrap items-center gap-2 text-[12px] text-brown/65">
          <li><Link to="/" className="transition hover:text-terracotta">Home</Link></li>
          <li aria-hidden="true">/</li>
          <li><Link to="/shop" className="transition hover:text-terracotta">Shop</Link></li>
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
                aria-label={`View image ${i + 1} of ${product.images.length}`}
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
                alt={`${product.name} — image ${activeImage + 1}`}
                className="h-full w-full animate-fade-in object-cover transition-transform duration-200 ease-out"
                style={
                  zoom.active
                    ? { transform: 'scale(1.9)', transformOrigin: `${zoom.x}% ${zoom.y}%` }
                    : undefined
                }
              />
              {discount && (
                <span className="pointer-events-none absolute left-4 top-4 rounded-pill bg-terracotta px-3 py-1.5 text-[11px] font-semibold uppercase tracking-[0.12em] text-ivory">
                  −{discount}% off
                </span>
              )}
              {!product.inStock && (
                <span className="pointer-events-none absolute left-4 top-4 rounded-pill bg-charcoal px-3 py-1.5 text-[11px] font-semibold uppercase tracking-[0.12em] text-ivory">
                  Sold out
                </span>
              )}
              <span className="pointer-events-none absolute bottom-4 right-4 hidden items-center gap-1.5 rounded-pill bg-ivory/90 px-3 py-1.5 text-[11px] font-medium uppercase tracking-[0.12em] text-charcoal backdrop-blur transition-opacity duration-300 group-hover:opacity-0 sm:inline-flex">
                <ZoomIn size={13} /> Hover to zoom
              </span>
            </div>
          </div>
        </div>

        {/* Purchase panel */}
        <div className="lg:sticky lg:top-24 lg:self-start">
          <p className="eyebrow mb-3">{category?.name}</p>
          <h1 className="display text-balance text-[34px] sm:text-[42px]">{product.name}</h1>

          <div className="mt-3 flex flex-wrap items-center gap-3">
            <Stars rating={product.rating} size={15} showValue />
            <a href="#reviews" className="text-[13px] text-brown/70 underline-offset-2 hover:text-terracotta hover:underline">
              {product.reviewCount} reviews
            </a>
          </div>

          <div className="mt-5 flex flex-wrap items-baseline gap-3">
            <span className="font-display text-[30px] text-charcoal">{formatPrice(product.price)}</span>
            {product.compareAt && (
              <span className="text-[18px] text-taupe line-through">{formatPrice(product.compareAt)}</span>
            )}
            {discount && (
              <span className="rounded-pill bg-terracotta/10 px-2.5 py-1 text-[11px] font-semibold uppercase tracking-[0.12em] text-terracotta">
                Save {discount}%
              </span>
            )}
          </div>

          <p className="mt-5 max-w-lg text-[15.5px] leading-relaxed text-brown/85">{product.tagline}</p>

          {/* Colour */}
          <div className="mt-7">
            <p className="mb-3 text-[12px] font-semibold uppercase tracking-[0.16em] text-charcoal">
              Colour: <span className="font-normal normal-case tracking-normal text-brown">{selectedColor.name}</span>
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
                      className={['Ivory', 'Cream', 'Soft Beige'].includes(color.name) ? 'text-charcoal' : 'text-ivory'}
                    />
                  )}
                </button>
              ))}
            </div>
          </div>

          {/* Qty + actions */}
          <div className="mt-7 flex flex-wrap items-center gap-3">
            <QuantityStepper value={qty} onChange={setQty} label="Quantity" />
            <Button
              type="button"
              size="lg"
              className="min-w-[200px] flex-1"
              disabled={!product.inStock}
              onClick={() => addToCart(product, { color: selectedColor, qty })}
            >
              <ShoppingBag size={15} />
              {product.inStock ? 'Add to Cart' : 'Sold Out'}
            </Button>
            <button
              type="button"
              onClick={() => toggleWishlist(product)}
              aria-pressed={wished}
              aria-label={wished ? 'Remove from wishlist' : 'Add to wishlist'}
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
              Complimentary standard shipping on orders over €75. Dispatched from our Lisbon studio within
              1–2 business days.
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
              <p className="eyebrow mb-3">Customer Reviews</p>
              <h2 className="display text-[32px] sm:text-[38px]">Loved in real kitchens</h2>
            </div>
            <div className="flex items-center gap-4 rounded-2xl border border-beige/70 bg-cream px-5 py-4">
              <span className="font-display text-[40px] leading-none text-charcoal">{product.rating.toFixed(1)}</span>
              <div>
                <Stars rating={product.rating} size={15} />
                <p className="mt-1 text-[12px] text-brown/70">Based on {product.reviewCount} reviews</p>
              </div>
            </div>
          </div>

          <div className="mt-9 grid gap-4 md:grid-cols-3 lg:gap-5">
            {product.reviews.map((review, i) => (
              <Reveal key={review.author + i} delay={i * 80}>
                <article className="flex h-full flex-col rounded-card border border-beige/70 bg-cream/70 p-6">
                  <Stars rating={review.rating} size={13} />
                  <h3 className="mt-3 font-display text-[19px] text-charcoal">{review.title}</h3>
                  <p className="mt-2 flex-1 text-[14px] leading-relaxed text-brown/85">{review.text}</p>
                  <p className="mt-5 text-[12px] uppercase tracking-[0.12em] text-brown/60">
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
            eyebrow="You may also love"
            title="Related Pieces"
            action={
              <Button as={Link} to={`/shop?category=${product.category}`} variant="outline">
                More in {category?.short}
                <ArrowRight size={14} />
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
            <SectionHeading eyebrow="Pick up where you left off" title="Recently Viewed" />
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

import { Heart, Plus } from 'lucide-react'
import { Link } from 'react-router-dom'
import { useStore } from '../../context/StoreContext.jsx'
import { discountPercent, formatPrice, toPersianDigits } from '../../lib/format.js'
import Stars from '../ui/Stars.jsx'

export default function ProductCard({ product, className = '' }) {
  const { addToCart, toggleWishlist, wishlist } = useStore()
  const wished = wishlist.includes(product.id)
  const discount = discountPercent(product.price, product.compareAt)
  const [primary, secondary] = product.images

  return (
    <article className={`group flex flex-col ${className}`}>
      <div className="relative aspect-[4/5] overflow-hidden rounded-card bg-ivory shadow-card ring-1 ring-beige/50">
        <Link
          to={`/product/${product.slug}`}
          className="absolute inset-0 block"
          aria-label={`مشاهده ${product.name}`}
        >
          <img
            src={primary}
            alt={product.name}
            loading="lazy"
            className="absolute inset-0 h-full w-full object-cover transition-all duration-[900ms] ease-silk group-hover:scale-[1.04] group-hover:opacity-0"
          />
          {secondary && (
            <img
              src={secondary}
              alt=""
              aria-hidden="true"
              loading="lazy"
              className="absolute inset-0 h-full w-full scale-[1.04] object-cover opacity-0 transition-all duration-[900ms] ease-silk group-hover:scale-100 group-hover:opacity-100"
            />
          )}
        </Link>

        {/* Badges */}
        <div className="pointer-events-none absolute start-3 top-3 z-10 flex flex-col items-start gap-1.5">
          {discount && (
            <span className="rounded-pill bg-terracotta px-2.5 py-1 text-[10px] font-semibold text-ivory">
              {toPersianDigits(discount)}٪ تخفیف
            </span>
          )}
          {product.badge && (
            <span className="rounded-pill bg-ivory/95 px-2.5 py-1 text-[10px] font-semibold text-charcoal backdrop-blur">
              {product.badge}
            </span>
          )}
          {!product.inStock && (
            <span className="rounded-pill bg-charcoal px-2.5 py-1 text-[10px] font-semibold text-ivory">
              ناموجود
            </span>
          )}
        </div>

        {/* Wishlist */}
        <button
          type="button"
          onClick={() => toggleWishlist(product)}
          aria-label={wished ? `حذف ${product.name} از علاقه‌مندی‌ها` : `افزودن ${product.name} به علاقه‌مندی‌ها`}
          aria-pressed={wished}
          className="absolute end-3 top-3 z-10 grid h-9 w-9 place-items-center rounded-full bg-ivory/90 text-charcoal shadow-card backdrop-blur transition-all duration-300 hover:scale-105 hover:text-terracotta"
        >
          <Heart size={16} strokeWidth={1.7} className={wished ? 'fill-terracotta text-terracotta' : ''} />
        </button>

        {/* Quick add */}
        {product.inStock && (
          <div className="absolute inset-x-3 bottom-3 z-10 translate-y-0 opacity-100 transition-all duration-500 ease-silk md:translate-y-3 md:opacity-0 md:group-hover:translate-y-0 md:group-hover:opacity-100">
            <button
              type="button"
              onClick={() => addToCart(product, { qty: 1 })}
              className="flex w-full items-center justify-center gap-2 rounded-pill bg-terracotta/95 py-2.5 text-[12px] font-medium text-ivory shadow-soft backdrop-blur transition-colors hover:bg-rust"
            >
              <Plus size={13} strokeWidth={2} />
              افزودن سریع
            </button>
          </div>
        )}
      </div>

      <div className="flex flex-1 flex-col px-1 pt-4">
        <div className="mb-2 flex items-center gap-1.5" aria-label="رنگ‌های موجود">
          {product.colors.slice(0, 4).map((color) => (
            <span
              key={color.name}
              title={color.name}
              className="h-3 w-3 rounded-full ring-1 ring-charcoal/10"
              style={{ backgroundColor: color.hex }}
            />
          ))}
        </div>

        <h3 className="font-display text-[17px] font-medium leading-snug text-charcoal">
          <Link to={`/product/${product.slug}`} className="transition-colors hover:text-terracotta">
            {product.name}
          </Link>
        </h3>

        <div className="mt-1.5 flex items-center justify-between gap-3">
          <p className="flex flex-wrap items-baseline gap-2">
            <span className="whitespace-nowrap text-[14px] font-medium text-charcoal">
              {formatPrice(product.price)}
            </span>
            {product.compareAt && (
              <span className="whitespace-nowrap text-[12px] text-taupe line-through">
                {formatPrice(product.compareAt)}
              </span>
            )}
          </p>
          <Stars rating={product.rating} size={12} />
        </div>
      </div>
    </article>
  )
}

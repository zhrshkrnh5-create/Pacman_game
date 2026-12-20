import { Link } from 'react-router-dom'
import { ArrowRight, Heart } from 'lucide-react'
import { useStore } from '../context/StoreContext.jsx'
import { getProductById } from '../data/products.js'
import { formatNumber } from '../lib/format.js'
import ProductCard from '../components/product/ProductCard.jsx'
import Button from '../components/ui/Button.jsx'

export default function Wishlist() {
  const { wishlist } = useStore()
  const items = wishlist.map(getProductById).filter(Boolean)

  return (
    <div>
      <section className="border-b border-beige/60 bg-ivory">
        <div className="shell py-10 lg:py-14">
          <p className="eyebrow mb-3 flex items-center gap-3">
            <span className="h-px w-8 bg-terracotta/60" />
            ذخیره‌شده برای بعد
          </p>
          <h1 className="display text-[34px] sm:text-[44px] lg:text-[50px]">علاقه‌مندی‌های شما</h1>
          <p className="mt-3 text-[15px] text-brown/80">
            {items.length > 0
              ? `${formatNumber(items.length)} محصول را برای بعد کنار گذاشته‌اید.`
              : 'روی قلب هر محصول بزنید تا برای بعد اینجا بماند.'}
          </p>
        </div>
      </section>

      <section className="shell py-10 lg:py-14">
        {items.length === 0 ? (
          <div className="flex flex-col items-center rounded-card border border-dashed border-beige bg-ivory/60 px-6 py-20 text-center">
            <span className="grid h-20 w-20 place-items-center rounded-full bg-cream text-terracotta">
              <Heart size={30} strokeWidth={1.3} />
            </span>
            <h2 className="mt-6 font-display text-[24px] font-medium text-charcoal">
              فهرست علاقه‌مندی‌های شما خالی است
            </h2>
            <p className="mt-2 max-w-sm text-[14px] leading-relaxed text-brown/70">
              قطعه‌هایی را که توجه‌تان را جلب می‌کنند ذخیره کنید و هر زمان آماده بودید به آن‌ها برگردید.
            </p>
            <Button as={Link} to="/shop" className="mt-7">
              مشاهده مجموعه
              <ArrowRight size={14} className="rtl:rotate-180" />
            </Button>
          </div>
        ) : (
          <div className="grid grid-cols-2 gap-x-3 gap-y-9 sm:gap-x-5 lg:grid-cols-4 lg:gap-x-6 lg:gap-y-12">
            {items.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </section>
    </div>
  )
}

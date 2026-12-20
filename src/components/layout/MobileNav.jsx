import { useEffect, useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { ChevronDown, Heart, User, X } from 'lucide-react'
import { useStore } from '../../context/StoreContext.jsx'
import { categories } from '../../data/products.js'
import { mainNav } from '../../data/content.js'
import { formatNumber } from '../../lib/format.js'
import Logo from '../ui/Logo.jsx'

export default function MobileNav() {
  const { mobileNavOpen, setMobileNavOpen, wishlist } = useStore()
  const [shopExpanded, setShopExpanded] = useState(true)

  useEffect(() => {
    if (!mobileNavOpen) return
    const onKey = (e) => e.key === 'Escape' && setMobileNavOpen(false)
    document.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [mobileNavOpen, setMobileNavOpen])

  if (!mobileNavOpen) return null

  const close = () => setMobileNavOpen(false)

  return (
    <div className="fixed inset-0 z-[70] lg:hidden" role="dialog" aria-modal="true" aria-label="منو">
      <button
        type="button"
        className="absolute inset-0 animate-fade-in bg-charcoal/40 backdrop-blur-sm"
        onClick={close}
        aria-label="بستن منو"
      />
      <div className="absolute inset-y-0 start-0 flex w-[88%] max-w-sm animate-slide-in flex-col bg-ivory shadow-float">
        <div className="flex items-center justify-between border-b border-beige/70 px-5 py-4">
          <Logo to="/" />
          <button
            type="button"
            onClick={close}
            aria-label="بستن منو"
            className="grid h-10 w-10 place-items-center rounded-full text-charcoal transition hover:bg-cream"
          >
            <X size={20} strokeWidth={1.6} />
          </button>
        </div>

        <nav className="flex-1 overflow-y-auto px-5 py-4" aria-label="منوی موبایل">
          <ul className="space-y-0.5">
            {mainNav.map((item) => (
              <li key={item.label}>
                {item.dropdown === 'shop' ? (
                  <div>
                    <div className="flex items-center justify-between">
                      <NavLink
                        to={item.to}
                        onClick={close}
                        className="flex-1 rounded-xl px-2 py-3 font-display text-[22px] text-charcoal"
                      >
                        {item.label}
                      </NavLink>
                      <button
                        type="button"
                        onClick={() => setShopExpanded((v) => !v)}
                        aria-label={shopExpanded ? 'بستن دسته‌بندی‌های فروشگاه' : 'باز کردن دسته‌بندی‌های فروشگاه'}
                        aria-expanded={shopExpanded}
                        className="grid h-9 w-9 place-items-center rounded-full text-brown transition hover:bg-cream"
                      >
                        <ChevronDown
                          size={18}
                          className={`transition-transform duration-300 ${shopExpanded ? 'rotate-180' : ''}`}
                        />
                      </button>
                    </div>
                    {shopExpanded && (
                      <ul className="mb-2 ms-2 space-y-0.5 border-s border-beige ps-3">
                        <li>
                          <Link
                            to="/shop"
                            onClick={close}
                            className="block rounded-lg px-3 py-2 text-[13px] font-medium text-terracotta"
                          >
                            همه محصولات
                          </Link>
                        </li>
                        {categories.map((cat) => (
                          <li key={cat.slug}>
                            <Link
                              to={`/shop?category=${cat.slug}`}
                              onClick={close}
                              className="block rounded-lg px-3 py-2 text-[14px] text-brown transition hover:bg-cream hover:text-charcoal"
                            >
                              {cat.name}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                ) : item.to.includes('?') ? (
                  <Link
                    to={item.to}
                    onClick={close}
                    className="block rounded-xl px-2 py-3 font-display text-[22px] text-charcoal transition-colors"
                  >
                    {item.label}
                  </Link>
                ) : (
                  <NavLink
                    to={item.to}
                    end={item.to === '/'}
                    onClick={close}
                    className={({ isActive }) =>
                      `block rounded-xl px-2 py-3 font-display text-[22px] transition-colors ${
                        isActive ? 'text-terracotta' : 'text-charcoal'
                      }`
                    }
                  >
                    {item.label}
                  </NavLink>
                )}
              </li>
            ))}
          </ul>
        </nav>

        <div className="border-t border-beige/70 px-5 py-4">
          <div className="grid grid-cols-2 gap-2">
            <Link
              to="/wishlist"
              onClick={close}
              className="flex items-center justify-center gap-2 rounded-pill border border-beige bg-cream px-4 py-3 text-[12px] font-medium text-charcoal"
            >
              <Heart size={15} /> علاقه‌مندی‌ها {wishlist.length > 0 && `(${formatNumber(wishlist.length)})`}
            </Link>
            <Link
              to="/account"
              onClick={close}
              className="flex items-center justify-center gap-2 rounded-pill border border-beige bg-cream px-4 py-3 text-[12px] font-medium text-charcoal"
            >
              <User size={15} /> حساب کاربری
            </Link>
          </div>
          <p className="mt-4 text-center text-[12px] text-brown/60">
            ارسال رایگان برای سفارش‌های بالای ۷۵۰٬۰۰۰ تومان
          </p>
        </div>
      </div>
    </div>
  )
}

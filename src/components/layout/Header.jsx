import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { ChevronDown, Heart, Menu, Search, ShoppingBag, User } from 'lucide-react'
import { useStore } from '../../context/StoreContext.jsx'
import { categories } from '../../data/products.js'
import { mainNav } from '../../data/content.js'
import { formatNumber } from '../../lib/format.js'
import Logo from '../ui/Logo.jsx'

export default function Header() {
  const { cartCount, wishlist, setCartOpen, setSearchOpen, setMobileNavOpen } = useStore()
  const [scrolled, setScrolled] = useState(false)
  const [shopOpen, setShopOpen] = useState(false)
  const location = useLocation()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    setShopOpen(false)
  }, [location.pathname, location.search])

  return (
    <>
      {/* Announcement bar */}
      <div className="bg-[#EFE8DE] text-charcoal">
        <div className="shell flex h-9 items-center justify-center gap-6 text-[11px] font-medium tracking-[0.02em]">
          <span className="hidden text-brown/80 sm:inline">بافته‌شده در کارگاه‌های کوچک در پرتغال</span>
          <span className="hidden h-1 w-1 rounded-full bg-terracotta sm:inline-block" />
          <span>ارسال رایگان برای سفارش‌های بالای ۷۵۰٬۰۰۰ تومان</span>
          <span className="hidden h-1 w-1 rounded-full bg-terracotta md:inline-block" />
          <span className="hidden text-brown/80 md:inline">بازگشت آسان تا ۳۰ روز</span>
        </div>
      </div>

      <header
        className={`sticky top-0 z-50 border-b bg-cream/90 backdrop-blur-md transition-all duration-300 ${
          scrolled ? 'border-beige/70 shadow-[0_10px_30px_-24px_rgba(39,35,31,0.45)]' : 'border-transparent'
        }`}
      >
        <div className="shell flex h-[72px] items-center justify-between gap-4">
          {/* Start: logo */}
          <div className="flex items-center gap-2 lg:flex-1">
            <button
              type="button"
              className="grid h-10 w-10 place-items-center rounded-full text-charcoal transition hover:bg-ivory lg:hidden"
              onClick={() => setMobileNavOpen(true)}
              aria-label="باز کردن منو"
            >
              <Menu size={20} strokeWidth={1.6} />
            </button>
            <Logo />
          </div>

          {/* Center: navigation */}
          <nav aria-label="ناوبری اصلی" className="hidden items-center gap-1 lg:flex">
            {mainNav.map((item) =>
              item.dropdown === 'shop' ? (
                <div
                  key={item.label}
                  className="relative"
                  onMouseEnter={() => setShopOpen(true)}
                  onMouseLeave={() => setShopOpen(false)}
                >
                  <NavLink
                    to={item.to}
                    className={({ isActive }) =>
                      `flex items-center gap-1 rounded-pill px-4 py-2 text-[13px] font-medium transition-colors duration-200 ${
                        isActive ? 'text-terracotta' : 'text-charcoal/85 hover:text-terracotta'
                      }`
                    }
                    aria-expanded={shopOpen}
                    aria-haspopup="true"
                  >
                    {item.label}
                    <ChevronDown
                      size={14}
                      strokeWidth={1.7}
                      className={`transition-transform duration-300 ${shopOpen ? 'rotate-180' : ''}`}
                    />
                  </NavLink>

                  <div
                    className={`absolute left-1/2 top-full w-[560px] -translate-x-1/2 pt-3 transition-all duration-300 ease-silk ${
                      shopOpen
                        ? 'pointer-events-auto translate-y-0 opacity-100'
                        : 'pointer-events-none -translate-y-2 opacity-0'
                    }`}
                  >
                    <div className="overflow-hidden rounded-card border border-beige/70 bg-ivory p-3 shadow-float">
                      <div className="grid grid-cols-[1fr_200px] gap-3">
                        <div className="grid grid-cols-2 gap-1 p-2">
                          <Link
                            to="/shop"
                            className="col-span-2 mb-1 rounded-xl px-3 py-2 text-[12px] font-semibold text-terracotta transition hover:bg-cream"
                          >
                            همه محصولات
                          </Link>
                          {categories.map((cat) => (
                            <Link
                              key={cat.slug}
                              to={`/shop?category=${cat.slug}`}
                              className="rounded-xl px-3 py-2.5 transition hover:bg-cream"
                            >
                              <span className="block font-display text-[15px] font-medium text-charcoal">{cat.name}</span>
                              <span className="mt-0.5 block text-[12px] leading-snug text-brown/65">
                                {cat.description.split('،')[0].split('.')[0]}
                              </span>
                            </Link>
                          ))}
                        </div>
                        <Link
                          to="/collections/everyday"
                          className="zoom-frame group relative hidden overflow-hidden rounded-2xl sm:block"
                        >
                          <img
                            src="/images/hero-detail-waffle.jpg"
                            alt="مجموعه روزمره"
                            className="h-full w-full object-cover"
                          />
                          <span className="absolute inset-0 bg-gradient-to-t from-charcoal/70 via-charcoal/10 to-transparent" />
                          <span className="absolute inset-x-0 bottom-0 p-4 text-ivory">
                            <span className="block text-[10px] font-medium text-ivory/80">ویژه</span>
                            <span className="mt-1 block font-display text-[17px] font-medium leading-tight">
                              مجموعه روزمره
                            </span>
                          </span>
                        </Link>
                      </div>
                    </div>
                  </div>
                </div>
              ) : item.to.includes('?') ? (
                <Link
                  key={item.label}
                  to={item.to}
                  className="relative rounded-pill px-4 py-2 text-[13px] font-medium text-charcoal/85 transition-colors duration-200 hover:text-terracotta"
                >
                  {item.label}
                </Link>
              ) : (
                <NavLink
                  key={item.label}
                  to={item.to}
                  end={item.to === '/'}
                  className={({ isActive }) =>
                    `relative rounded-pill px-4 py-2 text-[13px] font-medium transition-colors duration-200 ${
                      isActive ? 'text-terracotta' : 'text-charcoal/85 hover:text-terracotta'
                    }`
                  }
                >
                  {({ isActive }) => (
                    <>
                      {item.label}
                      <span
                        className={`absolute inset-x-4 -bottom-0.5 h-px origin-right bg-terracotta transition-transform duration-300 ${
                          isActive ? 'scale-x-100' : 'scale-x-0'
                        }`}
                      />
                    </>
                  )}
                </NavLink>
              ),
            )}
          </nav>

          {/* End: actions */}
          <div className="flex items-center justify-end gap-0.5 lg:flex-1">
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              aria-label="جستجوی محصولات"
              className="grid h-10 w-10 place-items-center rounded-full text-charcoal transition hover:bg-ivory hover:text-terracotta"
            >
              <Search size={19} strokeWidth={1.6} />
            </button>
            <Link
              to="/account"
              aria-label="حساب کاربری شما"
              className="hidden h-10 w-10 place-items-center rounded-full text-charcoal transition hover:bg-ivory hover:text-terracotta sm:grid"
            >
              <User size={19} strokeWidth={1.6} />
            </Link>
            <Link
              to="/wishlist"
              aria-label={`علاقه‌مندی‌ها، ${formatNumber(wishlist.length)} مورد`}
              className="relative grid h-10 w-10 place-items-center rounded-full text-charcoal transition hover:bg-ivory hover:text-terracotta"
            >
              <Heart size={19} strokeWidth={1.6} />
              {wishlist.length > 0 && (
                <span className="absolute end-1 top-1 grid h-4 min-w-4 place-items-center rounded-full bg-terracotta px-1 text-[9px] font-semibold leading-none text-ivory">
                  {formatNumber(wishlist.length)}
                </span>
              )}
            </Link>
            <button
              type="button"
              onClick={() => setCartOpen(true)}
              aria-label={`سبد خرید، ${formatNumber(cartCount)} مورد`}
              className="relative grid h-10 w-10 place-items-center rounded-full text-charcoal transition hover:bg-ivory hover:text-terracotta"
            >
              <ShoppingBag size={19} strokeWidth={1.6} />
              {cartCount > 0 && (
                <span className="absolute end-0.5 top-0.5 grid h-[18px] min-w-[18px] place-items-center rounded-full bg-terracotta px-1 text-[10px] font-semibold leading-none text-ivory">
                  {formatNumber(cartCount)}
                </span>
              )}
            </button>
          </div>
        </div>
      </header>
    </>
  )
}

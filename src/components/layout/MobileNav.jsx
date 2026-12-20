import { useEffect, useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { ChevronDown, Heart, User, X } from 'lucide-react'
import { useStore } from '../../context/StoreContext.jsx'
import { categories } from '../../data/products.js'
import { mainNav } from '../../data/content.js'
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
    <div className="fixed inset-0 z-[70] lg:hidden" role="dialog" aria-modal="true" aria-label="Menu">
      <button
        type="button"
        className="absolute inset-0 animate-fade-in bg-charcoal/40 backdrop-blur-sm"
        onClick={close}
        aria-label="Close menu"
      />
      <div className="absolute inset-y-0 left-0 flex w-[88%] max-w-sm animate-[fade-in_0.35s_ease] flex-col bg-ivory shadow-float">
        <div className="flex items-center justify-between border-b border-beige/70 px-5 py-4">
          <Logo to="/" />
          <button
            type="button"
            onClick={close}
            aria-label="Close menu"
            className="grid h-10 w-10 place-items-center rounded-full text-charcoal transition hover:bg-cream"
          >
            <X size={20} strokeWidth={1.6} />
          </button>
        </div>

        <nav className="flex-1 overflow-y-auto px-5 py-4" aria-label="Mobile">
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
                        aria-label={shopExpanded ? 'Collapse shop categories' : 'Expand shop categories'}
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
                      <ul className="mb-2 ml-2 space-y-0.5 border-l border-beige pl-3">
                        <li>
                          <Link
                            to="/shop"
                            onClick={close}
                            className="block rounded-lg px-3 py-2 text-[13px] font-medium uppercase tracking-[0.12em] text-terracotta"
                          >
                            All Products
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
              className="flex items-center justify-center gap-2 rounded-pill border border-beige bg-cream px-4 py-3 text-[12px] font-medium uppercase tracking-[0.14em] text-charcoal"
            >
              <Heart size={15} /> Wishlist {wishlist.length > 0 && `(${wishlist.length})`}
            </Link>
            <Link
              to="/account"
              onClick={close}
              className="flex items-center justify-center gap-2 rounded-pill border border-beige bg-cream px-4 py-3 text-[12px] font-medium uppercase tracking-[0.14em] text-charcoal"
            >
              <User size={15} /> Account
            </Link>
          </div>
          <p className="mt-4 text-center text-[11px] uppercase tracking-[0.16em] text-brown/60">
            Complimentary shipping over €75
          </p>
        </div>
      </div>
    </div>
  )
}

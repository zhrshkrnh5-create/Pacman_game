import { useEffect } from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import { useStore } from '../../context/StoreContext.jsx'
import CartDrawer from './CartDrawer.jsx'
import Footer from './Footer.jsx'
import Header from './Header.jsx'
import MobileNav from './MobileNav.jsx'
import SearchOverlay from './SearchOverlay.jsx'
import Toasts from '../ui/Toasts.jsx'

export default function Layout() {
  const location = useLocation()
  const { setMobileNavOpen, setSearchOpen, setCartOpen } = useStore()

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' })
    setMobileNavOpen(false)
    setSearchOpen(false)
    setCartOpen(false)
  }, [location.pathname, location.search, setMobileNavOpen, setSearchOpen, setCartOpen])

  return (
    <div className="flex min-h-screen flex-col bg-cream">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-pill focus:bg-charcoal focus:px-4 focus:py-2 focus:text-ivory"
      >
        Skip to content
      </a>
      <Header />
      <main id="main" className="flex-1">
        <Outlet />
      </main>
      <Footer />
      <CartDrawer />
      <SearchOverlay />
      <MobileNav />
      <Toasts />
    </div>
  )
}

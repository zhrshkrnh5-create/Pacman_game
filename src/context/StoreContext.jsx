import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react'

const StoreContext = createContext(null)

const STORAGE = {
  cart: 'tt-cart-v1',
  wishlist: 'tt-wishlist-v1',
  recent: 'tt-recent-v1',
}

function readStorage(key, fallback) {
  try {
    const raw = window.localStorage.getItem(key)
    return raw ? JSON.parse(raw) : fallback
  } catch {
    return fallback
  }
}

function writeStorage(key, value) {
  try {
    window.localStorage.setItem(key, JSON.stringify(value))
  } catch {
    // Storage can be unavailable (private mode); the store still works in memory.
  }
}

export function StoreProvider({ children }) {
  const [cart, setCart] = useState(() => readStorage(STORAGE.cart, []))
  const [wishlist, setWishlist] = useState(() => readStorage(STORAGE.wishlist, []))
  const [recentlyViewed, setRecentlyViewed] = useState(() => readStorage(STORAGE.recent, []))
  const [cartOpen, setCartOpen] = useState(false)
  const [searchOpen, setSearchOpen] = useState(false)
  const [mobileNavOpen, setMobileNavOpen] = useState(false)
  const [toasts, setToasts] = useState([])
  const toastId = useRef(0)

  useEffect(() => writeStorage(STORAGE.cart, cart), [cart])
  useEffect(() => writeStorage(STORAGE.wishlist, wishlist), [wishlist])
  useEffect(() => writeStorage(STORAGE.recent, recentlyViewed), [recentlyViewed])

  const dismissToast = useCallback((id) => {
    setToasts((prev) => prev.filter((t) => t.id !== id))
  }, [])

  const pushToast = useCallback(
    (message, type = 'success') => {
      const id = ++toastId.current
      setToasts((prev) => [...prev.slice(-2), { id, message, type }])
      window.setTimeout(() => dismissToast(id), 3400)
    },
    [dismissToast],
  )

  const addToCart = useCallback(
    (product, { color, qty = 1, silent = false } = {}) => {
      const chosenColor = color || product.colors[0]
      const key = `${product.id}::${chosenColor.name}`
      setCart((prev) => {
        const existing = prev.find((item) => item.key === key)
        if (existing) {
          return prev.map((item) =>
            item.key === key ? { ...item, qty: Math.min(99, item.qty + qty) } : item,
          )
        }
        return [
          ...prev,
          {
            key,
            id: product.id,
            slug: product.slug,
            name: product.name,
            price: product.price,
            compareAt: product.compareAt,
            image: product.images[0],
            color: { name: chosenColor.name, hex: chosenColor.hex },
            qty,
          },
        ]
      })
      if (!silent) {
        pushToast(`${product.name} به سبد خرید اضافه شد`)
        setCartOpen(true)
      }
    },
    [pushToast],
  )

  const removeFromCart = useCallback((key) => {
    setCart((prev) => prev.filter((item) => item.key !== key))
  }, [])

  const updateQty = useCallback((key, qty) => {
    if (qty <= 0) {
      setCart((prev) => prev.filter((item) => item.key !== key))
      return
    }
    setCart((prev) =>
      prev.map((item) => (item.key === key ? { ...item, qty: Math.min(99, qty) } : item)),
    )
  }, [])

  const clearCart = useCallback(() => setCart([]), [])

  const toggleWishlist = useCallback(
    (product) => {
      const exists = wishlist.includes(product.id)
      setWishlist((prev) =>
        prev.includes(product.id)
          ? prev.filter((id) => id !== product.id)
          : [...prev, product.id],
      )
      pushToast(
        exists ? `${product.name} از علاقه‌مندی‌ها حذف شد` : `${product.name} به علاقه‌مندی‌ها اضافه شد`,
        exists ? 'info' : 'success',
      )
    },
    [wishlist, pushToast],
  )

  const addRecentlyViewed = useCallback((productId) => {
    setRecentlyViewed((prev) => [productId, ...prev.filter((id) => id !== productId)].slice(0, 6))
  }, [])

  const cartCount = useMemo(() => cart.reduce((sum, item) => sum + item.qty, 0), [cart])
  const subtotal = useMemo(() => cart.reduce((sum, item) => sum + item.price * item.qty, 0), [cart])

  const value = useMemo(
    () => ({
      cart,
      cartCount,
      subtotal,
      wishlist,
      recentlyViewed,
      cartOpen,
      setCartOpen,
      searchOpen,
      setSearchOpen,
      mobileNavOpen,
      setMobileNavOpen,
      toasts,
      pushToast,
      dismissToast,
      addToCart,
      removeFromCart,
      updateQty,
      clearCart,
      toggleWishlist,
      addRecentlyViewed,
    }),
    [
      cart,
      cartCount,
      subtotal,
      wishlist,
      recentlyViewed,
      cartOpen,
      searchOpen,
      mobileNavOpen,
      toasts,
      pushToast,
      dismissToast,
      addToCart,
      removeFromCart,
      updateQty,
      clearCart,
      toggleWishlist,
      addRecentlyViewed,
    ],
  )

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>
}

export function useStore() {
  const ctx = useContext(StoreContext)
  if (!ctx) throw new Error('useStore must be used inside StoreProvider')
  return ctx
}

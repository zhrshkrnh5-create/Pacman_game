import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, ShoppingBag, Trash2, X } from 'lucide-react'
import { useStore } from '../../context/StoreContext.jsx'
import { brand } from '../../data/content.js'
import { formatPrice } from '../../lib/format.js'
import Button from '../ui/Button.jsx'
import QuantityStepper from '../ui/QuantityStepper.jsx'

export default function CartDrawer() {
  const { cart, cartOpen, setCartOpen, cartCount, subtotal, updateQty, removeFromCart } = useStore()

  useEffect(() => {
    if (!cartOpen) return
    const onKey = (e) => e.key === 'Escape' && setCartOpen(false)
    document.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [cartOpen, setCartOpen])

  if (!cartOpen) return null

  const remaining = Math.max(0, brand.freeShippingThreshold - subtotal)
  const progress = Math.min(100, (subtotal / brand.freeShippingThreshold) * 100)
  const close = () => setCartOpen(false)

  return (
    <div className="fixed inset-0 z-[75]" role="dialog" aria-modal="true" aria-label="Shopping bag">
      <button
        type="button"
        className="absolute inset-0 animate-fade-in bg-charcoal/40 backdrop-blur-sm"
        onClick={close}
        aria-label="Close bag"
      />
      <aside className="absolute inset-y-0 right-0 flex w-full max-w-[440px] animate-slide-in flex-col bg-ivory shadow-float">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-beige/70 px-6 py-5">
          <div>
            <h2 className="font-display text-[24px] leading-none text-charcoal">Your Bag</h2>
            <p className="mt-1.5 text-[12px] uppercase tracking-[0.14em] text-brown/60">
              {cartCount} {cartCount === 1 ? 'piece' : 'pieces'}
            </p>
          </div>
          <button
            type="button"
            onClick={close}
            aria-label="Close bag"
            className="grid h-10 w-10 place-items-center rounded-full text-charcoal transition hover:bg-cream"
          >
            <X size={20} strokeWidth={1.6} />
          </button>
        </div>

        {cart.length === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center px-8 text-center">
            <span className="grid h-20 w-20 place-items-center rounded-full bg-cream text-terracotta">
              <ShoppingBag size={30} strokeWidth={1.3} />
            </span>
            <h3 className="mt-6 font-display text-[24px] text-charcoal">Your bag is empty</h3>
            <p className="mt-2 max-w-[260px] text-[14px] leading-relaxed text-brown/70">
              Discover our softest waffles and everyday cotton pieces, woven for slower, warmer moments.
            </p>
            <Button as={Link} to="/shop" onClick={close} className="mt-7">
              Explore the collection
            </Button>
          </div>
        ) : (
          <>
            {/* Free shipping meter */}
            <div className="border-b border-beige/70 bg-cream/60 px-6 py-4">
              {remaining > 0 ? (
                <p className="text-[13px] text-brown">
                  You are <span className="font-semibold text-charcoal">{formatPrice(remaining)}</span> away from
                  complimentary shipping
                </p>
              ) : (
                <p className="text-[13px] font-medium text-terracotta">
                  Complimentary shipping unlocked — enjoy!
                </p>
              )}
              <div className="mt-2.5 h-1 w-full overflow-hidden rounded-full bg-beige/70">
                <div
                  className="h-full rounded-full bg-terracotta transition-all duration-700 ease-silk"
                  style={{ width: `${progress}%` }}
                />
              </div>
            </div>

            {/* Items */}
            <ul className="flex-1 space-y-4 overflow-y-auto px-6 py-5">
              {cart.map((item) => (
                <li key={item.key} className="flex gap-4">
                  <Link
                    to={`/product/${item.slug}`}
                    onClick={close}
                    className="block h-[108px] w-[88px] shrink-0 overflow-hidden rounded-2xl bg-cream ring-1 ring-beige/60"
                  >
                    <img src={item.image} alt={item.name} className="h-full w-full object-cover" />
                  </Link>
                  <div className="flex min-w-0 flex-1 flex-col">
                    <div className="flex items-start justify-between gap-2">
                      <Link
                        to={`/product/${item.slug}`}
                        onClick={close}
                        className="font-display text-[16px] leading-snug text-charcoal transition-colors hover:text-terracotta"
                      >
                        {item.name}
                      </Link>
                      <button
                        type="button"
                        onClick={() => removeFromCart(item.key)}
                        aria-label={`Remove ${item.name} from bag`}
                        className="shrink-0 rounded-full p-1.5 text-brown/50 transition hover:bg-cream hover:text-terracotta"
                      >
                        <Trash2 size={15} strokeWidth={1.6} />
                      </button>
                    </div>
                    <p className="mt-1 flex items-center gap-1.5 text-[12px] text-brown/70">
                      <span
                        className="inline-block h-2.5 w-2.5 rounded-full ring-1 ring-charcoal/10"
                        style={{ backgroundColor: item.color.hex }}
                      />
                      {item.color.name}
                    </p>
                    <div className="mt-auto flex items-center justify-between pt-2">
                      <QuantityStepper
                        size="sm"
                        value={item.qty}
                        onChange={(qty) => updateQty(item.key, qty)}
                        label={`Quantity for ${item.name}`}
                      />
                      <span className="text-[15px] font-medium text-charcoal">
                        {formatPrice(item.price * item.qty)}
                      </span>
                    </div>
                  </div>
                </li>
              ))}
            </ul>

            {/* Footer */}
            <div className="border-t border-beige/70 bg-ivory px-6 pb-6 pt-5">
              <div className="flex items-center justify-between text-[15px]">
                <span className="text-brown">Subtotal</span>
                <span className="font-medium text-charcoal">{formatPrice(subtotal)}</span>
              </div>
              <p className="mt-1 text-[12px] text-brown/60">
                Shipping and taxes calculated at checkout.
              </p>
              <Button as={Link} to="/checkout" onClick={close} size="lg" className="mt-4 w-full">
                Proceed to Checkout
                <ArrowRight size={15} />
              </Button>
              <button
                type="button"
                onClick={close}
                className="mt-3 w-full rounded-pill py-2.5 text-center text-[12px] font-medium uppercase tracking-[0.14em] text-brown transition hover:text-terracotta"
              >
                Continue Shopping
              </button>
            </div>
          </>
        )}
      </aside>
    </div>
  )
}

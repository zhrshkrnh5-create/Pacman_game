import { Link } from 'react-router-dom'
import { ArrowRight, Heart } from 'lucide-react'
import { useStore } from '../context/StoreContext.jsx'
import { getProductById } from '../data/products.js'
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
            Saved for later
          </p>
          <h1 className="display text-[38px] sm:text-[48px] lg:text-[56px]">Your Wishlist</h1>
          <p className="mt-3 text-[15px] text-brown/80">
            {items.length > 0
              ? `${items.length} ${items.length === 1 ? 'piece' : 'pieces'} you’ve tucked away for later.`
              : 'Tap the heart on any piece to keep it here for later.'}
          </p>
        </div>
      </section>

      <section className="shell py-10 lg:py-14">
        {items.length === 0 ? (
          <div className="flex flex-col items-center rounded-card border border-dashed border-beige bg-ivory/60 px-6 py-20 text-center">
            <span className="grid h-20 w-20 place-items-center rounded-full bg-cream text-terracotta">
              <Heart size={30} strokeWidth={1.3} />
            </span>
            <h2 className="mt-6 font-display text-[28px] text-charcoal">Your wishlist is empty</h2>
            <p className="mt-2 max-w-sm text-[14px] leading-relaxed text-brown/70">
              Save the pieces that catch your eye and come back to them whenever you’re ready.
            </p>
            <Button as={Link} to="/shop" className="mt-7">
              Explore the collection
              <ArrowRight size={14} />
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

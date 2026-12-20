import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { bestsellers } from '../../data/products.js'
import Button from '../ui/Button.jsx'
import ProductCard from '../product/ProductCard.jsx'
import Reveal from '../ui/Reveal.jsx'
import SectionHeading from '../ui/SectionHeading.jsx'

export default function Bestsellers() {
  return (
    <section className="py-14 lg:py-20" aria-labelledby="bestsellers">
      <div className="shell">
        <SectionHeading
          id="bestsellers"
          eyebrow="Bestsellers"
          title="Our Most Loved Pieces"
          description="The textures and tones our community reaches for every day — soft, absorbent and quietly beautiful."
          action={
            <Button as={Link} to="/shop" variant="outline">
              View All Products
              <ArrowRight size={14} />
            </Button>
          }
        />

        <div className="mt-10 grid grid-cols-2 gap-x-3 gap-y-9 sm:gap-x-5 lg:grid-cols-4 lg:gap-x-6 lg:gap-y-12">
          {bestsellers.map((product, i) => (
            <Reveal key={product.id} delay={(i % 4) * 70}>
              <ProductCard product={product} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

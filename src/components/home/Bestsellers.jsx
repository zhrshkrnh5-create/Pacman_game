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
          eyebrow="پرفروش‌ترین‌ها"
          title="محبوب‌ترین محصولات ما"
          description="بافت‌ها و رنگ‌هایی که جامعه ما هر روز به آن‌ها دست می‌برد — نرم، جاذب و آرام‌زیبا."
          action={
            <Button as={Link} to="/shop" variant="outline">
              مشاهده همه محصولات
              <ArrowRight size={14} className="rtl:rotate-180" />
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

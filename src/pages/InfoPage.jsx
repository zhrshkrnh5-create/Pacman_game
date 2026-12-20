import { Link, useParams } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import Button from '../components/ui/Button.jsx'
import { infoPages } from '../data/content.js'
import NotFound from './NotFound.jsx'

export default function InfoPage() {
  const { slug } = useParams()
  const page = infoPages[slug]
  if (!page) return <NotFound />

  return (
    <div>
      <section className="border-b border-beige/60 bg-ivory">
        <div className="shell py-10 lg:py-14">
          <p className="eyebrow mb-3 flex items-center gap-3">
            <span className="h-px w-8 bg-terracotta/60" />
            {page.eyebrow}
          </p>
          <h1 className="display max-w-2xl text-balance text-[34px] sm:text-[44px] lg:text-[50px]">
            {page.title}
          </h1>
          <p className="mt-4 max-w-xl text-[15px] leading-relaxed text-brown/80">{page.intro}</p>
        </div>
      </section>

      <section className="shell max-w-3xl py-12 lg:py-16">
        <div className="space-y-10">
          {page.sections.map((section) => (
            <div key={section.heading}>
              <h2 className="font-display text-[22px] font-semibold text-charcoal">{section.heading}</h2>
              <p className="mt-3 text-[15.5px] leading-relaxed text-brown/85">{section.body}</p>
            </div>
          ))}
        </div>

        <div className="mt-14 rounded-card border border-beige/70 bg-ivory p-6 sm:flex sm:items-center sm:justify-between sm:gap-6">
          <div>
            <p className="font-display text-[20px] font-medium text-charcoal">هنوز سوالی دارید؟</p>
            <p className="mt-1 text-[14px] text-brown/75">
              تیم ما از دوشنبه تا جمعه با کمال میل پاسخ‌گوی شماست.
            </p>
          </div>
          <div className="mt-4 flex flex-wrap gap-2 sm:mt-0">
            <Button as={Link} to="/contact">
              تماس با ما
            </Button>
            <Button as={Link} to="/shop" variant="secondary">
              <ArrowRight size={14} /> فروشگاه
            </Button>
          </div>
        </div>
      </section>
    </div>
  )
}

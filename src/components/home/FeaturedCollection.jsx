import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import Button from '../ui/Button.jsx'
import Reveal from '../ui/Reveal.jsx'

export default function FeaturedCollection() {
  return (
    <section className="py-10 lg:py-14" aria-labelledby="featured-collection">
      <div className="shell">
        <Reveal>
          <div className="relative overflow-hidden rounded-[30px] bg-charcoal shadow-float lg:rounded-[36px]">
            <img
              src="/images/collection-wide.jpg"
              alt="میز آشپزخانه مدیترانه‌ای با حوله‌های وافل تراکوتا، حوله چای‌خوری راه‌راه و نان تازه"
              loading="lazy"
              className="absolute inset-0 h-full w-full object-cover object-center"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-l from-charcoal/85 via-charcoal/50 to-charcoal/10"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-charcoal/40 via-transparent to-transparent"
            />

            <div className="relative flex min-h-[440px] flex-col justify-end p-7 sm:min-h-[500px] sm:p-10 lg:min-h-[560px] lg:max-w-[620px] lg:justify-center lg:p-14">
              <p className="eyebrow flex items-center gap-3 text-beige">
                <span className="h-px w-8 bg-beige/70" />
                مجموعه ویژه
              </p>
              <h2
                id="featured-collection"
                className="display mt-4 text-balance text-[32px] text-ivory sm:text-[42px] lg:text-[50px]"
              >
                مجموعه‌ای برای لحظه‌های گرم خانه
              </h2>
              <p className="mt-4 max-w-md text-[15px] leading-relaxed text-ivory/85 sm:text-[16px]">
                بافت‌های زیبا، رنگ‌های ماندگار و جزئیات اندیشیده‌شده برای قلب خانه شما.
              </p>
              <div className="mt-8">
                <Button as={Link} to="/collections/everyday" variant="light" size="lg">
                  مشاهده مجموعه
                  <ArrowRight size={15} className="rtl:rotate-180" />
                </Button>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}

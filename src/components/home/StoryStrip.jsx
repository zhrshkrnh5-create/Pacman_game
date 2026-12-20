import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import Button from '../ui/Button.jsx'
import Reveal from '../ui/Reveal.jsx'

export default function StoryStrip() {
  return (
    <section className="py-16 lg:py-24" aria-labelledby="story-strip">
      <div className="shell grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
        <Reveal className="relative order-2 lg:order-1">
          <div className="zoom-frame overflow-hidden rounded-[28px] shadow-soft ring-1 ring-beige/60">
            <img
              src="/images/cat-waffle.jpg"
              alt="حوله‌های وافل تراکوتایی آویخته روی میله چوبی در کنار کوزه سرامیکی"
              loading="lazy"
              className="aspect-[4/3.4] w-full object-cover"
            />
          </div>
          <div className="absolute -bottom-7 -left-3 hidden w-44 overflow-hidden rounded-2xl border-4 border-cream shadow-float sm:block lg:-left-7 lg:w-52">
            <img
              src="/images/hero-detail-stripe.jpg"
              alt="حوله چای‌خوری راه‌راه تاشده در کنار قاشق چوبی"
              loading="lazy"
              className="aspect-square w-full object-cover"
            />
          </div>
        </Reveal>

        <Reveal className="order-1 lg:order-2" delay={100}>
          <p className="eyebrow mb-3 flex items-center gap-3">
            <span className="h-px w-8 bg-terracotta/60" />
            داستان ما
          </p>
          <h2 id="story-strip" className="display text-balance text-[30px] sm:text-[38px] lg:text-[42px]">
            بیشتر از فقط{' '}
            <em className="font-bold not-italic text-terracotta">منسوجات آشپزخانه.</em>
          </h2>
          <p className="mt-5 max-w-lg text-[16px] leading-relaxed text-brown/85">
            باور داریم کوچک‌ترین جزئیات هستند که یک خانه را شبیه خانه می‌کنند. منسوجات آشپزخانه ما
            با دقت انتخاب شده‌اند تا گرما، کارایی و زیبایی ماندگار را به فضاهای هر روزه بیاورند.
          </p>
          <p className="mt-4 max-w-lg text-[15px] leading-relaxed text-brown/70">
            بافته‌شده در دسته‌های کوچک از پنبه طبیعی و کتان اروپایی؛ هر قطعه برای استفاده، شست‌وشو،
            دوست‌داشتن — و ماندن برای سال‌ها — طراحی شده است.
          </p>
          <div className="mt-8">
            <Button as={Link} to="/about" variant="secondary" size="lg">
              داستان ما را کشف کنید
              <ArrowRight size={15} className="rtl:rotate-180" />
            </Button>
          </div>
        </Reveal>
      </div>
    </section>
  )
}

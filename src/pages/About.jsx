import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import BrandValues from '../components/home/BrandValues.jsx'
import Button from '../components/ui/Button.jsx'
import Reveal from '../components/ui/Reveal.jsx'

const pillars = [
  {
    label: '۰۱ — فلسفه برند',
    title: 'زندگی آرام‌تر و گرم‌تر',
    text: 'حوله آشپزخانه یکی از پرکاربردترین وسایل خانه شماست. به نظر ما باید در دست عالی باشد، روی میله زیبا دیده شود و سال‌ها بی‌سروصدا کارش را انجام دهد. این باور راهنمای انتخاب هر بافت، رنگ و پرداخت ماست.',
  },
  {
    label: '۰۲ — انتخاب مواد',
    title: 'الیاف طبیعی و صادقانه',
    text: 'ما با پنبه الیاف‌بلند، کتان اروپایی و چوب زیتون تراش‌دستی کار می‌کنیم — موادی که با گذر زمان زیبا می‌شوند و با هر استفاده بهتر حس می‌شوند. نه مصنوعی، نه پرزحمت.',
  },
  {
    label: '۰۳ — کیفیت محصول',
    title: 'بافته‌شده در دسته‌های کوچک',
    text: 'منسوجات ما توسط کارگاه‌های خانوادگی در شمال پرتغال بافته می‌شوند. هر قطعه پیش‌شسته، دست‌به‌دست بررسی و با جزئیاتی — ریش گره‌خورده، برچسب بافته‌شده — تکمیل می‌شود که نگاه دقیق‌تر را پاداش می‌دهد.',
  },
]

export default function About() {
  return (
    <div>
      {/* Hero */}
      <section className="border-b border-beige/60 bg-ivory">
        <div className="shell grid items-center gap-10 py-12 lg:grid-cols-[1.05fr_1fr] lg:gap-16 lg:py-16">
          <div>
            <p className="eyebrow mb-4 flex items-center gap-3">
              <span className="h-px w-8 bg-terracotta/60" />
              درباره ما
            </p>
            <h1 className="display text-balance text-[34px] sm:text-[44px] lg:text-[52px]">
              بیشتر از فقط{' '}
              <em className="font-bold not-italic text-terracotta">منسوجات آشپزخانه.</em>
            </h1>
            <p className="mt-6 max-w-lg text-[16px] leading-relaxed text-brown/85">
              باور داریم کوچک‌ترین جزئیات هستند که یک خانه را شبیه خانه می‌کنند. منسوجات آشپزخانه ما
              با دقت انتخاب شده‌اند تا گرما، کارایی و زیبایی ماندگار را به فضاهای هر روزه بیاورند.
            </p>
            <div className="mt-8 flex flex-wrap gap-8">
              <div>
                <p className="font-display text-[30px] font-semibold leading-tight text-charcoal">۲٬۴۰۰+</p>
                <p className="mt-1.5 text-[12px] text-brown/65">آشپزخانه خوشحال</p>
              </div>
              <div>
                <p className="font-display text-[30px] font-semibold leading-tight text-charcoal">۱۰۰٪</p>
                <p className="mt-1.5 text-[12px] text-brown/65">الیاف طبیعی</p>
              </div>
              <div>
                <p className="font-display text-[30px] font-semibold leading-tight text-charcoal">۴٫۸★</p>
                <p className="mt-1.5 text-[12px] text-brown/65">میانگین امتیاز</p>
              </div>
            </div>
          </div>
          <Reveal className="relative">
            <div className="zoom-frame overflow-hidden rounded-[30px] shadow-soft ring-1 ring-beige/60">
              <img
                src="/images/cat-striped.jpg"
                alt="حوله‌های چای‌خوری راه‌راه کرم و زنگاری آویخته در آشپزخانه‌ای آفتابی"
                className="aspect-[4/4.6] w-full object-cover"
              />
            </div>
            <div className="absolute -bottom-6 -right-4 hidden w-40 overflow-hidden rounded-2xl border-4 border-cream shadow-float sm:block lg:w-48">
              <img
                src="/images/hero-detail-waffle.jpg"
                alt="نمای نزدیک از بافت وافل تراکوتا"
                className="aspect-square w-full object-cover"
              />
            </div>
          </Reveal>
        </div>
      </section>

      {/* Pillars */}
      <section className="py-16 lg:py-24">
        <div className="shell">
          <div className="mx-auto mb-12 max-w-xl text-center">
            <p className="eyebrow mb-3">چه چیزی راهنمای ماست</p>
            <h2 className="display text-balance text-[28px] sm:text-[36px]">
              وسواسی آرام نسبت به چیزهای هر روزه
            </h2>
          </div>
          <div className="space-y-12 lg:space-y-16">
            {pillars.map((pillar, i) => (
              <Reveal key={pillar.title}>
                <div
                  className={`grid items-center gap-8 lg:grid-cols-2 lg:gap-16 ${
                    i % 2 === 1 ? 'lg:[&>*:first-child]:order-2' : ''
                  }`}
                >
                  <div className="zoom-frame overflow-hidden rounded-[28px] shadow-card ring-1 ring-beige/60">
                    <img
                      src={['/images/cat-waffle.jpg', '/images/cat-cotton.jpg', '/images/hero-main.jpg'][i]}
                      alt={pillar.title}
                      loading="lazy"
                      className="aspect-[4/3] w-full object-cover"
                    />
                  </div>
                  <div className="max-w-lg">
                    <p className="eyebrow mb-3">{pillar.label}</p>
                    <h3 className="display text-[26px] sm:text-[32px]">{pillar.title}</h3>
                    <p className="mt-4 text-[15.5px] leading-relaxed text-brown/85">{pillar.text}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <BrandValues />

      {/* CTA */}
      <section className="py-16 lg:py-20">
        <div className="shell">
          <div className="flex flex-col items-center gap-6 rounded-[30px] border border-beige/70 bg-ivory px-6 py-12 text-center lg:py-16">
            <p className="eyebrow">کمی گرما به خانه بیاورید</p>
            <h2 className="display max-w-xl text-balance text-[28px] sm:text-[36px]">
              قطعه‌ای را پیدا کنید که آشپزخانه‌تان منتظرش بوده
            </h2>
            <Button as={Link} to="/shop" size="lg">
              مشاهده مجموعه
              <ArrowRight size={15} className="rtl:rotate-180" />
            </Button>
          </div>
        </div>
      </section>
    </div>
  )
}

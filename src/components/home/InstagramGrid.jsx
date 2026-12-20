import { Instagram } from 'lucide-react'
import { brand, instagramPosts } from '../../data/content.js'
import Button from '../ui/Button.jsx'
import Reveal from '../ui/Reveal.jsx'
import SectionHeading from '../ui/SectionHeading.jsx'

export default function InstagramGrid() {
  return (
    <section className="py-14 lg:py-20" aria-labelledby="instagram">
      <div className="shell">
        <SectionHeading
          id="instagram"
          align="center"
          eyebrow={<span dir="ltr">@terraandthread</span>}
          title="کمی الهام برای آشپزخانه شما"
          description="ایده‌های چیدمان، صبح‌های آرام و بافت‌هایی که دوست داریم — ما را همراهی کنید تا کمی گرمای هر روزه را به اشتراک بگذاریم."
        />

        <div className="mt-10 grid grid-cols-2 gap-2.5 sm:grid-cols-3 lg:grid-cols-6 lg:gap-3">
          {instagramPosts.map((post, i) => (
            <Reveal key={post.image + i} delay={i * 60}>
              <a
                href={brand.instagramUrl}
                target="_blank"
                rel="noreferrer noopener"
                aria-label={`مشاهده در اینستاگرام: ${post.caption}`}
                className="zoom-frame group relative block aspect-[4/5] overflow-hidden rounded-2xl bg-ivory ring-1 ring-beige/50"
              >
                <img
                  src={post.image}
                  alt={post.caption}
                  loading="lazy"
                  className="h-full w-full object-cover"
                />
                <span className="absolute inset-0 flex flex-col items-center justify-center gap-2 bg-charcoal/35 p-3 text-center text-ivory opacity-0 transition-opacity duration-500 group-hover:opacity-100">
                  <Instagram size={20} strokeWidth={1.6} />
                  <span className="text-[11px] leading-snug">{post.caption}</span>
                </span>
              </a>
            </Reveal>
          ))}
        </div>

        <div className="mt-9 flex justify-center">
          <Button
            as="a"
            href={brand.instagramUrl}
            target="_blank"
            rel="noreferrer noopener"
            variant="outline"
            size="lg"
          >
            <Instagram size={15} strokeWidth={1.7} />
            همراه ما باشید
          </Button>
        </div>
      </div>
    </section>
  )
}

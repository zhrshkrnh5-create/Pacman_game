import { Link } from 'react-router-dom'
import { Instagram, Facebook } from 'lucide-react'
import { aboutFooter, brand, careFooter, shopFooter } from '../../data/content.js'
import { toPersianDigits } from '../../lib/format.js'
import Logo from '../ui/Logo.jsx'

function PinterestIcon({ size = 16 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M12 2.5a9.5 9.5 0 0 0-3.46 18.35c-.05-.76-.1-1.93.02-2.76l1.13-4.8s-.29-.58-.29-1.43c0-1.34.78-2.34 1.75-2.34.82 0 1.22.62 1.22 1.36 0 .83-.53 2.07-.8 3.22-.23.96.48 1.75 1.43 1.75 1.72 0 3.04-1.81 3.04-4.43 0-2.31-1.66-3.93-4.04-3.93-2.74 0-4.35 2.05-4.35 4.18 0 .83.32 1.72.72 2.2a.29.29 0 0 1 .07.28l-.27 1.1c-.04.18-.14.22-.33.13-1.22-.57-1.98-2.35-1.98-3.78 0-3.08 2.24-5.9 6.45-5.9 3.39 0 6.02 2.41 6.02 5.64 0 3.36-2.12 6.07-5.07 6.07-1 0-1.93-.52-2.25-1.13l-.61 2.33c-.22.85-.82 1.91-1.22 2.56A9.5 9.5 0 1 0 12 2.5Z"
        fill="currentColor"
      />
    </svg>
  )
}

const socials = [
  { label: 'Instagram', href: brand.instagramUrl, icon: <Instagram size={16} strokeWidth={1.6} /> },
  { label: 'Facebook', href: 'https://facebook.com/', icon: <Facebook size={16} strokeWidth={1.6} /> },
  { label: 'Pinterest', href: 'https://pinterest.com/', icon: <PinterestIcon size={16} /> },
]

function currentYear() {
  try {
    return new Intl.DateTimeFormat('fa-IR', { year: 'numeric' }).format(new Date())
  } catch {
    return toPersianDigits(new Date().getFullYear())
  }
}

function FooterColumn({ title, links }) {
  return (
    <div>
      <h3 className="mb-5 text-[12px] font-semibold text-beige">{title}</h3>
      <ul className="space-y-3">
        {links.map((link) => (
          <li key={link.label}>
            <Link
              to={link.to}
              className="text-[14px] text-ivory/75 transition-colors duration-200 hover:text-ivory"
            >
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  )
}

export default function Footer() {
  return (
    <footer className="bg-charcoal text-ivory">
      <div className="shell grid gap-12 py-16 md:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1fr_1fr] lg:gap-10 lg:py-20">
        <div className="max-w-sm">
          <Logo variant="light" />
          <p className="mt-5 text-[14px] leading-relaxed text-ivory/70">
            منسوجات آشپزخانه با طراحی اندیشیده‌شده که گرما، زیبایی و آسایش هر روزه را به قلب خانه شما
            می‌آورند. در دسته‌های کوچک بافته می‌شوند و برای زندگی ساخته شده‌اند.
          </p>
          <div className="mt-6 flex items-center gap-2.5">
            {socials.map((social) => (
              <a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noreferrer noopener"
                aria-label={social.label}
                className="grid h-10 w-10 place-items-center rounded-full border border-ivory/20 text-ivory/80 transition-all duration-300 hover:border-terracotta hover:bg-terracotta hover:text-ivory"
              >
                {social.icon}
              </a>
            ))}
          </div>
        </div>

        <FooterColumn title="فروشگاه" links={shopFooter} />
        <FooterColumn title="خدمات مشتری" links={careFooter} />
        <FooterColumn title="درباره ما" links={aboutFooter} />
      </div>

      <div className="border-t border-ivory/10">
        <div className="shell flex flex-col items-center justify-between gap-3 py-6 text-[12px] text-ivory/55 sm:flex-row">
          <p>© {currentYear()} TERRA &amp; THREAD. تمامی حقوق محفوظ است.</p>
          <p className="flex items-center gap-2">
            <span>بافته‌شده در پرتغال</span>
            <span className="h-1 w-1 rounded-full bg-terracotta" />
            <span>فروشگاه نمایشی طراحی</span>
          </p>
        </div>
      </div>
    </footer>
  )
}

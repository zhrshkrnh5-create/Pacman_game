import { Link } from 'react-router-dom'

/**
 * TERRA & THREAD brand lockup.
 * The mark is a small woven "swatch": a rounded square with an interlaced grid.
 * To rebrand, change the `brand.name` / `brand.tagline` values in src/data/content.js.
 */
export default function Logo({ variant = 'dark', compact = false, className = '', to = '/' }) {
  const ink = variant === 'light' ? 'text-ivory' : 'text-charcoal'
  const sub = variant === 'light' ? 'text-ivory/65' : 'text-brown/70'

  return (
    <Link to={to} aria-label="TERRA & THREAD — home" className={`group inline-flex items-center gap-3 ${className}`}>
      <span
        className={`grid h-9 w-9 shrink-0 place-items-center rounded-[11px] border transition-colors duration-300 ${
          variant === 'light'
            ? 'border-ivory/35 text-ivory group-hover:border-ivory/70'
            : 'border-charcoal/25 text-terracotta group-hover:border-terracotta'
        }`}
      >
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path d="M4 8.5h16M4 12h16M4 15.5h16" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
          <path d="M8.5 4v16M12 4v16M15.5 4v16" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" opacity="0.55" />
        </svg>
      </span>
      {!compact && (
        <span className="flex flex-col leading-none">
          <span className={`font-display text-[17px] font-medium tracking-[0.13em] ${ink}`}>TERRA &amp; THREAD</span>
          <span className={`mt-1 text-[8.5px] font-medium uppercase tracking-[0.34em] ${sub}`}>Kitchen Textiles</span>
        </span>
      )}
    </Link>
  )
}

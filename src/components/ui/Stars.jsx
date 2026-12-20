import { Star } from 'lucide-react'
import { formatNumber, formatRating } from '../../lib/format.js'

export default function Stars({ rating = 0, size = 13, showValue = false, count, className = '' }) {
  const full = Math.round(rating)
  return (
    <span
      className={`inline-flex items-center gap-1.5 ${className}`}
      aria-label={`امتیاز ${formatRating(rating)} از ۵`}
    >
      <span className="inline-flex items-center gap-0.5 text-terracotta">
        {[1, 2, 3, 4, 5].map((i) => (
          <Star
            key={i}
            size={size}
            strokeWidth={1.5}
            className={i <= full ? 'fill-terracotta' : 'fill-transparent text-beige'}
          />
        ))}
      </span>
      {showValue && <span className="text-[12px] font-medium text-brown">{formatRating(rating)}</span>}
      {typeof count === 'number' && <span className="text-[12px] text-brown/60">({formatNumber(count)})</span>}
    </span>
  )
}

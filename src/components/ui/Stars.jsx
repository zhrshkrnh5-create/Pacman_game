import { Star } from 'lucide-react'

export default function Stars({ rating = 0, size = 13, showValue = false, count, className = '' }) {
  const full = Math.round(rating)
  return (
    <span className={`inline-flex items-center gap-1.5 ${className}`} aria-label={`Rated ${rating} out of 5`}>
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
      {showValue && <span className="text-[12px] font-medium text-brown">{Number(rating).toFixed(1)}</span>}
      {typeof count === 'number' && <span className="text-[12px] text-brown/60">({count})</span>}
    </span>
  )
}

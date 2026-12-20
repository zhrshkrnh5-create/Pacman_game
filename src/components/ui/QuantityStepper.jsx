import { Minus, Plus } from 'lucide-react'
import { toPersianDigits } from '../../lib/format.js'

export default function QuantityStepper({ value, onChange, min = 1, max = 99, size = 'md', label = 'تعداد' }) {
  const btn =
    size === 'sm'
      ? 'h-7 w-7'
      : 'h-10 w-10'
  return (
    <div
      className={`inline-flex items-center rounded-pill border border-beige bg-ivory ${
        size === 'sm' ? 'h-8' : 'h-11'
      }`}
      role="group"
      aria-label={label}
    >
      <button
        type="button"
        className={`grid ${btn} place-items-center rounded-full text-brown transition hover:text-terracotta disabled:opacity-35`}
        onClick={() => onChange(Math.max(min, value - 1))}
        disabled={value <= min}
        aria-label="کاهش تعداد"
      >
        <Minus size={size === 'sm' ? 12 : 14} />
      </button>
      <span className={`min-w-8 text-center text-[13px] font-medium tabular-nums ${size === 'sm' ? 'min-w-6' : ''}`}>
        {toPersianDigits(value)}
      </span>
      <button
        type="button"
        className={`grid ${btn} place-items-center rounded-full text-brown transition hover:text-terracotta disabled:opacity-35`}
        onClick={() => onChange(Math.min(max, value + 1))}
        disabled={value >= max}
        aria-label="افزایش تعداد"
      >
        <Plus size={size === 'sm' ? 12 : 14} />
      </button>
    </div>
  )
}

const PERSIAN_DIGITS = '۰۱۲۳۴۵۶۷۸۹'
const ARABIC_DIGITS = '٠١٢٣٤٥٦٧٨٩'

export function toPersianDigits(value) {
  return String(value).replace(/[0-9]/g, (d) => PERSIAN_DIGITS[Number(d)])
}

export function fromPersianDigits(value) {
  return String(value)
    .replace(/[۰-۹]/g, (d) => PERSIAN_DIGITS.indexOf(d))
    .replace(/[٠-٩]/g, (d) => ARABIC_DIGITS.indexOf(d))
}

export function formatNumber(value) {
  const num = Number(value)
  if (Number.isNaN(num)) return ''
  return toPersianDigits(num.toLocaleString('en-US')).replace(/,/g, '٬')
}

export function formatPrice(value) {
  return `${formatNumber(value)} تومان`
}

export function formatRating(value) {
  return toPersianDigits(Number(value).toFixed(1)).replace('.', '٫')
}

export function discountPercent(price, compareAt) {
  if (!compareAt || compareAt <= price) return null
  return Math.round(((compareAt - price) / compareAt) * 100)
}

// Normalises Persian/Arabic variants so search matches regardless of keyboard layout.
export function normalizeFa(text) {
  return String(text)
    .toLowerCase()
    .replace(/ي/g, 'ی')
    .replace(/ك/g, 'ک')
    .replace(/[۰-۹]/g, (d) => PERSIAN_DIGITS.indexOf(d))
    .replace(/[٠-٩]/g, (d) => ARABIC_DIGITS.indexOf(d))
}

export function slugify(text) {
  return text
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '')
}

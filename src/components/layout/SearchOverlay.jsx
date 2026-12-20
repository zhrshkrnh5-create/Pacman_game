import { useEffect, useMemo, useRef, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { ArrowRight, Search, X } from 'lucide-react'
import { useStore } from '../../context/StoreContext.jsx'
import { categories, products } from '../../data/products.js'
import { formatPrice, normalizeFa } from '../../lib/format.js'

export default function SearchOverlay() {
  const { searchOpen, setSearchOpen } = useStore()
  const [query, setQuery] = useState('')
  const inputRef = useRef(null)
  const navigate = useNavigate()

  useEffect(() => {
    if (!searchOpen) return
    const onKey = (e) => e.key === 'Escape' && setSearchOpen(false)
    document.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    const t = window.setTimeout(() => inputRef.current?.focus(), 60)
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
      window.clearTimeout(t)
    }
  }, [searchOpen, setSearchOpen])

  const results = useMemo(() => {
    const q = normalizeFa(query.trim())
    if (!q) return []
    return products
      .filter((p) => {
        const cat = categories.find((c) => c.slug === p.category)
        const haystack = normalizeFa(
          [p.name, cat?.name, p.material, p.tagline, ...p.colors.map((c) => c.name)].join(' '),
        )
        return haystack.includes(q)
      })
      .slice(0, 5)
  }, [query])

  if (!searchOpen) return null

  const close = () => {
    setSearchOpen(false)
    setQuery('')
  }

  const submit = (e) => {
    e.preventDefault()
    const q = query.trim()
    if (!q) return
    close()
    navigate(`/shop?q=${encodeURIComponent(q)}`)
  }

  return (
    <div className="fixed inset-0 z-[70]" role="dialog" aria-modal="true" aria-label="جستجو">
      <button
        type="button"
        className="absolute inset-0 animate-fade-in bg-charcoal/45 backdrop-blur-sm"
        onClick={close}
        aria-label="بستن جستجو"
      />
      <div className="relative mx-auto mt-[10vh] w-[calc(100%-2rem)] max-w-2xl animate-fade-up">
        <div className="overflow-hidden rounded-card border border-beige/70 bg-ivory shadow-float">
          <form onSubmit={submit} className="flex items-center gap-3 border-b border-beige/70 px-5 py-4">
            <Search size={20} strokeWidth={1.6} className="shrink-0 text-terracotta" />
            <input
              ref={inputRef}
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="جستجوی حوله، کتان، اکسسوری…"
              aria-label="جستجوی محصولات"
              className="w-full bg-transparent text-[16px] text-charcoal placeholder:text-taupe focus:outline-none"
            />
            <button
              type="button"
              onClick={close}
              aria-label="بستن جستجو"
              className="grid h-9 w-9 shrink-0 place-items-center rounded-full text-brown transition hover:bg-cream"
            >
              <X size={18} strokeWidth={1.6} />
            </button>
          </form>

          <div className="max-h-[55vh] overflow-y-auto p-3">
            {!query.trim() && (
              <div className="px-3 py-6 text-center">
                <p className="eyebrow mb-3">جستجوهای محبوب</p>
                <div className="flex flex-wrap justify-center gap-2">
                  {['حوله وافل', 'راه‌راه', 'کتان', 'ست هدیه', 'دستکش فر'].map((term) => (
                    <button
                      key={term}
                      type="button"
                      onClick={() => setQuery(term)}
                      className="rounded-pill border border-beige bg-cream px-4 py-1.5 text-[13px] text-brown transition hover:border-terracotta hover:text-terracotta"
                    >
                      {term}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {query.trim() && results.length === 0 && (
              <div className="px-3 py-8 text-center">
                <p className="font-display text-[20px] text-charcoal">محصولی برای «{query}» پیدا نشد</p>
                <p className="mt-1 text-[14px] text-brown/70">
                  عبارت دیگری را امتحان کنید یا همه مجموعه را ببینید.
                </p>
              </div>
            )}

            {results.length > 0 && (
              <ul className="space-y-1">
                {results.map((product) => (
                  <li key={product.id}>
                    <Link
                      to={`/product/${product.slug}`}
                      onClick={close}
                      className="flex items-center gap-4 rounded-2xl px-3 py-2.5 transition hover:bg-cream"
                    >
                      <img
                        src={product.images[0]}
                        alt=""
                        className="h-16 w-14 rounded-xl object-cover"
                        loading="lazy"
                      />
                      <span className="min-w-0 flex-1">
                        <span className="block truncate font-display text-[16px] font-medium text-charcoal">
                          {product.name}
                        </span>
                        <span className="mt-0.5 block truncate text-[12px] text-brown/65">{product.tagline}</span>
                      </span>
                      <span className="whitespace-nowrap text-[13px] font-medium text-charcoal">
                        {formatPrice(product.price)}
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            )}

            {query.trim() && (
              <button
                type="button"
                onClick={submit}
                className="mt-2 flex w-full items-center justify-between rounded-2xl bg-cream px-4 py-3 text-[12px] font-medium text-charcoal transition hover:bg-beige/50"
              >
                مشاهده همه نتایج برای «{query.trim()}»
                <ArrowRight size={15} className="rtl:rotate-180" />
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

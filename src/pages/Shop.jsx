import { useEffect, useMemo, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { SlidersHorizontal, X } from 'lucide-react'
import FilterControls from '../components/product/FilterControls.jsx'
import ProductCard from '../components/product/ProductCard.jsx'
import Button from '../components/ui/Button.jsx'
import Reveal from '../components/ui/Reveal.jsx'
import { categories, priceBounds, products } from '../data/products.js'
import { collections } from '../data/content.js'

const SORT_OPTIONS = [
  { value: 'featured', label: 'Featured' },
  { value: 'best-selling', label: 'Best Selling' },
  { value: 'price-asc', label: 'Price: Low to High' },
  { value: 'price-desc', label: 'Price: High to Low' },
  { value: 'newest', label: 'Newest Arrivals' },
]

const splitList = (value) => (value ? value.split(',').filter(Boolean) : [])

export default function Shop({
  lockedCategory = null,
  eyebrow = 'Shop',
  title = 'The Full Collection',
  description = 'Waffle weaves, striped tea towels and everyday cotton pieces — woven in small batches from natural fibres.',
}) {
  const [searchParams, setSearchParams] = useSearchParams()
  const [panelOpen, setPanelOpen] = useState(false)

  const filters = useMemo(
    () => ({
      category: lockedCategory || searchParams.get('category') || '',
      collection: searchParams.get('collection') || '',
      q: searchParams.get('q') || '',
      sort: searchParams.get('sort') || 'featured',
      min: Number(searchParams.get('min') ?? priceBounds.min),
      max: Number(searchParams.get('max') ?? priceBounds.max),
      colors: splitList(searchParams.get('colors')),
      materials: splitList(searchParams.get('materials')),
      inStock: searchParams.get('stock') === 'in',
    }),
    [searchParams, lockedCategory],
  )

  const update = (key, value) => {
    const next = new URLSearchParams(searchParams)
    const paramMap = { colors: 'colors', materials: 'materials', inStock: 'stock' }

    if (key === 'min' && value <= priceBounds.min) next.delete('min')
    else if (key === 'max' && value >= priceBounds.max) next.delete('max')
    else if (key === 'colors' || key === 'materials') {
      if (value.length) next.set(paramMap[key], value.join(','))
      else next.delete(paramMap[key])
    } else if (key === 'inStock') {
      if (value) next.set('stock', 'in')
      else next.delete('stock')
    } else if (key === 'sort' && value === 'featured') next.delete('sort')
    else if (key === 'collection' && !value) next.delete('collection')
    else if (value === '' || value == null) next.delete(key)
    else next.set(key, String(value))

    setSearchParams(next, { replace: true })
  }

  const clearAll = () => {
    const next = new URLSearchParams()
    if (filters.q) next.set('q', filters.q)
    setSearchParams(next, { replace: true })
  }

  const clearSearch = () => update('q', '')

  useEffect(() => {
    if (!panelOpen) return
    const onKey = (e) => e.key === 'Escape' && setPanelOpen(false)
    document.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [panelOpen])

  const filtered = useMemo(() => {
    const q = filters.q.trim().toLowerCase()
    const list = products.filter((p) => {
      if (filters.category && p.category !== filters.category) return false
      if (filters.collection && !p.collections.includes(filters.collection)) return false
      if (p.price < filters.min || p.price > filters.max) return false
      if (filters.colors.length && !p.colors.some((c) => filters.colors.includes(c.name))) return false
      if (filters.materials.length && !filters.materials.includes(p.materialSlug)) return false
      if (filters.inStock && !p.inStock) return false
      if (q) {
        const haystack = [p.name, p.tagline, p.description, p.material, p.category.replace(/-/g, ' ')]
          .join(' ')
          .toLowerCase()
        if (!haystack.includes(q)) return false
      }
      return true
    })

    const sorted = [...list]
    switch (filters.sort) {
      case 'price-asc':
        sorted.sort((a, b) => a.price - b.price)
        break
      case 'price-desc':
        sorted.sort((a, b) => b.price - a.price)
        break
      case 'best-selling':
        sorted.sort((a, b) => b.reviewCount - a.reviewCount)
        break
      case 'newest':
        sorted.sort((a, b) => Number(b.isNew) - Number(a.isNew) || b.id.localeCompare(a.id))
        break
      default:
        sorted.sort(
          (a, b) =>
            Number(b.featured) - Number(a.featured) ||
            Number(b.bestseller) - Number(a.bestseller) ||
            b.rating - a.rating,
        )
    }
    return sorted
  }, [filters])

  const activeChips = useMemo(() => {
    const chips = []
    if (filters.q) chips.push({ key: 'q', label: `“${filters.q}”`, clear: () => update('q', '') })
    if (!lockedCategory && filters.category) {
      const cat = categories.find((c) => c.slug === filters.category)
      chips.push({ key: 'category', label: cat?.name || filters.category, clear: () => update('category', '') })
    }
    if (filters.collection) {
      const col = collections.find((c) => c.slug === filters.collection)
      chips.push({ key: 'collection', label: col?.title || filters.collection, clear: () => update('collection', '') })
    }
    if (filters.min > priceBounds.min || filters.max < priceBounds.max) {
      chips.push({
        key: 'price',
        label: `€${filters.min} – €${filters.max}`,
        clear: () => {
          const next = new URLSearchParams(searchParams)
          next.delete('min')
          next.delete('max')
          setSearchParams(next, { replace: true })
        },
      })
    }
    filters.colors.forEach((c) => chips.push({ key: `color-${c}`, label: c, clear: () => update('colors', filters.colors.filter((v) => v !== c)) }))
    filters.materials.forEach((m) => {
      const mat = categories && products.find((p) => p.materialSlug === m)?.material
      chips.push({ key: `mat-${m}`, label: mat || m, clear: () => update('materials', filters.materials.filter((v) => v !== m)) })
    })
    if (filters.inStock) chips.push({ key: 'stock', label: 'In stock', clear: () => update('inStock', false) })
    return chips
  }, [filters, lockedCategory, searchParams, setSearchParams])

  const activeCount = activeChips.length - (filters.q ? 1 : 0)
  const activeCollection = filters.collection
    ? collections.find((c) => c.slug === filters.collection)
    : null

  return (
    <div>
      {/* Page header */}
      <section className="border-b border-beige/60 bg-ivory">
        <div className="shell py-10 lg:py-14">
          <p className="eyebrow mb-3 flex items-center gap-3">
            <span className="h-px w-8 bg-terracotta/60" />
            {activeCollection ? 'Collection' : eyebrow}
          </p>
          <h1 className="display max-w-2xl text-balance text-[38px] sm:text-[48px] lg:text-[56px]">
            {activeCollection ? activeCollection.title : title}
          </h1>
          <p className="mt-4 max-w-xl text-[15px] leading-relaxed text-brown/80">
            {activeCollection ? activeCollection.description : description}
          </p>
        </div>
      </section>

      <section className="shell grid gap-8 py-8 lg:grid-cols-[250px_1fr] lg:gap-10 lg:py-12">
        {/* Sidebar (desktop) */}
        <aside className="hidden lg:block">
          <div className="sticky top-24 rounded-card border border-beige/60 bg-ivory/60 p-5">
            <FilterControls
              filters={filters}
              update={update}
              clearAll={clearAll}
              lockedCategory={lockedCategory}
              activeCount={activeCount}
            />
          </div>
        </aside>

        {/* Main */}
        <div>
          {/* Toolbar */}
          <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => setPanelOpen(true)}
                className="inline-flex items-center gap-2 rounded-pill border border-charcoal/20 bg-ivory px-4 py-2.5 text-[12px] font-medium uppercase tracking-[0.13em] text-charcoal transition hover:border-terracotta hover:text-terracotta lg:hidden"
              >
                <SlidersHorizontal size={14} />
                Filters
                {activeCount > 0 && (
                  <span className="grid h-5 min-w-5 place-items-center rounded-full bg-terracotta px-1 text-[10px] text-ivory">
                    {activeCount}
                  </span>
                )}
              </button>
              <p className="text-[13px] text-brown/75">
                <span className="font-medium text-charcoal">{filtered.length}</span>{' '}
                {filtered.length === 1 ? 'piece' : 'pieces'}
              </p>
            </div>

            <label className="flex items-center gap-2 text-[13px] text-brown/75">
              <span className="hidden sm:inline">Sort by</span>
              <select
                value={filters.sort}
                onChange={(e) => update('sort', e.target.value)}
                aria-label="Sort products"
                className="cursor-pointer rounded-pill border border-charcoal/15 bg-ivory px-4 py-2.5 text-[13px] font-medium text-charcoal focus:border-terracotta focus:outline-none"
              >
                {SORT_OPTIONS.map((opt) => (
                  <option key={opt.value} value={opt.value}>
                    {opt.label}
                  </option>
                ))}
              </select>
            </label>
          </div>

          {/* Active chips */}
          {activeChips.length > 0 && (
            <div className="mb-6 flex flex-wrap items-center gap-2">
              {activeChips.map((chip) => (
                <button
                  key={chip.key}
                  type="button"
                  onClick={chip.clear}
                  className="inline-flex items-center gap-1.5 rounded-pill border border-beige bg-ivory px-3 py-1.5 text-[12px] text-brown transition hover:border-terracotta hover:text-terracotta"
                >
                  {chip.label}
                  <X size={12} />
                </button>
              ))}
              <button
                type="button"
                onClick={clearAll}
                className="ml-1 text-[12px] font-medium text-terracotta underline-offset-2 hover:underline"
              >
                Clear all
              </button>
            </div>
          )}

          {/* Grid */}
          {filtered.length > 0 ? (
            <div
              key={`${filters.category}-${filters.sort}-${filters.q}-${filtered.length}`}
              className="grid animate-fade-in grid-cols-2 gap-x-3 gap-y-9 sm:gap-x-5 md:grid-cols-3 lg:gap-x-6 lg:gap-y-12"
            >
              {filtered.map((product, i) => (
                <Reveal key={product.id} delay={(i % 3) * 60}>
                  <ProductCard product={product} />
                </Reveal>
              ))}
            </div>
          ) : (
            <div className="flex flex-col items-center rounded-card border border-dashed border-beige bg-ivory/60 px-6 py-20 text-center">
              <p className="font-display text-[26px] text-charcoal">No pieces match these filters</p>
              <p className="mt-2 max-w-sm text-[14px] text-brown/70">
                Try removing a filter or two — our full collection is only a click away.
              </p>
              <Button type="button" onClick={clearAll} className="mt-6">
                Clear filters
              </Button>
            </div>
          )}
        </div>
      </section>

      {/* Mobile filter panel */}
      {panelOpen && (
        <div className="fixed inset-0 z-[75] lg:hidden" role="dialog" aria-modal="true" aria-label="Filters">
          <button
            type="button"
            className="absolute inset-0 animate-fade-in bg-charcoal/40 backdrop-blur-sm"
            onClick={() => setPanelOpen(false)}
            aria-label="Close filters"
          />
          <div className="absolute inset-y-0 left-0 flex w-[90%] max-w-sm animate-slide-in flex-col bg-cream shadow-float">
            <div className="flex items-center justify-between border-b border-beige/70 px-5 py-4">
              <p className="font-display text-[22px] text-charcoal">Refine your selection</p>
              <button
                type="button"
                onClick={() => setPanelOpen(false)}
                aria-label="Close filters"
                className="grid h-10 w-10 place-items-center rounded-full text-charcoal transition hover:bg-ivory"
              >
                <X size={20} strokeWidth={1.6} />
              </button>
            </div>
            <div className="flex-1 overflow-y-auto px-5 py-5">
              <FilterControls
                filters={filters}
                update={update}
                clearAll={clearAll}
                lockedCategory={lockedCategory}
                activeCount={activeCount}
              />
            </div>
            <div className="border-t border-beige/70 bg-cream px-5 py-4">
              <Button type="button" size="lg" className="w-full" onClick={() => setPanelOpen(false)}>
                Show {filtered.length} {filtered.length === 1 ? 'piece' : 'pieces'}
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

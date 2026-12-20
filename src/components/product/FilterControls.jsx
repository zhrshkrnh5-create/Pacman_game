import { Check, RotateCcw } from 'lucide-react'
import { categories, colorFilters, materials, priceBounds } from '../../data/products.js'
import { collections } from '../../data/content.js'

function Section({ title, children }) {
  return (
    <div className="border-b border-beige/70 py-5 first:pt-0 last:border-b-0">
      <h3 className="mb-3.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-brown/80">{title}</h3>
      {children}
    </div>
  )
}

export default function FilterControls({ filters, update, clearAll, lockedCategory = null, activeCount }) {
  const { category, collection, min, max, colors, materials: selectedMaterials, inStock } = filters

  const toggleList = (key, value) => {
    const current = filters[key]
    const next = current.includes(value) ? current.filter((v) => v !== value) : [...current, value]
    update(key, next)
  }

  const setPrice = (key, value) => {
    const num = Number(value)
    if (Number.isNaN(num)) return
    update(key, Math.min(priceBounds.max, Math.max(0, num)))
  }

  return (
    <div>
      <div className="mb-4 flex items-center justify-between">
        <p className="font-display text-[20px] text-charcoal">Filters</p>
        {activeCount > 0 && (
          <button
            type="button"
            onClick={clearAll}
            className="inline-flex items-center gap-1.5 text-[12px] font-medium text-terracotta transition hover:text-rust"
          >
            <RotateCcw size={12} /> Clear all
          </button>
        )}
      </div>

      {!lockedCategory && (
        <Section title="Category">
          <ul className="space-y-1">
            <li>
              <button
                type="button"
                onClick={() => update('category', '')}
                className={`w-full rounded-lg px-2.5 py-2 text-left text-[14px] transition ${
                  !category ? 'bg-ivory font-medium text-terracotta' : 'text-brown hover:bg-ivory hover:text-charcoal'
                }`}
              >
                All Products
              </button>
            </li>
            {categories.map((cat) => (
              <li key={cat.slug}>
                <button
                  type="button"
                  onClick={() => update('category', cat.slug)}
                  className={`w-full rounded-lg px-2.5 py-2 text-left text-[14px] transition ${
                    category === cat.slug
                      ? 'bg-ivory font-medium text-terracotta'
                      : 'text-brown hover:bg-ivory hover:text-charcoal'
                  }`}
                >
                  {cat.name}
                </button>
              </li>
            ))}
          </ul>
        </Section>
      )}

      <Section title="Collection">
        <div className="space-y-1">
          {collections.map((col) => (
            <label
              key={col.slug}
              className="flex cursor-pointer items-center gap-2.5 rounded-lg px-2 py-1.5 text-[14px] text-brown transition hover:text-charcoal"
            >
              <input
                type="radio"
                name="collection"
                checked={collection === col.slug}
                onChange={() => update('collection', col.slug)}
                className="sr-only"
              />
              <span
                className={`grid h-4 w-4 place-items-center rounded-full border transition ${
                  collection === col.slug ? 'border-terracotta bg-terracotta' : 'border-taupe/60 bg-ivory'
                }`}
              >
                {collection === col.slug && <span className="h-1.5 w-1.5 rounded-full bg-ivory" />}
              </span>
              {col.title}
            </label>
          ))}
          <button
            type="button"
            onClick={() => update('collection', '')}
            className={`rounded-lg px-2 py-1.5 text-[13px] transition ${
              !collection ? 'font-medium text-terracotta' : 'text-brown/70 hover:text-charcoal'
            }`}
          >
            Any collection
          </button>
        </div>
      </Section>

      <Section title="Price">
        <div className="px-0.5">
          <div className="flex items-center justify-between text-[13px] text-brown">
            <span>€{min}</span>
            <span>€{max}</span>
          </div>
          <input
            type="range"
            min={priceBounds.min}
            max={priceBounds.max}
            step={1}
            value={max}
            onChange={(e) => setPrice('max', Math.max(Number(e.target.value), min))}
            aria-label="Maximum price"
            className="range-slider mt-3 w-full"
          />
          <div className="mt-4 grid grid-cols-2 gap-2">
            <label className="relative">
              <span className="sr-only">Minimum price</span>
              <span className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-[13px] text-brown/60">€</span>
              <input
                type="number"
                min={0}
                max={max}
                value={min}
                onChange={(e) => setPrice('min', Math.min(Number(e.target.value) || 0, max))}
                className="w-full rounded-lg border border-beige bg-ivory py-2 pl-6 pr-2 text-[13px] focus:border-terracotta focus:outline-none"
              />
            </label>
            <label className="relative">
              <span className="sr-only">Maximum price</span>
              <span className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-[13px] text-brown/60">€</span>
              <input
                type="number"
                min={min}
                max={priceBounds.max}
                value={max}
                onChange={(e) => setPrice('max', Math.max(Number(e.target.value) || 0, min))}
                className="w-full rounded-lg border border-beige bg-ivory py-2 pl-6 pr-2 text-[13px] focus:border-terracotta focus:outline-none"
              />
            </label>
          </div>
        </div>
      </Section>

      <Section title="Colour">
        <div className="grid grid-cols-2 gap-x-2 gap-y-1.5">
          {colorFilters.map((color) => {
            const active = colors.includes(color.name)
            return (
              <button
                key={color.name}
                type="button"
                onClick={() => toggleList('colors', color.name)}
                aria-pressed={active}
                className={`flex items-center gap-2 rounded-lg px-2 py-1.5 text-left text-[13px] transition ${
                  active ? 'bg-ivory font-medium text-charcoal' : 'text-brown hover:bg-ivory'
                }`}
              >
                <span
                  className={`grid h-5 w-5 shrink-0 place-items-center rounded-full ring-1 ring-charcoal/15 transition ${
                    active ? 'ring-2 ring-terracotta ring-offset-1 ring-offset-cream' : ''
                  }`}
                  style={{ backgroundColor: color.hex }}
                >
                  {active && (
                    <Check
                      size={11}
                      strokeWidth={2.6}
                      className={color.name === 'Ivory' || color.name === 'Cream' || color.name === 'Soft Beige' ? 'text-charcoal' : 'text-ivory'}
                    />
                  )}
                </span>
                {color.name}
              </button>
            )
          })}
        </div>
      </Section>

      <Section title="Material">
        <ul className="space-y-1">
          {materials.map((m) => {
            const active = selectedMaterials.includes(m.slug)
            return (
              <li key={m.slug}>
                <button
                  type="button"
                  onClick={() => toggleList('materials', m.slug)}
                  aria-pressed={active}
                  className={`flex w-full items-center gap-2.5 rounded-lg px-2 py-1.5 text-left text-[14px] transition ${
                    active ? 'font-medium text-charcoal' : 'text-brown hover:text-charcoal'
                  }`}
                >
                  <span
                    className={`grid h-4 w-4 shrink-0 place-items-center rounded-[5px] border transition ${
                      active ? 'border-terracotta bg-terracotta text-ivory' : 'border-taupe/60 bg-ivory'
                    }`}
                  >
                    {active && <Check size={11} strokeWidth={2.8} />}
                  </span>
                  {m.name}
                </button>
              </li>
            )
          })}
        </ul>
      </Section>

      <Section title="Availability">
        <button
          type="button"
          role="switch"
          aria-checked={inStock}
          onClick={() => update('inStock', !inStock)}
          className="flex w-full items-center justify-between rounded-lg px-2 py-1.5 text-left text-[14px] text-brown transition hover:text-charcoal"
        >
          In stock only
          <span
            className={`relative h-5 w-9 rounded-full transition-colors duration-300 ${
              inStock ? 'bg-terracotta' : 'bg-beige'
            }`}
          >
            <span
              className={`absolute top-0.5 h-4 w-4 rounded-full bg-ivory shadow transition-all duration-300 ${
                inStock ? 'left-[18px]' : 'left-0.5'
              }`}
            />
          </span>
        </button>
      </Section>
    </div>
  )
}

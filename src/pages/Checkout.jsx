import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, Check, CreditCard, Lock, ShoppingBag, Truck } from 'lucide-react'
import { useStore } from '../context/StoreContext.jsx'
import { brand, shippingMethods } from '../data/content.js'
import { formatPrice } from '../lib/format.js'
import Button from '../components/ui/Button.jsx'

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

const COUNTRIES = ['Portugal', 'Spain', 'France', 'Italy', 'Germany', 'Netherlands', 'United Kingdom', 'Other']

const INITIAL_FORM = {
  email: '',
  firstName: '',
  lastName: '',
  address: '',
  apartment: '',
  city: '',
  postal: '',
  country: 'Portugal',
}

export default function Checkout() {
  const { cart, subtotal, clearCart, updateQty, removeFromCart } = useStore()
  const [form, setForm] = useState(INITIAL_FORM)
  const [errors, setErrors] = useState({})
  const [shippingId, setShippingId] = useState('standard')
  const [submitted, setSubmitted] = useState(null)

  const method = shippingMethods.find((m) => m.id === shippingId) || shippingMethods[0]
  const shippingCost = method.freeOver && subtotal >= method.freeOver ? 0 : method.price
  const total = subtotal + shippingCost

  const setField = (key, value) => {
    setForm((prev) => ({ ...prev, [key]: value }))
    if (errors[key]) setErrors((prev) => ({ ...prev, [key]: undefined }))
  }

  const validate = () => {
    const next = {}
    if (!form.email.trim()) next.email = 'Please enter your email address.'
    else if (!EMAIL_RE.test(form.email.trim())) next.email = 'Please enter a valid email address.'
    if (!form.firstName.trim()) next.firstName = 'First name is required.'
    if (!form.lastName.trim()) next.lastName = 'Last name is required.'
    if (!form.address.trim()) next.address = 'Street address is required.'
    if (!form.city.trim()) next.city = 'City is required.'
    if (!form.postal.trim()) next.postal = 'Postal code is required.'
    if (!form.country) next.country = 'Please choose a country.'
    return next
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    const next = validate()
    setErrors(next)
    const firstError = Object.keys(next)[0]
    if (firstError) {
      document.getElementById(`checkout-${firstError}`)?.focus()
      return
    }
    const order = {
      number: `TT-${Date.now().toString().slice(-6)}`,
      firstName: form.firstName.trim(),
      email: form.email.trim(),
      city: form.city.trim(),
      country: form.country,
      method,
      items: cart,
      subtotal,
      shipping: shippingCost,
      total,
    }
    setSubmitted(order)
    clearCart()
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const fieldError = (key) =>
    errors[key] ? (
      <p id={`checkout-${key}-error`} role="alert" className="mt-1.5 text-[12.5px] font-medium text-rust">
        {errors[key]}
      </p>
    ) : null

  // ----- Demo order confirmation (clearly separated from real payment) -----
  if (submitted) {
    return (
      <div className="shell max-w-3xl py-14 lg:py-20">
        <div className="rounded-[28px] border border-beige/70 bg-ivory p-7 shadow-card sm:p-10">
          <span className="grid h-14 w-14 place-items-center rounded-full bg-terracotta text-ivory">
            <Check size={26} strokeWidth={2} />
          </span>
          <p className="eyebrow mt-6">Order summary</p>
          <h1 className="display mt-2 text-[34px] sm:text-[42px]">Thank you, {submitted.firstName}.</h1>
          <p className="mt-3 text-[15px] leading-relaxed text-brown/85">
            Your demo order <span className="font-medium text-charcoal">{submitted.number}</span> has been
            recorded for {submitted.email}.
          </p>

          <div className="mt-6 flex items-start gap-3 rounded-2xl border border-beige bg-cream px-5 py-4">
            <CreditCard size={18} strokeWidth={1.6} className="mt-0.5 shrink-0 text-terracotta" />
            <p className="text-[13.5px] leading-relaxed text-brown">
              <span className="font-semibold text-charcoal">This is a design demonstration.</span> No payment
              was taken, no confirmation email was sent, and no items will be shipped. In a live store this
              step would hand off to a connected payment provider.
            </p>
          </div>

          <div className="mt-8">
            <h2 className="mb-3 text-[12px] font-semibold uppercase tracking-[0.16em] text-brown/80">
              Your pieces
            </h2>
            <ul className="divide-y divide-beige/70 border-y border-beige/70">
              {submitted.items.map((item) => (
                <li key={item.key} className="flex items-center gap-4 py-3">
                  <img src={item.image} alt="" className="h-14 w-12 rounded-lg object-cover" />
                  <div className="min-w-0 flex-1">
                    <p className="truncate font-display text-[16px] text-charcoal">{item.name}</p>
                    <p className="text-[12px] text-brown/65">
                      {item.color.name} · Qty {item.qty}
                    </p>
                  </div>
                  <span className="text-[14px] font-medium">{formatPrice(item.price * item.qty)}</span>
                </li>
              ))}
            </ul>
            <dl className="mt-4 space-y-2 text-[14px]">
              <div className="flex justify-between">
                <dt className="text-brown">Subtotal</dt>
                <dd>{formatPrice(submitted.subtotal)}</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-brown">{submitted.method.name}</dt>
                <dd>{submitted.shipping === 0 ? 'Complimentary' : formatPrice(submitted.shipping)}</dd>
              </div>
              <div className="flex justify-between border-t border-beige/70 pt-3 text-[17px] font-medium">
                <dt>Total (not charged)</dt>
                <dd>{formatPrice(submitted.total)}</dd>
              </div>
            </dl>
          </div>

          <div className="mt-8 flex flex-wrap gap-3">
            <Button as={Link} to="/shop" size="lg">
              Continue shopping
              <ArrowRight size={15} />
            </Button>
            <Button as={Link} to="/" variant="secondary" size="lg">
              Back to home
            </Button>
          </div>
        </div>
      </div>
    )
  }

  // ----- Empty cart -----
  if (cart.length === 0) {
    return (
      <div className="shell flex flex-col items-center py-24 text-center">
        <span className="grid h-20 w-20 place-items-center rounded-full bg-ivory text-terracotta ring-1 ring-beige">
          <ShoppingBag size={30} strokeWidth={1.3} />
        </span>
        <h1 className="display mt-6 text-[36px]">Your bag is empty</h1>
        <p className="mt-3 max-w-sm text-[15px] text-brown/75">
          Add a piece or two to your bag and your order summary will appear here.
        </p>
        <Button as={Link} to="/shop" className="mt-7">
          Explore the collection
          <ArrowRight size={14} />
        </Button>
      </div>
    )
  }

  return (
    <div>
      <section className="border-b border-beige/60 bg-ivory">
        <div className="shell py-9 lg:py-12">
          <p className="eyebrow mb-3 flex items-center gap-3">
            <span className="h-px w-8 bg-terracotta/60" />
            Secure checkout
          </p>
          <h1 className="display text-[36px] sm:text-[44px]">Almost yours</h1>
          <p className="mt-3 max-w-xl text-[14.5px] text-brown/80">
            A few details and your kitchen textiles will be on their way. This storefront is a design demo —
            no payment details are collected.
          </p>
        </div>
      </section>

      <form onSubmit={handleSubmit} noValidate className="shell grid gap-10 py-10 lg:grid-cols-[1.15fr_0.85fr] lg:gap-14 lg:py-14">
        {/* Left: form */}
        <div className="space-y-8">
          {/* Contact */}
          <fieldset className="rounded-card border border-beige/70 bg-ivory/60 p-5 sm:p-7">
            <legend className="px-1 font-display text-[22px] text-charcoal">1. Contact</legend>
            <div className="mt-2">
              <label htmlFor="checkout-email" className="field-label">Email address</label>
              <input
                id="checkout-email"
                type="email"
                autoComplete="email"
                value={form.email}
                onChange={(e) => setField('email', e.target.value)}
                placeholder="you@example.com"
                aria-invalid={Boolean(errors.email)}
                className={`field ${errors.email ? 'border-rust' : ''}`}
              />
              {fieldError('email')}
              <p className="mt-2 text-[12px] text-brown/60">We’ll send your order confirmation here.</p>
            </div>
          </fieldset>

          {/* Shipping address */}
          <fieldset className="rounded-card border border-beige/70 bg-ivory/60 p-5 sm:p-7">
            <legend className="px-1 font-display text-[22px] text-charcoal">2. Shipping address</legend>
            <div className="mt-2 grid gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="checkout-firstName" className="field-label">First name</label>
                <input
                  id="checkout-firstName"
                  autoComplete="given-name"
                  value={form.firstName}
                  onChange={(e) => setField('firstName', e.target.value)}
                  aria-invalid={Boolean(errors.firstName)}
                  className={`field ${errors.firstName ? 'border-rust' : ''}`}
                />
                {fieldError('firstName')}
              </div>
              <div>
                <label htmlFor="checkout-lastName" className="field-label">Last name</label>
                <input
                  id="checkout-lastName"
                  autoComplete="family-name"
                  value={form.lastName}
                  onChange={(e) => setField('lastName', e.target.value)}
                  aria-invalid={Boolean(errors.lastName)}
                  className={`field ${errors.lastName ? 'border-rust' : ''}`}
                />
                {fieldError('lastName')}
              </div>
              <div className="sm:col-span-2">
                <label htmlFor="checkout-address" className="field-label">Street address</label>
                <input
                  id="checkout-address"
                  autoComplete="street-address"
                  value={form.address}
                  onChange={(e) => setField('address', e.target.value)}
                  placeholder="Rua das Flores 24"
                  aria-invalid={Boolean(errors.address)}
                  className={`field ${errors.address ? 'border-rust' : ''}`}
                />
                {fieldError('address')}
              </div>
              <div className="sm:col-span-2">
                <label htmlFor="checkout-apartment" className="field-label">
                  Apartment, suite <span className="normal-case tracking-normal text-brown/50">(optional)</span>
                </label>
                <input
                  id="checkout-apartment"
                  autoComplete="address-line2"
                  value={form.apartment}
                  onChange={(e) => setField('apartment', e.target.value)}
                  className="field"
                />
              </div>
              <div>
                <label htmlFor="checkout-city" className="field-label">City</label>
                <input
                  id="checkout-city"
                  autoComplete="address-level2"
                  value={form.city}
                  onChange={(e) => setField('city', e.target.value)}
                  aria-invalid={Boolean(errors.city)}
                  className={`field ${errors.city ? 'border-rust' : ''}`}
                />
                {fieldError('city')}
              </div>
              <div>
                <label htmlFor="checkout-postal" className="field-label">Postal code</label>
                <input
                  id="checkout-postal"
                  autoComplete="postal-code"
                  value={form.postal}
                  onChange={(e) => setField('postal', e.target.value)}
                  aria-invalid={Boolean(errors.postal)}
                  className={`field ${errors.postal ? 'border-rust' : ''}`}
                />
                {fieldError('postal')}
              </div>
              <div className="sm:col-span-2">
                <label htmlFor="checkout-country" className="field-label">Country</label>
                <select
                  id="checkout-country"
                  autoComplete="country-name"
                  value={form.country}
                  onChange={(e) => setField('country', e.target.value)}
                  className="field cursor-pointer"
                >
                  {COUNTRIES.map((c) => (
                    <option key={c} value={c}>{c}</option>
                  ))}
                </select>
                {fieldError('country')}
              </div>
            </div>
          </fieldset>

          {/* Shipping method */}
          <fieldset className="rounded-card border border-beige/70 bg-ivory/60 p-5 sm:p-7">
            <legend className="px-1 font-display text-[22px] text-charcoal">3. Shipping method</legend>
            <div className="mt-2 space-y-2.5">
              {shippingMethods.map((m) => {
                const isFree = m.freeOver && subtotal >= m.freeOver
                const active = shippingId === m.id
                return (
                  <label
                    key={m.id}
                    className={`flex cursor-pointer items-center gap-4 rounded-2xl border px-4 py-3.5 transition ${
                      active ? 'border-terracotta bg-cream' : 'border-beige bg-ivory hover:border-taupe'
                    }`}
                  >
                    <input
                      type="radio"
                      name="shipping"
                      checked={active}
                      onChange={() => setShippingId(m.id)}
                      className="sr-only"
                    />
                    <span
                      className={`grid h-5 w-5 shrink-0 place-items-center rounded-full border transition ${
                        active ? 'border-terracotta bg-terracotta' : 'border-taupe bg-ivory'
                      }`}
                    >
                      {active && <span className="h-2 w-2 rounded-full bg-ivory" />}
                    </span>
                    <span className="flex-1">
                      <span className="block text-[14.5px] font-medium text-charcoal">{m.name}</span>
                      <span className="mt-0.5 block text-[12.5px] text-brown/70">{m.description}</span>
                    </span>
                    <span className="text-[14px] font-medium text-charcoal">
                      {isFree ? 'Complimentary' : formatPrice(m.price)}
                    </span>
                  </label>
                )
              })}
            </div>
            <p className="mt-3 flex items-center gap-2 text-[12px] text-brown/65">
              <Truck size={13} /> Complimentary standard shipping on orders over {formatPrice(brand.freeShippingThreshold)}.
            </p>
          </fieldset>

          {/* Payment placeholder */}
          <fieldset className="rounded-card border border-dashed border-taupe/70 bg-cream/60 p-5 sm:p-7">
            <legend className="px-1 font-display text-[22px] text-charcoal">4. Payment</legend>
            <div className="mt-2 flex items-start gap-4 rounded-2xl bg-ivory px-4 py-4 ring-1 ring-beige/70">
              <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-cream text-terracotta">
                <CreditCard size={18} strokeWidth={1.6} />
              </span>
              <div>
                <p className="text-[14.5px] font-medium text-charcoal">Payment method placeholder</p>
                <p className="mt-1 text-[13px] leading-relaxed text-brown/75">
                  Online payment is not connected in this design demo. No card details are requested or
                  stored, and placing an order below will not charge you.
                </p>
              </div>
            </div>
          </fieldset>
        </div>

        {/* Right: order summary */}
        <aside className="lg:sticky lg:top-24 lg:self-start">
          <div className="rounded-card border border-beige/70 bg-ivory p-5 shadow-card sm:p-6">
            <h2 className="font-display text-[22px] text-charcoal">Order summary</h2>
            <ul className="mt-4 max-h-[320px] space-y-4 overflow-y-auto pr-1">
              {cart.map((item) => (
                <li key={item.key} className="flex gap-3">
                  <img src={item.image} alt="" className="h-16 w-14 shrink-0 rounded-xl object-cover" />
                  <div className="min-w-0 flex-1">
                    <p className="truncate font-display text-[15px] text-charcoal">{item.name}</p>
                    <p className="mt-0.5 flex items-center gap-1.5 text-[12px] text-brown/65">
                      <span className="h-2 w-2 rounded-full ring-1 ring-charcoal/10" style={{ backgroundColor: item.color.hex }} />
                      {item.color.name}
                    </p>
                    <div className="mt-1.5 flex items-center justify-between">
                      <div className="flex items-center gap-1 text-[12px] text-brown/70">
                        <button
                          type="button"
                          onClick={() => updateQty(item.key, item.qty - 1)}
                          className="grid h-6 w-6 place-items-center rounded-full border border-beige transition hover:border-terracotta"
                          aria-label={`Decrease quantity of ${item.name}`}
                        >
                          −
                        </button>
                        <span className="w-5 text-center tabular-nums text-charcoal">{item.qty}</span>
                        <button
                          type="button"
                          onClick={() => updateQty(item.key, item.qty + 1)}
                          className="grid h-6 w-6 place-items-center rounded-full border border-beige transition hover:border-terracotta"
                          aria-label={`Increase quantity of ${item.name}`}
                        >
                          +
                        </button>
                        <button
                          type="button"
                          onClick={() => removeFromCart(item.key)}
                          className="ml-1 text-[11px] text-brown/50 underline-offset-2 hover:text-terracotta hover:underline"
                        >
                          Remove
                        </button>
                      </div>
                      <span className="text-[13.5px] font-medium">{formatPrice(item.price * item.qty)}</span>
                    </div>
                  </div>
                </li>
              ))}
            </ul>

            <dl className="mt-5 space-y-2.5 border-t border-beige/70 pt-4 text-[14px]">
              <div className="flex justify-between">
                <dt className="text-brown">Subtotal</dt>
                <dd className="font-medium">{formatPrice(subtotal)}</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-brown">{method.name}</dt>
                <dd className="font-medium">{shippingCost === 0 ? 'Complimentary' : formatPrice(shippingCost)}</dd>
              </div>
              <div className="flex justify-between border-t border-beige/70 pt-3 text-[18px]">
                <dt className="font-medium text-charcoal">Total</dt>
                <dd className="font-display text-charcoal">{formatPrice(total)}</dd>
              </div>
            </dl>

            <Button type="submit" size="lg" className="mt-5 w-full">
              <Lock size={14} />
              Place Demo Order
            </Button>
            <p className="mt-3 text-center text-[11.5px] leading-relaxed text-brown/60">
              Demo checkout — no payment will be taken and no order will ship.
            </p>
          </div>
        </aside>
      </form>
    </div>
  )
}

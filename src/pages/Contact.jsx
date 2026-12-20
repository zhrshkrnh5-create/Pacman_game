import { useState } from 'react'
import { Check, Clock, Mail, MapPin, Phone } from 'lucide-react'
import { brand } from '../data/content.js'
import Button from '../components/ui/Button.jsx'

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', subject: 'General enquiry', message: '' })
  const [errors, setErrors] = useState({})
  const [sent, setSent] = useState(false)

  const setField = (key, value) => {
    setForm((prev) => ({ ...prev, [key]: value }))
    if (errors[key]) setErrors((prev) => ({ ...prev, [key]: undefined }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    const next = {}
    if (!form.name.trim()) next.name = 'Please tell us your name.'
    if (!form.email.trim()) next.email = 'Please enter your email address.'
    else if (!EMAIL_RE.test(form.email.trim())) next.email = 'Please enter a valid email address.'
    if (!form.message.trim()) next.message = 'Please write a short message.'
    setErrors(next)
    if (Object.keys(next).length) {
      document.getElementById(`contact-${Object.keys(next)[0]}`)?.focus()
      return
    }
    setSent(true)
  }

  return (
    <div>
      <section className="border-b border-beige/60 bg-ivory">
        <div className="shell py-10 lg:py-14">
          <p className="eyebrow mb-3 flex items-center gap-3">
            <span className="h-px w-8 bg-terracotta/60" />
            Contact
          </p>
          <h1 className="display max-w-2xl text-balance text-[38px] sm:text-[48px] lg:text-[54px]">
            We’d love to hear from you
          </h1>
          <p className="mt-4 max-w-xl text-[15px] leading-relaxed text-brown/80">
            Questions about a piece, an order or a wholesale enquiry? Our small studio in Lisbon is happy to
            help.
          </p>
        </div>
      </section>

      <section className="shell grid gap-10 py-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16 lg:py-16">
        {/* Info */}
        <div className="space-y-6">
          <div className="rounded-card border border-beige/70 bg-ivory p-6">
            <h2 className="font-display text-[22px] text-charcoal">The studio</h2>
            <ul className="mt-4 space-y-4 text-[14.5px] text-brown/85">
              <li className="flex items-start gap-3">
                <MapPin size={17} strokeWidth={1.6} className="mt-0.5 shrink-0 text-terracotta" />
                {brand.address}
              </li>
              <li className="flex items-start gap-3">
                <Mail size={17} strokeWidth={1.6} className="mt-0.5 shrink-0 text-terracotta" />
                <a href={`mailto:${brand.email}`} className="underline-offset-2 hover:text-terracotta hover:underline">
                  {brand.email}
                </a>
              </li>
              <li className="flex items-start gap-3">
                <Phone size={17} strokeWidth={1.6} className="mt-0.5 shrink-0 text-terracotta" />
                {brand.phone}
              </li>
              <li className="flex items-start gap-3">
                <Clock size={17} strokeWidth={1.6} className="mt-0.5 shrink-0 text-terracotta" />
                Monday – Friday, 9:00 – 17:00 (WET)
              </li>
            </ul>
          </div>

          <div className="zoom-frame overflow-hidden rounded-card ring-1 ring-beige/60">
            <img
              src="/images/life-table.jpg"
              alt="A warm kitchen table set with terracotta textiles and fresh bread"
              className="aspect-[4/3] w-full object-cover"
              loading="lazy"
            />
          </div>
        </div>

        {/* Form */}
        <div className="rounded-card border border-beige/70 bg-ivory p-6 sm:p-9">
          {sent ? (
            <div className="flex h-full flex-col items-start justify-center py-6">
              <span className="grid h-14 w-14 place-items-center rounded-full bg-terracotta text-ivory">
                <Check size={24} strokeWidth={2} />
              </span>
              <h2 className="display mt-6 text-[32px]">Thank you, {form.name.split(' ')[0]}.</h2>
              <p className="mt-3 max-w-md text-[15px] leading-relaxed text-brown/85">
                Your message has been noted. This demo storefront doesn’t send emails yet — in a live store,
                our studio would reply within one business day.
              </p>
              <Button
                type="button"
                variant="secondary"
                className="mt-7"
                onClick={() => {
                  setSent(false)
                  setForm({ name: '', email: '', subject: 'General enquiry', message: '' })
                }}
              >
                Send another message
              </Button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate>
              <h2 className="font-display text-[24px] text-charcoal">Send a message</h2>
              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="contact-name" className="field-label">Name</label>
                  <input
                    id="contact-name"
                    value={form.name}
                    onChange={(e) => setField('name', e.target.value)}
                    aria-invalid={Boolean(errors.name)}
                    className={`field ${errors.name ? 'border-rust' : ''}`}
                  />
                  {errors.name && <p role="alert" className="mt-1.5 text-[12.5px] font-medium text-rust">{errors.name}</p>}
                </div>
                <div>
                  <label htmlFor="contact-email" className="field-label">Email</label>
                  <input
                    id="contact-email"
                    type="email"
                    value={form.email}
                    onChange={(e) => setField('email', e.target.value)}
                    aria-invalid={Boolean(errors.email)}
                    className={`field ${errors.email ? 'border-rust' : ''}`}
                  />
                  {errors.email && <p role="alert" className="mt-1.5 text-[12.5px] font-medium text-rust">{errors.email}</p>}
                </div>
                <div className="sm:col-span-2">
                  <label htmlFor="contact-subject" className="field-label">Subject</label>
                  <select
                    id="contact-subject"
                    value={form.subject}
                    onChange={(e) => setField('subject', e.target.value)}
                    className="field cursor-pointer"
                  >
                    {['General enquiry', 'Order support', 'Shipping & returns', 'Wholesale', 'Press'].map((s) => (
                      <option key={s}>{s}</option>
                    ))}
                  </select>
                </div>
                <div className="sm:col-span-2">
                  <label htmlFor="contact-message" className="field-label">Message</label>
                  <textarea
                    id="contact-message"
                    rows={5}
                    value={form.message}
                    onChange={(e) => setField('message', e.target.value)}
                    aria-invalid={Boolean(errors.message)}
                    className={`field resize-none ${errors.message ? 'border-rust' : ''}`}
                  />
                  {errors.message && <p role="alert" className="mt-1.5 text-[12.5px] font-medium text-rust">{errors.message}</p>}
                </div>
              </div>
              <Button type="submit" size="lg" className="mt-6">
                Send message
              </Button>
            </form>
          )}
        </div>
      </section>
    </div>
  )
}

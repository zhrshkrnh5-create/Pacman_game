import { useState } from 'react'
import { ArrowRight, Check } from 'lucide-react'
import Reveal from '../ui/Reveal.jsx'

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

export default function Newsletter() {
  const [email, setEmail] = useState('')
  const [status, setStatus] = useState('idle') // idle | error | success
  const [message, setMessage] = useState('')

  const handleSubmit = (e) => {
    e.preventDefault()
    const value = email.trim()
    if (!value) {
      setStatus('error')
      setMessage('Please enter your email address.')
      return
    }
    if (!EMAIL_RE.test(value)) {
      setStatus('error')
      setMessage('That email doesn’t look quite right — please check and try again.')
      return
    }
    setStatus('success')
    setMessage('')
    setEmail('')
  }

  return (
    <section className="pb-16 pt-4 lg:pb-24" aria-labelledby="newsletter">
      <div className="shell">
        <Reveal>
          <div className="relative overflow-hidden rounded-[30px] bg-rust px-6 py-14 text-center text-ivory sm:px-10 lg:rounded-[36px] lg:py-20">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -left-24 -top-24 h-72 w-72 rounded-full bg-terracotta/60 blur-3xl"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-28 -right-20 h-80 w-80 rounded-full bg-charcoal/30 blur-3xl"
            />

            <div className="relative mx-auto max-w-xl">
              <p className="eyebrow mb-4 text-beige">Newsletter</p>
              <h2 id="newsletter" className="display text-balance text-[32px] uppercase sm:text-[42px]">
                A little warmth in your inbox
              </h2>
              <p className="mx-auto mt-4 max-w-md text-[15px] leading-relaxed text-ivory/85">
                Be the first to discover new collections, styling inspiration, and special offers.
              </p>

              {status === 'success' ? (
                <div className="mx-auto mt-8 flex max-w-md items-center justify-center gap-3 rounded-pill bg-ivory/95 px-6 py-4 text-charcoal">
                  <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-terracotta text-ivory">
                    <Check size={15} strokeWidth={2.2} />
                  </span>
                  <p className="text-left text-[14px] leading-snug">
                    Welcome to the table — a little warmth is on its way to your inbox.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="mx-auto mt-8 max-w-md">
                  <div className="flex flex-col gap-2.5 sm:flex-row">
                    <label htmlFor="newsletter-email" className="sr-only">
                      Email address
                    </label>
                    <input
                      id="newsletter-email"
                      type="email"
                      value={email}
                      onChange={(e) => {
                        setEmail(e.target.value)
                        if (status === 'error') setStatus('idle')
                      }}
                      placeholder="Your email address"
                      aria-invalid={status === 'error'}
                      aria-describedby={status === 'error' ? 'newsletter-error' : undefined}
                      className={`h-12 flex-1 rounded-pill border bg-ivory/95 px-5 text-[15px] text-charcoal placeholder:text-taupe focus:outline-none focus:ring-2 focus:ring-ivory ${
                        status === 'error' ? 'border-charcoal' : 'border-transparent'
                      }`}
                    />
                    <button
                      type="submit"
                      className="inline-flex h-12 items-center justify-center gap-2 rounded-pill bg-ivory px-7 text-[12px] font-medium uppercase tracking-[0.15em] text-charcoal transition-colors duration-300 hover:bg-cream"
                    >
                      Subscribe
                      <ArrowRight size={14} />
                    </button>
                  </div>
                  {status === 'error' && (
                    <p
                      id="newsletter-error"
                      role="alert"
                      className="mt-3 text-left text-[13px] font-medium text-ivory sm:text-center"
                    >
                      {message}
                    </p>
                  )}
                </form>
              )}

              <p className="mt-5 text-[12px] tracking-wide text-ivory/60">
                No spam, just warmth. Unsubscribe anytime.
              </p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}

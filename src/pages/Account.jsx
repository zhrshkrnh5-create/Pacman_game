import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowLeft, Heart, LogOut, User } from 'lucide-react'
import { useStore } from '../context/StoreContext.jsx'
import { formatNumber } from '../lib/format.js'
import Button from '../components/ui/Button.jsx'

const KEY = 'tt-account-v1'

function readAccount() {
  try {
    return JSON.parse(window.localStorage.getItem(KEY) || 'null')
  } catch {
    return null
  }
}

export default function Account() {
  const { wishlist, pushToast } = useStore()
  const [account, setAccount] = useState(readAccount)
  const [form, setForm] = useState({ name: '', email: '' })
  const [error, setError] = useState('')

  const signIn = (e) => {
    e.preventDefault()
    if (!form.name.trim() || !form.email.trim()) {
      setError('لطفاً نام و نشانی ایمیل خود را وارد کنید.')
      return
    }
    const next = { name: form.name.trim(), email: form.email.trim() }
    window.localStorage.setItem(KEY, JSON.stringify(next))
    setAccount(next)
    setError('')
    pushToast(`خوش آمدید، ${next.name.split(' ')[0]} عزیز`)
  }

  const signOut = () => {
    window.localStorage.removeItem(KEY)
    setAccount(null)
  }

  return (
    <div className="shell max-w-xl py-14 lg:py-20">
      {account ? (
        <div className="rounded-card border border-beige/70 bg-ivory p-7 sm:p-10">
          <span className="grid h-14 w-14 place-items-center rounded-full bg-cream text-terracotta">
            <User size={24} strokeWidth={1.5} />
          </span>
          <p className="eyebrow mt-6">حساب کاربری شما</p>
          <h1 className="display mt-2 text-[30px] sm:text-[36px]">
            سلام، {account.name.split(' ')[0]} عزیز.
          </h1>
          <p className="mt-2 text-[14px] text-brown/75">
            واردشده با{' '}
            <span dir="ltr" className="inline-block">
              {account.email}
            </span>
          </p>

          <div className="mt-8 grid gap-3 sm:grid-cols-2">
            <Link
              to="/wishlist"
              className="flex items-center justify-between gap-2 rounded-2xl border border-beige bg-cream px-4 py-4 transition hover:border-terracotta"
            >
              <span className="flex items-center gap-2.5 text-[14px] font-medium text-charcoal">
                <Heart size={16} className="shrink-0 text-terracotta" /> علاقه‌مندی‌های شما
              </span>
              <span className="whitespace-nowrap text-[13px] text-brown/70">
                {formatNumber(wishlist.length)} ذخیره‌شده
              </span>
            </Link>
            <Link
              to="/shop"
              className="flex items-center justify-between rounded-2xl border border-beige bg-cream px-4 py-4 transition hover:border-terracotta"
            >
              <span className="text-[14px] font-medium text-charcoal">ادامه خرید</span>
              <ArrowLeft size={15} className="text-brown/70" />
            </Link>
          </div>

          <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-beige/70 pt-6">
            <p className="text-[12px] text-brown/60">حساب نمایشی — فقط در همین مرورگر ذخیره می‌شود.</p>
            <Button type="button" variant="secondary" size="sm" onClick={signOut}>
              <LogOut size={13} /> خروج از حساب
            </Button>
          </div>
        </div>
      ) : (
        <div className="rounded-card border border-beige/70 bg-ivory p-7 sm:p-10">
          <p className="eyebrow">حساب کاربری</p>
          <h1 className="display mt-2 text-[30px] sm:text-[36px]">به میز ما خوش آمدید</h1>
          <p className="mt-3 text-[14.5px] leading-relaxed text-brown/80">
            وارد شوید تا علاقه‌مندی‌ها و اطلاعات‌تان همیشه همراه‌تان باشد. این یک حساب نمایشی است —
            اطلاعات شما فقط در همین مرورگر می‌ماند.
          </p>
          <form onSubmit={signIn} noValidate className="mt-7 space-y-4">
            <div>
              <label htmlFor="account-name" className="field-label">
                نام و نام خانوادگی
              </label>
              <input
                id="account-name"
                value={form.name}
                onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
                className="field"
                autoComplete="name"
              />
            </div>
            <div>
              <label htmlFor="account-email" className="field-label">
                نشانی ایمیل
              </label>
              <input
                id="account-email"
                type="email"
                dir="ltr"
                value={form.email}
                onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))}
                className="field text-right"
                autoComplete="email"
              />
            </div>
            {error && (
              <p role="alert" className="text-[12.5px] font-medium text-rust">
                {error}
              </p>
            )}
            <Button type="submit" size="lg" className="w-full">
              ورود به حساب
            </Button>
          </form>
        </div>
      )}
    </div>
  )
}

import { Check, Info, X } from 'lucide-react'
import { useStore } from '../../context/StoreContext.jsx'

export default function Toasts() {
  const { toasts, dismissToast } = useStore()
  if (!toasts.length) return null

  return (
    <div
      className="pointer-events-none fixed bottom-5 left-1/2 z-[90] flex w-[calc(100%-2rem)] max-w-sm -translate-x-1/2 flex-col gap-2 sm:left-6 sm:translate-x-0"
      role="status"
      aria-live="polite"
    >
      {toasts.map((toast) => (
        <div
          key={toast.id}
          className="pointer-events-auto flex animate-fade-up items-center gap-3 rounded-2xl bg-charcoal px-4 py-3 text-ivory shadow-float"
        >
          <span
            className={`grid h-7 w-7 shrink-0 place-items-center rounded-full ${
              toast.type === 'info' ? 'bg-ivory/15 text-beige' : 'bg-terracotta text-ivory'
            }`}
          >
            {toast.type === 'info' ? <Info size={14} /> : <Check size={14} strokeWidth={2.2} />}
          </span>
          <p className="flex-1 text-[13px] leading-snug text-ivory/95">{toast.message}</p>
          <button
            type="button"
            onClick={() => dismissToast(toast.id)}
            aria-label="Dismiss notification"
            className="rounded-full p-1 text-ivory/60 transition hover:text-ivory"
          >
            <X size={14} />
          </button>
        </div>
      ))}
    </div>
  )
}

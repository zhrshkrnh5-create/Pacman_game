import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import Button from '../components/ui/Button.jsx'

export default function NotFound() {
  return (
    <section className="shell flex flex-col items-center py-28 text-center">
      <p className="eyebrow mb-3">۴۰۴</p>
      <h1 className="display text-[32px] sm:text-[44px]">این صفحه راه خود را گم کرده</h1>
      <p className="mt-4 max-w-md text-[15px] leading-relaxed text-brown/75">
        صفحه‌ای که دنبالش هستید وجود ندارد — اما آشپزخانه ما همیشه باز است. به‌جایش مجموعه را ببینید.
      </p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Button as={Link} to="/shop">
          مشاهده فروشگاه
          <ArrowRight size={14} className="rtl:rotate-180" />
        </Button>
        <Button as={Link} to="/" variant="secondary">
          بازگشت به خانه
        </Button>
      </div>
    </section>
  )
}

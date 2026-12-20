import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import Button from '../components/ui/Button.jsx'

export default function NotFound() {
  return (
    <section className="shell flex flex-col items-center py-28 text-center">
      <p className="eyebrow mb-3">404</p>
      <h1 className="display text-[40px] sm:text-[52px]">This page has wandered off</h1>
      <p className="mt-4 max-w-md text-[15px] leading-relaxed text-brown/75">
        The page you’re looking for doesn’t exist — but our kitchen is always open. Explore the collection
        instead.
      </p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Button as={Link} to="/shop">
          Explore the shop
          <ArrowRight size={14} />
        </Button>
        <Button as={Link} to="/" variant="secondary">
          Back to home
        </Button>
      </div>
    </section>
  )
}

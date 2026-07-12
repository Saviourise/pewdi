import { Home } from 'lucide-react'
import Button from '../components/ui/Button'
import AccentBar from '../components/ui/AccentBar'
import { org } from '../data/organization'

export default function NotFound() {
  return (
    <section className="container-x flex min-h-[60vh] flex-col items-center justify-center py-20 text-center">
      <img src={org.logo} alt={`${org.name} logo`} className="h-24 w-auto" />
      <p className="mt-8 font-display text-6xl font-bold text-forest-dark">404</p>
      <AccentBar align="center" className="mt-5" />
      <h1 className="mt-5 text-2xl font-extrabold text-forest-dark">
        Page not found
      </h1>
      <p className="mt-3 max-w-md text-slate">
        Sorry, the page you're looking for doesn't exist or may have been moved.
      </p>
      <div className="mt-8">
        <Button to="/" variant="primary">
          <Home className="h-4 w-4" aria-hidden="true" />
          Back to Home
        </Button>
      </div>
    </section>
  )
}

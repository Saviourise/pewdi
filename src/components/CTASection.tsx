import { Users, Mail } from 'lucide-react'
import Button from './ui/Button'

interface CTASectionProps {
  title?: string
  text?: string
}

export default function CTASection({
  title = 'Join us in creating joy for many generations',
  text = 'Together we restore hope to wounded women, protect vulnerable children, and build stronger communities. Lend your time, skills or voice to the cause.',
}: CTASectionProps) {
  return (
    <section className="bg-forest">
      <div className="container-x flex flex-col items-center gap-6 py-16 text-center">
        <h2 className="max-w-2xl text-3xl font-extrabold text-white sm:text-4xl">
          {title}
        </h2>
        <p className="max-w-2xl text-white/85">{text}</p>
        <div className="flex flex-wrap justify-center gap-4">
          <Button to="/get-involved" variant="gold">
            <Users className="h-4 w-4" aria-hidden="true" />
            Get Involved
          </Button>
          <Button to="/contact" variant="outlineLight">
            <Mail className="h-4 w-4" aria-hidden="true" />
            Contact Us
          </Button>
        </div>
      </div>
    </section>
  )
}

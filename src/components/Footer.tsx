import { Link } from 'react-router-dom'
import { MapPin, Phone, Mail, MessageCircle } from 'lucide-react'
import { navLinks, org, programs } from '../data/organization'

export default function Footer() {
  const year = new Date().getFullYear()
  const whatsapp = `https://wa.me/234${org.phones[0].replace(/^0/, '')}`

  return (
    <footer className="bg-forest-deep text-white/80">
      <div className="container-x grid gap-10 py-14 md:grid-cols-2 lg:grid-cols-4">
        {/* Brand */}
        <div className="lg:col-span-1">
          <div className="flex items-center gap-3">
            <span className="inline-flex h-14 w-14 items-center justify-center rounded-full bg-white p-1.5">
              <img src={org.logo} alt={`${org.name} logo`} className="h-full w-auto" />
            </span>
            <span className="text-sm font-extrabold uppercase leading-tight tracking-wide text-white">
              Prudent Edo Women
              <br />
              Development Initiative
            </span>
          </div>
          <p className="mt-4 font-display text-lg italic text-gold">
            “{org.motto}”
          </p>
          <p className="mt-3 text-sm leading-relaxed text-white/70">
            A non-profit restoring hope and dignity to vulnerable women, children,
            widows and communities across Nigeria.
          </p>
          <p className="mt-4 text-xs font-semibold uppercase tracking-widest text-white/50">
            {org.rc}
          </p>
        </div>

        {/* Explore */}
        <div>
          <h3 className="text-sm font-bold uppercase tracking-widest text-white">
            Explore
          </h3>
          <ul className="mt-4 space-y-2.5 text-sm">
            {navLinks.map((link) => (
              <li key={link.to}>
                <Link
                  to={link.to}
                  className="text-white/70 transition-colors hover:text-gold"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* What we do */}
        <div>
          <h3 className="text-sm font-bold uppercase tracking-widest text-white">
            What We Do
          </h3>
          <ul className="mt-4 space-y-2.5 text-sm">
            {programs.slice(0, 6).map((p) => (
              <li key={p.title}>
                <Link
                  to="/programs"
                  className="text-white/70 transition-colors hover:text-gold"
                >
                  {p.title}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h3 className="text-sm font-bold uppercase tracking-widest text-white">
            Get In Touch
          </h3>
          <ul className="mt-4 space-y-4 text-sm">
            <li className="flex gap-3">
              <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-gold" aria-hidden="true" />
              <span className="text-white/70">{org.address}</span>
            </li>
            <li className="flex gap-3">
              <Phone className="mt-0.5 h-5 w-5 shrink-0 text-gold" aria-hidden="true" />
              <span className="flex flex-col text-white/70">
                {org.phones.map((phone) => (
                  <a
                    key={phone}
                    href={`tel:${phone}`}
                    className="transition-colors hover:text-gold"
                  >
                    {phone}
                  </a>
                ))}
              </span>
            </li>
            <li className="flex gap-3">
              <Mail className="mt-0.5 h-5 w-5 shrink-0 text-gold" aria-hidden="true" />
              <a
                href={`mailto:${org.email}`}
                className="text-white/70 transition-colors hover:text-gold"
              >
                {org.email}
              </a>
            </li>
            <li className="flex gap-3">
              <MessageCircle className="mt-0.5 h-5 w-5 shrink-0 text-gold" aria-hidden="true" />
              <a
                href={whatsapp}
                target="_blank"
                rel="noreferrer"
                className="text-white/70 transition-colors hover:text-gold"
              >
                Chat on WhatsApp
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="container-x flex flex-col items-center justify-between gap-3 py-6 text-xs text-white/60 sm:flex-row">
          <p>
            © {year} {org.name}. All rights reserved.
          </p>
          <p className="font-display italic text-gold">
            Together, we create joy for many generations.
          </p>
        </div>
      </div>
    </footer>
  )
}

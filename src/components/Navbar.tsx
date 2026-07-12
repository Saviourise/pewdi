import { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { Menu, X } from 'lucide-react'
import { navLinks, org } from '../data/organization'

const textLinks = navLinks.filter((link) => link.to !== '/get-involved')

export default function Navbar() {
  const [open, setOpen] = useState(false)

  const linkClass = ({ isActive }: { isActive: boolean }) =>
    `relative py-2 text-sm font-semibold transition-colors ${
      isActive ? 'text-forest' : 'text-ink/80 hover:text-forest'
    } after:absolute after:-bottom-0.5 after:left-0 after:h-0.5 after:bg-gold after:transition-all after:content-[''] ${
      isActive ? 'after:w-full' : 'after:w-0 hover:after:w-full'
    }`

  return (
    <header className="sticky top-0 z-50 border-b border-black/5 bg-white/95 backdrop-blur">
      <nav className="container-x flex h-20 items-center justify-between gap-4">
        {/* Brand */}
        <Link to="/" className="flex items-center gap-3" onClick={() => setOpen(false)}>
          <img src={org.logo} alt={`${org.name} logo`} className="h-12 w-auto" />
          <span className="hidden leading-tight sm:block">
            <span className="block text-sm font-extrabold uppercase tracking-wide text-forest-dark">
              Prudent Edo Women
            </span>
            <span className="block text-[0.7rem] font-semibold uppercase tracking-[0.2em] text-slate">
              Development Initiative
            </span>
          </span>
        </Link>

        {/* Desktop nav */}
        <div className="hidden items-center gap-6 lg:flex">
          {textLinks.map((link) => (
            <NavLink key={link.to} to={link.to} className={linkClass} end={link.to === '/'}>
              {link.label}
            </NavLink>
          ))}
          <Link
            to="/get-involved"
            className="inline-flex items-center gap-2 rounded-full bg-gold px-5 py-2.5 text-sm font-semibold text-forest-dark transition-colors hover:bg-gold-dark hover:text-white"
          >
            Get Involved
          </Link>
        </div>

        {/* Mobile toggle */}
        <button
          type="button"
          className="inline-flex items-center justify-center rounded-lg p-2 text-forest-dark lg:hidden"
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X className="h-7 w-7" /> : <Menu className="h-7 w-7" />}
        </button>
      </nav>

      {/* Mobile menu */}
      {open && (
        <div className="border-t border-black/5 bg-white lg:hidden">
          <div className="container-x flex flex-col py-4">
            {textLinks.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                end={link.to === '/'}
                onClick={() => setOpen(false)}
                className={({ isActive }) =>
                  `border-b border-black/5 py-3 text-base font-semibold ${
                    isActive ? 'text-forest' : 'text-ink/80'
                  }`
                }
              >
                {link.label}
              </NavLink>
            ))}
            <Link
              to="/get-involved"
              onClick={() => setOpen(false)}
              className="mt-4 inline-flex items-center justify-center gap-2 rounded-full bg-gold px-5 py-3 text-sm font-semibold text-forest-dark hover:bg-gold-dark hover:text-white"
            >
              Get Involved
            </Link>
          </div>
        </div>
      )}
    </header>
  )
}

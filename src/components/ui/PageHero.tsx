import type { ReactNode } from 'react'
import AccentBar from './AccentBar'
import { org } from '../../data/organization'

interface PageHeroProps {
  eyebrow?: string
  title: string
  subtitle?: ReactNode
}

export default function PageHero({ eyebrow, title, subtitle }: PageHeroProps) {
  return (
    <section className="relative overflow-hidden bg-forest-dark text-white">
      {/* Flat, solid decorative shapes — no gradients */}
      <div
        className="pointer-events-none absolute -right-20 -top-24 h-72 w-72 rounded-full bg-forest/50"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -bottom-28 -left-16 h-64 w-64 rounded-full bg-forest/40"
        aria-hidden="true"
      />
      <img
        src={org.logo}
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute right-6 top-1/2 hidden w-56 -translate-y-1/2 opacity-10 md:block"
      />
      <div className="container-x relative py-16 sm:py-20">
        {eyebrow && <p className="eyebrow text-gold">{eyebrow}</p>}
        <h1 className="mt-3 max-w-3xl text-4xl font-extrabold text-white sm:text-5xl">
          {title}
        </h1>
        <AccentBar className="mt-5" />
        {subtitle && (
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-white/80">
            {subtitle}
          </p>
        )}
      </div>
    </section>
  )
}

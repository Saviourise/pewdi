import type { ReactNode } from 'react'
import AccentBar from './AccentBar'

interface PageHeroProps {
  eyebrow?: string
  title: string
  subtitle?: ReactNode
  bgImage?: string
}

export default function PageHero({ eyebrow, title, subtitle, bgImage }: PageHeroProps) {
  return (
    <section className="relative isolate overflow-hidden bg-forest-dark text-white">
      {bgImage && (
        <img
          src={bgImage}
          alt=""
          aria-hidden="true"
          className="absolute inset-0 -z-10 h-full w-full object-cover object-center"
        />
      )}
      {/* Flat, solid colour overlay for legibility (no gradients) */}
      <div className="absolute inset-0 -z-10 bg-forest-deep/85" aria-hidden="true" />
      <div className="container-x relative py-20 sm:py-24">
        {eyebrow && <p className="eyebrow text-gold">{eyebrow}</p>}
        <h1 className="mt-3 max-w-3xl text-4xl font-extrabold text-white sm:text-5xl">
          {title}
        </h1>
        <AccentBar className="mt-5" />
        {subtitle && (
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-white/85">
            {subtitle}
          </p>
        )}
      </div>
    </section>
  )
}

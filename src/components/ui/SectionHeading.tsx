import type { ReactNode } from 'react'
import AccentBar from './AccentBar'

interface SectionHeadingProps {
  eyebrow?: string
  title: ReactNode
  subtitle?: ReactNode
  align?: 'left' | 'center'
  tone?: 'dark' | 'light'
  className?: string
}

export default function SectionHeading({
  eyebrow,
  title,
  subtitle,
  align = 'left',
  tone = 'dark',
  className = '',
}: SectionHeadingProps) {
  const isCenter = align === 'center'
  return (
    <div
      className={`${isCenter ? 'mx-auto text-center' : ''} max-w-2xl ${className}`}
    >
      {eyebrow && (
        <p className={`eyebrow ${tone === 'light' ? 'text-gold' : ''}`}>{eyebrow}</p>
      )}
      <h2
        className={`mt-3 text-3xl font-extrabold sm:text-4xl ${
          tone === 'light' ? 'text-white' : 'text-forest-dark'
        }`}
      >
        {title}
      </h2>
      <AccentBar align={align} className={`mt-4 ${isCenter ? 'mx-auto' : ''}`} />
      {subtitle && (
        <p
          className={`mt-4 text-base leading-relaxed ${
            tone === 'light' ? 'text-white/80' : 'text-slate'
          }`}
        >
          {subtitle}
        </p>
      )}
    </div>
  )
}

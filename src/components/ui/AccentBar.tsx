interface AccentBarProps {
  className?: string
  align?: 'left' | 'center'
}

/**
 * The organisation's signature accent, rendered as three flat, solid colour
 * segments (forest green, gold, red) — a gradient-free version of the bar used
 * throughout the printed profile.
 */
export default function AccentBar({ className = '', align = 'left' }: AccentBarProps) {
  return (
    <div
      className={`flex gap-1.5 ${align === 'center' ? 'justify-center' : ''} ${className}`}
      aria-hidden="true"
    >
      <span className="h-1.5 w-9 rounded-full bg-forest" />
      <span className="h-1.5 w-4 rounded-full bg-gold" />
      <span className="h-1.5 w-4 rounded-full bg-crimson" />
    </div>
  )
}

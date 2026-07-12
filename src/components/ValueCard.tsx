import type { ValueItem } from '../data/organization'

export default function ValueCard({ value }: { value: ValueItem }) {
  const { icon: Icon, title, description } = value
  return (
    <div className="flex gap-4 rounded-2xl border border-black/5 bg-white p-6 shadow-soft transition-shadow hover:shadow-card">
      <span className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-forest/10 text-forest">
        <Icon className="h-6 w-6" aria-hidden="true" />
      </span>
      <div>
        <h3 className="text-lg font-bold text-forest-dark">{title}</h3>
        <p className="mt-1 text-sm leading-relaxed text-slate">{description}</p>
      </div>
    </div>
  )
}

import type { ProgramItem } from '../data/organization'

export default function ProgramCard({ program }: { program: ProgramItem }) {
  const { icon: Icon, title, summary, description } = program
  return (
    <article className="group flex h-full flex-col rounded-2xl border border-black/5 bg-white p-7 shadow-soft transition-all duration-200 hover:-translate-y-1 hover:shadow-card">
      <span className="inline-flex h-14 w-14 items-center justify-center rounded-xl bg-forest text-white transition-colors group-hover:bg-gold group-hover:text-forest-dark">
        <Icon className="h-7 w-7" aria-hidden="true" />
      </span>
      <h3 className="mt-5 text-xl font-bold text-forest-dark">{title}</h3>
      <p className="mt-1 text-sm font-semibold text-crimson">{summary}</p>
      <p className="mt-3 text-sm leading-relaxed text-slate">{description}</p>
    </article>
  )
}

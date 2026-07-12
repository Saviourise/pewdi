import type { ProgramItem } from '../data/organization'

export default function ProgramCard({ program }: { program: ProgramItem }) {
  const { title, summary, description, image } = program
  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-black/5 bg-white shadow-soft transition-all duration-200 hover:-translate-y-1 hover:shadow-card">
      <div className="aspect-[16/10] overflow-hidden bg-sand">
        <img
          src={image}
          alt={title}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
        />
      </div>
      <div className="flex flex-1 flex-col p-6">
        <h3 className="text-lg font-bold text-forest-dark">{title}</h3>
        <p className="mt-1 text-sm font-semibold text-crimson">{summary}</p>
        <p className="mt-3 text-sm leading-relaxed text-slate">{description}</p>
      </div>
    </article>
  )
}

import { org } from '../data/organization'

export default function MottoBanner() {
  return (
    <section className="container-x py-14">
      <div className="flex flex-col items-center gap-6 rounded-3xl bg-forest-dark px-8 py-12 text-center sm:flex-row sm:text-left sm:gap-8">
        <span className="inline-flex h-24 w-24 shrink-0 items-center justify-center rounded-full bg-white p-3">
          <img src={org.logo} alt={`${org.name} logo`} className="h-full w-auto" />
        </span>
        <div>
          <p className="font-display text-3xl italic leading-tight text-white sm:text-4xl">
            “{org.motto}”
          </p>
          <p className="mt-3 text-xs font-semibold uppercase tracking-[0.25em] text-gold">
            {org.name}
          </p>
          <p className="mt-2 max-w-xl text-sm text-white/70">{org.mottoTagline}</p>
        </div>
      </div>
    </section>
  )
}

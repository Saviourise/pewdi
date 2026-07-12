import type { TeamMember } from '../data/organization'

export default function TeamCard({ member }: { member: TeamMember }) {
  const hasName = member.name.trim().length > 0
  return (
    <figure className="group overflow-hidden rounded-2xl bg-white shadow-soft transition-shadow hover:shadow-card">
      <div className="aspect-square overflow-hidden bg-sand">
        <img
          src={member.photo}
          alt={hasName ? member.name : `${member.role} of Prudent Edo Women Development Initiative`}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
        />
      </div>
      <figcaption className="border-t-4 border-gold p-4 text-center">
        {hasName ? (
          <>
            <h3 className="text-base font-bold text-forest-dark">{member.name}</h3>
            <p className="mt-1 text-xs font-semibold uppercase tracking-wide text-crimson">
              {member.role}
            </p>
          </>
        ) : (
          <h3 className="text-sm font-semibold uppercase tracking-wide text-crimson">
            {member.role}
          </h3>
        )}
      </figcaption>
    </figure>
  )
}

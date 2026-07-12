import PageHero from '../components/ui/PageHero'
import SectionHeading from '../components/ui/SectionHeading'
import TeamCard from '../components/TeamCard'
import CTASection from '../components/CTASection'
import { boardOfTrustees, featuredImages, members, workingCommittee } from '../data/organization'

export default function Leadership() {
  const chairman = boardOfTrustees[0]
  const trustees = boardOfTrustees.slice(1)
  const committeeLead = workingCommittee[0]
  const committee = workingCommittee.slice(1)

  return (
    <>
      <PageHero
        eyebrow="Leadership"
        title="The people behind our mission"
        subtitle="A dedicated Board of Trustees and Working Committee guiding our work with compassion, integrity and service."
        bgImage={featuredImages.leadership}
      />

      {/* Board of Trustees */}
      <section className="container-x py-16 sm:py-20">
        <SectionHeading
          align="center"
          eyebrow="Leadership"
          title="Board of Trustees"
        />
        <div className="mx-auto mt-12 max-w-xs">
          <TeamCard member={chairman} />
        </div>
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {trustees.map((member) => (
            <TeamCard key={member.name} member={member} />
          ))}
        </div>
      </section>

      {/* Working Committee */}
      <section className="bg-cream">
        <div className="container-x py-16 sm:py-20">
          <SectionHeading
            align="center"
            eyebrow="Our Team"
            title="Working Committee"
          />
          <div className="mx-auto mt-12 max-w-xs">
            <TeamCard member={committeeLead} />
          </div>
          <div className="mx-auto mt-8 grid max-w-4xl gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {committee.map((member) => (
              <TeamCard key={member.name} member={member} />
            ))}
          </div>
        </div>
      </section>

      {/* Members */}
      <section className="container-x py-16 sm:py-20">
        <SectionHeading
          align="center"
          eyebrow="Our Community"
          title="Members"
          subtitle="The dedicated women whose commitment and service bring our mission to life."
        />
        <div className="mx-auto mt-12 grid max-w-4xl gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {members.map((member) => (
            <TeamCard key={member.photo} member={member} />
          ))}
        </div>
      </section>

      <CTASection
        title="Want to join our mission?"
        text="We are always looking for compassionate volunteers and partners who share our vision of dignity and opportunity for all."
      />
    </>
  )
}

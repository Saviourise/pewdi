import {
  Megaphone,
  Users,
  GraduationCap,
  HeartPulse,
  Handshake,
  Sprout,
} from 'lucide-react'
import PageHero from '../components/ui/PageHero'
import SectionHeading from '../components/ui/SectionHeading'
import ProgramCard from '../components/ProgramCard'
import CTASection from '../components/CTASection'
import { featuredImages, programs } from '../data/organization'

const approach = [
  { icon: Megaphone, label: 'Advocacy & awareness campaigns' },
  { icon: GraduationCap, label: 'Skills development & training' },
  { icon: Users, label: 'Community engagement' },
  { icon: HeartPulse, label: 'Health interventions' },
  { icon: Handshake, label: 'Peacebuilding initiatives' },
  { icon: Sprout, label: 'Strategic partnerships' },
]

export default function Programs() {
  return (
    <>
      <PageHero
        eyebrow="What We Do"
        title="Our Programmes"
        subtitle="From restoring hope to wounded women to protecting children and empowering communities, our work meets people where they are and helps them thrive."
        bgImage={featuredImages.programs}
      />

      {/* Programmes grid */}
      <section className="container-x py-16 sm:py-20">
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {programs.map((program) => (
            <ProgramCard key={program.title} program={program} />
          ))}
        </div>
      </section>

      {/* How we work */}
      <section className="bg-cream">
        <div className="container-x py-16 sm:py-20">
          <SectionHeading
            align="center"
            eyebrow="How We Work"
            title="Our approach to lasting change"
            subtitle="We combine grassroots action with strategic collaboration to create resilient communities where everyone has the opportunity to thrive."
          />
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {approach.map(({ icon: Icon, label }) => (
              <div
                key={label}
                className="flex items-center gap-4 rounded-2xl border border-black/5 bg-white p-6 shadow-soft"
              >
                <span className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-gold/15 text-gold-dark">
                  <Icon className="h-6 w-6" aria-hidden="true" />
                </span>
                <p className="font-semibold text-forest-dark">{label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CTASection />
    </>
  )
}

import { ArrowRight, Users, CheckCircle2 } from 'lucide-react'
import Button from '../components/ui/Button'
import SectionHeading from '../components/ui/SectionHeading'
import AccentBar from '../components/ui/AccentBar'
import ProgramCard from '../components/ProgramCard'
import GalleryGrid from '../components/GalleryGrid'
import MottoBanner from '../components/MottoBanner'
import FAQ from '../components/FAQ'
import CTASection from '../components/CTASection'
import {
  about,
  audiences,
  featuredImages,
  allGalleryImages,
  org,
  programs,
  stats,
} from '../data/organization'

const aboutHighlights = [
  'Restoring hope to wounded and abused women',
  'Protecting the rights of children',
  'Supporting widows, the elderly and the less privileged',
]

export default function Home() {
  return (
    <>
      {/* Hero */}
      <section className="relative isolate overflow-hidden">
        <img
          src={featuredImages.hero}
          alt=""
          aria-hidden="true"
          className="absolute inset-0 -z-10 h-full w-full object-cover object-center"
        />
        <div className="absolute inset-0 -z-10 bg-forest-deep/85" aria-hidden="true" />
        <div className="container-x py-24 text-white sm:py-32">
          <div className="max-w-2xl">
            <p className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-gold">
              Non-profit • {org.addressShort}
            </p>
            <h1 className="mt-5 text-4xl font-extrabold leading-tight text-white sm:text-5xl lg:text-6xl">
              Restoring hope, empowering women, building communities.
            </h1>
            <AccentBar className="mt-6" />
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-white/85">
              We work to restore hope and dignity to vulnerable women, children,
              widows and the less privileged, promoting education, healthcare and
              sustainable livelihoods for lasting social change.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Button to="/get-involved" variant="gold">
                <Users className="h-4 w-4" aria-hidden="true" />
                Get Involved
              </Button>
              <Button to="/programs" variant="outlineLight">
                Our Programmes
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Button>
            </div>
            <p className="mt-8 font-display text-lg italic text-white/90">
              “{org.motto}”
            </p>
          </div>
        </div>
      </section>

      {/* Who we serve */}
      <section className="container-x py-16 sm:py-20">
        <SectionHeading
          align="center"
          eyebrow="Who We Serve"
          title="Standing with the most vulnerable"
          subtitle="Every programme we run is built around the people at the heart of our mission."
        />
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {audiences.map(({ icon: Icon, label, description }) => (
            <div
              key={label}
              className="rounded-2xl border border-black/5 bg-cream p-6 text-center shadow-soft"
            >
              <span className="mx-auto inline-flex h-16 w-16 items-center justify-center rounded-full bg-forest text-white">
                <Icon className="h-8 w-8" aria-hidden="true" />
              </span>
              <h3 className="mt-5 text-lg font-bold text-forest-dark">{label}</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate">{description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* About preview */}
      <section className="bg-cream">
        <div className="container-x grid items-center gap-12 py-16 sm:py-20 lg:grid-cols-2">
          <div className="relative">
            <img
              src={featuredImages.about}
              alt="Members of Prudent Edo Women Development Initiative at a community gathering"
              className="aspect-[4/3] w-full rounded-3xl object-cover shadow-card"
              loading="lazy"
            />
            <div className="absolute -bottom-6 -right-4 hidden rounded-2xl bg-forest px-6 py-5 text-white shadow-card sm:block">
              <p className="font-display text-2xl italic text-gold">Since inception</p>
              <p className="text-sm text-white/80">Serving communities in Abuja &amp; beyond</p>
            </div>
          </div>
          <div>
            <SectionHeading
              eyebrow="Who We Are"
              title="About the Organisation"
            />
            <p className="mt-5 leading-relaxed text-slate">{about.paragraphs[0]}</p>
            <ul className="mt-6 space-y-3">
              {aboutHighlights.map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-forest" aria-hidden="true" />
                  <span className="text-sm text-ink">{item}</span>
                </li>
              ))}
            </ul>
            <div className="mt-8">
              <Button to="/about" variant="primary">
                Learn more about us
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="bg-forest-dark">
        <div className="container-x grid grid-cols-2 gap-8 py-14 lg:grid-cols-4">
          {stats.map((stat) => (
            <div key={stat.label} className="text-center">
              <p className="font-display text-4xl font-bold text-gold sm:text-5xl">
                {stat.value}
              </p>
              <p className="mt-2 text-sm text-white/80">{stat.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Programmes preview */}
      <section className="container-x py-16 sm:py-20">
        <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
          <SectionHeading
            eyebrow="What We Do"
            title="Our Programmes"
            subtitle="Practical, compassionate interventions that create lasting change across our communities."
          />
          <Button to="/programs" variant="outline" className="shrink-0">
            View all programmes
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Button>
        </div>
        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {programs.slice(0, 6).map((program) => (
            <ProgramCard key={program.title} program={program} />
          ))}
        </div>
      </section>

      <MottoBanner />

      {/* Gallery preview */}
      <section className="container-x py-16 sm:py-20">
        <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
          <SectionHeading
            eyebrow="Our Impact in Pictures"
            title="Moments that matter"
            subtitle="Snapshots from our outreaches, empowerment drives and community programmes."
          />
          <Button to="/gallery" variant="outline" className="shrink-0">
            View full gallery
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Button>
        </div>
        <div className="mt-12">
          <GalleryGrid images={allGalleryImages.slice(0, 6)} altPrefix="Impact photo" />
        </div>
      </section>

      <FAQ />

      <CTASection />
    </>
  )
}

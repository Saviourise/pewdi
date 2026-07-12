import { Eye, Target, Quote, BadgeCheck } from 'lucide-react'
import PageHero from '../components/ui/PageHero'
import SectionHeading from '../components/ui/SectionHeading'
import ValueCard from '../components/ValueCard'
import MottoBanner from '../components/MottoBanner'
import CTASection from '../components/CTASection'
import {
  about,
  coreValues,
  featuredImages,
  mission,
  org,
  vision,
} from '../data/organization'

export default function About() {
  return (
    <>
      <PageHero
        eyebrow="Who We Are"
        title="About the Organisation"
        subtitle="A non-profit, non-governmental organisation dedicated to improving the lives of vulnerable individuals and communities."
        bgImage={featuredImages.aboutHero}
      />

      {/* About */}
      <section className="container-x grid items-center gap-12 py-16 sm:py-20 lg:grid-cols-2">
        <div>
          <SectionHeading eyebrow="Our Story" title="Improving lives, restoring dignity" />
          <div className="mt-6 space-y-4 leading-relaxed text-slate">
            {about.paragraphs.map((para) => (
              <p key={para.slice(0, 24)}>{para}</p>
            ))}
          </div>
          <div className="mt-8 inline-flex items-center gap-3 rounded-xl border border-forest/15 bg-cream px-5 py-4">
            <BadgeCheck className="h-6 w-6 text-forest" aria-hidden="true" />
            <span className="text-sm">
              <span className="font-semibold text-forest-dark">Registered non-profit</span>{' '}
              <span className="text-slate">· {org.rc}</span>
            </span>
          </div>
        </div>
        <img
          src={featuredImages.about}
          alt="Members of Prudent Edo Women Development Initiative together at an event"
          className="aspect-[4/3] w-full rounded-3xl object-cover shadow-card"
          loading="lazy"
        />
      </section>

      {/* Vision & Mission */}
      <section className="bg-cream">
        <div className="container-x grid gap-8 py-16 sm:py-20 lg:grid-cols-2">
          <article className="rounded-3xl bg-forest p-8 text-white shadow-card sm:p-10">
            <span className="inline-flex h-14 w-14 items-center justify-center rounded-xl bg-white/15">
              <Eye className="h-7 w-7 text-gold" aria-hidden="true" />
            </span>
            <p className="mt-6 text-xs font-bold uppercase tracking-[0.22em] text-gold">
              What We Aspire To
            </p>
            <h2 className="mt-2 text-2xl font-extrabold text-white sm:text-3xl">
              Our Vision
            </h2>
            <p className="mt-5 leading-relaxed text-white/90">{vision.statement}</p>
            <p className="mt-6 border-l-4 border-gold pl-4 font-display text-lg italic text-white">
              {vision.highlight}
            </p>
          </article>

          <article className="rounded-3xl bg-white p-8 shadow-card sm:p-10">
            <span className="inline-flex h-14 w-14 items-center justify-center rounded-xl bg-forest/10">
              <Target className="h-7 w-7 text-forest" aria-hidden="true" />
            </span>
            <p className="mt-6 eyebrow">Our Commitment</p>
            <h2 className="mt-2 text-2xl font-extrabold text-forest-dark sm:text-3xl">
              Our Mission
            </h2>
            <p className="mt-5 leading-relaxed text-slate">{mission.statement}</p>
          </article>
        </div>
      </section>

      {/* Motto */}
      <section className="container-x pt-16 sm:pt-20">
        <div className="mx-auto max-w-3xl text-center">
          <Quote className="mx-auto h-10 w-10 text-gold" aria-hidden="true" />
          <p className="mt-4 font-display text-3xl italic text-forest-dark sm:text-4xl">
            “{org.motto}”
          </p>
          <p className="mt-4 text-slate">{org.mottoTagline}</p>
        </div>
      </section>
      <MottoBanner />

      {/* Core values */}
      <section className="bg-cream">
        <div className="container-x py-16 sm:py-20">
          <SectionHeading
            align="center"
            eyebrow="What Guides Us"
            title="Our Core Values"
            subtitle="Nine values shape how we serve, partner and grow, every single day."
          />
          <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {coreValues.map((value) => (
              <ValueCard key={value.title} value={value} />
            ))}
          </div>
        </div>
      </section>

      <CTASection />
    </>
  )
}

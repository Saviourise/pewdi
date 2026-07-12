import { Share2, Briefcase, Megaphone } from 'lucide-react'
import PageHero from '../components/ui/PageHero'
import SectionHeading from '../components/ui/SectionHeading'
import ContactForm from '../components/ContactForm'
import { featuredImages, involvementOptions } from '../data/organization'

const otherWays = [
  {
    icon: Share2,
    title: 'Spread the word',
    text: 'Share our mission with your network and help more women, children and families find hope.',
  },
  {
    icon: Briefcase,
    title: 'Offer your skills',
    text: 'Lend your professional skills (training, mentoring, healthcare, legal or creative) to our work.',
  },
  {
    icon: Megaphone,
    title: 'Advocate for change',
    text: 'Raise your voice for human rights, gender equality and child protection in your community.',
  },
]

export default function GetInvolved() {
  return (
    <>
      <PageHero
        eyebrow="Get Involved"
        title="Be part of the change"
        subtitle="Together, we create joy for many generations. There are many ways to support our work: volunteer, partner, or advocate with us."
        bgImage={featuredImages.getInvolved}
      />

      {/* Ways to get involved */}
      <section className="container-x py-16 sm:py-20">
        <div className="grid gap-6 lg:grid-cols-3">
          {involvementOptions.map(({ icon: Icon, title, description, cta }) => (
            <article
              key={title}
              className="flex h-full flex-col rounded-2xl border border-black/5 bg-white p-8 text-center shadow-soft"
            >
              <span className="mx-auto inline-flex h-16 w-16 items-center justify-center rounded-full bg-forest text-white">
                <Icon className="h-8 w-8" aria-hidden="true" />
              </span>
              <h3 className="mt-5 text-xl font-bold text-forest-dark">{title}</h3>
              <p className="mt-3 flex-1 text-sm leading-relaxed text-slate">
                {description}
              </p>
              <a
                href="#volunteer"
                className="mt-6 inline-flex items-center justify-center gap-2 rounded-full bg-gold px-6 py-3 text-sm font-semibold text-forest-dark transition-colors hover:bg-gold-dark hover:text-white"
              >
                {cta}
              </a>
            </article>
          ))}
        </div>
      </section>

      {/* Volunteer / Partner form */}
      <section id="volunteer" className="scroll-mt-24 bg-cream">
        <div className="container-x grid gap-10 py-16 sm:py-20 lg:grid-cols-2">
          <div>
            <SectionHeading
              eyebrow="Volunteer, Partner & Advocate"
              title="Lend your time and skills"
              subtitle="Whether you want to volunteer on the ground, partner with us as an organisation, or advocate for our cause, we would love to hear from you. Tell us how you'd like to help and we'll be in touch."
            />
            <div className="mt-8 grid gap-6">
              {otherWays.map(({ icon: Icon, title, text }) => (
                <div key={title} className="flex gap-4">
                  <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-forest/10 text-forest">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div>
                    <h4 className="font-bold text-forest-dark">{title}</h4>
                    <p className="mt-1 text-sm text-slate">{text}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-3xl border border-black/5 bg-white p-6 shadow-card sm:p-8">
            <h3 className="text-lg font-bold text-forest-dark">
              Register your interest
            </h3>
            <p className="mt-1 mb-6 text-sm text-slate">
              Fill in the form and we'll reach out to you.
            </p>
            <ContactForm defaultSubject="Volunteer / Partnership enquiry" />
          </div>
        </div>
      </section>
    </>
  )
}

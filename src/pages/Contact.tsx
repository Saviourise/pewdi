import { MapPin, Phone, Mail, MessageCircle, BadgeCheck } from 'lucide-react'
import PageHero from '../components/ui/PageHero'
import SectionHeading from '../components/ui/SectionHeading'
import ContactForm from '../components/ContactForm'
import { featuredImages, org } from '../data/organization'

export default function Contact() {
  const whatsapp = `https://wa.me/234${org.phones[0].replace(/^0/, '')}`

  return (
    <>
      <PageHero
        eyebrow="Get In Touch"
        title="Contact Us"
        subtitle="We'd love to hear from you, whether you want to support our work, volunteer, partner, or simply learn more."
        bgImage={featuredImages.contact}
      />

      <section className="container-x py-16 sm:py-20">
        <div className="grid gap-12 lg:grid-cols-2">
          {/* Details */}
          <div>
            <SectionHeading eyebrow="Reach Out" title="Contact information" />

            <ul className="mt-8 space-y-6">
              <li className="flex gap-4">
                <span className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-forest text-white">
                  <MapPin className="h-6 w-6" aria-hidden="true" />
                </span>
                <div>
                  <p className="font-semibold text-forest-dark">Our Address</p>
                  <p className="mt-1 text-sm text-slate">{org.address}</p>
                </div>
              </li>

              <li className="flex gap-4">
                <span className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-forest text-white">
                  <Phone className="h-6 w-6" aria-hidden="true" />
                </span>
                <div>
                  <p className="font-semibold text-forest-dark">Call Us</p>
                  <p className="mt-1 flex flex-col text-sm text-slate">
                    {org.phones.map((phone) => (
                      <a
                        key={phone}
                        href={`tel:${phone}`}
                        className="transition-colors hover:text-forest"
                      >
                        {phone}
                      </a>
                    ))}
                  </p>
                </div>
              </li>

              <li className="flex gap-4">
                <span className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-forest text-white">
                  <Mail className="h-6 w-6" aria-hidden="true" />
                </span>
                <div>
                  <p className="font-semibold text-forest-dark">Email Us</p>
                  <a
                    href={`mailto:${org.email}`}
                    className="mt-1 block text-sm text-slate transition-colors hover:text-forest"
                  >
                    {org.email}
                  </a>
                </div>
              </li>

              <li className="flex gap-4">
                <span className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-forest text-white">
                  <MessageCircle className="h-6 w-6" aria-hidden="true" />
                </span>
                <div>
                  <p className="font-semibold text-forest-dark">WhatsApp</p>
                  <a
                    href={whatsapp}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-1 block text-sm text-slate transition-colors hover:text-forest"
                  >
                    Chat with us on WhatsApp
                  </a>
                </div>
              </li>
            </ul>

            <div className="mt-8 inline-flex items-center gap-3 rounded-xl border border-forest/15 bg-cream px-5 py-4">
              <BadgeCheck className="h-6 w-6 text-forest" aria-hidden="true" />
              <span className="text-sm">
                <span className="font-semibold text-forest-dark">
                  Registered non-profit
                </span>{' '}
                <span className="text-slate">· {org.rc}</span>
              </span>
            </div>
          </div>

          {/* Form */}
          <div className="rounded-3xl border border-black/5 bg-white p-6 shadow-card sm:p-8">
            <h2 className="text-xl font-bold text-forest-dark">Send us a message</h2>
            <p className="mt-1 mb-6 text-sm text-slate">
              We typically respond within a few working days.
            </p>
            <ContactForm />
          </div>
        </div>
      </section>

      {/* Map */}
      <section className="pb-16 sm:pb-20">
        <div className="container-x">
          <iframe
            title="Map showing our location in AMAC, Abuja"
            src="https://www.google.com/maps?q=Apo%20Legislative%20Quarters%20AMAC%20Abuja&output=embed"
            className="h-[360px] w-full rounded-3xl border-0 shadow-soft"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
      </section>
    </>
  )
}

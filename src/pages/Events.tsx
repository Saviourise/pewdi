import { useEffect, useState } from 'react'
import { CalendarDays } from 'lucide-react'
import PageHero from '../components/ui/PageHero'
import SectionHeading from '../components/ui/SectionHeading'
import EventCard from '../components/EventCard'
import CTASection from '../components/CTASection'
import { listEvents } from '../data/events'
import type { EventItem } from '../data/events'
import { featuredImages } from '../data/organization'

export default function Events() {
  const [events, setEvents] = useState<EventItem[] | null>(null)
  const [error, setError] = useState(false)

  useEffect(() => {
    let active = true
    listEvents()
      .then((data) => active && setEvents(data))
      .catch(() => active && setError(true))
    return () => {
      active = false
    }
  }, [])

  const upcoming = (events ?? [])
    .filter((e) => e.status === 'upcoming')
    .sort((a, b) => a.date.localeCompare(b.date))
  const past = (events ?? [])
    .filter((e) => e.status === 'past')
    .sort((a, b) => b.date.localeCompare(a.date))

  return (
    <>
      <PageHero
        eyebrow="Events"
        title="Events & Activities"
        subtitle="Outreaches, empowerment drives and community programmes. Join us and be part of the change."
        bgImage={featuredImages.cta}
      />

      <section className="container-x py-16 sm:py-20">
        {error ? (
          <p className="text-center text-slate">
            We couldn't load events right now. Please try again later.
          </p>
        ) : events === null ? (
          <p className="text-center text-slate">Loading events...</p>
        ) : events.length === 0 ? (
          <div className="mx-auto max-w-md rounded-3xl border border-black/5 bg-cream p-10 text-center shadow-soft">
            <CalendarDays className="mx-auto h-12 w-12 text-gold" aria-hidden="true" />
            <h2 className="mt-4 text-xl font-bold text-forest-dark">No events yet</h2>
            <p className="mt-2 text-sm text-slate">
              We have no events published at the moment. Please check back soon.
            </p>
          </div>
        ) : (
          <div className="space-y-16">
            {upcoming.length > 0 && (
              <div>
                <SectionHeading eyebrow="Coming Up" title="Upcoming events" />
                <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                  {upcoming.map((event) => (
                    <EventCard key={event.id} event={event} />
                  ))}
                </div>
              </div>
            )}
            {past.length > 0 && (
              <div>
                <SectionHeading eyebrow="Looking Back" title="Past events" />
                <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                  {past.map((event) => (
                    <EventCard key={event.id} event={event} />
                  ))}
                </div>
              </div>
            )}
          </div>
        )}
      </section>

      <CTASection />
    </>
  )
}

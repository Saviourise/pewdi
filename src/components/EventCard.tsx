import { Calendar, Clock, MapPin } from 'lucide-react'
import type { EventItem } from '../data/events'
import { eventImageUrl, formatEventDate } from '../data/events'
import { org } from '../data/organization'

export default function EventCard({ event }: { event: EventItem }) {
  const isUpcoming = event.status === 'upcoming'
  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-black/5 bg-white shadow-soft transition-all duration-200 hover:-translate-y-1 hover:shadow-card">
      <div className="relative aspect-[16/10] overflow-hidden bg-sand">
        <img
          src={event.hasImage ? eventImageUrl(event.id) : org.logo}
          alt={event.title}
          loading="lazy"
          className={
            event.hasImage
              ? 'h-full w-full object-cover transition-transform duration-300 group-hover:scale-105'
              : 'h-full w-full object-contain p-10 opacity-80'
          }
        />
        <span
          className={`absolute left-3 top-3 rounded-full px-3 py-1 text-xs font-bold uppercase tracking-wide ${
            isUpcoming ? 'bg-gold text-forest-dark' : 'bg-forest/85 text-white'
          }`}
        >
          {isUpcoming ? 'Upcoming' : 'Past'}
        </span>
      </div>
      <div className="flex flex-1 flex-col p-6">
        <h3 className="text-lg font-bold text-forest-dark">{event.title}</h3>
        <ul className="mt-3 space-y-1.5 text-sm text-slate">
          {event.date && (
            <li className="flex items-center gap-2">
              <Calendar className="h-4 w-4 shrink-0 text-gold-dark" aria-hidden="true" />
              {formatEventDate(event.date)}
            </li>
          )}
          {event.time && (
            <li className="flex items-center gap-2">
              <Clock className="h-4 w-4 shrink-0 text-gold-dark" aria-hidden="true" />
              {event.time}
            </li>
          )}
          {event.location && (
            <li className="flex items-center gap-2">
              <MapPin className="h-4 w-4 shrink-0 text-gold-dark" aria-hidden="true" />
              {event.location}
            </li>
          )}
        </ul>
        {event.description && (
          <p className="mt-3 whitespace-pre-line text-sm leading-relaxed text-slate">
            {event.description}
          </p>
        )}
      </div>
    </article>
  )
}

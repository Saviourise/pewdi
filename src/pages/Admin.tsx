import { useEffect, useState } from 'react'
import type { ChangeEvent, FormEvent } from 'react'
import { Lock, Plus, Trash2, LogOut, CalendarCog } from 'lucide-react'
import SectionHeading from '../components/ui/SectionHeading'
import {
  createEvent,
  deleteEvent,
  fileToResizedDataUrl,
  formatEventDate,
  listEvents,
  verifyPassword,
} from '../data/events'
import type { EventItem } from '../data/events'

const PW_KEY = 'pewdi_admin_pw'
const inputClass =
  'w-full rounded-lg border border-black/10 bg-white px-4 py-3 text-sm text-ink focus:border-forest focus:outline-none focus:ring-2 focus:ring-forest/20'
const labelClass = 'mb-1.5 block text-sm font-semibold text-forest-dark'

const emptyForm = {
  title: '',
  date: '',
  time: '',
  location: '',
  description: '',
  status: 'upcoming' as 'upcoming' | 'past',
}

export default function Admin() {
  const [password, setPassword] = useState('')
  const [authed, setAuthed] = useState(false)
  const [checking, setChecking] = useState(true)
  const [loginError, setLoginError] = useState('')

  const [events, setEvents] = useState<EventItem[]>([])
  const [form, setForm] = useState(emptyForm)
  const [imageData, setImageData] = useState('')
  const [submitting, setSubmitting] = useState(false)
  const [notice, setNotice] = useState('')
  const [error, setError] = useState('')
  const [confirmId, setConfirmId] = useState<string | null>(null)

  // Restore a saved session on load.
  useEffect(() => {
    const saved = sessionStorage.getItem(PW_KEY)
    if (!saved) {
      setChecking(false)
      return
    }
    verifyPassword(saved)
      .then((ok) => {
        if (ok) {
          setPassword(saved)
          setAuthed(true)
        } else {
          sessionStorage.removeItem(PW_KEY)
        }
      })
      .finally(() => setChecking(false))
  }, [])

  useEffect(() => {
    if (authed) refresh()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [authed])

  async function refresh() {
    try {
      setEvents(await listEvents())
    } catch {
      setError('Could not load events.')
    }
  }

  async function handleLogin(e: FormEvent) {
    e.preventDefault()
    setLoginError('')
    const ok = await verifyPassword(password)
    if (ok) {
      sessionStorage.setItem(PW_KEY, password)
      setAuthed(true)
    } else {
      setLoginError('Incorrect password.')
    }
  }

  function logout() {
    sessionStorage.removeItem(PW_KEY)
    setPassword('')
    setAuthed(false)
  }

  function update<K extends keyof typeof form>(key: K) {
    return (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) =>
      setForm((prev) => ({ ...prev, [key]: e.target.value }))
  }

  async function onFile(e: ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0]
    if (!file) return
    try {
      setImageData(await fileToResizedDataUrl(file))
    } catch {
      setError('Could not process that image.')
    }
  }

  async function handleAdd(e: FormEvent) {
    e.preventDefault()
    setSubmitting(true)
    setError('')
    setNotice('')
    try {
      await createEvent(password, { ...form, image: imageData || undefined })
      setForm(emptyForm)
      setImageData('')
      setNotice('Event added successfully.')
      await refresh()
    } catch (err) {
      setError((err as Error).message)
    } finally {
      setSubmitting(false)
    }
  }

  async function handleDelete(id: string) {
    if (confirmId !== id) {
      setConfirmId(id)
      return
    }
    setConfirmId(null)
    try {
      await deleteEvent(password, id)
      await refresh()
    } catch {
      setError('Could not delete event.')
    }
  }

  if (checking) {
    return (
      <section className="container-x py-24 text-center text-slate">Loading...</section>
    )
  }

  // --- Login screen ---
  if (!authed) {
    return (
      <section className="container-x flex min-h-[70vh] items-center justify-center py-16">
        <form
          onSubmit={handleLogin}
          className="w-full max-w-sm rounded-3xl border border-black/5 bg-white p-8 shadow-card"
        >
          <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-forest text-white">
            <Lock className="h-7 w-7" aria-hidden="true" />
          </span>
          <h1 className="mt-5 text-center text-xl font-bold text-forest-dark">
            Admin Login
          </h1>
          <p className="mt-1 text-center text-sm text-slate">
            Enter the admin password to manage events.
          </p>
          <div className="mt-6">
            <label htmlFor="pw" className={labelClass}>
              Password
            </label>
            <input
              id="pw"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className={inputClass}
              autoFocus
              required
            />
          </div>
          {loginError && <p className="mt-3 text-sm text-crimson">{loginError}</p>}
          <button
            type="submit"
            className="mt-6 w-full rounded-full bg-forest px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-forest-dark"
          >
            Log in
          </button>
        </form>
      </section>
    )
  }

  // --- Dashboard ---
  return (
    <section className="container-x py-14">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <span className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-forest text-white">
            <CalendarCog className="h-6 w-6" aria-hidden="true" />
          </span>
          <div>
            <h1 className="text-2xl font-extrabold text-forest-dark">Events Admin</h1>
            <p className="text-sm text-slate">Add and remove events shown on the site.</p>
          </div>
        </div>
        <button
          type="button"
          onClick={logout}
          className="inline-flex items-center gap-2 rounded-full border-2 border-forest px-5 py-2.5 text-sm font-semibold text-forest transition-colors hover:bg-forest hover:text-white"
        >
          <LogOut className="h-4 w-4" aria-hidden="true" />
          Log out
        </button>
      </div>

      <div className="mt-10 grid gap-10 lg:grid-cols-2">
        {/* Add form */}
        <div className="rounded-3xl border border-black/5 bg-white p-6 shadow-card sm:p-8">
          <SectionHeading eyebrow="New Event" title="Add an event" />
          <form onSubmit={handleAdd} className="mt-6 space-y-5">
            <div>
              <label htmlFor="title" className={labelClass}>
                Title <span className="text-crimson">*</span>
              </label>
              <input id="title" className={inputClass} value={form.title} onChange={update('title')} required />
            </div>
            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label htmlFor="date" className={labelClass}>Date</label>
                <input id="date" type="date" className={inputClass} value={form.date} onChange={update('date')} />
              </div>
              <div>
                <label htmlFor="time" className={labelClass}>Time</label>
                <input id="time" type="time" className={inputClass} value={form.time} onChange={update('time')} />
              </div>
            </div>
            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label htmlFor="location" className={labelClass}>Location</label>
                <input id="location" className={inputClass} value={form.location} onChange={update('location')} />
              </div>
              <div>
                <label htmlFor="status" className={labelClass}>Status</label>
                <select id="status" className={inputClass} value={form.status} onChange={update('status')}>
                  <option value="upcoming">Upcoming</option>
                  <option value="past">Past</option>
                </select>
              </div>
            </div>
            <div>
              <label htmlFor="description" className={labelClass}>Description</label>
              <textarea id="description" rows={4} className={inputClass} value={form.description} onChange={update('description')} />
            </div>
            <div>
              <label htmlFor="image" className={labelClass}>Image / flyer</label>
              <input id="image" type="file" accept="image/*" onChange={onFile} className="block w-full text-sm text-slate file:mr-4 file:rounded-full file:border-0 file:bg-forest file:px-4 file:py-2 file:text-sm file:font-semibold file:text-white hover:file:bg-forest-dark" />
              {imageData && (
                <img src={imageData} alt="Preview" className="mt-3 h-32 w-auto rounded-lg object-cover" />
              )}
            </div>
            {error && <p className="text-sm text-crimson">{error}</p>}
            {notice && <p className="text-sm text-forest">{notice}</p>}
            <button
              type="submit"
              disabled={submitting}
              className="inline-flex items-center gap-2 rounded-full bg-gold px-6 py-3 text-sm font-semibold text-forest-dark transition-colors hover:bg-gold-dark hover:text-white disabled:opacity-60"
            >
              <Plus className="h-4 w-4" aria-hidden="true" />
              {submitting ? 'Adding...' : 'Add event'}
            </button>
          </form>
        </div>

        {/* Existing events */}
        <div>
          <SectionHeading eyebrow="Manage" title={`Events (${events.length})`} />
          <div className="mt-6 space-y-4">
            {events.length === 0 && (
              <p className="rounded-2xl border border-black/5 bg-cream p-6 text-sm text-slate">
                No events yet. Add your first one using the form.
              </p>
            )}
            {events.map((event) => (
              <div
                key={event.id}
                className="flex items-center justify-between gap-4 rounded-2xl border border-black/5 bg-white p-4 shadow-soft"
              >
                <div className="min-w-0">
                  <p className="truncate font-semibold text-forest-dark">{event.title}</p>
                  <p className="text-xs text-slate">
                    {[formatEventDate(event.date), event.time, event.location]
                      .filter(Boolean)
                      .join(' · ')}
                  </p>
                  <span
                    className={`mt-1 inline-block rounded-full px-2 py-0.5 text-[0.65rem] font-bold uppercase ${
                      event.status === 'upcoming'
                        ? 'bg-gold/20 text-gold-dark'
                        : 'bg-forest/10 text-forest'
                    }`}
                  >
                    {event.status}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => handleDelete(event.id)}
                  onBlur={() => setConfirmId(null)}
                  className={`inline-flex shrink-0 items-center gap-1.5 rounded-full px-4 py-2 text-xs font-semibold transition-colors ${
                    confirmId === event.id
                      ? 'bg-crimson text-white'
                      : 'border border-crimson text-crimson hover:bg-crimson hover:text-white'
                  }`}
                >
                  <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                  {confirmId === event.id ? 'Confirm?' : 'Delete'}
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

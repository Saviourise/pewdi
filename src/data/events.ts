export interface EventItem {
  id: string
  title: string
  date: string
  time: string
  location: string
  description: string
  status: 'upcoming' | 'past'
  hasImage: boolean
  createdAt: number
}

export interface EventInput {
  title: string
  date: string
  time: string
  location: string
  description: string
  status: 'upcoming' | 'past'
  image?: string // data URL
}

const API = '/api/events'

export function eventImageUrl(id: string): string {
  return `/api/event-image?id=${encodeURIComponent(id)}`
}

export async function listEvents(): Promise<EventItem[]> {
  const res = await fetch(API, { headers: { accept: 'application/json' } })
  if (!res.ok) throw new Error('Could not load events')
  return (await res.json()) as EventItem[]
}

export async function verifyPassword(password: string): Promise<boolean> {
  const res = await fetch(`${API}?verify=1`, {
    headers: { 'x-admin-password': password },
  })
  return res.ok
}

export async function createEvent(password: string, event: EventInput): Promise<void> {
  const res = await fetch(API, {
    method: 'POST',
    headers: {
      'content-type': 'application/json',
      'x-admin-password': password,
    },
    body: JSON.stringify(event),
  })
  if (!res.ok) {
    const data = await res.json().catch(() => ({}))
    throw new Error((data as { error?: string }).error || 'Could not create event')
  }
}

export async function deleteEvent(password: string, id: string): Promise<void> {
  const res = await fetch(`${API}?id=${encodeURIComponent(id)}`, {
    method: 'DELETE',
    headers: { 'x-admin-password': password },
  })
  if (!res.ok) throw new Error('Could not delete event')
}

/**
 * Resize/compress an image file in the browser to a JPEG data URL so uploads
 * stay small (max 1200px wide).
 */
export function fileToResizedDataUrl(file: File, maxWidth = 1200): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader()
    reader.onerror = () => reject(new Error('Could not read file'))
    reader.onload = () => {
      const img = new Image()
      img.onerror = () => reject(new Error('Could not load image'))
      img.onload = () => {
        const scale = Math.min(1, maxWidth / img.width)
        const canvas = document.createElement('canvas')
        canvas.width = Math.round(img.width * scale)
        canvas.height = Math.round(img.height * scale)
        const ctx = canvas.getContext('2d')
        if (!ctx) return reject(new Error('Canvas not supported'))
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height)
        resolve(canvas.toDataURL('image/jpeg', 0.82))
      }
      img.src = reader.result as string
    }
    reader.readAsDataURL(file)
  })
}

export function formatEventDate(date: string): string {
  if (!date) return ''
  const parsed = new Date(`${date}T00:00:00`)
  if (Number.isNaN(parsed.getTime())) return date
  return parsed.toLocaleDateString('en-GB', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  })
}

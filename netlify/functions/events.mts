import { getStore } from '@netlify/blobs'

const META_KEY = 'all'
const EVENTS_STORE = 'pewdi-events'
const IMAGES_STORE = 'pewdi-event-images'

interface StoredEvent {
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

function json(data: unknown, status = 200): Response {
  return new Response(JSON.stringify(data), {
    status,
    headers: { 'content-type': 'application/json', 'cache-control': 'no-store' },
  })
}

function str(value: unknown, max: number): string {
  return typeof value === 'string' ? value.trim().slice(0, max) : ''
}

export default async (req: Request): Promise<Response> => {
  const store = getStore(EVENTS_STORE)
  const url = new URL(req.url)
  const expected = process.env.ADMIN_PASSWORD || ''
  const provided = req.headers.get('x-admin-password') || ''
  const authorised = Boolean(expected) && provided === expected

  // Public read, plus a lightweight password check for the admin login.
  if (req.method === 'GET') {
    if (url.searchParams.get('verify') === '1') {
      return authorised ? json({ ok: true }) : json({ error: 'Unauthorized' }, 401)
    }
    const list = ((await store.get(META_KEY, { type: 'json' })) as StoredEvent[]) || []
    return json(list)
  }

  // Everything below mutates data and requires the admin password.
  if (!expected) return json({ error: 'Admin password is not configured on the server.' }, 500)
  if (!authorised) return json({ error: 'Unauthorized' }, 401)

  if (req.method === 'POST') {
    let body: Record<string, unknown>
    try {
      body = (await req.json()) as Record<string, unknown>
    } catch {
      return json({ error: 'Invalid request body' }, 400)
    }

    const title = str(body.title, 200)
    if (!title) return json({ error: 'Title is required' }, 400)

    const id = crypto.randomUUID()
    let hasImage = false

    const image = typeof body.image === 'string' ? body.image : ''
    const match = image.match(/^data:([^;]+);base64,(.+)$/)
    if (match) {
      const contentType = match[1]
      const bytes = Uint8Array.from(atob(match[2]), (c) => c.charCodeAt(0))
      await getStore(IMAGES_STORE).set(id, bytes, { metadata: { contentType } })
      hasImage = true
    }

    const event: StoredEvent = {
      id,
      title,
      date: str(body.date, 40),
      time: str(body.time, 40),
      location: str(body.location, 200),
      description: str(body.description, 4000),
      status: body.status === 'past' ? 'past' : 'upcoming',
      hasImage,
      createdAt: Date.now(),
    }

    const list = ((await store.get(META_KEY, { type: 'json' })) as StoredEvent[]) || []
    list.push(event)
    await store.setJSON(META_KEY, list)
    return json({ ok: true, event })
  }

  if (req.method === 'DELETE') {
    const id = url.searchParams.get('id')
    if (!id) return json({ error: 'Missing id' }, 400)
    const list = ((await store.get(META_KEY, { type: 'json' })) as StoredEvent[]) || []
    await store.setJSON(META_KEY, list.filter((e) => e.id !== id))
    try {
      await getStore(IMAGES_STORE).delete(id)
    } catch {
      /* image may not exist */
    }
    return json({ ok: true })
  }

  return json({ error: 'Method not allowed' }, 405)
}

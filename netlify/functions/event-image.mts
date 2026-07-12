import { getStore } from '@netlify/blobs'

const IMAGES_STORE = 'pewdi-event-images'

export default async (req: Request): Promise<Response> => {
  const id = new URL(req.url).searchParams.get('id')
  if (!id) return new Response('Missing id', { status: 400 })

  const result = await getStore(IMAGES_STORE).getWithMetadata(id, {
    type: 'arrayBuffer',
  })
  if (!result) return new Response('Not found', { status: 404 })

  const contentType = (result.metadata?.contentType as string) || 'image/jpeg'
  return new Response(result.data, {
    status: 200,
    headers: {
      'content-type': contentType,
      'cache-control': 'public, max-age=86400',
    },
  })
}

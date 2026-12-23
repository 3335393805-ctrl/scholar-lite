import { getStore } from '@netlify/blobs'

export const config = {
  path: '/api/home-views',
  rateLimit: { windowLimit: 60, windowSize: 60, aggregateBy: ['ip', 'domain'] }
}

const day = 86400000
const dateInChina = ms => new Date(ms + 8 * 3600000).toISOString().slice(0, 10)
const headers = { 'Cache-Control': 'no-store' }

// Store only aggregate counts. Keep the lifetime total even as older days drop off.
export function snapshot(previous, now, increment) {
  const today = dateInChina(now)
  const since = previous?.since ?? (increment ? today : null)
  const days = {}
  for (let i = 6; i >= 0; i--) {
    const key = dateInChina(now - i * day)
    if (since && key >= since) days[key] = previous?.days[key] ?? 0
  }
  if (increment) days[today]++
  return { since, total: (previous?.total ?? 0) + Number(increment), days }
}

export async function count(store, increment) {
  for (let attempt = 0; attempt < 6; attempt++) {
    const current = await store.getWithMetadata('home', { type: 'json' })
    const next = snapshot(current?.data, Date.now(), increment)
    if (!increment) return next
    // Two concurrent visits must not overwrite one another.
    const condition = current ? { onlyIfMatch: current.etag } : { onlyIfNew: true }
    const { modified } = await store.setJSON('home', next, condition)
    if (modified) return next
    await new Promise(resolve => setTimeout(resolve, 15 + Math.random() * 60))
  }
  throw new Error('Busy counter')
}

export default async function handler(request, context) {
  const { method, headers: incoming } = request
  if (!['GET', 'POST'].includes(method)) return new Response(null, { status: 405, headers: { Allow: 'GET, POST' } })
  const write = method === 'POST'
  if (write && (incoming.get('origin') !== new URL(request.url).origin ||
      incoming.get('x-lu-page') !== 'home')) return new Response(null, { status: 403, headers })
  try {
    const preview = context.deploy?.context && context.deploy.context !== 'production'
    const store = getStore({ name: preview ? 'preview-views' : 'lab-views', consistency: 'strong' })
    const bot = /bot\b|crawler|spider|lighthouse|headlesschrome|preview|slurp/i.test(incoming.get('user-agent') || '')
    return Response.json(await count(store, write && !bot), { headers })
  } catch (error) {
    console.error('Home view count unavailable', error.name, error.status)
    return new Response(null, { status: 503, headers })
  }
}

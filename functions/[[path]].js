import { load } from '../src/lib/store.js'
import { page, sitemap } from '../src/lib/render.js'
import { AREAS } from '../src/lib/text.js'
const H = { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'public, max-age=60', 'x-content-type-options': 'nosniff', 'referrer-policy': 'strict-origin-when-cross-origin', 'x-frame-options': 'SAMEORIGIN', 'strict-transport-security': 'max-age=31536000' }
export async function onRequestGet({ request, env, params, next }) {
  const u = new URL(request.url), a = params.path || [], file = a[a.length - 1] || ''
  if (a[0] === 'media') { const r = /^[\w.-]+$/.test(a[1] || '') && await env.MEDIA?.getWithMetadata(a[1], 'arrayBuffer'); return r?.value ? new Response(r.value, { headers: { 'content-type': r.metadata?.t || 'image/webp', 'cache-control': 'public, max-age=31536000, immutable', 'x-content-type-options': 'nosniff' } }) : new Response('', { status: 404 }) }
  if (a[0] === 'admin') return next()
  const d = await load(env)
  if (u.pathname === '/sitemap.xml') return new Response(sitemap(d), { headers: { 'content-type': 'application/xml; charset=utf-8', 'cache-control': 'public, max-age=600' } })
  if (file.includes('.')) return next()
  if (!u.pathname.endsWith('/')) return Response.redirect(u.origin + u.pathname + '/' + u.search, 301)
  const en = a[0] === 'en', [k, x, z] = (en ? a.slice(1) : a), out = (kind, arg, status = 200) => new Response(page(d, kind, en, arg), { status, headers: H })
  if (!k) return out('home')
  if (!x && ['share', 'jomi', 'privacy'].includes(k)) return out(k)
  if (k === 'guide' && !x) return out('guides')
  if (k === 'guide' && !z) { const g = d.guides.find(g => g.slug === x); if (g && (!en || g.en)) return out('guide', g) }
  if (k === 'elaka' && !z) { const r = AREAS.find(r => r[0] === x); if (r) return out('area', r) }
  return out('none', null, 404)
}

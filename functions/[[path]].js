import { load } from '../src/lib/store.js'
import { page, sitemap } from '../src/lib/render.js'
import { AREAS } from '../src/lib/text.js'
import { KINDS } from '../src/lib/biz.js'
const H = { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'public, max-age=60', 'x-content-type-options': 'nosniff', 'referrer-policy': 'strict-origin-when-cross-origin', 'x-frame-options': 'SAMEORIGIN', 'strict-transport-security': 'max-age=31536000' }
export async function onRequestGet({ request, env, params, next }) {
  const u = new URL(request.url), a = params.path || [], file = a[a.length - 1] || ''
  if (a[0] === 'media') { const r = !a[2] && /^[\w.-]+$/.test(a[1] || '') && await env.MEDIA?.getWithMetadata(a[1], 'arrayBuffer'); return r?.value ? new Response(r.value, { headers: { 'content-type': r.metadata?.t || 'image/webp', 'cache-control': 'public, max-age=31536000, immutable', 'x-content-type-options': 'nosniff' } }) : new Response('', { status: 404 }) }
  if (a[0] === 'admin') return next()
  const d = await load(env)
  if (u.pathname === '/sitemap.xml') return new Response(sitemap(d), { headers: { 'content-type': 'application/xml; charset=utf-8', 'cache-control': 'public, max-age=600' } })
  if (file.includes('.')) return next()
  if (!u.pathname.endsWith('/')) return Response.redirect(u.origin + u.pathname + '/' + u.search, 301)
  const en = a[0] === 'en', [k, x, z] = (en ? a.slice(1) : a), out = (kind, arg, status = 200) => new Response(page(d, kind, en, arg), { status, headers: H })
  if (!k) return out('home')
  if (!x && ['share', 'jomi', 'privacy', 'flat', 'hisab', 'about', 'malik'].includes(k)) return out(k)
  if (k === '3d' && !x) return out('demo')
  if (k === 'dekha' && !x && d.s.visits) return out('visit')
  if (k === 'khobor' && !x) return out('posts')
  if (k === 'khobor' && !z) { const p = d.posts.find(p => p.id === x); if (p) return out('post', p) }
  if (k === 'project' && !z) { const p = d.projects.find(p => String(p.id) === x); if (p) return out('project', p) }
  if (k === 'share' && !z) { const r = AREAS.find(r => r[0] === x); if (r) return out('sharea', r) }
  if (k === 'chai' && !x) return out('want')
  if (k === 'bikri-korun' && !x) return out('sell')
  if (k === 'bikri' && !z) { if (!x || KINDS[x]) return out('props', { kind: x || '' }); const p = d.props.find(p => String(p.id) === x); if (p) return out('prop', p) }
  if (k === 'boost' && x && !z) { const p = d.props.find(p => String(p.id) === x), j = /^p\d+$/.test(x) && d.projects.find(p => 'p' + p.id === x), g = d.pages.find(p => p.slug === x); if (p || j || g) return out('boost', { key: x, prop: p, proj: j || null, page: g }) }
  if (k === 'guide' && !x) return out('guides')
  if (k === 'guide' && !z) { const g = d.guides.find(g => g.slug === x); if (g && (!en || g.en)) return out('guide', g) }
  if (k === 'elaka' && !z) { const r = AREAS.find(r => r[0] === x); if (r) return out('area', r) }
  return out('none', null, 404)
}

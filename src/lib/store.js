import { AREAS, DEF } from './text.js'
import { pubProp, cost, schedule } from './biz.js'
import { pub3 } from './d3.js'
import GUIDES from '../../content/guides.json'
const FIRST = 5 // শুরুতে একসঙ্গে যতগুলো লেখা থাকে, তারপর দিনে একটি
export const today = () => new Date(Date.now() + 6 * 3600e3).toISOString().slice(0, 10)
const add = (d, n) => new Date(Date.parse(d) + n * 864e5).toISOString().slice(0, 10)
let memo = null, at = 0
/** প্রজেক্টের ভেতরের হিসাব বাইরে যায় না; অ্যাডমিন যা দেখাতে বলেছেন শুধু সেটুকু যায় */
function pubProject(p, day) {
  const { c, b, sched, showCost, showPay, showB, show3, onlyPrice, pr, d3, src, memo, stage, ...o } = p, k = c && (showCost || showPay) ? cost(c) : null
  if (showCost && k) o.cost = { land: Math.round((k.land + k.reg) / k.n), con: Math.round((k.con + k.lump + k.cont) / k.n), fee: k.fee, share: k.share, psf: Math.round(k.psf), size: k.v.size, n: k.n }; if (o.cost && onlyPrice) o.cost.land = o.cost.con = o.cost.fee = 0
  if (showPay && k) o.pay = schedule(k.share, sched, day)
  if (showB && b) o.b = { ...b, floors: b.floors || c?.floors, units: b.units || c?.units }
  if (show3) o.d = pub3(p)
  return o
}
export const forget = () => { memo = null }
/** ডেটাবেস না মিললেও সাইট চলে: তখন কোডে রাখা তথ্য দেখায় */
export async function load(env, fresh) {
  if (!fresh && memo && Date.now() - at < 30e3 && memo.day === today()) return memo
  let set = {}, projects = [], own = [], posts = [], recs = []
  try {
    const [a, b, c, p, r2] = await env.DB.batch([env.DB.prepare('SELECT k,v FROM settings'), env.DB.prepare('SELECT * FROM projects ORDER BY sort DESC,id DESC'), env.DB.prepare('SELECT * FROM guides'), env.DB.prepare('SELECT id,at,v FROM posts WHERE live=1 ORDER BY at DESC LIMIT 60'), env.DB.prepare("SELECT * FROM recs WHERE live=1 AND type IN('flat','review','progress','prop','page') ORDER BY date DESC,id DESC LIMIT 1500")])
    for (const r of a.results) if (r.k[0] !== '_') set[r.k] = JSON.parse(r.v)
    projects = b.results.map(r => ({ id: r.id, live: !!r.live, ...JSON.parse(r.v) })); own = c.results
    posts = p.results.map(r => ({ id: r.id, at: r.at, ...JSON.parse(r.v) })); recs = r2.results.map(r => ({ id: r.id, type: r.type, pid: r.pid, date: r.date, ...JSON.parse(r.v) }))
  } catch (e) { if (fresh) throw e }
  const s = { ...DEF, ...set }, day = today(), byslug = Object.fromEntries(own.map(r => [r.slug, r]))
  const all = GUIDES.map((g, i) => { const r = byslug[g.slug]; delete byslug[g.slug]; const v = r?.v ? JSON.parse(r.v) : g
    return { slug: g.slug, bn: v.bn, en: v.en, date: r?.date || add(s.start, Math.max(0, i - FIRST + 1)), hidden: !!r?.hidden, auto: !r?.date, own: false } })
  for (const r of Object.values(byslug)) all.push({ slug: r.slug, ...JSON.parse(r.v), date: r.date, hidden: !!r.hidden, own: true })
  all.sort((a, b) => b.date.localeCompare(a.date))
  const guides = all.filter(g => !g.hidden && g.date <= day && (s.daily || !g.auto || g.date === s.start))
  // লেখা ফুরালেও প্রতিদিন আলাদা একটি সামনে আসে
  const n = Math.floor(Date.parse(day) / 864e5), pick = guides.length && guides[0].date === day ? guides[0] : guides[n % (guides.length || 1)]
  const areas = s.areas.trim() ? s.areas.split('\n').map(l => l.split('|').map(x => x.trim())).filter(x => x[0]).map(([b, e]) => AREAS.find(a => a[1] === b) || [null, b, e || b]) : AREAS
  memo = { s, day, projects: projects.filter(p => p.live).map(p => pubProject(p, day)), allProjects: projects, guides, allGuides: all, pick, areas, posts, flats: recs.filter(r => r.type === 'flat').map(({ id, pid, floor, unit, size, price, status }) => ({ id, pid, floor, unit, size, price, status })), props: recs.filter(r => r.type === 'prop').map(pubProp), pages: recs.filter(r => r.type === 'page'), reviews: recs.filter(r => r.type === 'review'), progress: recs.filter(r => r.type === 'progress' && r.open === '1') }; at = Date.now()
  return memo
}
export const json = (o, status = 200, h = {}) => new Response(JSON.stringify(o), { status, headers: { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store', 'x-content-type-options': 'nosniff', ...h } })
export const hex = b => [...new Uint8Array(b)].map(x => x.toString(16).padStart(2, '0')).join('')
export const sha = async t => hex(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(t)))

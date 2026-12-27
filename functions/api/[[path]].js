import { load, forget, json, sha, hex, today } from '../../src/lib/store.js'
import { AREAS } from '../../src/lib/text.js'
const now = () => Math.floor(Date.now() / 1000), cut = (v, n) => String(v ?? '').replace(/[\u0000-\u0008\u000b-\u001f]/g, '').trim().slice(0, n)
const bnNum = s => String(s).replace(/[০-৯]/g, d => '০১২৩৪৫৬৭৮৯'.indexOf(d))
/** একই জায়গা থেকে বারবার চেষ্টা আটকায় */
async function limit(env, k, max, secs) {
  const r = await env.DB.prepare('INSERT INTO tries(k,n,exp) VALUES(?1,1,?2) ON CONFLICT(k) DO UPDATE SET n=CASE WHEN exp<?3 THEN 1 ELSE n+1 END, exp=CASE WHEN exp<?3 THEN ?2 ELSE exp END RETURNING n').bind(k, now() + secs, now()).first()
  return r.n > max
}
const who = async (env, req, what) => what + ':' + (await sha((env.SETUP || 'x') + (req.headers.get('cf-connecting-ip') || ''))).slice(0, 24)
async function hash(pw, salt) {
  const k = await crypto.subtle.importKey('raw', new TextEncoder().encode(pw), 'PBKDF2', false, ['deriveBits'])
  return hex(await crypto.subtle.deriveBits({ name: 'PBKDF2', hash: 'SHA-256', salt: new TextEncoder().encode(salt), iterations: 100000 }, k, 256))
}
const same = (a, b) => { if (a.length !== b.length) return false; let d = 0; for (let i = 0; i < a.length; i++) d |= a.charCodeAt(i) ^ b.charCodeAt(i); return d === 0 }
const rnd = () => hex(crypto.getRandomValues(new Uint8Array(32)))
const get = async (env, k) => { const r = await env.DB.prepare('SELECT v FROM settings WHERE k=?').bind(k).first(); return r ? JSON.parse(r.v) : null }
const put = (env, k, v) => env.DB.prepare('INSERT INTO settings(k,v) VALUES(?1,?2) ON CONFLICT(k) DO UPDATE SET v=?2').bind(k, JSON.stringify(v))
const cookie = (t, age) => `vpd_s=${t}; Path=/api/admin; HttpOnly; Secure; SameSite=Strict; Max-Age=${age}`
async function enter(env) { const t = rnd(); await env.DB.batch([env.DB.prepare('DELETE FROM sessions WHERE exp<?').bind(now()), env.DB.prepare('INSERT INTO sessions VALUES(?,?)').bind(await sha(t), now() + 30 * 86400)]); return json({ ok: 1 }, 200, { 'set-cookie': cookie(t, 30 * 86400) }) }

export async function onRequest({ request: q, env, params }) {
  const p = (params.path || []).join('/'), m = q.method, u = new URL(q.url)
  try {
    if (m !== 'GET') { const o = q.headers.get('origin'); if (o && o !== u.origin) return json({ e: 'origin' }, 403) }
    if (p === 'app.json' && m === 'GET') return app(env)
    if (p === 'hit' && m === 'POST') return hit(env, q)
    if (p === 'lead' && m === 'POST') return lead(env, q)
    if (p.startsWith('admin/')) return admin(env, q, p.slice(6), m, u)
    return json({ e: 'none' }, 404)
  } catch (e) { console.log(p, e?.stack || e); return json({ e: 'server' }, 500) }
}
async function app(env) {
  const d = await load(env), s = d.s, img = p => ({ ...p, live: undefined, img: p.img ? u0 + p.img : '' }), u0 = 'https://vpdproperties.pages.dev'
  return json({ phone: s.phone, address: [s.addressBn, s.addressEn], facebook: s.facebook, notice: [s.noticeBn, s.noticeEn], areas: d.areas.map(a => [a[1], a[2]]), projects: d.projects.map(img), pick: d.pick?.slug || '', guides: d.guides.slice(0, 60).map(g => ({ slug: g.slug, date: g.date, bn: g.bn, en: g.en })) }, 200, { 'cache-control': 'public, max-age=300' })
}
const PAGES = ['home', 'share', 'jomi', 'guide', 'elaka', 'privacy']
async function hit(env, q) {
  const b = await q.json().catch(() => ({})), page = PAGES.includes(b.p) ? b.p : null
  if (!page || /bot|crawl|spider|preview/i.test(q.headers.get('user-agent') || '')) return json({})
  const src = /^[\w-]{1,30}$/.test(b.s || '') ? b.s.toLowerCase() : ''
  if (await limit(env, await who(env, q, 'h'), 120, 3600)) return json({})
  await env.DB.prepare('INSERT INTO hits VALUES(?,?,?,1) ON CONFLICT(day,page,src) DO UPDATE SET n=n+1').bind(today(), page, src).run()
  return json({})
}
async function lead(env, q) {
  const b = await q.json().catch(() => null); if (!b) return json({ e: 'bad' }, 400)
  if (b.site) return json({ ok: 1 }) // রোবটের ফাঁদ
  const name = cut(b.name, 60), phone = bnNum(b.phone || '').replace(/\D/g, '').replace(/^88/, ''), kind = b.kind === 'jomi' ? 'jomi' : 'flat'
  if (!name || !/^01[3-9]\d{8}$/.test(phone)) return json({ e: 'bad' }, 400)
  if (await limit(env, await who(env, q, 'l'), 8, 3600)) return json({ e: 'many' }, 429)
  const area = cut(Array.isArray(b.area) ? b.area.slice(0, 12).join(', ') : b.area, 200), v = [area, cut(b.size, 60), cut(b.road, 60), cut(b.more, 400), b.lang === 'en' ? 'en' : 'bn', cut(b.src, 40)]
  const old = await env.DB.prepare("SELECT id FROM leads WHERE phone=? AND kind=? AND status='new' AND at>?").bind(phone, kind, new Date(Date.now() - 864e5).toISOString()).first()
  if (old) await env.DB.prepare('UPDATE leads SET name=?,area=?,size=?,road=?,more=?,lang=?,src=? WHERE id=?').bind(name, ...v, old.id).run()
  else await env.DB.prepare('INSERT INTO leads(at,kind,name,phone,area,size,road,more,lang,src) VALUES(?,?,?,?,?,?,?,?,?,?)').bind(new Date().toISOString(), kind, name, phone, ...v).run()
  return json({ ok: 1 })
}
async function admin(env, q, p, m, u) {
  const body = async () => (q.headers.get('content-type') || '').includes('json') ? await q.json().catch(() => ({})) : {}
  if (p === 'setup' && m === 'POST') {
    if (await limit(env, await who(env, q, 's'), 8, 900)) return json({ e: 'many' }, 429)
    if (await get(env, '_pw')) return json({ e: 'done' }, 409)
    const b = await body(); if (!env.SETUP || !same(String(b.code || '').trim(), env.SETUP)) return json({ e: 'code' }, 403)
    if (String(b.password || '').length < 8) return json({ e: 'short' }, 400)
    const salt = rnd(); await put(env, '_pw', { salt, h: await hash(b.password, salt) }).run(); return enter(env)
  }
  if (p === 'login' && m === 'POST') {
    if (await limit(env, await who(env, q, 'p'), 8, 900) || await limit(env, 'p:all', 80, 900)) return json({ e: 'many' }, 429)
    const pw = await get(env, '_pw'), b = await body(), got = await hash(String(b.password || ''), pw?.salt || 'x'); if (!pw) return json({ e: 'setup' }, 409)
    if (!same(got, pw.h)) return json({ e: 'wrong' }, 403)
    await env.DB.prepare('DELETE FROM tries WHERE k=?').bind(await who(env, q, 'p')).run(); return enter(env)
  }
  const tok = (q.headers.get('cookie') || '').match(/(?:^|;\s*)vpd_s=([a-f0-9]{64})/)?.[1], th = tok && await sha(tok)
  if (!th || !await env.DB.prepare('SELECT 1 FROM sessions WHERE t=? AND exp>?').bind(th, now()).first()) return json({ e: 'login', setup: !await get(env, '_pw') }, 401)
  const [what, id] = p.split('/'), ok = async () => { forget(); return json({ ok: 1 }) }
  if (what === 'logout' && m === 'POST') { await env.DB.prepare(id === 'all' ? 'DELETE FROM sessions WHERE t<>?1 OR 1' : 'DELETE FROM sessions WHERE t=?1').bind(th).run(); return json({ ok: 1 }, 200, { 'set-cookie': cookie('', 0) }) }
  if (what === 'password' && m === 'POST') { const b = await body(), pw = await get(env, '_pw'); if (await limit(env, 'pc', 10, 900)) return json({ e: 'many' }, 429); if (!same(await hash(String(b.old || ''), pw.salt), pw.h)) return json({ e: 'wrong' }, 403); if (String(b.password || '').length < 8) return json({ e: 'short' }, 400); const salt = rnd(); await env.DB.batch([put(env, '_pw', { salt, h: await hash(b.password, salt) }), env.DB.prepare('DELETE FROM sessions WHERE t<>?').bind(th)]); return json({ ok: 1 }) }
  if (what === 'state' && m === 'GET') {
    const d = await load(env, true), since = new Date(Date.now() - 30 * 864e5).toISOString().slice(0, 10)
    const [l, h] = await env.DB.batch([env.DB.prepare('SELECT * FROM leads ORDER BY id DESC LIMIT 1000'), env.DB.prepare('SELECT * FROM hits WHERE day>=? ORDER BY day').bind(since)])
    return json({ day: d.day, s: d.s, known: AREAS.map(a => [a[1], a[2]]), projects: d.allProjects, guides: d.allGuides, pick: d.pick?.slug, leads: l.results, hits: h.results })
  }
  if (what === 'settings' && m === 'PUT') {
    const b = await body(), L = { phone: 11, addressBn: 120, addressEn: 120, facebook: 200, heroBn: 90, heroEn: 90, subBn: 220, subEn: 220, noticeBn: 160, noticeEn: 160, areas: 900, pixel: 20, gsc: 100, bing: 100, play: 200 }, w = []
    for (const k in L) if (k in b) { const v = String(b[k] ?? '').trim().slice(0, L[k])
      if (k === 'phone' && !/^01[3-9]\d{8}$/.test(bnNum(v))) return json({ e: 'phone' }, 400)
      if ((k === 'facebook' || k === 'play') && v && !/^https:\/\/[^\s"<>]+$/.test(v)) return json({ e: k }, 400)
      if (k === 'pixel' && v && !/^\d{8,20}$/.test(v)) return json({ e: 'pixel' }, 400)
      if ((k === 'gsc' || k === 'bing') && v && !/^[\w-]+$/.test(v)) return json({ e: k }, 400)
      w.push(put(env, k, k === 'phone' ? bnNum(v) : v)) }
    if ('daily' in b) w.push(put(env, 'daily', !!b.daily))
    if (w.length) await env.DB.batch(w); return ok()
  }
  if (what === 'project') {
    if (m === 'DELETE') { await env.DB.prepare('DELETE FROM projects WHERE id=?').bind(+id).run(); return ok() }
    const b = await body(), v = {}; for (const [k, n] of Object.entries({ nameBn: 80, nameEn: 80, areaBn: 60, areaEn: 60, sizeBn: 60, sizeEn: 60, priceBn: 80, priceEn: 80, left: 10, textBn: 600, textEn: 600, img: 80 })) v[k] = cut(b[k], n)
    if (!v.nameBn) return json({ e: 'name' }, 400); if (v.img && !/^\/media\/[\w.-]+$/.test(v.img)) v.img = ''
    if (id) await env.DB.prepare('UPDATE projects SET v=?,live=?,sort=? WHERE id=?').bind(JSON.stringify(v), b.live ? 1 : 0, +b.sort || 0, +id).run()
    else await env.DB.prepare('INSERT INTO projects(v,live,sort) VALUES(?,?,?)').bind(JSON.stringify(v), b.live ? 1 : 0, +b.sort || 0).run()
    return ok()
  }
  if (what === 'guide') {
    if (!/^[a-z0-9-]{3,70}$/.test(id || '')) return json({ e: 'slug' }, 400)
    if (m === 'DELETE') { await env.DB.prepare('DELETE FROM guides WHERE slug=?').bind(id).run(); return ok() }
    const b = await body(), side = g => g && ({ t: cut(g.t, 140), d: cut(g.d, 260), s: (g.s || []).slice(0, 12).map(x => [cut(x[0], 120), cut(x[1], 1600)]).filter(x => x[0] || x[1]) })
    const v = { bn: side(b.bn), en: side(b.en) }; if (!v.bn?.t || !v.bn.s.length) return json({ e: 'name' }, 400); if (!v.en?.t || !v.en.s.length) v.en = null
    await env.DB.prepare('INSERT INTO guides VALUES(?1,?2,?3,?4) ON CONFLICT(slug) DO UPDATE SET v=?2,date=?3,hidden=?4').bind(id, JSON.stringify(v), /^\d{4}-\d\d-\d\d$/.test(b.date) ? b.date : today(), b.hidden ? 1 : 0).run(); return ok()
  }
  if (what === 'lead') {
    if (m === 'DELETE') await env.DB.prepare('DELETE FROM leads WHERE id=?').bind(+id).run()
    else { const b = await body(); await env.DB.prepare('UPDATE leads SET status=?,note=? WHERE id=?').bind(['new', 'talk', 'yes', 'no'].includes(b.status) ? b.status : 'new', cut(b.note, 500), +id).run() }
    return json({ ok: 1 })
  }
  if (what === 'media' && m === 'POST') {
    const t = q.headers.get('content-type'), a = await q.arrayBuffer(), x = { 'image/webp': 'webp', 'image/jpeg': 'jpg' }[t]; if (!x || a.byteLength > 3e6) return json({ e: 'img' }, 400)
    const b = new Uint8Array(a), good = x === 'jpg' ? b[0] === 255 && b[1] === 216 : String.fromCharCode(...b.slice(8, 12)) === 'WEBP'; if (!good) return json({ e: 'img' }, 400)
    const k = rnd().slice(0, 20) + '.' + x; await env.MEDIA.put(k, a, { metadata: { t } }); return json({ src: '/media/' + k })
  }
  return json({ e: 'none' }, 404)
}

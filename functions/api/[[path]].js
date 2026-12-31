import { panelIn, panelOut } from '../../src/lib/panel.js'
import { load, forget, json, sha, today } from '../../src/lib/store.js'
import { AREAS, FAQ, DOCS, HELP } from '../../src/lib/text.js'
import { now, cut, bnNum, phoneOf, rnd, same, hash, limit, who, get, put, image } from '../../src/lib/util.js'
import { ring, vapid, HOSTS } from '../../src/lib/push.js'
import { connect, sync, read, plain, publish } from '../../src/lib/fb.js'
import { cron, backup } from '../../src/lib/cron.js'
import { owner } from '../../src/lib/owner.js'
import { XTRA, PR0, roofs, KINDS, COSTK, LOOK, PAY0, nextDate, schedule, plansOf, profit, prOf, BT0, buildPlan, rePlan, latePlan } from '../../src/lib/biz.js'
import { KEYS, IMG } from '../../src/lib/d3.js'
import { seePic, tidy } from '../../src/lib/see.js'
const cookie = (t, age) => `vpd_s=${t}; Path=/api/admin; HttpOnly; Secure; SameSite=Strict; Max-Age=${age}`
async function enter(env, uid, more = {}) { const t = rnd(); await env.DB.prepare('INSERT INTO sessions(t,exp,uid) VALUES(?,?,?)').bind(await sha(t), now() + 30 * 86400, uid).run(); return json({ ok: 1, ...more }, 200, { 'set-cookie': cookie(t, 30 * 86400) }) }
/** পাসওয়ার্ড ভুলে গেলে কাজে লাগে; একেকটি একবার চলে, শুধু ছাপ রাখা হয় */
async function codes(env) { const abc = '23456789ABCDEFGHJKMNPQRSTUVWXYZ', L = Array.from({ length: 6 }, () => [...crypto.getRandomValues(new Uint8Array(12))].map((x, i) => abc[x % 31] + (i === 3 || i === 7 ? '-' : '')).join('')); await put(env, '_rec', await Promise.all(L.map(c => sha('rec:' + c)))).run(); return L }

export const onRequest = async c => panelOut(c.request, await handle({ env: c.env, params: c.params, request: panelIn(c.request) }))
async function handle({ request: q, env, params }) {
  const p = (params.path || []).join('/'), m = q.method, u = new URL(q.url)
  try {
    if (m !== 'GET') { const o = q.headers.get('origin'); if (o && o !== u.origin) return json({ e: 'origin' }, 403) }
    if (p === 'app.json' && m === 'GET') return app(env)
    if (p === 'help.json' && m === 'GET') return help(env)
    if (p === 'upload' && m === 'POST') return upload(env, q)
    if (p === 'cron' && m === 'POST') return env.CRON && same(q.headers.get('x-cron') || '', env.CRON) ? json(await cron(env)) : json({ e: 'no' }, 403)
    if (p.startsWith('malik/')) return owner(env, q, p.slice(6), m)
    if (p === 'hit' && m === 'POST') return hit(env, q)
    if (p === 'lead' && m === 'POST') return lead(env, q)
    if (p.startsWith('admin/')) return admin(env, q, p.slice(6), m, u)
    return json({ e: 'none' }, 404)
  } catch (e) { console.log(p, e?.stack || e); return json({ e: 'server' }, 500) }
}
async function app(env) {
  const d = await load(env), s = d.s, img = p => ({ ...p, live: undefined, d: undefined, d3: p.d ? 1 : undefined, img: p.img ? u0 + p.img : '' }), u0 = 'https://vpdproperties.pages.dev'
  return json({ phone: s.phone, address: [s.addressBn, s.addressEn], facebook: s.facebook, notice: [s.noticeBn, s.noticeEn], areas: d.areas.map(a => [a[1], a[2]]), projects: d.projects.map(img), props: d.props.slice(0, 200).map(p => ({ ...p, imgs: p.imgs.map(x => u0 + x) })), posts: d.posts.slice(0, 30).map(p => ({ id: p.id, at: p.at, bn: p.bn, en: p.en, titleBn: p.titleBn, titleEn: p.titleEn, img: p.img ? u0 + p.img : '', link: p.link })), flats: d.flats, reviews: d.reviews, about: [s.aboutBn, s.aboutEn], hours: [s.hoursBn, s.hoursEn], pick: d.pick?.slug || '', guides: d.guides.slice(0, 60).map(g => ({ slug: g.slug, date: g.date, bn: g.bn, en: g.en })) }, 200, { 'cache-control': 'public, max-age=300' })
}
async function help(env) {
  const d = await load(env), L = HELP.filter(x => !(d.projects.length && x[4] === '/#agroho') && !(x[4] === '/dekha/' && !d.s.visits)).map(x => [x[0], x[1], x[2], x[3], x[4], x[5]])
  for (const x of FAQ) L.push([x[0][0], x[1][0], x[0][1], x[1][1], ''])
  for (const x of DOCS) L.push([x[0][0], x[1][0], x[0][1], x[1][1], '/#kagoj'])
  for (const g of d.guides) g.bn.s.forEach((s, i) => { const e = g.en?.s[i] || ['', '']; L.push([s[0] || g.bn.t, e[0] || g.en?.t || '', s[1], e[1], `/guide/${g.slug}/`]) })
  return json(L, 200, { 'cache-control': 'public, max-age=600' })
}
/** জমির ছবি বা কাগজ: গোপনে থাকে, শুধু অ্যাডমিন দেখেন; ফর্ম না পাঠালে এক দিনে মুছে যায় */
async function upload(env, q) {
  if (await limit(env, await who(env, q, 'u'), 12, 3600)) return json({ e: 'many' }, 429)
  const i = await image(q, 1.6e6); if (!i) return json({ e: 'img' }, 400)
  const k = rnd(16) + '.' + i.x; await env.MEDIA.put('priv/' + k, i.a, { metadata: { t: i.t }, expirationTtl: 86400 }); return json({ id: k })
}
const PAGES = ['home', 'share', 'jomi', 'guide', 'elaka', 'privacy', 'flat', 'hisab', 'khobor', 'about', 'project', 'dekha', 'bikri', 'chai', 'bikrikorun', 'boost', '3d']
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
  const name = cut(b.name, 60), phone = phoneOf(b.phone || ''), kind = ['jomi', 'visit', 'sell', 'want'].includes(b.kind) ? b.kind : 'flat'
  if (!name || !phone) return json({ e: 'bad' }, 400)
  if (await limit(env, await who(env, q, 'l'), 8, 3600)) return json({ e: 'many' }, 429)
  let slot = ''; if (kind === 'visit') { const [d, h] = String(b.slot || '').split(' '), max = new Date(Date.now() + 40 * 864e5).toISOString().slice(0, 10); if (!/^\d{4}-\d\d-\d\d$/.test(d) || d < today() || d > max || !['10-12', '12-3', '3-6', '6-8'].includes(h)) return json({ e: 'slot' }, 400); slot = d + ' ' + h }
  const files = []; for (const k of (Array.isArray(b.files) ? b.files : []).slice(0, 4)) if (/^[a-f0-9]{32}\.(jpg|webp)$/.test(k)) { const r = await env.MEDIA.getWithMetadata('priv/' + k, 'arrayBuffer'); if (r.value) { await env.MEDIA.put('priv/' + k, r.value, { metadata: r.metadata }); files.push(k) } }
  const loc = /^-?\d{1,2}\.\d{2,8},-?\d{1,3}\.\d{2,8}$/.test(b.loc || '') ? b.loc : ''
  const area = cut(Array.isArray(b.area) ? b.area.slice(0, 12).join(', ') : b.area, 200), v = [area, cut(b.size, 60), cut(b.road, 60), cut(b.more, 400), b.lang === 'en' ? 'en' : 'bn', cut(b.src, 40), slot, loc, files.join(','), JSON.stringify(needs(b))]
  const old = await env.DB.prepare("SELECT id FROM leads WHERE phone=? AND kind=? AND status='new' AND at>?").bind(phone, kind, new Date(Date.now() - 864e5).toISOString()).first()
  if (old) await env.DB.prepare("UPDATE leads SET name=?1,area=?2,size=?3,road=?4,more=?5,lang=?6,src=?7,slot=?8,loc=CASE WHEN ?9='' THEN loc ELSE ?9 END,files=CASE WHEN ?10='' THEN files ELSE ?10 END,x=?11 WHERE id=?12").bind(name, ...v, old.id).run()
  else { await env.DB.prepare('INSERT INTO leads(at,kind,name,phone,area,size,road,more,lang,src,slot,loc,files,x) VALUES(?,?,?,?,?,?,?,?,?,?,?,?,?,?)').bind(new Date().toISOString(), kind, name, phone, ...v).run()
    await ring(env, { flat: 'নতুন একজন ফ্ল্যাট চান', jomi: 'একজন জমির তথ্য দিয়েছেন', visit: 'একজন দেখা করতে চান', sell: 'একজন বিক্রি করতে চান', want: 'একজন জানালেন কী খুঁজছেন' }[kind], area || 'প্যানেলে বিস্তারিত দেখুন।', 'lead').catch(() => 0) }
  return json({ ok: 1 })
}
/** কী লাগবে: ধরন, বাজেট (লাখে), কবে, কোন সম্পত্তি */
function needs(b) {
  const o = {}, n = x => { const v = parseFloat(bnNum(x).replace(/,/g, '')); return isFinite(v) && v > 0 && v < 1e6 ? v : 0 }, w = (Array.isArray(b.want) ? b.want : [b.want]).filter(k => KINDS[k]); if (w.length) o.want = [...new Set(w)]
  if (/^\d{1,4}-\d{1,4}$/.test(b.budget || '')) { const [x, y] = b.budget.split('-').map(Number); if (x) o.min = x; if (y) o.max = y } if (n(b.min)) o.min = n(b.min); if (n(b.max)) o.max = n(b.max)
  if (n(b.beds)) o.beds = n(b.beds); if (['now', '3m', '1y', 'see'].includes(b.when)) o.when = b.when; if (/^\d{1,9}$/.test(b.prop || '')) o.prop = +b.prop; if (/^\d{1,9}$/.test(b.proj || '')) o.proj = +b.proj; if (b.price) o.price = cut(b.price, 40); if (b.who) o.who = cut(b.who, 40); return o
}
const NUM = ['amount', 'price', 'commission', 'budget', 'spent', 'minPrice', 'token', 'market'], DAY = /^\d{4}-\d\d-\d\d$/
/** যেকোনো ধরনের একটি নথি যাচাই করে; ভুল হলে { e } */
async function clean(env, b, id) {
  if (!TYPES[b.type]) return { e: 'bad' }; const v = {}; for (const [k, x] of Object.entries(b.v || {}).slice(0, 60)) if (/^[a-zA-Z]{1,14}$/.test(k)) v[k] = cut(x, b.type === 'inv' && k === 'doc' ? 9000 : 3000)
  for (const k of NUM) if (v[k]) { v[k] = (b.type === 'pay' && /^\s*-/.test(v[k]) ? '-' : '') + bnNum(v[k]).replace(/[^\d.]/g, ''); if (!v[k] || +v[k] > 1e11) return { e: 'amount' } }
  for (const k of ['img']) if (v[k] && !/^\/media\/[\w.-]+$/.test(v[k])) v[k] = ''
  if (v.imgs) v.imgs = v.imgs.split('\n').filter(x => /^\/media\/[\w.-]+$/.test(x)).slice(0, 12).join('\n')
  if (b.type === 'prop') { if (!KINDS[v.kind]) return { e: 'bad' }; if (!v.titleBn) return { e: 'name' }; if (v.video && !/^https:\/\/[^\s"<>]+$/.test(v.video)) v.video = '' }
  if (b.type === 'plot') v.files = (v.files || '').split(',').filter(x => /^[a-f0-9]{32}\.(jpg|webp|pdf)$/.test(x)).slice(0, 20).join(',')
  if (['partner', 'deal', 'plot', 'vendor', 'invest'].includes(b.type) && v.phone) { v.phone = phoneOf(v.phone); if (!v.phone) return { e: 'phone' } }
  if (['partner', 'task', 'deal', 'cash', 'boost', 'doc', 'plot', 'vendor', 'invest', 'bill'].includes(b.type) && !v.title) return { e: 'title' }
  if (b.type === 'inv') { try { const d = JSON.parse(v.doc); if (!d || !Array.isArray(d.rows)) throw 0 } catch { return { e: 'bad' } } if (!+b.mid) return { e: 'bad' } }
  if (b.type === 'page') { if (!/^[a-z][a-z0-9-]{1,40}$/.test(v.slug || '') || /^p\d+$/.test(v.slug)) return { e: 'slug' }; if (!v.titleBn) return { e: 'name' }; const t = (await env.DB.prepare("SELECT id,v FROM recs WHERE type='page' AND id<>?").bind(+id || 0).all()).results; if (t.some(r => JSON.parse(r.v).slug === v.slug)) return { e: 'slug2' } }
  if (b.type === 'member') { const ph = phoneOf(v.phone); if (!ph) return { e: 'phone' }; v.phone = ph; const t = (await env.DB.prepare("SELECT id,v FROM recs WHERE type='member' AND id<>?").bind(+id || 0).all()).results; if (t.some(r => JSON.parse(r.v).phone === ph)) return { e: 'phone2' } }
  return { row: [+b.pid || 0, +b.mid || 0, DAY.test(b.date) ? b.date : today(), b.live === false || b.live === 0 ? 0 : 1, JSON.stringify(v)] }
}
/** অনেক লাইন এক কোয়েরিতে বসায়, নইলে এক ডাকে কোয়েরির সীমা ছাড়িয়ে যেতে পারে */
const many = (env, L) => env.DB.prepare("INSERT INTO recs(type,pid,mid,date,live,v) SELECT json_extract(value,'$[0]'),json_extract(value,'$[1]'),json_extract(value,'$[2]'),json_extract(value,'$[3]'),json_extract(value,'$[4]'),json_extract(value,'$[5]') FROM json_each(?)").bind(JSON.stringify(L))
const bnD = x => String(x).replace(/\d/g, d => '০১২৩৪৫৬৭৮৯'[d]), INS = 'INSERT INTO recs(type,pid,mid,date,live,v) VALUES(?,?,?,?,1,?)', rows = async (env, pid, type) => (await env.DB.prepare('SELECT * FROM recs WHERE pid=? AND type=?').bind(pid, type).all()).results.map(r => ({ id: r.id, mid: r.mid, date: r.date, live: r.live, ...JSON.parse(r.v) }))
const money = x => { const n = Math.round(parseFloat(bnNum(x ?? '').replace(/,/g, ''))); return isFinite(n) && n > 0 && n < 1e11 ? n : 0 }
/** এক চাপে বুকিং: মালিক, ফ্ল্যাট, তাঁর কিস্তির তালিকা, প্রথম জমা আর মিডিয়ার পাওনা একসঙ্গে বসে, না হলে কিছুই বসে না */
async function book(env, b, ok) {
  const pid = +b.pid || 0, F = await env.DB.prepare("SELECT * FROM recs WHERE id=? AND pid=? AND type='flat'").bind(+b.flat || 0, pid).first(); if (!F) return json({ e: 'none' }, 404)
  const f = JSON.parse(F.v); if (f.status === 'sold') return json({ e: 'taken2' }, 409); const J = JSON.parse((await env.DB.prepare('SELECT v FROM projects WHERE id=?').bind(pid).first())?.v || '{}'); const price = money(b.price), paid = money(b.paid), day = DAY.test(b.date) ? b.date : today(); if (!price || paid > price) return json({ e: 'amount' }, 400)
  const s = {}; for (const k in PAY0) if (b.sched?.[k] !== undefined && b.sched[k] !== '') s[k] = cut(b.sched[k], 12); const L = schedule(price, s, day); if (L.reduce((a, x) => a + x.amount, 0) !== price) return json({ e: 'sched' }, 400)
  const ph = phoneOf(b.phone || ''), name = cut(b.name, 60); if (!ph) return json({ e: 'phone' }, 400); if (!name) return json({ e: 'title' }, 400)
  const all = (await env.DB.prepare("SELECT id,pid,v FROM recs WHERE type='member'").all()).results, old = all.find(r => JSON.parse(r.v).phone === ph); if (old && old.pid !== pid) return json({ e: 'phone3' }, 409)
  const code = bnD(f.floor) + f.unit, w = [], N1 = []; let mid = old?.id
  if (old) { const v = JSON.parse(old.v), P = await rows(env, pid, 'plan'), has = (await env.DB.prepare("SELECT count(*) n FROM recs WHERE type='flat' AND mid=?").bind(mid).first()).n, was = v.share; if (!P.some(x => x.mid === mid) && has) for (const x of plansOf(P, { id: mid, share: was })) N1.push(['plan', pid, mid, x.date, 1, JSON.stringify({ title: x.title, amount: x.amount, k: x.k })]); v.share = String((has ? +was || 1 : 0) + 1); w.push(env.DB.prepare('UPDATE recs SET live=1,v=? WHERE id=?').bind(JSON.stringify(v), mid)) }
  else mid = (await env.DB.prepare(INS + ' RETURNING id').bind('member', pid, 0, day, JSON.stringify({ name, phone: ph, share: '1', memo: cut(b.memo, 500), addr: cut(b.addr, 200) })).first()).id
  for (const k of ['holdName', 'holdPhone', 'till']) delete f[k]; f.status = 'sold'; f.price = String(price); w.push(env.DB.prepare('UPDATE recs SET mid=?,v=? WHERE id=?').bind(mid, JSON.stringify(f), F.id))
  const bz = J.bt && profit(J.c, prOf(J)), B = bz?.split ? latePlan(bz.two.buildSell, J.bt, day).map(x => ({ ...x, k: 'build' })) : [] // নির্মাণের শর্ত আগেই ঠিক হয়ে থাকলে তাঁর ভাগও বসে
  for (const x of [...L, ...B]) N1.push(['plan', pid, mid, x.date, 1, JSON.stringify({ title: `${x.bn}, ফ্ল্যাট ${code}`, amount: String(x.amount), flat: String(F.id), k: x.k })]); w.push(many(env, N1))
  if (paid) w.push(env.DB.prepare(INS).bind('pay', pid, mid, day, JSON.stringify({ title: `বুকিং, ফ্ল্যাট ${code}`, amount: String(paid), by: cut(b.by, 20) })))
  if (cut(b.agent, 60) && money(b.agentFee)) w.push(env.DB.prepare(INS).bind('vendor', pid, 0, day, JSON.stringify({ title: cut(b.agent, 60), cat: 'sale', amount: String(money(b.agentFee)), memo: `${name}, ফ্ল্যাট ${code} বিক্রির মিডিয়া`, phone: phoneOf(b.agentPhone || '') || '' })))
  if (+b.lead) w.push(env.DB.prepare("UPDATE leads SET status='yes',due='' WHERE id=?").bind(+b.lead))
  try { await env.DB.batch(w) } catch (e) { if (!old) await env.DB.prepare('DELETE FROM recs WHERE id=?').bind(mid).run(); throw e }
  return ok({ mid, fresh: !old })
}
/** বুকিং বাতিল: ফ্ল্যাট আবার খালি হয়, সেই ফ্ল্যাটের কিস্তি মোছে, ফেরত দেওয়া টাকা জমা থেকে বাদ যায় */
async function unbook(env, b, ok) {
  const F = await env.DB.prepare("SELECT * FROM recs WHERE id=? AND type='flat'").bind(+b.flat || 0).first(); if (!F || !F.mid) return json({ e: 'none' }, 404)
  const f = JSON.parse(F.v), M = await env.DB.prepare("SELECT * FROM recs WHERE id=? AND type='member'").bind(F.mid).first(), back = money(b.back), day = DAY.test(b.date) ? b.date : today(), code = bnD(f.floor) + f.unit, paid = (await rows(env, F.pid, 'pay')).filter(x => x.mid === F.mid).reduce((a, x) => a + (+x.amount || 0), 0); if (back > paid) return json({ e: 'back' }, 400)
  const w = [env.DB.prepare("DELETE FROM recs WHERE type='plan' AND mid=? AND json_extract(v,'$.flat')=?").bind(F.mid, String(F.id))]; f.status = 'free'; w.push(env.DB.prepare('UPDATE recs SET mid=0,v=? WHERE id=?').bind(JSON.stringify(f), F.id))
  if (M) { const v = JSON.parse(M.v), left = (await env.DB.prepare("SELECT count(*) n FROM recs WHERE type='flat' AND mid=? AND id<>?").bind(F.mid, F.id).first()).n; v.share = String(Math.max(1, (+v.share || 1) - 1)); v.memo = cut([v.memo, `${day}: ফ্ল্যাট ${code} বাতিল`].filter(Boolean).join('\n'), 2000); w.push(env.DB.prepare('UPDATE recs SET live=?,v=? WHERE id=?').bind(left ? 1 : 0, JSON.stringify(v), F.mid)) }
  if (back) w.push(env.DB.prepare(INS).bind('pay', F.pid, F.mid, day, JSON.stringify({ title: `ফেরত, ফ্ল্যাট ${code}`, amount: String(-back), by: cut(b.by, 20) })))
  await env.DB.batch(w); return ok()
}
/** নির্মাণের টাকার শর্ত বসানো বা বদলানো। প্রতি ফ্ল্যাটের কিস্তি নতুন করে বসে; তারিখ পেরোনো কিস্তি আর জমা দেওয়া টাকায় হাত পড়ে না */
async function build(env, b, ok) {
  const pid = +b.pid || 0, R = await env.DB.prepare('SELECT v FROM projects WHERE id=?').bind(pid).first(); if (!R) return json({ e: 'none' }, 404); const v = JSON.parse(R.v), day = today(), P = (await rows(env, pid, 'plan')), old = P.filter(x => x.k === 'build'), keep = v.bt?.at && v.bt.at < day ? old.filter(x => x.date <= day) : [], w = [], gone = old.filter(x => !keep.includes(x)).map(x => x.id)
  if (gone.length) w.push(env.DB.prepare('DELETE FROM recs WHERE id IN(SELECT value FROM json_each(?))').bind(JSON.stringify(gone)))
  if (b.off) delete v.bt; else {
    const n = (x, a, z) => { const q = parseFloat(bnNum(x ?? '').replace(/,/g, '')); return isFinite(q) && q >= a && q <= z ? String(q) : null }, bt = { way: b.bt?.way === 'once' ? 'once' : 'kist', down: n(b.bt?.down || 0, 0, 100), months: n(b.bt?.months || BT0.months, 1, 120), every: n(b.bt?.every || 1, 1, 24), start: DAY.test(b.bt?.start) ? b.bt.start : day, at: v.bt?.at || day }, bp = n(b.bp || 0, 0, 200), rate = n(b.rate, 1, 1e5), tot = n(b.btot || 0, 0, 1e6); if ([bt.down, bt.months, bt.every, bp, rate, tot].includes(null)) return json({ e: 'amount' }, 400)
    v.bt = bt; v.c = { ...v.c, rate, btot: tot }; v.pr = { ...prOf(v), bp }; const z = profit(v.c, v.pr); if (!z.split) return json({ e: 'nobuild' }, 400); v.c.fee = String(+z.fee.toFixed(5)); const T = z.two.buildSell, L = []
    const M = (await env.DB.prepare("SELECT id,v FROM recs WHERE type='member' AND pid=?").bind(pid).all()).results.map(r => ({ id: r.id, ...JSON.parse(r.v) })), F = (await rows(env, pid, 'flat')).filter(x => x.status === 'sold' && x.mid), G = [{ mid: 0, k: 1, name: '' }]
    for (const m of M) if (P.some(x => x.mid === m.id)) { const mine = F.filter(x => x.mid === m.id); if (mine.length) for (const f of mine) G.push({ mid: m.id, k: 1, flat: String(f.id), name: ', ফ্ল্যাট ' + bnD(f.floor) + f.unit }); else G.push({ mid: m.id, k: +m.share || 1, name: '' }) }
    for (const g of G) { const mine = keep.filter(x => x.mid === g.mid && (x.flat || '') === (g.flat || '')); for (const x of rePlan(Math.round(T * g.k), bt, day, mine)) L.push(['plan', pid, g.mid, x.date, 1, JSON.stringify({ title: x.bn + g.name, amount: String(x.amount), flat: g.flat, k: 'build' })]) }
    w.push(many(env, L)) }
  w.unshift(env.DB.prepare('UPDATE projects SET v=? WHERE id=?').bind(JSON.stringify(v), pid)); await env.DB.batch(w); return ok()
}
const TYPES = { flat: 1, member: 1, plan: 1, pay: 1, cost: 1, progress: 1, notice: 1, poll: 1, review: 1, prop: 1, partner: 1, task: 1, deal: 1, dpay: 1, cash: 1, boost: 1, page: 1, doc: 1, plot: 1, vendor: 1, bill: 1, invest: 1, cap: 1, inv: 1 }
async function admin(env, q, p, m, u) {
  const body = async () => (q.headers.get('content-type') || '').includes('json') ? await q.json().catch(() => ({})) : {}
  const boss = () => env.DB.prepare("SELECT * FROM users WHERE role='owner' ORDER BY id LIMIT 1").first()
  if (p === 'setup' && m === 'POST') {
    if (await limit(env, await who(env, q, 's'), 8, 900)) return json({ e: 'many' }, 429)
    if (await boss()) return json({ e: 'done' }, 409)
    const b = await body(); if (!env.SETUP || !same(String(b.code || '').trim(), env.SETUP)) return json({ e: 'code' }, 403)
    if (String(b.password || '').length < 8) return json({ e: 'short' }, 400)
    const salt = rnd(); await env.DB.prepare("INSERT INTO users(name,role,salt,h) VALUES('admin','owner',?,?)").bind(salt, await hash(b.password, salt)).run(); return enter(env, (await boss()).id, { codes: await codes(env) })
  }
  if (p === 'login' && m === 'POST') {
    if (await limit(env, await who(env, q, 'p'), 8, 900) || await limit(env, 'p:all', 80, 900)) return json({ e: 'many' }, 429)
    const b = await body(), name = cut(b.name, 40).toLowerCase() || 'admin', x = await env.DB.prepare('SELECT * FROM users WHERE name=?').bind(name).first(), got = await hash(String(b.password || ''), x?.salt || 'x')
    if (!await boss()) return json({ e: 'setup' }, 409)
    if (!x || !same(got, x.h)) return json({ e: 'wrong' }, 403)
    await env.DB.prepare('DELETE FROM tries WHERE k=?').bind(await who(env, q, 'p')).run(); return enter(env, x.id)
  }
  if (p === 'recover' && m === 'POST') {
    if (await limit(env, await who(env, q, 'r'), 6, 3600) || await limit(env, 'r:all', 40, 3600)) return json({ e: 'many' }, 429)
    const b = await body(), h = await sha('rec:' + String(b.code || '').trim().toUpperCase()), L = await get(env, '_rec') || [], x = await boss(); if (!x || !L.includes(h)) return json({ e: 'code' }, 403)
    if (String(b.password || '').length < 8) return json({ e: 'short' }, 400)
    const salt = rnd(); await env.DB.batch([env.DB.prepare('UPDATE users SET salt=?,h=? WHERE id=?').bind(salt, await hash(b.password, salt), x.id), env.DB.prepare('DELETE FROM sessions'), put(env, '_rec', L.filter(c => c !== h))]); return enter(env, x.id)
  }
  const tok = (q.headers.get('cookie') || '').match(/(?:^|;\s*)vpd_s=([a-f0-9]{64})/)?.[1], th = tok && await sha(tok)
  const me = th && await env.DB.prepare('SELECT u.id,u.name,u.role,u.salt,u.h FROM sessions s JOIN users u ON u.id=s.uid WHERE s.t=? AND s.exp>?').bind(th, now()).first()
  if (!me) return json({ e: 'login', setup: !await boss() }, 401)
  const [what, id] = p.split('/'), own = me.role === 'owner', ok = async (x = {}) => { forget(); return json({ ok: 1, ...x }) }
  // ভাটারা বাসীর কন্ট্রোল প্যানেল: লম্বা মেয়াদের চাবি আর আজকের সারাংশ, শুধু মালিকের জন্য
  if (what === 'panel' && m === 'POST') { if (!own) return json({ e: 'role' }, 403); const b = await body()
    if (b.do === 'link') { const t = rnd(); await env.DB.batch([env.DB.prepare('INSERT INTO sessions(t,exp,uid) VALUES(?,?,?)').bind(await sha(t), now() + 365 * 86400, me.id), env.DB.prepare('DELETE FROM sessions WHERE t=?').bind(th)]); return json({ token: 'vpd_s=' + t }) }
    if (b.do === 'unlink') { await env.DB.prepare('DELETE FROM sessions WHERE t=?').bind(th).run(); return json({ ok: 1 }) }
    const x = await env.DB.prepare("SELECT (SELECT count(*) FROM leads WHERE status='new') a,(SELECT count(*) FROM projects) b").first(); return json({ n: [['নতুন আগ্রহী মানুষ', x.a, 1], ['প্রজেক্ট', x.b]] }) }
  // স্টাফ শুধু আগ্রহী মানুষ, দেখা করার সময় ও নিজের ফোনের ঘণ্টা দেখেন
  const STAFF = { state: 'GET', lead: 'PATCH', logout: 'POST', password: 'POST', push: 'POST', alert: 'GET', file: 'GET', task: 'PATCH' }
  if (!own && STAFF[what] !== m) return json({ e: 'role' }, 403)
  if (what === 'logout' && m === 'POST') { await (id === 'all' ? env.DB.prepare('DELETE FROM sessions WHERE uid=?').bind(me.id) : env.DB.prepare('DELETE FROM sessions WHERE t=?').bind(th)).run(); return json({ ok: 1 }, 200, { 'set-cookie': cookie('', 0) }) }
  if (what === 'password' && m === 'POST') { const b = await body(); if (await limit(env, 'pc:' + me.id, 10, 900)) return json({ e: 'many' }, 429); if (!same(await hash(String(b.old || ''), me.salt), me.h)) return json({ e: 'wrong' }, 403); if (String(b.password || '').length < 8) return json({ e: 'short' }, 400); const salt = rnd(); await env.DB.batch([env.DB.prepare('UPDATE users SET salt=?,h=? WHERE id=?').bind(salt, await hash(b.password, salt), me.id), env.DB.prepare('DELETE FROM sessions WHERE uid=? AND t<>?').bind(me.id, th)]); return json({ ok: 1 }) }
  if (what === 'alert' && m === 'GET') return json(await get(env, '_alert') || {})
  if (what === 'push' && m === 'POST') { if (id === 'key') return json({ key: (await vapid(env)).pub }); if (id === 'test') return json({ n: await ring(env, 'VPD ঘণ্টা কাজ করছে', 'নতুন কেউ আগ্রহ জানালে এভাবেই খবর পাবেন।', 'test') }); const b = await body(); if (!HOSTS.test(b.endpoint || '') || b.endpoint.length > 900) return json({ e: 'push' }, 400); await env.DB.prepare('INSERT INTO pushes VALUES(?,?,?) ON CONFLICT(e) DO UPDATE SET uid=excluded.uid').bind(b.endpoint, me.id, now()).run(); return json({ ok: 1 }) }
  if (what === 'file' && m === 'GET') { const r = /^[a-f0-9]{32}\.(jpg|webp|pdf)$/.test(id || '') && await env.MEDIA.getWithMetadata('priv/' + id, 'arrayBuffer'); return r?.value ? new Response(r.value, { headers: { 'content-type': r.metadata?.t || 'image/jpeg', 'cache-control': 'private, max-age=3600', 'x-content-type-options': 'nosniff' } }) : json({ e: 'none' }, 404) }
  if (what === 'state' && m === 'GET') {
    const d = await load(env, true), since = new Date(Date.now() - 30 * 864e5).toISOString().slice(0, 10)
    const [l, h, r, ps, us, vt, pn] = (await env.DB.batch([env.DB.prepare('SELECT * FROM leads ORDER BY id DESC LIMIT 1000'), env.DB.prepare('SELECT * FROM hits WHERE day>=? ORDER BY day').bind(since), env.DB.prepare('SELECT * FROM recs ORDER BY date DESC,id DESC LIMIT 20000'), env.DB.prepare('SELECT id,at,live,fb,v FROM posts ORDER BY at DESC LIMIT 200'), env.DB.prepare('SELECT id,name,role FROM users ORDER BY id'), env.DB.prepare('SELECT poll,opt,count(*) n FROM votes GROUP BY poll,opt'), env.DB.prepare('SELECT count(*) n FROM pushes WHERE uid=?').bind(me.id)])).map(x => x.results)
    const base = { me: { name: me.name, role: me.role }, day: d.day, leads: l.map(x => ({ ...x, x: JSON.parse(x.x || '{}') })), hits: h, known: AREAS.map(a => [a[1], a[2]]), phones: pn[0].n }
    if (!own) return json({ ...base, tasks: r.filter(x => x.type === 'task').map(x => ({ id: x.id, type: 'task', pid: x.pid, mid: x.mid, date: x.date, ...JSON.parse(x.v) })).filter(x => !x.who || x.who === me.name), props: d.props })
    const fb = await get(env, '_fb')
    return json({ ...base, s: d.s, projects: d.allProjects, guides: d.allGuides, pick: d.pick?.slug, recs: r.map(x => ({ id: x.id, type: x.type, pid: x.pid, mid: x.mid, date: x.date, live: x.live, ...JSON.parse(x.v) })), posts: ps.map(x => ({ id: x.id, at: x.at, live: x.live, fb: x.fb, ...JSON.parse(x.v) })), users: us, votes: vt, fb: fb && { name: fb.name, at: fb.at }, fbok: await get(env, '_fbok'), bak: await get(env, '_bak'), rec: (await get(env, '_rec') || []).length })
  }
  if (what === 'codes' && m === 'POST') { const b = await body(); if (await limit(env, 'cd', 6, 900)) return json({ e: 'many' }, 429); if (!same(await hash(String(b.password || ''), me.salt), me.h)) return json({ e: 'wrong' }, 403); return json({ codes: await codes(env) }) }
  if (what === 'user') {
    if (m === 'DELETE') { await env.DB.batch([env.DB.prepare("DELETE FROM sessions WHERE uid IN(SELECT id FROM users WHERE id=? AND role='staff')").bind(+id), env.DB.prepare('DELETE FROM pushes WHERE uid=?').bind(+id), env.DB.prepare("DELETE FROM users WHERE id=? AND role='staff'").bind(+id)]); return json({ ok: 1 }) }
    const b = await body(), name = cut(b.name, 40).toLowerCase(); if (!/^[a-z0-9._-]{3,40}$/.test(name)) return json({ e: 'uname' }, 400); if (String(b.password || '').length < 8) return json({ e: 'short' }, 400)
    if (await env.DB.prepare('SELECT 1 FROM users WHERE name=?').bind(name).first()) return json({ e: 'taken' }, 409)
    const salt = rnd(); await env.DB.prepare("INSERT INTO users(name,role,salt,h) VALUES(?,'staff',?,?)").bind(name, salt, await hash(b.password, salt)).run(); return json({ ok: 1 })
  }
  if (what === 'fb' && m === 'POST') {
    if (id === 'off') { await env.DB.prepare("DELETE FROM settings WHERE k IN('_fb','_fbok')").run(); return ok() }
    if (id === 'now') return ok(await sync(env))
    if (id === 'post') { const b = await body(), text = cut(b.text, 6000); if (!text) return json({ e: 'name' }, 400); if (await limit(env, 'fbpost', 20, 3600)) return json({ e: 'many' }, 429); try { return json({ ok: 1, ...await publish(env, u.origin, { text, link: /^\/[\w\/?=&-]*$/.test(b.link || '') ? b.link : '', imgs: (Array.isArray(b.imgs) ? b.imgs : []).filter(x => /^\/media\/[\w.-]+$/.test(x)).slice(0, 8) }) }) } catch (e) { return json({ e: e.off ? 'fboff' : [10, 200, 3].includes(e.fb) ? 'fbperm' : 'fb', why: String(e.message).slice(0, 220) }, 400) } }
    const b = await body(); if (!/^\d{6,25}$/.test(b.app || '') || !/^[a-f0-9]{16,64}$/i.test(b.secret || '') || String(b.token || '').length < 40) return json({ e: 'fbform' }, 400)
    try { const r = await connect(env, b.app, b.secret, String(b.token).trim(), b.page); return r.pages ? json({ pages: r.pages }) : ok({ ...r, ...await sync(env) }) } catch (e) { return json({ e: 'fb', why: String(e.message).slice(0, 220) }, 400) }
  }
  if (what === 'post') {
    if (m === 'DELETE') { await env.DB.prepare('DELETE FROM posts WHERE id=? AND fb=0').bind(id).run(); return ok() }
    const b = await body(), bn = cut(b.bn, 6000); if (!bn) return json({ e: 'name' }, 400)
    const img = /^\/media\/[\w.-]+$/.test(b.img || '') ? b.img : '', link = /^https:\/\/[^\s"<>]+$/.test(b.link || '') ? cut(b.link, 300) : '', a = b.titleBn ? plain(bn) : await read(env, bn)
    const v = { ...a, bn, titleBn: cut(b.titleBn, 140) || a.titleBn, titleEn: cut(b.titleEn, 140) || a.titleEn, en: cut(b.en, 6000) || a.en, tag: ['project', 'land', 'guide', 'offer', 'news', 'question'].includes(b.tag) ? b.tag : a.tag, img, link }
    if (id) await env.DB.prepare('UPDATE posts SET v=?,live=? WHERE id=?').bind(JSON.stringify(v), b.live ? 1 : 0, id).run(); else await env.DB.prepare("INSERT INTO posts(id,at,live,fb,raw,v) VALUES(?,?,?,0,'',?)").bind('o' + rnd(6), new Date().toISOString(), b.live ? 1 : 0, JSON.stringify(v)).run()
    return ok()
  }
  if (what === 'rec') {
    if (m === 'DELETE') { await env.DB.batch([env.DB.prepare('DELETE FROM recs WHERE id=?').bind(+id), env.DB.prepare("DELETE FROM recs WHERE mid=? AND type IN('dpay','task','bill','cap','plan','inv')").bind(+id), env.DB.prepare("UPDATE recs SET mid=0,v=json_set(v,'$.status','free') WHERE mid=? AND type='flat'").bind(+id), env.DB.prepare('DELETE FROM votes WHERE poll=?1 OR mid=?1').bind(+id), env.DB.prepare('DELETE FROM mpins WHERE mid=?').bind(+id), env.DB.prepare('DELETE FROM msess WHERE mid=?').bind(+id)]); return ok() }
    const b = await body(), c = await clean(env, b, id); if (c.e) return json({ e: c.e }, c.e === 'phone2' || c.e === 'slug2' ? 409 : 400); const row = c.row; let nid = +id
    if (id) await env.DB.prepare('UPDATE recs SET pid=?,mid=?,date=?,live=?,v=? WHERE id=? AND type=?').bind(...row, +id, b.type).run()
    else nid = (await env.DB.prepare('INSERT INTO recs(pid,mid,date,live,v,type) VALUES(?,?,?,?,?,?) RETURNING id').bind(...row, b.type).first()).id
    return ok({ id: nid })
  }
  if (what === 'book' && m === 'POST') return book(env, await body(), ok)
  if (what === 'unbook' && m === 'POST') return unbook(env, await body(), ok)
  if (what === 'build' && m === 'POST') return build(env, await body(), ok)
  if (what === 'bulk' && m === 'POST') { // একসঙ্গে অনেক ফ্ল্যাট, কিস্তি বা কাজ
    const b = await body(), L = (Array.isArray(b.items) ? b.items : []).slice(0, 300), w = [], N1 = []; if (!L.length || L.some(x => !['flat', 'plan', 'task', 'inv'].includes(x.type))) return json({ e: 'bad' }, 400)
    for (const x of L) { const c = await clean(env, x); if (c.e) return json({ e: c.e }, 400); N1.push([x.type, ...c.row]) } w.push(many(env, N1))
    if (b.replace === 'plan' && +b.pid) w.unshift(env.DB.prepare("DELETE FROM recs WHERE type='plan' AND mid=0 AND coalesce(json_extract(v,'$.k'),'')<>'build' AND pid=?").bind(+b.pid))
    await env.DB.batch(w); return ok({ n: L.length })
  }
  if (what === 'task' && m === 'PATCH') { // কাজ শেষ; বারবারের কাজ হলে পরের তারিখে যায়
    const r = await env.DB.prepare("SELECT * FROM recs WHERE id=? AND type='task'").bind(+id).first(); if (!r) return json({ e: 'none' }, 404); const v = JSON.parse(r.v), b = await body(); if (!own && v.who && v.who !== me.name) return json({ e: 'role' }, 403)
    let d = r.date; if (b.date && DAY.test(b.date)) d = b.date; else if (b.done && ['d', 'w', 'm'].includes(v.rep)) { d = nextDate(r.date, v.rep, today()); v.last = today() } else { v.done = b.done ? '1' : ''; v.doneAt = b.done ? today() : ''; v.by = b.done ? me.name : '' }
    await env.DB.prepare('UPDATE recs SET date=?,v=? WHERE id=?').bind(d, JSON.stringify(v), +id).run(); return json({ ok: 1, date: d, done: v.done || '' })
  }
  if (what === 'file' && m === 'POST') { // অফিসের গোপন কাগজ: ছবি বা PDF
    const t = q.headers.get('content-type'), a = t === 'application/pdf' && +(q.headers.get('content-length') || 0) < 1e7 ? await q.arrayBuffer() : null, pdf = a && a.byteLength < 1e7 && String.fromCharCode(...new Uint8Array(a).slice(0, 5)) === '%PDF-', i = pdf ? { a, t, x: 'pdf' } : t !== 'application/pdf' && await image(q, 3e6); if (!i) return json({ e: 'file' }, 400)
    const k = rnd(16) + '.' + i.x; await env.MEDIA.put('priv/' + k, i.a, { metadata: { t: i.t } }); return json({ id: k })
  }
  if (what === 'file' && m === 'DELETE') { if (/^[a-f0-9]{32}\.(jpg|webp|pdf)$/.test(id || '')) await env.MEDIA.delete('priv/' + id); return json({ ok: 1 }) }
  if (what === 'pin' && m === 'POST') { // মালিকের নতুন পিন: একবারই দেখা যায়
    if (!await env.DB.prepare("SELECT 1 FROM recs WHERE id=? AND type='member'").bind(+id).first()) return json({ e: 'none' }, 404)
    const pin = String(crypto.getRandomValues(new Uint32Array(1))[0] % 9e5 + 1e5), salt = rnd(); await env.DB.batch([env.DB.prepare('INSERT INTO mpins VALUES(?1,?2,?3) ON CONFLICT(mid) DO UPDATE SET salt=?2,h=?3').bind(+id, salt, await hash(pin, salt)), env.DB.prepare('DELETE FROM msess WHERE mid=?').bind(+id)]); return json({ pin })
  }
  if (what === 'backup' && m === 'GET') return new Response(JSON.stringify(await backup(env)), { headers: { 'content-type': 'application/json', 'content-disposition': `attachment; filename="vpd-backup-${today()}.json"`, 'cache-control': 'no-store' } })
  if (what === 'settings' && m === 'PUT') {
    const b = await body(), L = { phone: 11, addressBn: 120, addressEn: 120, facebook: 200, heroBn: 90, heroEn: 90, subBn: 220, subEn: 220, noticeBn: 160, noticeEn: 160, areas: 900, pixel: 20, gsc: 100, bing: 100, play: 200, aboutBn: 1500, aboutEn: 1500, ownerBn: 80, ownerEn: 80, roleBn: 80, roleEn: 80, ownerImg: 80, officeImg: 80, license: 80, hoursBn: 100, hoursEn: 100, map: 200, payto: 400 }, w = []
    for (const k in L) if (k in b) { const v = String(b[k] ?? '').trim().slice(0, L[k])
      if (k === 'phone' && !/^01[3-9]\d{8}$/.test(bnNum(v))) return json({ e: 'phone' }, 400)
      if ((k === 'facebook' || k === 'play') && v && !/^https:\/\/[^\s"<>]+$/.test(v)) return json({ e: k }, 400)
      if (k === 'pixel' && v && !/^\d{8,20}$/.test(v)) return json({ e: 'pixel' }, 400)
      if ((k === 'gsc' || k === 'bing') && v && !/^[\w-]+$/.test(v)) return json({ e: k }, 400)
      if ((k === 'ownerImg' || k === 'officeImg') && v && !/^\/media\/[\w.-]+$/.test(v)) return json({ e: 'img' }, 400)
      w.push(put(env, k, k === 'phone' ? bnNum(v) : v)) }
    for (const k of ['daily', 'fbAuto', 'visits']) if (k in b) w.push(put(env, k, !!b[k]))
    if (w.length) await env.DB.batch(w); return ok()
  }
  if (what === 'see' && m === 'POST') { // ৩ডি বানানোর সময় ছবি বা এলোমেলো লেখা পড়া
    if (await limit(env, 'see', 60, 3600)) return json({ e: 'many' }, 429); const b = await body(); return json({ r: /^\/media\/[\w.-]+$/.test(b.src || '') ? await seePic(env, b.src) : cut(b.text, 3000) ? await tidy(env, cut(b.text, 3000)) : null })
  }
  if (what === 'project') {
    if (m === 'DELETE') { await env.DB.batch([env.DB.prepare('DELETE FROM projects WHERE id=?').bind(+id), env.DB.prepare("DELETE FROM recs WHERE type='task' AND pid=?").bind(+id)]); return ok() }
    const b = await body(), v = {}; for (const [k, n] of Object.entries({ nameBn: 80, nameEn: 80, areaBn: 60, areaEn: 60, sizeBn: 60, sizeEn: 60, priceBn: 80, priceEn: 80, left: 10, textBn: 600, textEn: 600, img: 80 })) v[k] = cut(b[k], n)
    const sub = (o, K, n = 20) => { const r = {}; for (const k of K) if (o && o[k] !== undefined && o[k] !== '') r[k] = cut(o[k], n); return r }
    v.c = sub(b.c, COSTK); if (b.c?.ex && typeof b.c.ex === 'object') { v.c.ex = {}; for (const k in XTRA) if (Object.hasOwn(b.c.ex, k)) v.c.ex[k] = bnNum(cut(b.c.ex[k], 12)).replace(/[^\d.]/g, '') || '0' } if (b.c?.exo) v.c.exo = cut(b.c.exo, 1200).split('\n').slice(0, 20).map(l => { const [a, z] = l.split('|'); return cut(a, 60).trim() + '|' + (bnNum(z || '').replace(/[^\d.]/g, '') || '0') }).filter(l => l[0] !== '|').join('\n'); v.sched = sub(b.sched, Object.keys(PAY0)); v.b = sub(b.b, ['floors', 'units', 'col', 'ground', 'roof', 'lifts']); for (const k of ['floors', 'units', 'lifts']) if (v.b[k] !== undefined) v.b[k] = String(parseInt(bnNum(v.b[k])) || ''); v.b.roof = roofs(b.b?.roof).join(','); if (v.b.col && !LOOK.col[v.b.col]) v.b.col = ''; for (const k of ['showCost', 'showPay', 'showB', 'onlyPrice']) v[k] = !!b[k]; if (b.pr) { v.pr = sub(b.pr, Object.keys(PR0)); if (!['two', 'pct', 'tk', 'psf', 'sum'].includes(v.pr.mode)) v.pr.mode = 'two' }; if (b.bt) { v.bt = sub(b.bt, ['way', 'down', 'months', 'every', 'start', 'at']); if (!DAY.test(v.bt.at || '')) delete v.bt } if (v.pr) v.c.fee = String(+profit(v.c, prOf(v)).fee.toFixed(5)); v.featBn = cut(b.featBn, 800); v.featEn = cut(b.featEn, 800); v.stage = cut(b.stage, 20); v.memo = cut(b.memo, 2000); v.terms = cut(b.terms, 3000); v.plot = +b.plot || 0
    if (b.d3) { const q = v.d3 = sub(b.d3, Object.keys(KEYS), 700); for (const k in KEYS) if (q[k]) q[k] = k === 'rooms' ? q[k].split('\n').filter(l => /^[a-z]+ [\d.]{1,5}x[\d.]{1,5}$/.test(l)).slice(0, 16).join('\n') : cut(['w', 'l', 'road', 'roadB', 'roadL', 'roadR', 'beds', 'baths', 'balc'].includes(k) ? bnNum(q[k]).replace(/[^\d.]/g, '') : q[k], KEYS[k]); if (q.map && !/^-?\d{1,2}\.\d+,\s*-?\d{1,3}\.\d+$/.test(q.map)) q.map = ''
      q.imgs = (Array.isArray(b.d3.imgs) ? b.d3.imgs : []).filter(x => IMG[x?.k] && /^\/media\/[\w.-]+$/.test(x.src || '')).slice(0, 12).map(x => ({ k: x.k, src: x.src })); if (/^\d{2,3},\d{2,3}(;\d{1,3},\d{1,3},\d{1,3},\d{1,3}){4,420}$/.test(b.d3.walls || '')) { q.walls = b.d3.walls; q.crop = /^[\d.,]{7,40}$/.test(b.d3.crop || '') ? b.d3.crop : '' } }
    v.sty = sub(b.sty, ['glass', 'green', 'classic', 'std'], 8); v.show3 = !!b.show3; v.src = cut(b.src, 3000)
    v.docs = (Array.isArray(b.docs) ? b.docs : []).map(Number).filter(n => n >= 0 && n < DOCS.length); v.docsDate = /^\d{4}-\d\d-\d\d$/.test(b.docsDate) ? b.docsDate : ''; if (!v.nameBn) return json({ e: 'name' }, 400); if (v.img && !/^\/media\/[\w.-]+$/.test(v.img)) v.img = ''
    if (id) await env.DB.prepare('UPDATE projects SET v=?,live=?,sort=? WHERE id=?').bind(JSON.stringify(v), b.live ? 1 : 0, +b.sort || 0, +id).run()
    else await env.DB.prepare('INSERT INTO projects(v,live,sort) VALUES(?,?,?)').bind(JSON.stringify(v), b.live ? 1 : 0, +b.sort || 0).run()
    return ok({ id: +id || (await env.DB.prepare('SELECT max(id) n FROM projects').first()).n })
  }
  if (what === 'guide') {
    if (!/^[a-z0-9-]{3,70}$/.test(id || '')) return json({ e: 'slug' }, 400)
    if (m === 'DELETE') { await env.DB.prepare('DELETE FROM guides WHERE slug=?').bind(id).run(); return ok() }
    const b = await body(), side = g => g && ({ t: cut(g.t, 140), d: cut(g.d, 260), s: (g.s || []).slice(0, 12).map(x => [cut(x[0], 120), cut(x[1], 1600)]).filter(x => x[0] || x[1]) })
    const v = { bn: side(b.bn), en: side(b.en) }; if (!v.bn?.t || !v.bn.s.length) return json({ e: 'name' }, 400); if (!v.en?.t || !v.en.s.length) v.en = null
    await env.DB.prepare('INSERT INTO guides VALUES(?1,?2,?3,?4) ON CONFLICT(slug) DO UPDATE SET v=?2,date=?3,hidden=?4').bind(id, JSON.stringify(v), /^\d{4}-\d\d-\d\d$/.test(b.date) ? b.date : today(), b.hidden ? 1 : 0).run(); return ok()
  }
  if (what === 'lead') {
    if (m === 'DELETE') { const r = await env.DB.prepare('SELECT files FROM leads WHERE id=?').bind(+id).first(); for (const k of (r?.files || '').split(',').filter(Boolean)) await env.MEDIA.delete('priv/' + k); await env.DB.prepare('DELETE FROM leads WHERE id=?').bind(+id).run() }
    else if (m === 'POST') { const b = await body(), name = cut(b.name, 60), ph = phoneOf(b.phone || ''); if (!name) return json({ e: 'title' }, 400); if (!ph) return json({ e: 'phone' }, 400); const K = ['flat', 'jomi', 'visit', 'sell', 'want'], kind = K.includes(b.kind) ? b.kind : 'want', v = [kind, name, ph, cut(b.area, 200), cut(b.size, 60), cut(b.road, 60), cut(b.more, 400), JSON.stringify(needs(b.x || {})), DAY.test(b.due) ? b.due : '']
      if (id) await env.DB.prepare('UPDATE leads SET kind=?,name=?,phone=?,area=?,size=?,road=?,more=?,x=?,due=? WHERE id=?').bind(...v, +id).run(); else await env.DB.prepare("INSERT INTO leads(kind,name,phone,area,size,road,more,x,due,at,lang,src) VALUES(?,?,?,?,?,?,?,?,?,?,'bn',?)").bind(...v, new Date().toISOString(), cut(b.src, 40) || 'নিজে লেখা').run() }
    else { const b = await body(); await env.DB.prepare('UPDATE leads SET status=?,note=?,due=? WHERE id=?').bind(['new', 'talk', 'yes', 'no'].includes(b.status) ? b.status : 'new', cut(b.note, 500), /^\d{4}-\d\d-\d\d$/.test(b.due) ? b.due : '', +id).run() }
    return json({ ok: 1 })
  }
  if (what === 'media' && m === 'POST') { const i = await image(q, 3e6); if (!i) return json({ e: 'img' }, 400); const k = rnd(10) + '.' + i.x; await env.MEDIA.put(k, i.a, { metadata: { t: i.t } }); return json({ src: '/media/' + k }) }
  return json({ e: 'none' }, 404)
}

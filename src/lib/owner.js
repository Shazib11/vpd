import { json, sha } from './store.js'
import { profit, prOf } from './biz.js'
import { now, phoneOf, rnd, same, hash, limit, who } from './util.js'
const cookie = (t, age) => `vpd_m=${t}; Path=/api/malik; HttpOnly; Secure; SameSite=Strict; Max-Age=${age}`
/** শেয়ার মালিকের নিজের পাতা: নিজের কিস্তি আর প্রজেক্টের খোলা হিসাব; অন্য মালিকের নাম বা টাকা যায় না */
export async function owner(env, q, p, m) {
  const body = async () => (q.headers.get('content-type') || '').includes('json') ? await q.json().catch(() => ({})) : {}
  if (p === 'login' && m === 'POST') {
    const b = await body(), ph = phoneOf(b.phone || ''); if (!ph) return json({ e: 'phone' }, 400)
    if (await limit(env, await who(env, q, 'm'), 10, 900) || await limit(env, 'm:' + await sha(ph), 8, 900)) return json({ e: 'many' }, 429)
    const L = (await env.DB.prepare("SELECT id,v FROM recs WHERE type='member' AND live=1").all()).results, x = L.find(r => JSON.parse(r.v).phone === ph), k = x && await env.DB.prepare('SELECT * FROM mpins WHERE mid=?').bind(x.id).first(), got = await hash(String(b.pin || '').trim(), k?.salt || 'x')
    if (!k || !same(got, k.h)) return json({ e: 'wrong' }, 403)
    const t = rnd(); await env.DB.batch([env.DB.prepare('INSERT INTO msess VALUES(?,?,?)').bind(await sha(t), now() + 60 * 86400, x.id), env.DB.prepare('DELETE FROM tries WHERE k=?').bind('m:' + await sha(ph))]); return json({ ok: 1, token: b.app ? t : undefined }, 200, { 'set-cookie': cookie(t, 60 * 86400) })
  }
  const tok = (q.headers.get('cookie') || '').match(/(?:^|;\s*)vpd_m=([a-f0-9]{64})/)?.[1] || (q.headers.get('authorization') || '').match(/^Bearer ([a-f0-9]{64})$/)?.[1], th = tok && await sha(tok)
  const s = th && await env.DB.prepare("SELECT r.id,r.pid,r.v FROM msess s JOIN recs r ON r.id=s.mid WHERE s.t=? AND s.exp>? AND r.live=1 AND r.type='member'").bind(th, now()).first(); if (!s) return json({ e: 'login' }, 401)
  if (p === 'logout' && m === 'POST') { await env.DB.prepare('DELETE FROM msess WHERE t=?').bind(th).run(); return json({ ok: 1 }, 200, { 'set-cookie': cookie('', 0) }) }
  if (p === 'pin' && m === 'POST') { const b = await body(); if (await limit(env, 'mp:' + s.id, 8, 900)) return json({ e: 'many' }, 429); const k = await env.DB.prepare('SELECT * FROM mpins WHERE mid=?').bind(s.id).first(); if (!same(await hash(String(b.old || ''), k.salt), k.h)) return json({ e: 'wrong' }, 403); if (String(b.pin || '').length < 6) return json({ e: 'short' }, 400); const salt = rnd(); await env.DB.batch([env.DB.prepare('UPDATE mpins SET salt=?,h=? WHERE mid=?').bind(salt, await hash(String(b.pin), salt), s.id), env.DB.prepare('DELETE FROM msess WHERE mid=? AND t<>?').bind(s.id, th)]); return json({ ok: 1 }) }
  if (p === 'vote' && m === 'POST') { const b = await body(), r = await env.DB.prepare("SELECT v FROM recs WHERE id=? AND type='poll' AND pid=? AND live=1").bind(+b.poll, s.pid).first(); if (!r) return json({ e: 'none' }, 404); const v = JSON.parse(r.v), n = (v.opts || '').split('\n').filter(Boolean).length, day = new Date(Date.now() + 6 * 3600e3).toISOString().slice(0, 10); if (v.end && v.end < day) return json({ e: 'closed' }, 409); const o = +b.opt; if (!Number.isInteger(o) || o < 0 || o >= n) return json({ e: 'bad' }, 400); await env.DB.prepare('INSERT INTO votes VALUES(?1,?2,?3) ON CONFLICT(poll,mid) DO UPDATE SET opt=?3').bind(+b.poll, s.id, o).run(); return json({ ok: 1 }) }
  if (p === 'state' && m === 'GET') {
    const [r, pr, vt, mine] = (await env.DB.batch([env.DB.prepare("SELECT * FROM recs WHERE live=1 AND ((pid=?1 AND type IN('cost','progress','notice','poll')) OR (type='plan' AND pid=?1 AND mid IN(0,?2)) OR (type IN('pay','inv') AND mid=?2) OR (type='flat' AND mid=?2)) ORDER BY date DESC,id DESC LIMIT 2000").bind(s.pid, s.id), env.DB.prepare('SELECT v FROM projects WHERE id=?').bind(s.pid), env.DB.prepare('SELECT v.poll,v.opt,count(*) n FROM votes v JOIN recs r ON r.id=v.poll WHERE r.pid=? GROUP BY v.poll,v.opt').bind(s.pid), env.DB.prepare('SELECT poll,opt FROM votes WHERE mid=?').bind(s.id)])).map(x => x.results), me = JSON.parse(s.v)
    const by = {}; for (const x of r) { const v = JSON.parse(x.v); if (x.type === 'cost' && (v.cat === 'land' || v.cat === 'reg')) continue; (by[x.type] ||= []).push(x.type === 'cost' ? { id: x.id, date: x.date, title: v.title, amount: v.amount } : x.type === 'flat' ? { id: x.id, date: x.date, floor: v.floor, unit: v.unit, size: v.size, price: v.price, status: v.status } : { id: x.id, date: x.date, mid: x.mid, ...v }) } for (const x of by.pay || []) { delete x.memo; delete x.by }
    // নিজের আলাদা কিস্তি থাকলে শুধু সেটি যায়; সাইট ও অ্যাপ শেয়ার দিয়ে গুণ করে, তাই আগে ভাগ করা হয়
    if (by.plan) { const own = by.plan.filter(x => x.mid), k = +me.share || 1; by.plan = (own.length ? own.map(x => ({ ...x, amount: String(+x.amount / k) })) : by.plan).map(({ mid, flat, ...x }) => x) }
    const P = pr[0] ? JSON.parse(pr[0].v) : {}; const z = P.c && P.showCost ? profit(P.c, prOf(P)) : null; return json({ me: { name: me.name, share: +me.share || 1 }, est: z?.split && !P.bt ? z.two.buildSell : 0, project: [P.nameBn || '', P.nameEn || ''], ...by, votes: vt, mine })
  }
  return json({ e: 'none' }, 404)
}

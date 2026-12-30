import { today, forget } from './store.js'
import { get, put, now } from './util.js'
import { ring } from './push.js'
import { sync } from './fb.js'
const TABLES = ['settings', 'projects', 'guides', 'leads', 'hits', 'users', 'recs', 'votes', 'mpins', 'posts']
export async function backup(env) { const o = { at: new Date().toISOString() }; for (const t of TABLES) o[t] = (await env.DB.prepare(`SELECT * FROM ${t}`).all()).results; return o }
/** Cloudflare প্রতি ৩০ মিনিটে ডাকে; কোনো মানুষ বা Claude লাগে না */
export async function cron(env) {
  const day = today(), hour = new Date(Date.now() + 6 * 3600e3).getUTCHours(), out = {}
  out.fb = await sync(env); if (out.fb.new || out.fb.changed || out.fb.gone) forget()
  if (out.fb.err && (await get(env, '_fbwarn')) !== day) { await put(env, '_fbwarn', day).run(); await ring(env, 'ফেসবুক সংযোগে সমস্যা', 'অ্যাডমিন প্যানেলে ফেসবুক অংশ দেখুন।', 'fb') }
  if (hour >= 9 && (await get(env, '_due')) !== day) { await put(env, '_due', day).run()
    const one = async (q, ...a) => (await env.DB.prepare(q).bind(...a).first()).n, soon = new Date(Date.parse(day) + 7 * 864e5).toISOString().slice(0, 10)
    const n = await one("SELECT count(*) n FROM leads WHERE due<>'' AND due<=? AND status<>'no'", day), v = await one('SELECT count(*) n FROM leads WHERE slot LIKE ?', day + '%'), k = await one("SELECT count(*) n FROM recs WHERE type='task' AND date<=? AND coalesce(json_extract(v,'$.done'),'')<>'1'", day), f = await one("SELECT count(*) n FROM leads WHERE status='new'"), p = await one("SELECT count(DISTINCT pid) n FROM recs WHERE type='plan' AND live=1 AND date>=? AND date<=?", day, soon)
    const h = await one("SELECT count(*) n FROM recs WHERE type='flat' AND json_extract(v,'$.status')='hold' AND coalesce(json_extract(v,'$.till'),'')<>'' AND json_extract(v,'$.till')<=?", day), j = await one("SELECT count(*) n FROM recs WHERE type='plot' AND coalesce(json_extract(v,'$.due'),'')<>'' AND json_extract(v,'$.due')<=? AND json_extract(v,'$.stage') NOT IN('x','got')", day)
    const b = d => String(d).replace(/\d/g, x => '০১২৩৪৫৬৭৮৯'[x]), t = [k && b(k) + 'টি কাজ', f && b(f) + ' জন নতুন আগ্রহী', n && b(n) + ' জনকে আবার কল', v && b(v) + 'টি দেখা করার সময়', p && 'এই সপ্তাহে কিস্তির তারিখ আছে', h && b(h) + 'টি ফ্ল্যাট ধরে রাখার সময় শেষ', j && b(j) + 'টি জমির খোঁজ নেওয়ার কথা'].filter(Boolean); if (t.length) await ring(env, 'আজ যা করতে হবে', t.join(', '), 'due') }
  if ((await get(env, '_bak')) !== day) { await env.MEDIA.put('backup/' + day, JSON.stringify(await backup(env)), { expirationTtl: 15 * 86400 }); await put(env, '_bak', day).run(); out.backup = day }
  await env.DB.batch([env.DB.prepare('DELETE FROM tries WHERE exp<?').bind(now()), env.DB.prepare('DELETE FROM sessions WHERE exp<?').bind(now()), env.DB.prepare('DELETE FROM msess WHERE exp<?').bind(now())])
  return out
}

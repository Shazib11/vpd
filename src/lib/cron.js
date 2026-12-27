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
    const n = (await env.DB.prepare("SELECT count(*) n FROM leads WHERE due<>'' AND due<=? AND status<>'no'").bind(day).first()).n, v = (await env.DB.prepare('SELECT count(*) n FROM leads WHERE slot LIKE ?').bind(day + '%').first()).n
    const b = d => String(d).replace(/\d/g, x => '০১২৩৪৫৬৭৮৯'[x]); if (n || v) await ring(env, 'আজকের কাজ', [n && b(n) + ' জনকে যোগাযোগ করার কথা', v && b(v) + 'টি দেখা করার সময়'].filter(Boolean).join(', '), 'due') }
  if ((await get(env, '_bak')) !== day) { await env.MEDIA.put('backup/' + day, JSON.stringify(await backup(env)), { expirationTtl: 15 * 86400 }); await put(env, '_bak', day).run(); out.backup = day }
  await env.DB.batch([env.DB.prepare('DELETE FROM tries WHERE exp<?').bind(now()), env.DB.prepare('DELETE FROM sessions WHERE exp<?').bind(now()), env.DB.prepare('DELETE FROM msess WHERE exp<?').bind(now())])
  return out
}

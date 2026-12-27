import { sha, hex } from './store.js'
export const now = () => Math.floor(Date.now() / 1000)
export const cut = (v, n) => String(v ?? '').replace(/[\u0000-\u0008\u000b-\u001f]/g, '').trim().slice(0, n)
export const bnNum = s => String(s ?? '').replace(/[০-৯]/g, d => '০১২৩৪৫৬৭৮৯'.indexOf(d))
export const phoneOf = s => { const p = bnNum(s).replace(/\D/g, '').replace(/^88/, ''); return /^01[3-9]\d{8}$/.test(p) ? p : null }
export const rnd = (n = 32) => hex(crypto.getRandomValues(new Uint8Array(n)))
export const same = (a, b) => { if (a.length !== b.length) return false; let d = 0; for (let i = 0; i < a.length; i++) d |= a.charCodeAt(i) ^ b.charCodeAt(i); return d === 0 }
export async function hash(pw, salt) {
  const k = await crypto.subtle.importKey('raw', new TextEncoder().encode(pw), 'PBKDF2', false, ['deriveBits'])
  return hex(await crypto.subtle.deriveBits({ name: 'PBKDF2', hash: 'SHA-256', salt: new TextEncoder().encode(salt), iterations: 100000 }, k, 256))
}
/** একই জায়গা থেকে বারবার চেষ্টা আটকায় */
export async function limit(env, k, max, secs) {
  const r = await env.DB.prepare('INSERT INTO tries(k,n,exp) VALUES(?1,1,?2) ON CONFLICT(k) DO UPDATE SET n=CASE WHEN exp<?3 THEN 1 ELSE n+1 END, exp=CASE WHEN exp<?3 THEN ?2 ELSE exp END RETURNING n').bind(k, now() + secs, now()).first()
  return r.n > max
}
export const who = async (env, req, what) => what + ':' + (await sha((env.SETUP || 'x') + (req.headers.get('cf-connecting-ip') || ''))).slice(0, 24)
export const get = async (env, k) => { const r = await env.DB.prepare('SELECT v FROM settings WHERE k=?').bind(k).first(); return r ? JSON.parse(r.v) : null }
export const put = (env, k, v) => env.DB.prepare('INSERT INTO settings(k,v) VALUES(?1,?2) ON CONFLICT(k) DO UPDATE SET v=?2').bind(k, JSON.stringify(v))
// গোপন টোকেন ডেটাবেসে তালা দিয়ে রাখা
const b64 = b => btoa(String.fromCharCode(...new Uint8Array(b))), un = s => Uint8Array.from(atob(s), c => c.charCodeAt(0))
const key = async env => crypto.subtle.importKey('raw', await crypto.subtle.digest('SHA-256', new TextEncoder().encode('vpd:' + env.KEY)), 'AES-GCM', false, ['encrypt', 'decrypt'])
export async function lock(env, t) { if (!env.KEY) throw Error('KEY'); const iv = crypto.getRandomValues(new Uint8Array(12)); return b64(iv) + '.' + b64(await crypto.subtle.encrypt({ name: 'AES-GCM', iv }, await key(env), new TextEncoder().encode(t))) }
export async function unlock(env, s) { const [a, b] = s.split('.'); return new TextDecoder().decode(await crypto.subtle.decrypt({ name: 'AES-GCM', iv: un(a) }, await key(env), un(b))) }
export async function image(q, max) { // ধরন মাথার বাইট দেখে মেলানো
  const t = q.headers.get('content-type'), x = { 'image/webp': 'webp', 'image/jpeg': 'jpg' }[t]; if (!x || +(q.headers.get('content-length') || 0) > max) return null
  const a = await q.arrayBuffer(); if (a.byteLength > max || a.byteLength < 100) return null
  const b = new Uint8Array(a), ok = x === 'jpg' ? b[0] === 255 && b[1] === 216 : String.fromCharCode(...b.slice(8, 12)) === 'WEBP'
  return ok ? { a, t, x } : null
}

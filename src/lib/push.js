import { get, put, now } from './util.js'
const u = b => btoa(String.fromCharCode(...new Uint8Array(b))).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, ''), us = s => u(new TextEncoder().encode(s))
export const HOSTS = /^https:\/\/([\w-]+\.)*(googleapis\.com|push\.services\.mozilla\.com|push\.apple\.com|notify\.windows\.com)\//
export async function vapid(env) {
  let v = await get(env, '_vapid'); if (v) return v
  const k = await crypto.subtle.generateKey({ name: 'ECDSA', namedCurve: 'P-256' }, true, ['sign', 'verify'])
  v = { pub: u(await crypto.subtle.exportKey('raw', k.publicKey)), jwk: await crypto.subtle.exportKey('jwk', k.privateKey) }
  await env.DB.prepare('INSERT OR IGNORE INTO settings(k,v) VALUES(?,?)').bind('_vapid', JSON.stringify(v)).run(); return get(env, '_vapid')
}
/** ফোনে ঘণ্টা বাজায়। বার্তায় কারও নাম বা নম্বর যায় না, ফোন নিজে লগইন দিয়ে এনে দেখায় */
export async function ring(env, title, body, tag) {
  await put(env, '_alert', { title, body, tag, at: now() }).run()
  const L = (await env.DB.prepare('SELECT e FROM pushes').all()).results; if (!L.length) return 0
  const v = await vapid(env), key = await crypto.subtle.importKey('jwk', v.jwk, { name: 'ECDSA', namedCurve: 'P-256' }, false, ['sign']); let n = 0
  await Promise.all(L.slice(0, 20).map(async ({ e }) => { try {
    const j = us('{"typ":"JWT","alg":"ES256"}') + '.' + us(JSON.stringify({ aud: new URL(e).origin, exp: now() + 43200, sub: 'https://vpdproperties.pages.dev' })), s = await crypto.subtle.sign({ name: 'ECDSA', hash: 'SHA-256' }, key, new TextEncoder().encode(j))
    const r = await fetch(e, { method: 'POST', headers: { authorization: `vapid t=${j}.${u(s)}, k=${v.pub}`, ttl: '86400', urgency: 'high', 'content-length': '0' } })
    if (r.status === 404 || r.status === 410) await env.DB.prepare('DELETE FROM pushes WHERE e=?').bind(e).run(); else if (r.ok) n++
  } catch (x) { console.log('push', x?.message) } })); return n
}

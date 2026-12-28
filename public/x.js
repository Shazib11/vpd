// বাড়তি সুবিধা: ৩৬০ ডিগ্রি ঘোরা, রং বদল, চারপাশ, কিস্তি, PDF, প্রশ্নের উত্তর, মালিকের পাতা
(() => {
const C = window.VPD, EN = C.lang === 'en', T = (b, e) => EN ? e : b, D = '০১২৩৪৫৬৭৮৯', $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)]
const bn = x => EN ? String(x) : String(x).replace(/\d/g, d => D[d]), num = (n, p = 0) => bn(Number(n).toLocaleString('en-IN', { maximumFractionDigits: p })), V = '?' + C.v, calm = matchMedia('(prefers-reduced-motion:reduce)').matches
const tk = n => T('', 'Tk ') + num(Math.round(n)) + T(' টাকা', ''), clamp = (x, a, b) => Math.min(b, Math.max(a, x))
const el = (t, a = {}, ...c) => { const e = document.createElement(t); for (const k in a) k.startsWith('on') ? e.addEventListener(k.slice(2), a[k]) : k in e ? e[k] = a[k] : e.setAttribute(k, a[k]); e.append(...c.flat().filter(x => x != null && x !== false)); return e }
const wa = s => `https://wa.me/88${C.phone}?text=${encodeURIComponent(s)}`
const seen = (e, f, m = '300px') => new IntersectionObserver((E, o) => { if (E[0].isIntersecting) { o.disconnect(); f() } }, { rootMargin: m }).observe(e)
const MB = EN ? ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'] : ['জানুয়ারি', 'ফেব্রুয়ারি', 'মার্চ', 'এপ্রিল', 'মে', 'জুন', 'জুলাই', 'আগস্ট', 'সেপ্টেম্বর', 'অক্টোবর', 'নভেম্বর', 'ডিসেম্বর'], date = s => { const [y, m, d] = s.split('-').map(Number); return `${bn(d)} ${MB[m - 1]} ${bn(y)}` }

/* প্রশ্ন করুন */
const qd = $('.qd'); if (qd) {
  let L = null; const R = $('.qr', qd), I = $('input', qd), norm = s => s.toLowerCase().replace(/[^\p{L}\p{M}\p{N}\s]/gu, ' ').split(/\s+/).filter(w => w.length > 1)
  const STOP = new Set('পাওয়া যাবে যায় পাব পারব চাই লাগবে লাগে দেখব দেখতে নিতে কি কী আমি আমার আপনি কত কেন কোন কোথায় হয় হবে আছে করা করে এই একটি মানে জন্য থেকে get much does should which the is a of to do i in what how can my and for it are you'.split(' ')), SY = { 'লোন': 'ঋণ', 'ব্যাংকঋণ': 'ঋণ', 'দাম': 'খরচ', 'টাকা': 'খরচ', 'কিস্তির': 'কিস্তি', 'কাগজপত্র': 'কাগজ', 'দলিলপত্র': 'দলিল', 'মিউটেশন': 'নামজারি', loan: 'loan', price: 'cost', money: 'cost', documents: 'papers', document: 'papers' }
  const stem = w => { w = SY[w] || w; return w.length > 4 ? w.replace(/(গুলোর|গুলো|দের|ের|টি|টা|ে|র|ing|s)$/u, '') : w }
  const ask = async s => { s = s.trim(); if (!s) return; I.value = s; R.textContent = T('খুঁজছি…', 'Searching…')
    try { L ||= await (await fetch('/api/help.json')).json() } catch { L = [] }
    const W = norm(s).filter(w => !STOP.has(w)).map(stem), o = EN ? 1 : 0
    // তৈরি উত্তরে শব্দ মিললে সেটি আগে, তারপর লেখার ভেতর থেকে; বিরল শব্দের দাম বেশি
    const raw = norm(s), key = L.filter(x => x[5]).map(x => { const K = x[5].split(' '); return [raw.filter(w => K.includes(w) || K.some(k => k.length > 3 && w.startsWith(k))).length, x] }).filter(x => x[0]).sort((a, b) => b[0] - a[0]).slice(0, 1)
    const hits = l => w => l.some(y => y === w || (w.length > 3 && y.startsWith(w)) || (y.length > 3 && w.startsWith(y))), F = L.filter(x => !x[5]), A = F.map(x => [norm(x[o]).map(stem), norm(x[o + 2]).map(stem)]), IDF = W.map(w => Math.log(1 + F.length / (1 + A.filter(q => hits(q[0])(w) || hits(q[1])(w)).length))), full = IDF.reduce((a, b) => a + b, 0) || 1
    const more = F.map((x, i) => { const [a, b] = A[i]; let n = 0; W.forEach((w, k) => { if (hits(a)(w)) n += 1.6 * IDF[k]; else if (hits(b)(w)) n += IDF[k] }); return [n / full, x] }).filter(x => x[0] >= .6).sort((a, b) => b[0] - a[0]), sc = [...key, ...more.filter(x => !key[0] || x[0] >= 1)].slice(0, 3)
    R.replaceChildren(...sc.map(([, x], i) => el('details', { open: !i }, el('summary', {}, x[EN ? 1 : 0]), el('p', {}, x[o ? 3 : 2]), x[4] && el('a', { className: 'more', href: (EN ? '/en' : '') + x[4] }, x[4].startsWith('/guide') ? T('পুরো লেখা পড়ুন', 'Read more') : T('পাতাটি খুলুন', 'Open the page')))),
      el('div', { className: 'qn' }, el('p', {}, sc.length ? T('উত্তর মেলেনি? সরাসরি জিজ্ঞাসা করুন।', 'Not what you needed? Ask us directly.') : T('এর তৈরি উত্তর আমাদের কাছে নেই। সরাসরি জিজ্ঞাসা করুন, মানুষ উত্তর দেবে।', 'We have no ready answer for this. Ask us directly and a person will reply.')), el('a', { className: 'btn solid', href: wa(T('আসসালামু আলাইকুম, আমার প্রশ্ন: ', 'Assalamu alaikum, my question: ') + s) }, T('WhatsApp-এ পাঠান', 'Send on WhatsApp')))) }
  $('.qb').onclick = () => { qd.showModal(); I.focus() }; $('.qx', qd).onclick = () => qd.close(); qd.onclick = e => { if (e.target === qd) qd.close() }
  $('form', qd).onsubmit = e => { e.preventDefault(); ask(I.value) }; $$('.qs button', qd).forEach(b => b.onclick = () => ask(b.textContent))
}

/* ৩৬০ ডিগ্রি ঘর */
const pn = $('.pano'); if (pn) {
  const cv = $('canvas', pn), hs = $('.hs', pn), gl = cv.getContext('webgl', { antialias: false, powerPreference: 'high-performance' }), N = JSON.parse(pn.dataset.names), rad = Math.PI / 180
  // [কোন ঘরে যায়, কোন দিকে (ডিগ্রি), ওপর-নিচ]
  const H = { living: [['dining', -168, -14], ['balcony', -2, -12], ['bed', -139, -14]], dining: [['living', 11.5, -12], ['bed', -52, -14]], bed: [['living', -150, -14]], balcony: [['living', 182, -14]] }, START = { living: 25, dining: -20, bed: 8, balcony: 20 }
  if (innerWidth < innerHeight) START.living = 10
  let yaw = START.living, pit = -4, zoom = 1, vy = 0, vp = 0, cur = 'living', busy = 0, mix = 0, B = null, dirty = 1, on = 1, idle = !calm, W = 1, Hh = 1; const tex = {}
  if (!gl) pn.replaceChildren(el('img', { src: '/img/room-day.webp' + V, alt: '' })); else {
    const sh = (t, s) => { const o = gl.createShader(t); gl.shaderSource(o, s); gl.compileShader(o); return o }, P = gl.createProgram()
    gl.attachShader(P, sh(gl.VERTEX_SHADER, 'attribute vec2 p;varying vec2 q;void main(){q=p;gl_Position=vec4(p,0.,1.);}'))
    gl.attachShader(P, sh(gl.FRAGMENT_SHADER, `precision highp float;varying vec2 q;uniform sampler2D A,B;uniform vec4 v;uniform float m;uniform vec2 z;
vec4 g(sampler2D s,float k){vec3 d=normalize(vec3(q.x*v.z*k,q.y*v.w*k,1.));float c=cos(v.y),n=sin(v.y);d=vec3(d.x,d.y*c+d.z*n,d.z*c-d.y*n);float a=atan(d.x,d.z)+v.x;return texture2D(s,vec2(fract(a/6.2831853+.5),.5-asin(clamp(d.y,-1.,1.))/3.14159265));}
void main(){vec4 a=g(A,z.x);gl_FragColor=m>0.?mix(a,g(B,z.y),m):a;}`)); gl.linkProgram(P); gl.useProgram(P)
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW); const lp = gl.getAttribLocation(P, 'p'); gl.enableVertexAttribArray(lp); gl.vertexAttribPointer(lp, 2, gl.FLOAT, false, 0, 0)
    const U = k => gl.getUniformLocation(P, k), uv = U('v'), um = U('m'), uz = U('z'); gl.uniform1i(U('A'), 0); gl.uniform1i(U('B'), 1)
    const small = innerWidth < 761 || gl.getParameter(gl.MAX_TEXTURE_SIZE) < 3200
    const get = k => tex[k] ||= new Promise((ok, no) => { const i = new Image(); i.onload = () => { const t = gl.createTexture(); gl.activeTexture(gl.TEXTURE2); gl.bindTexture(gl.TEXTURE_2D, t); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, i); for (const [a, b] of [[gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE], [gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR]]) gl.texParameteri(gl.TEXTURE_2D, a, b); ok(t) }; i.onerror = () => { delete tex[k]; no() }; i.src = `/img/360-${k}${small ? '-m' : ''}.webp${V}` })
    const bind = (u, t) => { gl.activeTexture(gl.TEXTURE0 + u); gl.bindTexture(gl.TEXTURE_2D, t) }
    const fov = () => (W > Hh ? 62 : 74) * zoom * rad, spots = () => { hs.replaceChildren(...H[cur].map(([k, y, p]) => { const b = el('button', { type: 'button', onclick: () => go(k, [y, p]) }, el('span', {}, N[k])); b.p = [y, p]; return b })) }
    const size = () => { const d = Math.min(devicePixelRatio || 1, small ? 1.6 : 1.5); W = pn.clientWidth; Hh = pn.clientHeight; cv.width = W * d; cv.height = Hh * d; gl.viewport(0, 0, cv.width, cv.height); dirty = 1 }
    const mark = () => { $$('.rms button', pn).forEach(b => b.setAttribute('aria-pressed', b.dataset.r === cur)); $$('.plan [data-r]').forEach(b => b.classList.toggle('on', b.dataset.r === cur)) }
    const go = async (k, dir) => { if (busy || k === cur) return; busy = 1; idle = 0; pn.classList.add('wait'); let t; try { t = await get(k) } catch { busy = 0; pn.classList.remove('wait'); return } pn.classList.remove('wait'); hs.replaceChildren(); B = t
      const y0 = yaw, p0 = pit; let dy = dir ? ((dir[0] - yaw) % 360 + 540) % 360 - 180 : 0; const t0 = performance.now(), turn = dir && !calm ? 260 + Math.abs(dy) * 4 : 0, fade = calm ? 1 : 900, z0 = zoom
      await new Promise(ok => { const f = n => { const e = n - t0; if (turn) { const s = clamp(e / turn, 0, 1), q = s * s * (3 - 2 * s); yaw = y0 + dy * q; pit = p0 * (1 - q) - 4 * q } const m = clamp((e - turn * .8) / fade, 0, 1); mix = m * m * (3 - 2 * m); if (!dir && m > 0 && m < 1 && mix > .5 && !f.s) f.s = 1; dirty = 1; m < 1 ? requestAnimationFrame(f) : ok() }; requestAnimationFrame(f) })
      if (!dir) { yaw = START[k]; pit = -4 } zoom = z0; mix = 0; cur = k; bind(0, t); B = null; busy = 0; dirty = 1; spots(); mark(); H[k].forEach(x => get(x[0]).catch(() => 0)) }
    const place = () => { const f = fov(), a = W / Hh, ty = Math.tan(f / 2) * (W > Hh ? 1 : 1), cy = Math.cos(pit * rad), sy = Math.sin(pit * rad); for (const b of hs.children) { const y = (b.p[0] - yaw) * rad, p = b.p[1] * rad, X = Math.cos(p) * Math.sin(y), Y = Math.sin(p), Z = Math.cos(p) * Math.cos(y), y2 = Y * cy - Z * sy, z2 = Z * cy + Y * sy, x = X / z2 / (ty * a), v = y2 / z2 / ty, vis = z2 > .05 && Math.abs(x) < 1.1 && Math.abs(v) < 1.1; b.style.visibility = vis ? 'visible' : 'hidden'; b.style.transform = `translate(${(x + 1) / 2 * W}px,${(1 - v) / 2 * Hh}px)` } }
    const draw = () => { requestAnimationFrame(draw); if (!on || document.hidden) return; if (idle && !busy) { yaw += .035; dirty = 1 } if (Math.abs(vy) + Math.abs(vp) > .01 && !drag) { yaw += vy; pit = clamp(pit + vp, -60, 60); vy *= .93; vp *= .93; dirty = 1 } if (!dirty) return; dirty = 0
      const ty = Math.tan(fov() / 2); gl.uniform4f(uv, yaw * rad, pit * rad, ty * W / Hh, ty); if (mix > 0) bind(1, B); gl.uniform1f(um, mix); gl.uniform2f(uz, 1 - mix * .38, 1.16 - mix * .16); gl.drawArrays(gl.TRIANGLES, 0, 3); place() }
    let drag = 0; const pts = new Map(); let pd = 0
    cv.onpointerdown = e => { cv.setPointerCapture(e.pointerId); pts.set(e.pointerId, [e.clientX, e.clientY]); drag = 1; idle = 0; vy = vp = 0; pn.classList.add('used'); if (pts.size === 2) { const [a, b] = [...pts.values()]; pd = Math.hypot(a[0] - b[0], a[1] - b[1]) } }
    cv.onpointermove = e => { const o = pts.get(e.pointerId); if (!o || busy) return; const dx = e.clientX - o[0], dy = e.clientY - o[1]; pts.set(e.pointerId, [e.clientX, e.clientY]); if (pts.size === 2) { const [a, b] = [...pts.values()], n = Math.hypot(a[0] - b[0], a[1] - b[1]); zoom = clamp(zoom * pd / n, .5, 1.15); pd = n } else { const k = fov() / rad / Hh; vy = -dx * k; vp = dy * k; yaw += vy; pit = clamp(pit + vp, -60, 60) } dirty = 1 }
    cv.onpointerup = cv.onpointercancel = e => { pts.delete(e.pointerId); if (!pts.size) drag = 0 }
    cv.addEventListener('wheel', e => { if (!e.ctrlKey && !pn.classList.contains('used')) return; if (e.ctrlKey || document.activeElement === cv) { e.preventDefault(); zoom = clamp(zoom * (1 + e.deltaY * .001), .5, 1.15); dirty = 1 } }, { passive: false })
    cv.onkeydown = e => { const k = { ArrowLeft: [-6, 0], ArrowRight: [6, 0], ArrowUp: [0, 4], ArrowDown: [0, -4] }[e.key]; if (k) { e.preventDefault(); idle = 0; yaw += k[0]; pit = clamp(pit + k[1], -60, 60); dirty = 1 } if (e.key === '+' || e.key === '-') { zoom = clamp(zoom * (e.key === '+' ? .9 : 1.1), .5, 1.15); dirty = 1 } }
    new IntersectionObserver(E => on = E[0].isIntersecting).observe(pn); new ResizeObserver(size).observe(pn); size(); mark()
    pn.classList.add('wait'); get('living').then(t => { bind(0, t); pn.classList.remove('wait'); pn.classList.add('ready'); spots(); dirty = 1; requestAnimationFrame(draw); H.living.forEach(x => get(x[0]).catch(() => 0)) }).catch(() => { pn.classList.remove('wait') })
    pn.go = k => go(k); $$('.rms button', pn).forEach(b => b.onclick = () => go(b.dataset.r))
    $$('.plan [data-r]').forEach(b => { const f = () => { go(b.dataset.r); pn.scrollIntoView({ behavior: calm ? 'auto' : 'smooth', block: 'center' }) }; b.addEventListener('click', f); b.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); f() } }); b.setAttribute('aria-label', N[b.dataset.r]) })
  }
}

/* রং ও মেঝে বদল */
const mk = $('.mk3'); if (mk) seen(mk, async () => {
  const im = s => new Promise((ok, no) => { const i = new Image(); i.onload = () => ok(i); i.onerror = no; i.src = s + V }), cv = $('canvas', mk), g = cv.getContext('2d', { willReadFrequently: true }), W = cv.width, H = cv.height
  let A, M; try { [A, M] = await Promise.all([im('/img/bed.webp'), im('/img/bed-mask.webp')]) } catch { return }
  g.drawImage(M, 0, 0, W, H); const m = g.getImageData(0, 0, W, H).data; g.drawImage(A, 0, 0, W, H); const base = g.getImageData(0, 0, W, H), b = base.data
  const LIN = new Float32Array(256).map((_, i) => Math.pow(i / 255, 2.2)), OUT = new Uint8ClampedArray(4097).map((_, i) => Math.pow(i / 4096, 1 / 2.2) * 255), hex = h => [1, 3, 5].map(i => LIN[parseInt(h.slice(i, i + 2), 16)])
  // প্রতিটি অংশের আসল রং (আলো ছাড়া), আর সেই অনুপাতে নতুন রং
  const REF = [.62, .30, .125, .075] // দেয়াল, মেঝে, কাঠ, চাদর: আলো পাওয়া অংশের গড় উজ্জ্বলতা
  const FL = [['wood', T('কাঠ', 'Wood')], ['marble', T('সাদা মার্বেল', 'White marble')], ['grey', T('ধূসর টাইলস', 'Grey tiles')], ['check', T('সাদাকালো', 'Black and white')], ['terra', T('পোড়ামাটি', 'Terracotta')]]
  const O = [[T('দেয়াল', 'Walls'), ['', '#dfe5d6', '#a9bfa9', '#b9cdd8', '#5f7f8f', '#e8c9a8', '#cf8f73', '#e9d9b8']], [T('মেঝে', 'Floor'), FL], [T('আলমারি ও খাট', 'Wardrobe and bed'), ['', '#5a3420', '#caa274', '#3b3a3a', '#e8e4da', '#5e7360']], [T('চাদর', 'Bedcover'), ['', '#27445c', '#b4552d', '#d9a441', '#ece7dc', '#7a4b63']]], SEL = [0, 0, 0, 0]
  // মেঝের কোন বিন্দু ঘরের কোথায় পড়ে
  const cx = Math.cos(84 * Math.PI / 180), sx = Math.sin(84 * Math.PI / 180), cz = Math.cos(-6 * Math.PI / 180), sz = Math.sin(-6 * Math.PI / 180)
  const rayo = (x, y) => { const u = (x / W - .5) * 36 / 17, v = (.5 - y / H) * (H / W) * 36 / 17 - .02 * 36 / 17, Y = v * cx + sx, Z = v * sx - cx; if (Z > -1e-3) return null; const t = 1.5 / -Z, X0 = u, Y0 = Y; return [-.55 + (X0 * cz - Y0 * sz) * t, -4.5 + (X0 * sz + Y0 * cz) * t, t] }
  const noise = (x, y) => { let s = 0; for (const [f, a] of [[1.1, .5], [2.7, .3], [6.3, .2]]) s += a * Math.sin(x * f * 2.1 + Math.sin(y * f * 1.7 + f) * 2.2) * Math.cos(y * f * 1.3 + Math.sin(x * f * 1.1) * 1.8); return s }
  const rnd = (i, j) => { const s = Math.sin(i * 127.1 + j * 311.7) * 43758.5453; return s - Math.floor(s) }
  const FC = k => { const S = k === 'marble' ? .8 : k === 'check' ? .5 : k === 'terra' ? .4 : .6, c1 = hex({ marble: '#efece6', grey: '#a8aaa8', check: '#f1efe9', terra: '#b9653f' }[k]), c2 = hex('#26282a'), gr = hex(k === 'marble' ? '#c9c4ba' : k === 'terra' ? '#d8c3ab' : '#7c7e7c')
    return (x, y, px) => { const u = x / S, v = y / S, i = Math.floor(u), j = Math.floor(v), fu = u - i, fv = v - j, w = (k === 'marble' ? .0022 : .005) / S, a = clamp(px / S, .002, .5), e = q => clamp((w + a - q) / (2 * a), 0, 1) * Math.min(1, 2 * w / (a + w) + .25), l = Math.max(e(Math.min(fu, 1 - fu)), e(Math.min(fv, 1 - fv))); let c = k === 'check' && (i + j) & 1 ? c2 : c1, t = 1 + (rnd(i, j) - .5) * (k === 'terra' ? .28 : .07); if (k === 'marble') { const n = Math.abs(noise(x * 1.3 + rnd(i, j) * 3, y * 1.3 + rnd(j, i) * 3)); t *= 1 - .22 * Math.max(0, 1 - n * 7) } else if (k === 'grey') t *= 1 + noise(x * 5, y * 5) * .05
      return [c[0] * t * (1 - l) + gr[0] * l, c[1] * t * (1 - l) + gr[1] * l, c[2] * t * (1 - l) + gr[2] * l] } }
  const run = () => { const o = g.createImageData(W, H), d = o.data; d.set(b); const wall = SEL[0] && hex(O[0][1][SEL[0]]), wood = SEL[2] && hex(O[2][1][SEL[2]]), bed = SEL[3] && hex(O[3][1][SEL[3]]), fl = SEL[1] && FC(FL[SEL[1]][0])
    for (let y = 0, p = 0; y < H; y++) for (let x = 0; x < W; x++, p += 4) { const R = m[p] / 255, G = m[p + 1] / 255, B = m[p + 2] / 255; if (R + G + B < .02) continue
      const r = LIN[b[p]], gg = LIN[b[p + 1]], bb = LIN[b[p + 2]], L = .2126 * r + .7152 * gg + .0722 * bb, ye = Math.min(R, G); let a = 0, c, k
      if (wall && R - ye > .02) { a = R - ye; c = wall; k = 1; const q = .66; d[p] = mx(b[p], OUT[Math.min(4096, r * c[0] / q * 4096 | 0)], a); d[p + 1] = mx(b[p + 1], OUT[Math.min(4096, gg * c[1] / q * 4096 | 0)], a); d[p + 2] = mx(b[p + 2], OUT[Math.min(4096, bb * c[2] / (q * .93) * 4096 | 0)], a); continue }
      if (fl && G - ye > .02) { a = G - ye; const w = rayo(x + .5, y + .5); if (!w) continue; c = fl(w[0], w[1], w[2] * w[2] * 36 / 17 / W / 1.5 * .8); k = L / REF[1] * .62 }
      else if (bed && ye > .02) { a = ye; c = bed; k = L / REF[3] * .62 }
      else if (wood && B > .02) { a = B; c = wood; k = L / REF[2] * .8 }
      if (!a) continue; const s = Math.max(0, k - .9) * .0; d[p] = mx(b[p], OUT[Math.min(4096, (c[0] * k + s) * 4096 | 0)], a); d[p + 1] = mx(b[p + 1], OUT[Math.min(4096, (c[1] * k + s) * 4096 | 0)], a); d[p + 2] = mx(b[p + 2], OUT[Math.min(4096, (c[2] * k + s) * 4096 | 0)], a) }
    g.putImageData(o, 0, 0) }, mx = (a, b, t) => a + (b - a) * t
  const sw = $('.sw', mk), NM = { '': T('আসল', 'Original') }
  sw.replaceChildren(...O.map(([n, L], i) => el('fieldset', {}, el('legend', {}, n), el('div', {}, L.map((c, j) => { const id = Array.isArray(c) ? c[0] : c, b = el('button', { type: 'button', className: Array.isArray(c) ? 'f ' + c[0] : c ? '' : 'o o' + i, title: Array.isArray(c) ? c[1] : NM[c] || c, onclick: () => { SEL[i] = j; $$('button', b.parentNode).forEach(x => x.setAttribute('aria-pressed', x === b)); requestAnimationFrame(run) } }); b.setAttribute('aria-label', n + ': ' + (Array.isArray(c) ? c[1] : c ? T('রং ', 'colour ') + bn(j) : NM[''])); b.setAttribute('aria-pressed', !j); if (id[0] === '#') b.style.background = id; if (Array.isArray(c)) b.append(c[1]); return b })))),
    el('div', { className: 'act' }, el('button', { type: 'button', className: 'btn ghost', onclick: () => cv.toBlob(x => { const a = el('a', { href: URL.createObjectURL(x), download: 'vpd-room.jpg' }); a.click() }, 'image/jpeg', .9) }, T('ছবিটি নামান', 'Save this picture'))))
  mk.classList.add('ready')
})

/* চারপাশে ঘোরা */
const ob = $('.ob'); if (ob) {
  const v = $('video', ob), c = $('canvas', ob), g = c.getContext('2d'), n = 36, F = []; let i = 17, on = 0, x0 = 0, i0 = 0, ask = 0
  const show = k => { k = clamp(Math.round(k), 0, n - 1); i = k; let q = F[k]; if (!q?.ok) { let d = 1; while (d < n && !(F[k - d]?.ok || F[k + d]?.ok)) d++; q = F[k - d]?.ok ? F[k - d] : F[k + d] } if (q?.ok) { if (c.width !== q.naturalWidth) { c.width = q.naturalWidth; c.height = q.naturalHeight } g.drawImage(q, 0, 0); if (on) ob.classList.add('used') } ob.setAttribute('aria-valuenow', k) }
  const load = () => { if (ask) return; ask = 1; const od = [...Array(n).keys()].sort((a, b) => (a % 6 ? a % 2 + 1 : 0) - (b % 6 ? b % 2 + 1 : 0)); od.forEach(k => { const q = new Image(); F[k] = q; q.onload = () => { q.ok = 1; if (on) show(i) }; q.src = `/img/o/${String(k).padStart(2, '0')}.webp${V}` }) }
  const at = () => { const t = v.duration ? v.currentTime / v.duration : 0; return t < .5 ? t * 2 * (n - 1) : (2 - t * 2) * (n - 1) }
  const take = () => { load(); if (!on) { i = Math.round(at()); on = 1; v.pause(); show(i) } }
  new IntersectionObserver(E => { if (E[0].isIntersecting) { if (!v.src) { v.src = v.dataset.src; v.preload = 'auto' } if (!on && !calm) v.play().catch(() => 0); if (E[0].intersectionRatio > .5 && !navigator.connection?.saveData) load() } else v.pause() }, { threshold: [0, .55] }).observe(ob)
  ob.onpointerdown = e => { take(); x0 = e.clientX; i0 = i; ob.setPointerCapture(e.pointerId) }; ob.onpointermove = e => { if (ob.hasPointerCapture(e.pointerId)) show(i0 - (e.clientX - x0) / ob.clientWidth * n * 1.25) }
  ob.onkeydown = e => { const k = { ArrowLeft: -1, ArrowRight: 1 }[e.key]; if (k) { e.preventDefault(); take(); show(i + k) } }
}

/* কিস্তি, ঋণ, তুলনা */
const val = id => +$('#' + id).value, paint = r => { r.style.setProperty('--p', (r.value - r.min) / (r.max - r.min) * 100 + '%'); const s = r.dataset.u.replace('#', num(r.value, 2)); $(`output[for=${r.id}]`).textContent = s; r.setAttribute('aria-valuetext', s) }
const ki = $('#kisti'); if (ki) {
  const kp = $('#kp'), I = $$('.tl input'); let own = 0
  const go = () => { I.forEach(paint); const p = val('kp') * 1e5, d = p * val('kd') / 100; $('#k1').textContent = tk(d); $('#k2').textContent = tk((p - d) / val('km')); const P = val('lp') * 1e5, r = val('lr') / 1200, n = val('ly') * 12, e = P * r / (1 - Math.pow(1 + r, -n)); $('#l1').textContent = tk(e); $('#l2').textContent = tk(e * n - P) }
  I.forEach(i => i.addEventListener('input', () => { if (i === kp) own = 1; go() })); const follow = () => { if (!own && C.calc) kp.value = clamp(C.calc.share / 1e5, 10, 300); go() }; addEventListener('vpd:calc', follow); follow()
  const D2 = JSON.parse($('#cad').textContent), cmp = () => ['ca1', 'ca2'].forEach(k => { const s = $('#' + k); s.nextElementSibling.replaceChildren(...(D2[s.value] || []).map(x => el('p', {}, x))) }); $$('.ca select').forEach(s => s.onchange = cmp); cmp()
}

/* PDF: পাতাটি ছবি হয়ে PDF-এ বসে, তাই বাংলা কোথাও ভাঙে না */
const cr = $('.calc .res'); if (cr) { const b = el('button', { type: 'button', className: 'btn solid pdf' }, T('এই হিসাব PDF নামান', 'Download as PDF')); cr.append(b); b.onclick = async () => { b.disabled = true; try { await pdf() } finally { b.disabled = false } } }
async function pdf() {
  const c = C.calc, cv = el('canvas', { width: 1240, height: 1754 }), g = cv.getContext('2d'), lg = new Image(); lg.src = '/logo.svg'; await Promise.all([lg.decode().catch(() => 0), document.fonts.load('60px Tiro', 'হিসাব A'), document.fonts.load('30px Anek', 'হিসাব A'), document.fonts.load('600 30px Anek', 'হিসাব A')])
  const tx = (s, x, y, f, col = '#10231a', al = 'left') => { g.font = f; g.fillStyle = col; g.textAlign = al; g.fillText(s, x, y) }, wrap = (s, x, y, w, f, lh, col) => { g.font = f; let l = ''; for (const q of s.split(' ')) { if (g.measureText(l + q).width > w) { tx(l.trim(), x, y, f, col); y += lh; l = '' } l += q + ' ' } tx(l.trim(), x, y, f, col); return y + lh }
  g.fillStyle = '#fff'; g.fillRect(0, 0, 1240, 1754); g.fillStyle = '#005f2e'; g.fillRect(0, 0, 1240, 14); try { g.drawImage(lg, 90, 70, 130, 130) } catch { /* লোগো ছাড়াও চলে */ }
  tx('VPD Properties & Development', 250, 128, '44px Tiro'); tx(C.addr + ', ' + bn(C.phone), 250, 176, '26px Anek', '#4d6156'); tx(T('শেয়ারের খরচের হিসাব', 'Land-share cost estimate'), 90, 310, '64px Tiro', '#005f2e'); tx(date(new Date(Date.now() + 216e5).toISOString().slice(0, 10)), 90, 358, '28px Anek', '#4d6156')
  let y = 450; const row = (a, b, bold) => { tx(a, 90, y, (bold ? '600 ' : '') + '32px Anek'); tx(b, 1150, y, '600 32px Anek', bold ? '#005f2e' : '#10231a', 'right'); g.fillStyle = '#d3ddd5'; g.fillRect(90, y + 22, 1060, 2); y += 72 }
  row(T('জমি', 'Land'), T(`${num(c.k, 1)} কাঠা, প্রতি কাঠা ${num(c.l)} লাখ টাকা`, `${num(c.k, 1)} katha at Tk ${num(c.l)} lakh each`)); row(T('ভবন', 'Building'), T(`${num(c.f)} তলা ফ্ল্যাট, প্রতি তলায় ${num(c.u)}টি`, `${num(c.f)} floors of flats, ${num(c.u)} per floor`)); row(T('ফ্ল্যাটের সাইজ', 'Flat size'), num(c.s) + T(' বর্গফুট', ' sq ft')); row(T('নির্মাণ, প্রতি বর্গফুট', 'Construction, per sq ft'), tk(c.r)); row(T('জমির অংশ', 'Land part'), tk(c.land)); row(T('নির্মাণের অংশ', 'Construction part'), tk(c.con)); row(T('প্রতি বর্গফুট', 'Per sq ft'), tk(c.share / c.s))
  g.fillStyle = '#eff5ef'; g.fillRect(90, y, 1060, 190); tx(T('একটি শেয়ার, অর্থাৎ একটি ফ্ল্যাট', 'One share, which is one flat'), 130, y + 62, '30px Anek', '#4d6156'); tx(tk(c.share), 130, y + 142, '72px Tiro', '#005f2e'); y += 250
  if ($('#kisti')) { const p = val('kp') * 1e5, d = p * val('kd') / 100; row(T(`শুরুতে ${num(val('kd'))}%`, `${num(val('kd'))}% at the start`), tk(d)); row(T(`বাকিটা ${num(val('km'))} মাসে, প্রতি মাসে`, `The rest over ${num(val('km'))} months, each month`), tk((p - d) / val('km'))) }
  y += 20; wrap(T('এটি আপনার বসানো সংখ্যার আনুমানিক হিসাব, কোনো প্রস্তাব বা চুক্তি নয়। নিবন্ধন, নকশা অনুমোদন, লিফট, জেনারেটর ও অন্যান্য খরচ আলাদা হতে পারে। আসল খরচ জমি ও অনুমোদিত নকশার ওপর নির্ভর করবে।', 'This is an estimate from the numbers you entered, not an offer or a contract. Registration, design approval, lift, generator and other costs may be separate. The real cost depends on the land and the approved design.'), 90, y, 1060, '26px Anek', 42, '#4d6156'); tx('vpdproperties.pages.dev', 90, 1690, '600 28px Anek', '#005f2e')
  const j = new Uint8Array(await (await new Promise(r => cv.toBlob(r, 'image/jpeg', .92))).arrayBuffer()), E = new TextEncoder(), parts = [], off = []; let len = 0; const add = x => { x = typeof x === 'string' ? E.encode(x) : x; parts.push(x); len += x.length }, obj = (n, x) => { off[n] = len; add(`${n} 0 obj\n`); add(x); add('\nendobj\n') }, st = 'q 595 0 0 842 0 0 cm /I Do Q'
  add('%PDF-1.4\n'); obj(1, '<</Type/Catalog/Pages 2 0 R>>'); obj(2, '<</Type/Pages/Kids[3 0 R]/Count 1>>'); obj(3, '<</Type/Page/Parent 2 0 R/MediaBox[0 0 595 842]/Resources<</XObject<</I 4 0 R>>>>/Contents 5 0 R>>'); off[4] = len; add(`4 0 obj\n<</Type/XObject/Subtype/Image/Width 1240/Height 1754/ColorSpace/DeviceRGB/BitsPerComponent 8/Filter/DCTDecode/Length ${j.length}>>stream\n`); add(j); add('\nendstream\nendobj\n'); obj(5, `<</Length ${st.length}>>stream\n${st}\nendstream`)
  const x = len; add(`xref\n0 6\n0000000000 65535 f \n${off.slice(1).map(o => String(o).padStart(10, '0') + ' 00000 n \n').join('')}trailer<</Size 6/Root 1 0 R>>\nstartxref\n${x}\n%%EOF`)
  const a = el('a', { href: URL.createObjectURL(new Blob(parts, { type: 'application/pdf' })), download: 'VPD-hisab.pdf' }); document.body.append(a); a.click(); a.remove()
}

/* জমির ছবি ও জায়গা */
$$('form .up').forEach(u => { const F = u.closest('form'), files = [], H = $('.ths', u), L = $('.loc', u); let loc = ''
  $('input', u).onchange = async e => { for (const f of [...e.target.files]) { if (files.length >= 4) break; const box = el('div', {}, T('উঠছে…', 'Uploading…')); H.append(box); try { const b = await createImageBitmap(f), k = Math.min(1, 1500 / Math.max(b.width, b.height)), c = el('canvas', { width: b.width * k, height: b.height * k }); c.getContext('2d').drawImage(b, 0, 0, c.width, c.height); const j = await new Promise(r => c.toBlob(r, 'image/jpeg', .8)), r = await fetch('/api/upload', { method: 'POST', headers: { 'content-type': 'image/jpeg' }, body: j }), o = await r.json(); if (!r.ok) throw o; files.push(o.id); box.replaceChildren(el('img', { src: URL.createObjectURL(j), alt: '' }), el('button', { type: 'button', onclick: () => { files.splice(files.indexOf(o.id), 1); box.remove() }, ariaLabel: T('বাদ দিন', 'Remove') }, '×')) } catch (x) { box.textContent = x.e === 'many' ? T('অনেক ছবি হয়ে গেছে', 'Too many photos') : T('ছবিটি নেওয়া গেল না', 'Could not take this photo'); setTimeout(() => box.remove(), 4000) } } e.target.value = '' }
  L.onclick = () => { if (!navigator.geolocation) return; L.disabled = true; navigator.geolocation.getCurrentPosition(p => { loc = p.coords.latitude.toFixed(6) + ',' + p.coords.longitude.toFixed(6); L.textContent = T('জায়গা যোগ হয়েছে', 'Location added') }, () => { L.disabled = false; L.textContent = T('জায়গা পাওয়া গেল না, ফোনের লোকেশন চালু করে আবার চাপুন', 'No location. Turn on location and tap again') }, { enableHighAccuracy: true, timeout: 15000 }) }
  F.more2 = () => ({ files, loc }) })
$$('form[data-kind=visit]').forEach(F => { F.more2 = () => { const d = $('input[name=day]:checked', F), h = $('input[name=hour]:checked', F); return d && h ? { slot: d.value + ' ' + h.value } : { bad: T('কোন দিন, কোন সময় আসবেন বেছে নিন।', 'Please choose a day and a time.') } } })

/* সম্পত্তি বাছাই, ছবি বড় করা, লিংক কপি */
const fa = $('#fa'); if (fa) { const U = $('.pps .pl2'), Q = [...U.children], go = () => { const p = +$('#fp').value, o = +$('#fo').value; let n = 0; const L = o ? [...Q].sort((a, b) => (+a.dataset.p || 1e12) * o - (+b.dataset.p || 1e12) * o) : Q; U.append(...L); Q.forEach(x => { const y = (!fa.value || x.dataset.a === fa.value) && (!p || (+x.dataset.p && +x.dataset.p <= p)); x.hidden = !y; n += y }); $('.nof').hidden = n > 0 }; [fa, $('#fp'), $('#fo')].forEach(x => x.onchange = go) }
$$('.gal').forEach(G => { const L = $$('a', G); let i = 0, d; const show = k => { i = (k + L.length) % L.length; $('img', d).src = L[i].href; $('span', d).textContent = bn(i + 1) + ' / ' + bn(L.length) }
  L.forEach((a, k) => a.onclick = e => { e.preventDefault(); d ||= document.body.appendChild(el('dialog', { className: 'zoom', ariaLabel: T('ছবি', 'Photo') }, el('img', { alt: '' }), el('span'), el('button', { type: 'button', className: 'qx', ariaLabel: T('বন্ধ করুন', 'Close'), onclick: () => d.close() }, '×'), L.length > 1 && el('button', { type: 'button', className: 'pv', ariaLabel: T('আগের ছবি', 'Previous'), onclick: () => show(i - 1) }, '‹'), L.length > 1 && el('button', { type: 'button', className: 'nxt', ariaLabel: T('পরের ছবি', 'Next'), onclick: () => show(i + 1) }, '›'))); d.onkeydown = e => { if (e.key === 'ArrowLeft') show(i - 1); if (e.key === 'ArrowRight') show(i + 1) }; show(k); d.showModal() }) })
$$('[data-copy]').forEach(b => b.onclick = async () => { const o = b.textContent; try { await navigator.clipboard.writeText(b.dataset.copy); b.textContent = T('কপি হয়েছে', 'Copied') } catch { b.textContent = b.dataset.copy } setTimeout(() => b.textContent = o, 2500) })

/* প্রজেক্টের ফ্ল্যাট */
const fi = $('.fi'); if (fi) $$('.bl2 button').forEach(b => b.onclick = () => { const [n, s, p, st, k] = JSON.parse(b.dataset.f); $$('.bl2 button').forEach(x => x.setAttribute('aria-pressed', x === b)); fi.replaceChildren(el('h3', {}, n), el('p', {}, [st, s && s, p && T(p + ' টাকা', 'Tk ' + p)].filter(Boolean).join(', ')), k !== 'sold' && el('a', { className: 'btn solid', href: wa(T(`আসসালামু আলাইকুম, ${fi.dataset.p}-এর ${n} নিয়ে জানতে চাই।`, `Assalamu alaikum, I would like to know about ${n} in ${fi.dataset.p}.`)) }, T('এটি নিয়ে কথা বলুন', 'Ask about this flat'))) })

/* শেয়ার মালিকের পাতা */
const ml = $('#mlk'); if (ml) {
  const api = async (p, b) => { const r = await fetch('/api/malik/' + p, b ? { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(b) } : {}), j = await r.json().catch(() => ({})); if (!r.ok) throw Object.assign(j, { s: r.status }); return j }
  const E = { phone: T('মোবাইল নম্বর ১১ সংখ্যার হতে হবে।', 'The mobile number must have 11 digits.'), wrong: T('নম্বর বা পিন মিলছে না।', 'The number or PIN does not match.'), many: T('অনেকবার চেষ্টা হয়েছে। ১৫ মিনিট পর আবার করুন।', 'Too many tries. Wait 15 minutes.'), short: T('নতুন পিন কমপক্ষে ৬ সংখ্যার দিন।', 'Use at least 6 digits.'), closed: T('ভোটের সময় শেষ।', 'Voting has closed.') }, why = x => E[x.e] || T('সংযোগে সমস্যা হলো। আবার চেষ্টা করুন।', 'Connection problem. Please try again.')
  const field = (l, a) => { const i = el('input', a); return [el('div', {}, el('label', { className: 't' }, l, i)), i] }
  const login = () => { const [a, ph] = field(T('মোবাইল নম্বর', 'Mobile number'), { type: 'tel', autocomplete: 'username' }), [b, pin] = field(T('পিন', 'PIN'), { type: 'password', inputMode: 'numeric', autocomplete: 'current-password' }), er = el('p', { className: 'err', role: 'alert' }); ml.replaceChildren(el('p', { className: 'lead' }, T('শেয়ার নেওয়ার পর VPD আপনাকে একটি পিন দেয়। সেটি দিয়ে নিজের কিস্তি, প্রজেক্টের খরচ আর কাজের ছবি দেখুন।', 'VPD gives you a PIN when you take a share. Use it to see your payments, project costs and photos of the work.')), el('form', { className: 'lt', onsubmit: async e => { e.preventDefault(); er.textContent = ''; try { await api('login', { phone: ph.value, pin: pin.value }); open() } catch (x) { er.textContent = why(x) } } }, a, b, el('button', { className: 'btn solid' }, T('ঢুকুন', 'Sign in')), er)) }
  const open = async () => { let s; try { s = await api('state') } catch (x) { return x.s === 401 ? login() : ml.replaceChildren(el('p', {}, why(x))) }
    const day = new Date(Date.now() + 216e5).toISOString().slice(0, 10), sum = (l = [], f = x => +x.amount || 0) => l.reduce((a, x) => a + f(x), 0), pl = (s.plan || []).slice().sort((a, b) => a.date < b.date ? -1 : 1), k = s.me.share, paid = sum(s.pay), due = sum(pl.filter(x => x.date <= day)) * k, nx = pl.find(x => x.date > day)
    const sec = (h, ...c) => el('section', {}, el('h2', {}, h), ...c), rows = l => el('ul', { className: 'rw' }, l.map(([a, b, c]) => el('li', {}, el('span', {}, a, c && el('small', {}, c)), el('b', {}, b))))
    const poll = p => { const o = p.opts.split('\n').filter(Boolean), V2 = s.votes.filter(v => v.poll === p.id), tot = sum(V2, v => v.n), my = s.mine.find(v => v.poll === p.id)?.opt, shut = p.end && p.end < day; return el('div', { className: 'pl' }, el('h3', {}, p.title), p.end && el('small', {}, (shut ? T('শেষ হয়েছে ', 'Closed ') : T('শেষ দিন ', 'Last day ')) + date(p.end)), ...o.map((x, i) => { const n = V2.find(v => v.opt === i)?.n || 0, b = el('button', { type: 'button', disabled: !!shut, onclick: async () => { try { await api('vote', { poll: p.id, opt: i }); open() } catch (e) { alert2(why(e)) } } }, el('span', {}, x), el('b', {}, bn(n))); b.style.setProperty('--w', (tot ? n / tot * 100 : 0) + '%'); b.setAttribute('aria-pressed', my === i); return b })) }
    const msg = el('p', { className: 'err', role: 'alert' }), alert2 = t => { msg.textContent = t; msg.scrollIntoView({ block: 'center' }) }
    const [o1, i1] = field(T('এখনকার পিন', 'Current PIN'), { type: 'password', inputMode: 'numeric' }), [o2, i2] = field(T('নতুন পিন (কমপক্ষে ৬ সংখ্যা)', 'New PIN (at least 6 digits)'), { type: 'password', inputMode: 'numeric' }), pe = el('p', { className: 'err', role: 'alert' })
    ml.replaceChildren(el('p', { className: 'lead' }, T(`আসসালামু আলাইকুম, ${s.me.name}।`, `Assalamu alaikum, ${s.me.name}.`) + ' ' + (T(s.project[0], s.project[1] || s.project[0]) || '')), msg,
      el('dl', { className: 'sm' }, ...[[T('দিয়েছেন', 'Paid'), tk(paid)], [T('আজ পর্যন্ত বাকি', 'Due so far'), tk(Math.max(0, due - paid))], [T('পরের কিস্তি', 'Next instalment'), nx ? tk(nx.amount * k) + ', ' + date(nx.date) : T('নেই', 'None')]].map(([a, b]) => el('div', {}, el('dt', {}, a), el('dd', {}, b)))),
      s.flat && sec(T('আপনার ফ্ল্যাট', 'Your flat'), rows(s.flat.map(f => [T(`${bn(f.floor)} তলা, ফ্ল্যাট ${f.unit}`, `Floor ${f.floor}, flat ${f.unit}`), f.size || '']))),
      s.notice && sec(T('নোটিশ', 'Notices'), ...s.notice.map(n => el('div', { className: 'nt' }, el('h3', {}, n.title), el('p', {}, n.text), el('small', {}, date(n.date))))),
      s.poll && sec(T('আপনার মত দিন', 'Have your say'), ...s.poll.map(poll)),
      sec(T('আপনার জমা', 'Your payments'), s.pay ? rows(s.pay.map(p => [date(p.date), tk(p.amount), [p.title, p.receipt && T('রসিদ ', 'Receipt ') + bn(p.receipt)].filter(Boolean).join(', ')])) : el('p', {}, T('এখনো কোনো জমা লেখা হয়নি।', 'No payments recorded yet.'))),
      pl.length && sec(T('কিস্তির তালিকা', 'Instalment plan'), rows(pl.map(p => [p.title || T('কিস্তি', 'Instalment'), tk(p.amount * k), date(p.date)]))),
      s.cost && sec(T('প্রজেক্টের খরচ', 'Project costs'), el('p', {}, T('মোট ', 'Total ') + tk(sum(s.cost))), rows(s.cost.map(p => [p.title, tk(p.amount), date(p.date)]))),
      s.progress && sec(T('কাজ কতদূর', 'Progress'), el('ul', { className: 'pg2' }, s.progress.map(p => el('li', {}, p.img && el('img', { src: p.img, alt: '', loading: 'lazy' }), el('h3', {}, p.title), el('p', {}, p.text || ''), el('small', {}, date(p.date)))))),
      sec(T('পিন বদলান', 'Change PIN'), el('form', { className: 'lt', onsubmit: async e => { e.preventDefault(); try { await api('pin', { old: i1.value, pin: i2.value }); pe.className = 'err okk'; pe.textContent = T('পিন বদলে গেছে।', 'PIN changed.'); i1.value = i2.value = '' } catch (x) { pe.className = 'err'; pe.textContent = why(x) } } }, o1, o2, el('button', { className: 'btn solid' }, T('বদলান', 'Change')), pe)),
      el('button', { type: 'button', className: 'btn ghost', onclick: async () => { await api('logout', {}).catch(() => 0); login() } }, T('বের হন', 'Sign out'))) }
  open()
}
})()

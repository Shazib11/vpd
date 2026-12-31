// প্রজেক্টে বেছে নেওয়া আলাদা সুবিধা দৃশ্যে বসায়: ফোয়ারা, বাগান, গেটঘর, চার্জার, জেনারেটর… d.x = বাছা নামের তালিকা, খালি হলে পুরোনো প্রজেক্ট
export const has = (d, k) => !d.x?.length || d.x.includes(k)
const got = (d, k) => !!d.x?.includes(k)
/** উঠানের জিনিস; k-তে আঁকে, জায়গা জমির মাঝখান ধরে */
export function yardPlus(k, s, d) {
  const lx = !!s.style, m = (a, b) => k.M[a] ? a : b, dk = m('marbleD', 'dark'), led = m('led', 'lamp'), met = m('bronze', 'frame'), wh = m('marble', 'white'), x = s.pw / 2, z = s.pl / 2, a = s.W / 2, bf = s.bz + s.D / 2, br = s.bz - s.D / 2, gap = z - bf, gw = Math.min(4.2, s.pw * .36), gx = x - gw - (lx ? .7 : .9), side = x - a
  if (got(d, 'fount') && gap > 1.5) { // তিন থাক গোল ফোয়ারা
    const r = Math.min(1.45, (gap - .55) / 2), cx = Math.min(-x + .5 + r + 1.1, 0), cz = bf + gap / 2 - .05, jet = m('jet', 'pane'); k.cyl(dk, cx, .06, cz, r, .4, r, 30); k.cyl('pool', cx, .4, cz, r - .12, .08, r - .12, 30); k.cyl(led, cx, .1, cz, r + .015, .035, r + .015, 30)
    k.cyl(wh, cx, .4, cz, .16, .75, .12, 14); k.cyl(wh, cx, 1.1, cz, .2, .16, r * .56, 24); k.cyl('pool', cx, 1.26, cz, r * .52, .02, r * .52, 24); k.cyl(wh, cx, 1.26, cz, .1, .55, .08, 12); k.cyl(wh, cx, 1.78, cz, .12, .12, r * .3, 20); k.cyl('pool', cx, 1.9, cz, r * .27, .02, r * .27, 20); k.cyl(jet, cx, 1.9, cz, .05, .75, .015, 8); k.cyl(jet, cx, 2.35, cz, .02, .4, .16, 8)
    for (let i = 0; i < 12; i++) { const t = i * .5236, c = Math.cos(t), e = Math.sin(t); k.cyl(jet, cx + c * r * .82, .45, cz + e * r * .82, .022, .62, .01, 5); k.cyl(jet, cx + c * r * .55, .48, cz + e * r * .55, .02, .72, .02, 5) }
  }
  if (got(d, 'lawn')) { // ঘাস, ছাঁটা গাছ, ফুল
    if (gap > 1.3) { k.span('lawn', -x + .25, gx - .5, .08, .13, z - Math.min(1.5, gap * .5), z - .24); const fc = got(d, 'fount') && gap > 1.5 ? Math.min(-x + 1.6 + Math.min(1.45, (gap - .55) / 2), 0) : 99; for (let q = -x + .7; q < gx - .7; q += 1.35) { if (Math.abs(q - fc) < 1.9) continue; k.cyl('trunk', q, .1, z - .62, .04, .7, .04, 7); k.puff('leaf', q, 1.05, z - .62, .34, .36, .34, 30, .16); k.puff(q * 3 % 2 > 0 ? 'red' : 'white', q + .65, .2, z - .5, .24, .08, .16, 12, .07); k.puff('leaf2', q + .65, .16, z - .5, .3, .1, .2, 14, .12) } }
    if (side > 1.1) for (const g of s.rd.r ? [-1, 1] : [-1]) { k.span('lawn', g * (a + .35), g * (x - .22), .08, .12, br, bf - 1); for (let q = br + .8; q < bf - 1; q += 1.5) k.bush(g * (x - .55), q, 1.1, .08) }
  }
  if (got(d, 'gate')) { // কাচের দারোয়ানের ঘর আর গেটের মাথা
    const X = gx - .95, Z = z - .95, w = 1.35; k.box(dk, X, .06, Z, w, .85, w); k.box('pane', X, .91, Z, w - .06, 1.35, w - .06); for (const i of [-1, 1]) for (const j of [-1, 1]) k.box(met, X + i * (w / 2 - .05), .9, Z + j * (w / 2 - .05), .08, 1.4, .08); k.box(lx ? 'trim' : 'dark', X, 2.28, Z, w + .5, .14, w + .5); k.box(led, X, 2.25, Z, w - .2, .03, w - .2); k.man(X, Z, 'blue', 0, .1)
    k.box(dk, gx, 0, z - .1, .62, 3.5, .62); k.box(dk, gx + gw, 0, z - .1, .62, 3.5, .62); k.box(lx ? 'trim' : 'dark', gx + gw / 2, 3.5, z - .1, gw + 1.3, .3, .95); k.box(led, gx + gw / 2, 3.46, z - .1, gw - .2, .04, .5)
  }
  if (got(d, 'ev')) for (const i of [0, 1]) { const Z = bf + .5 - i * 2.6, X = x - .42; k.box('white', X, .06, Z, .28, 1.5, .34); k.box(led, X - .15, 1.18, Z, .02, .14, .24); k.box('black', X - .15, .75, Z, .05, .26, .1); k.box('leaf2' in k.M ? 'sign' : 'white', X, 1.56, Z, .3, .05, .36) }
  if (got(d, 'gen') || got(d, 'sub')) { const Z = -z + 1.25; if (z + br > 1.9 || side > 1.6) { if (got(d, 'gen')) { k.box('conc', -x + 1.35, .05, Z, 2.1, .15, 1.2); k.box('cng', -x + 1.35, .2, Z, 1.95, 1.25, 1.05); k.box('black', -x + 1.35, .45, Z + .53, 1.2, .7, .03); k.cyl('steel', -x + .75, 1.45, Z, .07, .7, .07, 8) } if (got(d, 'sub')) { k.box('conc', x - 1.35, .05, Z, 2, .15, 1.2); k.box('nb2', x - 1.35, .2, Z, 1.8, 1.75, 1); k.box('crane', x - 1.35, 1.1, Z + .51, .4, .4, .03); for (const q of [-.55, .55]) k.box('steel', x - 1.35 + q, .4, Z + .51, .5, .5, .03) } } }
  if (got(d, 'cctv')) for (const [X, Y, Z] of [[-a - .16, s.gh - .5, bf - .3], [a + .16, s.gh - .5, bf - .3], [gx, 2.3, z + .2], [a + .16, s.gh - .5, br + .4]]) { k.box('white', X, Y, Z, .14, .14, .34); k.box('black', X, Y + .03, Z + .18, .09, .08, .03) }
  if (got(d, 'fire')) { k.cyl('red', gx + gw + .02, .02, z + .42, .11, .62, .11, 12); k.cyl('red', gx + gw + .02, .64, z + .42, .13, .1, .05, 12); k.box('red', gx + gw + .02, .36, z + .42, .4, .11, .11); k.box('red', -a - .14, .5, br + 1, .2, .8, .6) }
  if (d.x?.length ? got(d, 'glow') : lx) { // কোণে টানা আলোর রেখা, নিচ থেকে গাছে আলো
    const H = s.gh + s.floors * s.fh - .2; for (const g of [-1, 1]) for (const Z of [bf - .06, br + .06]) k.box(led, g * (a + (lx ? .06 : .03)), s.gh - .1, Z, .05, H - s.gh, .05); if (got(d, 'glow')) for (const g of [-1, 1]) k.box(led, g * (a + .05), s.gh - .1, s.bz + s.D * .12, .045, H - s.gh, .045)
  }
}
/** ছাদের মাথার মুকুট: দূর থেকে ভবন চেনায় */
export function crown(k, s) {
  const st = s.style, a = s.W / 2, b = s.D / 2
  if (st === 'glass') { // পাতলা খাড়া ফলকের সারি আর আলোর আংটি
    const x0 = a - Math.min(4.6, s.W * .36), H = 3.7, zb = s.cz - s.st / 2 - .3; for (let z = b - .3; z > zb; z -= .42) k.box('bronze', a - .1, -.1, z, .32, H, .07); for (let x = a - .35; x > x0; x -= .42) k.box('bronze', x, -.1, b - .12, .07, H, .32); k.box('trim', a - .1, H - .1, (b + zb) / 2, .52, .2, b - zb + .2); k.box('trim', (a + x0) / 2, H - .1, b - .12, a - x0 + .3, .2, .52); k.box('led', a - .33, H - .15, (b + zb) / 2, .04, .06, b - zb - .3); k.box('led', (a + x0) / 2, H - .15, b - .36, a - x0 - .2, .06, .04)
  }
  if (st === 'green') { const x0 = -a + .4, x1 = -a + .4 + Math.min(5.4, s.W * .42), H = 3.6; for (const x of [x0, x1]) k.box('stone', x, 0, -b + 1.1, .6, H, 1.6); k.box('stone', (x0 + x1) / 2, H, -b + 1.1, x1 - x0 + .6, .5, 1.6); k.box('led', (x0 + x1) / 2, H - .04, -b + 1.1, x1 - x0 - .7, .04, .06); for (let q = x0; q < x1; q += .6) { k.puff('leaf', q, H + .7, -b + 1.1, .42, .32, .6, 22, .2); k.puff('leaf2', q, H + .1, -b + 1.95, .34, .6, .1, 16, .17) } }
  if (st === 'classic') { // গম্বুজ
    const y = 2.9, z = s.cz, r = Math.min(1.7, s.st * .36); k.cyl('trim', 0, y, z, r * 1.2, .25, r * 1.2, 28); for (let i = 0; i < 10; i++) { const t = i * .6283; k.cyl('trim', Math.cos(t) * r * .98, y + .25, z + Math.sin(t) * r * .98, .1, 1.25, .08, 10) } k.cyl('led', 0, y + .25, z, r * .45, 1.2, r * .45, 14); k.cyl('trim', 0, y + 1.5, z, r * 1.15, .22, r * 1.2, 28); for (let i = 0; i < 9; i++) { const t0 = i / 9 * 1.5708, t1 = (i + 1) / 9 * 1.5708; k.cyl('bronze' in k.M ? 'bronze' : 'trim', 0, y + 1.72 + Math.sin(t0) * r * 1.05, z, Math.cos(t0) * r, (Math.sin(t1) - Math.sin(t0)) * r * 1.05, Math.max(.02, Math.cos(t1) * r), 28) } k.cyl('trim', 0, y + 1.72 + r * 1.05, z, .06, .75, .01, 10); k.cyl('trim', 0, y + 1.72 + r * 1.12, z, .13, .14, .13, 12)
  }
}
/** ছাদের পুল: কিনারাহীন পানি, কাচের ধার, আরামচেয়ার, গরম পানির গোল চৌবাচ্চা */
export function pool(k, c) {
  const led = k.M.led ? 'led' : 'lamp', deck = 'wood2', st = k.M.marbleD ? 'marbleD' : 'tile2', { x, z, w, d } = c, tub = w > 6.2 && d > 3, pw = Math.min(w - (tub ? 3 : .9), 10), pd = Math.min(d - 1.7, 4.6), px = x - w / 2 + .45 + pw / 2, pz = z + d / 2 - pd / 2 - .22
  k.box(deck, x, .03, z, w, .34, d); k.box(st, px, .37, pz, pw + .3, .1, pd + .3); k.box('pool', px, .4, pz, pw, .09, pd); k.box(led, px, .3, z + d / 2 + .01, pw, .04, .03); k.box('rail', px, .37, z + d / 2 - .03, pw + .4, .95, .03); for (let i = 0; i < 4; i++) k.box(led, px - pw / 2 + pw * (i + .5) / 4, .482, pz - pd / 2 + .05, .3, .012, .05)
  if (tub) { const tx = x + w / 2 - 1.35, r = Math.min(1.05, d * .3); k.cyl(st, tx, .37, pz, r + .15, .42, r + .15, 26); k.cyl('pool', tx, .76, pz, r, .06, r, 26); k.cyl(led, tx, .42, pz, r + .165, .04, r + .165, 26) }
  const zc = z - d / 2 + .72; if (d - pd > 1.5) { let i = 0; for (let q = -w / 2 + .8; q < w / 2 - 1.1; q += 1.25, i++) { if (i % 3 === 2) { k.cyl('trim', x + q, .37, zc, .04, 2.2, .04, 8); k.cyl('white', x + q, 2.4, zc, 1.15, .5, .05, 16); k.cyl(deck, x + q, .37, zc + .1, .24, .4, .24, 12) } else { k.rbox('sofa', x + q, .5, zc + .1, .62, .16, 1.15, .06); k.rbox('sofa', x + q, .6, zc - .5, .62, .34, .3, .08); k.box('trim', x + q, .37, zc, .58, .13, 1.3) } } }
}
/** কাচঘেরা জিম */
export function gym(k, c) {
  const { x, z, w, d } = c, led = k.M.led ? 'led' : 'lamp', met = k.M.bronze ? 'bronze' : 'frame', W = w - .2, D = d - .2, H = 2.8; k.box('rug', x, .03, z, W, .06, D); for (const g of [-1, 1]) { k.box('pane', x, .09, z + g * D / 2, W, H, .04); k.box('pane', x + g * W / 2, .09, z, .04, H, D); for (const j of [-1, 0, 1]) { k.box(met, x + j * W / 2, .05, z + g * D / 2, .09, H, .09); k.box(met, x + g * W / 2, .05, z + j * D / 2, .09, H, .09) } } k.box('trim', x, H + .05, z, w + .3, .18, d + .3); k.box(led, x, H, z - D * .22, W - .4, .04, .07); k.box(led, x, H, z + D * .22, W - .4, .04, .07)
  for (let q = 0; q < Math.min(4, Math.floor(W / 1.15)); q++) { const a = x - W / 2 + .75 + q * 1.1, t = z + D / 2 - 1.05; k.rbox('black', a, .09, t, .7, .2, 1.55, .06); k.box('silver', a, .28, t, .5, .02, 1.4); for (const e of [-.3, .3]) k.box('steel', a + e, .2, t + .62, .05, 1.15, .06); k.rbox('black', a, 1.25, t + .62, .66, .34, .08, .03) }
  if (D > 2.8) { const t = z - D / 2 + .6; k.box('steel', x + W * .22, .09, t, 1.4, 2, .1); for (const e of [-.6, .6]) k.cyl('black', x + W * .22 + e, .5, t + .1, .12, .5, .12, 10); k.rbox('red', x + W * .22, .45, t + .6, .4, .1, 1.1, .04); for (let i = 0; i < 5; i++) k.rbox('black', x - W * .3 + i * .28, .55, t - .1, .2, .16, .3, .05); k.box(met, x - W * .3 + .56, .09, t - .1, 1.6, .44, .4) }
}

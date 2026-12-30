// ব্যবসার নিয়ম এক জায়গায়: সাইট, API আর অ্যাডমিন (admin/biz.js হয়ে) সবাই এখান থেকে নেয়
export const KINDS = { share: ['ল্যান্ড শেয়ার', 'Land share'], new: ['নতুন ফ্ল্যাট', 'New flat'], old: ['পুরাতন ফ্ল্যাট', 'Used flat'], house: ['বাড়ি', 'House'], land: ['জমি', 'Land'], shop: ['দোকান ও অফিস', 'Shop or office'], rent: ['ভাড়া', 'For rent'] }
export const PSTAT = { open: ['খালি আছে', 'Available'], talk: ['কথা চলছে', 'In discussion'], booked: ['বুকিং হয়েছে', 'Booked'], sold: ['বিক্রি হয়ে গেছে', 'Sold'] }
export const pstat = p => p.kind === 'rent' && p.status === 'sold' ? ['ভাড়া হয়ে গেছে', 'Rented'] : PSTAT[p.status]
export const FACE = { s: ['দক্ষিণ', 'South'], n: ['উত্তর', 'North'], e: ['পূর্ব', 'East'], w: ['পশ্চিম', 'West'], se: ['দক্ষিণ-পূর্ব', 'South-east'], sw: ['দক্ষিণ-পশ্চিম', 'South-west'] }
export const FEATS = { lift: ['লিফট', 'Lift'], park: ['গাড়ি রাখার জায়গা', 'Car parking'], gen: ['জেনারেটর', 'Generator'], gas: ['লাইনের গ্যাস', 'Piped gas'], guard: ['দারোয়ান', 'Security guard'], cctv: ['সিসি ক্যামেরা', 'CCTV'], roof: ['ছাদ ব্যবহার', 'Rooftop access'], corner: ['কর্নার প্লট', 'Corner plot'], loan: ['ব্যাংকঋণে নেওয়া যাবে', 'Bank loan possible'], ready: ['এখনই ওঠা যাবে', 'Ready to move in'] }
export const PDOCS = [['মূল দলিল', 'Title deed'], ['বায়া দলিল', 'Earlier deeds'], ['খতিয়ান', 'Khatian'], ['নামজারি', 'Mutation'], ['খাজনার দাখিলা', 'Land tax receipt'], ['রাজউকের অনুমোদন', 'RAJUK approval'], ['দায়মুক্তির সনদ', 'Encumbrance certificate'], ['ওয়ারিশ সনদ', 'Heir certificate']]
export const BUDGET = [['0-50', '৫০ লাখের কম', 'Below 50 lakh'], ['50-80', '৫০ থেকে ৮০ লাখ', '50 to 80 lakh'], ['80-120', '৮০ লাখ থেকে ১ কোটি ২০ লাখ', '80 lakh to 1.2 crore'], ['120-200', '১ কোটি ২০ লাখ থেকে ২ কোটি', '1.2 to 2 crore'], ['200-0', '২ কোটির বেশি', 'Above 2 crore']]
export const WHEN = [['now', 'এখনই', 'Now'], ['3m', '৩ মাসের মধ্যে', 'Within 3 months'], ['1y', '১ বছরের মধ্যে', 'Within a year'], ['see', 'শুধু খোঁজ নিচ্ছি', 'Just looking']]
// বাইরের মানুষ যা দেখতে পারেন; মালিকের নাম, নম্বর, আসল ঠিকানা, পার্টনার, কমিশন এখানে কখনো আসবে না
export const PUB = ['kind', 'titleBn', 'titleEn', 'areaBn', 'areaEn', 'size', 'katha', 'beds', 'baths', 'floor', 'floors', 'face', 'road', 'year', 'feats', 'pdocs', 'textBn', 'textEn', 'imgs', 'status', 'video', 'left', 'total', 'boostBn', 'boostEn']
export const pubProp = r => { const o = { id: r.id, date: r.date, deal: r.deal === 'own' ? 'own' : 'partner', price: r.hidePrice === '1' ? '' : r.price || '', nego: r.nego || '' }; for (const k of PUB) o[k] = r[k] || ''; o.imgs = o.imgs.split('\n').filter(Boolean); o.feats = o.feats.split(',').filter(x => FEATS[x]); o.pdocs = o.pdocs.split(',').filter(x => x !== '').map(Number).filter(n => PDOCS[n]); return o }

const N = x => { const n = parseFloat(String(x ?? '').replace(/[০-৯]/g, d => '০১২৩৪৫৬৭৮৯'.indexOf(d)).replace(/,/g, '')); return isFinite(n) && n >= 0 ? n : 0 }
/** প্রজেক্টের খরচ। শুরুর সংখ্যাগুলো উদাহরণ, নিজের দর বসাতে হয় */
export const COST0 = { katha: 5, kprice: 60, reg: 10, floors: 8, units: 2, size: 1200, extra: 0, rate: 2600, design: 5, lift: 35, util: 15, other: 0, cont: 5, fee: 0, owner: 0, step: 0 }
export const COSTK = Object.keys(COST0)
export function cost(c) {
  const v = {}; for (const k of COSTK) v[k] = c && c[k] !== undefined && c[k] !== '' ? N(c[k]) : COST0[k]
  v.floors = Math.min(30, Math.max(1, Math.round(v.floors))); v.units = Math.min(12, Math.max(1, Math.round(v.units)))
  const all = v.floors * v.units, n = Math.max(1, all - Math.round(v.owner)), land = v.katha * v.kprice * 1e5, reg = land * v.reg / 100
  const area = (v.floors + 1) * v.units * v.size * (1 + v.extra / 100), con = area * v.rate, lump = (v.design + v.lift + v.util + v.other) * 1e5, cont = (con + lump) * v.cont / 100
  const total = land + reg + con + lump + cont, share = Math.ceil((total / n + v.fee * 1e5) / 1000) * 1000
  return { v, all, n, land, reg, area, con, lump, cont, total, fee: v.fee * 1e5, share, psf: v.size ? share / v.size : 0 }
}
/** লাভ লোকসান। mode: two = জমির কেনা দামের উপর lp% আর নির্মাণের সব খরচের উপর bp%, pct = খরচের উপর শতাংশ, tk = প্রতি শেয়ারে লাখ, psf = প্রতি বর্গফুটে টাকা। sell দিলে সেটিই বিক্রির দাম।
 * অবিক্রীত শেয়ারের খরচও নিজের ঘাড়ে ধরা হয় */
export const PR0 = { mode: 'two', lp: '30', bp: '10', val: '', sell: '', ads: '' }
export function profit(c, r = {}) {
  const k = cost({ ...c, fee: 0 }), base = k.total + N(r.ads) * 1e5, each = base / k.n, val = N(r.val), build = k.con + k.lump + k.cont, lp = N(r.lp) / 100, bp = N(r.bp) / 100, want = r.mode === 'two' ? (k.land * lp + build * bp) / k.n : r.mode === 'psf' ? k.v.size * val : r.mode === 'tk' ? val * 1e5 : each * val / 100, sell = N(r.sell) > 0 ? Math.round(N(r.sell) * 1e5) : Math.ceil((each + want) / 1000 - 1e-6) * 1000
  const landSell = (k.land * (1 + lp) + k.reg) / k.n, two = r.mode === 'two' ? { landCost: (k.land + k.reg) / k.n, landSell, buildCost: (build + N(r.ads) * 1e5) / k.n, buildSell: sell - landSell, kat: k.v.kprice * (1 + lp), psf: k.v.rate * (1 + bp), even: Math.ceil((k.land + k.reg) / landSell - 1e-9), at: m => m * landSell - k.land - k.reg } : null
  return { two, k, base, each, cpsf: each / k.v.size, sell, spsf: sell / k.v.size, one: sell - each, pct: (sell - each) / each * 100, net: sell * k.n - base, even: sell > 0 ? Math.ceil(base / sell - 1e-9) : 0, at: m => ({ m, in: m * sell, net: m * sell - base }), fee: Math.max(0, (sell - k.total / k.n - 1) / 1e5) }
}
/** সাইটে শেয়ারের যে দাম দেখা যায়; লাভের অঙ্ক বা শতাংশ এখানে আসে না। onlyPrice হলে ভাগও আসে না */
export function pubCost(p) {
  const k = cost(p.c), z = p.pr?.mode === 'two' ? profit(p.c, p.pr).two : null, o = z ? { land: Math.round(z.landSell / 1000) * 1000, con: 0, fee: 0 } : { land: Math.round((k.land + k.reg) / k.n), con: Math.round((k.con + k.lump + k.cont) / k.n), fee: k.fee }; if (z) o.con = k.share - o.land; if (p.onlyPrice || o.con < 0) o.land = o.con = o.fee = 0
  return { ...o, share: k.share, psf: Math.round(k.psf), size: k.v.size, n: k.n }
}
/** তলা অনুযায়ী দাম: উপরের তলায় বাড়তি যোগ হয়, মোট একই থাকে */
export const flatPrice = (k, floor) => Math.round((k.share + (floor - (k.v.floors + 1) / 2) * k.v.step * 1000) / 1000) * 1000
export const PAY0 = { book: 5, down: 30, months: 30, every: 1, hand: 5, start: '' }
const plus = (d, m) => { const [y, a, b] = d.split('-').map(Number), last = new Date(Date.UTC(y, a - 1 + m + 1, 0)).getUTCDate(); return new Date(Date.UTC(y, a - 1 + m, Math.min(b, last))).toISOString().slice(0, 10) }
/** একটি শেয়ারের কিস্তির তালিকা; যোগফল ঠিক শেয়ারের দামের সমান */
export function schedule(share, p, day) {
  const g = k => p && p[k] !== undefined && p[k] !== '' ? N(p[k]) : PAY0[k], d0 = /^\d{4}-\d\d-\d\d$/.test(p?.start || '') ? p.start : day, r = x => Math.round(x / 1000) * 1000
  // ভাঙতি অংশ প্রথম বড় কিস্তিতে যায়, যাতে বাকি সব কিস্তি সমান থাকে
  const book = Math.min(share, g('book') * 1e5), down = Math.min(share - book, r(share * g('down') / 100)), every = Math.max(1, Math.round(g('every'))), months = Math.min(120, Math.round(g('months'))), hand = Math.min(share - book - down, r(share * g('hand') / 100)), n = Math.floor(months / every)
  const L = [{ bn: 'বুকিং', en: 'Booking', date: d0, amount: book }, { bn: 'প্রথম বড় কিস্তি', en: 'Down payment', date: plus(d0, 1), amount: down }]; const left = share - book - down - hand
  if (n < 1) L[1].amount += left; else { const one = Math.floor(left / n / 1000) * 1000; L[1].amount += left - one * n; for (let i = 1; i <= n; i++) L.push({ bn: 'কিস্তি ' + bnT(i), en: 'Instalment ' + i, i, date: plus(d0, 1 + i * every), amount: one }) }
  L.push({ bn: 'ফ্ল্যাট বুঝে নেওয়ার সময়', en: 'At handover', date: plus(d0, months + 2), amount: hand }); return L.filter(x => x.amount > 0)
}

/** ছাদে যা রাখা যায়: নাম, English, কত জায়গা লাগে। একসঙ্গে কয়েকটি, কমা দিয়ে */
export const ROOF = { garden: ['ছাদবাগান', 'Rooftop garden', 2], pool: ['সুইমিং পুল', 'Swimming pool', 2], hall: ['কমিউনিটি রুম', 'Community room', 2], seat: ['বসার জায়গা', 'Seating area', 1], bbq: ['বারবিকিউ', 'Barbecue', 1], gym: ['জিম', 'Gym', 1.2], play: ['বাচ্চাদের খেলার জায়গা', 'Children’s play area', 1.2], pray: ['নামাজের জায়গা', 'Prayer space', 1], wash: ['কাপড় শুকানোর জায়গা', 'Drying area', 1], solar: ['সোলার প্যানেল', 'Solar panels', 1] }
export const roofs = x => [...new Set(String(x || '').split(','))].filter(k => Object.hasOwn(ROOF, k))
/** ভবনে আর যা থাকতে পারে, এক চাপে বেছে নেওয়ার জন্য */
export const EXTRA = [['জেনারেটর', 'Generator'], ['সিসি ক্যামেরা', 'CCTV'], ['সার্বক্ষণিক নিরাপত্তা', 'Security guard'], ['ইন্টারকম', 'Intercom'], ['আগুন নেভানোর ব্যবস্থা', 'Fire safety'], ['লাইনের গ্যাস', 'Piped gas'], ['গভীর নলকূপ ও পানির ট্যাংক', 'Deep well and water tank'], ['গাড়ি চার্জ দেওয়ার জায়গা', 'Car charging point'], ['সাজানো লবি', 'Finished lobby'], ['সাইকেল রাখার জায়গা', 'Bicycle parking'], ['দর্শনার্থীর পার্কিং', 'Visitor parking'], ['নিজস্ব সাবস্টেশন', 'Own substation']]
/** সামনে থেকে ভবনের আঁকা ছবি: তলা, ইউনিট, নিচতলা, রং ও ছাদ অনুযায়ী বদলায় */
export const LOOK = { col: { white: ['সাদা', '#e9e4d8', '#c9c2b2'], brick: ['ইটের লাল', '#a65a40', '#83422d'], wood: ['কাঠের বাদামি', '#9a6b42', '#76502f'], grey: ['ধূসর', '#8d979b', '#6c7579'], green: ['সবুজাভ', '#7f9a83', '#617a66'] }, ground: { park: 'গাড়ি রাখার জায়গা', shop: 'দোকান' } }
export function bld(b, label = '') {
  const f = Math.min(20, Math.max(1, Math.round(N(b.floors) || 8))), u = Math.min(6, Math.max(1, Math.round(N(b.units) || 2))), [, c, c2] = LOOK.col[b.col] || LOOK.col.white, uw = 116, fh = 54, bw = u * uw + 44, W = bw + 320, top = 96, H = top + f * fh + 76 + 34, x0 = 160, y0 = top + f * fh
  let s = 7; const rn = () => (s = (s * 16807) % 2147483647) / 2147483647, r = (x, y, w, h, q, m = '') => `<rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${w.toFixed(1)}" height="${h.toFixed(1)}" fill="${q}"${m}/>`, lit = () => rn() < .68 ? '#ffd894' : '#24404b'
  let o = '<defs><linearGradient id="nsk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#17323f"/><stop offset=".62" stop-color="#3c5661"/><stop offset="1" stop-color="#a97a52"/></linearGradient></defs>' + r(0, 0, W, H, 'url(#nsk)')
  for (const [a, w, h] of [[-20, 96, .46], [84, 66, .33], [W - 146, 72, .38], [W - 68, 92, .52]]) { o += r(a, H - 34 - H * h, w, H * h, '#17303c'); for (let y = H - 22 - H * h; y < H - 60; y += 24) for (let x = a + 12; x < a + w - 14; x += 22) if (rn() < .4) o += r(x, y, 9, 12, '#c99b55', ' opacity=".7"') }
  o += r(x0, top, bw, f * fh, c) + r(x0, top, 8, f * fh, c2) + r(x0 + bw - 8, top, 8, f * fh, c2)
  for (let k = 0; k < f; k++) { const y = top + k * fh; for (let q = 0; q < u; q++) { const x = x0 + 22 + q * uw + 6, l = lit(), side = (q + k) % 2
      o += r(x, y + 10, 62, 34, l) + r(x + 20, y + 10, 1.6, 34, '#1b2c33') + r(x + 41, y + 10, 1.6, 34, '#1b2c33') + r(x + 74, y + 14, 24, 24, l) + r(x + 85.200, y + 14, 1.6, 24, '#1b2c33')
      o += r(x - 5, y + 46, 72, 5, c2) + `<path d="M${x - 4} ${y + 33}h70M${x - 4} ${y + 46}V${y + 33}M${x + 66} ${y + 46}V${y + 33}" stroke="#1b2c33" stroke-width="1.800" fill="none"/>`
      if (side) o += `<ellipse cx="${x + 8}" cy="${y + 40}" rx="10" ry="6" fill="#3f7a4a"/>` }
    o += r(x0, y + fh - 3, bw, 3, c2) }
  if (b.ground === 'shop') { o += r(x0, y0, bw, 76, '#22343c'); for (let q = 0; q < u * 2; q++) { const w = (bw - 24) / (u * 2), x = x0 + 12 + q * w; o += r(x + 5, y0 + 18, w - 10, 52, '#ffdf9f') + r(x + 5, y0 + 7, w - 10, 9, ['#b4552d', '#2d6b8a', '#6a8a2d'][q % 3]) } }
  else { o += r(x0, y0, bw, 76, '#142a34'); for (let q = 0; q <= u; q++) o += r(x0 + q * (bw - 14) / u, y0, 14, 76, c2); for (let q = 0; q < u; q++) { const x = x0 + 30 + q * uw, k = ['#d7dfe2', '#8e2f2a', '#33566b'][q % 3]; o += `<path d="M${x} ${y0 + 68}v-13q0-5 6-6l10-2 9-11h24l12 11 8 3q5 1 5 7v11z" fill="${k}"/><circle cx="${x + 17}" cy="${y0 + 68}" r="6.500" fill="#0c1a20"/><circle cx="${x + 57}" cy="${y0 + 68}" r="6.500" fill="#0c1a20"/>` } }
  o += r(x0 - 6, top - 8, bw + 12, 9, c2)
  const RF = roofs(b.roof); if (RF.includes('garden')) { for (let x = x0 + 14; x < x0 + bw * .55; x += 23) o += `<ellipse cx="${x}" cy="${top - 15}" rx="${11 + rn() * 5}" ry="${8 + rn() * 7}" fill="${rn() < .5 ? '#3f7a4a' : '#5b9150'}"/>`; const a = x0 + bw * .6, w = bw * .33; o += `<path d="M${a} ${top - 8}v-38M${a + w} ${top - 8}v-38M${a - 7} ${top - 46}h${w + 14}" stroke="${c2}" stroke-width="5" fill="none"/>`; for (let x = a; x < a + w; x += 11) o += r(x, top - 54, 4, 9, c2) }
  else if (RF.includes('hall')) o += r(x0 + bw * .2, top - 52, bw * .6, 45, c) + r(x0 + bw * .24, top - 42, bw * .52, 27, '#ffd894') + r(x0 + bw * .18, top - 56, bw * .64, 6, c2)
  o += r(x0 + bw - 62, top - 44, 34, 36, c2) + r(0, H - 34, W, 34, '#33454c') + r(0, H - 34, W, 4, '#7b8a8e'); for (let x = 20; x < W; x += 74) o += r(x, H - 16, 36, 3, '#c9d2d4')
  for (const x of [x0 - 46, x0 + bw + 44]) o += r(x - 3, H - 76, 6, 44, '#4a3524') + `<circle cx="${x}" cy="${H - 92}" r="27" fill="#2f5d3a"/><circle cx="${x + 12}" cy="${H - 108}" r="17" fill="#3f7a4a"/>`
  return `<svg class="bldg" viewBox="0 0 ${W} ${H}" role="img" aria-label="${label.replace(/["<>&]/g, '')}" xmlns="http://www.w3.org/2000/svg">${o}</svg>`
}

/** ল্যান্ড শেয়ার প্রজেক্টের কাজ, শুরু থেকে কত দিনে। সময় আনুমানিক, প্রতিটি তারিখ পরে বদলানো যায় */
export function steps(floors = 8) {
  const L = [[0, 'জমি সরেজমিনে দেখা ও মাপ নেওয়া', 'সামনের রাস্তার আসল প্রস্থ মাপুন, বর্ষায় পানি জমে কি না পাড়ায় জিজ্ঞাসা করুন'], [3, 'জমির মালিকের কাছ থেকে সব কাগজের কপি নেওয়া', 'দলিল, বায়া দলিল, খতিয়ান, নামজারি, খাজনা, ওয়ারিশ সনদ'], [10, 'উকিল দিয়ে কাগজ যাচাই', 'মামলা, বন্ধক বা অধিগ্রহণ আছে কি না'], [12, 'ভূমি অফিস ও সাব-রেজিস্ট্রি অফিসে তল্লাশি', ''], [15, 'রাজউকের ভূমি ব্যবহার ছাড়পত্রের আবেদন', 'কত তলা করা যাবে এখান থেকে ধারণা পাওয়া যায়'], [18, 'জমির দাম ও শর্ত ঠিক করা', ''], [20, 'শেয়ারের দাম ও কিস্তি চূড়ান্ত করা', 'প্রজেক্টের "দাম ও কিস্তি" পাতায় বসান'], [21, 'প্রজেক্ট সাইটে দেওয়া ও ফেসবুকে বুস্ট', ''], [25, 'আগ্রহীদের জমি দেখাতে নেওয়া', ''], [35, 'শেয়ার মালিকদের মিটিং ও লিখিত চুক্তি', 'চুক্তি উকিল দিয়ে লেখান'], [40, 'জমির বায়না দলিল', ''], [90, 'জমি রেজিস্ট্রি, দলিলে সব শেয়ার মালিকের নাম', ''], [100, 'নামজারির আবেদন', ''], [105, 'মাটি পরীক্ষা', ''], [112, 'স্থপতি ও প্রকৌশলী দিয়ে নকশা', ''], [150, 'রাজউকে নকশা জমা', ''], [235, 'নির্মাণ অনুমোদন হাতে নেওয়া', 'এর আগে নির্মাণ শুরু করবেন না'], [240, 'ঠিকাদার ঠিক করা ও লিখিত চুক্তি', ''], [250, 'সাইটে বেড়া, পানি ও বিদ্যুৎ', ''], [260, 'পাইলিং', ''], [310, 'ভিত ও গ্রেড বিম', ''], [350, 'নিচতলার ছাদ ঢালাই', '']]
  let d = 350; for (let i = 2; i <= floors + 1; i++) { d += 24; L.push([d, bnT(i) + ' তলার ছাদ ঢালাই', '']) }
  const e = d; for (const [a, t, n] of [[-60, 'লিফট ও জেনারেটরের অর্ডার', 'আসতে কয়েক মাস লাগে'], [20, 'ইটের গাঁথুনি শেষ', ''], [50, 'বিদ্যুৎ, পানি ও গ্যাসের লাইন', ''], [80, 'প্লাস্টার', ''], [130, 'টাইলস, দরজা, জানালা', ''], [170, 'রং ও ফিটিংস', ''], [185, 'লিফট ও জেনারেটর বসানো', ''], [200, 'বসবাস সনদের আবেদন', ''], [225, 'ফ্ল্যাট বণ্টনের দলিল', ''], [235, 'শেয়ার মালিকদের ফ্ল্যাট বুঝিয়ে দেওয়া', '']]) L.push([e + a, t, n])
  return L.sort((a, b) => a[0] - b[0])
}
const bnT = i => String(i).replace(/\d/g, d => '০১২৩৪৫৬৭৮৯'[d])
/** একটি বিক্রির ধাপ */
export const DSTEP = [[0, 'কাগজের কপি ক্রেতার উকিলকে দেওয়া'], [5, 'দাম ও শর্ত লিখিতভাবে ঠিক করা'], [7, 'বায়না দলিল'], [30, 'ক্রেতার ব্যাংকঋণের খোঁজ নেওয়া'], [60, 'রেজিস্ট্রি'], [62, 'কমিশন বুঝে নেওয়া'], [70, 'নামজারির আবেদন'], [75, 'চাবি ও কাগজ বুঝিয়ে দেওয়া']]
/** প্রতিদিনের রুটিন: [কত দিন পরপর, কাজ] */
export const ROUTINE = [['d', 'নতুন আগ্রহীদের কল করা, পারলে ১ ঘণ্টার মধ্যে'], ['d', 'ফেসবুক ইনবক্স ও কমেন্টের উত্তর'], ['w', 'পার্টনারদের কল: দাম আর খালি আছে কি না মিলিয়ে নেওয়া'], ['w', 'অন্তত ২টি নতুন সম্পত্তি যোগ করা'], ['w', 'বুস্টের ফল দেখে টাকা কমানো বা বাড়ানো'], ['m', 'মাসের আয়-খরচ মেলানো'], ['m', 'ব্যাকআপ নিজের কম্পিউটারে নামিয়ে রাখা']]
export const nextDate = (d, rep, day) => { let x = d; do x = rep === 'm' ? plus(x, 1) : new Date(Date.parse(x) + (rep === 'w' ? 7 : 1) * 864e5).toISOString().slice(0, 10); while (x <= day); return x }

/** কার সঙ্গে কোন সম্পত্তি মেলে। মিল ও অমিল দুটোই লেখে, যাতে কল করার আগে জানা থাকে */
export function match(l, p) {
  if (p.status === 'sold' || l.status === 'no' || ['jomi', 'sell'].includes(l.kind)) return null
  const x = l.x || {}, want = x.want?.length ? x.want : l.kind === 'flat' ? ['share', 'new', 'old'] : []; let s = 0; const yes = [], no = []
  if (+x.prop === p.id) { s += 5; yes.push('এটিই দেখতে চেয়েছেন') }
  if (want.length) { if (!want.includes(p.kind)) return +x.prop === p.id ? { s, yes, no } : null; s += 2; yes.push(KINDS[p.kind]?.[0]) }
  if (l.area && p.areaBn) { if (l.area.includes(p.areaBn) || (p.areaEn && l.area.toLowerCase().includes(p.areaEn.toLowerCase()))) { s += 3; yes.push(p.areaBn) } else { s -= 2; no.push('এলাকা আলাদা') } }
  const pr = N(p.price) / 1e5, mx = N(x.max), mn = N(x.min); if (pr && mx) { if (pr <= mx) { s += 3; yes.push('বাজেটে আছে') } else if (pr <= mx * 1.12) { s += 1; no.push('বাজেটের একটু বেশি') } else { s -= 4; no.push('বাজেটের বেশি') } } else if (pr && mn && pr >= mn * .85) { s += 1; yes.push('বাজেটে আছে') }
  const a = N(p.size), b = (String(l.size || '').replace(/[০-৯]/g, d => '০১২৩৪৫৬৭৮৯'.indexOf(d)).replace(/,/g, '').match(/\d{3,5}/g) || []).map(Number); if (a && b.length) { const lo = Math.min(...b) * .88, hi = Math.max(...b) * 1.12; if (a >= lo && a <= hi) { s += 2; yes.push('সাইজ মেলে') } else { s -= 1; no.push('সাইজ আলাদা') } }
  if (N(x.beds) && N(p.beds)) { if (N(p.beds) >= N(x.beds)) { s += 1; yes.push('ঘর যথেষ্ট') } else no.push('ঘর কম') }
  return s >= 3 ? { s, yes, no } : null
}

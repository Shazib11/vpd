// লেখা থেকে ৩ডি প্রজেক্ট: লেখা পড়া (parse), মাপ ঠিক করা (shape), কোন দিনে কতটুকু কাজ (phase)
// সার্ভার, অ্যাডমিন আর ৩ডি দৃশ্য (tools/3d) তিনটিই এখান থেকে নেয়। মাপ মিটারে, লেখা ফুটে।
import { AREAS } from './text.js'
export const FT = .3048, SFT = .092903, KATHA = 720
const BN = '০১২৩৪৫৬৭৮৯', en = s => String(s ?? '').replace(/[০-৯]/g, d => BN.indexOf(d)), n = x => { const v = parseFloat(en(x).replace(/,/g, '')); return isFinite(v) && v > 0 ? v : 0 }
export const ROOM = { living: ['বসার ঘর', 'Living'], dining: ['খাবার ঘর', 'Dining'], kitchen: ['রান্নাঘর', 'Kitchen'], bed: ['শোবার ঘর', 'Bedroom'], master: ['মাস্টার বেড', 'Master bed'], bath: ['বাথরুম', 'Bath'], foyer: ['প্রবেশ', 'Entry'], store: ['স্টোর', 'Store'], pray: ['নামাজের জায়গা', 'Prayer space'] }
export const RAIL = { glass: ['কাচের', 'Glass'], steel: ['লোহার', 'Steel'], wall: ['দেয়াল', 'Solid'] }
export const IMG = { land: 'জমির ছবি', top: 'উপর থেকে জমি (ম্যাপ বা ড্রোন)', front: 'ভবনের ছবি বা নকশা', plan: 'ফ্ল্যাটের নকশা', other: 'অন্য' }
/** অ্যাডমিন যা রাখে ও বাইরে যা যায়; আসল লেখা (src) কখনো বাইরে যায় না */
export const KEYS = { w: 6, l: 6, road: 6, corner: 1, face: 2, beds: 2, baths: 2, balc: 2, base: 1, rail: 5, rooms: 700, map: 60, pf: 1 }

/** বাংলা, ইংরেজি বা মেশানো লেখা থেকে তথ্য। শুধু যা লেখা আছে তা-ই ফেরত দেয় */
export function parse(src) {
  const s = ' ' + en(src).replace(/(\d),(?=\d)/g, '$1').replace(/[×✕]|(?<=\d)\s*[*]\s*(?=\d)/g, 'x').replace(/য়/g, 'য়').replace(/ড়/g, 'ড়') + ' ', o = { c: {}, b: {}, d3: {}, sched: {} }
  const g = (...R) => { for (const r of R) { const m = s.match(r); if (m) { const v = n(m[1]); if (v) return v } } return 0 }, has = r => r.test(s), NOT = '(?!\\s*(?:না|নেই|নাই|হবে না|থাকবে না|lagbe na|nai|hobe na|thakbe na))'
  const yes = r => new RegExp('(?:' + r + ')(?:ও|টা|টি)?' + NOT, 'i').test(s), U = '(?:ফুট|ফিট|feet|foot|fit|fut|ft|\')', F = '(?:তলা|তালা|tola|tala|storey|storied|stories|story|floors?)', D = '(\\d+(?:\\.\\d+)?)'
  // নাম
  let m = s.match(/(?:প্রজেক্ট(?:ের|র)?\s*নাম|প্রকল্পের\s*নাম|ভবনের\s*নাম|project(?:\s*er)?\s*na(?:me|m)|name|নাম|naam|nam)\s*(?:হলো|হবে|holo|hobe|is)?\s*[:=\-–]?\s*["“']?([^\n"”।,;]{2,60})/i)
  if (m) o.name = m[1].split(/[.।]\s/)[0].trim().replace(/\s+(?:হবে|hobe)$/i, '')
  for (const a of [...AREAS].sort((x, y) => y[1].length - x[1].length)) if (s.includes(a[1].replace(/য়/g, 'য়').replace(/ড়/g, 'ড়')) || s.includes(a[1]) || s.toLowerCase().includes(a[2].toLowerCase())) { o.areaBn = a[1]; o.areaEn = a[2]; break }
  // জমি
  const K = '(?:কাঠা|কাঠার|katha|kattha|kata|kahta)', L = '(লাখ|লক্ষ|lakh|lac|lak|কোটি|crore|koti)?'
  m = s.match(new RegExp('(?:প্রতি|per|proti)?\\s*' + K + '(?:\\s*(?:প্রতি|per|proti|এর|r|er))?\\s*(?:দাম|dam|price)?\\s*[:=]?\\s*' + D + '\\s*(লাখ|লক্ষ|lakh|lac|lak|কোটি|crore|koti)', 'i')); if (m) o.c.kprice = n(m[1]) * (/কোটি|crore|koti/i.test(m[2]) ? 100 : 1)
  o.c.katha = g(new RegExp(D + '\\s*' + K, 'i'), new RegExp('(?:জমি|land|jomi)\\s*[:=]?\\s*' + D + '\\s*' + K, 'i'))
  // ঘরের মাপ (নামসহ), বাকি থাকলে জমির মাপ
  const RN = [['master', 'মাস্টার\\s*(?:বেড(?:রুম)?|শোবার ঘর)?|master\\s*(?:bed(?:room)?)?'], ['bed', 'বেড(?:রুম)?|শোবার ঘর|bed(?:room|rum)?'], ['living', 'ড্রয়িং|লিভিং|বসার ঘর|drawing|living|droing'], ['dining', 'ডাইনিং|খাবার ঘর|dining'], ['kitchen', 'রান্নাঘর|রান্না ঘর|কিচেন|kitchen|kichen'], ['bath', 'বাথ(?:রুম)?|টয়লেট|bath(?:room)?|toilet|washroom'], ['store', 'স্টোর|store'], ['pray', 'নামাজ(?:ের)?\\s*(?:ঘর|জায়গা)?|prayer|namaz']], X = D + '\\s*' + U + '?\\s*(?:x|by|বাই|bai)\\s*' + D
  let rest = s; const rooms = []; for (const q of s.matchAll(new RegExp('(' + RN.map(r => r[1]).join('|') + ')(?:\\s*(?:room|রুম|ঘর))?\\s*(?:-?\\s*\\d\\s*(?=[:=(–-]))?\\s*[:=\\-–(]?\\s*' + X, 'gi'))) { const t = RN.find(r => new RegExp('^(?:' + r[1] + ')$', 'i').test(q[1].trim()))?.[0], a = n(q[2]), b = n(q[3]); if (t && a >= 3 && b >= 3 && a <= 60 && b <= 60) { rooms.push(`${t} ${a}x${b}`); rest = rest.replace(q[0], ' ') } }
  if (rooms.length > 1) o.d3.rooms = rooms.join('\n')
  for (const q of rest.matchAll(new RegExp(X, 'gi'))) { const a = n(q[1]), b = n(q[2]); if (a >= 18 && b >= 18 && a <= 400 && b <= 400) { o.d3.w = a; o.d3.l = b; break } }
  m = rest.match(new RegExp('(?:চওড়া|প্রস্থ|সামনে|chowra|width|front)\\s*[:=]?\\s*' + D + '\\s*' + U, 'i')); if (m && !o.d3.w && n(m[1]) >= 18) o.d3.w = n(m[1]); m = rest.match(new RegExp('(?:লম্বা|দৈর্ঘ্য|গভীর|lomba|length|depth)\\s*[:=]?\\s*' + D + '\\s*' + U, 'i')); if (m && !o.d3.l && n(m[1]) >= 18) o.d3.l = n(m[1])
  const RD = '(?:রাস্তা|রোড|road|rasta|rastar)'; o.d3.road = g(new RegExp(D + '\\s*' + U + '?\\s*(?:চওড়া|প্রশস্ত|wide|chowra|er)?\\s*(?:মেইন|main|পাকা|সামনের)?\\s*' + RD, 'i'), new RegExp(RD + '\\s*(?:চওড়া|width)?\\s*[:=]?\\s*' + D + '\\s*' + U, 'i')); if (o.d3.road > 200) o.d3.road = 0
  if (yes('কর্নার|কর্ণার|corner|korner')) o.d3.corner = '1'
  for (const [k, r] of [['se', 'দক্ষিণ[\\s-]*পূর্ব|south[\\s-]*east'], ['sw', 'দক্ষিণ[\\s-]*পশ্চিম|south[\\s-]*west'], ['s', 'দক্ষিণ|south|dokkhin|dokhin'], ['n', 'উত্তর|north|uttor'], ['e', 'পূর্ব|east|purbo'], ['w', 'পশ্চিম|west|poschim']]) if (new RegExp('(?:' + r + ')\\s*(?:মুখী|মুখি|মুখো|মুখ|দিক|facing|face|mukhi|muki)', 'i').test(s)) { o.d3.face = k; break }
  // ভবন: "G+8" মানে নিচতলা ও ৮ তলা; "৯ তলা" মানে নিচতলা ধরে ৯
  const gp = g(/(?:g|জি)\s*\+\s*(\d+)/i, new RegExp('নিচ\\s*তলা\\s*(?:\\+|ও|এবং|বাদে)\\s*(\\d+)', 'i')), ft = g(new RegExp('(\\d+)\\s*(?:টি\\s*)?' + F + '(?!\\s*(?:উপরে|ও\\s*\\d))', 'i')); if (gp) o.c.floors = gp; else if (ft > 1) o.c.floors = ft - 1
  o.c.units = g(new RegExp('(?:প্রতি|per|proti|each)\\s*(?:তলায়|তলা|তালায়|floor(?:\\s*e)?|tolay?|tola\\s*(?:te|y)?)\\s*(?:এ|e)?\\s*(\\d+)', 'i'), /(\d+)\s*(?:টি|টা|ta|ti)?\s*(?:ইউনিট|unit)s?/i, new RegExp('(\\d+)\\s*(?:টি|টা|ta|ti)?\\s*(?:ফ্ল্যাট|flat)s?\\s*(?:প্রতি|per|proti|each)\\s*(?:তলা|floor|tola)', 'i')); if (o.c.units > 12) o.c.units = 0
  o.c.size = g(/(\d{3,5})\s*(?:-\s*\d+\s*)?(?:বর্গ\s*ফুট|বর্গফিট|স্কয়ার\s*(?:ফুট|ফিট)|স্কয়ার\s*(?:ফুট|ফিট)|sq\.?\s*f(?:ee)?t|sqft|sft|square\s*f(?:ee|oo)?t|skf|borgo\s*fut)/i); if (o.c.size > 9000) o.c.size = 0
  o.d3.beds = g(/(\d)\s*(?:টি|টা|ta|ti)?\s*(?:বেড|শোবার ঘর|bed)/i); o.d3.baths = g(/(\d)\s*(?:টি|টা|ta|ti)?\s*(?:বাথ|টয়লেট|bath|toilet)/i); o.d3.balc = g(/(\d)\s*(?:টি|টা|ta|ti)?\s*(?:বারান্দা|ব্যালকনি|balcon|baranda|verandah?)/i)
  o.b.lifts = g(/(\d)\s*(?:টি|টা|ta|ti)?\s*(?:লিফট|lift|elevator)/i) || (yes('লিফট|lift') ? 1 : 0)
  if (yes('বেজমেন্ট|বেসমেন্ট|basement')) o.d3.base = '1'
  if (yes('দোকান|শপ|shops?\\b|dokan|মার্কেট')) o.b.ground = 'shop'; else if (yes('পার্কিং|গ্যারেজ|গাড়ি রাখার|parking|garage')) o.b.ground = 'park'
  if (yes('সুইমিং|swimming|\\bpool')) o.b.roof = 'pool'; else if (yes('কমিউনিটি|community|হল\\s*রুম')) o.b.roof = 'hall'; else if (yes('ছাদ\\s*বাগান|ছাদে\\s*বাগান|roof(?:top)?\\s*garden|chad\\s*bagan|chade\\s*bagan')) o.b.roof = 'garden'
  if (has(/লাল\s*ইট|ইটের|brick|lal\s*it/i)) o.b.col = 'brick'; else if (has(/কাঠের|বাদামি|wood|badami|brown/i)) o.b.col = 'wood'; else if (has(/ধূসর|ছাই|gr[ae]y/i)) o.b.col = 'grey'; else if (has(/সবুজ(?:াভ)?\s*(?:রং|রঙ)|green\s*colou?r/i)) o.b.col = 'green'; else if (has(/সাদা|white|shada|sada/i)) o.b.col = 'white'
  if (has(/(?:কাচ|কাঁচ|গ্লাস|glass|kach)(?:ের|er)?\s*(?:বারান্দা|রেলিং|ব্যালকনি|railing|balcon|baranda)/i)) o.d3.rail = 'glass'
  // টাকা
  const mon = (r, div = 1) => { const q = s.match(new RegExp(r + '\\s*(?:মানি|money|মূল্য)?\\s*[:=]?\\s*' + D + '\\s*' + L, 'i')); return q ? n(q[1]) * (/কোটি|crore|koti/i.test(q[2] || '') ? 100 : 1) / div : 0 }
  o.sched.book = mon('(?:বুকিং|booking)'); if (o.sched.book > 500) o.sched.book /= 1e5
  o.c.fee = mon('(?:সার্ভিস(?:\\s*চার্জ)?|সেবা|service(?:\\s*charge)?)'); if (o.c.fee > 500) o.c.fee /= 1e5
  o.c.rate = g(new RegExp('(?:নির্মাণ|নির্মাণ খরচ|construction(?:\\s*cost)?|nirman)\\s*(?:খরচ|khoroch|cost)?\\s*(?:প্রতি\\s*(?:বর্গ\\s*ফুট|স্কয়ার\\s*ফিট)|per\\s*(?:sqft|sft))?\\s*[:=]?\\s*(\\d{4,5})', 'i'))
  o.sched.down = g(/(?:ডাউন\s*পেমেন্ট|down\s*payment|প্রথম\s*কিস্তি)\s*[:=]?\s*(\d+)\s*(?:%|শতাংশ|ভাগ|percent)/i); o.sched.months = g(/(\d+)\s*(?:টি|টা|ta|ti)?\s*(?:মাস(?:ে|ের)?|mas(?:er|e)?|months?|মাসিক)\s*(?:কিস্তি|kisti|instal)?/i, /(\d+)\s*(?:টি|টা|ta|ti)?\s*(?:কিস্তি|kisti|instal)/i); if (o.sched.months > 120) o.sched.months = 0
  const fe = []; for (const [r, b, e] of [['জেনারেটর|generator', 'জেনারেটর', 'Generator'], ['সিসি\\s*(?:ক্যামেরা|টিভি)|cc\\s*(?:tv|camera)', 'সিসি ক্যামেরা', 'CCTV'], ['ইন্টারকম|intercom', 'ইন্টারকম', 'Intercom'], ['জিম|gym', 'জিম', 'Gym'], ['সোলার|solar', 'সোলার প্যানেল', 'Solar panels'], ['দারোয়ান|গার্ড|guard|security', 'সার্বক্ষণিক নিরাপত্তা', 'Security guard'], ['নামাজ|prayer|namaz', 'নামাজের জায়গা', 'Prayer space'], ['ফায়ার|অগ্নি|fire', 'আগুন নেভানোর ব্যবস্থা', 'Fire safety'], ['খেলার জায়গা|play\\s*(?:area|zone|ground)', 'বাচ্চাদের খেলার জায়গা', 'Children’s play area']]) if (yes(r.replace(/য়/g, 'য়'))) fe.push([b, e])
  if (fe.length) { o.featBn = fe.map(x => x[0]).join('\n'); o.featEn = fe.map(x => x[1]).join('\n') }
  for (const q of ['c', 'b', 'd3', 'sched']) for (const k in o[q]) if (!o[q][k]) delete o[q][k]; else o[q][k] = String(o[q][k])
  return o
}

const clamp = (x, a, b) => Math.min(b, Math.max(a, x))
/** ঘরগুলোর জায়গা। u = চওড়ার দিকে, v = বাইরের দেয়াল থেকে ভেতরে। তিন সারি: বাইরে, মাঝে, ভেতরে */
export function rooms(d, fw, fd) {
  const own = String(d.rooms || '').split('\n').map(l => l.trim().match(/^(\w+)\s+([\d.]+)x([\d.]+)$/)).filter(m => m && ROOM[m[1]]).map(m => ({ t: m[1], a: +m[2], b: +m[3] })), sz = +d.size || 1200, B = clamp(+d.beds || own.filter(r => /bed|master/.test(r.t)).length || (sz < 850 ? 2 : sz < 1800 ? 3 : 4), 1, 6), H = clamp(+d.baths || own.filter(r => r.t === 'bath').length || Math.min(B, B > 2 ? 3 : 2), 1, 5)
  const W = { living: 1.3, master: 1.3, bed: 1, dining: 1.25, kitchen: .7, bath: .4, foyer: .34, store: .3, pray: .4 }, take = t => { let i = own.findIndex(r => r.t === t); if (i < 0 && t === 'master') i = own.findIndex(r => r.t === 'bed'); return i < 0 ? { t } : { ...own.splice(i, 1)[0], t } }, R = (t) => { const r = take(t); return { ...r, s: r.a ? clamp(r.a * r.b / 120, .25, 3.5) : W[t] } }
  const row = [[R('living')], [R('dining')], [R('kitchen'), R('foyer')]]; let b = B, h = H
  if (b) { row[0].push(R('master')); b--; if (h) { row[1].push(R('bath')); h-- } }
  if (b > 2) { row[0].splice(1, 0, R('bed')); b-- }
  while (b > 0) { row[2].push(R('bed')); b--; if (h) { row[2].splice(-1, 0, R('bath')); h-- } } while (h-- > 0) row[1].push(R('bath'))
  for (const t of ['store', 'pray']) if (own.some(r => r.t === t)) row[1].push(R(t))
  const MN = { living: 3, master: 3, bed: 2.7, dining: 2.6, kitchen: 1.9, bath: 1.3, foyer: 1.2, store: 1.2, pray: 1.4 }, need = r => r.reduce((q, x) => q + MN[x.t], 0)
  for (const t of ['bath', 'bath', 'kitchen']) if (need(row[2]) > fw) { const k = row[2].findIndex(x => x.t === t); if (k >= 0) row[1].push(...row[2].splice(k, 1)) }
  const S = row.map(r => r.reduce((a, x) => a + x.s, 0)), out = [], hs = [.37, .24, .39], hT = 1; let v = 0
  row.forEach((r, i) => { const rh = fd * hs[i] / hT; let u = 0; const mn = r.map(x => Math.max(x.s / S[i], MN[x.t] * .97 / fw)), mT = mn.reduce((a, x) => a + x, 0); r.forEach((x, k) => { const w = fw * mn[k] / mT; out.push({ t: x.t, dim: x.a ? [x.a, x.b] : null, x: u, y: v, w, h: rh, r: i }); u += w }); v += rh })
  return out
}
/** সব মাপ: জমি, ভবন, ফ্ল্যাটের ঘর, লিফট-সিঁড়ির জায়গা। over = জমিতে এত বড় ভবন আঁটছে না */
export function shape(d) {
  const N = k => n(d[k]), floors = clamp(Math.round(N('floors')) || 8, 1, 20), units = clamp(Math.round(N('units')) || 2, 1, 8), size = N('size') || 1200; let w = N('w'), l = N('l'), katha = N('katha')
  const A = (katha || (w && l ? w * l / KATHA : 5)) * KATHA; if (w && !l) l = A / w; else if (l && !w) w = A / l; else if (!w) { w = Math.round(Math.sqrt(A * .68)); l = A / w }
  const pw = w * FT, pl = l * FT, road = clamp(N('road') || 20, 8, 100) * FT, a = size * .85 * SFT, st = 2.7, side = Math.min(1, pw * .07), mW = pw - 2 * side, mD = pl - 2.9
  let best = null; for (const [c, r] of units === 1 ? [[1, 1]] : units === 2 ? [[2, 1], [1, 2]] : [[Math.ceil(units / 2), 2]]) { let W = clamp(Math.sqrt(c * r * a * mW / Math.max(4, mD - st)), Math.min(mW, 5), mW), D = c * r * a / W + st; if (D > mD) { W = Math.min(mW, c * r * a / Math.max(3, mD - st)); D = c * r * a / W + st } const over = D > mD + .25 || W > mW + .1, fw = W / c, fd = (D - st) / r, q = Math.abs(Math.log(fw / fd)) + (over ? 5 : 0); if (!best || q < best.q) best = { c, r, W, D: Math.min(D, mD), over, q, need: D * W } }
  const { c, r, W, D, over } = best, fw = W / c, fd = (D - st) / r, F = []
  for (let i = 0; i < units; i++) { const back = r === 2 && i >= c, k = back ? i - c : i, last = back && units % 2 && c > 1; F.push({ i, u: String.fromCharCode(65 + i), x: -W / 2 + k * fw + (last ? fw / 2 * (c - (units - c)) : 0), z: back ? -D / 2 : D / 2, back, w: fw, d: fd, L: !last && k === 0, R: !last && k === c - 1 }) }
  const cz = r === 1 ? -D / 2 + st / 2 : 0 // সিঁড়ি ও লিফটের ফালি
  return { w, l, katha: katha || Math.round(w * l / KATHA * 10) / 10, pw, pl, road, floors, units, size, W, D, fw, fd, st, cz, F, over, cover: Math.round(W * D / (pw * pl) * 100), bz: (1.7 - 1.2) / -2, fh: 3.05, gh: 3.6, rooms: rooms(d, fw, fd) }
}
/** কোন দিনে ভবন কতটুকু উঠেছে; দিনগুলো biz.js-এর steps()-এর সঙ্গে মেলানো */
export const endDay = f => 350 + 24 * f + 235
export function phase(day, f) {
  const e = 350 + 24 * f, k = (a, b) => clamp((day - a) / (b - a), 0, 1), L = [[0, 'জমি দেখা ও কাগজ যাচাই', 'Seeing the land, checking papers'], [35, 'শেয়ার মালিকদের চুক্তি', 'Agreement between share owners'], [90, 'জমি রেজিস্ট্রি, সবার নামে', 'Land registered in every owner’s name'], [105, 'মাটি পরীক্ষা ও নকশা', 'Soil test and design'], [150, 'রাজউকের অনুমোদনের অপেক্ষা', 'Waiting for RAJUK approval'], [240, 'ঠিকাদার ও সাইট তৈরি', 'Contractor and site set-up'], [260, 'পাইলিং', 'Piling'], [310, 'ভিত ও গ্রেড বিম', 'Foundation and grade beams'], [350, 'তলায় তলায় ছাদ ঢালাই', 'Casting floor by floor'], [e, 'ইটের গাঁথুনি শেষ করা', 'Finishing the brickwork'], [e + 20, 'বিদ্যুৎ, পানি ও গ্যাসের লাইন, প্লাস্টার', 'Wiring, plumbing and plaster'], [e + 80, 'টাইলস, দরজা, জানালা', 'Tiles, doors and windows'], [e + 130, 'রং, ফিটিংস ও লিফট', 'Paint, fittings and lift'], [e + 185, 'বসবাস সনদ ও বণ্টনের দলিল', 'Occupancy certificate and flat deeds'], [e + 235, 'ফ্ল্যাট বুঝিয়ে দেওয়া', 'Handover']]
  let i = 0; while (i < L.length - 1 && day >= L[i + 1][0]) i++
  return { t: L[i].slice(1), pile: k(255, 310), base: k(305, 345), frame: day < 335 ? 0 : clamp((day - 326) / 24, 0, f + 1), skin: clamp((day - 430) / Math.max(24, e + 20 - 430), 0, 1) * (f + 1), win: k(e + 85, e + 125), paint: k(e + 130, e + 172), roof: k(e + 150, e + 200) }
}
/** সাইটে যা যায় */
export function pub3(p, x) {
  const o = {}; for (const k in KEYS) if (p.d3?.[k]) o[k] = p.d3[k]
  for (const k of ['katha', 'floors', 'units', 'size']) o[k] = p.c?.[k] || p.b?.[k] || ''
  for (const k of ['col', 'ground', 'roof', 'lifts']) o[k] = p.b?.[k] || ''
  o.imgs = p.d3?.imgs || []; o.walls = p.d3?.walls || ''; o.crop = p.d3?.crop || ''; o.start = p.sched?.start || ''; return Object.assign(o, x)
}
/** নমুনা পাতা /3d/ */
export const DEMO = `প্রজেক্টের নাম: নমুনা ভবন
৫ কাঠা জমি, ৪৫ x ৮০ ফুট, সামনে ২৫ ফুট রাস্তা, দক্ষিণমুখী, কর্নার প্লট
৯ তলা ভবন, প্রতি তলায় ২টি ফ্ল্যাট, ১২৫০ বর্গফুট, ৩ বেড ৩ বাথ ২ বারান্দা
নিচতলায় পার্কিং, ছাদে বাগান, ২টি লিফট, জেনারেটর, সিসি ক্যামেরা
প্রতি কাঠা ৬০ লাখ, নির্মাণ খরচ ২৮০০ টাকা, বুকিং ৫ লাখ, ৩০ মাসে কিস্তি`

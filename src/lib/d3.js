// লেখা থেকে ৩ডি প্রজেক্ট: লেখা পড়া (parse), মাপ ঠিক করা (shape), কোন দিনে কতটুকু কাজ (phase)
// সার্ভার, অ্যাডমিন আর ৩ডি দৃশ্য (tools/3d) তিনটিই এখান থেকে নেয়। মাপ মিটারে, লেখা ফুটে।
import { AREAS } from './text.js'
import { ROOF, roofs } from './biz.js'
export const FT = .3048, SFT = .092903, KATHA = 720
const BN = '০১২৩৪৫৬৭৮৯', en = s => String(s ?? '').replace(/[০-৯]/g, d => BN.indexOf(d)), n = x => { const v = parseFloat(en(x).replace(/,/g, '')); return isFinite(v) && v > 0 ? v : 0 }
export const ROOM = { living: ['বসার ঘর', 'Living'], dining: ['খাবার ঘর', 'Dining'], kitchen: ['রান্নাঘর', 'Kitchen'], bed: ['শোবার ঘর', 'Bedroom'], master: ['মাস্টার বেড', 'Master bed'], bath: ['বাথরুম', 'Bath'], foyer: ['প্রবেশ', 'Entry'], corr: ['করিডর', 'Passage'], store: ['স্টোর', 'Store'], pray: ['নামাজের জায়গা', 'Prayer space'] }
export const RAIL = { glass: ['কাচের', 'Glass'], steel: ['লোহার', 'Steel'], wall: ['দেয়াল', 'Solid'] }
export const IMG = { land: 'জমির ছবি', top: 'উপর থেকে জমি (ম্যাপ বা ড্রোন)', front: 'ভবনের ছবি বা নকশা', plan: 'ফ্ল্যাটের নকশা', draw: 'প্রকৌশলীর আঁকা পাতা', other: 'অন্য' }
/** অ্যাডমিন যা রাখে ও বাইরে যা যায়; আসল লেখা (src) কখনো বাইরে যায় না */
/** ভবনের ধরন: নাম, English, এক লাইনে কী আছে */
export const STYLE = { glass: ['ফিউচার গ্লাস', 'Future Glass', 'ঢেউ খেলানো বারান্দা, বড় কাচ', 'Flowing balconies, tall glass'], green: ['গ্রিন টাওয়ার', 'Green Tower', 'প্রতি তলায় গাছ, পাথর ও কাঠ', 'Planted terraces, stone and wood'], classic: ['ক্লাসিক লাক্সারি', 'Classic Luxury', 'খিলান জানালা, পাথরের নকশা', 'Arched windows, carved stone'], '': ['সাধারণ', 'Standard', 'এখনকার চেনা নকশা', 'The usual look'] }
export const KEYS = { style: 7, w: 6, l: 6, road: 6, roadB: 6, roadL: 6, roadR: 6, corner: 1, face: 2, beds: 2, baths: 2, balc: 2, base: 1, rail: 5, rooms: 700, map: 60, pf: 1, hid: 1 }

/** বাংলা, ইংরেজি বা মেশানো লেখা থেকে তথ্য। শুধু যা লেখা আছে তা-ই ফেরত দেয় */
export function parse(src) {
  let s = ' ' + en(src).replace(/(\d),(?=\d)/g, '$1').replace(/[×✕]|(?<=\d)\s*[*]\s*(?=\d)/g, 'x').replace(/য়/g, 'য়').replace(/ড়/g, 'ড়') + ' ', o = { c: {}, b: {}, d3: {}, sched: {} }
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
  m = rest.match(new RegExp('(?:চওড়া|প্রস্থ|সামনে|chowra|width|front)\\s*[:=]?\\s*' + D + '\\s*' + U + '(?!\\s*(?:চওড়া\\s*|wide\\s*)?(?:রাস্তা|রোড|road|rasta))', 'i')); if (m && !o.d3.w && n(m[1]) >= 18) o.d3.w = n(m[1]); m = rest.match(new RegExp('(?:লম্বা|দৈর্ঘ্য|গভীর|lomba|length|depth)\\s*[:=]?\\s*' + D + '\\s*' + U, 'i')); if (m && !o.d3.l && n(m[1]) >= 18) o.d3.l = n(m[1])
  // পেছনে, ডানে, বামে রাস্তা
  for (const [k, w] of [['roadB', 'পিছনে|পেছনে|পিছনের|পেছনের|pisone|pichone|pechone|back(?:side)?|rear'], ['roadR', 'ডানে|ডান\\s*(?:পাশে|দিকে)|dane|dan\\s*(?:pashe|dike)|right(?:\\s*side)?'], ['roadL', 'বামে|বাম\\s*(?:পাশে|দিকে)|বাঁয়ে|bame|bam\\s*(?:pashe|dike)|left(?:\\s*side)?']]) { const q = rest.match(new RegExp('(?:' + w + ')(?:ও|o)?\\s*[:=]?\\s*' + D + '\\s*' + U + '?(?:\\s*(?:চওড়া|wide|er|এর))?(?:\\s*(?:রাস্তা|রোড|road|rasta))?', 'i')); if (q && n(q[1]) >= 4 && n(q[1]) <= 200) { o.d3[k] = n(q[1]); rest = rest.replace(q[0], ' ') } }
  { const q = rest.match(new RegExp('(?:সামনে|সামনের|samne|front)\\s*[:=]?\\s*' + D + '\\s*' + U + '?\\s*(?:চওড়া|wide)?\\s*(?:রাস্তা|রোড|road|rasta)', 'i')); if (q) o.d3.road = n(q[1]) }
  const s0 = s; s = rest; const RD = '(?:রাস্তা|রোড|road|rasta|rastar)'; o.d3.road ||= g(new RegExp(D + '\\s*' + U + '?\\s*(?:চওড়া|প্রশস্ত|wide|chowra|er)?\\s*(?:মেইন|main|পাকা|সামনের)?\\s*' + RD, 'i'), new RegExp(RD + '\\s*(?:চওড়া|width)?\\s*[:=]?\\s*' + D + '\\s*' + U, 'i')); if (o.d3.road > 200) o.d3.road = 0
  s = s0; if (yes('কর্নার|কর্ণার|corner|korner') && !o.d3.roadL && !o.d3.roadR) o.d3.roadR = o.d3.road ? Math.round(o.d3.road * .8) : 16
  for (const [k, r] of [['se', 'দক্ষিণ[\\s-]*পূর্ব|south[\\s-]*east'], ['sw', 'দক্ষিণ[\\s-]*পশ্চিম|south[\\s-]*west'], ['s', 'দক্ষিণ|south|dokkhin|dokhin'], ['n', 'উত্তর|north|uttor'], ['e', 'পূর্ব|east|purbo'], ['w', 'পশ্চিম|west|poschim']]) if (new RegExp('(?:' + r + ')\\s*(?:মুখী|মুখি|মুখো|মুখ|দিক|facing|face|mukhi|muki)', 'i').test(s)) { o.d3.face = k; break }
  // ভবন: "G+8" মানে নিচতলা ও ৮ তলা; "৯ তলা" মানে নিচতলা ধরে ৯
  const gp = g(/(?:g|জি)\s*\+\s*(\d+)/i, new RegExp('নিচ\\s*তলা\\s*(?:\\+|ও|এবং|বাদে)\\s*(\\d+)', 'i')), ft = g(new RegExp('(\\d+)\\s*(?:টি\\s*)?' + F + '(?!\\s*(?:উপরে|ও\\s*\\d))', 'i')); if (gp) o.c.floors = gp; else if (ft > 1) o.c.floors = ft - 1
  o.c.units = g(new RegExp('(?:প্রতি|per|proti|each)\\s*(?:তলায়|তলা|তালায়|floor(?:\\s*e)?|tolay?|tola\\s*(?:te|y)?)\\s*(?:এ|e)?\\s*(\\d+)', 'i'), /(\d+)\s*(?:টি|টা|ta|ti)?\s*(?:ইউনিট|unit)s?/i, new RegExp('(\\d+)\\s*(?:টি|টা|ta|ti)?\\s*(?:ফ্ল্যাট|flat)s?\\s*(?:প্রতি|per|proti|each)\\s*(?:তলা|floor|tola)', 'i')); if (o.c.units > 12) o.c.units = 0
  o.c.size = g(/(\d{3,5})\s*(?:-\s*\d+\s*)?(?:বর্গ\s*ফুট|বর্গফিট|স্কয়ার\s*(?:ফুট|ফিট)|স্কয়ার\s*(?:ফুট|ফিট)|sq\.?\s*f(?:ee)?t|sqft|sft|square\s*f(?:ee|oo)?t|skf|borgo\s*fut)/i); if (o.c.size > 9000) o.c.size = 0
  o.d3.beds = g(/(\d)\s*(?:টি|টা|ta|ti)?\s*(?:বেড|শোবার ঘর|bed)/i); o.d3.baths = g(/(\d)\s*(?:টি|টা|ta|ti)?\s*(?:বাথ|টয়লেট|bath|toilet)/i); o.d3.balc = g(/(\d)\s*(?:টি|টা|ta|ti)?\s*(?:বারান্দা|ব্যালকনি|balcon|baranda|verandah?)/i)
  o.b.lifts = g(/(\d)\s*(?:টি|টা|ta|ti)?\s*(?:লিফট|lift|elevator)/i) || (yes('লিফট|lift') ? 1 : 0)
  if (yes('বেজমেন্ট|বেসমেন্ট|basement')) o.d3.base = '1'
  if (yes('দোকান|শপ|shops?\\b|dokan|মার্কেট')) o.b.ground = 'shop'; else if (yes('পার্কিং|গ্যারেজ|গাড়ি রাখার|parking|garage')) o.b.ground = 'park'
  const rf = [['garden', '(?:ছাদ|ছাদে)\\s*বাগান|বাগান|garden|bagan'], ['pool', 'সুইমিং|swimming|swiming|\\bpool'], ['hall', 'কমিউনিটি|community|হল\\s*রুম'], ['seat', 'বসার\\s*জায়গা|seating|sitting'], ['bbq', 'বারবিকিউ|bbq|barbe[cq]ue'], ['gym', 'জিম|\\bgym'], ['play', 'খেলার\\s*জায়গা|play\\s*(?:area|zone|ground)|khelar'], ['pray', 'নামাজের\\s*জায়গা|prayer\\s*(?:space|area)|namaz'], ['wash', 'কাপড়\\s*শুকা|drying'], ['solar', 'সোলার|solar']].filter(([, r]) => yes(r.replace(/য়/g, 'য়').replace(/ড়/g, 'ড়'))).map(x => x[0]); if (rf.length) o.b.roof = rf.join(',')
  if (has(/লাল\s*ইট|ইটের|brick|lal\s*it/i)) o.b.col = 'brick'; else if (has(/কাঠের|বাদামি|wood|badami|brown/i)) o.b.col = 'wood'; else if (has(/ধূসর|ছাই|gr[ae]y/i)) o.b.col = 'grey'; else if (has(/সবুজ(?:াভ)?\s*(?:রং|রঙ)|green\s*colou?r/i)) o.b.col = 'green'; else if (has(/সাদা|white|shada|sada/i)) o.b.col = 'white'
  if (has(/(?:কাচ|কাঁচ|গ্লাস|glass|kach)(?:ের|er)?\s*(?:বারান্দা|রেলিং|ব্যালকনি|railing|balcon|baranda)/i)) o.d3.rail = 'glass'
  // টাকা
  const mon = (r, div = 1) => { const q = s.match(new RegExp(r + '\\s*(?:মানি|money|মূল্য)?\\s*[:=]?\\s*' + D + '\\s*' + L, 'i')); return q ? n(q[1]) * (/কোটি|crore|koti/i.test(q[2] || '') ? 100 : 1) / div : 0 }
  o.sched.book = mon('(?:বুকিং|booking)'); if (o.sched.book > 500) o.sched.book /= 1e5
  o.c.fee = mon('(?:সার্ভিস(?:\\s*চার্জ)?|সেবা|service(?:\\s*charge)?)'); if (o.c.fee > 500) o.c.fee /= 1e5
  o.c.rate = g(new RegExp('(?:নির্মাণ|নির্মাণ খরচ|construction(?:\\s*cost)?|nirman)\\s*(?:খরচ|khoroch|cost)?\\s*(?:প্রতি\\s*(?:বর্গ\\s*ফুট|স্কয়ার\\s*ফিট)|per\\s*(?:sqft|sft))?\\s*[:=]?\\s*(\\d{4,5})', 'i'))
  o.sched.down = g(/(?:ডাউন\s*পেমেন্ট|down\s*payment|প্রথম\s*কিস্তি)\s*[:=]?\s*(\d+)\s*(?:%|শতাংশ|ভাগ|percent)/i); o.sched.months = g(/(\d+)\s*(?:টি|টা|ta|ti)?\s*(?:মাস(?:ে|ের)?|mas(?:er|e)?|months?|মাসিক)\s*(?:কিস্তি|kisti|instal)?/i, /(\d+)\s*(?:টি|টা|ta|ti)?\s*(?:কিস্তি|kisti|instal)/i); if (o.sched.months > 12) o.sched.months = 0 // লম্বা কিস্তি নির্মাণের, সেটা পরে ঠিক হয়
  const fe = []; for (const [r, b, e] of [['জেনারেটর|generator', 'জেনারেটর', 'Generator'], ['সিসি\\s*(?:ক্যামেরা|টিভি)|cc\\s*(?:tv|camera)', 'সিসি ক্যামেরা', 'CCTV'], ['ইন্টারকম|intercom', 'ইন্টারকম', 'Intercom'], ['দারোয়ান|গার্ড|guard|security', 'সার্বক্ষণিক নিরাপত্তা', 'Security guard'], ['ফায়ার|অগ্নি|fire', 'আগুন নেভানোর ব্যবস্থা', 'Fire safety'], ]) if (yes(r.replace(/য়/g, 'য়'))) fe.push([b, e])
  if (fe.length) { o.featBn = fe.map(x => x[0]).join('\n'); o.featEn = fe.map(x => x[1]).join('\n') }
  for (const q of ['c', 'b', 'd3', 'sched']) for (const k in o[q]) if (!o[q][k]) delete o[q][k]; else o[q][k] = String(o[q][k])
  return o
}

const clamp = (x, a, b) => Math.min(b, Math.max(a, x))
/** সাইজ থেকে নিজে ঠিক করা ঘরের সংখ্যা */
export const autoRooms = z => z < 620 ? [1, 1, 1] : z < 900 ? [2, 2, 1] : z < 1150 ? [3, 2, 2] : z < 1750 ? [3, 3, 2] : z < 2500 ? [4, 4, 3] : [5, 5, 3]
/** ঘরগুলোর জায়গা। u = চওড়ার দিকে, v = বাইরের দেয়াল থেকে ভেতরে।
 * বাইরে: বসার ঘর ও মাস্টার বেড; মাঝে: খাবার ঘর, করিডর, মাস্টারের বাথ; ভেতরে: রান্নাঘর, প্রবেশ, বাকি শোবার ঘর। সব ঘরের দরজা খাবার ঘর বা করিডরে */
export function rooms(d, fw, fd) {
  const own = String(d.rooms || '').split('\n').map(l => l.trim().match(/^(\w+)\s+([\d.]+)x([\d.]+)$/)).filter(m => m && ROOM[m[1]]).map(m => ({ t: m[1], a: +m[2], b: +m[3] })), sz = +d.size || 1200, au = autoRooms(sz), B = clamp(+d.beds || own.filter(r => /bed|master/.test(r.t)).length || au[0], 1, 6), H = clamp(+d.baths || own.filter(r => r.t === 'bath').length || au[1], 1, 6)
  const W = { living: 1.3, master: 1.3, bed: 1, dining: 1.25, kitchen: .5, bath: .3, foyer: 0, store: .2, pray: .3 }, MN = { living: 3, master: 3, bed: 2.65, dining: 2.6, kitchen: 1.95, bath: 1.35, foyer: 1.2, store: 1.2, pray: 1.4 }, R = t => { let i = own.findIndex(r => r.t === t); if (i < 0 && t === 'master') i = own.findIndex(r => r.t === 'bed'); const o = i < 0 ? {} : own.splice(i, 1)[0]; return { a: o.a, b: o.b, t, s: o.a && W[t] ? clamp(o.a * o.b / 120, .2, 3) : W[t] } }
  const lay = L => { const need = L.reduce((q, x) => q + MN[x.t], 0), ex = fw - need, S = L.reduce((q, x) => q + x.s, 0) || 1; let u = 0; for (const x of L) { x.w = ex >= 0 ? MN[x.t] + ex * x.s / S : MN[x.t] * fw / need; x.x = u; u += x.w } return ex }
  const outer = [R('living')], beds = B - 1, front = B >= 4 && fw >= 8.7 ? 1 : 0; for (let i = 0; i < front; i++) outer.push(R('bed')); outer.push(R('master')); lay(outer)
  const ms = outer[outer.length - 1], room = fw - (ms.x + 1.05); let h = H, band = clamp(fd * .25, 2.2, 3.4), bb = 0
  const kit = R('kitchen'), inner = [kit, R('foyer')]; for (let i = 0; i < beds - front; i++) inner.push(R('bed')); if (H > 1) { bb = 1; h-- } // মাস্টারের নিজের বাথ
  let ir = (fd - band) * .51, stack = 0; if (h && ir >= 3.3) { stack = 1; h-- } if (h && room >= 2.75) { bb++; h-- }
  while (h-- > 0) inner.splice(Math.max(2, inner.length - 1), 0, R('bath'))
  lay(inner); const ext = ['store', 'pray'].filter(t => own.some(r => r.t === t)).map(R), bw = Math.min(1.8, room / Math.max(1, bb)), dw = fw - bb * bw - ext.reduce((q, x) => q + MN[x.t], 0), far = inner.some(x => x.t !== 'foyer' && Math.min(x.x + x.w, dw) - x.x < 1), co = (bb || ext.length) && (far || bb > 1 || ext.length) ? 1.1 : 0; if (co) band = Math.max(band, 2.5); ir = (fd - band) * .51; const of = fd - band - ir, out = []
  const put = (x, X, Y, w, hh, r) => out.push({ t: x.t, dim: x.a ? [x.a, x.b] : null, x: X, y: Y, w, h: hh, r })
  for (const x of outer) put(x, x.x, 0, x.w, of, 0)
  put(R('dining'), 0, of, dw, band, 1); let u = dw; for (const x of ext) { put(x, u, of, MN[x.t], band - co, 1); u += MN[x.t] } for (let i = 0; i < bb; i++) { put(R('bath'), u, of, bw, band - co, 1); u += bw } if (co) put({ t: 'corr' }, dw, of + band - co, fw - dw, co, 1)
  const y2 = of + band; for (const x of inner) if (x === kit && stack) { const kh = ir - clamp(ir * .4, 1.35, 1.7); put(x, x.x, y2, x.w, kh, 2); put(R('bath'), x.x, y2 + kh, x.w, ir - kh, 2) } else put(x, x.x, y2, x.w, ir, 2)
  return out
}
/** সব মাপ: জমি, ভবন, ফ্ল্যাটের ঘর, লিফট-সিঁড়ির জায়গা। over = জমিতে এত বড় ভবন আঁটছে না */
export function shape(d) {
  const N = k => n(d[k]), floors = clamp(Math.round(N('floors')) || 8, 1, 20), units = clamp(Math.round(N('units')) || 2, 1, 8), size = N('size') || 1200; let w = N('w'), l = N('l'), katha = N('katha')
  const A = (katha || (w && l ? w * l / KATHA : 5)) * KATHA; if (w && !l) l = A / w; else if (l && !w) w = A / l; else if (!w) { w = Math.round(Math.sqrt(A * .68)); l = A / w }
  const pw = w * FT, pl = l * FT, road = clamp(N('road') || 20, 8, 100) * FT, a = size * .85 * SFT, st = 2.7, side = Math.min(1, pw * .07), mW = pw - 2 * side, mD = pl - 2.9
  let best = null; for (const [c, r] of units === 1 ? [[1, 1]] : units === 2 ? [[2, 1], [1, 2]] : [[Math.ceil(units / 2), 2]]) { let W = clamp(c * Math.sqrt(a * .95), Math.min(mW, 5), mW), D = c * r * a / W + st; if (D > mD) { W = Math.min(mW, c * r * a / Math.max(3, mD - st)); D = c * r * a / W + st } const over = D > mD + .25 || W > mW + .1, fw = W / c, fd = (D - st) / r, q = Math.abs(Math.log(fw / fd)) + (over ? 5 : 0); if (!best || q < best.q) best = { c, r, W, D: Math.min(D, mD), over, q, need: D * W } }
  const { c, r, W, D, over } = best, fw = W / c, fd = (D - st) / r, F = []
  for (let i = 0; i < units; i++) { const back = r === 2 && i >= c, k = back ? i - c : i, last = back && units % 2 && c > 1; F.push({ i, u: String.fromCharCode(65 + i), x: -W / 2 + k * fw + (last ? fw / 2 * (c - (units - c)) : 0), z: back ? -D / 2 : D / 2, back, w: fw, d: fd, L: !last && k === 0, R: !last && k === c - 1 }) }
  const cz = r === 1 ? -D / 2 + st / 2 : 0 // সিঁড়ি ও লিফটের ফালি
  const rr = N('roadR') || (d.corner === '1' && !N('roadL') ? road / FT * .8 : 0), rd = { f: road, b: clamp(N('roadB'), 0, 100) * FT, l: clamp(N('roadL'), 0, 100) * FT, r: clamp(rr, 0, 100) * FT }
  return { style: STYLE[d.style] ? d.style : '', rd, w, l, katha: katha || Math.round(w * l / KATHA * 10) / 10, pw, pl, road, floors, units, size, c, r, W, D, fw, fd, st, cz, F, over, cover: Math.round(W * D / (pw * pl) * 100), bz: (1.7 - 1.2) / -2, fh: 3.05, gh: 3.6, nb: d.balc === undefined || d.balc === '' ? 2 : clamp(+d.balc || 0, 0, 4), rooms: rooms(d, fw, fd) }
}
/** ঘর খুব সরু হয়ে যাচ্ছে কি না */
export const tight = s => s.rooms.some(r => /bed|master|living/.test(r.t) && Math.min(r.w, r.h) < 2.35)
/** লেখার সময়ই বলা: এই জমিতে প্রতি তলায় এতগুলো ফ্ল্যাট হলে সবচেয়ে বড় কত বর্গফুট ধরে। max = কোনোমতে, good = চারপাশ খোলা রেখে */
export function fits(d) {
  const t = (size, units = d.units) => shape({ ...d, size, units }), big = u => { let max = 0, good = 0; for (let z = 300; z <= 6000; z += 10) { const s = t(z, u); if (s.over) { if (z - max > 200) break; continue } max = z; if (s.cover <= 62) good = z } return { max, good } }, u = clamp(Math.round(n(d.units)) || 2, 1, 8), size = n(d.size), me = big(u), s = size ? t(size) : null
  return { ...me, u, size, ok: !s || !s.over, cover: s?.cover || 0, tight: s ? tight(s) : false, less: size && s.over ? [...Array(u - 1)].map((_, i) => u - 1 - i).find(q => !t(size, q).over) || 0 : 0 }
}
/** ছাদের কোন অংশে কী: জায়গা অনুযায়ী ভাগ। small = আঁটছে না */
export function roofPlan(s, x) {
  const L = roofs(x).map(k => ({ k, w: ROOF[k][2] })).sort((a, b) => b.w - a.w), e = .45, b = s.D / 2 - e, a = s.W / 2 - e, Z = [{ z0: s.cz + s.st / 2 + e, z1: b, L: [] }], out = [], small = []; if (s.r === 2) Z.push({ z0: -b, z1: s.cz - s.st / 2 - e, L: [] })
  for (const i of L) { const z = i.k === 'solar' || i.k === 'wash' ? Z.at(-1) : Z.reduce((p, q) => (q.L.reduce((m, y) => m + y.w, 0) < p.L.reduce((m, y) => m + y.w, 0) ? q : p)); z.L.push(i) }
  const cut = (Q, x0, x1, z0, z1) => { if (!Q.length) return; if (Q.length === 1) { const c = { k: Q[0].k, x: (x0 + x1) / 2, z: (z0 + z1) / 2, w: x1 - x0 - .3, d: z1 - z0 - .3 }; return void (Math.min(c.w, c.d) < 1.9 ? small : out).push(c) } const T = Q.reduce((m, y) => m + y.w, 0); let h = 0, i = 0; while (i < Q.length - 1 && (i === 0 || h + Q[i].w <= T / 2 + .01)) h += Q[i++].w; const f = h / T; if (x1 - x0 >= z1 - z0) { const m = x0 + (x1 - x0) * f; cut(Q.slice(0, i), x0, m, z0, z1); cut(Q.slice(i), m, x1, z0, z1) } else { const m = z1 - (z1 - z0) * f; cut(Q.slice(0, i), x0, x1, m, z1); cut(Q.slice(i), x0, x1, z0, m) } }
  for (const z of Z) cut(z.L, -a, a, z.z0, z.z1); return { cells: out, small: small.map(c => c.k) }
}
/** বারান্দা কোন ঘরের সামনে */
export const balcs = s => s.rooms.filter(r => r.r === 0).sort((a, b) => (b.t === 'living') - (a.t === 'living') || (b.t === 'master') - (a.t === 'master')).slice(0, s.nb)
/** বাইরের জানালা: সামনের দেয়াল (u ধরে) ও পাশের দেয়াল (v ধরে)। নকশা, বাইরের দেয়াল ও ভেতর তিনটিই এটি নেয় */
export function wins(s) {
  const B = balcs(s), front = s.rooms.filter(r => r.r === 0).map(r => { const bal = B.includes(r), g = s.style === 'glass' ? .82 : s.style === 'green' ? .74 : 0, w = r.w * (g || (bal ? .62 : .5)), c = r.x + r.w / 2 - (s.style === 'glass' ? r.w * .03 : 0); return { a: c - w / 2, b: c + w / 2, lo: g || bal ? .06 : s.style ? .4 : .85, hi: g ? 2.62 : bal ? 2.35 : 2.3, k: 'win', bal, r } })
  const side = R => s.rooms.filter(r => R ? r.x + r.w > s.fw - .05 : r.x < .05).map(r => { const w = r.t === 'bath' ? .55 : r.t === 'kitchen' ? 1 : r.t === 'corr' ? .6 : s.style && s.style !== 'classic' ? Math.min(2.7, r.h * .68) : Math.min(1.6, r.h * .46), c = r.y + r.h / 2, g = s.style && s.style !== 'classic'; return { a: c - w / 2, b: c + w / 2, lo: r.t === 'bath' ? 1.55 : r.t === 'kitchen' ? 1.1 : g ? .06 : s.style ? .4 : .85, hi: g ? 2.62 : 2.3, k: 'win', r } })
  return { front, L: side(0), R: side(1) }
}
/** ফ্ল্যাটের ভেতরের দেয়াল আর দরজা। ax 'u' মানে সামনের দেয়ালের সমান্তরাল */
export function walls2(s, f) {
  const Q = s.rooms, E = .02, hub = Q.find(r => r.t === 'dining'), W = wins(s), D = []
  const share = (a, b) => { const X = Math.min(a.x + a.w, b.x + b.w) - Math.max(a.x, b.x), Y = Math.min(a.y + a.h, b.y + b.h) - Math.max(a.y, b.y); if (X > .92 && (Math.abs(a.y + a.h - b.y) < E || Math.abs(b.y + b.h - a.y) < E)) return { ax: 'u', at: Math.abs(a.y + a.h - b.y) < E ? b.y : a.y, a: Math.max(a.x, b.x), b: Math.max(a.x, b.x) + X }; if (Y > .92 && (Math.abs(a.x + a.w - b.x) < E || Math.abs(b.x + b.w - a.x) < E)) return { ax: 'v', at: Math.abs(a.x + a.w - b.x) < E ? b.x : a.x, a: Math.max(a.y, b.y), b: Math.max(a.y, b.y) + Y } }
  const of = (...t) => Q.filter(q => t.includes(q.t)), ms = Q.find(r => r.t === 'master'), nb = Q.filter(r => r.t === 'bath').length; let own = 0
  for (const r of Q) { if (r === hub) continue; const att = r.t === 'bath' && nb > 1 && r.r === 1 && !own && ms && r.x + r.w > s.fw - .1, like = att ? (own = 1, [ms]) : r.t === 'bath' ? [...of('corr', 'foyer', 'dining'), ...of('bed'), ...Q] : [hub, ...of('corr', 'foyer', 'living'), ...Q.filter(q => q.t !== 'bath'), ...Q]
    for (const q of like) { if (!q || q === r) continue; const h = share(r, q); if (h) { const L = h.b - h.a, op = r.t === 'corr' ? L : r.t === 'living' ? clamp(L - 2.8, 1.1, 2.4) : r.t === 'foyer' ? L - .12 : 0, w = Math.min(L - .1, op || (r.t === 'bath' ? .76 : .9)), c = r.t === 'living' ? h.b - .2 - w / 2 : op || r.t === 'bath' ? (h.a + h.b) / 2 : h.a + .22 + w / 2; D.push({ ax: h.ax, at: h.at, a: c - w / 2, b: c + w / 2, k: op ? 'open' : 'door', r, q, full: r.t === 'corr' }); break } } }
  const fy = Q.find(r => r.t === 'foyer') || Q.filter(r => r.r === 2)[0] || hub; D.push({ ax: 'u', at: s.fd, a: fy.x + fy.w / 2 - .5, b: fy.x + fy.w / 2 + .5, k: 'main', r: fy })
  const lines = [], add = (ax, at, a, b, out) => { const e = lines.find(l => l.ax === ax && Math.abs(l.at - at) < E && Math.min(l.b, b) - Math.max(l.a, a) > -.01); if (e) { e.a = Math.min(e.a, a); e.b = Math.max(e.b, b) } else lines.push({ ax, at, a, b, out }) }
  add('u', 0, 0, s.fw, 1); add('u', s.fd, 0, s.fw, 1); add('v', 0, 0, s.fd, 1); add('v', s.fw, 0, s.fd, 1); for (const r of Q) { if (r.y > E) add('u', r.y, r.x, r.x + r.w); if (r.x > E) add('v', r.x, r.y, r.y + r.h) }
  for (const l of lines) { l.holes = D.filter(q => q.ax === l.ax && Math.abs(q.at - l.at) < E && q.a >= l.a - E && q.b <= l.b + E).map(q => ({ a: q.a, b: q.b, lo: 0, hi: q.full ? 2.87 : q.k === 'open' ? 2.35 : 2.13, k: 'gap', d: q })); if (l.out) l.holes.push(...(l.ax === 'u' ? (l.at === 0 ? W.front : []) : l.at === 0 ? (f.L ? W.L : []) : f.R ? W.R : [])) }
  return { lines, doors: D }
}
/** কলামের জায়গা: ঘরের কোনায় দেয়ালের ভেতর, যেন কোনো ঘরের মাঝখানে না পড়ে */
export function posts(s) {
  const P = [], a = s.W / 2 - .2, b = s.D / 2 - .2, cl = (v, m) => Math.min(m, Math.max(-m, v)), put = (x, z) => { x = cl(x, a); z = cl(z, b); if (!P.some(p => Math.abs(p.x - x) < 1.7 && Math.abs(p.z - z) < 1.7)) P.push({ x: +x.toFixed(2), z: +z.toFixed(2) }) }, y1 = s.rooms.find(r => r.t === 'dining').y, y2 = s.rooms.find(r => r.r === 2).y
  for (const x of [-a, a]) for (const z of [-b, b, s.cz + s.st / 2, s.cz - s.st / 2]) put(x, z)
  for (const f of s.F) { const z = v => f.back ? f.z + v : f.z - v, cut = q => [...new Set([0, ...s.rooms.filter(r => r.r === q).map(r => +(r.x + r.w).toFixed(3))])].sort((a, b) => a - b), big = q => cut(q).filter((u, i, L) => !i || i === L.length - 1 || (u > 2.3 && s.fw - u > 2.3)); for (const u of big(0)) { put(f.x + u, z(0)); put(f.x + u, z(y1)) } for (const u of big(2)) { put(f.x + u, z(s.fd)); if (s.fd > 8.5) put(f.x + u, z(y2)) } }
  const uq = k => [...new Set(P.map(p => p[k]))].sort((x, y) => x - y); return { P, X: uq('x'), Z: uq('z') }
}
/** নিচতলার দোকান: সব সময় জোড় সংখ্যা, যেন মাঝখানে প্রবেশপথ থাকে */
export const shopN = s => 2 * Math.max(1, Math.round((s.W - 2.6) / 6.8))
/** নিচতলায় গাড়ির জায়গা, কলামে না লেগে */
export function cars(s, d) {
  const P = posts(s).P, a = s.W / 2, b = s.D / 2, C = [], shop = d.ground === 'shop', ok = (x, z) => !P.some(p => Math.abs(p.x - x) < 1.16 && Math.abs(p.z - z) < 2.4) && !C.some(c => Math.abs(c.x - x) < 2.35 && Math.abs(c.z - z) < 4.7) && !(Math.abs(x) < 2.5 && z > s.cz) && Math.abs(z - s.cz) > s.st / 2 + 2.25
  for (const z of [b - 2.5, b - 7.4, -b + 2.5, -b + 7.4]) { if (shop && z > b - 7.3) continue; for (let x = -a + 1.15; x <= a - 1.1; x += .15) if (Math.abs(z) < b - 2 && ok(x, z)) C.push({ x: +x.toFixed(2), z, back: z < 0 }) } return C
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
  o.imgs = p.d3?.imgs || []; o.walls = p.d3?.walls || ''; o.crop = p.d3?.crop || ''; o.start = p.sched?.start || ''; o.x = [...Object.keys(p.c?.ex || {}), ...(p.d3?.x || [])]; return Object.assign(o, x)
}
/** নমুনা পাতা /3d/ */
export const DEMO = `প্রজেক্টের নাম: নমুনা ভবন
৫ কাঠা জমি, ৪৫ x ৮০ ফুট, সামনে ২৫ ফুট রাস্তা, দক্ষিণমুখী, ডানে ২০ ফুট রাস্তা
৯ তলা ভবন, প্রতি তলায় ২টি ফ্ল্যাট, ১২৫০ বর্গফুট, ৩ বেড ৩ বাথ ২ বারান্দা
নিচতলায় পার্কিং, ছাদে বাগান, সুইমিং পুল, বসার জায়গা, বারবিকিউ, বাচ্চাদের খেলার জায়গা, সোলার, ২টি লিফট, জেনারেটর, সিসি ক্যামেরা
প্রতি কাঠা ৬০ লাখ, নির্মাণ খরচ ২৬০০ টাকা, বুকিং ৫ লাখ, ৩০ মাসে কিস্তি`

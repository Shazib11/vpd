// সাইট বানায়: স্থির ফাইল যায় dist/-এ, পাতাগুলো functions/ থেকে প্রতিবার তৈরি হয় (src/lib/render.js)
import fs from 'node:fs'
import crypto from 'node:crypto'
const css = fs.readFileSync('src/style.css', 'utf8').replace(/\/\*[\s\S]*?\*\//g, '').replace(/\n\s*/g, ''), js = fs.readFileSync('src/app.js', 'utf8').replace(/^\s*\/\/.*$/gm, '').replace(/<\//g, '<\\/')
const logo = fs.readFileSync('public/logo.svg', 'utf8').trim().replace(' xmlns="http://www.w3.org/2000/svg"', ' class="lg" aria-hidden="true"')
const h = crypto.createHash('sha1'); for (const f of fs.readdirSync('public/img').sort()) if (f.includes('.')) h.update(fs.readFileSync('public/img/' + f)); for (const f of ['src/style.css', 'src/app.js', 'public/x.js', 'public/t3.js']) h.update(fs.readFileSync(f)); const v = h.digest('hex').slice(0, 8)
const iw = '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2a10 10 0 0 0-8.6 15L2 22l5.200-1.400A10 10 0 1 0 12 2zm0 18.200a8.200 8.200 0 0 1-4.200-1.200l-.3-.2-3 .8.8-2.900-.2-.3A8.200 8.200 0 1 1 12 20.200zm4.700-6.100c-.3-.1-1.500-.8-1.800-.9-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.6.1a6.700 6.700 0 0 1-3.300-2.900c-.3-.4.2-.4.700-1.300.1-.2 0-.3 0-.5l-.8-2c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.300 3 3 0 0 0-.9 2.200c0 1.300 1 2.600 1.100 2.700a11 11 0 0 0 4.200 3.700c1.600.6 2.200.7 3 .6.500-.1 1.500-.6 1.700-1.200.2-.6.2-1.100.1-1.200z"/></svg>', ic = '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M6.600 10.800a15 15 0 0 0 6.600 6.600l2.200-2.200a1 1 0 0 1 1-.2 11.400 11.400 0 0 0 3.600.6 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.500a1 1 0 0 1 1 1 11.400 11.400 0 0 0 .6 3.600 1 1 0 0 1-.3 1z"/></svg>'
const cssv = css.replace(/(\/img\/[\w-]+\.webp)/g, '$1?' + v)
fs.writeFileSync('src/lib/gen.js', '// build.mjs বানায়, হাতে বদলাবেন না\n' + Object.entries({ css: cssv, js, logo, iw, ic, v }).map(([k, x]) => `export const ${k}=${JSON.stringify(x)}`).join('\n') + '\n')
fs.rmSync('dist', { recursive: true, force: true }); fs.cpSync('public', 'dist', { recursive: true })
fs.writeFileSync('dist/admin/biz.js', '(function () {\n' + fs.readFileSync('src/lib/biz.js', 'utf8').replace(/^export (const|function)/gm, '$1') + '\nconst autoRooms = z => z < 620 ? [1, 1, 1] : z < 900 ? [2, 2, 1] : z < 1150 ? [3, 2, 2] : z < 1750 ? [3, 3, 2] : z < 2500 ? [4, 4, 3] : [5, 5, 3]\nwindow.BIZ = { autoRooms, KINDS, FACE, PSTAT, FEATS, PDOCS, BUDGET, WHEN, COST0, cost, PR0, profit, pubCost, ROOF, roofs, EXTRA, flatPrice, PAY0, schedule, flow, PLST, plotCalc, CATS, budget, plansOf, LOOK, bld, steps, DSTEP, ROUTINE, match }\n})()\n')
fs.writeFileSync('dist/admin/make.js', fs.readFileSync('dist/admin/make.js', 'utf8').replace('__V__', v))
fs.writeFileSync('dist/_routes.json', JSON.stringify({ version: 1, include: ['/*'], exclude: ['/img/*', '/f/*', '/admin/*', '/logo.svg', '/robots.txt', '/x.js', '/t3.js', '/app.webmanifest'] }))
fs.writeFileSync('dist/_headers', '/x.js\n  Cache-Control: public, max-age=2592000\n/t3.js\n  Cache-Control: public, max-age=2592000\n/f/*\n  Cache-Control: public, max-age=31536000, immutable\n/img/*\n  Cache-Control: public, max-age=2592000\n/admin/*\n  X-Robots-Tag: noindex, nofollow\n  X-Frame-Options: DENY\n  Cache-Control: no-store\n  Referrer-Policy: no-referrer\n  Content-Security-Policy: default-src \'self\'; media-src \'self\' blob:; img-src \'self\' blob: data:; style-src \'self\' \'unsafe-inline\'; frame-ancestors \'none\'\n/*\n  X-Content-Type-Options: nosniff\n')
fs.writeFileSync('dist/robots.txt', 'User-agent: *\nAllow: /\nDisallow: /api/\nSitemap: https://vpdproperties.pages.dev/sitemap.xml\n')
// অ্যাপের সঙ্গে দেওয়া প্রথম তথ্য
const { AREAS, STAGES, FAQ, DOCS, SIZES, KATHA, ROADS, DEF, HELP } = await import('./src/lib/text.js')
const G = JSON.parse(fs.readFileSync('content/guides.json')).slice(0, 5).map(g => ({ slug: g.slug, date: DEF.start, bn: g.bn, en: g.en }))
fs.mkdirSync('app-data', { recursive: true })
fs.writeFileSync('app-data/text.json', JSON.stringify({ stages: STAGES, faq: FAQ, docs: DOCS, help: HELP, sizes: SIZES, katha: KATHA, roads: ROADS }))
fs.writeFileSync('app-data/seed.json', JSON.stringify({ phone: DEF.phone, address: [DEF.addressBn, DEF.addressEn], facebook: DEF.facebook, notice: ['', ''], areas: AREAS.map(a => [a[1], a[2]]), projects: [], pick: G[0].slug, guides: G }))
console.log('ok', v)

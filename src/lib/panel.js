// ভাটারা বাসীর কন্ট্রোল প্যানেলের ভেতরে খোলার জন্য: কুকির বদলে চাবি আসে x-panel হেডারে। অন্য কোনো সাইট এই হেডার পাঠাতে পারে না (CORS আটকায়)
export const FRAME = "frame-ancestors https://vatarabasi.com https://www.vatarabasi.com https://vatarabasi.pages.dev";
export const panelIn = req => { const p = req.headers.get('x-panel'); if (!p || !/^[\w-]{1,20}=[\w.-]{20,300}$/.test(p)) return req; const h = new Headers(req.headers); h.set('cookie', p); return new Request(req, { headers: h }) };
export const panelOut = (req, res) => { const c = req.headers.get('x-panel-in') === '1' && res.headers.get('set-cookie'); if (!c) return res; const r = new Response(res.body, res); r.headers.delete('set-cookie'); r.headers.set('x-panel-set', /Max-Age=0(;|$)/i.test(c) ? '-' : c.split(';')[0]); return r };

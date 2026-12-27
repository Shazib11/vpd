// নতুন আগ্রহী এলে ফোনে জানায়; কারও নাম বা নম্বর বার্তায় থাকে না
self.addEventListener('install', e => e.waitUntil(self.skipWaiting()))
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()))
self.addEventListener('push', e => e.waitUntil(fetch('/api/admin/alert', { credentials: 'same-origin' }).then(r => r.ok ? r.json() : {}).catch(() => ({})).then(a => self.registration.showNotification(a.title || 'VPD', { body: a.body || 'কন্ট্রোল প্যানেল খুলে দেখুন।', icon: '/img/icon-180.png', tag: a.tag || 'vpd', renotify: true }))))
self.addEventListener('notificationclick', e => { e.notification.close(); e.waitUntil(self.clients.matchAll({ type: 'window' }).then(L => { for (const c of L) if (c.url.includes('/admin/')) return c.focus(); return self.clients.openWindow('/admin/') })) })

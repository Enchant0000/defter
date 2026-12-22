// Bildirime dokununca uygulamayı ilgili sayfada aç (vite.config.ts → workbox.importScripts)
self.addEventListener('notificationclick', (event) => {
  event.notification.close()
  const link = event.notification.data && event.notification.data.link
  const url = new URL(self.registration.scope)
  if (link) url.hash = link.replace(/^#/, '')
  event.waitUntil(
    self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then((list) => {
      for (const c of list) {
        if ('focus' in c) {
          c.navigate(url.href)
          return c.focus()
        }
      }
      return self.clients.openWindow(url.href)
    }),
  )
})

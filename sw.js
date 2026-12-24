/* Aplikace se přestěhovala do /pojdven/. Tenhle pomocník se odhlásí, uložené věci nemaže. */
self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", e => e.waitUntil(self.registration.unregister().then(() => self.clients.matchAll({type:"window"})).then(c => c.forEach(w => w.navigate && w.navigate(w.url).catch(() => 0)))));

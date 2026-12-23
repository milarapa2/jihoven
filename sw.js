/* Bez signálu: aplikace, místa a už viděné fotky z paměti telefonu. Mapové dlaždice se schválně neukládají. */
const V = "jihoven-2", FOTO = "jihoven-foto-1", KLIC = p => "https://ulozeno.invalid" + p;
const ZAKLAD = ["./", "app.js", "vyhledy.js", "styl.css", "ikona.svg", "manifest.json", "adresa.json"];
self.addEventListener("install", e => { e.waitUntil(caches.open(V).then(c => Promise.all(ZAKLAD.map(u => fetch(u, {cache:"no-cache"}).then(r => r.ok && c.put(KLIC("/" + u), r)).catch(() => 0)))).then(() => self.skipWaiting())); });
self.addEventListener("activate", e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x.startsWith("jihoven") && x !== V && x !== FOTO).map(x => caches.delete(x)))).then(() => self.clients.claim())));
async function sit(req, klic, ms){ const c = await caches.open(V); let t;
  const f = fetch(req).then(r => { if (r.ok) c.put(klic, r.clone()); return r; });
  try { const r = await Promise.race([f, new Promise((_, no) => { t = setTimeout(() => no(new Error("pomalé")), ms); })]); if (r.ok) return r; throw new Error(r.status); }
  catch (e) { const m = await c.match(klic); return m || f; } finally { clearTimeout(t); } }
async function fotka(req, klic){ const url = req.url, cors = {mode:"cors", credentials:"omit"}; const c = await caches.open(FOTO), m = await c.match(klic); if (m) return m; let r; try { r = await fetch(url, cors); } catch (e) { try { r = await fetch(url, {...cors, cache:"reload"}); } catch (e2) { return fetch(req); } }
  if (r.ok){ await c.put(klic, r.clone()); const k = await c.keys(); if (k.length > 300) await c.delete(k[0]); } return r; }
self.addEventListener("fetch", e => { const r = e.request, u = new URL(r.url); if (r.method !== "GET") return;
  if (u.origin === location.origin){ const zde = new URL(self.registration.scope).pathname; if (!u.pathname.startsWith(zde)) return; const p = u.pathname.slice(zde.length) || "./"; return e.respondWith(sit(r, KLIC("/" + (p === "index.html" ? "./" : p)), 5000)); }
  if (/\.trycloudflare\.com$/.test(u.hostname)){ if (/^\/api\/(mista|vyhledy)$/.test(u.pathname)) return e.respondWith(sit(r, KLIC(u.pathname), 7000)); if (/^\/(f|foto)\//.test(u.pathname)) return e.respondWith(fotka(r, KLIC(u.pathname))); return; }
  if (/^(cdnjs\.cloudflare\.com|fonts\.googleapis\.com|fonts\.gstatic\.com)$/.test(u.hostname)) e.respondWith(caches.open(V).then(async c => await c.match(r.url) || fetch(r).then(x => { if (x.ok || x.type === "opaque") c.put(r.url, x.clone()); return x; })));
});

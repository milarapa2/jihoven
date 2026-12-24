/* ---------- základ ---------- */
const IK = {
  voda:'<path d="M12 3s6.5 7.2 6.5 11.5a6.5 6.5 0 0 1-13 0C5.500 10.200 12 3 12 3Z"/>',
  zvire:'<circle cx="6" cy="11" r="2.200"/><circle cx="10" cy="6.500" r="2.200"/><circle cx="14.500" cy="6.500" r="2.200"/><circle cx="18.500" cy="11" r="2.200"/><path d="M12.200 11.500c3 0 5.300 3.600 5.300 6 0 2-1.500 2.700-3 2.200-1.600-.5-3-.5-4.600 0-1.500.5-3-.2-3-2.200 0-2.400 2.300-6 5.300-6Z"/>',
  hra:'<circle cx="7" cy="7" r="4"/><path d="M13 3.500h8v7h-8zM12 13l5.500 8.500h-11z"/>',
  dobro:'<path d="m2 20 7-13 4 6.500L15.500 10 22 20Z"/>',
  misto:'<path d="M12 2.500 21 8v2.500H3V8zM5 12h2.500v7H5zm5.750 0h2.500v7h-2.500zM16.500 12H19v7h-2.500zM3 20h18v2H3z"/>',
  vyhled:'<path d="M9 3h6v3h-1l2.500 15h-2.300l-.6-4h-3.200l-.6 4H7.500L10 6H9Z"/>', konec:'<path d="M10 3h4v7h-4zM4 11h16v4H4zm6 5h4v5h-4z"/>',
  vlastni:'<path d="M12 21S4 15.500 4 9.500A4.500 4.500 0 0 1 12 7a4.500 4.500 0 0 1 8 2.500C20 15.500 12 21 12 21Z"/>',
  zricenina:'<path d="M3 21V9h3v2h2V9h3v3h3V6h2v2h2V6h3v15h-7v-4a2 2 0 0 0-4 0v4Z"/>', pivovar:'<path d="M5 6h10v3h3a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-3v3H5Zm10 5v5h3v-5Z"/>'
};
const ik = k => `<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">${IK[k]}</svg>`;
const DRUH = {vlastni:"Naše místo", dobro:"Dobrodružství", zvire:"Za zvířaty", voda:"U vody", hra:"Pro hravé", misto:"Místo s příběhem", vyhled:"Výhled", konec:"Kde končí silnice", zricenina:"Zřícenina", pivovar:"Pivovar"};
const BARVA = {vlastni:"#7a3f98", dobro:"#c8322b", zvire:"#2f8a3e", voda:"#1f63b0", hra:"#e0a800", misto:"#7a4a26", vyhled:"#4b7f94", konec:"#a06a1c", zricenina:"#75655a", pivovar:"#9a7b12"};
const druh = b => b.vlastni || b.komunita ? "vlastni" : b.tema !== "zazitek" ? b.tema : /b/.test(b.znaky) ? "dobro" : /a/.test(b.znaky) ? "zvire" : /v/.test(b.znaky) ? "voda" : /d/.test(b.znaky) ? "hra" : "misto";
const zn = (b, t = "") => `<span class="zn z-${druh(b)} ${t}">${ik(druh(b))}</span>`;
const MES = ["","ledna","února","března","dubna","května","června","července","srpna","září","října","listopadu","prosince"];
const MESL = ["","lednu","únoru","březnu","dubnu","květnu","červnu","červenci","srpnu","září","říjnu","listopadu","prosinci"];
const MESD = ["","leden","únor","březen","duben","květen","červen","červenec","srpen","září","říjen","listopad","prosinec"];
const cas = m => { m = Math.round(m); return m < 60 ? `${m} min` : `${Math.floor(m / 60)} h${m % 60 ? " " + m % 60 + " min" : ""}`; };
const kmt = k => k < 1 ? `${Math.max(50, Math.round(k * 20) * 50)} m` : `${(k < 10 ? k.toFixed(1) : Math.round(k)).toString().replace(".", ",")} km`;
const vzd = (a, b, c, d) => { const r = Math.PI / 180, x = (d - b) * r * Math.cos((a + c) / 2 * r), y = (c - a) * r; return 6371 * Math.hypot(x, y); };
const bez = s => (s || "").normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();
const jd = k => { try { return JSON.parse(ls.get(k) || "null"); } catch (e) { return null; } };
let hlT; function hlas(t){ let h = $(".hlaska"); if (!h){ h = document.createElement("div"); h.className = "hlaska"; h.setAttribute("role", "status"); document.body.append(h); } h.textContent = t; h.hidden = false; clearTimeout(hlT); hlT = setTimeout(() => h.hidden = true, 2600); }

/* ---------- domov ---------- */
const MESTA = [["České Budějovice",48.9745,14.4743,"Českých Budějovic"],["Prachatice",49.0128,14.0003,"Prachatic"],["Český Krumlov",48.8127,14.3175,"Českého Krumlova"],["Tábor",49.4144,14.6578,"Tábora"],["Písek",49.3088,14.1475,"Písku"],["Strakonice",49.2614,13.9024,"Strakonic"],["Jindřichův Hradec",49.144,15.003,"Jindřichova Hradce"],["Vimperk",49.0586,13.774,"Vimperka"],["Týn nad Vltavou",49.2234,14.4206,"Týna nad Vltavou"],["Třeboň",49.0036,14.7706,"Třeboně"],["Lipno nad Vltavou",48.6398,14.2289,"Lipna"],["Kaplice",48.7386,14.4963,"Kaplice"],["Klentnice",48.8447,16.6447,"Klentnice"],["Mikulov",48.8056,16.6378,"Mikulova"]];
let dom = jd("mk-dom") || MESTA[0];
const doma = b => vzd(dom[1], dom[2], b.lat, b.lon);
function poloha(cb, chyba){ if (!navigator.geolocation) return chyba();
  navigator.geolocation.getCurrentPosition(p => cb(p.coords.latitude, p.coords.longitude), chyba, {enableHighAccuracy:true, timeout:15000, maximumAge:120000}); }

/* ---------- moje (jen v telefonu) ---------- */
let MOJE = jd("mk-moje") || {chci:[], byli:{}, vylety:[]};
let RK = ls.get("mk-rodina") || "", rT;
MOJE.z = MOJE.z || {}; MOJE.vz = MOJE.vz || {}; MOJE.vlastni = MOJE.vlastni || []; [...MOJE.chci, ...Object.keys(MOJE.byli)].forEach(i => MOJE.z[i] = MOJE.z[i] || 1);
const kV = v => (v.p ? "p" : "a") + v.kdy + v.ids.join("+").slice(0, 60);
const uloz = (...ids) => { const t = Date.now(); ids.forEach(i => MOJE.z[i] = t); ls.set("mk-moje", JSON.stringify(MOJE)); if (RK){ clearTimeout(rT); rT = setTimeout(() => sync().catch(() => 0), 1500); } };
function balik(){ const o = {m:{}, v:{}}; for (const [i, t] of Object.entries(MOJE.z)) o.m[i] = {t, s: stav(i), ...(MOJE.byli[i] || {})};
  MOJE.vylety.forEach(v => { const k = kV(v); o.v[k] = {t: MOJE.vz[k] || 1, v}; }); MOJE.vlastni.forEach(w => { o.v["w:" + w.id] = {t: MOJE.vz["w:" + w.id] || 1, w}; }); for (const [k, t] of Object.entries(MOJE.vz)) if (!o.v[k]) o.v[k] = {t, v: null}; return o; }
function rozbal(d){ const m = Object.entries(d.m || {}).sort((a, b) => a[1].t - b[1].t); MOJE = {chci:[], byli:{}, vylety:[], z:{}, vz:{}, vlastni:[]};
  m.forEach(([i, x]) => { MOJE.z[i] = x.t; if (x.s === "chci") MOJE.chci.push(i); if (x.s === "byl") MOJE.byli[i] = {kdy: String(x.kdy || ""), ...(x.p ? {p: String(x.p)} : {})}; });
  Object.entries(d.v || {}).sort((a, b) => b[1].t - a[1].t).forEach(([k, x]) => { MOJE.vz[k] = x.t; if (x.w && isFinite(x.w.lat) && isFinite(x.w.lon)) MOJE.vlastni.push(cisteV(x.w)); if (x.v && Array.isArray(x.v.ids) && Array.isArray(x.v.bod)) MOJE.vylety.push(x.v); }); ls.set("mk-moje", JSON.stringify(MOJE)); }
async function sync(kod = RK){ const pred = JSON.stringify(MOJE.z) + JSON.stringify(MOJE.vz); const r = await fetch(API + "/api/rodina", {method:"POST", headers:{"Content-Type":"application/json"}, body: JSON.stringify({kod, data: balik()})}); const j = await r.json(); if (j.chyba) throw new Error(j.chyba);
  RK = j.kod; ls.set("mk-rodina", RK); if (pred !== JSON.stringify(MOJE.z) + JSON.stringify(MOJE.vz)) return sync();
  if (document.activeElement && document.activeElement.id === "b-pozn") return j; rozbal(j.data); spojV(); if (MISTA.length) kresli(); if ($("#v-moje").classList.contains("on")) moje(); return j; }
const stav = id => MOJE.byli[id] ? "byl" : MOJE.chci.includes(id) ? "chci" : "";
function prepniChci(id){ MOJE.chci = MOJE.chci.includes(id) ? MOJE.chci.filter(x => x !== id) : [...MOJE.chci, id]; uloz(id); }
function prepniByli(id){ if (MOJE.byli[id]) delete MOJE.byli[id]; else { MOJE.byli[id] = {kdy: new Date().toLocaleDateString("sv")}; MOJE.chci = MOJE.chci.filter(x => x !== id); } uloz(id); }

/* ---------- vlastní místa ---------- */
let HOST = {};   // soukromá místa z výletu, který poslal někdo jiný (neukládají se, dokud je člověk nepřidá)
const proPlan = () => ({vlastni: [...MOJE.vlastni, ...Object.values(HOST).filter(h => !MOJE.vlastni.some(w => w.id === h.id))].map(w => ({id: w.id, lat: w.lat, lon: w.lon, znaky: w.znaky})), chci: MOJE.chci});
const cisteV = w => ({id: String(w.id).replace(/[^a-z0-9]/g, "").slice(0, 14), nazev: String(w.nazev || "Naše místo").slice(0, 80), popis: String(w.popis || "").slice(0, 600), lat: +w.lat, lon: +w.lon, znaky: String(w.znaky || "").replace(/[^dkrvaf]/g, "").slice(0, 6), ...(/^[0-9a-f]{12}$/.test(w.foto || "") ? {foto: w.foto} : {})});
function spojV(){ MISTA = [...MISTA.filter(b => !b.vlastni), ...MOJE.vlastni.map(w => ({...w, foto: w.foto ? w.foto + ".jpg" : "", tema:"zazitek", vlastni:1, minut:45}))]; ID = {...HOST, ...Object.fromEntries(MISTA.map(b => [b.id, b]))}; }
let vMapa, vBod = null, vZn = "", vFoto = "", vVsem = false, vNeni = "", vNahrava = null;
let VZKAZY = {}, PRIS = jd("mk-prispevky") || [];
/* fotka se zmenší už v telefonu (ušetří data) a tím se z ní ztratí i poloha */
async function zmensi(f){ try { const i = await createImageBitmap(f, {imageOrientation:"from-image"}), k = Math.min(1, 1600 / Math.max(i.width, i.height)), c = document.createElement("canvas"); c.width = Math.round(i.width * k); c.height = Math.round(i.height * k); c.getContext("2d").drawImage(i, 0, 0, c.width, c.height);
    return await new Promise((a, n) => c.toBlob(b => b ? a(b) : n(), "image/jpeg", .82)); } catch (e) { return f; } }
const polFoto = () => `<div><span class="t0">Fotka</span><label class="foto-volba" id="ff-l"><span id="ff-t">${vFoto ? "Vyměnit fotku" : "Vyfotit nebo vybrat fotku"}</span><input type="file" accept="image/*" id="ff"></label><img id="ff-n" alt="" ${vFoto ? `src="${API}/foto/${vFoto}_n.jpg"` : "hidden"} style="margin-top:8px;max-height:170px;border-radius:10px"></div>`;
function fotoZije(){ $("#ff").onchange = e => { const f = e.target.files[0]; if (!f) return; $("#ff-t").textContent = "Nahrávám fotku…"; vNahrava = (async () => { try { const d = new FormData(); d.append("foto", await zmensi(f), "foto.jpg"); const j = await (await fetch(API + "/api/fotka", {method:"POST", body:d})).json(); if (j.chyba) throw new Error(j.chyba); vFoto = j.foto; if ($("#ff-n")){ $("#ff-n").src = `${API}/foto/${vFoto}_n.jpg`; $("#ff-n").hidden = false; $("#ff-t").textContent = "Vyměnit fotku"; } }
    catch (x) { if ($("#ff-t")) $("#ff-t").textContent = x.message === "Failed to fetch" ? "Fotku se nepodařilo nahrát, zkus to se signálem." : x.message; } })(); }; }
const polJmeno = () => `<div><label class="t" for="w-j">Přezdívka, nemusí být</label><input type="text" id="w-j" maxlength="30" autocomplete="nickname" value="${esc(ls.get("mk-jmeno") || "")}"></div><input type="text" id="w-web" tabindex="-1" autocomplete="off" aria-hidden="true" style="position:absolute;left:-9999px">`;
async function posliP(d){ const jm = $("#w-j").value.trim(); ls.set("mk-jmeno", jm); const j = await (await fetch(API + "/api/prispevek", {method:"POST", headers:{"Content-Type":"application/json"}, body: JSON.stringify({...d, jmeno: jm, foto: vFoto, web: $("#w-web").value})})).json(); if (j.chyba) throw new Error(j.chyba); if (j.id){ PRIS = [{id: j.id, autor: j.autor}, ...PRIS].slice(0, 60); ls.set("mk-prispevky", JSON.stringify(PRIS)); } }
const chybaS = e => e.message === "Failed to fetch" ? "Bez signálu to neodejde, zkus to znovu později." : e.message;
const blizko = (a, b) => MISTA.filter(m => !m.vlastni).map(m => [m, vzd(a, b, m.lat, m.lon) * 1000]).filter(x => x[1] <= 100).sort((x, y) => x[1] - y[1])[0];
function vzkazF(id){ const b = ID[id]; vFoto = ""; vNahrava = null; otevrene = "";
  $("#sheet-in").innerHTML = `<button class="zavri" aria-label="Zavřít" onclick="zavri()">×</button><div class="tel" style="padding-top:26px"><div><div class="pozn">Vzkaz k místu</div><h2>${esc(b.nazev)}</h2></div>
    <div><label class="t" for="w-p">Jaké to tam bylo?</label><textarea id="w-p" maxlength="600" placeholder="Co stojí za to, na co si dát pozor, kde zaparkovat…"></textarea></div>${polFoto()}${polJmeno()}
    <button class="btn" id="w-ok">Poslat vzkaz</button><p class="chyba" id="w-s" role="status"></p><p class="pozn">Vzkaz uvidí všichni, jakmile ho schválíme. Nedávej sem cizí lidi ani nic soukromého.</p></div>`;
  $("#sheet").classList.add("on"); $("#sheet-in").scrollTop = 0; fotoZije();
  $("#w-ok").onclick = async e => { const s = $("#w-s"); e.target.disabled = true; s.textContent = "Odesílám…"; try { await vNahrava; await posliP({typ:"vzkaz", cil:id, text: $("#w-p").value.trim()}); misto(id); hlas("Děkujeme, vzkaz čeká na schválení."); } catch (x) { s.textContent = chybaS(x); e.target.disabled = false; } };
}
const vzkazyH = b => { const v = VZKAZY[b.id] || []; return b.vlastni ? "" : `<div class="vzk"><span class="t0">Vzkazy od ostatních</span>${v.map(x => `<div class="vz">${x.foto ? `<img src="${API}/foto/${esc(x.foto)}.jpg" alt="" loading="lazy">` : ""}${x.text ? `<p>${esc(x.text)}</p>` : ""}<p class="pozn">${x.jmeno ? esc(x.jmeno) + ", " : ""}${new Date(x.den + "T12:00").toLocaleDateString("cs-CZ")} · <button class="mini" data-nahlas="${esc(x.id)}">Nahlásit</button></p></div>`).join("") || `<p class="pozn">Zatím tu žádný není.</p>`}<button class="btn sek" id="b-vzkaz" style="width:100%">Přidat vzkaz nebo fotku</button></div>`; };
document.addEventListener("click", async e => { const n = e.target.closest("[data-nahlas]"); if (!n) return; if (!confirm("Nahlásit tenhle příspěvek jako nevhodný?")) return; try { await fetch(API + "/api/nahlasit", {method:"POST", headers:{"Content-Type":"application/json"}, body: JSON.stringify({id: n.dataset.nahlas})}); hlas("Děkujeme, podíváme se na to."); } catch (x) { hlas("Teď to nejde odeslat."); } });
/* schvalování z odkazu v Telegramu; samotné otevření nic nemění */
async function schval(id, klic){ const api = async (p, d) => { const j = await (await fetch(API + p, {method:"POST", headers:{"Content-Type":"application/json"}, body: JSON.stringify({id, klic, ...d})})).json(); if (j.chyba) throw new Error(j.chyba); return j; };
  try { const r = await api("/api/nahled", {}); otevrene = ""; const c = r.cil && ID[r.cil];
    $("#sheet-in").innerHTML = `<button class="zavri" aria-label="Zavřít" onclick="zavri()">×</button>${r.foto ? `<img class="hl" src="${API}/foto/${esc(r.foto)}.jpg" alt="">` : ""}<div class="tel" style="padding-top:22px"><div><div class="pozn">${r.typ === "misto" ? "Nové místo" : "Vzkaz k místu"}${r.jmeno ? ", od: " + esc(r.jmeno) : ""}</div><h2>${esc(r.typ === "misto" ? r.nazev : c ? c.nazev : "místo už v mapě není")}</h2></div>
      <p style="font-size:17.5px">${esc(r.text) || "Bez textu."}</p>${r.typ === "misto" ? `<div id="w-mapa" style="height:220px;border-radius:12px"></div>` : ""}<p><b>${{ceka:"Čeká na schválení", ano:"Je zveřejněno", ne:"Je zahozeno"}[r.stav]}</b>${r.nahlaseno ? `, nahlášeno ${r.nahlaseno}×` : ""}</p>
      <div class="dve"><button class="btn" id="x-ano">Zveřejnit</button><button class="btn sek" id="x-ne">Zahodit</button></div><p class="pozn" id="w-s" role="status">Rozhodnutí můžeš kdykoli změnit přes stejný odkaz.</p></div>`; $("#sheet").classList.add("on"); $("#sheet-in").scrollTop = 0;
    if (r.typ === "misto"){ if (vMapa) vMapa.remove(); vMapa = L.map("w-mapa", {layers:[podklady().osm], scrollWheelZoom:false}).setView([r.lat, r.lon], 15); L.circleMarker([r.lat, r.lon], {radius:10, color:"#fff", weight:3, fillColor:"#7a3f98", fillOpacity:1}).addTo(vMapa); setTimeout(() => vMapa.invalidateSize(), 60); }
    const rozh = async ano => { $("#w-s").textContent = "Ukládám…"; try { await api("/api/rozhodni", {ano}); await nactiM(); zavri(); hlas(ano ? "Zveřejněno." : "Zahozeno, nikdo to neuvidí."); } catch (x) { $("#w-s").textContent = chybaS(x); } }; $("#x-ano").onclick = () => rozh(true); $("#x-ne").onclick = () => rozh(false);
  } catch (x) { hlas(chybaS(x)); } }
async function nactiM(){ const r = await fetch(API + "/api/mista"); if (!r.ok) throw new Error("Místa se nepodařilo načíst."); const a = await r.json(); MISTA = a.mista; VZKAZY = a.vzkazy || {}; spojV(); kresli(); }
async function mojeP(smaz){ const e = $("#moje-p"); if (!e || !PRIS.length) return; try { const j = await (await fetch(API + "/api/moje", {method:"POST", headers:{"Content-Type":"application/json"}, body: JSON.stringify({moje: PRIS, smaz})})).json();
    if (smaz){ PRIS = PRIS.filter(x => x.id !== smaz); ls.set("mk-prispevky", JSON.stringify(PRIS)); nactiM().catch(() => 0); } if (!$("#moje-p")) return;
    $("#moje-p").innerHTML = j.moje.length ? `<h2 style="margin-bottom:10px">Co jsme poslali ostatním</h2><ul class="rady">${j.moje.map(x => `<li class="akce"><h3>${esc(x.typ === "misto" ? x.nazev : "Vzkaz: " + (ID[x.cil] ? ID[x.cil].nazev : ""))}</h3><p class="pozn">${{ceka:"Čeká na schválení", ano:"Vidí to všichni", ne:"Nezveřejněno"}[x.stav]}</p><div class="radek"><button class="btn sek" data-smazp="${esc(x.id)}">Smazat</button></div></li>`).join("")}</ul>` : ""; $("#moje-p").onclick = q => { const b = q.target.closest("[data-smazp]"); if (b && confirm("Smazat to i ostatním?")) mojeP(b.dataset.smazp); }; } catch (x) {} }
function pridejV(lat, lon, w){
  otevrene = ""; vFoto = w && w.foto ? String(w.foto).slice(0, 12) : ""; vVsem = false; vNeni = ""; vNahrava = null; vBod = w ? [w.lat, w.lon] : lat ? [lat, lon] : null; vZn = w ? w.znaky : "d"; const M2 = {d:"malé děti", k:"kočárek", r:"déšť", v:"voda", a:"zvířata", f:"zdarma"};
  $("#sheet-in").innerHTML = `<button class="zavri" aria-label="Zavřít" onclick="zavri()">×</button><div class="tel" style="padding-top:26px"><h2>${w ? "Upravit místo" : "Přidat naše místo"}</h2>
    <div><label class="t" for="w-n">Jak se jmenuje</label><input type="text" id="w-n" maxlength="80" value="${w ? esc(w.nazev) : ""}" placeholder="třeba Boulder u řeky"></div>
    <div><span class="t0">Kde to je</span><div id="w-mapa" style="height:220px;border-radius:12px;overflow:hidden"></div><div class="radek" style="margin-top:8px"><button class="btn sek" id="w-ja">Jsem na místě</button><span class="pozn">nebo klepni do mapy</span></div></div>
    <div><span class="t0">Hodí se pro</span><div class="radek" id="w-z">${Object.entries(M2).map(([k, n]) => `<button class="chip ${vZn.includes(k) ? "on" : ""}" aria-pressed="${vZn.includes(k)}" data-z="${k}">${n}</button>`).join("")}</div></div>
    <div><label class="t" for="w-p">Poznámka</label><textarea id="w-p" maxlength="600" placeholder="Co se tam dá dělat, kde zaparkovat…">${w ? esc(w.popis) : ""}</textarea></div>${polFoto()}
    ${w ? "" : `<div><span class="t0">Kdo ho uvidí</span><div class="radek" id="w-kdo"><button class="chip on" data-k="0" aria-pressed="true">Jen my</button><button class="chip" data-k="1" aria-pressed="false">Všichni</button></div></div><div id="w-jm" hidden>${polJmeno()}</div>`}
    <div class="varuj" id="w-bl" hidden></div><button class="btn" id="w-ok">Uložit místo</button><p class="chyba" id="w-s" role="status"></p><p class="pozn" id="w-inf"></p></div>`;
  const inf = () => { $("#w-inf").textContent = vVsem ? "Místo se ostatním ukáže, jakmile ho schválíme. Nedávej sem cizí lidi ani nic soukromého." : `Uvidíte ho jen vy${RK ? " a všichni s vaším rodinným kódem" : " v tomhle telefonu"}. Plánovač výletů dostane jen jeho polohu, bez názvu, a neuloží si ji.${vFoto ? "" : " Fotka se uloží na náš server pod tajným názvem."}`; $("#w-ok").textContent = vVsem ? "Poslat všem" : "Uložit místo"; }; inf(); fotoZije();
  if (!w) $("#w-kdo").onclick = e => { const b = e.target.closest("[data-k]"); if (!b) return; vVsem = b.dataset.k === "1"; document.querySelectorAll("#w-kdo .chip").forEach(c => { const o = c === b; c.classList.toggle("on", o); c.setAttribute("aria-pressed", o); }); $("#w-jm").hidden = !vVsem; inf(); };
  $("#sheet").classList.add("on"); $("#sheet-in").scrollTop = 0;
  if (vMapa) vMapa.remove(); vMapa = L.map("w-mapa", {layers:[podklady().osm], scrollWheelZoom:false}).setView(vBod || [dom[1], dom[2]], vBod ? 16 : 13); let pin; const dej = (a, b) => { vBod = [a, b]; if (pin) pin.setLatLng(vBod); else pin = L.circleMarker(vBod, {radius:10, color:"#fff", weight:3, fillColor:"#7a3f98", fillOpacity:1}).addTo(vMapa); };
  if (vBod) dej(...vBod); vMapa.on("click", e => dej(e.latlng.lat, e.latlng.lng)); setTimeout(() => vMapa.invalidateSize(), 60);
  $("#w-ja").onclick = () => poloha((a, b) => { dej(a, b); vMapa.setView(vBod, 17); }, () => { $("#w-s").textContent = "Polohu se nepodařilo zjistit, klepni do mapy."; });
  $("#w-z").onclick = e => { const b = e.target.closest("[data-z]"); if (!b) return; const k = b.dataset.z, je = vZn.includes(k); vZn = je ? vZn.replace(k, "") : vZn + k; b.classList.toggle("on", !je); b.setAttribute("aria-pressed", !je); };
  $("#w-ok").onclick = async () => { $("#w-s").textContent = ""; const n = $("#w-n").value.trim(); if (!n) return $("#w-s").textContent = "Napiš, jak se místo jmenuje."; if (!vBod) return $("#w-s").textContent = "Klepni do mapy, kde to je.";
    const bl = !w && blizko(...vBod); if (bl && vNeni !== bl[0].id){ const m = bl[0], e = $("#w-bl"); e.hidden = false; e.innerHTML = `Asi ${Math.max(10, Math.round(bl[1] / 10) * 10)} metrů odtud už v mapě je <b>${esc(m.nazev)}</b>. Myslíš tohle?<div class="radek" style="margin-top:10px"><button class="btn sek" id="bl-ano">Ano, přidat k němu</button><button class="btn sek" id="bl-ne">Ne, je to jiné</button></div>`;
      $("#bl-ano").onclick = () => { const t = [n, $("#w-p").value.trim()].filter(Boolean).join(". "), f = vFoto; if ($("#w-j").value.trim()) ls.set("mk-jmeno", $("#w-j").value.trim()); vzkazF(m.id); $("#w-p").value = t; if (f){ vFoto = f; $("#ff-n").src = `${API}/foto/${f}_n.jpg`; $("#ff-n").hidden = false; } }; $("#bl-ne").onclick = () => { vNeni = m.id; e.hidden = true; $("#w-ok").click(); }; e.scrollIntoView({block:"center"}); return; }
    $("#w-ok").disabled = true; $("#w-s").textContent = vNahrava ? "Dokončuju fotku…" : ""; await vNahrava;
    if (vVsem){ try { $("#w-s").textContent = "Odesílám…"; await posliP({typ:"misto", nazev:n, text: $("#w-p").value.trim(), lat: vBod[0], lon: vBod[1], znaky: vZn}); zavri(); hlas("Děkujeme, místo čeká na schválení."); if ($("#v-moje").classList.contains("on")) moje(); } catch (q) { $("#w-s").textContent = chybaS(q); $("#w-ok").disabled = false; } return; }
    const x = cisteV({foto: vFoto, id: w ? w.id : "u" + Math.random().toString(36).slice(2, 12), nazev: n, popis: $("#w-p").value.trim(), lat: +vBod[0].toFixed(5), lon: +vBod[1].toFixed(5), znaky: vZn});
    MOJE.vlastni = [...MOJE.vlastni.filter(q => q.id !== x.id), x]; MOJE.vz["w:" + x.id] = Date.now(); uloz(); spojV(); kresli(); if ($("#v-moje").classList.contains("on")) moje(); else M.setView([x.lat, x.lon], 15); misto(x.id); hlas("Místo je uložené."); };
}
function smazV(id){ if (!confirm("Smazat tohle místo?")) return; MOJE.vlastni = MOJE.vlastni.filter(q => q.id !== id); MOJE.vz["w:" + id] = Date.now(); uloz(); spojV(); zavri(); kresli(); if ($("#v-moje").classList.contains("on")) moje(); }

/* ---------- přepínání ---------- */
function ukaz(v){
  document.querySelectorAll(".view").forEach(e => e.classList.toggle("on", e.id === "v-" + v));
  document.querySelectorAll("#nav button").forEach(b => { const o = b.dataset.v === v; b.classList.toggle("on", o); o ? b.setAttribute("aria-current", "page") : b.removeAttribute("aria-current"); });
  if (v === "zazitky") setTimeout(() => { M.invalidateSize(); rail(); }, 40);
  if (v === "vylet") dny();
  if (v === "moje") moje();
  if (v === "akce") tipy();
  if (v === "mapa") return ukaz("zazitky");
  if (v === "vyhledy") podzal("porovnej");
}
$("#nav").onclick = e => { const b = e.target.closest("button"); if (b) ukaz(b.dataset.v); };
function podzal(p){ document.querySelectorAll("#v-vyhledy [data-p]").forEach(b => b.classList.toggle("on", b.dataset.p === p));
  document.querySelectorAll("#v-vyhledy .pod").forEach(e => e.hidden = e.id !== "p-" + p);
  if (p === "porovnej") dvojice(); if (p === "zebricek") zebricek(); if (p === "pridat") setTimeout(() => mini.invalidateSize(), 50); }
$("#v-vyhledy .zaloz").onclick = e => { const b = e.target.closest("[data-p]"); if (b) podzal(b.dataset.p); };

/* ---------- mapa zážitků ---------- */
let MISTA = [], ID = {}, M, shluky, znac = {}, F = new Set(jd("mk-f") || ["ted"]), VR = new Set(["zazitek"]), hledam = "";
const mesic = () => new Date().getMonth() + 1;
const vSez = (b, m = mesic()) => !b.sez || (b.sez[0] <= m && m <= b.sez[1]);
const iso = (n = 0) => { const d = new Date(); d.setDate(d.getDate() + n); return d.toLocaleDateString("sv"); };
const SVATKY = ["01-01","05-01","05-08","07-05","07-06","09-28","10-28","11-17","12-24","12-25","12-26"];
/* true / false podle ověřeného provozu, null = nevíme */
function otevreno(b, d = iso()){ const p = b.prov; if (!p) return null;
  if ((p.zav || []).some(([a, z]) => a <= d && d <= z)) return false; if ((p.mim || []).some(([a, z]) => a <= d && d <= z)) return true;
  if ((p.vik || []).some(([a, z]) => a <= d && d <= z)) return [0, 6].includes(new Date(d + "T12:00").getDay()); if (p.jen && !p.jen.some(([a, z]) => a <= d && d <= z)) return false;
  const m = +d.slice(5, 7); if (p.mes && !(p.mes[0] <= m && m <= p.mes[1])) return false;
  if (p.dny && !p.dny.includes((new Date(d + "T12:00").getDay() + 6) % 7) && !(p.sv && SVATKY.includes(d.slice(5)))) return false; return true; }
function priste(b){ for (let i = 1; i < 45; i++) if (otevreno(b, iso(i))) return iso(i); return ""; }
const denD = d => new Date(d + "T12:00").toLocaleDateString("cs-CZ", {weekday:"long", day:"numeric", month:"numeric"});
const jde = (b, d = iso()) => vSez(b, +d.slice(5, 7)) && otevreno(b, d) !== false;
const venku = b => /f/.test(b.znaky) && !/[ro]/.test(b.znaky);
const FIL = {
  ted:["Jde dnes", b => jde(b)], venku:["Venku a zdarma", b => venku(b)], deti:["S malými dětmi", b => /d/.test(b.znaky)], dest:["Za deště", b => /r/.test(b.znaky)], zvire:["Zvířata", b => /a/.test(b.znaky)],
  voda:["U vody", b => /v/.test(b.znaky)], zdarma:["Zdarma", b => /f/.test(b.znaky)], kocar:["S kočárkem", b => /k/.test(b.znaky)], dobro:["Dobrodružné", b => /b/.test(b.znaky)],
  trasa:["Pěší trasy", b => !!b.km], hodina:["Do hodiny", b => b.minut <= 60], nebyli:["Kde jsme nebyli", b => !MOJE.byli[b.id]]
};
const VRSTVY = {vyhled:"+ Výhledy", konec:"+ Konce silnic", zricenina:"+ Zříceniny", pivovar:"+ Pivovary"};
function cipy(){ $("#filtry").innerHTML = Object.entries(FIL).map(([k, [n]]) => `<button class="chip ${F.has(k) ? "on" : ""}" aria-pressed="${F.has(k)}" data-f="${k}">${n}</button>`).join("")
  + Object.entries(VRSTVY).map(([k, n]) => `<button class="chip ${VR.has(k) ? "on" : ""}" aria-pressed="${VR.has(k)}" data-l="${k}">${VR.has(k) ? n.replace("+ ", "") : n}</button>`).join("") + Object.entries(SLU).map(([k, s]) => `<button class="chip ${SL.has(k) ? "on" : ""}" aria-pressed="${SL.has(k)}" data-sl="${k}">${SL.has(k) ? "" : "+ "}${s[0]}</button>`).join(""); }
$("#filtry").onclick = e => { const b = e.target.closest(".chip"); if (!b) return; if (b.dataset.sl){ const k = b.dataset.sl; SL.has(k) ? SL.delete(k) : SL.add(k); cipy(); return sluzby(true); } const S = b.dataset.f ? F : VR, k = b.dataset.f || b.dataset.l;
  S.has(k) ? S.delete(k) : S.add(k); ls.set("mk-f", JSON.stringify([...F])); cipy(); kresli(); };
$("#hledej").oninput = e => { hledam = bez(e.target.value.trim()); $("#filtry").style.opacity = hledam ? .4 : 1; kresli(); };
function vyber(){ return MISTA.filter(b => hledam ? (bez(b.nazev + " " + (b.popis || "")).includes(hledam)) : VR.has(b.tema) && [...F].every(f => (b.tema === "zazitek" || f === "nebyli" || f === "ted") ? FIL[f][1](b) : f === "voda" || f === "hodina" ? true : false || !["deti","dest","zvire","zdarma","venku","kocar","dobro","trasa"].includes(f))); }
let ted = [];
function kresli(){
  ted = vyber(); shluky.clearLayers();
  shluky.addLayers(ted.map(b => znac[b.id] = L.marker([b.lat, b.lon], {title: b.nazev, alt: b.nazev, icon: L.divIcon({className:"", html: zn(b, stav(b.id)), iconSize:[30,30], iconAnchor:[15,15]})}).on("click", () => misto(b.id))));
  rail(); if (!$("#seznam").hidden || innerWidth >= 960) seznam();
}
const obr = b => b.foto2 ? `<img src="${API}/f/${b.foto2}_n.jpg" alt="" loading="lazy">` : b.foto ? `<img src="${API}/foto/${b.foto.replace(".jpg", "_n.jpg")}" alt="" loading="lazy">` : "";
const meta = b => [b.km ? `trasa ${String(b.km).replace(".", ",")} km` : "", kmt(doma(b)) + " od " + (dom[3] || dom[0]), "asi " + cas(b.minut || 40), !vSez(b) ? `<span class="chyba">až od ${MES[b.sez[0]]}</span>` : otevreno(b) === false ? `<span class="chyba">dnes zavřeno</span>` : ""].filter(Boolean).join(" · ");
function rail(){
  const g = M.getBounds().pad(-.04), c = M.getCenter(), v = ted.filter(b => g.contains([b.lat, b.lon])).sort((a, b) => vzd(c.lat, c.lng, a.lat, a.lon) - vzd(c.lat, c.lng, b.lat, b.lon));
  const n = v.length; $("#pocet").textContent = n ? `${n} ${n === 1 ? "místo" : n < 5 ? "místa" : "míst"}` : ted.length ? "Tady nic, posuň mapu" : "Nic nesedí, uber filtry";
  $("#karty").innerHTML = v.slice(0, 25).map(b => `<button class="karta" data-id="${b.id}"><span class="o">${zn(b)}${obr(b)}</span><span class="t"><h3>${esc(b.nazev)}</h3><span class="m">${meta(b)}</span></span></button>`).join("");
  $("#karty").scrollLeft = 0;
}
function seznam(){ const v = [...ted].sort((a, b) => doma(a) - doma(b));
  $("#rady").innerHTML = v.length ? v.map(b => radek1(b)).join("") : `<li class="prazdne">Tomuhle výběru nic neodpovídá. Zkus vypnout některý filtr.</li>`; }
const radek1 = b => `<li><button class="rad" data-id="${b.id}"><span class="o">${zn(b, stav(b.id))}${obr(b)}</span><span class="t"><h3>${esc(b.nazev)}</h3><span class="m">${meta(b)}</span></span></button></li>`;
document.addEventListener("click", e => { const b = e.target.closest("[data-id]"); if (b) misto(b.dataset.id); });
$("#prepni").onclick = () => { const s = $("#seznam"); s.hidden = !s.hidden; $("#prepni").textContent = s.hidden ? "Seznam" : "Mapa"; if (!s.hidden) seznam(); };
$("#pridat").onclick = () => { const c = M.getCenter(); pridejV(M.getZoom() >= 14 ? c.lat : 0, c.lng); };
$("#nahoda").onclick = () => { const v = ted.filter(b => !MOJE.byli[b.id] && jde(b) && doma(b) < 60), w = v.length ? v : ted; if (!w.length) return hlas("Uber filtry, takhle není z čeho vybírat.");
  const b = w[Math.floor(Math.random() * w.length)]; M.setView([b.lat, b.lon], 13); misto(b.id); };
$("#tady").onclick = () => poloha((a, b) => { M.setView([a, b], 12); if (!M.ja) M.ja = L.circleMarker([a, b], {radius:8, color:"#fff", weight:3, fillColor:"#1f63b0", fillOpacity:1}).addTo(M); else M.ja.setLatLng([a, b]); }, () => hlas("Polohu se nepodařilo zjistit."));

/* ---------- hřiště, záchody, jídlo, voda (OpenStreetMap) ---------- */
const SLU = {
  hriste:["Hřiště", "Hřiště", '<path d="M4 3h2v18H4zm5 0h2v3c0 7.500 4 11.500 10 11.500V20C13 20 9 15 9 8ZM5 6h5v1.600H5zm0 4h5v1.600H5zm0 4h6v1.600H5z"/>'],
  wc:["Záchody", "Veřejný záchod", '<text x="12" y="16.500" text-anchor="middle" font-size="12.500" font-weight="800" font-family="Overpass,sans-serif">WC</text>'],
  jidlo:["Jídlo", "Jídlo", '<path d="M6 3h1.300v6H8.700V3H10v6a3 3 0 0 1-1.700 2.700V21H6.700v-9.300A3 3 0 0 1 5 9V3Zm9 0c2 1 3 4 3 7.500 0 1.500-.6 2.500-1.500 3V21H15Z"/>'],
  pramen:["Pitná voda a studánky", "Voda", '<path d="M12 3s6.500 7.200 6.500 11.500a6.500 6.500 0 0 1-13 0C5.500 10.200 12 3 12 3Z"/>'],
  koupani:["Koupání", "Koupání", '<path d="M3 17c2 0 2 1.500 4.500 1.500S10 17 12 17s2.500 1.500 4.500 1.500S19 17 21 17v2c-2 0-2 1.500-4.500 1.500S14 19 12 19s-2.500 1.500-4.500 1.500S5 19 3 19Zm2-3 5-4-2.500-2.500L12 5l6 7.500-2 2Z"/><circle cx="17.500" cy="7" r="2"/>']};
let SL = new Set(), slV, slT, slN = 0;
const dobaCz = s => ({"24/7":"nonstop"})[s] || String(s).replace(/\b(Mo|Tu|We|Th|Fr|Sa|Su|PH|off|closed|sunrise|sunset)\b/g, x => ({Mo:"Po",Tu:"Út",We:"St",Th:"Čt",Fr:"Pá",Sa:"So",Su:"Ne",PH:"svátky",off:"zavřeno",closed:"zavřeno",sunrise:"východ slunce",sunset:"západ slunce"})[x])
  .replace(/\b(Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec)\b/g, x => ({Jan:"leden",Feb:"únor",Mar:"březen",Apr:"duben",May:"květen",Jun:"červen",Jul:"červenec",Aug:"srpen",Sep:"září",Oct:"říjen",Nov:"listopad",Dec:"prosinec"})[x]);
const slPop = b => { const s = SLU[b.d], voda = b.d === "pramen" ? {ano:"Pitná voda", ne:"Pramen, voda není pitná"}[b.v] || "Studánka, o pitnosti nic nevíme" : s[1];
  return `<b>${esc(b.n || voda)}</b>${b.n ? `<br>${voda}` : ""}${b.o ? `<br>${esc(dobaCz(b.o))}` : ""}${b.p ? `<br>${b.p === "yes" ? "platí se" : "zdarma"}` : ""}<br><a target="_blank" rel="noopener" href="https://mapy.com/fnc/v1/route?mapset=outdoor&routeType=foot_hiking&end=${b.lon},${b.lat}">Navigovat pěšky</a>`; };
function sluzby(rekni){ clearTimeout(slT); if (!slV) slV = L.layerGroup().addTo(M); if (!SL.size){ slN++; slV.clearLayers(); return; }
  if (M.getZoom() < 12){ slN++; slV.clearLayers(); if (rekni) hlas("Přibliž mapu, pak se to ukáže."); return; }
  slT = setTimeout(async () => { const c = ++slN, g = M.getBounds().pad(.1); try { const r = await fetch(`${API}/api/okoli?d=${[...SL].join(",")}&b=${[g.getSouth(), g.getWest(), g.getNorth(), g.getEast()].map(x => x.toFixed(4)).join(",")}`); const j = await r.json(); if (j.chyba) throw new Error(j.chyba); if (c !== slN) return;
      slV.clearLayers(); j.body.forEach(b => L.marker([b.lat, b.lon], {title: b.n || SLU[b.d][1], alt: b.n || SLU[b.d][1], zIndexOffset: -500, icon: L.divIcon({className:"", html:`<span class="slu"><svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">${SLU[b.d][2]}</svg></span>`, iconSize:[26,26], iconAnchor:[13,13]})}).bindPopup(slPop(b)).addTo(slV));
      if (rekni && !j.body.length) hlas("Tady v okolí nic takového v mapě není."); } catch (e) { if (c === slN) hlas(navigator.onLine ? "Tohle se teď nepodařilo načíst." : "Bez signálu to neukážu."); } }, rekni ? 0 : 350); }

/* ---------- počasí ---------- */
const PC = {};
async function pocasi(la, lo){ const k = la.toFixed(1) + "," + lo.toFixed(1) + new Date().toLocaleDateString("sv") + Math.floor(new Date().getHours() / 3); if (PC[k]) return PC[k];
  const r = await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${la.toFixed(3)}&longitude=${lo.toFixed(3)}&hourly=temperature_2m,precipitation&daily=sunset&forecast_days=7&timezone=Europe%2FPrague`); if (!r.ok) throw 0;
  const J = await r.json(), h = J.hourly, D = {}, ZP = Object.fromEntries(J.daily.time.map((t, i) => [t, J.daily.sunset[i].slice(11, 16)])); h.time.forEach((t, i) => { const d = t.slice(0, 10), x = +t.slice(11, 13), o = D[d] = D[d] || {a:[], b:[]}; if (x >= 8 && x < 12) o.a.push(i); if (x >= 12 && x < 18) o.b.push(i); });
  const f = I => I.length ? {t: Math.round(Math.max(...I.map(i => h.temperature_2m[i]))), mm: Math.round(I.reduce((s, i) => s + (h.precipitation[i] || 0), 0) * 10) / 10} : null;
  return PC[k] = {kdy: new Date().toLocaleTimeString("cs-CZ", {hour:"numeric", minute:"2-digit"}), dny: Object.entries(D).map(([d, o]) => ({d, a: f(o.a), b: f(o.b), z: ZP[d]}))}; }
const mm = v => String(v).replace(".", ",") + " mm";
const denN = (d, i) => i === 0 ? "Dnes" : i === 1 ? "Zítra" : new Date(d + "T12:00").toLocaleDateString("cs-CZ", {weekday:"long"}).replace(/^./, c => c.toUpperCase());

/* ---------- detail ---------- */
let otevrene = "";
/* rozdělaný výlet: jde do něj místo ještě přidat? */
const lzeDo = b => posl && !$("#vysledek").hidden && !posl.ids.includes(b.id) && posl.ids.length < (posl.p ? 8 : 7);
function misto(id){
  const b = ID[id]; if (!b) return hlas("Tohle místo už v mapě není.");
  if (b.id[0] === "f" && DATA.vyhledy.some(v => "f" + v.id === b.id)) return detail(b.id.slice(1));
  const o = b.okoli || {}, d = druh(b), s = stav(id), A = [];
  A.push(["Vzdušnou čarou", kmt(doma(b)) + " od " + esc(dom[3] || dom[0])]);
  if (b.km) A.push(["Délka trasy", String(b.km).replace(".", ",") + " km pěšky"]);
  A.push([b.km ? "Zabere" : "Na místě", "asi " + cas(b.minut || 40)]);
  if (b.sez) A.push(["Kdy", b.sez[0] === b.sez[1] ? MESD[b.sez[0]] : `${MESD[b.sez[0]]} až ${MESD[b.sez[1]]}` + (b.seo ? ", je to odhad" : "")]);
  if (b.prov) A.push(["Otevřeno", esc(b.prov.h) + ` (ověřeno 23. 12. 2026${/^https?:/.test(b.prov.u) ? `, <a href="${esc(b.prov.u)}" target="_blank" rel="noopener">zdroj</a>` : ""})`]);
  else if (b.oteviraci) A.push(["Otevřeno podle mapy", esc(dobaCz(b.oteviraci))]);
  const H = [/d/.test(b.znaky) && "malé děti", /k/.test(b.znaky) && "kočárek", /r/.test(b.znaky) && "déšť"].filter(Boolean); if (H.length) A.push(["Hodí se pro", H.join(", ")]);
  if (/f/.test(b.znaky)) A.push(["Vstup", "zdarma nebo dobrovolný"]); if (/o/.test(b.znaky)) A.push(["Předem", "objednat nebo koupit vstupenku"]);
  const N = [["jidlo","Jídlo"],["hriste","Hřiště"],["wc","Záchod"],["park","Parkoviště"]].filter(([k]) => o[k]).map(([k, n]) => [n, `${o[k][0] ? esc(o[k][0]) + ", " : ""}${kmt(o[k][1])}${SLU[k] ? ` <button class="mini" data-slu="${k}" data-d="${o[k][1]}">na mapě</button>` : ""}`]);
  const u = (x, t) => /^https?:/.test(x || "") ? `<a href="${esc(x)}" target="_blank" rel="noopener">${t}</a>` : "";
  $("#sheet-in").innerHTML = `<button class="zavri" aria-label="Zavřít" onclick="zavri()">×</button>
    ${b.foto2 ? `<img class="hl" src="${API}/f/${b.foto2}.jpg" alt=""><div class="foto-p">Foto: ${esc(b.fa)}, ${esc(b.fl)}, ${u(b.fu, "Wikimedia Commons")}</div>` : (b.komunita || b.vlastni) && b.foto ? `<img class="hl" src="${API}/foto/${esc(b.foto)}" alt="">` : `<div class="pruh" style="--b:${BARVA[d]}${d === "hra" ? ";color:#33280a" : ""}">${ik(d)}</div>`}
    <div class="tel"><div><div class="pozn">${b.cizi ? "Soukromé místo z poslaného výletu" : b.vlastni ? "Naše místo" : b.komunita ? "Místo od vás" : DRUH[d]}</div><h2>${esc(b.nazev)}</h2></div>
    ${!vSez(b) ? `<div class="varuj">${b.seo ? `V tomhle období to asi nejde. Sezona začíná nejspíš v ${MESL[b.sez[0]]}, ověř si to.` : `Teď to nejde, začíná se v ${MESL[b.sez[0]]}.`}</div>` : ""}
    ${vSez(b) && otevreno(b) === false ? `<div class="varuj">Dnes je zavřeno.${priste(b) ? ` Nejdřív otevírá ${denD(priste(b))}` : ""}</div>` : ""}
    ${AKCE.filter(a => a.misto_id === b.id).map(a => [a, terminy(a)[0]]).filter(([, t]) => t).map(([a, t]) => `<div class="varuj" style="border-color:var(--les)"><b>${esc(a.nazev)}</b><br>${kdyA(t)}</div>`).join("")}
    ${b.pribl ? `<div class="varuj">Bod na mapě je jen přibližný. Do navigace zadej radši název nebo adresu ze zdroje.</div>` : ""}
    ${b.popis ? `<p style="font-size:17.5px">${esc(b.popis)}</p>` : ""}
    <div class="dve" ${b.cizi ? "hidden" : ""}><button class="btn ${s === "chci" ? "on" : "sek"}" id="b-chci">${s === "chci" ? "Chceme tam ✓" : "Chci tam"}</button><button class="btn sek" id="b-byli">${s === "byl" ? "Byli jsme ✓" : "Byli jsme"}</button></div>
    ${s === "byl" ? `<div><label class="t" for="b-pozn">Naše poznámka</label><textarea id="b-pozn" maxlength="500" placeholder="Co se líbilo, co příště vzít s sebou…">${esc(MOJE.byli[id].p || "")}</textarea><p class="pozn">${RK ? "Uvidí ji každý s vaším rodinným kódem." : "Uloží se jen v tomhle telefonu."}</p></div>` : ""}
    <dl class="udaje">${A.map(([a, c]) => `<dt>${a}</dt><dd>${c}</dd>`).join("")}</dl>
    ${N.length ? `<div><span class="t0">Nejblíž odtud</span><dl class="udaje">${N.map(([a, c]) => `<dt>${a}</dt><dd>${c}</dd>`).join("")}</dl></div>` : ""}
    <div><span class="t0">Počasí tady</span><div class="dny" id="d-poc"><span class="pozn">Načítám…</span></div><p class="pozn" id="d-pocz" style="margin-top:6px"></p></div>
    ${b.vlastni ? `<div class="dve"><button class="btn sek" id="b-upr">Upravit</button><button class="btn sek" id="b-smaz">Smazat</button></div>` : ""}${b.cizi ? `<button class="btn" id="b-nase">Uložit mezi naše místa</button>` : ""}${lzeDo(b) ? `<button class="btn" id="b-dov">Přidat do rozdělaného výletu</button>` : ""}<button class="btn ${lzeDo(b) || b.cizi ? "sek" : ""}" id="b-kolem">Postavit výlet kolem tohohle místa</button>
    <div class="dve"><a class="btn sek" target="_blank" rel="noopener" href="https://mapy.com/fnc/v1/route?mapset=traffic&routeType=car_fast_traffic&end=${b.lon},${b.lat}">Navigovat</a><button class="btn sek" id="b-posli">Poslat</button></div>
    ${b.cizi ? "" : vzkazyH(b)}
    ${b.komunita ? `<p class="pozn">Místo přidal někdo z vás${b.jmeno ? ` (${esc(b.jmeno)})` : ""}, ${new Date(b.den + "T12:00").toLocaleDateString("cs-CZ")}. <button class="mini" data-nahlas="${esc(b.id)}">Nahlásit</button></p>` : ""}<p class="pozn" ${b.vlastni || b.komunita || b.cizi ? "hidden" : ""}>${b.blog ? `Zdroj: ${u(b.blog_url, esc(b.blog))}, převyprávěno vlastními slovy. ` : ""}${[u(b.web, "Web místa"), u(b.wiki, "Wikipedie"), b.telefon ? `<a href="tel:${esc(b.telefon.replace(/ /g, ""))}">${esc(b.telefon)}</a>` : "", u(`https://mapy.com/fnc/v1/showmap?mapset=outdoor&center=${b.lon},${b.lat}&zoom=16&marker=true`, "Turistická mapa")].filter(Boolean).join(" · ")}. V terénu to neověřil nikdo z nás, otevírací dobu si před cestou zkontroluj.</p></div>`;
  $("#sheet").classList.add("on"); $("#sheet-in").scrollTop = 0; history.replaceState(null, "", "#m=" + encodeURIComponent(id));
  $("#sheet-in").querySelectorAll("[data-slu]").forEach(e => e.onclick = () => { zavri(); ukaz("zazitky"); $("#seznam").hidden = innerWidth < 960; $("#prepni").textContent = "Seznam"; SL.add(e.dataset.slu); cipy(); const d = +e.dataset.d; M.setView([b.lat, b.lon], d < .12 ? 17 : d < .3 ? 16 : d < .6 ? 15 : d < 1.2 ? 14 : d < 2.5 ? 13 : 12); sluzby(); });
  if ($("#b-vzkaz")) $("#b-vzkaz").onclick = () => vzkazF(id);
  const zn2 = () => { misto(id); kresli(); };
  $("#b-chci").onclick = () => { prepniChci(id); zn2(); }; $("#b-byli").onclick = () => { prepniByli(id); zn2(); };
  if ($("#b-pozn")) $("#b-pozn").oninput = e => { MOJE.byli[id].p = e.target.value; uloz(id); };
  if ($("#b-dov")) $("#b-dov").onclick = async () => { zavri(); ukaz("vylet"); await trasa([...posl.ids, id], posl.bod, posl.p); };
  if ($("#b-nase")) $("#b-nase").onclick = () => { MOJE.vlastni = [...MOJE.vlastni, cisteV({...b, foto: ""})]; MOJE.vz["w:" + id] = Date.now(); delete HOST[id]; uloz(); spojV(); kresli(); misto(id); hlas("Místo je uložené."); };
  $("#b-posli").onclick = () => b.vlastni || b.cizi ? posli(b.nazev, "#w=" + encodeURIComponent(JSON.stringify(cisteV({...b, foto: (b.foto || "").slice(0, 12)})))) : posli(b.nazev, "#m=" + encodeURIComponent(id)); if (b.vlastni){ $("#b-upr").onclick = () => pridejV(0, 0, cisteV({...b, foto: (b.foto || "").slice(0, 12)})); $("#b-smaz").onclick = () => smazV(id); }
  $("#b-kolem").onclick = () => { zavri(); kotva = id; if (!vyb.includes("zazitek")) vyb.unshift("zazitek"); ukaz("vylet"); stavVyletu(); $("#v-vylet").scrollTop = 0; };
  otevrene = id; pocasi(b.lat, b.lon).then(p => { if (otevrene !== id) return; $("#d-poc").innerHTML = p.dny.slice(0, 5).map((x, i) => `<div class="den"><b>${denN(x.d, i)}</b>${x.a ? `dop. ${x.a.t}°, ${mm(x.a.mm)}<br>` : ""}${x.b ? `odp. ${x.b.t}°, ${mm(x.b.mm)}` : ""}</div>`).join(""); $("#d-pocz").textContent = `Srážky v milimetrech, Open-Meteo, staženo v ${p.kdy}.`; }).catch(() => { $("#d-poc").innerHTML = `<span class="pozn">Předpověď se teď nepodařilo načíst.</span>`; });
}
function zavri(){ $("#sheet").classList.remove("on"); if (/^#m=/.test(location.hash)) history.replaceState(null, "", location.pathname); }
$("#sheet").onclick = e => { if (e.target.id === "sheet") zavri(); }; addEventListener("keydown", e => { if (e.key === "Escape") zavri(); });
async function posli(t, h){ const url = location.origin + location.pathname + h; try { if (navigator.share) return await navigator.share({title: t, text: t, url}); } catch (e) { if (e.name === "AbortError") return; }
  try { await navigator.clipboard.writeText(url); hlas("Odkaz je zkopírovaný."); } catch (e) { prompt("Zkopíruj odkaz:", url); } }

/* ---------- výlet ---------- */
const TEM = {zazitek:"Zážitky", vyhled:"Výhledy", konec:"Kde končí silnice", zricenina:"Zříceniny", pivovar:"Pivovary"};
let vyb = ["zazitek"], hod = 5, kotva = null, videno = [], posl = null, mapa2, vr2, denI = 0, malé = jd("mk-deti") ?? true, mokro = false, pesky = jd("mk-pesky") ?? false;
$("#temata").innerHTML = Object.entries(TEM).map(([k, n]) => `<button type="button" class="tema" data-t="${k}">${k === "zazitek" ? `<span class="zn z-dobro">${ik("dobro")}</span>` : `<span class="zn z-${k}">${ik(k)}</span>`}${n}</button>`).join("");
$("#odkud").innerHTML = MESTA.map((m, i) => `<option value="${i}">${m[0]}</option>`).join("") + `<option value="gps">Moje poloha</option>`;
function stavVyletu(){
  $("#jak").innerHTML = `<button type="button" class="chip ${pesky ? "" : "on"}" data-j="0" aria-pressed="${!pesky}">Autem</button><button type="button" class="chip ${pesky ? "on" : ""}" data-j="1" aria-pressed="${pesky}">Pěšky</button>`; const HO = pesky ? [1,2,3,5] : [3,5,8]; if (!HO.includes(hod)) hod = pesky ? 2 : 5;
  document.querySelectorAll(".tema").forEach(x => { const o = vyb.includes(x.dataset.t); x.classList.toggle("on", o); x.setAttribute("aria-pressed", o); });
  $("#hodiny").innerHTML = HO.map(h => `<button type="button" class="chip ${h === hod ? "on" : ""}" data-h="${h}">${h === 1 ? "hodinu" : h < 5 ? h + " hodiny" : h === 5 ? "5 hodin" : "celý den"}</button>`).join("");
  $("#omez").innerHTML = `<button type="button" class="chip ${malé ? "on" : ""}" data-o="deti" aria-pressed="${malé}">Jedou malé děti</button><button type="button" class="chip ${mokro ? "on" : ""}" data-o="dest" aria-pressed="${mokro}">Hlavně pod střechou</button>`;
  $("#kotva").hidden = !kotva; if (kotva) $("#kotva").innerHTML = `${zn(ID[kotva])}<b>${esc(ID[kotva].nazev)}</b><button aria-label="Zrušit místo" id="k-pryc">×</button>`, $("#k-pryc").onclick = () => { kotva = null; stavVyletu(); };
  $("#sestav").disabled = !vyb.length; const i = MESTA.findIndex(m => m[0] === dom[0]); $("#odkud").value = i < 0 ? "gps" : i;
}
const zmena = () => { videno = []; stavVyletu(); };
$("#temata").onclick = e => { const b = e.target.closest(".tema"); if (!b) return; const t = b.dataset.t; if (vyb.includes(t)) vyb = vyb.filter(x => x !== t); else { vyb.push(t); if (vyb.length > 3) vyb.shift(); } zmena(); };
$("#jak").onclick = e => { const b = e.target.closest(".chip"); if (b){ pesky = b.dataset.j === "1"; ls.set("mk-pesky", pesky); zmena(); } };
$("#hodiny").onclick = e => { const b = e.target.closest(".chip"); if (b){ hod = +b.dataset.h; zmena(); } };
$("#omez").onclick = e => { const b = e.target.closest(".chip"); if (!b) return; if (b.dataset.o === "deti"){ malé = !malé; ls.set("mk-deti", malé); } else mokro = !mokro; zmena(); };
$("#odkud").onchange = e => { const v = e.target.value; const hot = m => { dom = m; ls.set("mk-dom", JSON.stringify(m)); $("#odkud-t").textContent = ""; zmena(); dny(true); M.setView([m[1], m[2]], 11); kresli(); if ($("#v-akce").classList.contains("on")) tipy(); };
  if (v !== "gps") return hot(MESTA[+v]); $("#odkud-t").textContent = "Zjišťuji polohu…"; poloha((a, b) => hot(["Moje poloha", a, b, "tebe"]), () => { $("#odkud-t").textContent = "Polohu se nepodařilo zjistit, vyber město."; stavVyletu(); if ($("#v-akce").classList.contains("on")){ hlas("Polohu se nepodařilo zjistit, vyber město."); tipy(); } }); };
async function dny(){ const box = $("#dny"); const kr = p => { box.innerHTML = p.map((x, i) => `<button type="button" class="den ${i === denI ? "on" : ""}" data-i="${i}" data-d="${x.d}"><b>${denN(x.d, i)}</b>${x.a ? `dop. ${x.a.t}°, ${mm(x.a.mm)}<br>odp. ${x.b.t}°, ${mm(x.b.mm)}` : ""}</button>`).join("");
    const x = p[denI], s = x && x.a ? x.a.mm + x.b.mm : 0; $("#dny-t").textContent = x && x.a ? (s >= 2 ? `Přes den má spadnout ${mm(Math.round(s * 10) / 10)}. ${mokro ? "" : "Zvaž volbu Hlavně pod střechou."}` : "Přes den skoro bez srážek.") : ""; };
  const pr = [...Array(7)].map((_, i) => { const d = new Date(); d.setDate(d.getDate() + i); return {d: d.toLocaleDateString("sv")}; });
  if (!box.children.length) kr(pr); box.onclick = e => { const b = e.target.closest(".den"); if (b){ denI = +b.dataset.i; odj = ""; videno = []; dny(); } };
  try { const p = await pocasi(dom[1], dom[2]); kr(p.dny); $("#dny-z").textContent = `Předpověď pro ${dom[0]}, Open-Meteo, staženo v ${p.kdy}.`; } catch (e) { kr(pr); $("#dny-z").textContent = "Předpověď se nepodařilo načíst."; } }
async function sestav(){
  const st = $("#v-stav"); st.textContent = ""; $("#sestav").disabled = $("#jiny").disabled = true; $("#sestav").textContent = "Skládám okruh…";
  const d = new Date(); d.setDate(d.getDate() + denI);
  try {
    const r = await fetch(API + "/api/vylet", {method:"POST", headers:{"Content-Type":"application/json"}, body: JSON.stringify({lat: dom[1], lon: dom[2], temata: vyb, hodin: hod, bez: [...videno, ...Object.keys(MOJE.byli)], musi: kotva, mesic: d.getMonth() + 1, den: iso(denI), deti: malé, dest: mokro, pesky, ...proPlan()})}); const j = await r.json();
    if (j.chyba && videno.length){ videno = []; st.textContent = "Další nová místa v dosahu nejsou, příště začnu znovu od prvního návrhu."; return; }
    if (j.chyba) throw new Error(j.chyba); vylet(j); videno.push(...j.zastavky.map(z => z.id).filter(x => x !== kotva));
  } catch (e) { st.textContent = e.message === "Failed to fetch" ? (navigator.onLine ? "Server neodpovídá, zkus to za chvíli." : "Na plánování výletu je potřeba signál.") : e.message; $("#vysledek").hidden = true; }
  finally { $("#sestav").disabled = $("#jiny").disabled = false; $("#sestav").textContent = "Sestavit výlet"; }
}
$("#sestav").onclick = () => { videno = []; sestav(); }; $("#jiny").onclick = sestav;
async function trasa(ids, bod, p = pesky){ try { const r = await fetch(API + "/api/trasa", {method:"POST", headers:{"Content-Type":"application/json"}, body: JSON.stringify({lat: bod[1], lon: bod[2], ids, pesky: p, deti: malé, vlastni: proPlan().vlastni})}); const j = await r.json(); if (j.chyba) throw new Error(j.chyba); vylet(j, bod); } catch (e) { $("#v-stav").textContent = e.message; } }
let odj = "", poslJ = null;
const min = t => +t.slice(0, 2) * 60 + +t.slice(3, 5), hm = m => `${Math.floor(m / 60) % 24}:${String(Math.round(m) % 60).padStart(2, "0")}`;
const vychoziOdj = () => { const d = new Date(), m = Math.ceil((d.getHours() * 60 + d.getMinutes()) / 15) * 15; return denI === 0 && m >= 420 && m <= 1080 ? hm(m).padStart(5, "0") : "09:00"; };
function hodinky(){ if (!poslJ) return; const j = poslJ, L = document.querySelectorAll("#zast .kdy"); let t = min(odj || vychoziOdj()); const z = PZ[iso(denI)];
  L.forEach((e, i) => { if (i === 0){ e.textContent = "Odjezd v " + hm(t); return; } const s = j.zastavky[i - 1]; if (!s){ t += j.zpet; e.textContent = "Zpátky kolem " + hm(t); return; }
    t += s.jizda; const od = t; t += s.pobyt; const b = ID[s.id] || s, tma = z && !/r/.test(b.znaky || "") && b.tema !== "pivovar" && t > min(z) + 20; e.innerHTML = `${hm(od)} až ${hm(t)}${tma ? ` <span class="chyba">slunce zapadá v ${z}</span>` : ""}`; }); }
const PZ = {};
function vylet(j, bod = dom){ j.zastavky.forEach(z => { const w = ID[z.id]; if (!z.nazev && w){ z.nazev = w.nazev; z.popis = w.popis; } }); poslJ = j; if (!odj) odj = vychoziOdj(); $("#odjezd").value = odj; pocasi(bod[1], bod[2]).then(p => { p.dny.forEach(x => PZ[x.d] = x.z); hodinky(); }).catch(() => 0);
  posl = {ids: j.zastavky.map(z => z.id), bod, p: !!j.pesky}; $("#vysledek").hidden = false; $("#mapy").href = j.mapy; const n = j.zastavky.length, dV = new Date(); dV.setDate(dV.getDate() + denI); const mV = dV.getMonth() + 1;
  $("#souhrn").innerHTML = `<div><b>${cas(j.celkem)}</b>celkem</div><div><b>${cas(j.jizda)}</b>${j.pesky ? "chůze" : "za volantem"}</div>${j.pesky ? `<div><b>${String(j.km).replace(".", ",")} km</b>pěšky</div>` : ""}<div><b>${n}</b>${n === 1 ? "zastávka" : n < 5 ? "zastávky" : "zastávek"}</div>`;
  $("#zast").innerHTML = `<li><span class="c dom">0</span><div><h3>${esc(bod[0])}</h3><p class="kdy"></p></div></li>` + j.zastavky.map((z, i) => { const o = (ID[z.id] || {}).okoli || {};
    return `<li><span class="c">${i + 1}</span><div><p class="kdy"></p><h3><button data-id="${z.id}">${esc(z.nazev)}</button></h3>${stav(z.id) === "chci" ? `<p class="pozn"><b>Máte to v „Chceme tam“</b></p>` : z.vlastni && !(ID[z.id] || {}).cizi ? `<p class="pozn"><b>Vaše místo</b></p>` : ""}<p class="pozn">${j.pesky ? `${kmt(z.metru / 1000)} pěšky, ${cas(z.jizda)}` : cas(z.jizda) + " jízdy"}, na místě asi ${cas(z.pobyt)}${z.chuze_km >= .3 ? `, od silnice asi ${kmt(z.chuze_km)} pěšky` : ""}</p>${ID[z.id] && !vSez(ID[z.id], mV) ? `<p class="varuj" style="margin-top:6px">V tenhle den je nejspíš zavřeno, sezona začíná v ${MESL[ID[z.id].sez[0]]}.</p>` : ID[z.id] && otevreno(ID[z.id], iso(denI)) === false ? `<p class="varuj" style="margin-top:6px">V tenhle den je zavřeno.</p>` : ""}${z.popis ? `<p style="margin-top:6px">${esc(z.popis)}</p>` : ""}
    ${o.jidlo || o.hriste ? `<p class="pozn" style="margin-top:6px">${[o.jidlo && `Najíst se: ${o.jidlo[0] ? esc(o.jidlo[0]) + " " : ""}(${kmt(o.jidlo[1])})`, o.hriste && `hřiště ${kmt(o.hriste[1])}`].filter(Boolean).join(", ")}</p>` : ""}
    ${n > 1 ? `<button class="mini" data-pryc="${z.id}">Vynechat</button>` : ""}</div></li>`; }).join("") + `<li><span class="c dom">0</span><div><h3>${esc(bod[0])}</h3><p class="kdy"></p><p class="pozn">${j.pesky ? `${kmt(j.zpet_m / 1000)} zpátky, ${cas(j.zpet)}` : cas(j.zpet) + " jízdy zpátky"}</p></div></li>`;
  hodinky(); $("#odjezd").oninput = e => { if (/^\d\d:\d\d$/.test(e.target.value)){ odj = e.target.value; hodinky(); } };
  $("#zast").onclick = e => { const b = e.target.closest("[data-pryc]"); if (b) trasa(posl.ids.filter(x => x !== b.dataset.pryc), bod, !!j.pesky); };
  if (!mapa2){ mapa2 = L.map("v-mapa2", {layers:[podklady().osm], scrollWheelZoom:false}); vr2 = L.layerGroup().addTo(mapa2); } vr2.clearLayers();
  const s = [bod[1], bod[2]], b = [s, ...j.zastavky.map(z => [z.lat, z.lon])]; L.polyline(j.cara && j.cara.length > 1 ? j.cara : [...b, s], {color: j.pesky ? "#c8322b" : "#17452f", weight:4, opacity:.8}).addTo(vr2);
  const pin = (p, t, c) => L.marker(p, {icon: L.divIcon({className:"", html:`<div class="pin" style="${c}">${t}</div>`, iconSize:[28,28], iconAnchor:[14,14]})}).addTo(vr2); pin(s, "0", "background:#7b867f"); j.zastavky.forEach((z, i) => pin([z.lat, z.lon], i + 1, ""));
  mapa2.invalidateSize(); mapa2.fitBounds(b, {padding:[34,34]}); if (j.chybi && j.chybi.length) $("#v-stav").textContent = `Do tohohle času se nevešlo: ${j.chybi.join(", ")}.`; else $("#v-stav").textContent = "";
  $("#vysledek").scrollIntoView({behavior: matchMedia("(prefers-reduced-motion:reduce)").matches ? "auto" : "smooth"});
}
const odkazV = p => (p.p ? "#p=" : "#t=") + [p.bod[1].toFixed(4), p.bod[2].toFixed(4), encodeURIComponent(p.bod[0]), ...p.ids.map(i => { const w = ID[i]; return w && (w.vlastni || w.cizi) ? encodeURIComponent(["~" + i, w.lat, w.lon, w.znaky, w.nazev].join("~")) : encodeURIComponent(i); })].join(",");
$("#posli-v").onclick = () => posl && posli("Výlet: " + posl.ids.map(i => ID[i] ? ID[i].nazev : "").filter(Boolean).join(", "), odkazV(posl));
$("#uloz-v").onclick = () => { if (!posl) return; const v = {kdy: new Date().toLocaleDateString("cs-CZ"), ...posl}; if (MOJE.vylety.some(x => kV(x) === kV(v))) return hlas("Tenhle výlet už uložený máš."); MOJE.vylety = [v, ...MOJE.vylety].slice(0, 20); MOJE.vz[kV(v)] = Date.now(); uloz(); hlas("Výlet je uložený v záložce Moje."); };

/* ---------- akce ---------- */
let AKCE = [], akF = "vse";
const terminy = a => { const d = iso(), h = new Date().getHours() * 60 + new Date().getMinutes(); return a.kdy.filter(t => { if (t.do < d) return false; if (t.do > d) return true; const m = [...t.cas.matchAll(/(\d{1,2}):(\d\d)/g)].pop(); return !m || /od/.test(t.cas) || +m[1] * 60 + +m[2] + (/–/.test(t.cas) ? 0 : 20) > h; }); };
const denA = d => d === iso() ? "dnes" : d === iso(1) ? "zítra" : denD(d);
const kdyA = t => `${t.od === t.do ? denA(t.od) : t.od <= iso() ? `do ${denD(t.do)}` : `${denD(t.od)} až ${denD(t.do)}`}, ${esc(t.cas)}${t.pozn ? `, ${esc(t.pozn)}` : ""}`;
function akce(){
  const v = AKCE.filter(a => akF === "vse" || (akF === "deti" ? /d/.test(a.znaky) : akF === "dest" ? /r/.test(a.znaky) : a.lat && vzd(dom[1], dom[2], a.lat, a.lon) < 20)), D = {}, dlouhe = [];
  v.forEach(a => { const T = terminy(a); if (!T.length) return; if (T.some(t => t.od !== t.do) || T.length > 4 && !["obloha","brusleniCK"].includes(a.id)) dlouhe.push([a, T]); else T.forEach(t => (D[t.od] = D[t.od] || []).push([a, t])); });
  const kar = (a, t, dal = "") => `<li class="akce"><h3>${esc(a.nazev)}</h3><p><b>${t}</b></p><p class="pozn">${esc(a.misto)}, ${esc(a.mesto)}${a.vstup ? `. Vstup: ${esc(a.vstup)}` : ""}</p><p>${esc(a.popis)}</p>${dal}<div class="radek"><a class="btn sek" href="${esc(a.url)}" target="_blank" rel="noopener">Stránka pořadatele</a>${a.lat ? `<a class="btn sek" target="_blank" rel="noopener" href="https://mapy.com/fnc/v1/route?mapset=traffic&routeType=car_fast_traffic&end=${a.lon},${a.lat}">Navigovat</a>` : ""}</div></li>`;
  $("#akce-f").innerHTML = [["vse","Všechny"],["deti","Pro malé děti"],["dest","Pod střechou"],["blizko","Do 20 km od " + (dom[3] || dom[0])]].map(([k, n]) => `<button class="chip ${k === akF ? "on" : ""}" aria-pressed="${k === akF}" data-a="${k}">${n}</button>`).join("");
  $("#akce-s").innerHTML = (Object.keys(D).sort().map(d => `<section><h2>${denA(d).replace(/^./, c => c.toUpperCase())}</h2><ul class="rady">${D[d].map(([a, t]) => kar(a, esc(t.cas) + (t.pozn ? ", " + esc(t.pozn) : ""))).join("")}</ul></section>`).join("")
    + (dlouhe.length ? `<section><h2>Několik dní nebo týdnů</h2><ul class="rady">${dlouhe.map(([a, T]) => kar(a, T.length > 1 ? `do ${denD(T[T.length - 1].do)}, ${esc(T[0].cas)}, ${T[0].od === iso() ? "dnes otevřeno" : "nejblíž " + denA(T[0].od)}` : kdyA(T[0]))).join("")}</ul></section>` : "")) || `<div class="prazdne">Tady zatím žádná akce není.</div>`;
}
let tipD = new Date().getHours() >= 17 ? 1 : 0, tipP = 0;
async function tipy(){
  const d = iso(tipD), den = tipD ? "Zítra" : "Dnes"; let w = null; try { w = (await pocasi(dom[1], dom[2])).dny.find(x => x.d === d); } catch (e) {}
  const mmD = w && w.a ? Math.round((w.a.mm + w.b.mm) * 10) / 10 : null, t = w && w.b ? w.b.t : null, prsi = mmD >= 2, zima = t !== null && t < 6;
  const K = MISTA.filter(b => b.tema === "zazitek" && jde(b, d) && !MOJE.byli[b.id] && (!malé || /d/.test(b.znaky)) && !(b.seo && !b.prov) && !/o/.test(b.znaky) && (!SVATKY.concat("12-31").includes(d.slice(5)) || /f/.test(b.znaky) || (b.prov && !/ověř/.test(b.prov.h))));
  const los = b => { let h = 7 + tipP * 97; for (const c of b.id + d) h = (h * 31 + c.charCodeAt(0)) % 9973; return h / 9973; };
  const sk = b => los(b) + (b.foto2 ? .1 : 0) + (b.prov ? .25 : 0) + (prsi && /r/.test(b.znaky) ? 1.5 : 0) - (zima && druh(b) === "voda" ? .5 : 0) - (zima && !/r/.test(b.znaky) && b.minut > 120 ? .4 : 0);
  const uz = [], nej = f => { const v = K.filter(b => !uz.includes(b) && f(b)).sort((a, b) => sk(b) - sk(a))[0]; if (v) uz.push(v); return v; };
  const T = [["Kousek za roh", nej(b => venku(b) && doma(b) < 10 && b.minut <= 60)], ["Na půl dne", nej(b => venku(b) && doma(b) >= 4 && doma(b) < 45 && b.minut >= 60)], [prsi ? "Radši pod střechu" : "Kdyby se nechtělo ven", nej(b => doma(b) < 45 && /r/.test(b.znaky))]].filter(x => x[1]);
  const proc = b => [/r/.test(b.znaky) ? (prsi ? `pod střechou, má spadnout ${mm(mmD)}` : "pod střechou") : mmD === null ? "" : prsi ? `je to venku a má spadnout ${mm(mmD)}` : `venku, ${mmD ? "jen " + mm(mmD) + " srážek" : "bez deště"}, ${t} °C`, kmt(doma(b)) + " od " + (dom[3] || dom[0]), "asi " + cas(b.minut), /f/.test(b.znaky) ? "zdarma" : "", b.prov ? "otevřeno: " + b.prov.h : /f/.test(b.znaky) ? "" : "otevírací dobu si ověř"].filter(Boolean).join(" · ");
  $("#tipy").innerHTML = `<div class="radek" style="align-items:center"><label class="t" for="odkud2" style="margin:0">Odkud</label><select id="odkud2" style="flex:1;min-width:170px">${$("#odkud").innerHTML}</select></div><div class="radek"><button class="chip ${tipD ? "" : "on"}" data-tip="0">Dnes</button><button class="chip ${tipD ? "on" : ""}" data-tip="1">Zítra</button><button class="chip ${malé ? "on" : ""}" data-tip="deti" aria-pressed="${malé}">Jedou malé děti</button></div>`
    + (T.length ? `<ul class="rady">${T.map(([n, b]) => `<li><button class="rad tip" data-id="${b.id}"><span class="o">${zn(b)}${obr(b)}</span><span class="t"><span class="pozn">${n}</span><h3>${esc(b.nazev)}</h3><span class="m">${esc(proc(b))}</span></span></button></li>`).join("")}</ul><button class="btn sek" data-tip="dal">Jiné tipy</button>` : `<div class="prazdne">Na tenhle den jsem nic nenašel.</div>`)
    + `<p class="pozn">${w && w.z ? `Slunce zapadá v ${w.z}. ` : ""}${w ? `Podle předpovědi Open-Meteo pro ${dom[0] === "Moje poloha" ? "tvoje místo" : esc(dom[0])}.` : "Předpověď se nepodařilo načíst, tipy jsou bez počasí."}</p>`;
  $("#odkud2").value = $("#odkud").value;
}
$("#tipy").onchange = e => { if (e.target.id === "odkud2"){ $("#odkud").value = e.target.value; $("#odkud").onchange({target: e.target}); } };
$("#tipy").onclick = e => { const b = e.target.closest("[data-tip]"); if (!b) return; const x = b.dataset.tip; if (x === "dal") tipP++; else if (x === "deti"){ malé = !malé; ls.set("mk-deti", malé); stavVyletu(); } else tipD = +x; tipy(); };
$("#akce-f").onclick = e => { const b = e.target.closest("[data-a]"); if (b){ akF = b.dataset.a; akce(); } };

/* ---------- moje ---------- */
const ODZ = [[1,"První výprava"],[5,"Toulavé boty"],[10,"Průzkumníci"],[20,"Znalci kraje"],[35,"Stopaři"],[60,"Legendy jihu"]];
function sbirka(by){ const n = by.length, ma = ODZ.filter(o => n >= o[0]).pop(), dal = ODZ.find(o => n < o[0]), od = ma ? ma[0] : 0, k = dal ? dal[0] - n : 0;
  const mist = k === 1 ? "chybí jedno místo" : k < 5 ? `chybí ${k} místa` : `chybí ${k} míst`;
  return `<section class="akce sbirka"><h3>${ma ? ma[1] : "Sbírka značek"}</h3><div class="znacky">${by.map(i => `<button data-id="${i}" aria-label="${esc(ID[i].nazev)}">${zn(ID[i])}</button>`).join("")}${Array(Math.min(k, 12)).fill(`<span class="prazdna"></span>`).join("")}</div><p class="pozn">${dal ? `Do odznaku ${dal[1]} ${mist}. Značku dostanete za každé „Byli jsme“.` : "Máte všechny odznaky."}</p></section>`; }
function moje(){
  const ch = MOJE.chci.filter(i => ID[i]), by = Object.keys(MOJE.byli).filter(i => ID[i]).sort((a, b) => MOJE.byli[b].kdy.localeCompare(MOJE.byli[a].kdy)), c = MISTA.filter(b => b.tema === "zazitek" && !b.vlastni).length, z = by.filter(i => ID[i].tema === "zazitek" && !ID[i].vlastni).length;
  $("#moje").innerHTML = `<div class="souhrn"><div><b>${z} z ${c}</b>zážitků máte za sebou</div><div><b>${ch.length}</b>chcete zažít</div></div>
  ${sbirka(by)}
  <section><h2 style="margin-bottom:10px">Naše místa</h2>${MOJE.vlastni.length ? `<ul class="rady">${MOJE.vlastni.map(w => radek1(ID[w.id])).join("")}</ul>` : `<div class="prazdne">Znáte něco, co v mapě chybí? Přidejte si to. Na mapě stačí podržet prst.</div>`}<button class="btn sek" id="w-novy" style="margin-top:10px;width:100%">Přidat místo</button></section>
  <section id="moje-p"></section>
  <section><h2 style="margin-bottom:10px">Chceme tam</h2>${ch.length ? `<ul class="rady">${ch.map(i => radek1(ID[i])).join("")}</ul><p class="pozn" style="margin-top:8px">Plánovač dává těmhle místům přednost.</p><button class="btn sek" id="poslichci" style="margin-top:10px;width:100%">Poslat seznam</button>` : `<div class="prazdne">Zatím nic. Otevři místo na mapě a klepni na „Chci tam“.</div>`}</section>
  <section><h2 style="margin-bottom:10px">Uložené výlety</h2>${MOJE.vylety.length ? `<ul class="rady">${MOJE.vylety.map((v, i) => `<li class="prazdne" style="border-style:solid"><b style="color:var(--ink)">${v.ids.map(x => ID[x] ? esc(ID[x].nazev) : "").filter(Boolean).join(" → ")}</b><br>${v.p ? "pěšky " : "autem "}z ${esc(v.bod[3] || v.bod[0])}, uloženo ${esc(v.kdy)}<div class="radek" style="margin-top:10px"><button class="btn sek" data-ot="${i}">Otevřít</button><button class="btn sek" data-sm="${i}">Odebrat</button></div></li>`).join("")}</ul>` : `<div class="prazdne">Sestav výlet a ulož si ho, zůstane tady.</div>`}</section>
  <section><h2 style="margin-bottom:10px">Byli jsme</h2>${by.length ? `<ul class="rady">${by.map(i => radek1(ID[i])).join("")}</ul>` : `<div class="prazdne">Až někam dojdete, označte to. Plánovač vás tam pak nebude posílat znovu.</div>`}</section>
  <section class="akce"><h3>Rodinný kód</h3>${RK ? `<p>Všichni s tímhle kódem mají společné seznamy i poznámky.</p><p class="kod" aria-label="Rodinný kód">${RK.replace(/(.{5})/, "$1 ")}</p><div class="radek"><button class="btn sek" data-r="posli">Poslat kód</button><button class="btn sek" data-r="sync">Načíst změny</button><button class="btn sek" data-r="konec">Odpojit telefon</button></div>`
    : `<p>Teď jsou seznamy jen v tomhle telefonu. S kódem je uvidíte oba a zůstanou i při změně adresy.</p><div class="radek"><button class="btn sek" data-r="novy">Vytvořit kód</button></div><label class="t" for="r-kod">Už kód máme</label><div class="radek"><input type="text" id="r-kod" maxlength="14" autocomplete="off" autocapitalize="none" style="flex:1;min-width:150px"><button class="btn sek" data-r="pripoj">Připojit</button></div>`}<p class="pozn" id="r-stav" role="status">Kdo zná kód, seznamy uvidí i změní.</p></section>`;
  $("#w-novy").onclick = () => pridejV(); mojeP();
  if ($("#poslichci")) $("#poslichci").onclick = () => posli("Kam chceme", "#s=" + ch.map(encodeURIComponent).join(","));
  $("#moje").onclick = async e => { const R = e.target.closest("[data-r]"); if (R){ const x = R.dataset.r, st = t => { if ($("#r-stav")) $("#r-stav").textContent = t; };
      try { if (x === "posli") return posli("Naše seznamy v mapě zážitků, kód " + RK, "#r=" + RK); if (x === "konec"){ RK = ""; ls.set("mk-rodina", ""); return moje(); }
        const k = x === "pripoj" ? $("#r-kod").value.toLowerCase().replace(/\s/g, "") : RK; if (x === "pripoj" && !k) return st("Napiš kód."); st("Pracuji…"); await sync(x === "novy" ? "" : k); st("Hotovo, seznamy jsou společné."); } catch (err) { st(err.message === "Failed to fetch" ? "Server neodpovídá, zkus to za chvíli." : err.message); } return; }
    const o = e.target.closest("[data-ot]"), s = e.target.closest("[data-sm]"); if (o){ const v = MOJE.vylety[+o.dataset.ot]; ukaz("vylet"); trasa(v.ids, v.bod, !!v.p); } if (s){ const [v] = MOJE.vylety.splice(+s.dataset.sm, 1); MOJE.vz[kV(v)] = Date.now(); uloz(); moje(); } };
}

/* ---------- start ---------- */
function zOdkazu(){ const h = location.hash; if (h === "#akce") return ukaz("akce"); if (/^#m=/.test(h)){ const id = decodeURIComponent(h.slice(3)), b = ID[id]; if (b){ M.setView([b.lat, b.lon], 13); misto(id); } }
  else if (/^#[tp]=/.test(h)){ const p = h.slice(3).split(","); ukaz("vylet"); trasa(p.slice(3).map(decodeURIComponent).map(i => { if (i[0] !== "~") return i; const [, q, la, lo, z, ...n] = i.split("~"), w = cisteV({id:q, lat:la, lon:lo, znaky:z, nazev:n.join("~")}); if (w.id && isFinite(w.lat) && isFinite(w.lon) && !ID[w.id]){ HOST[w.id] = {...w, foto:"", tema:"zazitek", minut:45, cizi:1}; spojV(); } return w.id; }), [decodeURIComponent(p[2]), +p[0], +p[1]], h[1] === "p"); }
  else if (/^#r=[a-z2-9]{10}$/.test(h)){ history.replaceState(null, "", location.pathname); ukaz("moje"); if (h.slice(3) !== RK && confirm("Připojit se k rodinným seznamům? Tvoje dosavadní místa se k nim přidají.")) sync(h.slice(3)).then(() => hlas("Seznamy jsou společné.")).catch(e => hlas(e.message)); }
  else if (/^#x=/.test(h)){ const [a, k] = h.slice(3).split("."); history.replaceState(null, "", location.pathname); schval(a, k); }
  else if (/^#w=/.test(h)){ history.replaceState(null, "", location.pathname); let w; try { w = cisteV(JSON.parse(decodeURIComponent(h.slice(3)))); } catch (e) { return; } if (!isFinite(w.lat) || !isFinite(w.lon) || !w.id) return;
    if (!ID[w.id] && confirm(`Přidat místo „${w.nazev}“ mezi vaše?`)){ MOJE.vlastni.push(w); MOJE.vz["w:" + w.id] = Date.now(); uloz(); spojV(); kresli(); } if (ID[w.id]){ M.setView([w.lat, w.lon], 15); misto(w.id); } }
  else if (/^#s=/.test(h)){ const v = h.slice(3).split(",").map(decodeURIComponent).filter(i => ID[i] && !MOJE.chci.includes(i)); if (v.length && confirm(`Přidat ${v.length} míst do „Chceme tam“?`)){ MOJE.chci.push(...v); uloz(...v); } history.replaceState(null, "", location.pathname); ukaz("moje"); } }
async function start(){
  const p = podklady(); M = L.map("mapa", {zoomControl:false, layers:[p.osm]}).setView([dom[1], dom[2]], 10); L.control.layers({"Mapa":p.osm, "Letecká":p.orto}, null, {position:"topright"}).addTo(M);
  shluky = L.markerClusterGroup({maxClusterRadius:38, showCoverageOnHover:false, disableClusteringAtZoom:13, iconCreateFunction: c => L.divIcon({className:"", html:`<div class="shluk">${c.getChildCount()}</div>`, iconSize:[38,38]})}).addTo(M);
  M.on("moveend", () => { rail(); if (SL.size) sluzby(); }); M.on("contextmenu", e => pridejV(e.latlng.lat, e.latlng.lng)); cipy(); stavVyletu();
  try { const [a] = await Promise.all([fetch(API + "/api/mista").then(r => { if (!r.ok) throw 0; return r.json(); }), nacti()]); MISTA = a.mista; VZKAZY = a.vzkazy || {}; spojV(); } catch (e) { $("#pocet").textContent = "Místa se nepodařilo načíst, obnov stránku."; return; }
  kresli(); if (innerWidth >= 960) $("#seznam").hidden = false, seznam(); zOdkazu(); addEventListener("hashchange", zOdkazu); if (RK) sync().catch(() => 0); document.addEventListener("visibilitychange", () => { if (!document.hidden && RK) sync().catch(() => 0); });
}
/* bez signálu */
const signal = () => { let e = $("#bezsig"); if (!e){ e = document.createElement("div"); e.id = "bezsig"; e.setAttribute("role", "status"); e.textContent = "Bez signálu. Místa a uložené věci fungují, mapa a plánování výletů ne."; document.body.append(e); } e.hidden = navigator.onLine; };
addEventListener("online", () => { signal(); if (RK) sync().catch(() => 0); }); addEventListener("offline", signal); if (!navigator.onLine) signal();
start();

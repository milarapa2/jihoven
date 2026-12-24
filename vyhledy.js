const API = window.API_URL || "";
/* starší část: výhledy, přidávání, porovnávání, žebříček */
const $ = s => document.querySelector(s);
const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
let DATA = {vyhledy: [], kazi: []}, mini, minibod;
const ls = {get(k){try{return localStorage.getItem(k)}catch(e){return null}}, set(k,v){try{localStorage.setItem(k,v)}catch(e){}}};

/* --- mapy --- */
function podklady(){
  const osm = L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {maxZoom: 19, className: "klid", attribution: "© OpenStreetMap"});
  const orto = L.tileLayer.wms("https://ags.cuzk.gov.cz/arcgis1/services/ORTOFOTO/MapServer/WMSServer", {layers: "0", format: "image/jpeg", maxZoom: 20, attribution: "Ortofoto © ČÚZK"});
  return {osm, orto};
}
const CB = [48.9745, 14.4743];
const p2 = podklady();
mini = L.map("minimapa", {layers: [p2.osm]}).setView(CB, 12);
L.control.layers({"Mapa": p2.osm, "Letecká": p2.orto}).addTo(mini);
mini.on("click", e => nastavBod(e.latlng.lat, e.latlng.lng, "z mapy"));

/* --- detail --- */
function detail(id){
  const v = DATA.vyhledy.find(x => x.id === id); if (!v) return;
  const hv = v.hodnoceni ? "★".repeat(v.hodnoceni) + "☆".repeat(5 - v.hodnoceni) : "";
  $("#sheet-in").innerHTML = `
    <div class="hor">${ZAVRI}</div><div class="hero"><img class="hl" src="${API}/foto/${v.foto}" alt=""></div>
    <div class="tel">
      <div><h2>${esc(v.nazev)}</h2>
        <div class="pozn">${[hv && `<span style="color:var(--okr)">${hv}</span>`, v.obdobi, v.porizeno && new Date(v.porizeno).toLocaleDateString("cs-CZ")].filter(Boolean).join(" · ")}</div></div>
      ${v.popis ? `<p style="margin:0">${esc(v.popis)}</p>` : ""}
      ${v.zdroj ? `<p class="pozn" style="margin:0">Foto: ${esc(v.autor_foto)}, ${esc(v.licence)}, <a href="${esc(v.zdroj_url)}" target="_blank" rel="noopener">${esc(v.zdroj)}</a>. Výhled zatím nikdo neohodnotil – co ho kazí, doplň návrhem.</p>` : ""}
      ${v.kazi.length ? `<div><label class="t">Co kazí výhled</label><div class="radek">${v.kazi.map(k => `<span class="chip">${esc(k)}</span>`).join("")}</div></div>` : ""}
      <div><label class="t">Návrhy na vylepšení</label>
        <ul class="navrhy">${[v.navrh, ...v.navrhy.map(n => n.text)].filter(Boolean).map(t => `<li>${esc(t)}</li>`).join("") || "<li class='pozn'>zatím žádný</li>"}</ul></div>
      <div><textarea id="novy-navrh" maxlength="600" placeholder="Přidat návrh…"></textarea>
        <div class="radek" style="margin-top:8px"><button class="btn" onclick="pridejNavrh('${v.id}')">Přidat návrh</button>
        <a class="btn sek" style="text-decoration:none" target="_blank" rel="noopener" href="https://mapy.com/fnc/v1/route?mapset=outdoor&end=${v.lon},${v.lat}">Navigovat</a></div>
        <p class="pozn" id="navrh-stav"></p></div>
      <details class="pozn"><summary>Správa</summary>
        <div class="radek" style="margin-top:8px"><input type="password" id="admin-kod" placeholder="správcovský kód" style="width:180px">
        <button class="btn sek" onclick="smaz('${v.id}')">Smazat výhled</button></div></details>
    </div>`;
  $("#sheet").classList.add("on");
}
async function smaz(id){
  const k = ($("#admin-kod") || {}).value || "";
  if (!k){ $("#navrh-stav").textContent = "Zadej správcovský kód."; return; }
  const r = await fetch(API + "/api/smazat", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({id, kod: k})});
  const j = await r.json();
  if (r.ok){ zavri(); await nacti(); } else $("#navrh-stav").textContent = j.chyba || "Nepodařilo se.";
}
async function pridejNavrh(id){
  const t = $("#novy-navrh").value.trim(); if (!t) return;
  try { const r = await fetch(API + "/api/navrh", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({vyhled: id, text: t})});
    const j = await r.json(); if (!r.ok) throw new Error(j.chyba || "Nepodařilo se."); await nacti(); detail(id); } catch (e) { $("#navrh-stav").textContent = e.message === "Failed to fetch" ? "Bez signálu to neodejde, zkus to později." : e.message; }
}

/* --- přidání --- */
let hodnoceni = 0, kazi = new Set(), lat = null, lon = null;
function nastavBod(a, b, zdroj){
  lat = a; lon = b;
  if (minibod) minibod.setLatLng([a, b]); else minibod = L.marker([a, b]).addTo(mini);
  mini.setView([a, b], Math.max(mini.getZoom(), 15));
  $("#poloha-t").textContent = `Poloha ${zdroj}: ${a.toFixed(5)}, ${b.toFixed(5)}. Doladíš klepnutím do mapy.`;
}
$("#hvezdy").innerHTML = [1,2,3,4,5].map(i => `<button type="button" data-h="${i}" aria-label="${i} z 5">★</button>`).join("");
$("#hvezdy").onclick = e => { const b = e.target.closest("button"); if (!b) return; hodnoceni = +b.dataset.h;
  document.querySelectorAll("#hvezdy button").forEach(x => x.classList.toggle("on", +x.dataset.h <= hodnoceni)); };
$("#kazi").onclick = e => { const b = e.target.closest(".chip"); if (!b) return; const k = b.dataset.k;
  kazi.has(k) ? kazi.delete(k) : kazi.add(k); b.classList.toggle("on"); };
$("#foto").onchange = e => { const f = e.target.files[0]; if (!f) return;
  const u = URL.createObjectURL(f); $("#volba").querySelector("#volba-t").innerHTML = `<img src="${u}" alt="">`; };
$("#poloha").onclick = () => {
  if (!navigator.geolocation) return $("#poloha-t").textContent = "Telefon polohu neposkytl, klepni do mapy.";
  $("#poloha-t").textContent = "Zjišťuji polohu…";
  navigator.geolocation.getCurrentPosition(p => nastavBod(p.coords.latitude, p.coords.longitude, "z telefonu"),
    () => $("#poloha-t").textContent = "Polohu se nepodařilo zjistit, klepni do mapy.", {enableHighAccuracy: true, timeout: 15000});
};
$("#kod").value = ls.get("mk-kod") || "";
$("#form").onsubmit = async e => {
  e.preventDefault();
  const f = $("#foto").files[0], st = $("#stav");
  if (!f){ st.innerHTML = "<span class='chyba'>Vyber fotku.</span>"; return; }
  const fd = new FormData();
  fd.append("foto", f); fd.append("nazev", $("#nazev").value); fd.append("popis", $("#popis").value);
  fd.append("navrh", $("#navrh").value); fd.append("hodnoceni", hodnoceni || ""); fd.append("kazi", JSON.stringify([...kazi]));
  fd.append("kod", $("#kod").value); if (lat != null){ fd.append("lat", lat); fd.append("lon", lon); }
  $("#odeslat").disabled = true; st.textContent = "Nahrávám a zmenšuji fotku…";
  try{
    const r = await fetch(API + "/api/vyhled", {method: "POST", body: fd}); const j = await r.json();
    if (!r.ok) throw new Error(j.chyba || "Nepodařilo se uložit.");
    ls.set("mk-kod", $("#kod").value);
    st.innerHTML = `<span class="ok">Uloženo.</span>${j.gps_z_fotky && lat == null ? " Polohu jsem vzal z fotky." : ""}`;
    $("#form").reset(); hodnoceni = 0; kazi.clear(); lat = lon = null;
    document.querySelectorAll("#hvezdy button,#kazi .chip").forEach(x => x.classList.remove("on"));
    $("#volba-t").textContent = "Vyfotit nebo vybrat fotku"; $("#kod").value = ls.get("mk-kod") || "";
    if (minibod){ mini.removeLayer(minibod); minibod = null; }
    await nacti(); setTimeout(() => { ukaz("vyhledy"); detail(j.id); }, 600);
  }catch(err){ st.innerHTML = `<span class="chyba">${esc(err.message)}</span>`; }
  $("#odeslat").disabled = false;
};

/* --- porovnání --- */
async function dvojice(){
  const d = $("#duel"); let j; try { const r = await fetch(API + "/api/dvojice"); if (!r.ok) throw 0; j = await r.json(); } catch (e) { d.innerHTML = `<div class="prazdne">Výhledy se nepodařilo načíst. Zkus to klepnutím na Nevím, další dvojice.</div>`; return; }
  if (j.dvojice.length < 2){ d.innerHTML = `<div class="prazdne">K porovnávání jsou potřeba aspoň dva výhledy.</div>`; return; }
  d.innerHTML = j.dvojice.map((v, i) => `<button data-v="${v.id}" data-l="${j.dvojice[1 - i].id}">
    <img src="${API}/foto/${v.foto}" alt=""><span class="cap">${esc(v.nazev)}${v.obdobi ? " · " + v.obdobi : ""}</span></button>`).join("");
}
$("#duel").onclick = async e => { const b = e.target.closest("button"); if (!b) return;
  b.style.outline = "4px solid var(--louka)";
  try { const r = await fetch(API + "/api/hlas", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({vitez: b.dataset.v, porazeny: b.dataset.l})}); if (!r.ok) throw 0; } catch (x) { b.style.outline = ""; return hlas("Hlas se neodeslal, zkus to znovu."); }
  nacti().catch(() => 0); setTimeout(dvojice, 250); };
$("#preskoc").onclick = dvojice;

/* --- žebříček --- */
let filtr = "vše";
function zebricek(){
  const ob = ["vše", "jaro", "léto", "podzim", "zima"];
  $("#obdobi").innerHTML = ob.map(o => `<button class="chip ${o === filtr ? "on" : ""}" data-o="${o}">${o}</button>`).join("");
  const r = DATA.vyhledy.filter(v => filtr === "vše" || v.obdobi === filtr).sort((a, b) => b.elo - a.elo);
  $("#zeb").innerHTML = r.length ? r.map((v, i) => `<li onclick="detail('${v.id}')"><span class="por">${i + 1}</span>
    <img src="${API}/foto/${v.nahled}" alt="" loading="lazy"><div><b>${esc(v.nazev)}</b>
    <div class="m">${v.zapasy} porovnání${v.obdobi ? " · " + v.obdobi : ""}</div></div></li>`).join("")
    : `<div class="prazdne">Zatím tu nic není.</div>`;
}
$("#obdobi").onclick = e => { const b = e.target.closest(".chip"); if (b){ filtr = b.dataset.o; zebricek(); } };

/* --- data --- */
async function nacti(){
  DATA = await (await fetch(API + "/api/vyhledy")).json();
  if (!$("#kazi").children.length) $("#kazi").innerHTML = DATA.kazi.map(k => `<button type="button" class="chip" data-k="${esc(k)}">${esc(k)}</button>`).join("");
  $("#kod-box").hidden = !DATA.kod;
}

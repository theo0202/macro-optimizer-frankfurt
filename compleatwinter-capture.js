// Compleat Chili & Curry: Shop-Anzeige der Gerichte im Browser ablesen → data/compleatwinter-shop-anzeige.json (Kontrollquelle für compleatwinter-crawl.js)
//
// Ablauf (nur wenn der Crawl abbricht bzw. Compleat Gerichte, Optionen oder Werte ändert; nichts in den Warenkorb):
//   1. `node compleatwinter-capture.js` gibt die Snippets aus → im eingebauten Browser auf der Shop-Seite ausführen (javascript_tool). Die Ablesungen
//      sammeln sich in sessionStorage (überleben den Seitenwechsel innerhalb des Shops).
//   2. Produktseite „Chili sin Carne“ öffnen — jedes Bundle des Gerichts in einer Kategorie, in der es gerade steht und zur Uhrzeit bestellbar ist
//      (data/compleatwinter-raw.json → dishes[].bundles: uuid, cats, hours; auch die „Happy Hour“-Variante — der Crawl prüft den Anzeige-Preis gegen das
//      abgelesene Bundle). Beispiel (02.12.2026, vormittags: Bundle 00:00–11:59 in „Ausgewogen/Balanced“):
//      https://compleat.vmos.io/store/bb51e8b9-3301-4bee-bb33-e063fac5ec64/menu/category/a21868d8-840e-40b1-8b4d-28e3064ab23c/bundle/<Bundle-uuid>/bundleCustomization?menuUUID=9a7bd18b-9542-4768-b85a-c48740da87e9
//      (Kategorie „Cozy Winter Specials“ = 34477104-f271-4e1f-8a01-9f6a0f0db3a4) → `await CW_DISH("chili")` (Grundzustand, jede Protein-Option einzeln, Preis vom Knopf)
//   3. dieselbe Seite: „Extras hinzufügen!“ anklicken (Unterseite …&selectedCategoryUUID=…) → `await CW_EXTRAS(0, 20)`, `await CW_EXTRAS(20, 20)` … bis „fertig“
//      (jedes Extra einzeln wählen, Menge 1, Anzeige ablesen, wieder abwählen; ausverkaufte Karten sind gesperrt → null)
//   4. Produktseite „Thai Lemon Curry“ → `await CW_DISH("thai")` (dazu jede Zutat von „Entferne den Haken …“ einzeln ab- und wieder anwählen)
//   5. `await CW_EXPORT()` → { sha256, length, json } → JSON unverändert in eine Datei schreiben (javascript_tool gibt Strings unverändert zurück; die Preise
//      enthalten ein geschütztes Leerzeichen vor „€“) → `node compleatwinter-capture.js --save <Datei> <sha256>` prüft die Prüfsumme und schreibt die Datei
"use strict";
const fs = require("fs");
const path = require("path");
const crypto = require("crypto");

const OUT = path.join(__dirname, "data", "compleatwinter-shop-anzeige.json");
const SOURCE = "Compleat-Onlineshop, Store Frankfurt Nordend: Produktseiten von Chili sin Carne und Thai Lemon Curry („Cozy Winter Specials“; je Gericht ein Bundle, uuid unter bundle — die Bundles eines Gerichts sind bis auf den Grundpreis gleich) im Browser geöffnet, Reiter „Nährwerte“, Anzeige „Nutrition facts per serving“ abgelesen — Grundzustand, jede Option von „Wähle deine Proteine …“ einzeln gewählt (Preis vom Knopf „Zur Bestellung hinzufügen“), beim Thai Lemon Curry jede Zutat von „Entferne den Haken …“ einzeln abgewählt und wieder angehakt; beim Chili sin Carne jedes Extra (Unterseite „Wähle deine Extras“) einzeln gewählt (Menge 1) und wieder abgewählt (Kartentext mit Preis und kcal). Werte als angezeigt in der Reihenfolge kcal, kJ, Fett, Kohlenhydrate, gesättigt, Zucker, Eiweiß, Ballaststoffe, Salz; null = Karte ausverkauft (nicht wählbar). Nichts in den Warenkorb gelegt. Übertragen mit Prüfsumme sha256 des kompakten JSON (im Browser und lokal verglichen). Kontrollquelle für node compleatwinter-crawl.js; nicht von Hand ändern.";

// ── Browser-Snippets (als Text ausgegeben) ──
const SNIPPET = String.raw`
window.__cwRead = () => {
  const LBL = { "Energie (kcal)": "kcal", "Energie (kJ)": "kj", "Fett": "fat", "Kohlenhydrate": "carbs", "davon gesättigt": "sat", "davon Zucker": "sugars", "Eiweiß": "protein", "Ballaststoffe": "fibre", "Salz": "salt" };
  const VALUE = /^(--|-?\d+(?:[.,]\d+)?\s*(?:g|kcal|kJ)?)$/;
  const p = document.querySelector("[role=tabpanel]");
  const lines = (p ? p.innerText : "").split("\n").map(s => s.trim()).filter(Boolean), out = {};
  for (let i = 0; i + 1 < lines.length; i++) { const k = LBL[lines[i]]; if (k && out[k] == null && VALUE.test(lines[i + 1])) out[k] = lines[i + 1].replace(/\s*(g|kcal|kJ)$/, ""); }
  return out;
};
window.__cwVec = s => ["kcal", "kj", "fat", "carbs", "sat", "sugars", "protein", "fibre", "salt"].map(k => s[k] == null ? null : s[k]);
window.__cwPrice = () => { const b = [...document.querySelectorAll("button")].find(x => /Zur Bestellung hinzufügen/.test(x.textContent)); return b ? b.textContent.replace(/.*hinzufügen/, "").trim() : null; };
window.__cwGet = () => JSON.parse(sessionStorage.getItem("__fraCW") || "{}");
window.__cwSet = o => sessionStorage.setItem("__fraCW", JSON.stringify(o));
window.CW_DISH = async function (key) {
  const sleep = ms => new Promise(r => setTimeout(r, ms)), read = window.__cwRead, vec = window.__cwVec, price = window.__cwPrice;
  const tab = [...document.querySelectorAll("[role=tab]")].find(b => /Nährwerte/.test(b.textContent));
  if (!tab) throw new Error("Reiter „Nährwerte“ fehlt — Produktseite des Gerichts öffnen");
  if (tab.getAttribute("aria-selected") !== "true") { tab.click(); await sleep(700); }
  const same = (a, b) => JSON.stringify(a) === JSON.stringify(b);
  const waitChange = async prev => { for (let t = 0; t < 40; t++) { await sleep(100); const r = read(); if (!same(r, prev) && r.kcal) return r; } return read(); };
  const sec = name => { const hd = [...document.querySelectorAll("h1,h2,h3,h4,h5,h6")].find(x => x.textContent.includes(name)); return hd ? hd.closest("li") : null; };
  const at = new Date().toISOString(), base = read(), bp = price(), proteins = [], removals = [];
  const pl = [...sec("Wähle deine Proteine").querySelectorAll("li")];
  for (const li of pl) { const name = li.innerText.split("\n")[0].trim(), input = li.querySelector("input"); if (!input) continue; const before = read(); if (!input.checked) input.click(); const v = /Keine Proteine/.test(name) ? read() : await waitChange(before); proteins.push([name, price(), vec(v)]); }
  { const f = pl[0].querySelector("input"); if (!f.checked) { const b = read(); f.click(); await waitChange(b); } }
  const rs = sec("Entferne den Haken");
  for (const li of (rs ? [...rs.querySelectorAll("li")] : [])) { const name = li.innerText.split("\n")[0].trim(), input = li.querySelector("input"); if (!input) continue; const before = read(); input.click(); const v = await waitChange(before); removals.push([name, input.checked, vec(v)]); const b2 = read(); input.click(); await waitChange(b2); }
  const bundle = (location.href.match(/bundle\/([0-9a-f-]{36})/) || [])[1];
  const category = (location.href.match(/category\/([0-9a-f-]{36})/) || [])[1];
  const d = { bundle, category, at, base: vec(base), price: bp, removeSection: !!rs, proteins };
  if (rs) { d.removals = removals; d.afterSame = same(read(), base); }
  const o = window.__cwGet(); o[key] = d; window.__cwSet(o);
  return { key, proteins: proteins.length, removals: removals.length, base: base.kcal };
};
window.CW_EXTRAS = async function (from, count) {
  const sleep = ms => new Promise(r => setTimeout(r, ms)), read = window.__cwRead, vec = window.__cwVec;
  const same = (a, b) => JSON.stringify(a) === JSON.stringify(b);
  const o = window.__cwGet();
  if (!o.chiliExtras) o.chiliExtras = { at: new Date().toISOString(), bundle: (location.href.match(/bundle\/([0-9a-f-]{36})/) || [])[1], base: vec(read()), items: [] };
  const base = read();
  if (!same(vec(base), o.chiliExtras.base)) throw new Error("Anzeige ≠ Grundzustand — Seite neu laden");
  const cards = [...document.querySelectorAll("li[data-test^='card-']")].filter(li => /^card-\d+-[0-9a-f-]{36}$/.test(li.getAttribute("data-test") || ""));
  const done = new Set(o.chiliExtras.items.map(x => x[0]));
  for (const li of cards.slice(from, from + count)) {
    const name = (li.querySelector("[data-test='item-name']") || {}).textContent || li.innerText.split("\n")[0];
    if (done.has(name)) continue;
    const cardText = li.innerText.replace(/\s+/g, " ").trim(), input = li.querySelector("input");
    if (!input || input.disabled) { o.chiliExtras.items.push([name, cardText, null]); continue; }
    input.click();
    let v = null;
    for (let t = 0; t < 30 && !v; t++) { await sleep(100); const r = read(); if (!same(r, base)) v = r; }
    const qty = (document.getElementById(li.id + "-quantity") || {}).textContent;
    if (!v) { if (!(input.checked && /^1/.test(qty || ""))) throw new Error("Zeitüberschreitung: " + name); v = read(); }
    const rm = li.querySelector("[data-test='decrease-quantity-btn']");
    if (!rm) throw new Error("Kein „Remove“-Knopf bei " + name);
    rm.click();
    for (let t = 0; t < 50; t++) { await sleep(100); if (same(read(), base) && !li.querySelector("input").checked) break; if (t === 49) throw new Error(name + " abwählen"); }
    o.chiliExtras.items.push([name, cardText, vec(v)]);
    window.__cwSet(o);
  }
  window.__cwSet(o);
  const next = from + count;
  return next < cards.length ? "weiter mit CW_EXTRAS(" + next + ", " + count + ") — bisher " + o.chiliExtras.items.length : "fertig: " + o.chiliExtras.items.length + " von " + cards.length;
};
window.CW_EXPORT = async function () {
  const o = window.__cwGet();
  const NAMES = { "34477104-f271-4e1f-8a01-9f6a0f0db3a4": "Cozy Winter Specials", "a21868d8-840e-40b1-8b4d-28e3064ab23c": "Ausgewogen/Balanced" };
  const cats = [...new Set([o.chili, o.thai].filter(Boolean).map(d => NAMES[d.category] || d.category).filter(Boolean))];
  const out = { readAt: new Date().toISOString(), store: "Frankfurt Nordend", category: cats.join(" / ") || "Cozy Winter Specials", chili: o.chili, thai: o.thai, chiliExtras: o.chiliExtras };
  const json = JSON.stringify(out);
  const buf = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(json));
  return { sha256: [...new Uint8Array(buf)].map(b => b.toString(16).padStart(2, "0")).join(""), length: json.length, json };
};
// dann: await CW_DISH("chili") · (Unterseite Extras) await CW_EXTRAS(0, 20) … · (Thai-Seite) await CW_DISH("thai") · await CW_EXPORT()`;

// Neue Ablesung übernehmen: kompaktes JSON aus dem Browser (CW_EXPORT().json, unverändert) + dessen sha256
function save(file, sha) {
  const s = fs.readFileSync(file, "utf8").replace(/^﻿/, "").replace(/\r?\n$/, "");
  const got = crypto.createHash("sha256").update(s, "utf8").digest("hex");
  if (got !== sha) { console.error("Prüfsumme falsch: " + got + " statt " + sha + " — nichts gespeichert"); process.exit(1); }
  const o = JSON.parse(s);
  for (const k of ["chili", "thai", "chiliExtras"]) if (!o[k]) { console.error("„" + k + "“ fehlt in der Ablesung — nichts gespeichert"); process.exit(1); }
  fs.writeFileSync(OUT, JSON.stringify(Object.assign({ _source: SOURCE.replace("(im Browser und lokal verglichen)", "(" + sha + ", im Browser und lokal verglichen)") }, o), null, 1) + "\n");
  console.log("gespeichert → " + path.relative(__dirname, OUT) + " (" + o.chili.proteins.length + " + " + o.thai.proteins.length + " Protein-Optionen, " + (o.thai.removals || []).length + " abgewählte Zutaten, " + o.chiliExtras.items.length + " Extras)");
}

module.exports = { SNIPPET, save, SOURCE };
if (require.main === module) {
  const a = process.argv.slice(2);
  if (a[0] === "--save") save(a[1], a[2]);
  else console.log(SNIPPET);
}

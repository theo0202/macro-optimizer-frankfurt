// Compleat Chili & Curry bei Uber Eats erfassen → data/compleatwinter-ubereats.json (Quelle für den Tab „Compleat Chili & Curry (Uber Eats)“;
// User 02.12.2026: eigener Uber-Eats-Tab mit 13,90 € und der Bestellanleitung von Uber Eats)
//
// Uber Eats blockt Skript-Abrufe seiner API (Cloudflare) → die beiden Produktseiten im eingebauten Browser normal öffnen (Cookie-Banner „Reject“, keine
// Adresse nötig; bei einer Bot-Prüfung abbrechen und den User fragen — nie umgehen). Nichts in den Warenkorb.
//   1. `node compleatwinter-ubereats-capture.js` gibt das Snippet aus → auf der Produktseite per javascript_tool ausführen
//   2. Chili sin Carne:  https://www.ubereats.com/de-en/store/compleat-frankfurt-nordend/eYMk_k0wVIWdpa9-gxeDhg/aabb7948-0359-5803-84b7-977f85d0c2a4/43b521d0-a77f-5dd2-9577-a8ff8f98ea72/d6f742f0-4aa2-5923-844e-2d80e2cbf094
//      → `await CWU_CAPTURE("Chili sin Carne")` (legt die Erfassung in sessionStorage ab; sie überlebt den Seitenwechsel innerhalb von ubereats.com)
//   3. Thai Lemon Curry: …/43b521d0-a77f-5dd2-9577-a8ff8f98ea72/3a955352-0b09-53fc-b57f-8821b69c511b → Snippet erneut ausführen → `await CWU_CAPTURE("Thai Lemon Curry")`
//   4. `await CWU_EXPORT()` → { sha256, length, data } — data ist das Objekt (das Browser-Werkzeug sortiert Objektschlüssel; die Prüfsumme gilt deshalb für
//      das kanonische JSON mit sortierten Schlüsseln). data unverändert als JSON in eine Datei schreiben → `node compleatwinter-ubereats-capture.js --save
//      <Datei> <sha256>` prüft die Prüfsumme und schreibt data/compleatwinter-ubereats.json
//   5. node compleatwinter-crawl.js → node compleatwinter-update.js → node tests.js
// Die Seite enthält die Menüdaten im Script-Tag __REACT_QUERY_STATE__ (Anführungszeichen als ", Backslashes als %5C). Im Compleat-Shop ausverkaufte
// Extras blendet Uber Eats aus — der Crawl behält sie mit dem Shop-Preis und markiert sie (notListed, Schalter „Exclude unavailable ingredients“).
"use strict";
const fs = require("fs");
const path = require("path");
const crypto = require("crypto");

const OUT = path.join(__dirname, "data", "compleatwinter-ubereats.json");
const SOURCE = "Uber Eats, Compleat Frankfurt Nordend: Produktseiten „Chili sin Carne“ und „Thai Lemon Curry“ (Kategorie „Cozy Winter Specials“) im Browser geöffnet (ohne Adresse, nichts im Warenkorb), Menüdaten aus dem Script-Tag __REACT_QUERY_STATE__: Artikel (Titel, uuid, Preis in Cent, Beschreibung), je Optionsgruppe Titel, minPermitted, maxPermitted und je Option Titel, Preis in Cent, maxPermitted, defaultQuantity (1 = angehakt), isSoldOut und die kcal-Angabe von Uber Eats („adds N Cal.“). Übertragen mit Prüfsumme sha256 des kanonischen JSON (Schlüssel sortiert; im Browser und lokal verglichen). Quelle für node compleatwinter-crawl.js; nicht von Hand ändern.";

// kanonisches JSON: Schlüssel rekursiv sortiert (Arrays in ihrer Reihenfolge) — im Browser und hier identisch
function canonical(o) {
  if (Array.isArray(o)) return "[" + o.map(canonical).join(",") + "]";
  if (o && typeof o === "object") return "{" + Object.keys(o).sort().map(k => JSON.stringify(k) + ":" + canonical(o[k])).join(",") + "}";
  return JSON.stringify(o);
}

const SNIPPET = String.raw`
window.__cwuCanon = ${canonical.toString()};
window.CWU_CAPTURE = async function (dishName) {
  const el = document.getElementById("__REACT_QUERY_STATE__");
  if (!el) throw new Error("__REACT_QUERY_STATE__ fehlt — ist die Produktseite geöffnet?");
  const dec = el.textContent.trim().replace(/\\u([0-9a-fA-F]{4})/g, (m, hex) => String.fromCharCode(parseInt(hex, 16))).replace(/%5C/g, "\\");
  const data = JSON.parse(dec);
  let item = null;
  const seen = new Set();
  (function walk(o, depth) {
    if (item || !o || typeof o !== "object" || seen.has(o) || depth > 40) return;
    seen.add(o);
    if (Array.isArray(o.customizationsList) && o.title === dishName) { item = o; return; }
    for (const k of Object.keys(o)) walk(o[k], depth + 1);
  })(data, 0);
  if (!item) throw new Error("Artikel „" + dishName + "“ mit Optionen nicht gefunden");
  const subtitle = op => ((op.subtitle || []).flatMap(s => (s.children || []).map(c => c.text || "")).join(" ") || null);
  const out = {
    capturedAt: new Date().toISOString(), pageUrl: location.href,
    item: { title: item.title, uuid: item.uuid, price: item.price, isSoldOut: !!item.isSoldOut, description: item.itemDescription || item.description || null },
    groups: item.customizationsList.map(g => ({
      title: g.title, minPermitted: g.minPermitted, maxPermitted: g.maxPermitted,
      options: (g.options || []).map(op => ({ title: op.title, price: op.price, maxPermitted: op.maxPermitted, defaultQuantity: op.defaultQuantity, isSoldOut: !!op.isSoldOut, subtitle: subtitle(op) })),
    })),
  };
  const all = JSON.parse(sessionStorage.getItem("__fraCWU") || "{}");
  all[dishName] = out;
  sessionStorage.setItem("__fraCWU", JSON.stringify(all));
  return { dish: dishName, price: out.item.price, groups: out.groups.map(g => g.title + " [" + g.minPermitted + "–" + g.maxPermitted + "] " + g.options.length), captured: Object.keys(all) };
};
window.CWU_EXPORT = async function () {
  const all = JSON.parse(sessionStorage.getItem("__fraCWU") || "{}");
  const dishes = ["Chili sin Carne", "Thai Lemon Curry"].map(n => all[n]);
  if (dishes.some(d => !d)) throw new Error("es fehlt: " + ["Chili sin Carne", "Thai Lemon Curry"].filter(n => !all[n]).join(", "));
  const data = { dishes };
  const buf = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(window.__cwuCanon(data)));
  return { sha256: [...new Uint8Array(buf)].map(b => b.toString(16).padStart(2, "0")).join(""), length: window.__cwuCanon(data).length, data };
};
// dann: await CWU_CAPTURE("Chili sin Carne") · (Thai-Seite, Snippet erneut) await CWU_CAPTURE("Thai Lemon Curry") · await CWU_EXPORT()`;

// Erfassung übernehmen: data (als JSON-Datei, Schlüssel-Reihenfolge egal) + sha256 des kanonischen JSON
function save(file, sha) {
  const o = JSON.parse(fs.readFileSync(file, "utf8").replace(/^﻿/, ""));
  const data = o.data && o.dishes == null ? o.data : o;
  const got = crypto.createHash("sha256").update(canonical(data), "utf8").digest("hex");
  if (got !== sha) { console.error("Prüfsumme falsch: " + got + " statt " + sha + " — nichts gespeichert"); process.exit(1); }
  const names = (data.dishes || []).map(d => d && d.item && d.item.title);
  if (names.join("|") !== "Chili sin Carne|Thai Lemon Curry") { console.error("Gerichte fehlen oder falsch: " + names.join(", ") + " — nichts gespeichert"); process.exit(1); }
  // lesbare Reihenfolge der Schlüssel (wie im Browser erzeugt)
  const order = d => ({
    capturedAt: d.capturedAt, pageUrl: d.pageUrl,
    item: { title: d.item.title, uuid: d.item.uuid, price: d.item.price, isSoldOut: d.item.isSoldOut, description: d.item.description },
    groups: d.groups.map(g => ({ title: g.title, minPermitted: g.minPermitted, maxPermitted: g.maxPermitted,
      options: g.options.map(x => ({ title: x.title, price: x.price, maxPermitted: x.maxPermitted, defaultQuantity: x.defaultQuantity, isSoldOut: x.isSoldOut, subtitle: x.subtitle })) })),
  });
  const out = { _source: SOURCE.replace("(Schlüssel sortiert; im Browser und lokal verglichen)", "(Schlüssel sortiert; " + sha + ", im Browser und lokal verglichen)"), dishes: data.dishes.map(order) };
  if (canonical({ dishes: out.dishes }) !== canonical(data)) { console.error("Umordnen hat Inhalte verändert — nichts gespeichert"); process.exit(1); }
  fs.writeFileSync(OUT, JSON.stringify(out, null, 1) + "\n");
  console.log("gespeichert → " + path.relative(__dirname, OUT) + " · " + out.dishes.map(d => d.item.title + " " + (d.item.price / 100).toFixed(2) + " € (" + d.groups.map(g => g.title + ": " + g.options.length).join(", ") + ")").join(" · "));
}

module.exports = { SNIPPET, save, SOURCE, canonical };
if (require.main === module) {
  const a = process.argv.slice(2);
  if (a[0] === "--save") save(a[1], a[2]);
  else console.log(SNIPPET);
}

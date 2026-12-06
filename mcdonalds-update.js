// Generiert den MCDONALDS-Block in index.html aus data/mcdonalds-raw.json: node mcdonalds-update.js
// Zwei Konstanten für zwei Tabs (User 06.12.2026):
//   MCDONALDS     = Tab „McDonald's (Wolt)“: je bei Wolt bestellbarem Produkt die offiziellen Werte je Portion von mcdonalds.com, Wolt-Name,
//                   Wolt-Kategorie und Preis. sauce:true = Sauce/Dip/Dressing (Schalter „No sauces & dressings“) · orderNote = Pflicht-Auswahl bei
//                   Wolt, die der Order Guide nennt (z.B. Nuggets „Sauce 1/2, Sauce 2/2: Ohne Sauce“ — die Werte gelten ohne die inklusive Sauce)
//   MCDONALDS_ALL = Tab „McDonald's (all products)“: alle Produkte von mcdonalds.com (auch Frühstück und Getränke) mit Kategorie, Portionsgröße g,
//                   ohne Preise; Wahlzutaten des McFlurry® Original Mix & Match als Extras am McFlurry (addon/addons, höchstens 2 je McFlurry)
// Für Hinweis und Fußzeile der App: asOf (Abruf), readAt (Anzeige jeder Produktseite abgelesen), noData (Wolt-Artikel ohne Werte), amountDiffs
// (Mengenangabe Wolt ≠ Website, es gelten die Werte der Website), idFixes (Produktseite mit falscher Nummer → Werte des eigenen Eintrags),
// dbOnly (nur in McDonald's Nährwert-Datenbank, nicht auf der Website), blocked (gesperrte Produkte — offizielle Werte passen nicht zusammen, User
// 06.12.2026; fehlen in beiden Tabs, der Hinweis nennt sie). warn = Werte passen nicht zusammen, aber (noch) nicht gesperrt (Hinweis in der App).
"use strict";
const path = require("path");
const U = require("./update-lib.js");

const KEY = "MCDONALDS";
const RAW = path.join(__dirname, "data", "mcdonalds-raw.json");
const lit = o => JSON.stringify(o).replace(/"([A-Za-z_][A-Za-z0-9_]*)":/g, "$1:");
const SAUCE_RE = /Sauce|Dip |Dip$|Ketchup|Mayonnaise|Dressing/;
// Extras am Produkt (Tab „all products“): Wahlzutaten nur zusammen mit einem McFlurry® Original Mix & Match, höchstens 2 je McFlurry (Wolt:
// „Zutat (inklusive) 1/2, 2/2“)
const ADDON_HOSTS = [{ host: "McFlurry® Original Mix & Match", addons: /^Wahlzutat /, group: "Wahlzutat", max: 2 }];

// Pflicht-Auswahlen zusammenfassen: gleiche „Ohne …“-Option → „Sauce 1/2, Sauce 2/2: Ohne Sauce“
function orderNote(required) {
  const byNone = new Map();
  for (const r of required || []) { if (!byNone.has(r.none)) byNone.set(r.none, []); byNone.get(r.none).push(r.group); }
  return [...byNone].map(([none, groups]) => groups.join(", ") + ": " + none).join(" · ");
}
// Hinweis, wenn die offiziellen Werte nicht zusammenpassen (wie checkItem): kcal ↔ Makros, Zucker > KH, gesättigte > Fett
function warnOf(v) {
  const iss = U.checkItem(v), w = [];
  if (iss.some(s => /^kcal/.test(s))) w.push(v.kcal + " kcal, but 4·carbs + 4·protein + 9·fat = " + Math.round(4 * v.carbs + 4 * v.protein + 9 * v.fat) + " kcal");
  if (iss.some(s => /^sugars/.test(s))) w.push(v.sugars + " g sugar but only " + v.carbs + " g carbs");
  if (iss.some(s => /^sat/.test(s))) w.push(v.sat + " g saturated fat but only " + v.fat + " g fat");
  return w.length ? "mcdonalds.com's values don't add up: " + w.join("; ") : null;
}
function values(p, name) {
  const o = {};
  for (const k of U.KEYS) { const v = p.perServing[k]; if (typeof v !== "number" || !(v >= 0)) throw new Error(name + ": " + k + " fehlt"); o[k] = v; }
  return o;
}

function buildData(raw) {
  const bySite = Object.fromEntries(raw.products.map(p => [p.siteId, p]));
  const cats = raw.wolt.cats.map(c => ({ id: c.id, name: c.name, on: !!c.on }));
  const catIds = new Set(cats.map(c => c.id));
  const used = new Set();
  const blocked = raw.wolt.items.filter(w => bySite[w.siteId] && bySite[w.siteId].blocked).map(w => w.name);
  const items = raw.wolt.items.filter(w => !(bySite[w.siteId] && bySite[w.siteId].blocked)).map(w => {
    const p = bySite[w.siteId];
    if (!p) throw new Error("Website-Produkt fehlt: " + w.siteName + " (" + w.siteId + ")");
    if (!catIds.has(w.cat)) throw new Error("Unbekannte Kategorie bei " + w.name + ": " + w.cat);
    if (typeof w.price !== "number" || !(w.price >= 0)) throw new Error("Preis fehlt: " + w.name);
    let id = U.slugId(w.name);
    while (used.has(id)) id += "_2";
    used.add(id);
    const o = Object.assign({ id, name: w.name, cat: w.cat }, values(p, w.name));
    o.price = U.round(w.price, 2);
    if (w.sauce) o.sauce = true;
    const note = orderNote(w.required);
    if (note) o.orderNote = note;
    const warn = warnOf(o);
    if (warn) o.warn = warn;
    if (p.shellfish) o.shellfish = true;
    return o;
  });
  const woltBySite = new Map(raw.wolt.items.map(w => [w.siteId, w.name]));
  const noData = (raw._meta.noData || []).map(s => (String(s).match(/^(.*) \([\d.]+ €\) — /) || [null, String(s)])[1]);
  const amountDiffs = (raw._meta.amountDiffs || []).map(a => ({ wolt: a.wolt, site: a.site, g: a.servingG }));
  const idFixes = (raw._meta.idFixes || []).filter(f => woltBySite.has(f.apiId)).map(f => ({ name: woltBySite.get(f.apiId), shows: f.pageShows }));
  const dbOnly = (raw._meta.dbOnly || []).filter(d => woltBySite.has(d.apiId)).map(d => woltBySite.get(d.apiId));
  return { asOf: raw._meta.fetchedAt.slice(0, 10), noData, amountDiffs, idFixes, dbOnly, blocked, cats, items };
}

// Tab „McDonald's (all products)“: Kategorien in der Reihenfolge von _meta.allCats, Produkte je Kategorie in der Reihenfolge der Website
function buildAll(raw) {
  const cats = (raw._meta.allCats || []).map(c => Object.assign({ id: c.id, name: c.name, on: !!c.on }, c.drink ? { drink: true } : {}));
  if (!cats.length) throw new Error("_meta.allCats fehlt");
  const used = new Set();
  const items = [];
  const blocked = cats.flatMap(c => raw.products.filter(x => x.allCat === c.id && !x.shellfish && x.blocked).map(x => x.allName || x.listName));
  for (const c of cats) for (const p of raw.products.filter(x => x.allCat === c.id && !x.shellfish && !x.blocked)) {
    const name = p.allName || p.listName;
    let id = U.slugId(name);
    while (used.has(id)) id += "_2";
    used.add(id);
    const o = Object.assign({ id, name, cat: c.id }, values(p, name));
    if (typeof p.servingG === "number") o.g = p.servingG;
    if (c.id === "beilagen" && SAUCE_RE.test(name)) o.sauce = true;
    if (p.dbOnly) o.db = true;
    if (p.pageId) o.fixed = true;
    const warn = warnOf(o);
    if (warn) o.warn = warn;
    items.push(o);
  }
  for (const a of ADDON_HOSTS) {
    const host = items.find(x => x.name === a.host), adds = items.filter(x => a.addons.test(x.name));
    if (!adds.length) continue;
    if (!host) throw new Error("Extras ohne Produkt: " + adds.map(x => x.name).join(", ") + " (" + a.host + " fehlt)");
    for (const x of adds) x.addon = true;
    host.addons = [{ group: a.group, max: a.max, opts: Object.fromEntries(adds.map(x => [x.id, x.name])) }];
  }
  const idFixes = (raw._meta.idFixes || []).map(f => ({ name: (raw.products.find(p => p.siteId === f.apiId) || {}).allName || f.name, shows: f.pageShows }));
  const dbOnly = (raw._meta.dbOnly || []).map(d => (raw.products.find(p => p.siteId === d.apiId) || {}).allName || d.name);
  const dc = raw._meta.displayControl || {};
  return { asOf: raw._meta.fetchedAt.slice(0, 10), readAt: dc.readAt || null, pages: dc.pages || 0, idFixes, dbOnly, blocked, cats, items };
}

function blockLines(raw) {
  const data = buildData(raw), all = buildAll(raw);
  const lines = [
    "// Quelle: mcdonalds.com/de (offizielle Nährwerte je Produkt) · Menü, Namen + Preise: Wolt " + raw.wolt.venue + ", Stand " + raw._meta.fetchedAt.slice(0, 10),
    "const " + KEY + " = {",
    "  asOf: " + JSON.stringify(data.asOf) + ",",
    "  noData: " + lit(data.noData) + ",",
    "  amountDiffs: " + lit(data.amountDiffs) + ",",
    "  idFixes: " + lit(data.idFixes) + ",",
    "  dbOnly: " + lit(data.dbOnly) + ",",
    "  blocked: " + lit(data.blocked) + ",",
    "  cats: [",
  ];
  for (const c of data.cats) lines.push("    " + lit(c) + ",");
  lines.push("  ],", "  items: [");
  for (const x of data.items) lines.push("    " + lit(x) + ",");
  lines.push("  ],", "};");
  lines.push("// Tab „McDonald's (all products)“: alle Produkte von mcdonalds.com/de (jede Produktseite abgelesen am " + all.readAt + "), keine Preise",
    "const " + KEY + "_ALL = {",
    "  asOf: " + JSON.stringify(all.asOf) + ", readAt: " + JSON.stringify(all.readAt) + ", pages: " + all.pages + ",",
    "  idFixes: " + lit(all.idFixes) + ",",
    "  dbOnly: " + lit(all.dbOnly) + ",",
    "  blocked: " + lit(all.blocked) + ",",
    "  cats: [");
  for (const c of all.cats) lines.push("    " + lit(c) + ",");
  lines.push("  ],", "  items: [");
  for (const x of all.items) lines.push("    " + lit(x) + ",");
  lines.push("  ],", "};");
  return { lines: U.wrapBlock(KEY, "node mcdonalds-update.js aus data/mcdonalds-raw.json", lines), data, all };
}

module.exports = { buildData, buildAll, blockLines, orderNote, warnOf };

if (require.main === module) {
  const raw = U.readJSON(RAW);
  const { lines, data, all } = blockLines(raw);
  U.writeBlock(path.join(__dirname, "index.html"), KEY, lines);
  console.log("Wolt: " + data.items.length + " Produkte → index.html (" + KEY + "-Block): " + data.cats.map(c => c.name + " " + data.items.filter(x => x.cat === c.id).length + (c.on ? "" : " (aus)")).join(", "));
  console.log("Alle: " + all.items.length + " Produkte (" + KEY + "_ALL): " + all.cats.map(c => c.name + " " + all.items.filter(x => x.cat === c.id).length + (c.on ? "" : " (aus)")).join(", "));
  const warns = [...data.items, ...all.items].filter(x => x.warn).map(x => x.name);
  console.log("Gesperrt: Wolt " + (data.blocked.join(", ") || "–") + " · alle Produkte " + (all.blocked.join(", ") || "–"));
  console.log("Mit Hinweis (Werte passen nicht zusammen, nicht gesperrt): " + ([...new Set(warns)].join(", ") || "–"));
}

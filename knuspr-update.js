// Knuspr: data/knuspr-raw.json → KNUSPR-Block in index.html: node knuspr-update.js
// Kompakt (≈ 9.000 Produkte): je Produkt ein Array [Knuspr-id, Name, Kategorie-Index, Packung, Einheit, Preis, [8 Werte je 100 g bzw. 100 ml
// in KEYS-Reihenfolge], Merkmale, Referenz-Index]. Einheit "g"/"ml" = Packung in Gramm bzw. ml, "pc" = Stück (Werte trotzdem je 100 g).
// Merkmale (Buchstaben): o = beim Abruf nicht vorrätig, f = Fisch, t = Thunfisch, a = Würzgemüse (Zwiebel, Knoblauch, Chili …), w = Wiegeware
// (Packung ca.), g = vegane Alternative aus Weizengluten, e = vegane Alternative nur aus Erbsenprotein, d = Koriander/Minze im Namen,
// h = Koriander/Minze in den Zutaten, k = kcal aus kJ gerechnet, m = Werte je 100 ml; nicht angegeben (→ 0): S = gesättigte Fettsäuren,
// Z = Zucker, B = Ballaststoffe, L = Salz. Referenz = Index in refs (BLS 4.0: [Code, Name, foodId]).
"use strict";
const path = require("path");
const U = require("./update-lib.js");

const RAW = path.join(__dirname, "data", "knuspr-raw.json");
const KEY = "KNUSPR";

function build(raw) {
  const cats = raw._meta.cats.map(c => ({ id: c.id, name: c.name, slot: c.slot || null, on: !!c.on }));
  const catIdx = Object.fromEntries(cats.map((c, i) => [c.id, i]));
  const refs = [], refIdx = new Map();
  const r3 = v => Math.round(v * 1000) / 1000;
  const ND = { sat: "S", sugars: "Z", fibre: "B", salt: "L" };
  const rows = [];
  const items = raw.items.slice().sort((a, b) => (catIdx[a.cat] - catIdx[b.cat]) || a.name.localeCompare(b.name, "de") || a.id - b.id);
  for (const d of items) {
    if (catIdx[d.cat] == null) throw new Error("Unbekannte Kategorie " + d.cat + " bei " + d.name);
    if (!(d.pack > 0)) throw new Error("Keine Packungsgröße: " + d.name);
    if (!(d.price > 0)) throw new Error("Kein Preis: " + d.name);
    for (const k of U.KEYS) if (typeof d.per100[k] !== "number" || !isFinite(d.per100[k]) || d.per100[k] < 0) throw new Error(d.name + ": ungültiger Wert " + k);
    const flags = (d.inStock ? "" : "o") + (d.fish ? "f" : "") + (d.tuna ? "t" : "") + (d.aromatic ? "a" : "") + (d.weighted ? "w" : "")
      + (d.wheatGluten ? "g" : "") + (d.pea ? "e" : "") + (d.dislike ? "d" : "") + (d.herbs ? "h" : "") + (d.kcalFromKJ ? "k" : "")
      + (d.basis === "ml" ? "m" : "") + (d.notDeclared || []).map(k => ND[k] || "").join("");
    let ri = null;
    if (d.ref) {
      if (!refIdx.has(d.ref.code)) { refIdx.set(d.ref.code, refs.length); refs.push([d.ref.code, d.ref.name, d.ref.foodId]); }
      ri = refIdx.get(d.ref.code);
    }
    const unit = d.packUnit === "piece" ? "pc" : d.packUnit;
    const a = [d.id, d.name, catIdx[d.cat], r3(d.pack), unit, d.price, U.KEYS.map(k => r3(d.per100[k]))];
    if (flags || ri != null) a.push(flags);
    if (ri != null) a.push(ri);
    rows.push(a);
  }
  const head = {
    asOf: raw._meta.fetchedAt.slice(0, 10),
    warehouse: "Frankfurt und Umgebung",
    blocked: raw._meta.blocked.length,
    noData: raw._meta.noData.length,
  };
  const lines = ["const KNUSPR = {"];
  for (const [k, v] of Object.entries(head)) lines.push("  " + k + ": " + JSON.stringify(v) + ",");
  lines.push("  cats: [");
  for (const c of cats) lines.push("    " + JSON.stringify(c) + ",");
  lines.push("  ],");
  lines.push("  refs: " + JSON.stringify(refs) + ",");
  lines.push("  items: [");
  for (const a of rows) lines.push("    " + JSON.stringify(a) + ",");
  lines.push("  ],");
  lines.push("};");
  return { lines: U.wrapBlock(KEY, "node knuspr-update.js aus data/knuspr-raw.json", lines), rows, cats, refs };
}

function main() {
  const raw = U.readJSON(RAW);
  const { lines, rows, cats, refs } = build(raw);
  U.writeBlock(path.join(__dirname, "index.html"), KEY, lines);
  const byCat = {}; for (const a of rows) byCat[cats[a[2]].id] = (byCat[cats[a[2]].id] || 0) + 1;
  console.log("KNUSPR-Block: " + rows.length + " Produkte in " + cats.length + " Kategorien, " + refs.length + " BLS-Referenzen, Stand " + raw._meta.fetchedAt.slice(0, 10));
  console.log("Je Kategorie: " + cats.map(c => c.id + " " + (byCat[c.id] || 0)).join(", "));
  console.log("Blockgröße: " + Math.round(lines.join("\n").length / 1024) + " KB");
}
module.exports = { build };
if (require.main === module) main();

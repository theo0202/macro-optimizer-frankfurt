// Generiert den EATHAPPY-Block in index.html aus data/eathappy-raw.json: node eathappy-update.js
// Das ganze Eat-Happy-Sortiment (User 22.12.2026) im eigenen Tab „Eat Happy (In-Store)“ (User 22.12.2026: „ich will wie für alle anderen Restaurants einen
// eigenen Reiter für Eat Happy, hat nichts mehr mit Edeka Graf zu tun!“):
//   · `name` wie auf der Website; die `id` beginnt weiter mit „eat_happy_“ (slugId des Namens mit Marke) — so finden Listen, die noch unter dem
//     Edeka-Tab gespeichert sind, in den neuen Tab (ehMoveIds), und die Pre-selected meals nutzen dieselben ids
//   · `p100` × `g`: g = Standardgewicht laut Website, schwankt täglich → im Tracker je Box änderbar, der Boxpreis bleibt
//   · `fish`/`tuna` → Schalter „No fish“/„No tuna“ · `until` = befristet erhältlich bis (danach nicht mehr vorgeschlagen) · `selected` = nur an
//     ausgewählten Standorten · `unavailable` = auf der Website ausverkauft · `serves` = Verzehrempfehlung („ca. 4 Personen“)
//   · `herbs` = enthält Koriander/Minze (Hinweis); steht es im Namen, schlägt der Optimizer das Produkt nie von selbst vor (`pick`), ebenso
//     den eingelegten Ingwer (reine Würz-Beilage)
//   · `warn` = auffällige Angabe der Website (⚠), `fix` = korrigierter Wert mit Begründung
//   · `surimi` = enthält Surimi, die Allergenliste nennt deshalb „Krebstiere“ — im Tracker mit ⚠ (User 22.12.2026: „Surimi ist okay, ist ja Weißfisch“)
// Weggelassen: Schalentier (_meta.shellfish; die Namen stehen im Block unter `leftOut` für den Hinweistext) und beim Abruf schon abgelaufene Produkte.
"use strict";
const path = require("path");
const U = require("./update-lib.js");

const KEY = "EATHAPPY";
const RAW = path.join(__dirname, "data", "eathappy-raw.json");
const lit = o => JSON.stringify(o).replace(/"([A-Za-z_][A-Za-z0-9_]*)":/g, "$1:");

function buildData(raw) {
  const items = [], used = new Set(), asOf = raw._meta.fetchedAt.slice(0, 10), expired = [];
  for (const p of raw.items) {
    if (p.shellfish) continue;                                                      // Krebs-/Weichtier laut Allergenliste oder Text (User 13.09.2026)
    if (p.limitedUntil && p.limitedUntil < asOf) { expired.push(p.siteName); continue; }   // die Website listet Befristetes teils weiter
    const id = U.slugId(p.name);
    if (used.has(id)) throw new Error("Produkt-id doppelt: " + id);
    used.add(id);
    if (!/^eat_happy_/.test(id)) throw new Error("Produkt-id ohne „eat_happy_“: " + id);
    const o = { id, name: p.siteName, cat: p.cat, g: U.round(p.portionG, 1), p100: Object.fromEntries(U.KEYS.map(k => [k, U.round(p.per100[k] || 0, 2)])), price: p.price, url: p.url };
    if (p.fish) o.fish = true;                 // Schalter „No fish“
    if (p.tuna) o.tuna = true;                 // Schalter „No tuna“
    if (p.noShellfish) o.noShellfish = true;   // Allergenliste geprüft → die App hält „California …“ nicht für ein Schalentier
    if (p.surimi) o.surimi = true;             // Krebstiere laut Allergenliste, aber nur vom Surimi → drin, mit ⚠
    if (p.unavailable) o.unavailable = true;   // auf der Website ausverkauft
    if (p.limitedUntil) o.until = p.limitedUntil;
    if (p.selectedStores) o.selected = true;
    if (p.serves) o.serves = p.serves;
    if (p.herbs) o.herbs = p.herbs;
    if (p.dislike || p.sideOnly) o.pick = true;   // Minze/Koriander im Namen bzw. reine Würz-Beilage (Ingwer): nie von selbst vorgeschlagen
    if (p.warn) o.warn = p.warn;
    if (p.correction) o.fix = p.correction;
    items.push(o);
  }
  const cats = raw.cats.filter(c => items.some(x => x.cat === c.id)).map(c => ({ id: c.id, name: c.name, on: c.on !== false }));
  for (const x of items) if (!cats.some(c => c.id === x.cat)) throw new Error("Unbekannte Kategorie bei " + x.name + ": " + x.cat);
  const names = why => raw.items.filter(p => p.shellfishWhy === why).map(p => p.siteName).sort((a, b) => a.localeCompare(b, "de"));
  return { asOf, listed: raw.items.length, leftOut: { shrimp: names("shrimp"), allergen: names("allergen") }, cats, items, expired };
}

function blockLines(raw) {
  const data = buildData(raw);
  const lines = [
    "// Quelle: eathappy.de/produkte (Produktliste + jede Produktseite) · Werte je 100 g für den ganzen Boxinhalt inkl. Saucen, Menge = Standardgewicht · Stand " + data.asOf,
    "const " + KEY + " = {",
    "  asOf: " + JSON.stringify(data.asOf) + ", listed: " + data.listed + ",   // Produkte auf der Website; davon nicht im Tracker (Schalentier):",
    "  leftOut: " + lit(data.leftOut) + ",",
    "  cats: [",
  ];
  for (const c of data.cats) lines.push("    " + lit(c) + ",");
  lines.push("  ],", "  items: [");
  for (const x of data.items) lines.push("    " + lit(x) + ",");
  lines.push("  ],", "};");
  return { lines: U.wrapBlock(KEY, "node eathappy-update.js aus data/eathappy-raw.json", lines), data };
}

module.exports = { buildData, blockLines };

if (require.main === module) {
  const raw = U.readJSON(RAW);
  const { lines, data } = blockLines(raw);
  U.writeBlock(path.join(__dirname, "index.html"), KEY, lines);
  const L = data.leftOut, kcal = x => Math.round(x.p100.kcal * x.g / 100);
  console.log(data.items.length + " Produkte → index.html (" + KEY + "-Block): " + data.cats.map(c => c.name + " " + data.items.filter(x => x.cat === c.id).length + (c.on ? "" : " (Chip startet aus)")).join(", "));
  console.log("Nicht im Block: " + (L.shrimp.length + L.allergen.length) + " mit Krebstieren (" + L.shrimp.length + " Garnele, " + L.allergen.length + " laut Allergenliste)" + (data.expired.length ? " · abgelaufen: " + data.expired.join(", ") : "") +
    " · im Block mit ⚠ Surimi: " + data.items.filter(x => x.surimi).length);
  console.log("Ganze Box: " + Math.min(...data.items.map(kcal)) + "–" + Math.max(...data.items.map(kcal)) + " kcal · Preise " + Math.min(...data.items.map(x => x.price)).toFixed(2) + "–" + Math.max(...data.items.map(x => x.price)).toFixed(2) + " €");
}

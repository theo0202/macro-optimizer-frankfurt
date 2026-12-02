// Generiert den COMPLEAT-Block in index.html aus data/compleat-raw.json: node compleat-update.js
// Build-Your-Own (kind:"byo"): kompletter Shop-Datensatz (Werte pro 100 g + Portion) plus je Plattform das Bowl-Menü
// (Wolt „Build your Bowl", Uber Eats „Selbst zusammenstellen") mit Grundpreis, Preisen und fertigen Portionswerten je Option
// (pro 100 × Plattform-Menge / 100).
//
// GESPERRTE Zutaten (raw.ingredients[].blocked; aktuell keine — Bunter Bio Quinoa war es vom 15.09. bis 20.10.2026) bleiben im Datensatz, werden
// aber aus ALLEN Plattform-Menüs weggelassen → nie im Rechner, nie in der Suche, nie als Ausschluss-Option.
//
// TYPISCHE WERTE statt der Shop-Werte (raw.ingredients[].reference, User 27.10.2026: Sojasauce): per100 ist dann schon die Referenz (der Crawl
// rechnet sie um), die Optionen folgen automatisch; der Block trägt dazu ref (Quelle) und shopPer100 (offizielle Shop-Werte) für den Hinweis.
// KORRIGIERTE Shop-Werte (raw.ingredients[].corrected, User 11.11.2026: Pulled Salmon ohne Ballaststoffe): per100 ist schon korrigiert, der
// Block trägt shopPer100 und fix (Begründung, Englisch) für den Hinweis in der App (compleatFixNote, compleatFixFooter).
"use strict";
const path = require("path");
const U = require("./update-lib.js");

const KEY = "COMPLEAT";
const RAW = path.join(__dirname, "data", "compleat-raw.json");
const PLATFORMS = ["wolt", "ubereats"];
const GROUP_ORDER = ["base", "protein", "extra", "vitamine", "toppings", "dip"];
const ROLES = new Set(["base", "protein", "extra", "dip"]);

// Kurzname für Karten/Titel: Wolt „Rotkohl, geraspelt, 50 g" → „Rotkohl" · Uber Eats „Basmati Reis (250g)" → „Basmati Reis",
// „Hühnchen - Halbe Portion (50g)" → „½ Hühnchen", „Olivenöl (20ml), Salz & halbe Zitrone" → „Olivenöl, Salz & halbe Zitrone"
function shortName(n) {
  const s = String(n);
  const half = s.match(/^(.*) - Halbe Portion \(\d+(?:[.,]\d+)?\s*(?:g|ml)\)$/i);
  if (half) return "½ " + half[1].trim();
  const portion = /\s*\(\d+(?:[.,]\d+)?\s*(?:g|ml)\)/i;
  if (portion.test(s)) return s.replace(portion, "").replace(/\s+,/g, ",").trim();
  return s.split(",")[0].trim();
}
// JS-Literal ohne Anführungszeichen um einfache Keys (wie die übrigen Datenblöcke)
const lit = o => JSON.stringify(o).replace(/"([A-Za-z_][A-Za-z0-9_]*)":/g, "$1:");
const groupRank = id => { const i = GROUP_ORDER.indexOf(id); if (i < 0) throw new Error("Unbekannte Gruppen-id: " + id); return i; };

function buildMenu(raw, platform) {
  const menu = raw[platform];
  if (!menu) throw new Error("Plattform fehlt in raw.json: " + platform);
  const ingById = Object.fromEntries(raw.ingredients.map(x => [x.id, x]));
  const used = new Set(), skipped = [];
  const groups = [...menu.groups].sort((a, b) => groupRank(a.id) - groupRank(b.id)).map(g => ({
    id: g.id, name: g.name, min: g.min, max: g.max, none: g.noneOption || null,
    options: g.options.filter(o => {
      const ing = ingById[o.ingredient];
      if (!ing) throw new Error("Zutat fehlt: " + o.ingredient + " (" + o.name + ")");
      if (ing.blocked) { skipped.push(g.name + ": " + o.name); return false; } // gesperrt → nie im Rechner
      return true;
    }).map(o => {
      const ing = ingById[o.ingredient];
      const role = o.role || g.id;
      if (!ROLES.has(role)) throw new Error("Unbekannte Rolle " + role + " (" + o.name + ")");
      if (typeof o.price !== "number" || !(o.price >= 0)) throw new Error("Preis fehlt: " + o.name);
      let id = U.slugId(g.id + "_" + o.name);
      while (used.has(id)) id += "_2";
      used.add(id);
      const opt = { id, name: o.name, short: shortName(o.name), group: g.id, role, ing: o.ingredient, amount: o.amount, unit: o.unit, maxQty: o.maxQty, price: o.price };
      if (o.half) opt.half = true;
      for (const k of U.KEYS) opt[k] = U.round(ing.per100[k] * o.amount / 100, 2);
      if (ing.crunch) opt.crunch = true;
      if (ing.shellfish) opt.shellfish = true;
      // Plattform nennt noch die alte Menge, nachdem Compleat sie im Shop geändert hat (02.11.2026: Uber Eats Hühnchen 100 g, Shop und Wolt 80 g):
      // gerechnet wird mit der Menge der Plattform, shopAmount trägt die Shop-Menge für den Hinweis in der App (compleatStaleNote)
      // Plattform führt die Option gerade nicht (User 03.11.2026): Datum für die App → Schalter „Exclude unavailable ingredients“
      if (o.notListed) opt.notListed = o.notListedSince || raw._meta.fetchedAt.slice(0, 10);
      // Menge im Namen passt nicht zur kcal-Angabe der Plattform (10.11.2026: Uber Eats „Hart gekochtes Ei (40g)“ mit 78 kcal = 50 g):
      // gerechnet wird mit amount, nameAmount trägt die Menge im Namen für den Hinweis in der App (compleatAmountNote)
      if (o.nameAmount != null) opt.nameAmount = o.nameAmount;
      if (!o.half && o.amount !== ing.portion && (raw._meta.portionChanges || []).some(c => c.where === "Shop" && c.name === ing.shopName)) opt.shopAmount = ing.portion;
      return opt;
    }),
  }));
  if (typeof menu.itemPrice !== "number") throw new Error("Grundpreis fehlt: " + platform);
  // Vorauswahl der Plattform (Wolt wählt im Pflicht-Dip „Curvy Curry Dip“ vor → Menükarte 4 € statt 2 € Grundpreis).
  // Der Rechner nutzt sie nur für den Hinweistext; gerechnet wird mit Grundpreis + tatsächlich gewählten Optionen.
  const preselected = (menu.preselected || []).map(x => {
    if (!groups.some(g => g.id === x.group)) throw new Error("Vorauswahl zeigt auf unbekannte Gruppe: " + x.group + " (" + platform + ")");
    if (typeof x.price !== "number" || !(x.price >= 0)) throw new Error("Vorauswahl ohne Preis: " + x.name + " (" + platform + ")");
    return { group: x.group, name: x.name, price: x.price };
  });
  // Pflicht-Rollen laut Plattform: eine Portionen-Rolle (base/protein) ist nur Pflicht, wenn ihre Gruppe min ≥ 1 verlangt und keine
  // „ohne …“-Option hat. Wolt und Uber Eats: Basis und Proteine 0–… → keine (User 11.10.2026: „bei Compleat muss keine Basis gewählt
  // werden … genau das gleiche gilt für alle anderen Kategorien“; bis dahin rechnete der Tracker mit ≥1 Base + ≥1 Protein)
  const needs = role => groups.some(g => g.min >= 1 && !g.none && g.options.some(o => o.role === role));
  // Reihenfolge der Gruppen im Bestellfenster der Plattform (Reihenfolge in raw.json = Plattform; seit 02.12.2026 für den Order Guide, User 02.12.2026:
  // Uber Eats zeigt die Dips zuerst und wechselt die Reihenfolge ab und zu) — nur, wenn sie von der festen Reihenfolge der Gruppen abweicht
  const windowOrder = menu.groups.map(g => g.id).filter(id => groups.some(g => g.id === id));
  return { item: menu.item, page: menu.page, basePrice: menu.itemPrice, require: { base: needs("base"), protein: needs("protein") }, preselected, groups, skipped,
    windowOrder: windowOrder.join() === groups.map(g => g.id).join() ? null : windowOrder };
}

function blockLines(raw) {
  const menus = PLATFORMS.filter(pf => raw[pf]).map(pf => [pf, buildMenu(raw, pf)]);
  const blocked = raw.ingredients.filter(x => x.blocked);
  const lines = [
    "// Quelle: Compleat-Onlineshop (compleat.vmos.io, Frankfurt Nordend), Stand " + raw._meta.fetchedAt.slice(0, 10) + " · Shop-Werte pro 100 g × Menge · Menüs + Preise: " +
      menus.map(([pf, m]) => (pf === "wolt" ? "Wolt" : "Uber Eats") + " „" + m.item + "“" + (raw[pf].capturedAt ? " (erfasst " + raw[pf].capturedAt.slice(0, 10) + ")" : "")).join(", "),
    ...raw.ingredients.filter(x => x.reference).map(x => "// TYPISCHE WERTE statt der Shop-Werte: " + x.shopName + " — " + x.valuesFrom + (x.reference.density ? " (" + x.reference.density + ")" : "")),
    ...raw.ingredients.filter(x => x.corrected).map(x => "// KORRIGIERT (Shop-Wert sicher falsch): " + x.shopName + " — " + x.corrected.keys.map(k => k + " " + x.shopPer100[k] + " → " + x.per100[k]).join(", ") + " je 100 " + x.unit + " (" + x.corrected.note + ")"),
    ...blocked.map(x => "// GESPERRT (nie im Rechner, auf keiner Plattform): " + x.shopName + " — " + x.blocked),
    "const " + KEY + " = {",
    "  // Kompletter Shop-Datensatz (auch Zutaten, die eine Plattform nicht anbietet)",
    "  ingredients: [",
  ];
  for (const x of raw.ingredients) {
    const o = { id: x.id, name: x.name, group: x.group, portion: x.portion, unit: x.unit, per100: x.per100, allergens: x.allergens };
    if (x.halfPortion) o.halfPortion = x.halfPortion;
    if (x.crunch) o.crunch = true;
    if (x.shellfish) o.shellfish = true;
    if (x.blocked) o.blocked = x.blocked;
    if (x.soldOut) o.soldOut = true; // beim letzten Crawl im Shop ausverkauft (bleibt im Menü, Hinweis in der App)
    if (x.reference) { o.ref = x.reference.label; o.shopPer100 = x.shopPer100; } // typische Werte statt der Shop-Werte (Hinweis in der App)
    if (x.corrected) { o.fix = x.corrected.note; o.shopPer100 = x.shopPer100; } // einzelne Shop-Werte korrigiert (Hinweis in der App)
    lines.push("    " + lit(o) + ",");
  }
  lines.push("  ],");
  lines.push("  // Stand des letzten Crawls (Shop-Werte, Menüs, Ausverkauft-Status)", "  asOf: " + JSON.stringify(raw._meta.fetchedAt.slice(0, 10)) + ",");
  // Shop-Anzeige zuletzt Karte für Karte abgelesen (data/compleat-shop-anzeige.json) → Fußzeile der App
  lines.push("  shopCheckedAt: " + JSON.stringify(String(raw._meta.shopControl.readAt || "").slice(0, 10)) + ",");
  for (const [pf, m] of menus) {
    // capturedAt = Menü im Browser erfasst (Uber Eats) → Fußzeile der App
    lines.push("  " + pf + ": {", "    item: " + JSON.stringify(m.item) + ", page: " + JSON.stringify(m.page) + ", basePrice: " + m.basePrice + "," + (raw[pf].capturedAt ? " capturedAt: " + JSON.stringify(raw[pf].capturedAt.slice(0, 10)) + "," : ""));
    lines.push("    require: " + lit(m.require) + ", // Pflicht-Rollen laut Plattform (Gruppen-Minimum; keine → jede Gruppe optional)");
    // Vorausgewählte Pflicht-Optionen der Plattform (nur für den Hinweistext „Menükarte zeigt …“)
    if (m.preselected.length) lines.push("    preselected: [" + m.preselected.map(lit).join(",") + "],");
    if (m.windowOrder) lines.push("    windowOrder: " + JSON.stringify(m.windowOrder) + ", // Reihenfolge im Bestellfenster der Plattform (Order Guide)");
    lines.push("    groups: [");
    for (const g of m.groups) {
      lines.push("      { id:" + JSON.stringify(g.id) + ",name:" + JSON.stringify(g.name) + ",min:" + g.min + ",max:" + g.max + ",none:" + JSON.stringify(g.none) + ",options:[");
      for (const o of g.options) lines.push("        " + lit(o) + ",");
      lines.push("      ] },");
    }
    lines.push("    ],", "  },");
  }
  lines.push("};");
  return { lines: U.wrapBlock(KEY, "node compleat-update.js aus data/compleat-raw.json", lines), menus };
}

module.exports = { buildMenu, blockLines, shortName };

if (require.main === module) {
  const raw = U.readJSON(RAW);
  const { lines, menus } = blockLines(raw);
  U.writeBlock(path.join(__dirname, "index.html"), KEY, lines);
  console.log(raw.ingredients.length + " Zutaten → index.html (" + KEY + "-Block)");
  for (const [pf, m] of menus) {
    console.log("  " + pf + " „" + m.item + "“ (Grundpreis " + m.basePrice + " €): " + m.groups.map(g => g.name + " " + g.options.length).join(", ") +
      " · Pflicht: " + (Object.keys(m.require).filter(k => m.require[k]).join(" + ") || "keine Gruppe"));
    if (m.skipped.length) console.log("    gesperrt, nicht im Menü des Rechners: " + m.skipped.join(", "));
  }
}

// Generiert den COMPLEATWINTER-Block in index.html aus data/compleatwinter-raw.json: node compleatwinter-update.js
// Compleat „Cozy Winter Specials“ im Compleat-Onlineshop (User 01.12.2026): Chili sin Carne und Thai Lemon Curry als eigener Tab (Bowl-Engine):
//   Gruppe „gericht“ = je Gericht × Protein-Option eine Variante (Rolle protein, genau eine je Bestellung; Werte = Standard-Zutaten + Protein-Option,
//   Preis = Grundpreis + Aufpreis; contains = Gramm je Zutat für Must include / Exclude / Doppel-Anordnungen)
//   Gruppe „extras“ = „Wähle deine Extras“ (Rolle extra, Dips/Dressings Rolle dip = höchstens einer), Werte = Tracker-Werte der Zutat je 100 g × Menge laut
//   Name (wie in den übrigen Compleat-Tabs: Sojasauce typische Werte, Pulled Salmon ohne Ballaststoffe)
"use strict";
const path = require("path");
const U = require("./update-lib.js");

const KEY = "COMPLEATWINTER";
const RAW = path.join(__dirname, "data", "compleatwinter-raw.json");
const lit = o => JSON.stringify(o).replace(/"([A-Za-z_][A-Za-z0-9_]*)":/g, "$1:");
// „Basmati Reis (250g)“ → „Basmati Reis“ · „Olivenöl (20ml), Salz & halbe Zitrone“ → „Olivenöl, Salz & halbe Zitrone“ · „Veganes Hühnchen planted.chicken (80g)“ → „Veganes Hühnchen“
const shortName = n => String(n).replace(/\s*\(\d+(?:[.,]\d+)?\s*(?:g|ml)\)/i, "").replace(/\s+,/g, ",").replace(/\s+planted\.chicken$/i, "").trim();

function build(raw) {
  const ing = Object.fromEntries(raw.ingredients.map(x => [x.id, x]));
  const val = (id, amount) => Object.fromEntries(U.KEYS.map(k => [k, ing[id].per100[k] * amount / 100]));
  const add = (a, b) => Object.fromEntries(U.KEYS.map(k => [k, (a[k] || 0) + b[k]]));
  const r2 = v => Object.fromEntries(U.KEYS.map(k => [k, U.round(v[k], 2)]));
  const extraIds = new Set(raw.extras.map(x => x.ing));
  const variants = [], dishes = [];
  for (const d of raw.dishes) {
    let std = {};
    const contains = {};
    for (const p of d.parts) { std = add(std, val(p.ing, p.amount)); contains[p.ing] = (contains[p.ing] || 0) + p.amount; }
    for (const p of d.proteins) {
      const v = p.ing ? add(std, val(p.ing, p.amount)) : std, c = Object.assign({}, contains);
      if (p.ing) c[p.ing] = (c[p.ing] || 0) + p.amount;
      const o = {
        id: U.slugId(d.name + " " + (p.ing ? p.name : "keine proteine")), name: d.name + " · " + p.name, short: d.name + (p.ing ? " · " + shortName(p.name) + " " + p.amount + " g" : ""),
        group: "gericht", role: "protein", ing: d.id, dish: d.id, maxQty: 1, price: U.round(d.price + p.price, 2), proteinName: p.name, proteinPrice: p.price,
      };
      if (p.ing) { o.proteinIng = p.ing; o.proteinGrams = p.amount; }
      o.contains = c;
      Object.assign(o, r2(v));
      variants.push(o);
    }
    dishes.push({
      id: d.id, name: d.name, price: d.price, hhName: d.happyHour ? d.happyHour.name : null, hhPrice: d.happyHour ? d.happyHour.price : null,
      proteinGroup: d.proteinGroup.name, removeGroup: d.removeGroup && d.removeGroup.visible ? d.removeGroup.name : null, extrasGroup: d.extrasGroup.name,
      parts: d.parts.map(p => Object.assign({ ing: p.ing, name: p.name, amount: p.amount, unit: p.unit }, p.removable ? { removable: true } : {}, r2(val(p.ing, p.amount)))),
      standard: r2(std), allergens: d.allergens,
    });
  }
  // Extras: Haupt-Proteine (wie im Wolt-Tab) als eigene Engine-Gruppe „xprot“ (Rolle base, je 1×) — der Extras-Index der Bowl-Engine fasst höchstens
  // 30 Extras; im Shop stehen sie in derselben Gruppe „Wähle deine Extras“ und zählen auch hier zum Extras-Chip (compleatWinterMenus)
  const extraOpt = x => {
    const i = ing[x.ing], role = x.proteinMain ? "base" : i.group === "dips" ? "dip" : "extra";
    const o = { id: "x_" + x.ing, name: x.name, short: shortName(x.name), group: x.proteinMain ? "xprot" : "extras", role, ing: x.ing, amount: x.amount, unit: x.unit, maxQty: 1, price: x.price };
    if (i.crunch) o.crunch = true;
    if (x.soldOut) o.soldOut = true;
    return Object.assign(o, r2(val(x.ing, x.amount)));
  };
  const xprot = raw.extras.filter(x => x.proteinMain).map(extraOpt), extras = raw.extras.filter(x => !x.proteinMain).map(extraOpt);
  if (xprot.length < 4) throw new Error("Haupt-Proteine unter den Extras fehlen (proteinMain)");
  // Zutaten: Gerichte (Werte an den Varianten), Standard-Zutaten, Extras (mit Tracker-Werten je 100 g; Hinweis-Felder wie im COMPLEAT-Block)
  const ingredients = [
    ...raw.dishes.map(d => ({ id: d.id, name: d.name, kind: "dish", valuesOnOptions: true })),
    ...raw.ingredients.map(x => {
      const o = { id: x.id, name: x.name, kind: extraIds.has(x.id) ? "extra" : "part", group: x.group, unit: x.unit, per100: x.per100 };
      if (x.crunch) o.crunch = true;
      if (x.shopPer100) o.shopPer100 = x.shopPer100;
      if (x.fibreNotDeclared) o.fibreNotDeclared = true;
      return o;
    }),
  ];
  const sizes = raw.dishes.map(d => d.extrasGroup.max);
  // „Happy Hour“ (eigenes Bundle je Gericht, 1 € günstiger, gleiche Werte): Zeiten aus dem Crawl („12:00–14:00 täglich“) → { from, to, daily }
  const hhs = [...new Set(raw.dishes.map(d => (d.happyHour && d.happyHour.hours) || ""))];
  if (hhs.length !== 1) throw new Error("Happy-Hour-Zeiten der Gerichte uneinheitlich: " + JSON.stringify(hhs));
  const hm = hhs[0].match(/^(\d\d:\d\d)–(\d\d:\d\d)( täglich)?$/);
  if (hhs[0] && !hm) throw new Error("Happy-Hour-Zeiten unlesbar: " + hhs[0]);
  return {
    asOf: raw._meta.fetchedAt.slice(0, 10), shopCheckedAt: raw._meta.shopControl.readAt,
    store: raw.store.name + " (" + raw.store.address.split(",")[0] + ")", category: raw.dishes[0].category,
    happyHour: hm ? { from: hm[1], to: hm[2], daily: !!hm[3] } : null,
    dishes, ingredients,
    menu: {
      item: raw.dishes.map(d => d.name).join(" · "), basePrice: 0, require: { base: false, protein: true },
      groups: [
        { id: "gericht", name: "Gericht", min: 1, max: 1, none: null, options: variants },
        { id: "xprot", name: raw.dishes[0].extrasGroup.name + " (Proteine)", min: 0, max: xprot.length, none: null, options: xprot },
        { id: "extras", name: raw.dishes[0].extrasGroup.name, min: 0, max: Math.min(...sizes), none: null, options: extras },
      ],
    },
  };
}

function blockLines(raw) {
  const b = build(raw);
  const lines = [
    "// Quelle: Compleat-Onlineshop (compleat.vmos.io, Frankfurt Nordend, „" + b.category + "“), Stand " + b.asOf + " · Shop-Werte je 100 g × Menge laut Name · Preise des Shops (Abholen & hier essen) · Shop-Anzeige abgelesen " + b.shopCheckedAt,
    "// Nicht bei Wolt und Uber Eats (01.12.2026). Ballaststoffe nicht angegeben (→ 0): " + raw.ingredients.filter(x => x.fibreNotDeclared).map(x => x.shopName).join(", "),
    "const " + KEY + " = {",
    "  asOf: " + JSON.stringify(b.asOf) + ", shopCheckedAt: " + JSON.stringify(b.shopCheckedAt) + ", store: " + JSON.stringify(b.store) + ", category: " + JSON.stringify(b.category) + ", happyHour: " + JSON.stringify(b.happyHour) + ",",
    "  dishes: [",
    ...b.dishes.map(d => "    " + lit(d) + ","),
    "  ],",
    "  ingredients: [",
    ...b.ingredients.map(x => "    " + lit(x) + ","),
    "  ],",
    "  menu: {",
    "    item: " + JSON.stringify(b.menu.item) + ", basePrice: 0, require: " + lit(b.menu.require) + ",",
    "    groups: [",
  ];
  for (const g of b.menu.groups) {
    lines.push("      { id:" + JSON.stringify(g.id) + ",name:" + JSON.stringify(g.name) + ",min:" + g.min + ",max:" + g.max + ",none:null,options:[");
    for (const o of g.options) lines.push("        " + lit(o) + ",");
    lines.push("      ] },");
  }
  lines.push("    ],", "  },", "};");
  return { lines: U.wrapBlock(KEY, "node compleatwinter-update.js aus data/compleatwinter-raw.json", lines), b };
}

module.exports = { build, blockLines, shortName };

if (require.main === module) {
  const raw = U.readJSON(RAW);
  const { lines, b } = blockLines(raw);
  U.writeBlock(path.join(__dirname, "index.html"), KEY, lines);
  console.log(b.dishes.length + " Gerichte, " + b.menu.groups[0].options.length + " Varianten, " + (b.menu.groups[1].options.length + b.menu.groups[2].options.length) + " Extras (davon " + b.menu.groups[1].options.length + " Haupt-Proteine) → index.html (" + KEY + "-Block)");
  for (const o of b.menu.groups[0].options) console.log("  " + o.name + " · " + o.price.toFixed(2) + " € · " + Math.round(o.kcal) + " kcal / " + U.round(o.protein, 1) + " g E / " + U.round(o.carbs, 1) + " g KH / " + U.round(o.fat, 1) + " g F");
}

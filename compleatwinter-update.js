// Generiert den COMPLEATWINTER-Block in index.html aus data/compleatwinter-raw.json: node compleatwinter-update.js
// Compleat „Cozy Winter Specials“ im Compleat-Onlineshop (User 01.12.2026): Chili sin Carne und Thai Lemon Curry als eigener Tab (Bowl-Engine):
//   Gruppe „gericht“ = je Gericht × Protein-Option × Kombination der abwählbaren Zutaten eine Variante (Rolle protein, genau eine je Bestellung; Werte =
//   Standard-Zutaten ohne die weggelassenen + Protein-Option, Preis = Grundpreis + Aufpreis; contains = Gramm je Zutat für Must include / Exclude /
//   Doppel-Anordnungen; removed = weggelassene Zutaten, crunchParts = enthaltene abwählbare Crunch-Zutaten; User 02.12.2026)
//   Gruppe „extras“ = „Wähle deine Extras“ (Rolle extra, Dips/Dressings Rolle dip = höchstens einer), Werte = Tracker-Werte der Zutat je 100 g × Menge laut
//   Name (wie in den übrigen Compleat-Tabs: Sojasauce typische Werte, Pulled Salmon ohne Ballaststoffe)
// ubereats (User 02.12.2026: eigener Tab „Compleat Chili & Curry (Uber Eats)“): dieselben Gerichte mit dem Menü von Uber Eats (raw.ubereats aus der
//   Browser-Erfassung) — Preise von Uber Eats (13,90 € + Aufpreis, Extras), abwählbar, was Uber Eats abwählen lässt (Chili: Reis und Mais, nicht das Chili),
//   Ei mit 50 g laut kcal-Angabe (nameAmount 40), im Shop ausverkaufte und bei Uber Eats ausgeblendete Extras mit notListed (Datum); Reihenfolge der
//   Gruppen im Bestellfenster je Gericht (steps)
// wolt (User 02.12.2026: „Die neuen zwei Gerichte sind jetzt auch bei Wolt, baue bitte ein“): dieselben Gerichte mit dem Menü von Wolt (raw.wolt aus der
//   Wolt-API) — Wolt-Namen („Chili Sin Carne“), 13,90 € + Aufpreis (+2,50 € / +5,00 €), Protein-Optionen mit Wolts Mengen (Shop-Werte je 100 g × Wolt-Menge),
//   KEINE Extras (nur die Gruppe gericht), weglassbar, was „Dein Sonderwunsch“ anbietet (removeName = Wolts „ohne …“), die feste Option von „Deine Basis“
//   (baseOption), Wolts Nährwertangaben je 100 g als Kontrolle (productInfo); nicht mehr gelistete Gerichte/Protein-Optionen mit notListed (Datum)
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
  const dishes = [];
  // User 02.12.2026: der Optimizer darf weglassen, was die Plattform abwählen lässt („Entferne den Haken …“, Thai Lemon Curry: Rotkohl, Erbsen, Erdnüsse,
  // Sesam; bei Uber Eats auch Reis und Mais des Chili sin Carne) → je Protein-Option jede Kombination als eigene Variante (removed = weggelassene Zutat-ids;
  // Werte, contains und Name ohne sie, Preis gleich). crunchParts = abwählbare Crunch-Zutaten, die die Variante noch enthält („No crunch“ blendet die
  // Variante dann aus, außer sie sind Pflicht)
  // label = Name des Gerichts auf der Plattform (Wolt: „Chili Sin Carne“; Default der Shop-Name), p.short = Kurzname der Protein-Option ohne Menge (Wolt:
  // „Hühnchen“ aus „Hühnchen. 80 g“), notListed = Datum, seit dem die Plattform das Gericht (dishNotListed) bzw. die Protein-Option nicht führt
  const makeVariants = (d, parts, proteins, basePrice, std, label, dishNotListed) => {
    const variants = [], nm = label || d.name;
    const rem = parts.filter(p => p.removable);
    for (const p of proteins) {
      for (let mask = 0; mask < (1 << rem.length); mask++) {
        const removed = rem.filter((_, i) => mask & (1 << i)), kept = parts.filter(q => !removed.includes(q));
        let v = {};
        for (const q of kept) v = add(v, val(q.ing, q.amount));
        if (!removed.length) v = std;                                   // ohne Abwahl genau wie bisher summiert
        if (p.ing) v = add(v, val(p.ing, p.amount));
        const c = {};
        for (const q of kept) c[q.ing] = (c[q.ing] || 0) + q.amount;
        if (p.ing) c[p.ing] = (c[p.ing] || 0) + p.amount;
        const o = {
          id: U.slugId(d.name + " " + (p.ing ? p.name : "keine proteine")) + (removed.length ? "_ohne_" + removed.map(r => r.ing).join("_") : ""),
          name: nm + " · " + p.name + (removed.length ? " · without " + removed.map(r => r.name).join(", ") : ""),
          short: nm + (p.ing ? " · " + (p.short || shortName(p.name)) + " " + p.amount + " g" : "") + (removed.length ? " (no " + removed.map(r => shortName(r.name)).join(", ") + ")" : ""),
          group: "gericht", role: "protein", ing: d.id, dish: d.id, maxQty: 1, price: U.round(basePrice + p.price, 2), proteinName: p.name, proteinPrice: p.price,
        };
        if (p.ing) { o.proteinIng = p.ing; o.proteinGrams = p.amount; }
        if (removed.length) o.removed = removed.map(r => r.ing);
        const crunchParts = kept.filter(q => q.removable && ing[q.ing].crunch).map(q => q.ing);
        if (crunchParts.length) o.crunchParts = crunchParts;
        const off = dishNotListed || (p.notListed ? p.notListedSince : null);
        if (off) o.notListed = off;
        o.contains = c;
        Object.assign(o, r2(v));
        variants.push(o);
      }
    }
    return variants;
  };
  const variants = [];
  for (const d of raw.dishes) {
    let std = {};
    for (const p of d.parts) std = add(std, val(p.ing, p.amount));
    variants.push(...makeVariants(d, d.parts, d.proteins, d.price, std));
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
  // Andere Plattformen (Hinweis im Shop-Tab, der mit den Shop-Preisen rechnet): Uber Eats und Wolt seit 02.12.2026, je eigener Tab
  const ue = raw._meta.platforms.ubereats || {}, wo = raw._meta.platforms.wolt || {};
  const platforms = {
    ubereats: ue.listed ? { since: ue.since || ue.checkedAt, checkedAt: ue.checkedAt, items: ue.items } : null,
    wolt: wo.listed === true ? { since: wo.since || wo.checkedAt, checkedAt: wo.checkedAt, items: wo.items } : null,
  };
  // Uber Eats (eigener Tab): Gerichte mit Uber-Eats-Preisen und -Gruppen, Varianten nach dem, was Uber Eats abwählen lässt, Extras mit Uber-Eats-Preisen
  let ubereats = null;
  if (raw.ubereats) {
    const ue = raw.ubereats, ueVariants = [], ueDishes = [];
    for (const ud of ue.dishes) {
      const d = raw.dishes.find(x => x.id === ud.id);
      if (!d) throw new Error("Uber Eats: Gericht " + ud.id + " fehlt im Shop-Datensatz");
      let std = {};
      for (const p of ud.parts) std = add(std, val(p.ing, p.amount));
      ueVariants.push(...makeVariants(d, ud.parts, ud.proteins, ud.price, std));
      ueDishes.push({
        id: d.id, name: d.name, price: ud.price, page: ud.pageUrl, proteinGroup: ud.groups.protein, extrasGroup: ud.groups.extras, removeGroup: ud.groups.remove || null,
        baseGroup: ud.groups.base || null, steps: ud.steps,
        parts: ud.parts.map(p => Object.assign({ ing: p.ing, name: p.name, amount: p.amount, unit: p.unit, group: p.group }, p.removable ? { removable: true } : {}, p.keep ? { keep: true } : {}, r2(val(p.ing, p.amount)))),
        standard: r2(std), allergens: d.allergens,
      });
    }
    const ueOpt = x => {
      const i = ing[x.ing], role = x.proteinMain ? "base" : i.group === "dips" ? "dip" : "extra";
      const o = { id: "x_" + x.ing, name: x.name, short: shortName(x.name), group: x.proteinMain ? "xprot" : "extras", role, ing: x.ing, amount: x.amount, unit: x.unit, maxQty: 1, price: x.price };
      if (i.crunch) o.crunch = true;
      if (x.nameAmount != null) o.nameAmount = x.nameAmount;
      if (x.notListed) o.notListed = x.notListedSince;
      return Object.assign(o, r2(val(x.ing, x.amount)));
    };
    const ueX = ue.extras.filter(x => x.proteinMain).map(ueOpt), ueE = ue.extras.filter(x => !x.proteinMain).map(ueOpt);
    if (ueX.length !== xprot.length) throw new Error("Uber Eats: Haupt-Proteine unter den Extras ≠ Shop");
    ubereats = {
      capturedAt: ue.capturedAt.slice(0, 10), section: ue.section, dishes: ueDishes,
      menu: {
        item: ue.dishes.map(d => d.name).join(" · "), basePrice: 0, require: { base: false, protein: true }, capturedAt: ue.capturedAt.slice(0, 10),
        groups: [
          { id: "gericht", name: "Gericht", min: 1, max: 1, none: null, options: ueVariants },
          { id: "xprot", name: ue.extrasGroup.name + " (Proteine)", min: 0, max: ueX.length, none: null, options: ueX },
          { id: "extras", name: ue.extrasGroup.name, min: 0, max: ue.extrasGroup.max, none: null, options: ueE },
        ],
      },
    };
  }
  // Wolt (eigener Tab): Gerichte mit Wolt-Namen, -Preisen und -Gruppen, Varianten mit Wolts Protein-Mengen und dem, was „Dein Sonderwunsch“ weglassen lässt;
  // keine Extras (nur die Gruppe gericht)
  let wolt = null;
  if (raw.wolt) {
    const w = raw.wolt, wVariants = [], wDishes = [];
    for (const wd of w.dishes) {
      const d = raw.dishes.find(x => x.id === wd.id);
      if (!d) throw new Error("Wolt: Gericht " + wd.id + " fehlt im Shop-Datensatz");
      let std = {};
      for (const p of wd.parts) std = add(std, val(p.ing, p.amount));
      wVariants.push(...makeVariants(d, wd.parts, wd.proteins, wd.price, std, wd.name, wd.notListed ? wd.notListedSince : null));
      wDishes.push(Object.assign({
        id: d.id, name: wd.name, price: wd.price, page: wd.page, itemId: wd.itemId, alsoIn: wd.alsoIn.map(x => x.category), proteinGroup: wd.groups.protein, extrasGroup: null,
        removeGroup: wd.groups.remove || null, baseGroup: wd.groups.base, baseOption: wd.baseOption, steps: wd.steps, unitG: wd.unitG,
        parts: wd.parts.map(p => Object.assign({ ing: p.ing, name: p.name, amount: p.amount, unit: p.unit, group: p.group }, p.removable ? { removable: true, removeName: p.removeName } : {}, p.unnamed ? { unnamed: true } : {}, r2(val(p.ing, p.amount)))),
        standard: r2(std), allergens: d.allergens,
      }, wd.notListed ? { notListed: wd.notListedSince } : {}));
    }
    const r1 = o => Object.fromEntries(U.KEYS.map(k => [k, U.round(o[k], 1)]));
    wolt = {
      fetchedAt: w.fetchedAt, category: w.category,
      amountDiffs: w.amountDiffs.map(x => ({ dish: x.dish, name: x.wolt, amount: x.amount, shopAmount: x.shopAmount, unit: x.unit })),
      notListed: w.notListed, productInfo: w.productInfo.map(x => ({ dish: x.dish, unitG: x.unitG, wolt: r1(x.wolt), shop: r1(x.shop), diffs: x.diffs })),
      dishes: wDishes,
      menu: {
        item: w.dishes.map(d => d.name).join(" · "), basePrice: 0, require: { base: false, protein: true }, capturedAt: w.fetchedAt,
        groups: [{ id: "gericht", name: "Gericht", min: 1, max: 1, none: null, options: wVariants }],
      },
    };
  }
  return {
    asOf: raw._meta.fetchedAt.slice(0, 10), shopCheckedAt: raw._meta.shopControl.readAt, platforms, ubereats, wolt,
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
    "// Andere Plattformen: " + (b.platforms.ubereats ? "Uber Eats seit " + b.platforms.ubereats.since + " (" + b.platforms.ubereats.items.map(x => x.name + " " + x.price.toFixed(2) + " €").join(", ") + ")" : "nicht bei Uber Eats") + ", " + (b.platforms.wolt ? "Wolt seit " + b.platforms.wolt.since + " (" + b.platforms.wolt.items.map(x => x.name + " " + x.price.toFixed(2) + " €").join(", ") + ")" : "nicht bei Wolt") + " (" + raw._meta.platforms.wolt.checkedAt + "). Ballaststoffe nicht angegeben (→ 0): " + raw.ingredients.filter(x => x.fibreNotDeclared).map(x => x.shopName).join(", "),
    "const " + KEY + " = {",
    "  asOf: " + JSON.stringify(b.asOf) + ", shopCheckedAt: " + JSON.stringify(b.shopCheckedAt) + ", store: " + JSON.stringify(b.store) + ", category: " + JSON.stringify(b.category) + ", happyHour: " + JSON.stringify(b.happyHour) + ",",
    "  platforms: " + lit(b.platforms) + ",",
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
  const groupLines = (groups, ind) => {
    for (const g of groups) {
      lines.push(ind + "{ id:" + JSON.stringify(g.id) + ",name:" + JSON.stringify(g.name) + ",min:" + g.min + ",max:" + g.max + ",none:null,options:[");
      for (const o of g.options) lines.push(ind + "  " + lit(o) + ",");
      lines.push(ind + "] },");
    }
  };
  groupLines(b.menu.groups, "      ");
  lines.push("    ],", "  },");
  if (b.ubereats) {
    const u = b.ubereats;
    lines.push("  // Uber Eats (eigener Tab, Erfassung " + u.capturedAt + ", Abschnitt „" + u.section + "“): Preise und Gruppen von Uber Eats, abwählbar laut Uber Eats (Chili: Reis und Mais, nicht das Chili)",
      "  ubereats: {",
      "    capturedAt: " + JSON.stringify(u.capturedAt) + ", section: " + JSON.stringify(u.section) + ",",
      "    dishes: [",
      ...u.dishes.map(d => "      " + lit(d) + ","),
      "    ],",
      "    menu: {",
      "      item: " + JSON.stringify(u.menu.item) + ", basePrice: 0, require: " + lit(u.menu.require) + ", capturedAt: " + JSON.stringify(u.menu.capturedAt) + ",",
      "      groups: [");
    groupLines(u.menu.groups, "        ");
    lines.push("      ],", "    },", "  },");
  }
  if (b.wolt) {
    const w = b.wolt;
    lines.push("  // Wolt (eigener Tab, Abruf " + w.fetchedAt + ", Kategorie „" + w.category + "“): Wolt-Namen, -Preise und -Gruppen, Protein-Mengen von Wolt, keine Extras; weglassbar über „Dein Sonderwunsch“ (Thai)",
      "  wolt: {",
      "    fetchedAt: " + JSON.stringify(w.fetchedAt) + ", category: " + JSON.stringify(w.category) + ",",
      "    amountDiffs: " + lit(w.amountDiffs) + ",",
      "    notListed: " + lit(w.notListed) + ",",
      "    productInfo: [",
      ...w.productInfo.map(x => "      " + lit(x) + ","),
      "    ],",
      "    dishes: [",
      ...w.dishes.map(d => "      " + lit(d) + ","),
      "    ],",
      "    menu: {",
      "      item: " + JSON.stringify(w.menu.item) + ", basePrice: 0, require: " + lit(w.menu.require) + ", capturedAt: " + JSON.stringify(w.menu.capturedAt) + ",",
      "      groups: [");
    groupLines(w.menu.groups, "        ");
    lines.push("      ],", "    },", "  },");
  }
  lines.push("};");
  return { lines: U.wrapBlock(KEY, "node compleatwinter-update.js aus data/compleatwinter-raw.json", lines), b };
}

module.exports = { build, blockLines, shortName };

if (require.main === module) {
  const raw = U.readJSON(RAW);
  const { lines, b } = blockLines(raw);
  U.writeBlock(path.join(__dirname, "index.html"), KEY, lines);
  const V = b.menu.groups[0].options;
  console.log(b.dishes.length + " Gerichte, " + V.length + " Varianten (davon " + V.filter(o => o.removed).length + " mit weggelassenen Zutaten), " + (b.menu.groups[1].options.length + b.menu.groups[2].options.length) + " Extras (davon " + b.menu.groups[1].options.length + " Haupt-Proteine) → index.html (" + KEY + "-Block)");
  for (const o of V.filter(o => !o.removed)) console.log("  " + o.name + " · " + o.price.toFixed(2) + " € · " + Math.round(o.kcal) + " kcal / " + U.round(o.protein, 1) + " g E / " + U.round(o.carbs, 1) + " g KH / " + U.round(o.fat, 1) + " g F");
  for (const d of b.dishes) for (const p of d.parts.filter(q => q.removable)) console.log("  " + d.name + " ohne " + p.name + ": −" + U.round(p.kcal, 1) + " kcal / −" + U.round(p.protein, 1) + " g E / −" + U.round(p.carbs, 1) + " g KH / −" + U.round(p.fat, 1) + " g F");
  if (b.ubereats) {
    const UV = b.ubereats.menu.groups[0].options, UX = [...b.ubereats.menu.groups[1].options, ...b.ubereats.menu.groups[2].options];
    console.log("Uber Eats (" + b.ubereats.capturedAt + "): " + UV.length + " Varianten (davon " + UV.filter(o => o.removed).length + " mit weggelassenen Zutaten), " + UX.length + " Extras (nicht gelistet: " + (UX.filter(o => o.notListed).map(o => o.short).join(", ") || "—") + ")");
    for (const o of UV.filter(o => !o.removed)) console.log("  " + o.name + " · " + o.price.toFixed(2) + " € · " + Math.round(o.kcal) + " kcal / " + U.round(o.protein, 1) + " g E");
    for (const d of b.ubereats.dishes) for (const p of d.parts.filter(q => q.removable)) console.log("  " + d.name + " ohne " + p.name + ": −" + U.round(p.kcal, 1) + " kcal");
  }
  if (b.wolt) {
    const WV = b.wolt.menu.groups[0].options;
    console.log("Wolt (" + b.wolt.fetchedAt + "): " + WV.length + " Varianten (davon " + WV.filter(o => o.removed).length + " mit weggelassenen Zutaten, " + WV.filter(o => o.notListed).length + " nicht gelistet), keine Extras");
    for (const o of WV.filter(o => !o.removed)) console.log("  " + o.name + " · " + o.price.toFixed(2) + " € · " + Math.round(o.kcal) + " kcal / " + U.round(o.protein, 1) + " g E / " + U.round(o.carbs, 1) + " g KH / " + U.round(o.fat, 1) + " g F");
  }
}

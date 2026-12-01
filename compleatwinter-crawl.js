// Compleat „Cozy Winter Specials“: Chili sin Carne + Thai Lemon Curry → data/compleatwinter-raw.json (Quelle der Wahrheit, NICHT von Hand editieren —
// Kuratierung in den Tabellen unten). Aufruf: node compleatwinter-crawl.js · danach node compleatwinter-update.js
//
// User 01.12.2026: „Baue bei compleat separat die neuen Chili sin carne und Thai lemon Curry ein (separater Tab, nicht beim normalen compleat Build
// your order). Schaue auf Website nach alle Daten zu denen“. Die Gerichte gibt es (01.12.2026) nur im Compleat-Onlineshop compleat.vmos.io
// (Store Frankfurt Nordend, „Abholen & hier essen“) — weder bei Wolt (Compleat Nordend, API) noch bei Uber Eats (im Browser nachgesehen) → eigener
// Tab mit den Preisen des Shops.
//
// Quelle: vmos-API des Shops (dieselben Header wie compleat-crawl.js): je Gericht das Bundle mit seinen Gruppen — „Wähle deine Proteine …“ (genau eine
// Option, „Keine Proteine“ vorausgewählt, Aufpreis je Option), „Wähle deine Extras“ (alle Zutaten von „Selbst zusammenstellen“ mit Preis), die
// Standard-Zutaten (vorausgewählt in „Base“ bzw. „Entferne den Haken bei Zutaten, die du nicht möchtest“), Werte je 100 g, Mengen (Name), Anzeige-Menge
// (customizations[0].variations[0].value), Allergene, Zutaten, Grundpreis und Verfügbarkeitszeiten am Bundle-Basis-Item.
//
// Kontrollen (Abbruch bei Abweichung):
//   - Shop-Anzeige data/compleatwinter-shop-anzeige.json (im Browser abgelesen: je Gericht jede Protein-Option, beim Thai Curry jede abwählbare Zutat, beim
//     Chili jedes Extra) = Shop-Rechnung aus den API-Werten (kcal je Option gerundet und addiert, übrige Werte Σ je 100 g × Anzeige-Menge → toFixed, kJ =
//     kcal × 4,184), dazu die Preise der Anzeige und die kcal je Extra-Karte
//   - dieselben Zutaten wie in „Selbst zusammenstellen“ (data/compleat-raw.json) haben dieselben Werte je 100 g wie dort im Shop → der Tracker nimmt deren
//     per100 (Sojasauce mit typischen Werten, Pulled Salmon ohne Ballaststoffe — wie in den übrigen Compleat-Tabs)
//   - die doppelt angelegten Bundles je Gericht (Verfügbarkeit 00:00–11:59 bzw. ohne Zeiten) und die „Happy Hour“-Variante (12:00–14:00) sind bis auf den
//     Grundpreis identisch
"use strict";
const fs = require("fs");
const path = require("path");
const U = require("./update-lib.js");

const VMOS = "https://vmos2.vmos.io";
const SHOP = "https://compleat.vmos.io";
const TENANT = "eb292469-02d1-4140-85fd-d083e13398de";          // Compleat
const STORE = "bb51e8b9-3301-4bee-bb33-e063fac5ec64";           // Frankfurt Nordend, Glauburgstraße 5
const MENU = "9a7bd18b-9542-4768-b85a-c48740da87e9";            // „Menu Compleat 2025Q3 - Categories"
const WOLT_API = "https://consumer-api.wolt.com/consumer-api/consumer-assortment/v1/venues/slug/compleat-nordend/assortment";
const WOLT_HEADERS = { "Accept": "application/json", "Accept-Language": "de-DE", "App-Language": "de", "User-Agent": "Mozilla/5.0", Platform: "Web", "Client-Version": "1.16.49", ClientVersionNumber: "1.16.49" };
const OUT = path.join(__dirname, "data", "compleatwinter-raw.json");
const COMPLEAT_RAW = path.join(__dirname, "data", "compleat-raw.json");
const SHOP_CTL = path.join(__dirname, "data", "compleatwinter-shop-anzeige.json");

// Die Gerichte (User 01.12.2026) — Shop-Name exakt; die „Happy Hour“-Variante heißt „<Name> "Happy Hour"“
const DISHES = ["Chili sin Carne", "Thai Lemon Curry"];
// Kategorie-Namen der Shop-Navigation (am 01.12.2026 auf der Menü-Übersicht abgelesen; die API liefert nur ids)
const CATEGORY_NAMES = { "34477104-f271-4e1f-8a01-9f6a0f0db3a4": "Cozy Winter Specials", "a21868d8-840e-40b1-8b4d-28e3064ab23c": "Ausgewogen/Balanced" };
const HOME_CATEGORY = "34477104-f271-4e1f-8a01-9f6a0f0db3a4";
// Uber Eats blockt Skript-Abrufe → im Browser nachgesehen (Store-Seite Compleat Frankfurt Nordend, __REACT_QUERY_STATE__): nicht im Menü
const UE_CHECK = { checkedAt: "2026-12-01", listed: false, how: "Store-Seite Compleat Frankfurt Nordend im Browser (114 Artikel und Optionen): weder Chili sin Carne noch Thai Lemon Curry" };
// Bekannte Abweichungen Name ↔ defaultQuantity (die Anzeige rechnet mit der Menge laut Name; die Beschreibung nennt sie auch) — andere brechen ab
const KNOWN_DEFQ = { "Kokos Curry (200g)": 250 };
// Gruppen der Gerichte (Name → Art)
const GROUP_KIND = [
  [/^Wähle deine Proteine/, "protein"], [/^Wähle deine Extras$/, "extras"], [/^Entferne den Haken bei Zutaten/, "remove"], [/^Base$/, "base"],
  [/Mehrweg-Bowl/, "skip"], [/^base item type$/, "bundle"],
];
const DISLIKE_RE = /koriander|minze|pfefferminz|cilantro|coriander|\bmint\b/i;
const SHELLFISH_ALLERGENS = new Set(["Krebstiere", "Weichtiere"]);
const PER100 = [["kcal", "calories"], ["fat", "fats"], ["sat", "fatSaturates"], ["carbs", "carbs"], ["sugars", "carbsSugar"], ["fibre", "fibre"], ["protein", "proteins"], ["salt", "salt"]];
const DEC = { kcal: 0, fat: 1, sat: 1, carbs: 1, sugars: 1, protein: 1, fibre: 1, salt: 2 };
const SHOWN = ["kcal", "kj", "fat", "carbs", "sat", "sugars", "protein", "fibre", "salt"]; // Reihenfolge der abgelesenen Werte

const H = () => ({ "Accept": "application/json, text/plain, */*", tenant: TENANT, store: STORE, "x-requested-from": "online", locale: "de-DE", Origin: SHOP, Referer: SHOP + "/", "User-Agent": "Mozilla/5.0", menu: MENU });
async function getJSON(url, headers) {
  const r = await fetch(url, { headers });
  const text = await r.text();
  if (!r.ok) throw new Error("HTTP " + r.status + " für " + url + ": " + text.slice(0, 200));
  return JSON.parse(text);
}
const normName = s => String(s || "").replace(/\s+/g, " ").trim();
const stripHtml = s => String(s || "").replace(/<[^>]+>/g, " ").replace(/&nbsp;/g, " ").replace(/&amp;/g, "&").replace(/\s+/g, " ").trim();
// „Basmati Reis (250g)“ → { base, amount, unit } · „Olivenöl (20ml), Salz & halbe Zitrone“ → base „Olivenöl, Salz & halbe Zitrone“ · „Doppelt Hühnchen (200g)“ → base „Hühnchen“
function splitPortion(name) {
  const n = normName(name).replace(/^Doppelt\s+/, "");
  const m = n.match(/\s*\((\d+(?:[.,]\d+)?)\s*(g|ml)\)/i);
  if (!m) return { base: n, amount: null, unit: null };
  return { base: normName(n.replace(m[0], "")).replace(/\s+,/g, ","), amount: parseFloat(m[1].replace(",", ".")), unit: m[2].toLowerCase() };
}
const per100Of = m => Object.fromEntries(PER100.map(([k, src]) => [k, m[src] === "" || m[src] == null ? 0 : U.parseNum(Number(m[src]))]));
const missingOf = m => PER100.filter(([, src]) => m[src] === "" || m[src] == null).map(([k]) => k);
const displayOf = it => { const v = ((it.customizations && it.customizations[0] && it.customizations[0].variations) || []).map(x => Number(x.value)); return v.length ? v[0] : null; };
const priceOf = it => { const v = ((it.customizations && it.customizations[0] && it.customizations[0].variations) || []); return v.length ? Number(v[0].price) : null; };
const pricesOf = it => ((it.customizations && it.customizations[0] && it.customizations[0].variations) || []).map(x => Number(x.price));
const hidden = it => !!(it.itemType && it.itemType.hidden && it.itemType.hidden.takeaway && it.itemType.hidden.takeaway.default);
const euro = s => U.parseNum(String(s).replace(/[^\d,.-]/g, ""));
const fmtHours = hs => { const set = [...new Set((hs || []).map(a => a.from + "–" + a.to))]; return set.length ? set.join(", ") + ((hs || []).length === 7 ? " täglich" : " (" + hs.length + " Tage)") : null; };

// Shop-Rechnung (wie verify-compleat-presets.js): kcal je Option gerundet und addiert, übrige Werte Σ(je 100 g × Anzeige-Menge) / 100 → toFixed
function shopTotal(parts) {
  const out = {};
  for (const k of U.KEYS) out[k] = k === "kcal" ? parts.reduce((s, p) => s + Math.round(p.per100.kcal * p.q / 100), 0)
    : Number((parts.reduce((s, p) => s + p.per100[k] * p.q, 0) / 100).toFixed(DEC[k]));
  out.kj = Math.round(out.kcal * 4.184);
  const raw = {};
  for (const k of U.KEYS) raw[k] = parts.reduce((s, p) => s + p.per100[k] * p.q, 0) / 100;
  return { want: out, raw };
}
// Anzeige ↔ Rechnung: kcal und kJ exakt; übrige Werte exakt nach toFixed — oder (Summier-Reihenfolge des Shops unbekannt) höchstens eine halbe letzte Stelle daneben
function sameShown(shown, calc, label, problems) {
  let n = 0;
  SHOWN.forEach((k, i) => {
    const s = shown[i];
    if (s == null) { problems.push(label + " · " + k + ": nicht abgelesen"); return; }
    const v = U.parseNum(s), want = calc.want[k];
    n++;
    if (Math.abs(v - want) <= 1e-9) return;
    if (k !== "kcal" && k !== "kj" && Math.abs(v - calc.raw[k]) <= 0.5 * Math.pow(10, -DEC[k]) + 1e-9) return;
    problems.push(label + " · " + k + ": Shop zeigt " + s + ", die API ergibt " + want);
  });
  return n;
}

async function main() {
  const fetchedAt = new Date().toISOString(), day = fetchedAt.slice(0, 10);
  const compleat = U.readJSON(COMPLEAT_RAW);
  const shopCtl = U.readJSON(SHOP_CTL);
  const problems = [], anomalies = [], notes = [];
  // Zutaten von „Selbst zusammenstellen“: Basis-Name (ohne Menge) → Zutat; Shop-Name → Zutat
  const cBase = new Map(), cShop = new Map();
  for (const x of compleat.ingredients) {
    cShop.set(x.shopName, x);
    const b = splitPortion(x.shopName).base;
    if (!x.sameAs && !cBase.has(b)) cBase.set(b, x);
  }
  const shopValues = x => x.shopPer100 || x.per100;
  // Haupt-Proteine wie im Wolt-Tab (Rolle protein in compleat-raw.json): unter den Extras eine eigene Gruppe in der Bowl-Engine (deren Extras-Index fasst
  // höchstens 30 Extras; der Shop hat 35 ohne Dips) — sie zählen trotzdem zum Extras-Chip (compleatWinterMenus)
  const proteinMain = new Set(compleat.wolt.groups.flatMap(g => g.options.filter(o => o.role === "protein").map(o => o.ingredient)));
  if (proteinMain.size < 4) throw new Error("Haupt-Proteine aus compleat-raw.json nicht lesbar");

  console.log("vmos: Kategorien + Bundles …");
  const sk = await getJSON(VMOS + "/catalog/v2/menu/categories/skeleton", H());
  const diets = await getJSON(VMOS + "/catalog/diets", H());
  const allergenName = Object.fromEntries(((diets.payload && diets.payload.allergens) || []).map(a => [a.uuid, normName(a.name)]));
  const found = {}; // Bundle-Name → { uuid, cats:Set, hours }
  for (const cat of Object.keys(sk.payload || {})) {
    const b = await getJSON(VMOS + "/catalog/categories/" + cat + "/bundles?forceStockStatus=1", H());
    for (const x of (b.payload && b.payload.bundles) || []) {
      const nm = normName(x.name);
      if (!DISHES.some(d => nm === d || nm === d + ' "Happy Hour"')) continue;
      const key = nm + "|" + x.uuid;
      if (!found[key]) found[key] = { name: nm, uuid: x.uuid, cats: new Set(), hours: null };
      found[key].cats.add(cat);
      // Verfügbarkeitszeiten stehen am Bundle (nicht in jeder Kategorie-Liste): Bundle A 00:00–11:59, „Happy Hour“ 12:00–14:00, Bundle B ohne Zeiten
      if ((x.availabilityHours || []).length) found[key].hours = x.availabilityHours.map(a => ({ day: a.weekdayId, from: a.from, to: a.to }));
    }
  }
  const dishes = [], ingredients = new Map(), extrasOut = [];
  const addIng = (id, o) => { if (!ingredients.has(id)) ingredients.set(id, o); return ingredients.get(id); };
  for (const dishName of DISHES) {
    const regular = Object.values(found).filter(f => f.name === dishName), hh = Object.values(found).filter(f => f.name === dishName + ' "Happy Hour"');
    if (!regular.length) { problems.push("Gericht „" + dishName + "“ nicht im Shop gefunden"); continue; }
    if (!regular.some(f => f.cats.has(HOME_CATEGORY))) problems.push("„" + dishName + "“ steht nicht mehr in „" + CATEGORY_NAMES[HOME_CATEGORY] + "“ (Kategorie-ids prüfen)");
    // je Bundle die item-types (ganzes Sortiment + gerade verfügbar) → Signatur ohne Grundpreis; alle Bundles eines Gerichts müssen gleich sein
    const load = async f => {
      const all = await getJSON(VMOS + "/catalog/bundles/" + f.uuid + "/item-types?forceStockStatus=1", H());
      const now = await getJSON(VMOS + "/catalog/bundles/" + f.uuid + "/item-types", H());
      return { f, groups: all.payload || [], avail: new Set((now.payload || []).flatMap(g => (g.items || []).map(it => normName(it.name)))) };
    };
    const loaded = [];
    for (const f of [...regular, ...hh]) loaded.push(await load(f));
    // (die Reihenfolge der Extras unterscheidet sich zwischen den Bundles → nach Namen sortiert vergleichen)
    const sig = L => JSON.stringify(L.groups.filter(g => !/^base item type$/.test(normName(g.name))).map(g => [normName(g.name), g.minRestriction, g.maxRestriction,
      (g.items || []).map(it => [normName(it.name), per100Of(it.nutritionalMeta || {}), displayOf(it), priceOf(it), !!it.isPreselected]).sort((a, b) => a[0].localeCompare(b[0]))]));
    const ref = loaded[0];
    for (const L of loaded.slice(1)) if (sig(L) !== sig(ref)) problems.push("„" + L.f.name + "“ (" + L.f.uuid + ") weicht von „" + ref.f.name + "“ (" + ref.f.uuid + ") ab — Gruppen/Optionen/Werte/Preise prüfen");
    const basePrice = L => { const g = L.groups.find(x => /^base item type$/.test(normName(x.name))); const it = g && (g.items || [])[0]; return it ? priceOf(it) : null; };
    const prices = loaded.map(L => ({ name: L.f.name, uuid: L.f.uuid, price: basePrice(L), hours: L.f.hours, cats: [...L.f.cats].map(c => CATEGORY_NAMES[c] || c) }));
    const regPrices = [...new Set(prices.filter(p => p.name === dishName).map(p => p.price))];
    if (regPrices.length !== 1 || !(regPrices[0] > 0)) problems.push(dishName + ": Grundpreise der Bundles uneinheitlich oder fehlend: " + JSON.stringify(regPrices));
    const hhP = prices.find(p => p.name !== dishName);
    const dish = {
      id: U.slugId("gericht " + dishName), name: dishName, bundle: ref.f.uuid, bundles: prices, price: regPrices[0],
      happyHour: hhP ? { name: hhP.name, price: hhP.price, hours: fmtHours(hhP.hours), bundle: hhP.uuid } : null,
      category: CATEGORY_NAMES[HOME_CATEGORY], description: null, parts: [], proteinGroup: null, proteins: [], removeGroup: null, extrasGroup: null, allergens: [],
    };
    // Gruppen des Referenz-Bundles
    for (const g of ref.groups) {
      const gname = normName(g.name), kind = (GROUP_KIND.find(([re]) => re.test(gname)) || [])[1];
      if (!kind) { problems.push(dishName + ": unbekannte Gruppe „" + gname + "“ → GROUP_KIND ergänzen"); continue; }
      if (kind === "skip" || kind === "bundle") continue;
      const items = g.items || [];
      const vis = items.length ? !hidden(items[0]) : false;
      if (kind === "base" || kind === "remove") {
        if (kind === "remove") dish.removeGroup = { name: gname, visible: vis, min: g.minRestriction, max: g.maxRestriction };
        for (const it of items) {
          const nm = normName(it.name), m = it.nutritionalMeta || {}, sp = splitPortion(nm), disp = displayOf(it);
          if (!it.isPreselected) problems.push(dishName + ": Standard-Zutat „" + nm + "“ nicht vorausgewählt");
          if (sp.amount == null) { problems.push(dishName + ": keine Menge im Namen „" + nm + "“"); continue; }
          const defQ = Number(m.defaultQuantity);
          if (defQ && defQ !== sp.amount && KNOWN_DEFQ[nm] !== defQ) problems.push(dishName + ": „" + nm + "“ defaultQuantity " + defQ + " ≠ Name " + sp.amount + " → prüfen (KNOWN_DEFQ)");
          if (defQ && defQ !== sp.amount && KNOWN_DEFQ[nm] === defQ) anomalies.push({ name: nm, issue: "defaultQuantity " + defQ + " ≠ Name " + sp.amount + " " + sp.unit + " — die Shop-Anzeige rechnet mit " + disp + " " + sp.unit + " (Anzeige-Menge), die Beschreibung nennt " + sp.amount + " " + sp.unit + " → gerechnet wird mit " + sp.amount + " " + sp.unit });
          if (disp !== sp.amount) problems.push(dishName + ": „" + nm + "“ Anzeige-Menge " + disp + " ≠ Name " + sp.amount);
          const shop = per100Of(m), known = cBase.get(sp.base);
          let id, tracker;
          if (known) {
            id = known.id; tracker = known.per100;
            const diff = U.KEYS.filter(k => Math.abs(shop[k] - shopValues(known)[k]) > 1e-9);
            if (diff.length) problems.push(dishName + ": „" + nm + "“ hat andere Werte je 100 g als „" + known.shopName + "“ in Selbst zusammenstellen: " + diff.join(", "));
          } else {
            id = U.slugId(sp.base); tracker = shop;
            const miss = missingOf(m);
            if (miss.length) notes.push(nm + ": " + miss.map(k => k === "fibre" ? "Ballaststoffe" : k).join(", ") + " nicht angegeben → 0");
          }
          addIng(id, { id, name: known ? known.name : sp.base, shopName: nm, kind: "part", group: known ? known.group : "gericht", unit: sp.unit, per100: tracker, shopPer100: known ? (known.shopPer100 || null) : null,
            allergens: (it.allergens || []).map(u => allergenName[u] || u), ingredients: stripHtml(it.ingredients) || null, crunch: !!(known && known.crunch), isNew: !known,
            fibreNotDeclared: !known && missingOf(m).includes("fibre") });
          dish.parts.push({ ing: id, name: nm, amount: sp.amount, unit: sp.unit, displayAmount: disp, group: gname, removable: kind === "remove" && vis, soldOut: !ref.avail.has(nm) });
        }
      } else if (kind === "protein") {
        dish.proteinGroup = { name: gname, min: g.minRestriction, max: g.maxRestriction };
        for (const it of items) {
          const nm = normName(it.name), m = it.nutritionalMeta || {}, pr = priceOf(it);
          if (/^Keine Proteine$/i.test(nm)) { dish.proteins.push({ name: nm, ing: null, amount: 0, price: pr, preselected: !!it.isPreselected }); continue; }
          const sp = splitPortion(nm), disp = displayOf(it), known = cBase.get(sp.base);
          if (!known) { problems.push(dishName + ": Protein-Option „" + nm + "“ ohne Zutat in Selbst zusammenstellen"); continue; }
          if (sp.amount == null || disp !== sp.amount) problems.push(dishName + ": Protein-Option „" + nm + "“ Menge " + sp.amount + " ≠ Anzeige-Menge " + disp);
          const diff = U.KEYS.filter(k => Math.abs(per100Of(m)[k] - shopValues(known)[k]) > 1e-9);
          if (diff.length) problems.push(dishName + ": Protein-Option „" + nm + "“ hat andere Werte je 100 g als „" + known.shopName + "“: " + diff.join(", "));
          addIng(known.id, { id: known.id, name: known.name, shopName: known.shopName, kind: "extra", group: known.group, unit: known.unit, per100: known.per100, shopPer100: known.shopPer100 || null,
            allergens: known.allergens, ingredients: known.ingredients || null, crunch: !!known.crunch });
          dish.proteins.push({ name: nm, ing: known.id, amount: sp.amount, unit: sp.unit, displayAmount: disp, price: pr, preselected: !!it.isPreselected, soldOut: !ref.avail.has(nm) });
          for (const a of it.allergens || []) if (!dish.allergens.includes(allergenName[a] || a)) { /* Allergene der Optionen stehen an den Optionen */ }
        }
        const pre = dish.proteins.filter(p => p.preselected);
        if (pre.length !== 1 || pre[0].ing) problems.push(dishName + ": Vorauswahl der Proteine ist nicht „Keine Proteine“");
        if (g.minRestriction !== 1 || g.maxRestriction !== 1) problems.push(dishName + ": Protein-Gruppe nicht genau 1 (" + g.minRestriction + "–" + g.maxRestriction + ")");
      } else if (kind === "extras") {
        dish.extrasGroup = { name: gname, min: g.minRestriction, max: g.maxRestriction };
        const list = [];
        for (const it of items) {
          const nm = normName(it.name), known = cShop.get(nm), sp = splitPortion(nm), ps = pricesOf(it);
          if (!known) { problems.push(dishName + ": Extra „" + nm + "“ ohne Zutat in Selbst zusammenstellen"); continue; }
          const diff = U.KEYS.filter(k => Math.abs(per100Of(it.nutritionalMeta || {})[k] - shopValues(known)[k]) > 1e-9);
          if (diff.length) problems.push(dishName + ": Extra „" + nm + "“ hat andere Werte je 100 g als in Selbst zusammenstellen: " + diff.join(", "));
          if (ps.some((p, k) => Math.abs(p - ps[0] * (k + 1)) > 1e-9)) problems.push(dishName + ": Extra „" + nm + "“ mit nicht linearen Preisen " + JSON.stringify(ps));
          list.push({ name: nm, ing: known.id, amount: sp.amount != null ? sp.amount : known.portion, unit: sp.unit || known.unit, displayAmount: displayOf(it), price: ps[0], maxQty: ps.length, group: known.group,
            proteinMain: proteinMain.has(known.id), soldOut: !ref.avail.has(nm) });
          addIng(known.id, { id: known.id, name: known.name, shopName: known.shopName, kind: "extra", group: known.group, unit: known.unit, per100: known.per100, shopPer100: known.shopPer100 || null,
            allergens: known.allergens, ingredients: known.ingredients || null, crunch: !!known.crunch });
        }
        if (!extrasOut.length) extrasOut.push(...list);
        else if (JSON.stringify(extrasOut.map(x => [x.name, x.price, x.amount]).sort()) !== JSON.stringify(list.map(x => [x.name, x.price, x.amount]).sort())) problems.push(dishName + ": Extras anders als beim ersten Gericht");
      }
    }
    // Beschreibung + Allergene des Gerichts (Standard-Zutaten)
    const fb = Object.values(found).find(f => f.uuid === ref.f.uuid);
    const bl = await getJSON(VMOS + "/catalog/categories/" + HOME_CATEGORY + "/bundles?forceStockStatus=1", H());
    const bo = ((bl.payload && bl.payload.bundles) || []).find(x => x.uuid === fb.uuid);
    dish.description = bo ? stripHtml(bo.description) : null;
    dish.allergens = [...new Set(dish.parts.flatMap(p => ingredients.get(p.ing).allergens || []))];
    if (!dish.proteinGroup) problems.push(dishName + ": keine Protein-Gruppe");
    if (!dish.extrasGroup) problems.push(dishName + ": keine Extras-Gruppe");
    if (!dish.parts.length) problems.push(dishName + ": keine Standard-Zutaten");
    dishes.push(dish);
  }
  if (problems.length) { console.error("\nABBRUCH — Probleme:\n  " + problems.join("\n  ")); process.exit(1); }

  // ── Beschreibung ↔ Optionen (Mengen) ──
  for (const d of dishes) {
    const desc = d.description || "";
    for (const p of d.proteins.filter(x => x.ing)) {
      const base = splitPortion(p.name).base, m = desc.match(new RegExp("(?:🍗\\s*)?" + base.split(" ")[0] + "[^-–]*[-–]\\s*(\\d+)\\s*g", "i"));
      if (m && Number(m[1]) !== p.amount && !/^Doppelt/.test(p.name)) anomalies.push({ name: d.name + " · " + p.name, issue: "die Beschreibung nennt " + base.split(" ")[0] + " mit " + m[1] + " g, die Option heißt „" + p.name + "“ und die Shop-Anzeige rechnet mit " + p.amount + " g → " + p.amount + " g" });
    }
  }

  // ── Shop-Anzeige (im Browser abgelesen) ↔ Shop-Rechnung aus den API-Werten ──
  const ctlProblems = [];
  let readings = 0, values = 0;
  const shopPer100 = id => { const x = ingredients.get(id); return x.shopPer100 || x.per100; };
  const partsOf = d => d.parts.map(p => ({ per100: shopPer100(p.ing), q: p.displayAmount, name: p.name }));
  const key = { "Chili sin Carne": "chili", "Thai Lemon Curry": "thai" };
  for (const d of dishes) {
    const c = shopCtl[key[d.name]];
    if (!c) { ctlProblems.push(d.name + ": fehlt in der Shop-Anzeige"); continue; }
    const base = partsOf(d);
    values += sameShown(c.base, shopTotal(base), d.name + " (Grundzustand)", ctlProblems); readings++;
    if (Math.abs(euro(c.price) - d.price) > 1e-9) ctlProblems.push(d.name + ": Anzeige-Preis " + c.price + " ≠ API " + d.price);
    for (const [nm, price, shown] of c.proteins) {
      const p = d.proteins.find(x => x.name === nm);
      if (!p) { ctlProblems.push(d.name + ": Protein-Option „" + nm + "“ abgelesen, aber nicht in der API"); continue; }
      const parts = p.ing ? [...base, { per100: shopPer100(p.ing), q: p.displayAmount }] : base;
      values += sameShown(shown, shopTotal(parts), d.name + " + " + nm, ctlProblems); readings++;
      if (Math.abs(euro(price) - (d.price + p.price)) > 1e-9) ctlProblems.push(d.name + " + " + nm + ": Anzeige-Preis " + price + " ≠ API " + (d.price + p.price));
    }
    for (const p of d.proteins) if (!c.proteins.some(x => x[0] === p.name)) ctlProblems.push(d.name + ": Protein-Option „" + p.name + "“ nie abgelesen");
    if (!!c.removeSection !== !!(d.removeGroup && d.removeGroup.visible)) ctlProblems.push(d.name + ": „Entferne den Haken …“ in der Anzeige " + (c.removeSection ? "sichtbar" : "unsichtbar") + ", laut API " + (d.removeGroup && d.removeGroup.visible ? "sichtbar" : "versteckt"));
    for (const [nm, , shown] of c.removals || []) {
      const p = d.parts.find(x => x.name === nm);
      if (!p || !p.removable) { ctlProblems.push(d.name + ": „" + nm + "“ abgewählt, laut API nicht abwählbar"); continue; }
      values += sameShown(shown, shopTotal(base.filter(x => x.name !== nm)), d.name + " ohne " + nm, ctlProblems); readings++;
    }
    for (const p of d.parts.filter(x => x.removable)) if (!(c.removals || []).some(x => x[0] === p.name)) ctlProblems.push(d.name + ": abwählbare Zutat „" + p.name + "“ nie abgelesen");
  }
  const ex = shopCtl.chiliExtras, chili = dishes.find(d => d.name === "Chili sin Carne");
  let soldOutRead = [];
  if (!ex || !chili) ctlProblems.push("Extras-Ablesung fehlt");
  else {
    const base = partsOf(chili);
    values += sameShown(ex.base, shopTotal(base), "Extras: Grundzustand", ctlProblems);
    for (const [nm, card, shown] of ex.items) {
      const x = extrasOut.find(e => e.name === nm);
      if (!x) { ctlProblems.push("Extra „" + nm + "“ abgelesen, aber nicht in der API"); continue; }
      const cm = String(card).match(/([\d.,]+)\s*€\s*,\s*(\d+)\s*kcal/), kcalCard = Math.round(shopPer100(x.ing).kcal * x.displayAmount / 100);
      if (cm && (Math.abs(euro(cm[1]) - x.price) > 1e-9 || Number(cm[2]) !== kcalCard)) ctlProblems.push("Extra „" + nm + "“: Karte zeigt " + cm[1] + " € / " + cm[2] + " kcal, die API ergibt " + x.price + " € / " + kcalCard + " kcal");
      if (!cm && !/^Chili Gewürz/.test(nm)) ctlProblems.push("Extra „" + nm + "“: Kartentext unlesbar: " + card);
      if (!shown) { soldOutRead.push(nm); continue; }
      values += sameShown(shown, shopTotal([...base, { per100: shopPer100(x.ing), q: x.displayAmount }]), "Chili + Extra " + nm, ctlProblems); readings++;
    }
    for (const x of extrasOut) if (!ex.items.some(i => i[0] === x.name)) ctlProblems.push("Extra „" + x.name + "“ nie abgelesen");
  }
  if (ctlProblems.length) { console.error("\nABBRUCH — Shop-Anzeige ≠ API:\n  " + ctlProblems.join("\n  ")); process.exit(1); }

  // ── Plausibilität, Allergene, Abneigungen ──
  for (const x of ingredients.values()) if (x.isNew) { const a = U.checkItem(Object.assign({ name: x.shopName }, x.per100)); if (a.length) anomalies.push({ name: x.shopName, issue: a.join("; ") }); }
  const shellfish = [...ingredients.values()].filter(x => (x.allergens || []).some(a => SHELLFISH_ALLERGENS.has(a))).map(x => x.shopName);
  if (shellfish.length) { console.error("ABBRUCH — Schalentier-Allergen: " + shellfish.join(", ")); process.exit(1); }
  const dislikes = [...ingredients.values()].filter(x => x.kind === "part" && DISLIKE_RE.test(x.ingredients || "")).map(x => x.shopName);
  for (const d of dishes) {
    const n = {};
    for (const p of d.parts) { const v = ingredients.get(p.ing).per100; for (const k of U.KEYS) n[k] = (n[k] || 0) + v[k] * p.amount / 100; }
    d.standard = Object.fromEntries(U.KEYS.map(k => [k, U.round(n[k], 2)]));
    const a = U.checkItem(Object.assign({ name: d.name }, d.standard));
    if (a.length) anomalies.push({ name: d.name + " (Standard)", issue: a.join("; ") });
    if (d.standard.salt > 6) anomalies.push({ name: d.name + " (Standard)", issue: "Salz " + U.round(d.standard.salt, 2) + " g je Portion ohne Protein — " + d.parts.filter(p => ingredients.get(p.ing).per100.salt * p.amount / 100 >= 1).map(p => p.name + " " + U.round(ingredients.get(p.ing).per100.salt * p.amount / 100, 2) + " g").join(", ") });
  }

  // ── Wolt: gibt es die Gerichte inzwischen dort? (nur Meldung) ──
  let wolt = { checkedAt: day, listed: [] };
  try {
    const w = await getJSON(WOLT_API, WOLT_HEADERS);
    wolt.listed = (w.items || []).filter(i => DISHES.some(d => normName(i.name).toLowerCase().includes(d.toLowerCase()))).map(i => normName(i.name) + " " + (i.price / 100).toFixed(2) + " €");
    wolt.items = (w.items || []).length;
  } catch (e) { wolt.error = e.message.slice(0, 120); }

  const prev = fs.existsSync(OUT) ? U.readJSON(OUT) : null;
  const ingList = [...ingredients.values()].map(({ isNew, ...x }) => x);
  const raw = {
    store: { name: "Frankfurt Nordend", address: "Glauburgstraße 5, 60318 Frankfurt am Main", uuid: STORE, menu: MENU, ordering: "Abholen & hier essen (Compleat-Onlineshop/App, keine Lieferung)", hours: "11:00–21:00 (Shop-Übersicht 01.12.2026)" },
    dishes, extras: extrasOut, ingredients: ingList,
    _meta: {
      fetchedAt, user: "User 01.12.2026: „Baue bei compleat separat die neuen Chili sin carne und Thai lemon Curry ein (separater Tab, nicht beim normalen compleat Build your order). Schaue auf Website nach alle Daten zu denen“",
      sources: ["Compleat-Onlineshop compleat.vmos.io, Store Frankfurt Nordend, Kategorie „Cozy Winter Specials“ (vmos-API: Bundles, item-types mit Werten je 100 g, Mengen, Preisen, Vorauswahl, Allergenen, Zutaten)",
        "Shop-Anzeige im Browser abgelesen: data/compleatwinter-shop-anzeige.json (" + String(shopCtl.readAt || "").slice(0, 10) + ")", "Werte der Zutaten von „Selbst zusammenstellen“: data/compleat-raw.json (Stand " + compleat._meta.fetchedAt.slice(0, 10) + ")"],
      calc: "je Gericht: Standard-Zutaten (Werte je 100 g × Menge laut Name) + gewählte Protein-Option + Extras (je 100 g × Menge laut Name); Preis = Grundpreis + Aufpreis der Protein-Option + Extras. Zutaten wie in „Selbst zusammenstellen“ mit den Werten des Trackers (Sojasauce typische Werte, Pulled Salmon ohne Ballaststoffe)",
      rules: ["genau ein Gericht je Bestellung, Protein-Wahl genau eine Option (auch „Keine Proteine“)", "Standard-Zutaten fest (wie geliefert; beim Thai Lemon Curry kann man Rotkohl, Erbsen, Erdnüsse und Sesam im Shop abwählen — der Tracker zählt sie immer)",
        "Extras je höchstens 1× (der Shop erlaubt bis 10×), Dips/Dressings unter den Extras höchstens einer (wie in den übrigen Compleat-Tabs)"],
      decisions: ["Plattform: Compleat-Onlineshop (Abholen & hier essen) — bei Wolt und Uber Eats nicht gelistet (01.12.2026)", "Preise: regulärer Grundpreis; die „Happy Hour“-Variante (12:00–14:00) kostet 1 € weniger und hat dieselben Werte (nur Hinweis)",
        "Mengen laut Name, auch wo die Shop-Anzeige anders rechnet (Extras: Hart gekochtes Ei 40 statt 50 g, Granatapfelkerne 15 statt 20 g, Sojasauce 20 statt 40 ml — wie die Anzeige-Bugs in „Selbst zusammenstellen“)"],
      anomalies, notDeclared: notes, dislikes, shellfish,
      platforms: { wolt, ubereats: UE_CHECK },
      shopControl: { readAt: String(shopCtl.readAt || "").slice(0, 10), readings, values, soldOutNotRead: soldOutRead },
      previousFetch: prev ? prev._meta.fetchedAt : null,
    },
  };
  fs.writeFileSync(OUT, JSON.stringify(raw, null, 2) + "\n");

  // ── Ausgabe ──
  console.log("\n" + dishes.length + " Gerichte → " + path.relative(__dirname, OUT));
  for (const d of dishes) {
    console.log("  " + d.name + " · " + d.price.toFixed(2) + " €" + (d.happyHour ? " (Happy Hour " + d.happyHour.hours + ": " + d.happyHour.price.toFixed(2) + " €)" : "") + " · Bundles: " + d.bundles.map(b => b.uuid.slice(0, 8) + (b.hours ? " " + fmtHours(b.hours) : "")).join(", "));
    console.log("    Standard: " + d.parts.map(p => p.name + (p.removable ? " (abwählbar)" : "")).join(" · ") + " = " + Math.round(d.standard.kcal) + " kcal / " + U.round(d.standard.protein, 1) + " g E / " + U.round(d.standard.carbs, 1) + " g KH / " + U.round(d.standard.fat, 1) + " g F / " + U.round(d.standard.salt, 2) + " g Salz");
    console.log("    " + d.proteinGroup.name + ": " + d.proteins.map(p => p.name + (p.price ? " +" + p.price.toFixed(2) + " €" : "")).join(" · "));
  }
  console.log("  Extras: " + extrasOut.length + " (gerade ausverkauft: " + (extrasOut.filter(x => x.soldOut).map(x => x.name).join(", ") || "—") + ")");
  console.log("Shop-Anzeige (" + raw._meta.shopControl.readAt + "): " + readings + " Anzeigen / " + values + " Werte = API" + (soldOutRead.length ? " · nicht wählbar (ausverkauft): " + soldOutRead.join(", ") : ""));
  console.log("Nicht angegeben: " + (notes.join(" · ") || "—"));
  console.log("Auffälligkeiten: " + (anomalies.map(a => a.name + ": " + a.issue).join(" · ") || "—"));
  console.log("Koriander/Minze in Standard-Zutaten: " + (dislikes.join(", ") || "—") + " · Schalentier: —");
  console.log("Wolt (" + wolt.checkedAt + "): " + (wolt.error ? "Abruf fehlgeschlagen (" + wolt.error + ")" : wolt.listed.length ? "JETZT GELISTET: " + wolt.listed.join(", ") : "nicht gelistet (" + wolt.items + " Artikel)") + " · Uber Eats (" + UE_CHECK.checkedAt + ", im Browser): nicht gelistet");
}

if (require.main === module) main().catch(e => { console.error(e); process.exit(1); });
module.exports = { splitPortion, shopTotal, sameShown };

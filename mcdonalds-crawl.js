// McDonald's Frankfurt → data/mcdonalds-raw.json (Quelle der Wahrheit, NICHT von Hand editieren — Kuratierung passiert in den Tabellen unten).
// Aufruf: node mcdonalds-crawl.js · danach node mcdonalds-update.js. Daraus entstehen zwei Tabs (User 06.12.2026):
//   „McDonald's (Wolt)“         = was die Wolt-Filiale An der Hauptwache anbietet, mit Wolt-Namen, -Preisen und Pflicht-Auswahlen
//   „McDonald's (all products)“ = alle Produkte von mcdonalds.com/de (auch Frühstück und Getränke), ohne Preise, mit „Build my order“
// Quellen: offizielle Nährwerte von mcdonalds.com/de (Produktliste je Kategorie-Seite, Werte je Produkt über die Website-Schnittstelle
// /dnaapp/itemDetails, die auch die Produktseiten nutzen) · Menü, Namen, Preise und Pflicht-Auswahlen aus der Wolt-API der Filiale An der Hauptwache.
// Im Wolt-Tab: Frühstück und Getränke gehören nicht dazu (User 16.09.2026); McMenüs, Happy Meals und Bundles sind Kombinationen mit Getränk.
// Kontrollen (seit 06.12.2026, User: „Schaue die Nährwerte aller Produkte zu 100 % nach“):
//   · Kategorie-Übersicht: eine neue oder verschwundene Website-Kategorie bricht ab
//   · Namensprüfung je Produktseite: liefert die Schnittstelle unter der Nummer der Seite ein anderes Produkt → Abbruch (SITE_ID_FIX bzw. SITE_NAME_OK)
//   · Anzeige jeder Produktseite (data/mcdonalds-anzeige.json, im Browser abgelesen: node mcdonalds-capture.js): Abbruch, wenn eine Seite nie
//     abgelesen wurde oder ihre Anzeige nicht mehr zur Schnittstelle passt (dann neu ablesen)
//   · Änderungsbericht gegenüber dem letzten Lauf (_meta.lastChanges, kumuliert _meta.changes): neue/gestrichene Produkte, geänderte Werte je
//     Portion, Portionsgröße, Allergene, Zutaten; Wolt-Artikel, Preise, Kategorien, Pflicht-Auswahlen
"use strict";
const fs = require("fs");
const path = require("path");
const crypto = require("crypto");
const U = require("./update-lib.js");

const OUT = path.join(__dirname, "data", "mcdonalds-raw.json");
const CONTROL = path.join(__dirname, "data", "mcdonalds-anzeige.json");
const SITE = "https://www.mcdonalds.com";
const OVERVIEW = SITE + "/de/de-de/produkte/alle-produkte.html";
const CATEGORY_PAGE = slug => SITE + "/de/de-de/produkte/alle-produkte/" + slug + ".html";
const ITEM_API = id => SITE + "/dnaapp/itemDetails?country=DE&language=de&showLiveData=true&item=" + id;
const WOLT_API = slug => "https://consumer-api.wolt.com/consumer-api/consumer-assortment/v1/venues/slug/" + slug + "/assortment?language=de";
const WOLT_PAGE = slug => "https://wolt.com/de/deu/frankfurt/restaurant/" + slug;
const PRIMARY = "mcdonalds-an-der-hauptwache"; // User 16.09.2026
// Website-Kategorien: seit 06.12.2026 alle (der Tab „all products“ braucht auch Frühstück und Getränke; „mcmenu“ listet die Einzelprodukte der
// Menüs, darunter Sprite, das sonst nirgends steht). Reihenfolge = welcher Name gilt, wenn dieselbe Seite in zwei Kategorien anders heißt
// („Dark Chocolate Grande“ unter McCafé, „Dark Chocolate“ unter McMenü) → mcmenu zuletzt
const SITE_CATEGORIES = ["burger", "mcwrap", "mccrispy", "mcnuggets-fingerfood", "veggie-und-plantbased", "beilagen-extras", "desserts", "mcsmart-snacks", "happy-meal", "mccafe", "highlights", "fruehstueck", "getraenke", "mcmenu"];
const SKIPPED_SITE_CATEGORIES = {};
// Produktseiten mit falscher Produktnummer (Website-Fehler): die Seite fragt die Schnittstelle mit der Nummer eines anderen Produkts ab und zeigt dessen
// Werte. Die eigenen Werte stehen in derselben Schnittstelle unter der richtigen Nummer (Name, Beschreibung und Zutaten geprüft) → die nimmt der Crawl.
// Der Crawl bricht ab, sobald die Seite wieder die richtige Nummer nutzt (Eintrag streichen) oder die Nummer ein anderes Produkt liefert.
const SITE_ID_FIX = {
  "Big Rösti Alpenwinter": { id: 203434, why: "Seite nutzt am 06.12.2026 die Nummer 203417 des McCrispy® Truffle Style und zeigt dessen Werte (im Browser abgelesen); unter 203434 steht der Big Rösti Alpenwinter (Name und Beschreibung wie bei Wolt: Flammkuchen-Style-Sauce, Crispy Onions, weiße Zwiebeln; die McMenü-Einträge 203435–203437 nennen dieselben 882 kcal)" },
  "Big Rösti No Bacon": { id: 203438, why: "Seite nutzt am 06.12.2026 die Nummer 203421 („McCrispy® Truffle Style EXTRA“) und zeigt dessen Werte (im Browser abgelesen); unter 203438 steht der Big Rösti No Bacon (Name und Beschreibung wie bei Wolt; die McMenü-Einträge 203439–203441 nennen dieselben 750 kcal)" },
};
// Seitenname ≠ Name in der Schnittstelle, aber dasselbe Produkt
const SITE_NAME_OK = {
  "McFlurry® Original Mix & Match": "Schnittstelle „McFlurry (ohne Wahlzutat)“ / „McFlurry® Original“ = der McFlurry ohne Wahlzutat (Wolt: „Zutat (inklusive): Ohne Zutat“)",
  "N.Y. Style Cheesecake mit OREO®-Topping und Schoko-Sauce": "Schnittstelle kürzt den Namen („… mit OREO®-Topping und Schoko“)",
  "Dark Chocolate Grande": "Schnittstelle „Dark Chocolate 7304“ / „Dark Chocolate“ — dasselbe Getränk (Seite …/dark-chocolate-grande-7304.html)",
  "Lipton Ice Tea Pfirsich": "Schnittstelle „Lipton Ice Tea Peach 0,5l“ — dasselbe Getränk (Pfirsich = Peach; daneben gibt es den Lipton Ice Tea Peach Zero)",
};
// Produkte, die die Website nicht verlinkt, die aber in McDonald's Nährwert-Datenbank stehen (dieselbe Schnittstelle) und bei Wolt bestellbar sind →
// Werte aus der Datenbank. Der Crawl bricht ab, wenn die Website das Produkt listet (Eintrag streichen) oder die Nummer ein anderes Produkt liefert.
const DB_ONLY = {
  "McShaker® Fries Cheesy Style": { id: 203199, siteCat: "beilagen-extras", why: "Wolt verkauft sie (Highlights, Beilagen & Extras, 4,59 €), mcdonalds.com listet am 06.12.2026 nur die McShaker® Fries Cheeseburger Style (andere Würzmischung „Typ Cheeseburger“, andere Werte); unter 203199 steht die Cheesy Style mit der Beschreibung von Wolt („Alles schmeckt besser mit Cheese …“, Würzmischung mit Käsepulver), die McMenü-Einträge 203200/203201 nennen dieselben 483 kcal" },
};
// Gesperrt (User 06.12.2026: „ja“ auf „Soll ich die fünf ⚠-Produkte sperren, wie bei Lorys, beets&roots, Chidoba und Block House?“): Produkte, deren
// offizielle Werte nicht zusammenpassen (checkItem: kcal ≠ 4·KH + 4·E + 9·F bzw. mehr Zucker als Kohlenhydrate). Sie bleiben mit Grund im Datensatz
// (blocked, _meta.blocked) und fehlen in beiden Tabs. Abbruch, wenn ein Name nicht mehr auf der Website steht oder seine Werte jetzt zusammenpassen
// (dann Sperre prüfen); neue Unstimmigkeiten druckt der Crawl (dem User nennen — tests.js verlangt: gesperrt = genau die unstimmigen Produkte).
// Nur kJ ≠ kcal (McWrap® Chicken Honig-Senf, Coca-Cola Classic) sperrt nicht.
const BLOCKED = ["Chickenburger", "McPops® Milky Red Velvet", "Matcha Latte Blueberry", "Mezzo Mix", "Lipton Ice Tea Pfirsich"];
// Tab „McDonald's (all products)“: Kategorie je Produkt. Getränke = Website-Kategorie „getraenke“, Milchshakes (stehen unter Desserts; Getränk laut
// User 16.09.2026) oder nur McCafé; sonst die erste passende Website-Kategorie dieser Liste. Produkte nur unter Happy Meal, McSmart oder McMenü
// stehen in ALL_CAT_OVERRIDE (sonst Abbruch)
const ALL_CATS = [
  { id: "burger", name: "Burger", on: true, site: ["burger", "mccrispy"] },
  { id: "mcwrap", name: "McWrap®", on: true, site: ["mcwrap"] },
  { id: "nuggets", name: "McNuggets® & Fingerfood", on: true, site: ["mcnuggets-fingerfood"] },
  { id: "beilagen", name: "Beilagen & Extras", on: true, site: ["beilagen-extras"] },
  { id: "fruehstueck", name: "Frühstück", on: false, site: ["fruehstueck"] },
  { id: "desserts", name: "Desserts & Gebäck", on: false, site: ["desserts"] },
  { id: "drinks", name: "Getränke & McCafé", on: false, drink: true, site: ["getraenke", "mccafe"] },
];
const ALL_DRINK_RE = /^Milchshake |^Iced Coffee Shake /;
const ALL_CAT_OVERRIDE = {
  "4 Chicken McNuggets®": "nuggets", "4 McPlant® Nuggets": "nuggets", "Bio McFreezy® Erdbeer-Banane": "desserts",
  "Bio Schorle Apfel-Birne 0,2l": "drinks", "Wasser Still 0,25l": "drinks", "Wasser Sprudelnd 0,25l": "drinks", "Capri-Sun Tropical 0,2 l": "drinks",
  "Café Small": "drinks", "Cappuccino Small": "drinks", "Sprite": "drinks",
};
// Wolt-Kategorien → Tracker-Kategorie (id, Default an/aus); übrige Wolt-Kategorien werden nicht gelesen
const WOLT_CATEGORIES = {
  "Burger": { id: "burger", on: true }, "McWrap®": { id: "mcwrap", on: true }, "McNuggets® & Fingerfood": { id: "nuggets", on: true },
  "Beilagen & Extras": { id: "beilagen", on: true }, "Desserts": { id: "desserts", on: false },
  "McSmart Menü & Snacks": { dupOnly: true }, "Veggie & Plant-Based": { dupOnly: true },
};
const SKIPPED_WOLT_CATEGORIES = { "Highlights": "Duplikate (geprüft: jeder Artikel steht auch in einer anderen Kategorie)", "McMenü®": "Menüs mit Getränk", "Bundle Deals": "Bundles mit Getränken", "Happy Meal®": "Kinder-Menü mit Getränk", "Getränke": "Getränke (User 16.09.2026)", "McCafé®": "Getränke und Gebäck; das Gebäck steht auch unter Desserts, außer dem Buttercroissant (Frühstück)" };
// Übersprungene Wolt-Kategorien, die nur Duplikate enthalten dürfen (ein Artikel nur dort → Abbruch)
const WOLT_DUP_SKIPPED = ["Highlights"];
// Wolt-Produkte, die nicht in den Tracker gehören
const WOLT_SKIP = [
  [/ Mehrweg$/, "Mehrweg-Variante (gleiches Produkt, Pfandbecher)"],
  [/^Milchshake /, "Getränk (User 16.09.2026)"],
  [/^Iced Coffee Shake /, "Getränk (User 16.09.2026)"],
  [/ Trio$/, "Auswahl-Paket aus zwei Einzel-McPops (die Einzelstücke sind im Tracker)"],
];
// Wolt-Name → Website-Name, wo die Normalisierung nicht reicht
const WOLT_TO_SITE = {
  "Frucht-Quatsch 80g": "Fruchtquatsch 80g",
};
// Saucen, Dips und Dressings (Schalter „No sauces & dressings“) — nur in „Beilagen & Extras“ (sonst träfe es z.B. „McFlurry® Cookie Dough mit Vanille Sauce“)
const SAUCE_RE = /Sauce|Dip |Dip$|Ketchup|Mayonnaise|Dressing/;

const sleep = ms => new Promise(r => setTimeout(r, ms));
const normName = s => String(s || "").normalize("NFC").replace(/\s+/g, " ").trim();
// Vergleichsschlüssel: ohne ®/™, Mengenangaben („25 ml“, „0,5l“) und „(Extra)“, Bindestriche/„+“/„&“ vereinheitlicht, Groß-/Kleinschreibung egal
const matchKey = s => normName(s).toLowerCase().replace(/[®™]/g, "").replace(/\(extra\)/g, "").replace(/\b\d+(?:[.,]\d+)?\s?(ml|g|l)\b/g, "").replace(/[-–]/g, " ").replace(/\s*[+&]\s*/g, " & ").replace(/\s+/g, " ").trim();
// Mengenangaben im Namen („25 ml“, „80g“, „0,5l“) — Wolt und Website nennen sie nicht immer gleich (Balsamico Dressing: Wolt 30ml, Website seit Herbst 2026 25 ml)
const amounts = s => (normName(s).match(/\d+(?:[.,]\d+)?\s?(?:ml|g|l)\b/gi) || []).map(a => a.replace(/\s/g, "").replace(",", ".").toLowerCase()).sort().join("+");
const H_HTML = { Accept: "text/html", "Accept-Language": "de-DE", "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126 Safari/537.36" };
const H_JSON = { Accept: "application/json", "Accept-Language": "de-DE", "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126 Safari/537.36" };
// Wolt liefert neue Artikel nur an Clients mit Versionsangabe (siehe subway-crawl.js)
const WOLT_HEADERS = { Accept: "application/json", "Accept-Language": "de-DE", "App-Language": "de", "User-Agent": "Mozilla/5.0", Platform: "Web", "Client-Version": "1.16.49", ClientVersionNumber: "1.16.49" };
async function get(url, headers, json) {
  const r = await fetch(url, { headers });
  if (!r.ok) throw new Error("HTTP " + r.status + " für " + url);
  return json ? r.json() : r.text();
}
const decode = s => s.replace(/&#34;/g, '"').replace(/&amp;/g, "&").replace(/&reg;/g, "®");
const NUTRIENTS = { energy_kcal: "kcal", fat: "fat", saturated_fat: "sat", carbohydrate: "carbs", sugar: "sugars", fiber: "fibre", protein: "protein", salt: "salt" };
// Reihenfolge der Nährwerttabelle auf den Produktseiten (Portionsgröße, kJ, kcal, Fett, gesättigte, KH, Zucker, Ballaststoffe, Eiweiß, Salz)
const DISPLAY = ["primary_serving_size", "energy_kJ", "energy_kcal", "fat", "saturated_fat", "carbohydrate", "sugar", "fiber", "protein", "salt"];
const num = v => (typeof v === "string" && /^\d+(\.\d+)?$/.test(v.trim()) ? parseFloat(v) : null);
const apiNames = it => [it.item_name, it.item_marketing_name].map(normName).filter(Boolean);
const sameProduct = (name, it) => apiNames(it).some(n => matchKey(n) === matchKey(name));
const noDataName = s => (String(s).match(/^(.*) \([\d.]+ €\) — /) || [null, String(s)])[1];
const sitePath = url => String(url).replace(SITE, "");
// Was eine Produktseite anzeigt (= Schnittstelle unter der Nummer der Seite): [Pfad, Nummer, je Portion (g, kJ, kcal, Fett, gesättigte, KH, Zucker,
// Ballaststoffe, Eiweiß, Salz), je 100 g (kJ … Salz; null = leer)] — dasselbe Format liest mcdonalds-capture.js im Browser ab
function displayRecord(page, pageId, item) {
  const byId = Object.fromEntries((((item.nutrient_facts || {}).nutrient) || []).map(x => [x.nutrient_name_id, x]));
  const portion = DISPLAY.map(k => (byId[k] ? num(String(byId[k].value).split("/")[0].trim()) : null));
  const per100 = DISPLAY.slice(1).map(k => (byId[k] && typeof byId[k].hundred_g_per_product === "string" ? num(byId[k].hundred_g_per_product) : null));
  return [sitePath(page), pageId, portion, per100];
}
const controlHash = pages => crypto.createHash("sha256").update(JSON.stringify(pages), "utf8").digest("hex");

// ── Website lesen: Übersicht → Kategorien → Produktseiten (gleiche Seite oder gleiche Nummer mit gleichem Namen = ein Produkt) ──
async function readSite(problems) {
  const overview = await get(OVERVIEW, H_HTML);
  const linked = [...new Set([...overview.matchAll(/href="\/de\/de-de\/produkte\/alle-produkte\/([a-z0-9-]+)\.html"/g)].map(m => m[1]))];
  if (!linked.length) problems.push("Website: keine Kategorie-Links auf der Übersicht (Seitenaufbau geändert?)");
  const unknownSiteCats = linked.filter(s => !SITE_CATEGORIES.includes(s) && !SKIPPED_SITE_CATEGORIES[s]);
  if (unknownSiteCats.length) problems.push("Website: neue Kategorie(n) " + unknownSiteCats.map(s => "„" + s + "“").join(", ") + " (SITE_CATEGORIES oder SKIPPED_SITE_CATEGORIES ergänzen)");
  const goneSiteCats = linked.length ? SITE_CATEGORIES.filter(s => !linked.includes(s)) : [];
  if (goneSiteCats.length) problems.push("Website: Kategorie(n) " + goneSiteCats.map(s => "„" + s + "“").join(", ") + " nicht mehr auf der Übersicht (aus SITE_CATEGORIES streichen)");
  const entries = [];
  for (const slug of SITE_CATEGORIES) {
    if (goneSiteCats.includes(slug)) continue;
    const html = await get(CATEGORY_PAGE(slug), H_HTML);
    const re = /<li class="cmp-category__item" data-product-id="(\d+)">\s*<a href="([^"]+)"[^>]*?dc:title&#34;:&#34;(.*?)&#34;/g;
    let m, n = 0;
    while ((m = re.exec(html))) {
      n++;
      const pageId = +m[1], page = SITE + m[2], name = normName(decode(m[3]));
      let e = entries.find(x => x.page === page) || entries.find(x => x.pageId === pageId && matchKey(x.name) === matchKey(name));
      if (!e) { e = { pageId, name, page, categories: [] }; entries.push(e); }
      if (!e.categories.includes(slug)) e.categories.push(slug);
    }
    if (!n) problems.push("Website: Kategorie „" + slug + "“ ohne Produkte (Seitenaufbau geändert?)");
    await sleep(500);
  }
  return { linked, entries };
}
const apiCache = new Map();
async function apiItem(id) {
  if (!apiCache.has(id)) { apiCache.set(id, (await get(ITEM_API(id), H_JSON, true)).item); await sleep(250); }
  return apiCache.get(id);
}
// Kategorie im Tab „all products“
function allCatOf(name, siteCats) {
  if (siteCats.includes("getraenke") || ALL_DRINK_RE.test(name)) return "drinks";
  for (const c of ALL_CATS) if (c.id !== "drinks" && c.site.some(s => siteCats.includes(s))) return c.id;
  if (siteCats.includes("mccafe")) return "drinks";
  return null;
}
// Anzeigename im Tab „all products“: der Name der Website; fehlt ihm die Menge, die die Schnittstelle nennt (Getränke: „Coca-Cola Classic“ → „… 0,5l“), die der Schnittstelle
// (heißt die Schnittstelle anders — „Lipton Ice Tea Pfirsich“ / „Lipton Ice Tea Peach 0,5l“ —, kommt nur die Menge dazu)
function allNameOf(listName, item) {
  if (amounts(listName)) return listName;
  const names = [item.item_marketing_name, item.item_name].map(normName).filter(Boolean);
  const same = names.find(n => amounts(n) && matchKey(n) === matchKey(listName));
  if (same) return same;
  const m = names.map(n => n.match(/\d+(?:[.,]\d+)?\s?(?:ml|g|l)\b/i)).find(Boolean);
  return m ? listName + " " + m[0] : listName;
}

// Änderungen gegenüber dem letzten Lauf: Website-Produkte (über den Namen ohne Mengenangabe, sonst über die Nummer), Werte je Portion,
// Portionsgröße, Allergene, Zutaten; Wolt-Artikel, Preise, Kategorien, Pflicht-Auswahlen, Zuordnung, Artikel ohne Werte. Produkte aus Kategorien,
// die der letzte Lauf nicht gelesen hat (Frühstück, Getränke, McMenü bis 05.12.2026), stehen unter „erstmals gelesen“ statt „neu“
function changeReport(prev, out) {
  const r = { since: prev._meta.fetchedAt, at: out._meta.fetchedAt,
    site: { added: [], firstRead: [], removed: [], renamed: [], values: [], serving: [], allergens: [], ingredients: [] },
    wolt: { added: [], removed: [], renamed: [], prices: [], cats: [], orderNotes: [], mapping: [], noDataAdded: [], noDataRemoved: [] } };
  const key = p => matchKey(p.listName);
  const prevCats = new Set(((prev._meta.sources || {}).nutrition || {}).categories || []);
  const onWolt = new Set(out.wolt.items.map(i => i.siteId)), wasOnWolt = new Set(prev.wolt.items.map(i => i.siteId));
  // Zuordnung alt ↔ neu in zwei Durchgängen, damit Produkte mit gleichem Namen ohne Mengenangabe („Wasser Still“ 0,5 l und „Wasser Still 0,25l“)
  // nicht vertauscht werden: 1. gleicher Name (zuerst mit gleicher Nummer) · 2. umbenannt — gleiche Nummer und gleicher Schlüssel, dann gleicher
  // Schlüssel (ohne Mengen, ®, „+“/„&“), dann gleiche Nummer
  const used = new Set(), match = new Map();
  const pick = (p, pred) => { const o = prev.products.find(x => !used.has(x) && pred(x)); if (o) { used.add(o); match.set(p, o); } return o; };
  for (const p of out.products) pick(p, o => o.listName === p.listName && o.siteId === p.siteId) || pick(p, o => o.listName === p.listName);
  for (const p of out.products) if (!match.has(p)) pick(p, o => o.siteId === p.siteId && key(o) === key(p)) || pick(p, o => key(o) === key(p)) || pick(p, o => o.siteId === p.siteId);
  for (const p of out.products) {
    const o = match.get(p);
    if (!o) {
      const unread = prevCats.size && (p.siteCategories || []).length && !(p.siteCategories || []).some(c => prevCats.has(c));
      (unread ? r.site.firstRead : r.site.added).push(p.listName + (onWolt.has(p.siteId) ? " (Wolt)" : ""));
      continue;
    }
    if (o.listName !== p.listName) r.site.renamed.push(o.listName + " → " + p.listName);
    const d = {};
    for (const k of U.KEYS) if (o.perServing[k] !== p.perServing[k]) d[k] = [o.perServing[k], p.perServing[k]];
    if (Object.keys(d).length) r.site.values.push({ name: p.listName, onWolt: onWolt.has(p.siteId), changes: d });
    if (o.servingG !== p.servingG) r.site.serving.push({ name: p.listName, from: o.servingG, to: p.servingG });
    if (o.allergens !== p.allergens) r.site.allergens.push(p.listName);
    if (o.ingredients !== p.ingredients) r.site.ingredients.push(p.listName);
  }
  for (const o of prev.products) if (!used.has(o)) r.site.removed.push(o.listName + (wasOnWolt.has(o.siteId) ? " (war bei Wolt)" : ""));
  const note = i => (i.required || []).map(x => x.group + ": " + x.none).join(" · ");
  // Wolt-Artikel über den Namen ohne Mengenangabe, „+“/„&“ und Bindestriche (Wolt schrieb bis Herbst 2026 „Chicken + Cheese Box“, jetzt „Chicken & Cheese Box“)
  const pw = new Map(prev.wolt.items.map(i => [matchKey(i.name), i])), nw = new Map(out.wolt.items.map(i => [matchKey(i.name), i]));
  for (const [k, i] of nw) {
    const o = pw.get(k), n = i.name;
    if (!o) { r.wolt.added.push(n + " (" + i.price + " €)"); continue; }
    if (o.name !== n) r.wolt.renamed.push(o.name + " → " + n);
    if (o.price !== i.price) r.wolt.prices.push(n + ": " + o.price + " → " + i.price + " €");
    if (o.cat !== i.cat) r.wolt.cats.push(n + ": " + o.cat + " → " + i.cat);
    if (note(o) !== note(i)) r.wolt.orderNotes.push(n + ": „" + note(o) + "“ → „" + note(i) + "“");
    if (o.siteName !== i.siteName) r.wolt.mapping.push(n + ": " + o.siteName + " → " + i.siteName);
  }
  for (const [k, o] of pw) if (!nw.has(k)) r.wolt.removed.push(o.name + " (" + o.price + " €)");
  const pnd = new Set((prev._meta.noData || []).map(noDataName)), nnd = new Set((out._meta.noData || []).map(noDataName));
  r.wolt.noDataAdded = [...nnd].filter(n => !pnd.has(n));
  r.wolt.noDataRemoved = [...pnd].filter(n => !nnd.has(n));
  return r;
}
const reportEmpty = r => !r || [...Object.values(r.site), ...Object.values(r.wolt)].every(a => !a.length);

// Produkt-Datensatz aus einem Eintrag der Schnittstelle (null = Werte fehlen → Problem)
function productFrom(item, base, problems) {
  const nf = ((item.nutrient_facts || {}).nutrient) || [];
  const byId = Object.fromEntries(nf.map(x => [x.nutrient_name_id, x]));
  const perServing = {}, per100 = {};
  let ok = true;
  for (const [src, key] of Object.entries(NUTRIENTS)) {
    const x = byId[src];
    const v = x ? num(String(x.value)) : null;
    if (v == null) { ok = false; problems.push("Website: „" + base.listName + "“ ohne " + src); continue; }
    perServing[key] = v;
    const h = x && typeof x.hundred_g_per_product === "string" ? num(x.hundred_g_per_product) : null;
    if (h != null) per100[key] = h;
  }
  if (!ok) return null;
  const serving = byId.primary_serving_size ? num(String(byId.primary_serving_size.value).split("/")[0].trim()) : null;
  const kj = byId.energy_kJ ? num(String(byId.energy_kJ.value)) : null;
  const allergens = typeof item.item_allergen === "string" ? item.item_allergen : "";
  const ingredients = typeof item.item_ingredient_statement === "string" ? item.item_ingredient_statement : "";
  const prod = Object.assign({ name: normName(item.item_name) || base.listName, marketingName: normName(item.item_marketing_name) }, base,
    { servingG: serving, kj, perServing, per100: Object.keys(per100).length === 8 ? per100 : null, allergens, ingredients });
  if (/krebstier|weichtier/i.test(allergens)) prod.shellfish = true;
  return prod;
}

async function main() {
  const fetchedAt = new Date().toISOString(), day = fetchedAt.slice(0, 10);
  const problems = [], anomalies = [];
  const prev = fs.existsSync(OUT) ? U.readJSON(OUT) : null;

  // ── Website: Übersicht, Kategorien, Produktseiten ──
  const { linked, entries } = await readSite(problems);

  // ── Website: Nährwerte je Produkt (mit Namensprüfung gegen die Schnittstelle) + was jede Seite anzeigt ──
  const products = [], idFixes = [], nameDiffs = [], display = [];
  for (const e of entries) {
    let pageItem, item, apiId = e.pageId;
    try { pageItem = await apiItem(e.pageId); } catch (err) { problems.push("Website: Nährwerte für „" + e.name + "“ (" + e.pageId + ") nicht lesbar: " + err.message); continue; }
    display.push(displayRecord(e.page, e.pageId, pageItem));
    const fix = SITE_ID_FIX[e.name];
    if (fix) {
      if (sameProduct(e.name, pageItem)) { problems.push("SITE_ID_FIX: die Seite „" + e.name + "“ nutzt wieder die richtige Nummer " + e.pageId + " — Eintrag streichen"); continue; }
      try { item = await apiItem(fix.id); } catch (err) { problems.push("SITE_ID_FIX: Nummer " + fix.id + " für „" + e.name + "“ nicht lesbar: " + err.message); continue; }
      if (!sameProduct(e.name, item)) { problems.push("SITE_ID_FIX: Nummer " + fix.id + " liefert „" + apiNames(item).join(" / ") + "“, nicht „" + e.name + "“"); continue; }
      apiId = fix.id;
      idFixes.push({ name: e.name, pageId: e.pageId, pageShows: normName(pageItem.item_marketing_name) || normName(pageItem.item_name), apiId, why: fix.why });
    } else {
      item = pageItem;
      if (!sameProduct(e.name, item)) {
        if (SITE_NAME_OK[e.name]) nameDiffs.push({ name: e.name, api: apiNames(item).join(" / "), why: SITE_NAME_OK[e.name] });
        else { problems.push("Website: Seite „" + e.name + "“ (Nummer " + e.pageId + ") liefert die Werte von „" + apiNames(item).join(" / ") + "“ — falsche Produktnummer? (SITE_ID_FIX mit der richtigen Nummer, sonst SITE_NAME_OK mit Begründung)"); continue; }
      } else if (SITE_NAME_OK[e.name]) problems.push("SITE_NAME_OK: „" + e.name + "“ heißt in der Schnittstelle inzwischen genauso — Eintrag streichen");
    }
    const base = { siteId: apiId, listName: e.name, page: e.page, siteCategories: e.categories };
    if (apiId !== e.pageId) base.pageId = e.pageId;
    const prod = productFrom(item, base, problems);
    if (prod) products.push(prod);
  }
  for (const n of Object.keys(SITE_ID_FIX)) if (!entries.some(e => e.name === n)) problems.push("SITE_ID_FIX: „" + n + "“ steht nicht mehr auf der Website — Eintrag streichen");
  for (const n of Object.keys(SITE_NAME_OK)) if (!entries.some(e => e.name === n)) problems.push("SITE_NAME_OK: „" + n + "“ steht nicht mehr auf der Website — Eintrag streichen");
  // Produkte nur aus der Nährwert-Datenbank (die Website verlinkt sie nicht)
  const dbOnly = [];
  for (const [n, d] of Object.entries(DB_ONLY)) {
    if (entries.some(e => matchKey(e.name) === matchKey(n))) { problems.push("DB_ONLY: die Website listet „" + n + "“ inzwischen — Eintrag streichen"); continue; }
    let item;
    try { item = await apiItem(d.id); } catch (err) { problems.push("DB_ONLY: Nummer " + d.id + " für „" + n + "“ nicht lesbar: " + err.message); continue; }
    if (!sameProduct(n, item)) { problems.push("DB_ONLY: Nummer " + d.id + " liefert „" + apiNames(item).join(" / ") + "“, nicht „" + n + "“"); continue; }
    const prod = productFrom(item, { siteId: d.id, listName: n, page: null, siteCategories: [d.siteCat], dbOnly: true }, problems);
    if (prod) { products.push(prod); dbOnly.push({ name: n, apiId: d.id, why: d.why }); }
  }
  // Tab „all products“: Kategorie und Anzeigename je Produkt
  const usedOverride = new Set();
  for (const p of products) {
    let c = allCatOf(p.listName, p.siteCategories);
    if (!c && ALL_CAT_OVERRIDE[p.listName]) { c = ALL_CAT_OVERRIDE[p.listName]; usedOverride.add(p.listName); }
    else if (c && ALL_CAT_OVERRIDE[p.listName]) problems.push("ALL_CAT_OVERRIDE: „" + p.listName + "“ hat jetzt eine eigene Kategorie (" + c + ") — Eintrag streichen");
    if (!c) { problems.push("Tab „all products“: keine Kategorie für „" + p.listName + "“ (Website: " + p.siteCategories.join(", ") + ") — ALL_CAT_OVERRIDE ergänzen"); continue; }
    if (!ALL_CATS.some(x => x.id === c)) { problems.push("ALL_CAT_OVERRIDE: unbekannte Kategorie „" + c + "“ bei „" + p.listName + "“"); continue; }
    p.allCat = c;
    const it = apiCache.get(p.siteId);
    p.allName = it ? allNameOf(p.listName, it) : p.listName;
    const issues = U.checkItem(p.perServing);
    if (issues.length) anomalies.push({ name: p.listName, issues });
    if (p.kj != null && Math.abs(p.kj / 4.184 - p.perServing.kcal) > Math.max(5, p.perServing.kcal * 0.03)) anomalies.push({ name: p.listName, issues: ["kcal " + p.perServing.kcal + " ≠ " + p.kj + " kJ (= " + U.round(p.kj / 4.184, 1) + " kcal)"] });
    if (BLOCKED.includes(p.listName)) {
      if (!issues.length) problems.push("BLOCKED: die Werte von „" + p.listName + "“ passen jetzt zusammen — Sperre prüfen (Eintrag streichen?)");
      else p.blocked = "Werte passen nicht zusammen: " + issues.join("; ") + " (gesperrt, User 06.12.2026)";
    }
  }
  for (const n of BLOCKED) if (!products.some(p => p.listName === n)) problems.push("BLOCKED: „" + n + "“ steht nicht mehr auf der Website — Eintrag streichen");
  const unblocked = products.filter(p => !p.blocked && U.checkItem(p.perServing).length).map(p => p.listName);
  for (const n of Object.keys(ALL_CAT_OVERRIDE)) if (!products.some(p => p.listName === n)) problems.push("ALL_CAT_OVERRIDE: „" + n + "“ steht nicht mehr auf der Website — Eintrag streichen");
  const dupIds = products.map(p => p.siteId).filter((id, i, a) => a.indexOf(id) !== i);
  if (dupIds.length) problems.push("Website: Nummer(n) " + [...new Set(dupIds)].join(", ") + " für mehrere Produkte");

  // ── Anzeige-Kontrolle: jede Produktseite im Browser abgelesen (data/mcdonalds-anzeige.json) = Schnittstelle unter der Nummer der Seite ──
  display.sort((a, b) => (a[0] < b[0] ? -1 : a[0] > b[0] ? 1 : 0));
  const displayControl = { pages: display.length, values: display.reduce((a, d) => a + d[2].filter(v => v != null).length + d[3].filter(v => v != null).length, 0) };
  if (!fs.existsSync(CONTROL)) problems.push("Anzeige-Kontrolle: data/mcdonalds-anzeige.json fehlt — alle Produktseiten im Browser ablesen (node mcdonalds-capture.js)");
  else {
    const ctl = U.readJSON(CONTROL), byPath = new Map(ctl.pages.map(p => [p[0], p]));
    if (controlHash(ctl.pages) !== ctl.sha256) problems.push("Anzeige-Kontrolle: Prüfsumme von data/mcdonalds-anzeige.json passt nicht (Datei von Hand geändert?)");
    const never = [], diff = [];
    for (const d of display) {
      const c = byPath.get(d[0]);
      if (!c) { never.push(d[0]); continue; }
      if (JSON.stringify(c) !== JSON.stringify(d)) diff.push(d[0] + ": Anzeige " + JSON.stringify(c.slice(1)) + " ≠ Schnittstelle " + JSON.stringify(d.slice(1)));
    }
    if (never.length) problems.push("Anzeige-Kontrolle: " + never.length + " Produktseite(n) nie im Browser abgelesen (node mcdonalds-capture.js): " + never.slice(0, 8).join(", ") + (never.length > 8 ? " …" : ""));
    if (diff.length) problems.push("Anzeige-Kontrolle: " + diff.length + " Seite(n) zeigen andere Werte als beim Ablesen am " + ctl.readAt + " (neu ablesen):\n    " + diff.slice(0, 10).join("\n    "));
    Object.assign(displayControl, { readAt: ctl.readAt, checked: display.length - never.length, notOnSiteAnymore: ctl.pages.filter(p => !display.some(d => d[0] === p[0])).length });
  }

  // ── Wolt: Menü An der Hauptwache ──
  const assort = await get(WOLT_API(PRIMARY), WOLT_HEADERS, true);
  const byItem = Object.fromEntries((assort.items || []).map(i => [i.id, i]));
  const byOpt = Object.fromEntries((assort.options || []).map(o => [o.id, o]));
  const missingItems = [...new Set((assort.categories || []).flatMap(c => c.item_ids || []))].filter(id => !byItem[id]);
  if (missingItems.length) problems.push("Wolt: " + missingItems.length + " Kategorie-Artikel ohne Daten (Client-Header prüfen)");
  for (const dc of WOLT_DUP_SKIPPED) {
    const cat = (assort.categories || []).find(c => normName(c.name) === dc);
    if (!cat) continue;
    const elsewhere = new Set((assort.categories || []).filter(c => c !== cat).flatMap(c => c.item_ids || []));
    const only = (cat.item_ids || []).filter(id => !elsewhere.has(id)).map(id => normName((byItem[id] || {}).name || id));
    if (only.length) problems.push("Wolt: „" + only.join("“, „") + "“ nur unter „" + dc + "“ (übersprungen) — in WOLT_CATEGORIES aufnehmen oder begründen");
  }
  const siteByKey = new Map();
  for (const pr of products) for (const nm of [pr.listName, pr.name, pr.marketingName]) if (nm) { const k = matchKey(nm); if (!siteByKey.has(k)) siteByKey.set(k, pr); }
  const items = [], skipped = [], noData = [], seen = new Map(), amountDiffs = [];
  const unknownCats = [], woltNames = new Set();
  // Haupt-Kategorien zuerst, Duplikat-Kategorien (McSmart, Veggie) danach nur zur Kontrolle
  const dupRank = c => (WOLT_CATEGORIES[normName(c.name)] || {}).dupOnly ? 1 : 0;
  const cats = [...(assort.categories || [])].sort((x, y) => dupRank(x) - dupRank(y));
  for (const c of cats) {
    const cname = normName(c.name);
    const def = WOLT_CATEGORIES[cname];
    if (!def) { if (!SKIPPED_WOLT_CATEGORIES[cname]) unknownCats.push(cname); continue; }
    for (const id of c.item_ids || []) {
      const it = byItem[id];
      if (!it) continue;
      const name = normName(it.name);
      woltNames.add(name);
      const skip = WOLT_SKIP.find(([re]) => re.test(name));
      if (skip) { if (!skipped.some(s => s.startsWith(name + " "))) skipped.push(name + " (" + U.round(it.price / 100, 2) + " €) — " + skip[1]); continue; }
      const key = matchKey(WOLT_TO_SITE[name] || name);
      if (seen.has(key)) { const prv = seen.get(key); if (prv.price !== U.round(it.price / 100, 2)) problems.push("Wolt: „" + name + "“ mit zwei Preisen (" + prv.price + " / " + U.round(it.price / 100, 2) + " €)"); continue; }
      if (def.dupOnly) { problems.push("Wolt: „" + name + "“ steht nur in der Duplikat-Kategorie „" + cname + "“"); continue; }
      const pr = siteByKey.get(key);
      if (!pr) { noData.push(name + " (" + U.round(it.price / 100, 2) + " €) — kein Produkt mit Nährwerten auf mcdonalds.com/de"); seen.set(key, { price: U.round(it.price / 100, 2) }); continue; }
      // Pflicht-Auswahlen mit „Ohne …“ (Saucen der Nuggets, Dressing der Salate, Zutaten des McFlurry) → Hinweis für den Order Guide
      const required = [];
      let blocked = null;
      for (const ref of it.options || []) {
        const g = byOpt[ref.option_id] || {}, cfg = (ref.multi_choice_config && ref.multi_choice_config.total_range) || {};
        if (!(cfg.min >= 1)) continue;
        const none = (g.values || []).find(v => /^Ohne /.test(normName(v.name)));
        if (!none) { blocked = "Pflicht-Auswahl „" + normName(ref.name) + "“ ohne „Ohne …“-Option"; break; }
        required.push({ group: normName(ref.name), none: normName(none.name) });
      }
      if (blocked) { skipped.push(name + " (" + U.round(it.price / 100, 2) + " €) — " + blocked); seen.set(key, { price: U.round(it.price / 100, 2) }); continue; }
      const entry = { name, siteName: pr.listName, siteId: pr.siteId, cat: def.id, price: U.round(it.price / 100, 2), required, sauce: def.id === "beilagen" && SAUCE_RE.test(name) };
      items.push(entry);
      seen.set(key, entry);
      const aw = amounts(name), as = amounts(pr.listName);
      if (aw && as && aw !== as) amountDiffs.push({ wolt: name, site: pr.listName, servingG: pr.servingG });
    }
  }
  if (unknownCats.length) problems.push("Wolt: unbekannte Kategorie(n) " + unknownCats.map(c => "„" + c + "“").join(", ") + " (WOLT_CATEGORIES oder SKIPPED_WOLT_CATEGORIES ergänzen)");
  for (const [w, sname] of Object.entries(WOLT_TO_SITE)) {
    if (!woltNames.has(w)) problems.push("WOLT_TO_SITE: Wolt führt „" + w + "“ nicht mehr — Eintrag streichen");
    else if (!products.some(p => p.listName === sname)) problems.push("WOLT_TO_SITE: Website-Produkt „" + sname + "“ fehlt");
  }
  for (const d of dbOnly) if (!items.some(i => i.siteId === d.apiId)) problems.push("DB_ONLY: „" + d.name + "“ ist nicht mehr bei Wolt — Eintrag prüfen (nur Datenbank, nicht auf der Website)");
  const onWolt = new Set(items.map(i => i.siteId));
  const notOnWolt = products.filter(p => !onWolt.has(p.siteId)).map(p => p.listName);
  const herb = p => p.listName + ": " + (p.ingredients.match(/[^.,:;]*(koriander|minze)[^.,:;]*/i) || [""])[0].trim();
  const dislikes = products.filter(p => onWolt.has(p.siteId) && /koriander|minze/i.test(p.ingredients)).map(herb);
  const dislikesAll = products.filter(p => /koriander|minze/i.test(p.ingredients)).map(herb);
  const shellfish = products.filter(p => p.shellfish).map(p => p.listName);

  const out = {
    _meta: {
      restaurant: "McDonald's", fetchedAt,
      sources: {
        nutrition: { site: OVERVIEW, api: ITEM_API("{id}"), categories: SITE_CATEGORIES, skippedCategories: SKIPPED_SITE_CATEGORIES, overviewCategories: linked },
        wolt: { venue: PRIMARY, page: WOLT_PAGE(PRIMARY), api: WOLT_API(PRIMARY), categories: Object.keys(WOLT_CATEGORIES), skippedCategories: SKIPPED_WOLT_CATEGORIES },
      },
      basis: "Offizielle Werte je Portion (Produkt) von mcdonalds.com/de. Tab „McDonald's (Wolt)“: Wolt-Namen und -Preise der Filiale An der Hauptwache; Produkte mit Pflicht-Auswahl bei Wolt (Nuggets, Boxen, Curly Fries, Salate, McFlurry Mix & Match …) ohne die inklusive Sauce/Dressing/Zutat (Order Guide: „Ohne …“). Tab „McDonald's (all products)“: alle Produkte der Website, Werte wie auf der Produktseite, keine Preise (die Website nennt keine).",
      decisions: [
        "User 16.09.2026: McDonald's als Tracker, Produkte und Nährwerte von mcdonalds.com/de; Frühstück und Getränke ignorieren (Wolt-Tab)",
        "User 16.09.2026: „Must include“ — ein oder mehrere Produkte, die jede vorgeschlagene Bestellung enthält",
        "User 16.09.2026: Plattform Wolt, Filiale McDonald's An der Hauptwache (Namen, Verfügbarkeit, Preise)",
        "User 06.12.2026: komplett aktualisieren — neue Produkte rein, nicht mehr angebotene raus, alle Nährwerte neu prüfen (Änderungsbericht _meta.lastChanges)",
        "User 06.12.2026: zusätzlich ein Tab mit allen Produkten von McDonald's, unabhängig von Wolt, mit „Build my order“; die Nährwerte aller Produkte zu 100 % nachschauen (jede Produktseite im Browser abgelesen: data/mcdonalds-anzeige.json)",
        "06.12.2026: Produktseiten mit falscher Produktnummer (Big Rösti Alpenwinter, Big Rösti No Bacon zeigen die Werte des McCrispy® Truffle Style) → die eigenen Einträge derselben Schnittstelle (SITE_ID_FIX, _meta.idFixes); dem User genannt",
        "06.12.2026: McShaker® Fries Cheesy Style steht nicht auf der Website, aber in McDonald's Nährwert-Datenbank (DB_ONLY, _meta.dbOnly); dem User genannt",
        "06.12.2026: Mengenangabe Wolt ≠ Website (Balsamico Dressing: Wolt 30ml, Website 25 ml) → Werte der Website (_meta.amountDiffs); dem User genannt",
        "User 06.12.2026: Produkte mit unstimmigen offiziellen Werten gesperrt wie bei Lorys, beets&roots, Chidoba und Block House (BLOCKED, _meta.blocked): " + BLOCKED.join(", ") + " — nur kJ ≠ kcal sperrt nicht",
      ],
      mapping: Object.fromEntries(items.filter(i => i.name !== i.siteName).map(i => [i.name, i.siteName])),
      idFixes, nameDiffs, dbOnly, amountDiffs, displayControl,
      allCats: ALL_CATS.map(c => ({ id: c.id, name: c.name, on: c.on, drink: !!c.drink, site: c.site })), allCatOverride: [...usedOverride],
      skipped, noData, notOnWolt, anomalies,
      blocked: products.filter(p => p.blocked).map(p => ({ name: p.listName, why: p.blocked, onWolt: onWolt.has(p.siteId) })),
      shellfish: shellfish.length ? shellfish : "kein Produkt mit Krebs- oder Weichtieren laut Allergenangabe (Fisch = erlaubt)",
      dislikes: dislikes.length ? dislikes : "kein Produkt des Wolt-Tabs mit Koriander oder Minze in der Zutatenliste",
      dislikesAll: dislikesAll.length ? dislikesAll : "kein Produkt mit Koriander oder Minze in der Zutatenliste",
    },
    products,
    wolt: { venue: PRIMARY, page: WOLT_PAGE(PRIMARY), cats: Object.values(WOLT_CATEGORIES).filter(c => c.id).map(c => ({ id: c.id, name: Object.keys(WOLT_CATEGORIES).find(k => WOLT_CATEGORIES[k] === c), on: c.on })), items },
  };

  // ── Änderungsbericht (vor der Problem-Prüfung, damit er auch bei einem Abbruch erscheint) ──
  const lastChanges = prev ? changeReport(prev, out) : null;
  out._meta.lastChanges = lastChanges;
  out._meta.changes = ((prev && prev._meta.changes) || []).concat(lastChanges && !reportEmpty(lastChanges) ? [{ date: day, ...lastChanges }] : []);
  const L = (t, a) => { if (a && a.length) console.log("  " + t + " (" + a.length + "):\n    " + a.join("\n    ")); };
  if (lastChanges) {
    console.log("\n── Änderungen seit " + lastChanges.since.slice(0, 10) + " ──" + (reportEmpty(lastChanges) ? " keine" : ""));
    L("Website neu", lastChanges.site.added); L("Website erstmals gelesen (Kategorie bisher nicht gelesen)", lastChanges.site.firstRead);
    L("Website gestrichen", lastChanges.site.removed); L("Website umbenannt", lastChanges.site.renamed);
    L("Geänderte Werte je Portion", lastChanges.site.values.map(v => v.name + (v.onWolt ? " [Wolt]" : "") + ": " + Object.entries(v.changes).map(([k, [a, b]]) => k + " " + a + " → " + b).join(", ")));
    L("Geänderte Portionsgröße", lastChanges.site.serving.map(s => s.name + ": " + s.from + " → " + s.to + " g"));
    L("Geänderte Allergene", lastChanges.site.allergens); L("Geänderte Zutaten", lastChanges.site.ingredients);
    L("Neu bei Wolt", lastChanges.wolt.added); L("Nicht mehr bei Wolt", lastChanges.wolt.removed); L("Bei Wolt umbenannt", lastChanges.wolt.renamed); L("Preise", lastChanges.wolt.prices);
    L("Kategorie", lastChanges.wolt.cats); L("Pflicht-Auswahlen", lastChanges.wolt.orderNotes); L("Zuordnung", lastChanges.wolt.mapping);
    L("Neu ohne Werte", lastChanges.wolt.noDataAdded); L("Nicht mehr ohne Werte", lastChanges.wolt.noDataRemoved);
  }

  if (problems.length) { console.error("\nPROBLEME — raw.json wird NICHT geschrieben:\n  " + problems.join("\n  ")); process.exit(1); }
  fs.writeFileSync(OUT, JSON.stringify(out, null, 2) + "\n", "utf8");
  console.log("\n" + products.length + " Produkte mit Nährwerten (" + display.length + " Produktseiten" + (dbOnly.length ? ", " + dbOnly.length + " nur Datenbank" : "") + "), " + items.length + " Wolt-Produkte im Tracker → " + path.relative(__dirname, OUT));
  console.log("Anzeige-Kontrolle: " + displayControl.checked + " von " + displayControl.pages + " Seiten = Ablesung vom " + displayControl.readAt + " (" + displayControl.values + " Werte)");
  for (const c of out.wolt.cats) console.log("  Wolt · " + c.name + (c.on ? "" : " (aus)") + ": " + items.filter(i => i.cat === c.id).map(i => i.name + " " + i.price + " €" + (i.required.length ? " [" + i.required.map(r => r.none).join("/") + "]" : "")).join(" · "));
  for (const c of ALL_CATS) console.log("  Alle · " + c.name + ": " + products.filter(p => p.allCat === c.id).length);
  console.log("Zuordnung abweichend: " + Object.entries(out._meta.mapping).map(([w, s]) => w + " = " + s).join(" · "));
  console.log("Falsche Produktnummer korrigiert: " + (idFixes.map(f => f.name + " (Seite " + f.pageId + " = " + f.pageShows + " → " + f.apiId + ")").join(" · ") || "–"));
  console.log("Nur in der Datenbank: " + (dbOnly.map(d => d.name + " (" + d.apiId + ")").join(" · ") || "–"));
  console.log("Name in der Schnittstelle anders: " + (nameDiffs.map(d => d.name + " = " + d.api).join(" · ") || "–"));
  console.log("Mengenangabe Wolt ≠ Website: " + (amountDiffs.map(d => d.wolt + " / " + d.site + " (" + d.servingG + " g)").join(" · ") || "–"));
  console.log("Ohne Nährwerte: " + (noData.join(" · ") || "–"));
  console.log("Weggelassen: " + skipped.join(" · "));
  console.log("Nicht bei Wolt: " + notOnWolt.length + " Produkte");
  console.log("Schalentier: " + (Array.isArray(out._meta.shellfish) ? out._meta.shellfish.join(", ") : out._meta.shellfish));
  console.log("Koriander/Minze (alle Produkte): " + (Array.isArray(out._meta.dislikesAll) ? out._meta.dislikesAll.join(" · ") : out._meta.dislikesAll));
  console.log("Auffälligkeiten (" + anomalies.length + "):\n  " + anomalies.map(a => a.name + ": " + a.issues.join("; ")).join("\n  "));
  console.log("Gesperrt (nicht im Tracker): " + (out._meta.blocked.map(b => b.name + (b.onWolt ? " [Wolt]" : "")).join(" · ") || "–"));
  if (unblocked.length) console.log("ACHTUNG — unstimmige Werte ohne Sperre (dem User nennen; BLOCKED ergänzen?): " + unblocked.join(" · "));
}
if (require.main === module) main().catch(e => { console.error("FEHLER: " + e.stack); process.exit(1); });
module.exports = { SITE, CONTROL, SITE_CATEGORIES, matchKey, amounts, sameProduct, changeReport, reportEmpty, noDataName, readSite, apiItem, displayRecord, controlHash, sitePath, allCatOf, allNameOf, ALL_CATS, BLOCKED };

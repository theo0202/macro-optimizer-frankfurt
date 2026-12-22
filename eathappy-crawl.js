// Holt das ganze Eat-Happy-Sortiment (eathappy.de/produkte) → data/eathappy-raw.json: node eathappy-crawl.js
// User 22.12.2026: „Baue bei Eat Happy jetzt alle Produkte ein, die es auf der Website gibt. Wirklich alle. Nur die nicht, die konkret Garnelen enthalten
// („Spuren von“ ist okay) … Nicht mehr nur auf Edeka Graf Filiale bezogen. Allgemein.“ (bis dahin: die 7 Boxen, die der User am 24.09.2026 verlinkt hatte).
// Am selben Tag, auf die Rückfrage zu den Boxen, deren Krebstiere vom Surimi kommen: „Surimi ist okay, ist ja Weißfisch“ → drin, mit Hinweis; und
// „ich will wie für alle anderen Restaurants einen eigenen Reiter für Eat Happy, hat nichts mehr mit Edeka Graf zu tun!“ → eigener Tab.
// Quellen, alle maschinenlesbar auf eathappy.de:
//   · Produktliste = genau das, was der Knopf „Mehr Produkte laden“ holt: POST /wp-admin/admin-ajax.php (action=ajax_filter_products, current_page) — je Karte
//     Name, Link, Kategorien und Eigenschaften (Klassen product_cat-…/product_tag-…), ausverkauft (outofstock), „nur erhältlich bis TT.MM.JJJJ“ und
//     „nur an ausgewählten Standorten verfügbar“; dazu der Preis je Produkt (dataLayer). Kontrolle: dieselben Produkte wie in der product-sitemap.xml
//   · Produktseite: Name, Beschreibung, Gewicht, Grundpreis, Nährwerte **je 100 g** (ganzer Boxinhalt inkl. Saucen), Allergene, Spurenhinweise, Einzelstücke
// robots.txt (22.12.2026): admin-ajax.php ausdrücklich erlaubt, Produktseiten nicht gesperrt, kein Crawl-delay → trotzdem 1 s Abstand (ein Lauf ≈ 8 Minuten).
// Kuratierung steht in den Tabellen unten (CATS, CAT_ORDER, CORRECTED, SUSPECT, SIDE_ONLY). Abbruch (raw.json wird nicht geschrieben) bei fehlenden oder unlesbaren
// Werten, Produkt ohne Kategorie, Liste ≠ Sitemap, unstimmigen kcal ohne Eintrag in CORRECTED, auffälligem Salz ohne Eintrag in SUSPECT.
// Entwicklung: EATHAPPY_CACHE=<Ordner> speichert/liest die Antworten (nicht für den echten Lauf).
"use strict";
const fs = require("fs");
const path = require("path");
const crypto = require("crypto");
const U = require("./update-lib.js");

const OUT = path.join(__dirname, "data", "eathappy-raw.json");
const SITE = "https://www.eathappy.de";
const LIST = SITE + "/produkte/";
const AJAX = SITE + "/wp-admin/admin-ajax.php";
const SITEMAP = SITE + "/product-sitemap.xml";
const DELAY_MS = 1000;

// Kategorien im Tracker (Reihenfolge = Reihenfolge der Chips, on = Startwert). Desserts starten aus wie bei McDonald's (die übrigen Restaurants mit
// Desserts blenden sie über „No desserts“ aus)
const CATS = [
  { id: "eh_bowls", name: "Bowls", on: true },
  { id: "eh_boxes", name: "Mixed boxes", on: true },
  { id: "eh_california", name: "California & futo rolls", on: true },
  { id: "eh_maki", name: "Maki, nigiri & sashimi", on: true },
  { id: "eh_snacks", name: "Wraps & snacks", on: true },
  { id: "eh_desserts", name: "Desserts", on: false },
  { id: "eh_platters", name: "Platters", on: true },
];
// Kategorien der Website → Tracker. Ein Produkt steht auf der Website in mehreren Kategorien; die erste passende Zeile gilt: Platten vor allem anderen,
// „Maki Mix …“ und „Happy California … Mix“ stehen bei ihren Rollen, nur gemischte Boxen bei „Mixed boxes“. Reine Sammel-Kategorien (Lunchsnacks,
// Matchday Food, Movie Night Essentials, Sushi, Street Food, …-offers, eh) entscheiden nichts
const CAT_ORDER = [
  ["sushi-platten", "eh_platters"], ["bowls", "eh_bowls"], ["wraps", "eh_snacks"], ["snacks", "eh_snacks"], ["dessert", "eh_desserts"],
  ["sashimi", "eh_maki"], ["nigiri", "eh_maki"], ["maki-rolls", "eh_maki"], ["california-rolls", "eh_california"], ["futo-rolls", "eh_california"],
  ["mixed-boxen", "eh_boxes"],
];
const COLLECTIONS = new Set(["lunchsnacks", "matchday-food", "movie-night-essentials", "sushi", "street-food", "eh", "sushi-platten-offers", "streetfood-offers"]);

// kcal der Website, die sicher falsch sind: sie passen weder zu den eigenen kJ noch zu den Makros, kJ und Makros passen aber zusammen → im Tracker
// kcal = kJ ÷ 4,184 (wie beim Huftsteak von Block House, User 08.12.2026). Schlüssel = Name auf der Website, `site`/`kj` = gedruckte Werte beim Einbau;
// nennt die Website andere, bricht der Crawl ab → Eintrag prüfen bzw. streichen. `note` = Satz für die App
const CORRECTED = {
  "Rainbow Mango": { kcal: 184, kj: 620,
    note: "eathappy.de prints 184 kcal per 100 g, but its own 620 kJ and the macros give 148 — counted with 148 kcal",
    why: "184 kcal je 100 g passen weder zu den eigenen 620 kJ (= 148,2 kcal) noch zu 4·21 + 4·4,9 + 9·4,7 = 145,9; die deutsche und die englische Seite nennen dieselben Zahlen" },
};
// Offensichtlich zu hohe Salz-Angaben ohne zweite offizielle Zahl → unverändert übernommen, in der App mit ⚠ (Salz zählt nur mit einem Salz-Ziel)
const SALT_MAX = 3;   // g je 100 g — darüber muss das Produkt hier stehen (Kimchi 2,6 und Sashimi 2,5 sind die höchsten plausiblen Werte)
const SUSPECT = {
  "California Teriyaki Crunch": { salt: 5,
    note: "the salt figure on eathappy.de (5 g per 100 g) looks far too high",
    why: "5 g Salz je 100 g = 11,1 g je Box; die Happy-California-Teriyaki-Box besteht zu einem Drittel aus diesen Rollen und nennt nur 1,87 g je 100 g — mit 5 g wären es mindestens 2,8 g" },
  "Donburi Yakitori Hühnchen": { salt: 4.6,
    note: "the salt figure on eathappy.de (4.6 g per 100 g) looks far too high",
    why: "4,6 g Salz je 100 g = 18,3 g je Bowl; die Poké Bowl Hühnchen Karotte mit derselben Teriyaki-Sauce (28 ml) nennt 1,5 g, die Yakitori-Spieße allein 2,5 g" },
};

// Reine Würz-Beilage: zählt wie jedes Produkt, der Optimizer schlägt sie aber nie von selbst vor (100 g eingelegter Ingwer mit 6 kcal wären sonst ein
// beliebter Lückenfüller) — wie das Würzgemüse im Knuspr-Tab
const SIDE_ONLY = new Set(["Ingwer"]);

// Regeln und Entscheidungen des Users (landen in _meta)
const RULES = [
  "alle Produkte der Website, unabhängig davon, was eine einzelne Theke führt; Namen exakt wie auf eathappy.de (siteName; name = mit „Eat Happy“ davor — daraus entsteht die id, und so heißen die Boxen in den Pre-selected meals)",
  "Preis = Shop-Preis der Produktliste ohne gewählten Standort (laut Eat Happy je Abholort ggf. anders); der Grundpreis der Produktseite hängt teils hinterher (priceDiffs)",
  "nicht im Tracker: was laut Allergenliste Krebs- oder Weichtiere enthält (Allergie des Users) — „Kann Spuren enthalten“ zählt nicht; Ausnahme: kommen die Krebstiere nur vom Surimi, ist das Produkt mit Hinweis drin (User 22.12.2026)",
];
const DECISIONS = [
  "User 24.09.2026: Eat Happy (Sushi-/Bowl-Theke im Markt) mit Schalter „No Eat Happy“ (Default AN) im Edeka-Tab; Standardgewicht von eathappy.de, im Tracker änderbar (das Gewicht schwankt täglich, wie Sushi Daily im London-Tool) — zuerst die 7 verlinkten Boxen",
  "User 22.12.2026: „Baue bei eat happy jetzt alle Produkte ein die es auf der Website gibt. Wirklich alle. Nur die nicht die konkret Garnelen enthalten („Spuren von“ ist okay) … Nicht mehr nur auf Edeka Graf Filiale … bezogen. allgemein.“ → das ganze Sortiment, eigener Datensatz (bis dahin Teil von data/edeka-raw.json); „die gramm zahl sollte wie immer anpassbar sein“",
  "User 22.12.2026 (auf die Rückfrage zu den Produkten, die „Krebstiere“, aber keine Garnele nennen): „Surimi ist okay, ist ja Weißfisch“ → die Produkte mit Surimi sind im Tracker, jedes mit dem Hinweis auf die Krebstiere seiner Allergenliste (dem User genannt: Surimi enthält oft Krebsextrakt). Garnele bleibt draußen, ebenso Krebstiere ohne erkennbare Quelle (Feel Good Box Lachs)",
  "User 22.12.2026 (das Sortiment stand bis dahin als eigene Gruppe im Edeka-Tab): „Nein ich will wie für alle anderen Restaurants einen eigenen Reiter für Eat Happy, hat nichts mehr mit Edeka Graf zu tun!“ → eigener Tab „Eat Happy (In-Store)“; aus dem Edeka-Tab ganz raus (Kategorien, Schalter „No Eat Happy“, Suche, Warenkorb, Ask Claude)",
];

// Schalentiere (Allergie des Users, 13.09.2026): die Allergenliste sagt „Krebstiere“/„Weichtiere“ oder Name, Beschreibung bzw. Einzelstücke sagen es.
// „Kann Spuren enthalten“ zählt nicht. Der Grund steht je Produkt in `shellfishWhy`.
// Ausnahme Surimi (User 22.12.2026: „Surimi ist okay, ist ja Weißfisch“): kommen die Krebstiere der Allergenliste vom Surimi, ist das Produkt im Tracker und
// trägt `surimi` → Hinweis in der App. Surimi ist Fischeiweiß, bekommt aber oft Krebsextrakt für Geschmack oder Farbe (UA-BW, Laborinfo „Surimi – nur ein
// Imitat?“) — wohl deshalb nennt Eat Happy bei jedem Produkt mit Surimi „Krebstiere“ als enthalten (deutsche und englische Seite). Mit Garnele, einem anderen
// Schalentier oder Weichtieren daneben bleibt ein Produkt draußen
const SHELLFISH_ALLERGEN_RE = /krebstier|weichtier/i;
const SHRIMP_RE = /garnele|\bebi\b|shrimp|prawn|scampi|gambas/i;
const SURIMI_RE = /surimi|krebs(?:fleisch)?-?imitat/i;
const SHELLFISH_RE = /garnele|\bebi\b|shrimp|scampi|gambas|prawn|krabbe|\bcrab|krebs(?!(?:fleisch)?-?imitat)|hummer|lobster|langust|muschel|mussel|auster(?!npilz|nseitling)|oyster(?! mushroom)|scallop|tintenfisch|calamar|squid|sepia|oktopus|octopus|pulpo|meeresfr/i;
const FISH_ALLERGEN_RE = /\bFische?\b/i;
const FISH_TEXT_RE = /lachs|salmon|thunfisch|\btuna\b|masago|capelin/i;
const TUNA_RE = /thunfisch|\btuna\b/i;
const HERB_RE = /koriander|cilantro|minze|\bmint\b/i;

const UA = { "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0 Safari/537.36", "Accept-Language": "de-DE" };
const CACHE = process.env.EATHAPPY_CACHE || null;
const sleep = ms => new Promise(r => setTimeout(r, ms));
let lastHit = 0;
// Abruf mit 1 s Abstand, Netzwerkfehler bis zu dreimal wiederholt; form = Felder eines POST (Produktliste)
async function get(url, form) {
  const body = form ? new URLSearchParams(form).toString() : null;
  const file = CACHE && path.join(CACHE, crypto.createHash("sha1").update(url + (body ? " " + body : "")).digest("hex") + ".html");
  if (file && fs.existsSync(file)) return fs.readFileSync(file, "utf8");
  let err;
  for (let a = 0; a < 3; a++) {
    const wait = lastHit + DELAY_MS - Date.now(); if (wait > 0) await sleep(wait);
    lastHit = Date.now();
    let r;
    try {
      r = await fetch(url, body
        ? { method: "POST", body, headers: { ...UA, "Content-Type": "application/x-www-form-urlencoded; charset=UTF-8", "X-Requested-With": "XMLHttpRequest", Referer: LIST } }
        : { headers: { ...UA, Accept: "text/html,*/*;q=0.8" } });
      if (r.ok) {
        const t = await r.text();
        if (file) { fs.mkdirSync(CACHE, { recursive: true }); fs.writeFileSync(file, t, "utf8"); }
        return t;
      }
    } catch (e) { err = e; await sleep(2000 * (a + 1)); continue; }
    throw new Error("HTTP " + r.status + " für " + url);
  }
  throw err;
}

const ENT = { nbsp: " ", amp: "&", quot: "\"", apos: "'", lt: "<", gt: ">", szlig: "ß", auml: "ä", ouml: "ö", uuml: "ü", Auml: "Ä", Ouml: "Ö", Uuml: "Ü", eacute: "é", euro: "€", deg: "°", ndash: "–", mdash: "—" };
const decode = s => String(s).replace(/&#x([0-9a-f]+);/gi, (_, x) => String.fromCharCode(parseInt(x, 16))).replace(/&#(\d+);/g, (_, d) => String.fromCharCode(+d))
  .replace(/&([a-zA-Z]+);/g, (m, n) => (ENT[n] !== undefined ? ENT[n] : m));
// Text eines HTML-Stücks: Tags weg, Entities aufgelöst, Leerraum zusammengefasst (Breite-null-Zeichen weg)
const text = s => decode(String(s).replace(/<script[\s\S]*?<\/script>/g, " ").replace(/<style[\s\S]*?<\/style>/g, " ").replace(/<[^>]*>/g, " "))
  .replace(/[​‌‍﻿]/g, "").replace(/[\s ]+/g, " ").trim();

// dataLayer der Seite: die E-Commerce-Einträge (Name, Artikelnummer, Preis) als Liste
function dataLayerItems(html) {
  const out = [];
  for (const m of html.matchAll(/ecommerce:\s*(\{"items":\[[\s\S]*?\]\})/g)) { try { out.push(...JSON.parse(m[1]).items); } catch (e) { /* anderer dataLayer-Eintrag */ } }
  return out.map(x => ({ name: decode(x.item_name || "").trim(), sku: x.item_id || null, price: Number(x.price) }));
}

// Eine Seite der Produktliste → Karten, Preise und die höchste Seitennummer
function parseList(html) {
  const cards = html.split("<!-- Product -->").slice(1).map(c => {
    const cls = (c.match(/<div class="([^"]*\bproduct type-product\b[^"]*)"/) || [])[1] || "";
    const link = c.match(/<a title="([^"]*)" href="([^"]+)"/) || [];
    const until = c.match(/nur erhältlich bis (\d{2})\.(\d{2})\.(\d{4})/);
    return { name: decode(link[1] || "").trim(), url: link[2] || null, siteCats: [...cls.matchAll(/product_cat-([a-z0-9-]+)/g)].map(m => m[1]),
      tags: [...cls.matchAll(/product_tag-([a-z0-9-]+)/g)].map(m => m[1]), outOfStock: /\boutofstock\b/.test(cls),
      limitedUntil: until ? until[3] + "-" + until[2] + "-" + until[1] : null, selectedStores: /nur an ausgewählten Standorten verfügbar/.test(c) };
  });
  return { cards, prices: dataLayerItems(html), pages: Math.max(1, ...[...html.matchAll(/data-page="(\d+)"/g)].map(m => +m[1])) };
}

// Produktseite. Die drei Reiter stehen als panel-Beschreibung, panel-Einzelstücke (nur bei Boxen) und panel-Nährstoffangaben im HTML
function parseProduct(html, url, problems) {
  const name = text((html.match(/<h1[^>]*>([\s\S]*?)<\/h1>/) || [])[1] || "");
  if (!name) { problems.push(url + ": kein Produktname"); return null; }
  const panel = id => {
    const i = html.indexOf("id=\"panel-" + id + "\"");
    if (i < 0) return null;
    const ends = [html.indexOf("<!-- Tab -->", i), html.indexOf("</article></section>", i)].filter(x => x > 0);
    return html.slice(html.indexOf(">", i) + 1, ends.length ? Math.min(...ends) : undefined);
  };
  const info = panel("Beschreibung"), nut = panel("Nährstoffangaben"), single = panel("Einzelstücke");
  if (!info || !nut) { problems.push(name + ": Reiter „Beschreibung“ oder „Nährwerte & Allergene“ fehlt"); return null; }
  const num = (s, what) => { try { return U.parseNum(s); } catch (e) { problems.push(name + ": " + what + " unlesbar („" + s + "“)"); return null; } };

  const it = text(info).replace(/^PRODUKTINFORMATIONEN\s*/, "");
  const gm = it.match(/Gewicht:\s*([\d.,]+)\s*(kg|g)\b/), pm = it.match(/Grundpreis:\s*([\d.,]+)\s*€\s*\/\s*kg/), sm = it.match(/Verzehrempfehlung:\s*(?:für\s*)?ca\.\s*(\d+(?:\s*[-–]\s*\d+)?)\s*Person/);
  if (!gm) problems.push(name + ": kein Gewicht");
  const g = gm ? num(gm[1], "Gewicht") * (gm[2] === "kg" ? 1000 : 1) : null;
  const after = pm ? it.slice(it.indexOf(pm[0]) + pm[0].length) : gm ? it.slice(it.indexOf(gm[0]) + gm[0].length) : "";

  const values = (nut.match(/<div class="values">([\s\S]*?)<div class="info">/) || [])[1] || "", v = text(values);
  if (!/je 100 g/.test(v)) problems.push(name + ": Bezugsgröße der Nährwerte ist nicht „je 100 g“");
  const em = v.match(/Energie[^\d]{0,16}([\d.,]+)\s*(?:kJ)?\s*[|/]\s*([\d.,]+)/);
  if (!em) problems.push(name + ": Energie unlesbar");
  const grab = re => { const m = v.match(re); return m ? num(m[1], re.source.slice(0, 20)) : null; };
  const L = "(?:\\s*\\[g\\])?:?\\s+([\\d.,]+)";
  const per100 = { kcal: em ? num(em[2], "kcal") : null, fat: grab(new RegExp("(?:^|\\s)Fett" + L)), sat: grab(new RegExp("gesättigte Fettsäuren" + L)),
    carbs: grab(new RegExp("Kohlenhydrate" + L)), sugars: grab(new RegExp("davon Zucker" + L)), fibre: grab(new RegExp("Ballaststoffe" + L)),
    protein: grab(new RegExp("(?:Eiweiß|Protein)" + L)), salt: grab(new RegExp("Salz" + L)) };
  for (const k of U.KEYS) if (k !== "fibre" && per100[k] == null) problems.push(name + ": Nährwert " + k + " fehlt");

  // „Eigenschaften: … Allergene und Zusatzstoffe: <Allergene> mit Konservierungsstoff … Spurenhinweise: Kann Spuren … Zu beachten: …“
  const inf = text((nut.match(/<div class="info">([\s\S]*)/) || [])[1] || "");
  const ai = inf.indexOf("Allergene und Zusatzstoffe:"), si = inf.indexOf("Spurenhinweise:"), zi = inf.indexOf("Zu beachten:");
  if (ai < 0 || si < ai || zi < si) { problems.push(name + ": Allergene/Spurenhinweise nicht lesbar"); return null; }
  const block = inf.slice(ai + "Allergene und Zusatzstoffe:".length, si).trim();
  const cut = block.search(/(?:^|\s)\*{0,2}mit\s+(?:Farbstoff|Konservierungs|Antioxidations|Süßungs|Zucker)/i);
  const allergens = (cut < 0 ? block : block.slice(0, cut)).replace(/^[—–-]\s*/, "").replace(/[\s.]+$/, "").trim() || null;
  const own = dataLayerItems(html).filter(x => x.name === name);
  const en = html.match(/hreflang="en[^"]*"[^>]*href="([^"]+)"/) || html.match(/href="([^"]+)"[^>]*hreflang="en[^"]*"/);
  return { name, url, g, pricePerKg: pm ? num(pm[1], "Grundpreis") : null, price: own.length ? own[0].price : null, sku: own.length ? own[0].sku : null,
    kj: em ? num(em[1], "kJ") : null, per100, serves: sm ? sm[1].replace(/\s*[-–]\s*/, "–") : null,
    description: it.split(/\s*(?:Verzehrempfehlung:|Gewicht:)/)[0].trim(), instructions: after.replace(/^[\s*]+/, "").replace(/\s*\*\s*Preis kann je nach Abholort variieren\.?\s*$/, "").trim() || null,
    pieces: single ? [...single.matchAll(/<span class="title">([\s\S]*?)<\/span>/g)].map(m => text(m[1])).filter(Boolean) : [],
    properties: ai > 0 ? inf.slice(0, ai).replace(/^Eigenschaften:\s*/, "").trim() || null : null,
    allergens, additives: cut < 0 ? null : block.slice(cut).trim() || null, traces: inf.slice(si + "Spurenhinweise:".length, zi).trim() || null, enUrl: en ? en[1] : null };
}

// Schalentier-Befund: null (keins) oder der Grund. shrimp = nennt Garnele/Ebi · surimi = nur das Surimi erklärt die „Krebstiere“ der Allergenliste (im Tracker
// mit Hinweis) · allergen = Krebstiere ohne erkennbare Quelle, Weichtiere oder ein anderes Schalentier. Surimi ohne „Krebstiere“ in der Liste ist einfach Fisch
function shellfishOf(p) {
  const t = [p.name, p.description || "", ...(p.pieces || [])].join(" "), list = p.allergens || "";
  if (SHRIMP_RE.test(t)) return "shrimp";
  if (SHELLFISH_RE.test(t) || /weichtier/i.test(list)) return "allergen";
  return !SHELLFISH_ALLERGEN_RE.test(list) ? null : SURIMI_RE.test(t) ? "surimi" : "allergen";
}
// derselbe Befund als Satz für den Änderungsbericht
const shellfishText = x => (x.shellfish ? "Schalentier (" + x.shellfishWhy + "), nicht im Tracker" : x.surimi ? "Surimi mit Krebstieren laut Allergenliste, im Tracker mit Hinweis" : "ohne Krebs-/Weichtiere");

// Änderungsbericht gegenüber dem letzten Lauf (Zuordnung über die Produktseite)
function changeReport(prev, items) {
  const out = [];
  if (!prev) return out;
  const old = new Map(prev.items.map(x => [x.url, x])), now = new Map(items.map(x => [x.url, x]));
  for (const x of items) {
    const o = old.get(x.url);
    if (!o) { out.push("neu: " + x.siteName + " (" + x.packG + " g, " + x.price.toFixed(2) + " €)" + (x.shellfish ? " — Schalentier, nicht im Tracker" : "")); continue; }
    if (o.siteName !== x.siteName) out.push("umbenannt: „" + o.siteName + "“ → „" + x.siteName + "“ (neue id)");
    if (o.price !== x.price) out.push(x.siteName + ": Preis " + o.price.toFixed(2) + " → " + x.price.toFixed(2) + " €");
    if (o.packG !== x.packG) out.push(x.siteName + ": Gewicht " + o.packG + " → " + x.packG + " g");
    const d = U.KEYS.filter(k => o.per100[k] !== x.per100[k]).map(k => k + " " + o.per100[k] + " → " + x.per100[k]);
    if (d.length) out.push(x.siteName + ": Werte je 100 g geändert — " + d.join(", "));
    if (shellfishText(o) !== shellfishText(x)) out.push(x.siteName + ": " + shellfishText(o) + " → " + shellfishText(x));
    if ((o.limitedUntil || null) !== (x.limitedUntil || null)) out.push(x.siteName + ": erhältlich bis " + (x.limitedUntil || "unbegrenzt"));
    if (!!o.unavailable !== !!x.unavailable) out.push(x.siteName + ": " + (x.unavailable ? "ausverkauft" : "wieder verfügbar"));
  }
  for (const o of prev.items) if (!now.has(o.url)) out.push("nicht mehr auf der Website: " + o.siteName);
  return out;
}

async function main() {
  const problems = [], infos = [], anomalies = [], priceDiffs = [], corrections = {}, suspicious = {};
  let prev = null; try { prev = U.readJSON(OUT); } catch (e) { /* erster Lauf */ }
  const fetchedAt = new Date().toISOString();

  // 1. Produktliste
  const cards = [], prices = new Map();
  let pages = 1;
  for (let page = 1; page <= pages; page++) {
    const l = parseList(await get(AJAX, { action: "ajax_filter_products", category: "", current_page: String(page), search: "", ehp_lm: "1" }));
    if (page === 1) pages = l.pages;
    else pages = Math.max(pages, l.pages);
    if (!l.cards.length) problems.push("Produktliste Seite " + page + ": keine Produkte");
    if (l.cards.length !== l.prices.length) problems.push("Produktliste Seite " + page + ": " + l.cards.length + " Karten, aber " + l.prices.length + " Preise");
    cards.push(...l.cards);
    for (const p of l.prices) prices.set(p.name, p);
  }
  for (const c of cards) if (!c.url || !c.name) problems.push("Produktliste: Karte ohne Name oder Link");
  const urls = [...new Set(cards.map(c => c.url))];
  if (urls.length !== cards.length) problems.push("Produktliste: Produkte doppelt (" + cards.length + " Karten, " + urls.length + " Links)");
  // Kontrolle: die Sitemap nennt dieselben Produkte
  const sm = await get(SITEMAP), smDe = [...sm.matchAll(/<loc>(https:\/\/www\.eathappy\.de\/produkte\/[^<]+)<\/loc>/g)].map(m => m[1]).filter(u => u !== LIST);
  const smEn = [...sm.matchAll(/<loc>(https:\/\/www\.eathappy\.de\/en\/products\/[^<]+)<\/loc>/g)].map(m => m[1]);
  for (const u of smDe) if (!urls.includes(u)) problems.push("In der Sitemap, aber nicht in der Produktliste: " + u);
  for (const u of urls) if (!smDe.includes(u)) problems.push("In der Produktliste, aber nicht in der Sitemap: " + u);

  // 2. Produktseiten
  const items = [], enUsed = new Set();
  for (const c of cards) {
    if (!c.url) continue;
    let p;
    try { p = parseProduct(await get(c.url), c.url, problems); } catch (e) { problems.push(c.url + ": " + e.message); continue; }
    if (!p) continue;
    if (p.enUrl) enUsed.add(p.enUrl);
    if (p.name !== c.name) problems.push("Name in der Liste („" + c.name + "“) ≠ Produktseite („" + p.name + "“)");
    const cat = (CAT_ORDER.find(([s]) => c.siteCats.includes(s)) || [])[1];
    if (!cat) problems.push(p.name + ": keine Tracker-Kategorie (" + c.siteCats.join(", ") + ") → CAT_ORDER ergänzen");
    for (const s of c.siteCats) if (!COLLECTIONS.has(s) && !CAT_ORDER.some(([x]) => x === s)) problems.push(p.name + ": unbekannte Website-Kategorie „" + s + "“ → CAT_ORDER oder COLLECTIONS ergänzen");

    // Preis = aktueller Shop-Preis (Produktliste); der Grundpreis auf der Produktseite hängt teils hinterher → Abweichung nur dokumentiert
    const lp = prices.get(c.name), price = lp ? lp.price : null;
    if (!(price > 0)) problems.push(p.name + ": kein Preis in der Produktliste");
    if (p.price != null && lp && Math.abs(p.price - lp.price) > 0.005) problems.push(p.name + ": Preis der Produktseite " + p.price + " ≠ Produktliste " + lp.price);
    if (p.pricePerKg == null) priceDiffs.push(p.name + ": die Produktseite nennt keinen Grundpreis → Shop-Preis " + (price || 0).toFixed(2) + " €");
    else if (p.g && Math.abs(U.round(p.pricePerKg * p.g / 1000, 2) - price) > 0.005)
      priceDiffs.push(p.name + ": Grundpreis " + p.pricePerKg.toFixed(2) + " €/kg × " + p.g + " g = " + U.round(p.pricePerKg * p.g / 1000, 2).toFixed(2) + " €, Shop-Preis " + price.toFixed(2) + " €");

    const d = { name: "Eat Happy " + p.name, siteName: p.name, brand: "Eat Happy", cat: cat || null, siteCats: c.siteCats, tags: c.tags, url: p.url, manufacturerUrl: p.url, sku: lp ? lp.sku : null,
      price, pricePerKg: p.pricePerKg, packG: p.g, portionG: p.g, portionNote: "Standardgewicht laut eathappy.de — schwankt täglich", kj: p.kj,
      per100: { ...p.per100, fibre: p.per100.fibre == null ? 0 : p.per100.fibre }, fibreDeclared: p.per100.fibre != null,
      description: p.description, pieces: p.pieces, serves: p.serves, instructions: p.instructions, properties: p.properties, allergens: p.allergens, additives: p.additives, traces: p.traces,
      eathappy: true, variable: true };
    if (c.limitedUntil) d.limitedUntil = c.limitedUntil;
    if (c.selectedStores) d.selectedStores = true;
    if (c.outOfStock) d.unavailable = true;

    const words = [d.siteName, d.description || "", ...d.pieces].join(" "), sf = shellfishOf(p);
    if (sf === "surimi") d.surimi = true;   // User 22.12.2026: im Tracker, die App nennt Surimi und „Krebstiere“
    else if (sf) { d.shellfish = true; d.shellfishWhy = sf; if (!SHELLFISH_ALLERGEN_RE.test(d.allergens || "")) infos.push(d.siteName + ": Schalentier laut Text, die Allergenliste nennt keins"); }
    else d.noShellfish = true;   // Allergenliste gelesen: keine Krebs-/Weichtiere → in der App zählt „California“ im Namen nicht als Schalentier-Hinweis
    // Fisch laut Allergenliste; Thunfisch nur, wenn auch Fisch drin ist („vegane Thunfischfüllung“ zählt nicht)
    if (FISH_ALLERGEN_RE.test(d.allergens || "")) d.fish = true;
    if (TUNA_RE.test(words) && d.fish) d.tuna = true;
    if (!d.fish && FISH_TEXT_RE.test(words) && !/vegan/i.test((d.properties || "") + " " + d.siteName)) problems.push(d.siteName + ": Text nennt Fisch, die Allergenliste nicht");
    const herb = (words.match(HERB_RE) || [])[0];
    if (herb) d.herbs = /mi?nt|minz/i.test(herb) ? "mint" : "coriander";
    if (SIDE_ONLY.has(d.siteName)) d.sideOnly = true;
    if (HERB_RE.test(d.siteName)) d.dislike = true;   // Koriander/Minze im Namen → der Optimizer schlägt es nie vor (User 13.09.2026)

    // 3. Plausibilität (nie still korrigieren)
    if (p.g && U.KEYS.every(k => d.per100[k] != null)) {
      const fix = CORRECTED[d.siteName], bad = U.checkItem(d.per100), kjKcal = U.round(d.kj / 4.184, 1);
      if (fix) {
        if (fix.kcal !== d.per100.kcal || fix.kj !== d.kj) problems.push("CORRECTED „" + d.siteName + "“: die Website nennt jetzt " + d.kj + " kJ | " + d.per100.kcal + " kcal → Eintrag prüfen bzw. streichen");
        d.siteValues = { kcal: d.per100.kcal, kj: d.kj };
        d.per100 = { ...d.per100, kcal: kjKcal };
        d.correction = fix.note;
        corrections[d.siteName] = "gedruckt " + fix.kcal + " kcal, gerechnet " + String(kjKcal).replace(".", ",") + " kcal (= " + fix.kj + " kJ ÷ 4,184) — " + fix.why;
        anomalies.push({ name: d.siteName, issues: bad, note: "im Tracker korrigiert (siehe corrections)" });
        if (U.checkItem(d.per100).length) problems.push(d.siteName + ": auch die korrigierten kcal passen nicht zu den Makros");
      } else if (bad.length) problems.push(d.siteName + ": " + bad.join("; ") + " (kJ ergeben " + kjKcal + " kcal) → CORRECTED prüfen oder dem User melden");
      else if (Math.abs(kjKcal - d.per100.kcal) > Math.max(4, 0.03 * d.per100.kcal))
        anomalies.push({ name: d.siteName, issues: ["kcal " + d.per100.kcal + " ≠ " + d.kj + " kJ (= " + kjKcal + " kcal)"], note: "die kcal passen zu den Makros (4·C+4·P+9·F = " + Math.round(4 * d.per100.carbs + 4 * d.per100.protein + 9 * d.per100.fat) + ") → unverändert übernommen" });
      const sus = SUSPECT[d.siteName];
      if (sus) {
        if (sus.salt !== d.per100.salt) problems.push("SUSPECT „" + d.siteName + "“: die Website nennt jetzt " + d.per100.salt + " g Salz → Eintrag prüfen bzw. streichen");
        d.warn = sus.note;
        suspicious[d.siteName] = sus.why;
        anomalies.push({ name: d.siteName, issues: ["Salz " + sus.salt + " g je 100 g"], note: "unverändert übernommen, im Tracker mit ⚠ (siehe suspicious)" });
      } else if (d.per100.salt > SALT_MAX) problems.push(d.siteName + ": " + d.per100.salt + " g Salz je 100 g → SUSPECT prüfen");
    }
    if (items.some(x => x.name === d.name)) problems.push(d.name + ": doppelt");
    items.push(d);
    process.stdout.write(".");
  }
  console.log("");
  for (const k of [...Object.keys(CORRECTED), ...Object.keys(SUSPECT), ...SIDE_ONLY]) if (!items.some(x => x.siteName === k)) infos.push("CORRECTED/SUSPECT/SIDE_ONLY: „" + k + "“ gibt es auf der Website nicht mehr → Eintrag streichen");

  const order = CATS.map(c => c.id);
  items.sort((a, b) => order.indexOf(a.cat) - order.indexOf(b.cat) || a.siteName.localeCompare(b.siteName, "de"));
  const inTracker = items.filter(x => !x.shellfish), left = why => items.filter(x => x.shellfishWhy === why).map(x => x.siteName);
  const lastChanges = changeReport(prev, items), today = fetchedAt.slice(0, 10);
  const changes = ((prev && prev._meta && prev._meta.changes) || []).concat(lastChanges.map(t => today + " — " + t));
  const englishOnly = smEn.filter(u => !enUsed.has(u));

  const out = {
    _meta: {
      source: "eathappy.de: Produktliste „Alle Produkte“ (" + LIST + ") und die Produktseite jedes Produkts",
      fetchedAt,
      basis: "Offizielle Werte **je 100 g** für den ganzen Boxinhalt inkl. Saucen (Eat Happy) × Standardgewicht der Produktseite. Das Gewicht schwankt täglich → im Tracker änderbar (Gramm vom Etikett), der Boxpreis bleibt. Ballaststoffe nennt Eat Happy nicht → 0",
      rules: RULES,
      decisions: DECISIONS,
      cats: CATS,
      listing: { products: items.length, pages, inTracker: inTracker.length, control: "Produktliste = product-sitemap.xml (" + smDe.length + " deutsche Produktseiten)" },
      shellfish: { rule: "User 13.09.2026: Krebs- und Weichtiere nie (Allergie), Spuren zählen nicht; User 22.12.2026: „nur die nicht, die konkret Garnelen enthalten“ und „Surimi ist okay, ist ja Weißfisch“ — Produkte, deren „Krebstiere“ (enthalten, nicht nur Spuren) vom Surimi kommen, sind im Tracker mit Hinweis (surimi)",
        shrimp: left("shrimp"), allergenListOnly: left("allergen") },
      surimi: { note: "im Tracker (User 22.12.2026), Allergenliste „Krebstiere“ — Surimi ist Fischeiweiß, oft mit Krebsextrakt für Geschmack oder Farbe; in jedem dieser Produkte nennen die Einzelstücke keine Garnele", items: inTracker.filter(x => x.surimi).map(x => x.siteName) },
      fish: items.filter(x => x.fish && !x.shellfish).map(x => x.siteName),
      tuna: items.filter(x => x.tuna && !x.shellfish).map(x => x.siteName),
      coriander: Object.fromEntries(inTracker.filter(x => x.herbs).map(x => [x.siteName, x.herbs === "mint" ? "Minze" : "Koriander"])),
      limited: Object.fromEntries(items.filter(x => x.limitedUntil).map(x => [x.siteName, "nur erhältlich bis " + x.limitedUntil])),
      selectedStores: items.filter(x => x.selectedStores).map(x => x.siteName),
      unavailable: items.filter(x => x.unavailable).map(x => x.siteName),
      priceDiffs, corrections, suspicious, anomalies,
      englishOnly: { note: "nur auf der englischen Website, die deutsche Produktseite gibt es nicht (mehr) → nicht im Tracker (22.12.2026 geprüft: Autumn Box — mit Garnele, bis 03.11.2026 —, Edamame Salad und Raspberry Cheesecake Sticky Rice — beide bis 24.10.2026 — sowie Veggie Spring Rolls)", urls: englishOnly },
      englishCheck: "22.12.2026: die 116 Produkte mit englischer Seite einmal verglichen — Gewicht, kJ, kcal und alle Werte je 100 g sind auf beiden Seiten gleich",
      infos, lastChanges, changes,
    },
    cats: CATS,
    items,
  };

  console.log("── Änderungen seit " + (prev ? prev._meta.fetchedAt.slice(0, 10) : "—") + " ──\n  " + (prev ? (lastChanges.join("\n  ") || "keine") : "erster Lauf"));
  if (problems.length) { console.error("\nPROBLEME — raw.json wird NICHT geschrieben:\n  " + [...new Set(problems)].join("\n  ")); process.exit(1); }
  fs.writeFileSync(OUT, JSON.stringify(out, null, 2) + "\n", "utf8");
  console.log(items.length + " Produkte auf der Website (" + pages + " Listen-Seiten = Sitemap), " + inTracker.length + " im Tracker → " + path.relative(__dirname, OUT));
  for (const c of CATS) console.log("  " + c.name + " (" + inTracker.filter(x => x.cat === c.id).length + "): " + inTracker.filter(x => x.cat === c.id).map(x => x.siteName + " " + x.packG + " g · " + Math.round(x.per100.kcal * x.packG / 100) + " kcal · " + x.price.toFixed(2) + " €").join(" · "));
  const M = out._meta;
  console.log("Schalentier, nicht im Tracker (" + (items.length - inTracker.length) + "): Garnele " + M.shellfish.shrimp.length + " — " + M.shellfish.shrimp.join(", ") + " | ohne erkennbare Quelle bzw. anderes " + M.shellfish.allergenListOnly.length + " — " + M.shellfish.allergenListOnly.join(", "));
  console.log("Surimi mit „Krebstiere“ in der Allergenliste, im Tracker mit Hinweis (" + M.surimi.items.length + "): " + M.surimi.items.join(", "));
  console.log("Thunfisch: " + M.tuna.length + " · Fisch: " + M.fish.length + " · Koriander/Minze: " + Object.entries(M.coriander).map(([k, v]) => k + " (" + v + ")").join(", "));
  console.log("Befristet: " + (Object.entries(M.limited).map(([k, v]) => k + " — " + v).join(", ") || "keine") + " · nur ausgewählte Standorte: " + (M.selectedStores.join(", ") || "keine") + " · ausverkauft: " + (M.unavailable.join(", ") || "keine"));
  console.log("Grundpreis ≠ Shop-Preis (" + priceDiffs.length + "):\n  " + priceDiffs.join("\n  "));
  console.log("Auffälligkeiten (" + anomalies.length + "):\n  " + anomalies.map(a => a.name + ": " + a.issues.join("; ") + " — " + a.note).join("\n  "));
  console.log("Korrigiert: " + (Object.entries(corrections).map(([k, v]) => k + ": " + v).join(" · ") || "nichts"));
  console.log("Nur auf der englischen Website: " + (englishOnly.join(" ") || "keine"));
  if (infos.length) console.log("Hinweise:\n  " + infos.join("\n  "));
}

module.exports = { parseList, parseProduct, shellfishOf, changeReport, CATS, CAT_ORDER, RULES, DECISIONS };

if (require.main === module) main().catch(e => { console.error(e); process.exit(1); });

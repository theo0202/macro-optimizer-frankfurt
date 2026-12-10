// Holt das Lebensmittel-Sortiment von Knuspr (knuspr.de) → data/knuspr-raw.json: node knuspr-crawl.js
// User 10.12.2026: „einen Tracker bauen, der mir aus Lebensmitteln bei Knuspr Gerichte erstellt. Mit der Build-your-own-Funktion, also ich kann selber
// Produkte auswählen … nimm das Sortiment, was da verfügbar ist. Lass dir sehr lange Zeit“. Rückfragen am selben Tag: Mengen in Gramm zum Kochen
// (Gerichte aus Basis + Protein + Gemüse + optional Fett/Sauce, die Grammzahlen rechnet der Tracker), alle Lebensmittel (ohne Drogerie, Haushalt, Tier,
// Baby, Apotheke, Alkohol), Produkte ohne Nährwerte: „Referenzwerte offizielle bitte von sehr seriösen Quellen“ → Bundeslebensmittelschlüssel BLS 4.0
// (Max Rubner-Institut, blsdb.de, seit Dezember 2025 kostenfrei; Werte je 100 g essbarer Anteil).
// Sortiment: Lager 10001 „Frankfurt und Umgebung“ — die Lieferadresse des Users wurde am 10.12.2026 im Browser eingegeben („Hurra, wir liefern an deine
// Adresse!“) und wird aus demselben Lager beliefert; ein Abruf ohne Adresse bekommt dasselbe Lager. Die Adresse steht bewusst nicht im öffentlichen Repo.
// Der Crawl prüft je Produkt, dass die Schnittstelle Lager 10001 meldet.
// Schnittstelle (dieselbe wie die Website): /api/v1/categories/normal/{id}(/subcategories|/products?page&size), /api/v1/products?products=…,
// /api/v1/products/{prices,stock,composition}?products=… (je 100 Produkte; fehlt ein Produkt in der Nährwert-Antwort, einzeln /products/{id}/composition).
// robots.txt (10.12.2026): für alle nur /regal/* gesperrt, ClaudeBot und anthropic-ai ausdrücklich erlaubt, kein Crawl-delay → trotzdem 250 ms Abstand.
// BLS: keine robots.txt, 1 s Abstand. Abbruch (raw.json wird nicht geschrieben) bei neuer Hauptkategorie in der Navigation, Kategorie ohne Zuordnung,
// anderem Lager, unlesbaren Nährwerten, Referenz ohne BLS-Treffer oder mit anderem Namen/Code.
// Entwicklung: KNUSPR_CACHE=<Ordner> speichert/liest die Antworten (nicht für den echten Lauf).
"use strict";
const fs = require("fs");
const path = require("path");
const crypto = require("crypto");
const U = require("./update-lib.js");

const OUT = path.join(__dirname, "data", "knuspr-raw.json");
const SHOP = "https://www.knuspr.de";
const BLS = "https://blsdb.de";
const WAREHOUSE = 10001;
const UA = { "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0 Safari/537.36", "Accept-Language": "de-DE" };
const CACHE = process.env.KNUSPR_CACHE || null;
const sleep = ms => new Promise(r => setTimeout(r, ms));
const lastHit = {};
async function get(url, kind) {
  const key = crypto.createHash("sha1").update(url).digest("hex");
  if (CACHE) { const f = path.join(CACHE, key + ".txt"); if (fs.existsSync(f)) return fs.readFileSync(f, "utf8"); }
  const host = new URL(url).host, gap = host.includes("blsdb") ? 1000 : 250;
  const wait = (lastHit[host] || 0) + gap - Date.now(); if (wait > 0) await sleep(wait);
  let err;
  for (let a = 0; a < 4; a++) {
    lastHit[host] = Date.now();
    try {
      const r = await fetch(url, { headers: { ...UA, Accept: kind === "html" ? "text/html,*/*;q=0.8" : kind === "text" ? "text/plain,*/*;q=0.8" : "application/json" } });
      if (r.status === 404) return null;
      if (!r.ok) throw new Error("HTTP " + r.status + " " + url);
      const t = await r.text();
      if (CACHE) { fs.mkdirSync(CACHE, { recursive: true }); fs.writeFileSync(path.join(CACHE, key + ".txt"), t); }
      return t;
    } catch (e) { err = e; await sleep(1500 * (a + 1)); }
  }
  throw err;
}
const getJSON = async url => { const t = await get(url, "json"); return t == null ? null : JSON.parse(t); };

// ── Hauptkategorien der Navigation: food = wird gelistet; skip = gehört laut Absprache nicht dazu (User 10.12.2026) ──
const ROOTS = {
  1: "food", 480: "food", 4668: "food", 652: "food", 663: "food", 532: "food", 510: "food", 2416: "food", 29: "food", 5485: "food", 115: "food",
  3212: "food", 770: "food", 5340: "food",   // Weihnachten: saisonal, die Produkte stehen mit ihrer Hauptkategorie meist woanders
  833: "skip", 712: "skip", 773: "skip", 700: "skip", 1598: "skip",   // Baby & Kinder, Drogerie, Blumen/Haushalt/Garten, Tierbedarf, Apotheke
};

// ── Tracker-Kategorien: slot = Platz im Gericht (protein, base, veg, fat; ohne = nur im Baukasten), on = Startwert des Chips im Gericht-Vorschlag ──
const CATS = [
  { id: "poultry", name: "Chicken & turkey", slot: "protein", on: true },
  { id: "beef", name: "Beef & veal", slot: "protein", on: true },
  { id: "pork", name: "Pork", slot: "protein", on: true },
  { id: "mince", name: "Mince & patties", slot: "protein", on: true },
  { id: "lamb", name: "Lamb & game", slot: "protein", on: true },
  { id: "meat_ready", name: "Marinated & sous-vide meat", slot: "protein", on: true },
  { id: "offal", name: "Offal", slot: "protein", on: false },
  { id: "fish", name: "Fish", slot: "protein", on: true },
  { id: "fish_tins", name: "Fish (tins)", slot: "protein", on: true },
  { id: "fish_breaded", name: "Fish fingers & breaded fish", slot: "protein", on: false },
  { id: "eggs", name: "Eggs", slot: "protein", on: true },
  { id: "vegan_protein", name: "Tofu & vegan alternatives", slot: "protein", on: true },
  { id: "legumes", name: "Beans & lentils", slot: "protein", on: false },
  { id: "dairy_protein", name: "Skyr, quark & cottage cheese", slot: "protein", on: false },
  { id: "coldcuts", name: "Cold cuts & sausages", slot: "protein", on: false },
  { id: "rice", name: "Rice", slot: "base", on: true },
  { id: "pasta", name: "Pasta & noodles", slot: "base", on: true },
  { id: "potatoes", name: "Potatoes", slot: "base", on: true },
  { id: "grains", name: "Couscous, quinoa & grains", slot: "base", on: true },
  { id: "bread", name: "Bread, rolls & wraps", slot: "base", on: false },
  { id: "oats", name: "Oats, muesli & cereals", slot: "base", on: false },
  { id: "veg_fresh", name: "Fresh vegetables", slot: "veg", on: true },
  { id: "salad", name: "Salad & leafy greens", slot: "veg", on: true },
  { id: "veg_frozen", name: "Frozen vegetables", slot: "veg", on: true },
  { id: "veg_tins", name: "Vegetables (tins & jars)", slot: "veg", on: true },
  { id: "fruit", name: "Fruit", slot: "veg", on: false },
  { id: "oils", name: "Oils & butter", slot: "fat", on: true },
  { id: "cheese", name: "Cheese", slot: "fat", on: true },
  { id: "nuts", name: "Nuts & seeds", slot: "fat", on: true },
  { id: "sauces", name: "Sauces, pesto & dressings", slot: "fat", on: true },
  { id: "cream", name: "Cream & coconut milk", slot: "fat", on: true },
  { id: "herbs", name: "Fresh herbs & sprouts", slot: null },
  { id: "ready", name: "Ready meals & soups", slot: null },
  { id: "dairy", name: "Milk & yoghurt", slot: null },
  { id: "desserts", name: "Desserts & ice cream", slot: null },
  { id: "spreads", name: "Spreads, jam & honey", slot: null },
  { id: "deli", name: "Antipasti, olives & deli salads", slot: null },
  { id: "bakery", name: "Cakes & pastries", slot: null },
  { id: "sweets", name: "Sweets & chocolate", slot: null },
  { id: "snacks", name: "Crisps, bars & snacks", slot: null },
  { id: "protein_products", name: "Protein bars, shakes & powders", slot: null },
  { id: "drinks", name: "Drinks (non-alcoholic)", slot: null },
  { id: "baking", name: "Baking & flour", slot: null },
  { id: "spices", name: "Spices, stock & seasoning", slot: null },
];

// ── Knuspr-Kategorie → Tracker-Kategorie (die tiefste zugeordnete Kategorie über der Hauptkategorie eines Produkts gilt) ──
// "skip:<Grund>" = gehört laut Absprache nicht in den Tracker (Alkohol, Wasser, Kaffee/Tee als Bohnen/Blätter, Nicht-Lebensmittel)
const ALC = "skip:alcohol", WATER = "skip:water", COFFEE = "skip:coffee/tea", NONFOOD = "skip:non-food", BABY = "skip:baby", SUPP = "skip:supplements";
const CAT_MAP = {
  // Obst & Gemüse
  1: "fruit", 12: "fruit", 2: "veg_fresh", 640: "potatoes", 5270: "salad", 635: "veg_fresh", 5277: "spices", 636: "herbs", 638: "veg_fresh", 643: "veg_fresh",
  645: "fruit", 1544: "veg_tins", 639: "fruit", 2247: "veg_fresh", 2248: "fruit", 2249: "veg_fresh", 2250: "salad", 2252: "herbs", 4743: "veg_fresh", 2902: "veg_fresh",
  // Brot & Gebäck
  480: "bread", 4629: "bread", 4630: "bread", 4631: "bread", 4632: "bakery", 4633: "bakery", 4634: "bakery", 4638: "bread", 4704: "bread", 4705: "snacks",
  4829: "bakery", 4830: "bakery", 4706: "bread", 4831: "baking", 1723: "bread", 1727: "baking", 1728: "bakery", 3357: "bakery",
  // Süßes & Salziges
  4668: "sweets", 4708: "snacks", 4716: "nuts", 4719: "snacks", 4722: "snacks",
  // Fleisch & Fisch
  652: "beef", 5322: "poultry", 657: "poultry", 660: "mince", 4251: "beef", 653: "pork", 5317: "poultry", 659: "fish", 1774: "ready", 894: "deli",
  2891: "deli", 5326: "coldcuts", 656: "lamb", 5330: "offal", 661: "meat_ready",
  // Wurst & Schinken
  663: "coldcuts", 3627: "spreads",
  // Kühlregal
  532: "dairy", 546: "dairy", 5464: "cream", 5463: "dairy", 539: "oils", 553: "cream", 560: "dairy_protein", 535: "cheese", 574: "dairy_protein",
  5313: "eggs", 534: "dairy", 5460: "dairy_protein", 571: "desserts", 569: "desserts", 536: "deli", 590: "spreads", 5467: "desserts", 537: "pasta",
  594: "ready", 591: "sauces", 4645: "pasta", 4648: "baking", 1045: "drinks", 5459: "dairy",
  // Tiefkühlprodukte
  510: "ready", 511: "desserts", 514: "skip:ice cubes", 515: "ready", 519: "veg_frozen", 522: "fruit", 523: "herbs", 4587: "fruit", 5115: "fish",
  5117: "fish_breaded", 5118: "fish_breaded", 524: "potatoes", 5283: "ready", 899: "beef", 1347: "mince", 902: "poultry", 528: "bakery", 530: "bread",
  2533: "desserts",
  // Plant Based
  2416: "vegan_protein", 2744: "ready", 2423: "vegan_protein", 2426: "coldcuts", 2428: "coldcuts", 2430: "dairy", 2433: "cheese", 2434: "oils", 2437: "ready",
  2464: "veg_fresh", 2821: "fruit", 2473: "fruit", 2474: "salad", 2475: "spices", 2476: "herbs", 2477: "herbs", 2479: "nuts", 2467: "spices",
  2610: "vegan_protein", 2527: "bread", 2524: "baking", 2523: "spreads", 2522: "oats", 2525: "sweets", 2526: "snacks", 2521: "pasta", 2518: "sauces",
  2519: "spices", 2520: "veg_tins", 2612: "nuts", 2611: "protein_products", 2528: "ready", 2448: "bread", 2450: "bakery", 2456: "ready", 2458: "vegan_protein",
  2459: "bakery", 2460: "desserts", 2461: "fruit", 2462: "potatoes", 2463: "veg_frozen", 2667: "skip:ice cubes", 2465: "drinks", 2507: ALC, 2509: ALC,
  2510: COFFEE, 2512: WATER, 2513: ALC, 2516: ALC, 2517: COFFEE, 2466: BABY, 2632: NONFOOD,
  // Kochen & Backen
  29: "baking", 37: "pasta", 1038: "pasta", 102: "pasta", 103: "rice", 104: "potatoes", 105: "grains", 478: "legumes", 36: "oats", 987: "nuts", 100: "snacks",
  101: "fruit", 35: "spreads", 30: "baking", 46: "nuts", 47: "desserts", 31: "sauces", 474: "oils", 33: "spices", 992: "sauces", 2000: "sauces", 77: "sauces",
  75: "baking", 34: "veg_tins", 79: "spreads", 106: "legumes", 84: "fish_tins", 1766: "cream", 89: "fruit", 90: "deli", 85: "coldcuts", 1039: "ready",
  1042: "spices", 2685: "vegan_protein", 39: "protein_products", 2687: "oats", 2643: COFFEE, 2653: "drinks",
  // Ready to eat
  5485: "ready", 5529: "potatoes", 5530: "deli",
  // Getränke
  115: "drinks", 124: ALC, 116: ALC, 133: "drinks", 134: ALC, 2267: "drinks", 135: ALC, 123: ALC, 201: "drinks", 125: ALC, 220: "drinks", 141: ALC,
  117: COFFEE, 147: "drinks", 616: "drinks", 119: WATER, 160: "drinks", 1371: NONFOOD, 122: COFFEE, 187: "drinks", 5481: NONFOOD, 5533: NONFOOD,
  // Bewusste Ernährung
  3212: "protein_products", 3240: "protein_products", 3242: "dairy_protein", 3241: "ready", 3247: "bread", 3248: "ready", 3245: "oats", 4926: "dairy",
  4928: "cream", 4930: "cheese", 4931: "oils", 4933: "desserts", 3213: "bread", 4742: "baking", 3215: "oats", 3217: "snacks", 3218: "sweets", 3220: "pasta",
  3221: "ready", 3222: "ready", 3223: "sauces", 3225: BABY, 3235: "sweets", 3250: "nuts", 3252: SUPP, 3253: "drinks", 3254: "protein_products",
  3255: "baking", 3256: "drinks",
  // Marks & Spencer
  770: "sweets", 4762: "baking", 4758: "veg_tins", 771: COFFEE, 871: "ready", 860: "spreads", 870: "oats", 4761: "nuts", 4760: "pasta", 868: "ready",
  859: "snacks", 866: "sauces", 1748: "spices", 4759: "ready",
  // Weihnachten (saisonal)
  5340: NONFOOD, 5341: "ready", 5352: "poultry", 5353: "fish", 5354: "deli", 5355: "cheese", 5356: "coldcuts", 5358: "desserts", 5402: "spices",
  5553: NONFOOD, 5343: "sweets", 5344: "sweets", 5345: "drinks", 5372: ALC, 5373: ALC, 5374: ALC, 5375: ALC, 5378: NONFOOD, 5346: NONFOOD, 5347: "sweets",
  5348: "baking", 5384: "nuts", 5385: "spreads", 5387: NONFOOD, 5349: NONFOOD, 5350: NONFOOD, 5351: NONFOOD, 5394: NONFOOD, 5342: "sweets", 5362: NONFOOD,
  5407: "sweets",
};
// Hauptkategorien, die die Navigation nicht zeigt (10.12.2026): je ein Produkt
const UNLISTED_CATS = { 1158: "pasta", 4643: "ready", 593: "ready" };
// Einzelne Produkte: „Alkoholfreie- & Leichte Biere“ enthält auch Leichtbier mit Alkohol → nur mit „alkoholfrei“/„0,0“ im Namen
const ALCOHOL_FREE_RE = /alkoholfrei|0[,.]0\s*%|\b0,0\b/i;

// ── Inhaltsstoff-Prüfungen (wie im Edeka-Crawl): „Kann Spuren enthalten“ zählt nicht ──
const SHELLFISH_RE = /garnele|shrimp|scampi|gambas|prawn|krabbe|crab|krebs|hummer|lobster|langust|crayfish|muschel|mussel|clam|auster|oyster|scallop|tintenfisch|calamar|squid|sepia|oktopus|octopus|pulpo|meeresfr|surimi/i;
const SHELLFISH_SAFE = [/(natrium-?)?cyclamat/gi, /austernpilz(e|en)?/gi, /austern-?pilz/gi, /austernseitling(e)?/gi, /oyster mushroom/gi, /muschelnudel(n)?/gi, /muschelpasta/gi, /krebsschwanz-?(?=gewürz)/gi];
const SHELLFISH_ALLERGEN_RE = /krebstier|weichtier/i;
const HERB_RE = /koriander|cilantro|minze|\bmint\b/i;
const stripTraces = s => String(s || "")
  .replace(/\b(?:kanns?|könnte|können)\b[^.]*?\b(?:spuren|enthalten)\b[^.]*(?:\.|$)/gi, " ")
  .replace(/\bspuren (?:von|an)\b[^.]*(?:\.|$)/gi, " ");
// Gemüse, das man würzt statt isst — kommt nie als „das Gemüse“ eines Gerichts in Frage (Zwiebeln, Knoblauch, Ingwer, Chili …)
const AROMATIC_RE = /zwiebel|schalotte|knoblauch|ingwer|chili|peperon|jalape|habanero|meerrettich|kurkuma|zitronengras|galgant|wasabi|trüffel|getrocknet/i;
// Vegane Fleischalternativen aus Weizengluten (Seitan) — schlechte Proteinqualität (DIAAS 25, User 10.12.2026) → nicht als Protein eines Gerichts
const WHEAT_GLUTEN_RE = /weizen(?:gluten|eiweiß|eiweiss|protein)|seitan/i;
const PROTEIN_SOURCE_RE = /soja|erbsen(?:protein|eiweiß)|ackerbohne|lupine|mykoprotein|tofu|tempeh|hähnchen|huhn|rind|schwein|pute|ei\b|eier|milch|quark|käse/i;
// Vegane Alternativen nur aus Erbsenprotein (DIAAS 73–88, grenzwertig): beim User nachgefragt (Edeka, planted, 10.12.2026) → bis zur Antwort nicht als Protein eines Gerichts
const PEA_RE = /erbsen(?:protein|eiweiß|eiweiss)/i, SOY_RE = /soja|tofu|tempeh/i;
// Thunfisch (Schalter „No tuna“ wie im Edeka-Tab, User 22.09.2026)
const TUNA_RE = /thunfisch|\btuna\b|bonito/i;
// Polyole in den Zutaten (wie im Edeka-Crawl): erklären kcal unter 4·KH + 4·E + 9·F
const POLYOL_RE = /maltit|glycerin|sorbit|xylit|erythrit|isomalt|lactit|mannit/i;
// Trockenware (Reis, Nudeln, Getreide, Flocken) hat trocken rund 350 kcal je 100 g. Knuspr zeigt bei manchen trocken verkauften Produkten
// „Nährwerte pro 100 g“ mit den Werten der zubereiteten Ware (10.12.2026: Ben's Original Kochbeutel und 10-Minuten-Reis 132–167 kcal, Kölln
// Hafer-Porridge 197 kcal, Clusters 118 kcal, M&S Eiernudeln 107 kcal) oder mit Werten, die gar nicht zum Produkt passen (PPURA Lasagne aus Mais &
// Reis: 67 kcal, 5 g KH). Mit den Gramm „wie verkauft“ wären sie 2–3-fach falsch → gesperrt wie unstimmige Werte. Nicht betroffen ist, was
// verzehrfertig verkauft wird: Name laut READY_RE oder Wasser in den Zutaten (Gnocchi, Maultaschen, Spätzle, Udon, Express-Reis, Fertiggerichte)
const DRY_CATS = ["rice", "pasta", "grains", "oats"], DRY_MIN_KCAL = 250;
const READY_RE = /express|milchreis|mikrowell|vorgegart|gegart|vorgekocht|gekocht|frisch|gnocc?hi|gnocci|knödel|klöß|kloß|spätzle|knöpfle|maultasch|ravioli|tortell|tortel|schupfnudel|kartoffelnudel|udon|ramen|shirataki|konjak|airfryer|balls|bolognese|arrabbiata|risotto nach|reis nach|pflaumentomaten/i;
const dryIssue = (d, ingredients) => (d.valuesFrom === "knuspr" && DRY_CATS.includes(d.cat) && d.per100.kcal < DRY_MIN_KCAL && !READY_RE.test(d.name) && !/wasser/i.test(ingredients || "")
  ? "dry: " + d.per100.kcal + " kcal je 100 g passen nicht zur Trockenware (trocken rund 350) — vermutlich die Werte der zubereiteten Ware" : null);

// ── Referenzwerte BLS 4.0 für Produkte ohne Nährwerte (User 10.12.2026: „offizielle … von sehr seriösen Quellen“) ──
// Regel: Tracker-Kategorien, Name-Muster → BLS-Lebensmittel (Name exakt wie im BLS, Code zur Kontrolle). Nur unverarbeitete bzw. genormte Lebensmittel.
// Die erste passende Regel gilt. Werte je 100 g essbarer Anteil (ohne Schale, Kern, Knochen).
const REF = require("./knuspr-ref.js");

function catPathOf(tree, id) { const out = []; let c = tree[id]; while (c) { out.unshift(c); c = tree[c.parent]; } return out; }
function trackerCat(tree, mainCat, name) {
  const chain = catPathOf(tree, mainCat);
  if (!chain.length) { if (UNLISTED_CATS[mainCat]) return { cat: UNLISTED_CATS[mainCat], chain: [] }; return { cat: null, chain: [] }; }
  for (let i = chain.length - 1; i >= 0; i--) {
    const m = CAT_MAP[chain[i].id];
    if (!m) continue;
    if (chain[i].id === 134 && ALCOHOL_FREE_RE.test(name)) return { cat: "drinks", chain };
    return { cat: m, chain };
  }
  return { cat: null, chain };
}
const num = v => (v && v.amount != null && isFinite(Number(v.amount)) ? Number(v.amount) : null);
const r2 = x => Math.round(x * 100) / 100;

async function blsToken() {
  const html = await get(BLS + "/", "html");
  const m = html && html.match(/search\?token=([A-Z0-9-]+)/);
  if (!m) throw new Error("BLS: kein Token auf der Startseite");
  return m[1];
}
const ent = s => s.replace(/&#(\d+);/g, (m, n) => String.fromCharCode(+n)).replace(/&nbsp;/g, " ").replace(/&amp;/g, "&").replace(/&quot;/g, '"').replace(/\s+/g, " ").trim();
async function blsCatFoods(tok, catId) {
  const html = ent((await get(BLS + "/category/foods?catId=" + catId + "&token=" + tok, "html")) || "");
  const out = []; const re = /href="\/food\?foodId=(\d+)[^"]*"[^>]*>([^<]*)</g; let m;
  while ((m = re.exec(html))) out.push({ foodId: +m[1], name: m[2].trim() });
  return out;
}
const BLS_ROWS = { kcal: "Energie (Kilokalorien)", kj: "Energie (Kilojoule)", protein: "Protein (Nx6,25)", fat: "Fett", carbs: "Kohlenhydrate, verfügbar",
  fibre: "Ballaststoffe, gesamt", sugars: "Zucker (Mono- und Disaccharide), gesamt", sat: "Fettsäuren, gesättigt, gesamt", salt: "Salz (Natriumchlorid)",
  polyols: "Zuckeralkohole, gesamt", acids: "Organische Säuren, gesamt", alcohol: "Alkohol (Ethanol)" };
async function blsFood(tok, foodId) {
  const raw = await get(BLS + "/food?foodId=" + foodId + "&token=" + tok, "html");
  const html = ent(raw || "");
  const name = ((html.match(/Name:\s*<\/[^>]+>\s*([^<]+)</) || [])[1] || "").trim();
  const code = (html.match(/Code:\s*<\/b>\s*([A-Z][0-9A-Z]{6})\b/) || [])[1] || null;   // z.B. G312100, V4B5100
  if (!code) throw new Error("BLS " + foodId + ": kein Code auf der Seite");
  const v = {};
  for (const [k, label] of Object.entries(BLS_ROWS)) {
    const esc = label.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    const m = html.match(new RegExp('nutrient-name">\\s*' + esc + '\\s*</div></td>\\s*<td>([^<]*)</td>'));
    const t = m ? m[1].trim() : null;
    v[k] = t == null || t === "-" ? null : /^<\s*LO[DQ]/i.test(t) || /LOD|LOQ/.test(t) ? 0 : Number(t);
    if (v[k] != null && !isFinite(v[k])) throw new Error("BLS " + foodId + ": unlesbarer Wert " + label + " = " + t);
  }
  return { foodId, name, code, v };
}

async function main() {
  const problems = [];
  // 1) robots.txt: /api/ und Produktseiten dürfen nicht gesperrt sein
  const robots = (await get(SHOP + "/robots.txt", "text")) || "";
  const star = robots.split(/User-Agent:\s*\*/i)[1];
  const starBlock = star ? star.split(/User-agent:/i)[0] : "";
  if (/Disallow:\s*\/\s*$/m.test(starBlock) || /Disallow:\s*\/api/i.test(starBlock)) throw new Error("robots.txt sperrt jetzt die Schnittstelle — Crawl abgebrochen");
  // 2) Navigation: neue Hauptkategorie → zuerst entscheiden (ROOTS)
  const home = await get(SHOP + "/", "html");
  const nd = JSON.parse(home.match(/<script id="__NEXT_DATA__"[^>]*>([\s\S]*?)<\/script>/)[1]);
  const nav = nd.props.pageProps.dehydratedState.queries.find(q => JSON.stringify(q.queryKey) === '["navigationCategories"]').state.data;
  const roots = nav.items.map(x => ({ id: x.id, name: x.name }));
  for (const r of roots) if (!ROOTS[r.id]) problems.push("Neue Hauptkategorie in der Navigation: " + r.id + " " + r.name + " → ROOTS ergänzen (food/skip)");
  for (const id of Object.keys(ROOTS)) if (!roots.some(r => r.id === +id)) console.log("Hinweis: Hauptkategorie " + id + " steht nicht mehr in der Navigation");
  // 3) Kategorienbaum der Lebensmittel-Wurzeln
  const tree = {};
  const queue = roots.filter(r => ROOTS[r.id] === "food").map(r => ({ id: r.id, parent: null }));
  while (queue.length) {
    const { id, parent } = queue.shift();
    if (tree[id]) continue;
    const info = await getJSON(SHOP + "/api/v1/categories/normal/" + id);
    const sub = await getJSON(SHOP + "/api/v1/categories/normal/" + id + "/subcategories");
    tree[id] = { id, parent, name: info ? info.name : null, sub: sub ? sub.categoryIds : [] };
    for (const c of tree[id].sub) queue.push({ id: c, parent: id });
  }
  console.log(Object.keys(tree).length + " Kategorien in " + roots.filter(r => ROOTS[r.id] === "food").length + " Lebensmittel-Wurzeln");
  // 4) Produkte je Wurzel (die Liste einer Kategorie enthält alle Produkte ihrer Unterkategorien)
  const listed = new Map();
  for (const r of roots.filter(r => ROOTS[r.id] === "food")) {
    for (let page = 0; page < 500; page++) {
      const j = await getJSON(SHOP + "/api/v1/categories/normal/" + r.id + "/products?page=" + page + "&size=200&sort=recommended&filter=");
      for (const id of j.productIds) { if (!listed.has(id)) listed.set(id, []); listed.get(id).push(r.id); }
      if (j.productIds.length < 200) break;
    }
  }
  const ids = [...listed.keys()];
  console.log(ids.length + " Produkte gelistet");
  // 5) Stammdaten, Preise, Bestand, Nährwerte je 100 Produkte
  const P = {}, PR = {}, ST = {}, CO = {};
  for (let i = 0; i < ids.length; i += 100) {
    const q = ids.slice(i, i + 100).map(x => "products=" + x).join("&");
    for (const x of await getJSON(SHOP + "/api/v1/products?" + q)) P[x.id] = x;
    for (const x of await getJSON(SHOP + "/api/v1/products/prices?" + q)) PR[x.productId] = x;
    for (const x of await getJSON(SHOP + "/api/v1/products/stock?" + q)) ST[x.productId] = x;
    for (const x of await getJSON(SHOP + "/api/v1/products/composition?" + q)) CO[x.productId] = x;
  }
  // 6) Zuordnung + Nährwerte
  const items = [], excluded = {}, noData = [], blocked = [], shellfish = [], herbs = [], kcalFromKJ = [], notDeclared = {}, unmapped = {};
  const exclude = (reason, p) => { (excluded[reason] = excluded[reason] || []).push(p.id + " " + p.name); };
  let fetchedSingly = 0;
  for (const id of ids) {
    const p = P[id], st = ST[id], pr = PR[id];
    if (!p || !st || !pr) { problems.push("Produkt " + id + ": Stammdaten, Bestand oder Preis fehlen"); continue; }
    if (p.archived) { exclude("archiviert", p); continue; }
    if (st.warehouseId !== WAREHOUSE) problems.push(p.name + ": Lager " + st.warehouseId + " statt " + WAREHOUSE);
    const { cat, chain } = trackerCat(tree, p.mainCategoryId, p.name);
    if (!cat) {
      if (!chain.length) { exclude("Hauptkategorie außerhalb der Lebensmittel (" + p.mainCategoryId + ")", p); continue; }
      (unmapped[p.mainCategoryId] = unmapped[p.mainCategoryId] || []).push(p.name); continue;
    }
    if (cat.startsWith("skip:")) { exclude(cat.slice(5), p); continue; }
    if (!CO[id]) { CO[id] = await getJSON(SHOP + "/api/v1/products/" + id + "/composition"); fetchedSingly++; }
    const co = CO[id] || {};
    const text = stripTraces(p.name + " " + (co.plainIngredients || ""));
    let tShell = text; for (const re of SHELLFISH_SAFE) tShell = tShell.replace(re, " ");
    const contained = ((co.allergens || {}).contained || []).join(", ");
    const shellText = SHELLFISH_RE.test(tShell), shellAllergen = SHELLFISH_ALLERGEN_RE.test(contained);
    if (shellText || shellAllergen) {
      shellfish.push({ name: p.name, by: shellText ? "Name/Zutaten" : "Allergenliste „enthält“: " + contained });
      exclude("Schalentier (User 13.09.2026)", p); continue;
    }
    const pkg = st.packageInfo || {};
    const packUnit = pkg.unit === "kg" || pkg.unit === "g" ? "g" : pkg.unit === "l" || pkg.unit === "ml" ? "ml" : "piece";
    const pack = pkg.unit === "kg" || pkg.unit === "l" ? r2(pkg.amount * 1000) : pkg.unit === "g" || pkg.unit === "ml" ? pkg.amount : pkg.amount || 1;
    const nv = (co.nutritionalValues || [])[0];
    const d = {
      id, name: p.name.trim(), slug: p.slug || null, brand: p.brand || null, cat, kcat: p.mainCategoryId, path: chain.map(c => c.name).join(" > "),
      amount: p.textualAmount, pack, packUnit, weighted: !!p.weightedItem,
      price: pr.price ? pr.price.amount : null, unitPrice: pr.pricePerUnit ? pr.pricePerUnit.amount : null, unitPriceUnit: p.unit,
      inStock: !!st.inStock, allergens: (co.allergens || {}).contained || [], ean: co.ean || null,
    };
    const sale = (pr.sales || []).find(s => s.type === "sale");
    if (sale && sale.price) d.salePrice = sale.price.amount;
    if (HERB_RE.test(text)) { d.herbs = (text.match(HERB_RE) || [])[0].toLowerCase(); herbs.push(d.name + " (" + d.herbs + ")"); }
    // Koriander oder Minze im Namen = das Produkt selbst (Kraut, Minzsauce …): nie als Teil eines Gerichts vorschlagen (User 13.09.2026)
    if (HERB_RE.test(d.name)) d.dislike = true;
    if (TUNA_RE.test(text)) d.tuna = true;
    if (/fisch|fische\b/i.test(contained) || cat === "fish" || cat === "fish_tins" || cat === "fish_breaded") d.fish = true;
    if (cat === "veg_fresh" && AROMATIC_RE.test(d.name)) d.aromatic = true;
    if (cat === "vegan_protein") {
      const ing = String(co.plainIngredients || "");
      const g = ing.search(WHEAT_GLUTEN_RE), o = ing.search(PROTEIN_SOURCE_RE);
      if (g >= 0 && (o < 0 || g < o)) d.wheatGluten = true;
      else if (PEA_RE.test(ing) && !SOY_RE.test(ing)) d.pea = true;
    }
    if (nv) {
      const portion = String(nv.portion || "").replace(/\s+/g, "").toLowerCase();
      const basis = portion === "100g" ? "g" : portion === "100ml" ? "ml" : null;
      if (!basis) problems.push(d.name + ": unbekannte Bezugsgröße " + nv.portion);
      const v = nv.values || {};
      let kcal = num(v.energyKCal);
      const kj = num(v.energyKJ);
      if (kcal == null && kj != null) { kcal = Math.round(kj / 4.184 * 10) / 10; d.kcalFromKJ = true; kcalFromKJ.push(d.name); }
      const core = { kcal, fat: num(v.fats), carbs: num(v.carbohydrates), protein: num(v.protein) };
      if (Object.values(core).every(x => x != null) && basis) {
        const per100 = { kcal: core.kcal, fat: core.fat, sat: num(v.saturatedFats), carbs: core.carbs, sugars: num(v.sugars), fibre: num(v.fiber), protein: core.protein, salt: num(v.salt) };
        const missing = U.KEYS.filter(k => per100[k] == null);
        for (const k of missing) { per100[k] = 0; notDeclared[k] = (notDeclared[k] || 0) + 1; }
        if (missing.length) d.notDeclared = missing;
        d.basis = basis; d.per100 = per100; d.kj = kj; d.valuesFrom = "knuspr";
      }
    }
    if (!d.per100) { noData.push(d); continue; }
    items.push(d);
  }
  for (const [k, names] of Object.entries(unmapped)) problems.push("Hauptkategorie " + k + " " + catPathOf(tree, +k).map(c => c.name).join(" > ") + " ohne Zuordnung (" + names.length + " Produkte, z.B. " + names.slice(0, 3).join(" | ") + ") → CAT_MAP");
  // 7) Referenzwerte (BLS 4.0) für Produkte ohne Nährwerte
  const refMeta = {}, refUsed = [];
  const needed = new Map();
  for (const d of noData) {
    const rule = REF.match(d);
    if (!rule) continue;
    d._rule = rule; needed.set(rule.bls, rule);
  }
  if (needed.size) {
    const tok = await blsToken();
    const lists = {};
    for (const rule of needed.values()) {
      if (!lists[rule.blsCat]) lists[rule.blsCat] = await blsCatFoods(tok, rule.blsCat);
      const hit = lists[rule.blsCat].find(f => f.name === rule.bls);
      if (!hit) { problems.push("BLS: „" + rule.bls + "“ steht nicht (mehr) in BLS-Kategorie " + rule.blsCat); continue; }
      const f = await blsFood(tok, hit.foodId);
      if (f.name !== rule.bls) problems.push("BLS " + hit.foodId + ": Name „" + f.name + "“ statt „" + rule.bls + "“");
      if (rule.code && f.code !== rule.code) problems.push("BLS " + rule.bls + ": Code " + f.code + " statt " + rule.code);
      for (const k of ["kcal", "protein", "fat", "carbs"]) if (f.v[k] == null) problems.push("BLS " + rule.bls + ": " + k + " fehlt");
      refMeta[rule.bls] = { source: "BLS 4.0", foodId: hit.foodId, code: f.code, name: f.name, per100: {
        kcal: f.v.kcal, fat: r2(f.v.fat), sat: r2(f.v.sat || 0), carbs: r2(f.v.carbs), sugars: r2(f.v.sugars || 0), fibre: r2(f.v.fibre || 0), protein: r2(f.v.protein), salt: r2(f.v.salt || 0) },
        polyols: f.v.polyols || 0, acids: f.v.acids || 0, alcohol: f.v.alcohol || 0, kj: f.v.kj };
    }
  }
  const stillNoData = [];
  for (const d of noData) {
    const rule = d._rule; delete d._rule;
    const ref = rule && refMeta[rule.bls];
    if (!ref) { stillNoData.push(d); continue; }
    d.basis = "g"; d.per100 = { ...ref.per100 }; d.valuesFrom = "BLS 4.0 " + ref.code + " " + ref.name; d.ref = { code: ref.code, name: ref.name, foodId: ref.foodId };
    items.push(d); refUsed.push(d.name + " → " + ref.name);
  }
  // 8) Plausibilität (kcal ↔ 4·KH + 4·E + 9·F (+ 2·Ballaststoffe), gesättigte ≤ Fett, Zucker ≤ KH): unstimmige Produkte gesperrt
  // (wie bei Lorys, beets&roots, Chidoba, Block House und McDonald's — der User hat sie jedes Mal herausgenommen); Polyole in den Zutaten erklären
  // zu niedrige kcal (Proteinriegel, LMIV: 2,4 statt 4 kcal/g) → dann nur Auffälligkeit
  const kept = [], anomalies = [];
  for (const d of items) {
    let issues = U.checkItem({ name: d.name, ...d.per100 });
    const dry = dryIssue(d, (CO[d.id] || {}).plainIngredients);
    if (d.ref) {
      const rf = refMeta[d.ref.name] || {};
      const lmiv = 4 * (d.per100.carbs - (rf.polyols || 0)) + 2.4 * (rf.polyols || 0) + 4 * d.per100.protein + 9 * d.per100.fat + 2 * d.per100.fibre + 3 * (rf.acids || 0) + 7 * (rf.alcohol || 0);
      if (Math.abs(d.per100.kcal - lmiv) <= Math.max(15, 0.1 * d.per100.kcal)) issues = issues.filter(i => !i.startsWith("kcal"));
    }
    if (dry) issues.push(dry);
    if (!issues.length) { kept.push(d); continue; }
    const coText = String((CO[d.id] || {}).plainIngredients || "");
    const atw = 4 * d.per100.carbs + 4 * d.per100.protein + 9 * d.per100.fat;
    const polyolNote = POLYOL_RE.test(coText) && d.per100.kcal < atw && issues.length === 1 && issues[0].startsWith("kcal");
    if (polyolNote) { anomalies.push({ name: d.name, issues, note: "Polyole laut Zutaten (zählen 2,4 statt 4 kcal/g)" }); kept.push(d); continue; }
    d.blocked = issues.join("; "); blocked.push({ id: d.id, name: d.name, cat: d.cat, issues, valuesFrom: d.valuesFrom });
  }
  // 9) Bericht
  const byCat = {}; for (const d of kept) byCat[d.cat] = (byCat[d.cat] || 0) + 1;
  console.log("Im Tracker: " + kept.length + " (Knuspr-Werte " + kept.filter(d => d.valuesFrom === "knuspr").length + ", BLS " + kept.filter(d => d.ref).length + ")");
  console.log("Je Kategorie: " + CATS.map(c => c.id + " " + (byCat[c.id] || 0)).join(", "));
  console.log("Ausgeschlossen: " + Object.entries(excluded).map(([k, v]) => k + " " + v.length).join(", "));
  console.log("Ohne Werte (auch ohne Referenz): " + stillNoData.length + " · gesperrt (unstimmig): " + blocked.length + " · Polyol-Auffälligkeiten: " + anomalies.length);
  console.log("Trockenware mit unpassenden Werten (gesperrt): " + blocked.filter(b => b.issues.some(i => i.startsWith("dry"))).map(b => b.name + " (" + b.cat + ")").join(" | "));
  console.log("Einzeln nachgeholte Nährwerte: " + fetchedSingly + " · kcal aus kJ: " + kcalFromKJ.length + " · nicht angegeben: " + JSON.stringify(notDeclared));
  if (problems.length) { console.log("\nPROBLEME (" + problems.length + "):\n  " + problems.join("\n  ")); process.exitCode = 1; return; }
  const out = {
    _meta: {
      source: "knuspr.de (Schnittstelle der Website), Lager " + WAREHOUSE + " „Frankfurt und Umgebung“",
      fetchedAt: new Date().toISOString(),
      warehouse: WAREHOUSE,
      rules: [
        "Werte je 100 g bzw. 100 ml laut Produktseite; die Menge eines Gerichts rechnet der Tracker in Gramm bzw. ml (User 10.12.2026: Gramm zum Kochen)",
        "Produkte ohne Nährwerte: BLS 4.0 (Max Rubner-Institut), nur für unverarbeitete bzw. genormte Lebensmittel (Regeln in knuspr-ref.js); Werte je 100 g essbarer Anteil",
        "Nicht angegebene gesättigte Fettsäuren, Zucker, Ballaststoffe oder Salz → 0 (notDeclared am Produkt); fehlen kcal, nimmt der Tracker kJ ÷ 4,184",
        "Unstimmige Werte (kcal ≠ 4·KH + 4·E + 9·F ± max(15 kcal, 10 %), auch mit 2 kcal/g Ballaststoffen; gesättigte > Fett; Zucker > KH) → gesperrt",
        "Trocken verkaufter Reis, Nudeln, Getreide und Flocken mit weniger als 250 kcal je 100 g (trocken rund 350) → gesperrt: Knuspr zeigt dort die Werte der zubereiteten Ware oder unpassende Werte (Ausnahme: verzehrfertige Ware laut Name oder Wasser in den Zutaten)",
        "Preis = regulärer Preis der Packung (ohne Angebote und Knuspr-Xtra-Rabatte); Grundpreis je kg bzw. l für die Kosten der verwendeten Menge",
      ],
      decisions: [
        "User 10.12.2026: „Gramm, zum Kochen“ — Gerichte aus Basis + Protein + Gemüse + optional Fett/Sauce, die Grammzahlen rechnet der Tracker passend zu den Makros",
        "User 10.12.2026: „Alle Lebensmittel“ — ohne Drogerie, Haushalt, Tierbedarf, Baby & Kinder, Apotheke und Alkohol; dazu weggelassen: reines Wasser sowie Kaffee und Tee als Bohnen/Blätter (Werte je 100 g Pulver bzw. Blätter)",
        "User 10.12.2026: „Referenzwerte offizielle bitte von sehr seriösen Quellen“ → BLS 4.0 (Bundeslebensmittelschlüssel, Max Rubner-Institut)",
      ],
      roots, cats: CATS, notDeclared, kcalFromKJ, herbs, shellfish, anomalies, blocked,
      excluded: Object.fromEntries(Object.entries(excluded).map(([k, v]) => [k, { count: v.length, examples: v.slice(0, 8) }])),
      noData: stillNoData.map(d => ({ id: d.id, name: d.name, cat: d.cat })),
      references: { source: "Bundeslebensmittelschlüssel BLS 4.0, Max Rubner-Institut (blsdb.de), Werte je 100 g essbarer Anteil", foods: refMeta, products: refUsed.length },
      counts: { listed: ids.length, inTracker: kept.length, knuspr: kept.filter(d => d.valuesFrom === "knuspr").length, bls: kept.filter(d => d.ref).length, noData: stillNoData.length, blocked: blocked.length },
    },
    items: kept,
  };
  fs.writeFileSync(OUT, JSON.stringify(out, null, 1));
  console.log("→ " + path.relative(__dirname, OUT));
}
module.exports = { CATS, CAT_MAP, trackerCat, AROMATIC_RE, WHEAT_GLUTEN_RE, stripTraces, SHELLFISH_RE, SHELLFISH_SAFE, PEA_RE, TUNA_RE, DRY_CATS, DRY_MIN_KCAL, READY_RE, dryIssue };
if (require.main === module) main().catch(e => { console.error(e); process.exit(1); });

// Block House (Restaurant; User 29.11.2026: „baue jetzt block house in den tracker ein. sei sehr aufmerksam dabei! anbei speisekarte und
// nährwerte“): offizielle Nährwerttabelle + Speisekarte (beide als PDF vom User) → data/blockhouse-raw.json
//   py -3.9 -I blockhouse-pdf.py "<Nährwerttabelle.pdf>" "<Speisekarte.pdf>"   (→ data/blockhouse-naehrwerte.txt + data/blockhouse-speisekarte.txt)
//   node blockhouse-crawl.js                                                     (→ data/blockhouse-raw.json; kein Netz)
//   node blockhouse-update.js                                                    (→ BLOCKHOUSE-Block in index.html)
// Kuratiert: MENU (jedes Gericht der Speisekarte mit Seite, Spalte, Preis, Art, Kategorie, Tabellen-Name), BLOCKED (mit Grund), CORRECTED
// (korrigierte Werte mit Grund und Entscheidung des Users), ANOMALIES (bekannte Auffälligkeiten), NOT_ON_MENU (Abschnitte der Tabelle ohne Gericht
// auf der Karte). Bricht ab, wenn ein Gericht der Karte keine Werte hat, ein Produkt der Tabelle nirgends zugeordnet ist, ein Preis oder eine
// Grammzahl nicht an der Stelle des Gerichts steht, ein Hinweis der Karte fehlt, eine neue, nicht dokumentierte Auffälligkeit auftaucht (kcal ≠ Makros
// bzw. ≠ kJ, Zucker > KH, gesättigte > Fett) oder die Tabelle bei einem korrigierten Gericht andere Werte nennt als beim Einbau der Korrektur.
"use strict";
const fs = require("fs"), path = require("path");
const U = require("./update-lib.js");

const TXT = path.join(__dirname, "data", "blockhouse-naehrwerte.txt");
const MENU_TXT = path.join(__dirname, "data", "blockhouse-speisekarte.txt");
const OUT = path.join(__dirname, "data", "blockhouse-raw.json");

const CATS = [ // Tracker-Kategorien (Hauptgerichte), alle an
  { id: "steak", name: "Steak-Menüs", on: true },
  { id: "klassisch", name: "Klassische Küche", on: true },
  { id: "bistro", name: "American Bistro", on: true },
  { id: "veggie", name: "Vegetarische Küche", on: true },
];

// Speisekarte (Stand 08/26) in Karten-Reihenfolge. col: L/R (zwei Spalten) bzw. M (Steak-Seite, eine Spalte); price wie gedruckt;
// table = Name in der Nährwerttabelle, wenn er abweicht; match = Anfang der Zeile, wenn der Name nicht allein steht (Dressings);
// kind: salad · dressing · starter · soup · dish · steak · side · sauce
const MENU = [
  { name: "BLOCK HOUSE Salat", page: 2, col: "L", price: "5,90", kind: "salad" },
  { name: "American Dressing", page: 2, col: "R", kind: "dressing", match: "• American Dressing:" },
  { name: "French Dressing", page: 2, col: "R", kind: "dressing", match: "• French Dressing6:" },
  { name: "Italian Dressing", page: 2, col: "R", kind: "dressing", match: "• Italian Dressing6:" },
  { name: "Caesar Salad", page: 2, col: "R", price: "11,00", kind: "starter" },
  { name: "Tomaten-Bruschetta", page: 2, col: "L", price: "5,90", kind: "starter" },
  { name: "Tomaten und Burrata", page: 2, col: "L", price: "8,50", kind: "starter" },
  { name: "Carpaccio vom Rind", page: 2, col: "R", price: "12,00", kind: "starter" },
  { name: "Beef Tatar", page: 2, col: "R", price: "12,00", kind: "starter" },
  { name: "Büsumer Nordseekrabben", page: 2, col: "L", price: "12,00", kind: "starter" },
  { name: "Bull Soup", page: 2, col: "L", price: "6,70", kind: "soup" },
  { name: "Zwiebelsuppe französische Art", page: 2, col: "R", price: "8,70", kind: "soup" },
  { name: "Gulaschsuppe", page: 2, col: "L", price: "6,70", kind: "soup" },
  { name: "Kartoffellauchsuppe", page: 2, col: "R", price: "6,70", kind: "soup" },
  { name: "Garden Potato", page: 2, col: "L", price: "15,00", kind: "dish", cat: "veggie" },
  { name: "Spaghetti", page: 2, col: "R", price: "15,00", kind: "dish", cat: "veggie", table: "Spaghetti vegetarisch" },
  // „Zur Wahl dazu zwei Putenbruststeaks + 7,00“ beim Spaghetti-Gericht → 15,00 + 7,00; eigene Zeile in der Tabelle
  { name: "Spaghetti mit Putenbruststeak", page: 2, col: "R", same: "Spaghetti", price: "15,00", add: { text: "Zur Wahl dazu zwei Putenbruststeaks + 7,00", price: "7,00" }, kind: "dish", cat: "veggie" },
  { name: "Die drei Klassiker", page: 2, col: "L", price: "15,00", kind: "dish", cat: "veggie" },
  { name: "MRS. RUMPSTEAK", page: 3, col: "M", price: "25,00", weight: 180, kind: "steak", cat: "steak" },
  { name: "MR. RUMPSTEAK", page: 3, col: "M", price: "31,00", weight: 230, kind: "steak", cat: "steak" },
  { name: "HEREFORD RIB-EYE", page: 3, col: "M", price: "31,00", weight: 250, kind: "steak", cat: "steak" },
  { name: "RIB-EYE MASTERCUT, 12 oz.", page: 3, col: "M", price: "37,00", weight: 330, kind: "steak", cat: "steak", garnish: "frisch geriebenem Meerrettich" },
  { name: "FILET MIGNON", page: 3, col: "M", price: "31,50", weight: 160, kind: "steak", cat: "steak" },
  { name: "AMERICAN TENDERLOIN", page: 3, col: "M", price: "40,00", weight: 220, kind: "steak", cat: "steak", garnish: "Kräuterbutter" },
  { name: "T-BONE STEAK, 1.1 lb", page: 3, col: "M", price: "48,00", weight: 500, kind: "steak", cat: "steak", garnish: "Kräuterbutter" },
  { name: "Putenbrust", page: 4, col: "L", price: "18,00", kind: "dish", cat: "klassisch" },
  { name: "Salat American", page: 4, col: "R", price: "15,00", kind: "dish", cat: "klassisch" },
  { name: "Filet-Medaillons", page: 4, col: "L", price: "26,00", kind: "dish", cat: "klassisch", table: "Filet-Medaillons vom zarten Rind" },
  { name: "Spaghetti Bolognese", page: 4, col: "R", price: "15,00", kind: "dish", cat: "klassisch" },
  { name: "Norwegischer Fjordlachs", page: 4, col: "R", price: "26,00", kind: "dish", cat: "klassisch" },
  { name: "Huftsteak", page: 4, col: "L", price: "19,00", kind: "dish", cat: "klassisch" },
  { name: "Lammrücken vom Grill", page: 4, col: "R", price: "26,00", kind: "dish", cat: "klassisch" },
  // zwei Varianten auf der Karte („• mit gebratenem Pfannengemüse • oder Baked Potato“), ein Wert in der Tabelle — er passt zur Pfannengemüse-Variante
  { name: "Classic Block Burger", page: 4, col: "L", price: "18,00", kind: "dish", cat: "bistro", variant: "mit gebratenem Pfannengemüse" },
  { name: "New York Cheese Burger", page: 4, col: "R", price: "19,00", kind: "dish", cat: "bistro" },
  { name: "Barbecue Steak Teller", page: 4, col: "L", price: "18,00", kind: "dish", cat: "bistro" },
  { name: "Fitness-Pfanne", page: 4, col: "R", price: "18,00", kind: "dish", cat: "bistro" },
  { name: "BLOCK HOUSE Brot", page: 4, col: "L", price: "1,00", kind: "side", below: "ZUM DAZUBESTELLEN" }, // „BLOCK HOUSE Brot“ steht auch allein in der Huftsteak-Beschreibung
  { name: "Gartengemüse", page: 4, col: "R", price: "4,70", kind: "side" },
  { name: "Baked Potato mit Sour Cream", page: 4, col: "L", price: "4,70", kind: "side" },
  { name: "Blattspinat „Brasserie“", page: 4, col: "R", price: "4,70", kind: "side" },
  { name: "Kartoffel-Gratin", page: 4, col: "L", price: "4,70", kind: "side" },
  { name: "Pommes frites", page: 4, col: "L", price: "4,50", kind: "side" },
  { name: "Knackiges Pfannengemüse", page: 4, col: "R", price: "4,70", kind: "side" },
  { name: "Pfefferrahm-Sauce", page: 4, col: "L", price: "2,00", kind: "sauce" },
  { name: "Coleslaw", page: 4, col: "R", price: "4,00", kind: "side" },
  { name: "BBQ-Steaksauce mit Mango", page: 4, col: "L", price: "1,00", kind: "sauce" },
  { name: "Steak-Knoblauchbutter", page: 4, col: "L", price: "1,00", kind: "sauce" },
  { name: "Frisch gebratene Pilzvariation", page: 4, col: "R", price: "4,70", kind: "side" },
  { name: "Sour Cream", page: 4, col: "L", price: "1,00", kind: "sauce" },
];

// Hinweise der Speisekarte, auf denen das Modell beruht (müssen wörtlich im Text stehen; Zeilenumbrüche egal)
const MENU_NOTES = {
  steakMenu: "Unsere Steak-Menüs enthalten einen frischen Salat vorweg, Baked Potato mit Sour Cream und BLOCK HOUSE Brot.",
  starterSwap: "Bei einem Vorgericht, anstelle des Salats zum Steakmenü, verrechnen wir 3,00.",
  saladInMenu: "Der Preis ist im Steakmenü enthalten.",
  saladOnRequest: "Auf Wunsch servieren wir Ihnen unseren frischen Salat vorweg. + 3,00",
  rawWeights: "Sämtliche Fleischgewichte sind Gewichtsangaben vor dem Grillen.",
  burgerChoice: "• mit gebratenem Pfannengemüse • oder Baked Potato 18,00",
  edition: "www.block-house.de 08/26",
};

// Gesperrt (bleiben mit Grund im Datensatz, nicht im Tracker). User 08.12.2026: New York Cheese Burger und Barbecue Steak Teller bleiben gesperrt
// („Nimm nur das hüftsteak wieder auf“), obwohl bei ihnen wie beim Huftsteak kJ und Makros zusammenpassen und nur die kcal-Zahl rund 12 % darüber liegt
const BLOCKED = {
  "New York Cheese Burger": "1.178 kcal passen weder zu den eigenen 4.501,4 kJ (= 1.075,9 kcal) noch zu 4·KH + 4·E + 9·F = 1.053,1 kcal",
  "Barbecue Steak Teller": "1.024,2 kcal passen weder zu den eigenen 3.893 kJ (= 930,4 kcal) noch zu 4·KH + 4·E + 9·F = 914,5 kcal",
  "Steak-Knoblauchbutter": "627 kcal und 68,3 g Fett „je Portion“ wären rund 87 g Butter für 1,00 € — unplausibel als Portion, die Zahlen passen eher zu 100 g",
};
// Korrigiert (User 08.12.2026: „Nimm nur das hüftsteak wieder auf“): die gedruckte kcal-Zahl passt weder zu den eigenen kJ noch zu den Makros, kJ und
// Makros passen zusammen → kcal = kJ ÷ 4,184 (offizielle Angabe derselben Zeile), alle übrigen Werte wie gedruckt. In der übrigen Tabelle liegt
// kJ ÷ kcal zwischen 4,12 und 4,26 und die kcal höchstens 7 % neben 4·KH + 4·E + 9·F; beim Huftsteak 3,80 bzw. 12,5 %, seine kJ nur 2,1 % über den Makros
// (nicht deklarierte Ballaststoffe, wie bei den übrigen Gerichten). table = die gedruckten Werte beim Einbau: nennt die Tabelle (neue Ausgabe) andere,
// bricht der Lauf ab — dann prüfen, ob die Korrektur noch nötig ist. Die gedruckten Werte bleiben als tableValues am Gericht.
const CORRECTED = {
  "Huftsteak": {
    table: { kJ: 3756.8, kcal: 988.9 },
    why: "988,9 kcal passen weder zu den eigenen 3.756,8 kJ (= 897,9 kcal) noch zu 4·KH + 4·E + 9·F = 879,1 kcal; kJ und Makros passen zusammen (2,1 % Lücke = nicht deklarierte Ballaststoffe) → kcal aus den kJ",
    decided: "User 08.12.2026: „Nimm nur das hüftsteak wieder auf“ — mit den kcal aus den kJ; New York Cheese Burger und Barbecue Steak Teller bleiben gesperrt",
  },
};
// Bekannte Auffälligkeiten (unverändert übernommen, geprüft an den gedruckten Werten) — eine neue bricht den Lauf ab
const ANOMALIES = {
  "Huftsteak": "988,9 kcal passen weder zu den eigenen 3.756,8 kJ (= 897,9 kcal) noch zu 4·KH + 4·E + 9·F = 879,1 kcal — im Tracker mit 897,9 kcal aus den kJ (CORRECTED, User 08.12.2026)",
  "New York Cheese Burger": BLOCKED["New York Cheese Burger"],
  "Barbecue Steak Teller": BLOCKED["Barbecue Steak Teller"],
  "Eis und Heiß": "299 kcal passen zu den Makros (290,6), nicht zu den eigenen 1.802 kJ (= 430,7 kcal); Dessert, nicht auf der Speisekarte",
  "Gartengemüse": "154,5 kcal passen zu den Makros (4·7,2 + 4·2,25 + 9·13,05 = 155,3), nicht zu den eigenen 595,5 kJ (= 142,3 kcal) — im Tracker mit den kcal der Tabelle (stimmig zu den Makros)",
};
// Abschnitte der Tabelle ohne Gericht auf dieser Speisekarte
const NOT_ON_MENU = {
  "KINDERKARTE": "Kinderkarte — steht nicht auf der Speisekarte (Stand 08/26), keine Preise",
  "DESSERT": "Desserts — die Speisekarte (Stand 08/26) hat keine Dessertseite, keine Preise; Eissorten nur je 100 ml ohne Portionsgröße",
};
// Zeilen, die nicht zur Beschreibung eines Gerichts gehören (Überschriften, Hinweise der Karte)
const DESC_DROP = [/^(FRISCHES|VORWEG|FEINE SUPPEN|VEGETARISCHE|KÜCHE|KLASSISCHE|AMERICAN|BISTRO|ZUM DAZUBESTELLEN)$/, /^Bei einem Vorgericht/, /^Steakmenü, verrechnen wir/,
  /^Auf Wunsch servieren wir Ihnen$/, /^unseren frischen Salat vorweg\./, /^Der Preis ist im Steakmenü enthalten\.$/, /^Auch zum Teilen/, /^vegetarische Gerichte$/, /^Zur Wahl dazu zwei Putenbruststeaks/];
const SHELLFISH_RE = /garnele|shrimp|scampi|gambas|prawn|krabbe|crab|krebs|hummer|lobster|langust|langoust|crayfish|muschel|mussel|clam|auster|oyster|scallop|tintenfisch|calamar|squid|sepia|oktopus|octopus|pulpo|meeresfr|frutti di mare|seafood/i;
const HERB_RE = /koriander|cilantro|minze|\bmint/i;

const problems = [];
const fail = m => problems.push(m);

// ── Nährwerttabelle lesen ──
const KEYS8 = ["kJ", "kcal", "fat", "sat", "carbs", "sugars", "protein", "salt"];
const table = new Map(), notes = [], quirks = [];
let tableCode = "";
for (const line of fs.readFileSync(TXT, "utf8").split(/\r?\n/)) {
  if (!line.trim()) continue;
  if (line.startsWith("# ")) { const m = line.match(/Kennung ([\d/]+)/); if (m) tableCode = m[1]; continue; }
  if (line.startsWith("## ")) continue;
  if (line.startsWith("! ")) { const [sec, text] = line.slice(2).split(" | "); notes.push({ section: sec, text }); continue; }
  if (line.startsWith("? ")) { const [sec, name, key, label] = line.slice(2).split(" | "); quirks.push({ section: sec, name, key, label }); continue; }
  const f = line.split(" | ");
  if (f.length !== 11) { fail("Tabellen-Zeile ohne 11 Felder: " + line); continue; }
  const [section, name, basis, ...nums] = f;
  const v = {};
  KEYS8.forEach((k, i) => { try { v[k] = U.parseNum(nums[i]); } catch (e) { fail(name + ": " + e.message); } });
  if (table.has(name)) fail("Produkt doppelt in der Tabelle: " + name);
  table.set(name, { section, name, basis, kJ: v.kJ, values: { kcal: v.kcal, fat: v.fat, sat: v.sat, carbs: v.carbs, sugars: v.sugars, fibre: 0, protein: v.protein, salt: v.salt } });
}
if (tableCode !== "6202/80") fail("Kennung der Nährwerttabelle unerwartet: " + tableCode);

// ── Speisekarte lesen: Zeilen je Seite und Spalte ──
const menuRows = []; // { page, top, col, text }
const fullRows = []; // ganze Zeilen (für die Hinweise)
for (const line of fs.readFileSync(MENU_TXT, "utf8").split(/\r?\n/)) {
  const m = line.match(/^(\d+) \| (-?\d+) \| (.*)$/);
  if (!m) continue;
  const page = +m[1], top = +m[2], rest = m[3];
  const lm = rest.match(/^L: (.*) \| R: (.*)$/), mm = rest.match(/^M: (.*)$/);
  if (lm) {
    if (lm[1].trim()) menuRows.push({ page, top, col: "L", text: lm[1].trim() });
    if (lm[2].trim()) menuRows.push({ page, top, col: "R", text: lm[2].trim() });
    fullRows.push((lm[1] + " " + lm[2]).trim());
  } else if (mm) { menuRows.push({ page, top, col: "M", text: mm[1].trim() }); fullRows.push(mm[1].trim()); }
}
const flat = s => s.replace(/\s+/g, " ").trim();
const allText = flat(fullRows.join(" "));
const compact = s => s.replace(/\s+/g, "").toUpperCase();
for (const [k, txt] of Object.entries(MENU_NOTES)) if (!compact(allText).includes(compact(txt))) fail("Hinweis der Speisekarte fehlt (" + k + "): " + txt);

// Namenszeile eines Gerichts: der Name allein (ggf. mit Preis dahinter), Steak-Namen gesperrt gesetzt („M R S. RU M P ST E A K“), Dressings über match
const PRICE_END = / \d+,\d\d$/;
const isNameRow = (e, r) => r.page === e.page && r.col === e.col &&
  (e.match ? r.text.startsWith(e.match) : compact(r.text.replace(PRICE_END, "")) === compact(e.name));
const rowsOf = (page, col) => menuRows.filter(r => r.page === page && r.col === col).sort((a, b) => a.top - b.top);
const located = new Map();
for (const e of MENU) {
  const key = e.same || e.name;
  if (located.has(key)) { located.set(e.name, located.get(key)); continue; }
  const head = e.below ? menuRows.find(r => r.page === e.page && r.text === e.below) : null;
  if (e.below && !head) fail("Überschrift fehlt: " + e.below);
  const hits = menuRows.filter(r => isNameRow(Object.assign({}, e, { name: key }), r) && (!head || r.top > head.top));
  if (hits.length !== 1) { fail("Gericht nicht genau einmal auf der Karte gefunden (" + hits.length + "×): " + key); continue; }
  located.set(key, hits[0]);
}
// Block eines Gerichts = Zeilen seiner Spalte ab der Namenszeile bis vor die nächste Namenszeile (eines kuratierten Gerichts) dieser Spalte
const blockOf = e => {
  const start = located.get(e.same || e.name);
  if (!start) return null;
  const rows = rowsOf(start.page, start.col);
  const starts = MENU.filter(x => !x.same && x.page === start.page && x.col === start.col).map(x => located.get(x.name)).filter(Boolean).map(r => r.top).sort((a, b) => a - b);
  const next = starts.find(t => t > start.top);
  return rows.filter(r => r.top >= start.top && (next == null || r.top < next));
};

// ── Gerichte zusammenführen ──
const items = [], used = new Set();
for (const e of MENU) {
  const tname = e.table || e.name;
  const tv = table.get(tname);
  if (!tv) { fail("Keine Werte in der Tabelle für: " + tname); continue; }
  used.add(tname);
  const blk = blockOf(e);
  if (!blk) continue;
  const text = flat(blk.map(r => r.text).join(" "));
  const tokens = text.split(" ").map(t => t.replace(/\.$/, ""));
  let price = null;
  if (e.price) {
    if (!tokens.includes(e.price)) fail(e.name + ": Preis " + e.price + " steht nicht beim Gericht (" + text + ")");
    price = U.parseNum(e.price);
    if (e.add) {
      if (!text.includes(e.add.text)) fail(e.name + ": Aufpreis-Zeile fehlt: " + e.add.text);
      price = U.round(price + U.parseNum(e.add.price), 2);
    }
  }
  if (e.weight && !new RegExp("\\b" + e.weight + " g\\b").test(text)) fail(e.name + ": Gewicht " + e.weight + " g steht nicht beim Gericht");
  if (e.garnish && !text.includes(e.garnish)) fail(e.name + ": „" + e.garnish + "“ steht nicht beim Gericht");
  // Beschreibung = Zeilen nach der Namenszeile ohne Überschriften, Hinweise der Karte, Preise und Fußnoten-Ziffern („Pesto6“ → „Pesto“)
  let desc = flat(blk.slice(1).map(r => r.text).filter(t => !DESC_DROP.some(re => re.test(t))).join(" "))
    .replace(/\s*\+?\s*\d+,\d\d\.?/g, "").replace(/([A-Za-zäöüß.])\d(?=[\s,:]|$)/g, "$1").replace(/\s+/g, " ").trim();
  if (e.add) desc += ", dazu zwei Putenbruststeaks";
  if (e.variant) {
    if (!desc.includes("• " + e.variant)) fail(e.name + ": Variante „" + e.variant + "“ steht nicht beim Gericht");
    desc = desc.replace(/\s*•.*$/, "") + ", " + e.variant;
  }
  const it = {
    id: U.slugId(e.name), name: e.name, table: tname, section: tv.section, kind: e.kind, cat: e.cat || null, price,
    weight: e.weight || null, garnish: e.garnish || null, variant: e.variant || null, basis: tv.basis, kJ: tv.kJ, values: tv.values,
    desc: e.kind === "steak" || e.kind === "dish" || e.kind === "soup" || e.kind === "starter" || e.kind === "salad" ? desc : null,
  };
  if (SHELLFISH_RE.test(e.name + " " + text)) it.shellfish = true;
  if (HERB_RE.test(text)) it.herbs = (text.match(HERB_RE) || [])[0];
  if (BLOCKED[e.name]) { it.blocked = true; it.blockReason = BLOCKED[e.name]; }
  const fix = CORRECTED[e.name];
  if (fix) {
    if (tv.kJ !== fix.table.kJ || tv.values.kcal !== fix.table.kcal)
      fail("CORRECTED " + e.name + ": die Tabelle nennt jetzt " + tv.kJ + " kJ / " + tv.values.kcal + " kcal (beim Einbau " + fix.table.kJ + " kJ / " + fix.table.kcal + " kcal) — prüfen, ob die Korrektur noch nötig ist");
    const kcal = U.round(tv.kJ / 4.184, 1);
    it.tableValues = tv.values; // gedruckt (offiziell)
    it.values = Object.assign({}, tv.values, { kcal });
    it.correction = { field: "kcal", table: tv.values.kcal, value: kcal, via: "kJ ÷ 4,184", why: fix.why, decided: fix.decided };
  }
  if (tv.basis !== "Portion") fail(e.name + ": Werte nicht je Portion (" + tv.basis + ")");
  items.push(it);
}
for (const id of new Set(items.map(x => x.id))) if (items.filter(x => x.id === id).length > 1) fail("id doppelt: " + id);
for (const n of Object.keys(BLOCKED)) if (!items.some(x => x.name === n)) fail("BLOCKED ohne Gericht: " + n);
for (const n of Object.keys(CORRECTED)) if (!items.some(x => x.name === n)) fail("CORRECTED ohne Gericht: " + n); else if (BLOCKED[n]) fail("CORRECTED und BLOCKED zugleich: " + n);

// Produkte der Tabelle ohne Gericht auf der Karte: nur ganze Abschnitte aus NOT_ON_MENU
const notOnMenu = [];
for (const [name, tv] of table) {
  if (used.has(name)) continue;
  if (NOT_ON_MENU[tv.section]) notOnMenu.push({ name, section: tv.section, basis: tv.basis, kJ: tv.kJ, values: tv.values, reason: NOT_ON_MENU[tv.section] });
  else fail("Produkt der Tabelle ohne Gericht auf der Karte: " + name + " (" + tv.section + ")");
}

// ── Plausibilität: kcal ↔ Makros (checkItem), kcal ↔ kJ (± max(5 kcal, 3 %)), Zucker ≤ KH, gesättigte ≤ Fett ──
// Geprüft werden die gedruckten Werte (bei korrigierten Gerichten tableValues); die korrigierten Werte müssen danach stimmig sein
const plausible = (name, kJ, values) => {
  const issues = U.checkItem(Object.assign({ name }, values));
  const viaKJ = kJ / 4.184;
  if (Math.abs(viaKJ - values.kcal) > Math.max(5, 0.03 * values.kcal)) issues.push("kcal " + values.kcal + " ≠ kJ " + kJ + " / 4,184 = " + U.round(viaKJ, 1));
  return issues;
};
const anomalies = [];
for (const x of [...items, ...notOnMenu]) {
  const issues = plausible(x.name, x.kJ, x.tableValues || x.values);
  if (!issues.length) continue;
  if (!ANOMALIES[x.name]) fail("Neue Auffälligkeit (in ANOMALIES dokumentieren und dem User nennen): " + x.name + " — " + issues.join("; "));
  anomalies.push({ name: x.name, issues, note: ANOMALIES[x.name] || null });
}
for (const n of Object.keys(ANOMALIES)) if (!anomalies.some(a => a.name === n)) fail("ANOMALIES-Eintrag ohne Auffälligkeit (veraltet?): " + n);
for (const x of items.filter(y => y.correction)) {
  const issues = plausible(x.name, x.kJ, x.values);
  if (issues.length) fail("Korrektur nicht stimmig: " + x.name + " — " + issues.join("; "));
}

if (problems.length) {
  console.log("ABBRUCH — data/blockhouse-raw.json NICHT geschrieben:\n  " + problems.join("\n  "));
  process.exit(1);
}

const today = new Date().toISOString().slice(0, 10);
const raw = {
  cats: CATS,
  items,
  notOnMenu,
  _meta: {
    source: "Block House Nährwerttabelle (PDF vom User, 9 Seiten, Kennung " + tableCode + "; Werte je Portion, bei vier Eissorten je 100 ml) + Block House Speisekarte (PDF vom User, Stand 08/26, Restaurant; Preise in €)",
    asOf: today,
    menuEdition: "08/26",
    tableNotes: notes,
    labelQuirks: quirks.map(q => q.name + " (" + q.key + "): Beschriftung „" + q.label + "“ — der Wert steht getrennt davon; " + (q.name === "BLOCK HOUSE Brot" ? "gelesen 7,80 g Fett (kcal und kJ passen genau dazu: 113,9 kcal = 4·9,06 + 4·1,54 + 9·7,8 ≈ 112,6), die „1“ hängt am Label (Fußnote)" : "geprüft")),
    menuNotes: MENU_NOTES,
    rules: [
      "Steak-Menü = Steak (Werte laut Tabelle OHNE Beilagen) + frischer Salat vorweg (BLOCK HOUSE Salat, Dressing nach Wahl) + Baked Potato mit Sour Cream + BLOCK HOUSE Brot, alles im Menüpreis",
      "Vorgericht statt Salat zum Steak-Menü: +3,00 € (Karte)",
      "Klassische Küche: auf Wunsch Salat vorweg +3,00 € (Karte, Hinweis im Abschnitt Klassische Küche)",
      "Alle anderen Gerichte: Werte laut Tabelle für das Gericht, wie es auf der Karte steht (inkl. seiner Beilagen)",
      "Zum Dazubestellen: Beilagen und Saucen mit eigenem Preis",
      "Fleischgewichte vor dem Grillen (Karte)",
    ],
    notDeclared: ["fibre"],
    assumptions: [
      "Classic Block Burger: die Tabelle hat einen Wert für zwei Varianten (Pfannengemüse oder Baked Potato); 24,47 g KH passen nur zur Pfannengemüse-Variante (Brot 9,06 + Pfannengemüse 11,89) → nur diese im Tracker",
      "Salat American: „American Dressing oder Italian Dressing“ — die Tabelle nennt einen Wert, ohne zu sagen, mit welchem Dressing",
      "Suppen „dazu BLOCK HOUSE Brot“ (Bull Soup, Gulaschsuppe, Kartoffellauchsuppe): ob der Tabellenwert das Brot enthält, sagt die Tabelle nicht — es zählt der Wert des Gerichts",
      "AMERICAN TENDERLOIN und T-BONE STEAK kommen mit Kräuterbutter, der MASTERCUT mit Meerrettich: die Steak-Werte gelten ohne Beilagen, für Kräuterbutter und Meerrettich gibt es keinen eigenen Wert → der Order Guide sagt „ohne … bestellen“ (seit 29.11.2026: Menüs werden gegessen, wie sie kommen)",
      "Vorgericht statt Salat (+3,00 €): alle Gerichte aus „Frisches Vorweg“ außer dem Salat selbst (Caesar Salad, Tomaten-Bruschetta, Tomaten und Burrata, Carpaccio vom Rind, Beef Tatar); die Suppen gelten nicht als Vorgericht",
      "Menüs werden gegessen, wie sie kommen (User 29.11.2026: „Menüs müssen genauso gegessen werden wie sie kommen!“): jedes Steak-Menü mit Salat vorweg (ohne/mit Dressing, oder ein Vorgericht statt des Salats +3,00 €), Baked Potato mit Sour Cream und BLOCK HOUSE Brot — nichts davon weglassen (bis dahin durfte der Optimizer Baked Potato und Brot weglassen); ein zusätzliches Brot oder eine zweite Baked Potato schlägt er dort nicht vor",
      "American Bistro und Vegetarische Küche: der BLOCK HOUSE Salat (ohne/mit Dressing) à la carte zum Kartenpreis 5,90 € — die Karte nennt nur für das Steak-Menü „im Preis enthalten“ und für die Klassische Küche „auf Wunsch + 3,00“",
      "T-BONE STEAK „Auch zum Teilen für zwei + 11,60“ nicht im Tracker (Portion für zwei, die Tabelle hat dafür keinen eigenen Wert); „Auch zum Teilen“ beim Beef Tatar ist nur ein Hinweis ohne Preis",
      "„Build my order“ (Baukasten, User 29.11.2026): Zum Dazubestellen je Position bis 3× (im Restaurant gibt es keine Plattform-Grenze); im Steak-Menü dort zusätzlich die Vorgerichte zum vollen Preis (neben dem Salat), aber kein zweites Brot und keine zweite Baked Potato; Salat bzw. Vorgericht, Baked Potato und Brot des Steak-Menüs lassen sich nicht abwählen",
      "Preise der Speisekarte (Stand 08/26) — im einzelnen Restaurant können sie abweichen",
    ],
    blocked: Object.entries(BLOCKED).map(([name, reason]) => ({ name, reason })),
    corrections: items.filter(x => x.correction).map(x => Object.assign({ name: x.name, kJ: x.kJ }, x.correction)),
    anomalies,
    notOnMenu: Object.values(NOT_ON_MENU),
    shellfish: items.filter(x => x.shellfish).map(x => x.name),
    dislikes: items.filter(x => x.herbs).map(x => x.name + " (" + x.herbs + ")"),
  },
};
fs.writeFileSync(OUT, JSON.stringify(raw, null, 1) + "\n");
const inTracker = items.filter(x => !x.blocked && !x.shellfish);
console.log("data/blockhouse-raw.json: " + items.length + " Gerichte der Karte (" + inTracker.length + " im Tracker, gesperrt " + items.filter(x => x.blocked).length +
  ", Schalentier " + raw._meta.shellfish.length + "), " + notOnMenu.length + " Tabellen-Produkte ohne Gericht auf der Karte");
console.log("Auffälligkeiten: " + anomalies.map(a => a.name).join(", "));
console.log("Korrigiert: " + (raw._meta.corrections.map(c => c.name + " kcal " + c.table + " → " + c.value + " (" + c.via + ")").join(", ") || "nichts"));
console.log("Schalentier (raus): " + raw._meta.shellfish.join(", ") + " · Koriander/Minze: " + (raw._meta.dislikes.join(", ") || "keine"));

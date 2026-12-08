// Generiert den BLOCKHOUSE-Block in index.html aus data/blockhouse-raw.json: node blockhouse-update.js
// Block House (Restaurant, Speisekarte Stand 08/26; offizielle Nährwerttabelle je Portion). Drei Menüs für die Bowl-Engine (bowlCombos):
//   steak     — „Steak-Menü“: Steak (Werte OHNE Beilagen) + Gruppe „Salat vorweg“ (BLOCK HOUSE Salat ohne/mit Dressing im Menüpreis, oder ein
//               Vorgericht statt des Salats +3,00 €) + Gruppe „Im Steak-Menü“ (Baked Potato mit Sour Cream, BLOCK HOUSE Brot — im Preis)
//               + „Zum Dazubestellen“ (Beilagen, Saucen, Suppen; ohne zweites Brot / zweite Baked Potato). Menüs werden gegessen, wie sie
//               kommen (User 29.11.2026: „Menüs müssen genauso gegessen werden wie sie kommen!“): require.side = Salat bzw. Vorgericht ist
//               Pflicht, always = Baked Potato und Brot in jeder Bestellung (die App gibt sie der Suche als Pflicht-Zutaten dieses Menüs)
//   klassisch — „Klassische Küche“: Gericht (Werte inkl. seiner Beilagen) + „Salat vorweg“ auf Wunsch +3,00 € + „Zum Dazubestellen“
//               (Beilagen inkl. Brot und Baked Potato, Saucen, Suppen, Vorspeisen zum vollen Preis)
//   andere    — American Bistro + Vegetarische Küche: Gericht + „Salat vorweg“ à la carte (BLOCK HOUSE Salat zum Kartenpreis 5,90 €, ohne/mit
//               Dressing — die Karte nennt nur für das Steak-Menü „im Preis enthalten“ und für die Klassische Küche „auf Wunsch + 3,00“)
//               + „Zum Dazubestellen“
// Salat + Dressing = Summe der beiden offiziellen Werte (eigene Option je Dressing, dressingIng; Schalter „No dressing“). Gesperrte Gerichte
// und Schalentier fehlen. Ballaststoffe nennt die Tabelle nicht → 0. Korrigierte Gerichte (User 08.12.2026: Huftsteak mit den kcal aus den eigenen
// kJ) rechnen mit den korrigierten Werten; corrections nennt sie mit dem gedruckten Wert und einem Satz für die App (Hinweis, Panel, Fußzeile).
"use strict";
const path = require("path");
const U = require("./update-lib.js");

const KEY = "BLOCKHOUSE";
const RAW = path.join(__dirname, "data", "blockhouse-raw.json");
const lit = o => JSON.stringify(o).replace(/"([A-Za-z_][A-Za-z0-9_]*)":/g, "$1:");
const SWAP_PRICE = 3, SALAD_ON_REQUEST = 3; // Karte: Vorgericht statt Salat +3,00 €; Klassische Küche: Salat vorweg auf Wunsch +3,00 €
const SHORT = { "Baked Potato mit Sour Cream": "Baked Potato", "BLOCK HOUSE Brot": "Brot", "Blattspinat „Brasserie“": "Blattspinat", "Frisch gebratene Pilzvariation": "Pilzvariation",
  "Knackiges Pfannengemüse": "Pfannengemüse", "BBQ-Steaksauce mit Mango": "BBQ-Steaksauce", "Zwiebelsuppe französische Art": "Zwiebelsuppe", "BLOCK HOUSE Salat": "Salat" };

function vals(x) {
  const o = {};
  for (const k of U.KEYS) {
    if (typeof x.values[k] !== "number" || !(x.values[k] >= 0)) throw new Error(x.name + ": " + k + " fehlt");
    o[k] = x.values[k];
  }
  return o;
}
const sum = (a, b) => { const o = {}; for (const k of U.KEYS) o[k] = U.round(a[k] + b[k], 2); return o; };
const en = n => n.toLocaleString("en-US", { maximumFractionDigits: 2 }); // Zahlen für die (englische) App: 3,756.8

function buildData(raw) {
  const all = raw.items.filter(x => !x.blocked && !x.shellfish);
  const by = Object.fromEntries(all.map(x => [x.id, x]));
  const of = kind => all.filter(x => x.kind === kind);
  const salad = by.block_house_salat, potato = by.baked_potato_mit_sour_cream, bread = by.block_house_brot;
  if (!salad || !potato || !bread) throw new Error("Salat, Baked Potato oder Brot fehlt");
  const opt = (prefix, group, role, x, more) => Object.assign({ id: prefix + x.id, name: x.name, short: SHORT[x.name] || x.name, group, role, ing: x.id, maxQty: 1,
    price: U.round(x.price || 0, 2) }, vals(x), more || {});
  // Salat vorweg: ohne Dressing + je Dressing (Werte = Salat + Dressing)
  const saladOpts = (prefix, price, extra) => [
    opt(prefix, "vorweg", "side", salad, Object.assign({ price }, extra)),
    ...of("dressing").map(d => Object.assign({}, opt(prefix + "salat_", "vorweg", "side", salad, Object.assign({ price }, extra)), vals({ name: salad.name + " + " + d.name, values: sum(vals(salad), vals(d)) }),
      { id: prefix + "salat_" + d.id, name: salad.name + " mit " + d.name, short: "Salat (" + d.name + ")", dressingIng: d.id })),
  ];
  const extraOpt = x => opt("x_", "dazu", "extra", x, x.kind === "sauce" ? { sauce: true } : x.kind === "soup" ? { soup: true } : x.kind === "starter" ? { starter: true } : {});
  const sides = all.filter(x => x.kind === "side"), sauces = all.filter(x => x.kind === "sauce"), soups = of("soup"), starters = of("starter");
  const mainOpt = (x, group) => opt(x.kind === "steak" ? "s_" : "d_", group, "protein", x, Object.assign({ cat: x.cat }, x.weight ? { weight: x.weight } : {}, x.garnish ? { garnish: x.garnish } : {}));
  const BIG = 99; // Extras-Gruppe: Grenze nur über den Extras-Chip
  const steak = {
    type: "steak", cats: ["steak"], item: "Steak-Menü", basePrice: 0, require: { base: false, protein: true, side: true }, always: [potato.id, bread.id],
    groups: [
      { id: "steak", name: "Steak-Menü", min: 1, max: 1, options: of("steak").map(x => mainOpt(x, "steak")) },
      { id: "vorweg", name: "Salat vorweg", min: 1, max: 1, options: [
        ...saladOpts("v_", 0, { incl: true }),
        ...starters.map(x => opt("v_", "vorweg", "side", x, { price: SWAP_PRICE, swap: true })) ] },
      { id: "menu", name: "Im Steak-Menü", min: 2, max: 2, own: true, options: [
        opt("m_", "menu", "extra", potato, { price: 0, incl: true, included: true }), opt("m_", "menu", "extra", bread, { price: 0, incl: true, included: true }) ] },
      { id: "dazu", name: "Zum Dazubestellen", min: 0, max: BIG, options: [...sides.filter(x => x !== potato && x !== bread), ...sauces, ...soups].map(extraOpt) },
    ],
  };
  const dazuFull = [...sides, ...sauces, ...soups, ...starters].map(extraOpt);
  const klassisch = {
    type: "klassisch", cats: ["klassisch"], item: "Klassische Küche", basePrice: 0, require: { base: false, protein: true },
    groups: [
      { id: "gericht", name: "Klassische Küche", min: 1, max: 1, options: all.filter(x => x.kind === "dish" && x.cat === "klassisch").map(x => mainOpt(x, "gericht")) },
      { id: "vorweg", name: "Salat vorweg (+€" + SALAD_ON_REQUEST.toFixed(2) + ")", min: 0, max: 1, none: "no salad", options: saladOpts("v_", SALAD_ON_REQUEST, { onRequest: true }) },
      { id: "dazu", name: "Zum Dazubestellen", min: 0, max: BIG, options: dazuFull },
    ],
  };
  const andere = {
    type: "andere", cats: ["bistro", "veggie"], item: "Hauptgericht", basePrice: 0, require: { base: false, protein: true },
    groups: [
      { id: "gericht", name: "Hauptgericht", min: 1, max: 1, options: all.filter(x => x.kind === "dish" && (x.cat === "bistro" || x.cat === "veggie")).map(x => mainOpt(x, "gericht")) },
      { id: "vorweg", name: "Salat vorweg (€" + salad.price.toFixed(2) + ")", min: 0, max: 1, none: "no salad", options: saladOpts("v_", U.round(salad.price, 2)) },
      { id: "dazu", name: "Zum Dazubestellen", min: 0, max: BIG, options: dazuFull },
    ],
  };
  for (const m of [steak, klassisch, andere]) if (!m.groups[0].options.length) throw new Error(m.type + ": keine Hauptgerichte");
  const ingredients = all.map(x => ({ id: x.id, name: x.name, kind: x.kind, cat: x.cat || undefined, valuesOnOptions: true }));
  const info = {};
  for (const x of all) if (x.desc || x.weight || x.garnish || x.variant || x.price != null) {
    info[x.id] = Object.assign({ name: x.name, price: x.price }, x.desc ? { desc: x.desc } : {}, x.weight ? { weight: x.weight } : {}, x.garnish ? { garnish: x.garnish } : {}, x.variant ? { variant: x.variant } : {});
  }
  const cats = raw.cats.filter(c => [steak, klassisch, andere].some(m => m.groups[0].options.some(o => o.cat === c.id)));
  return { cats, ingredients, info, steak, klassisch, andere,
    blocked: raw.items.filter(x => x.blocked).map(x => ({ id: x.id, name: x.name, reason: x.blockReason })),
    corrections: all.filter(x => x.correction).map(x => {
      if (x.correction.field !== "kcal") throw new Error(x.name + ": Korrektur von " + x.correction.field + " — Satz für die App fehlt");
      return { id: x.id, name: x.name, field: "kcal", table: x.correction.table, value: x.correction.value, kJ: x.kJ,
        note: x.name + " counts " + en(x.correction.value) + " kcal, worked out from its own " + en(x.kJ) + " kJ — the " + en(x.correction.table) +
          " kcal printed in Block House's table fit neither its kJ nor its macros." };
    }),
    shellfish: raw.items.filter(x => x.shellfish).map(x => x.name) };
}

function blockLines(raw) {
  const d = buildData(raw);
  const lines = [
    "// Quelle: " + raw._meta.source + " · Stand " + raw._meta.asOf,
    "const " + KEY + " = {",
    "  asOf: " + JSON.stringify(raw._meta.asOf) + ", menuEdition: " + JSON.stringify(raw._meta.menuEdition) + ",",
    "  cats: [",
  ];
  for (const c of d.cats) lines.push("    " + lit(c) + ",");
  lines.push("  ],", "  ingredients: [");
  for (const x of d.ingredients) lines.push("    " + lit(x) + ",");
  lines.push("  ],", "  info: {");
  for (const [id, x] of Object.entries(d.info)) lines.push("    " + id + ": " + lit(x) + ",");
  lines.push("  },", "  blocked: [");
  for (const x of d.blocked) lines.push("    " + lit(x) + ",");
  lines.push("  ],", "  corrections: [");
  for (const x of d.corrections) lines.push("    " + lit(x) + ",");
  lines.push("  ],", "  shellfish: " + lit(d.shellfish) + ",");
  for (const key of ["steak", "klassisch", "andere"]) {
    const m = d[key];
    lines.push("  " + key + ": { type: " + JSON.stringify(m.type) + ", cats: " + lit(m.cats) + ", item: " + JSON.stringify(m.item) + ", basePrice: 0, require: " + lit(m.require) + (m.always ? ", always: " + lit(m.always) : "") + ",", "    groups: [");
    for (const g of m.groups) {
      const { options, ...head } = g;
      lines.push("      { " + lit(head).slice(1, -1) + ", options: [");
      for (const o of options) lines.push("        " + lit(o) + ",");
      lines.push("      ] },");
    }
    lines.push("    ] },");
  }
  lines.push("};");
  return { lines: U.wrapBlock(KEY, "node blockhouse-update.js aus data/blockhouse-raw.json", lines), data: d };
}

module.exports = { buildData, blockLines };

if (require.main === module) {
  const raw = U.readJSON(RAW);
  const { lines, data } = blockLines(raw);
  U.writeBlock(path.join(__dirname, "index.html"), KEY, lines);
  console.log(KEY + "-Block: " + data.ingredients.length + " Zutaten · Steak-Menü " + data.steak.groups[0].options.length + " Steaks · Klassische Küche " + data.klassisch.groups[0].options.length +
    " · Bistro + Vegetarisch " + data.andere.groups[0].options.length + " · gesperrt " + data.blocked.length + " · korrigiert " + data.corrections.length + " · Schalentier " + data.shellfish.length);
}

// McDonald's: die Nährwert-Anzeige JEDER Produktseite von mcdonalds.com/de im Browser ablesen → data/mcdonalds-anzeige.json (User 06.12.2026:
// „Schaue die Nährwerte aller Produkte zu 100 % nach“). mcdonalds-crawl.js prüft bei jedem Lauf, dass jede Seite abgelesen ist und ihre Anzeige
// noch der Schnittstelle entspricht (sonst Abbruch → neu ablesen).
// Ablauf:
//   1. node mcdonalds-capture.js → liest Übersicht, Kategorien und je Seite die Schnittstelle unter der Nummer der Seite (wie der Crawl), legt die
//      erwartete Anzeige in <Temp>/mcdonalds-anzeige-erwartet.json ab und gibt das Snippet für den Browser aus
//   2. Im eingebauten Browser eine Seite von www.mcdonalds.com öffnen (Cookie-Banner: „Nur erforderliche Cookies“), das Snippet per javascript_tool
//      ausführen, dann await MC_PAGES() (Seitenliste wie im Crawl, im Browser gelesen) und await MC_CAPTURE(0, 12), MC_CAPTURE(12, 12) … bis
//      „fertig“ (je Seite ein verstecktes iframe: Produktseite laden, „Nährwerte“ aufklappen, Tabelle ablesen; 45-s-Grenze des Werkzeugs beachten)
//   3. MC_STATUS() → gelesen/Fehler; await MC_RETRY() liest fehlgeschlagene Seiten neu; await MC_EXPORT() → { sha256, pages, values }
//      (Prüfsumme des JSON aller Seiten, nach Pfad sortiert); await MC_DIFFS() vergleicht jede Anzeige mit der Schnittstelle (im Browser)
//   4. node mcdonalds-capture.js --save <sha256> → übernimmt die erwartete Anzeige nur, wenn die Prüfsumme gleich ist (= jede Seite zeigt genau diese
//      Werte), und schreibt data/mcdonalds-anzeige.json
// Nie etwas bestellen oder in einen Warenkorb legen; Bot-Prüfungen nicht umgehen (erscheint eine, abbrechen und den User fragen).
"use strict";
const fs = require("fs");
const os = require("os");
const path = require("path");
const C = require("./mcdonalds-crawl.js");
const U = require("./update-lib.js");

const PENDING = path.join(os.tmpdir(), "mcdonalds-anzeige-erwartet.json");

// Browser-Snippet (läuft auf www.mcdonalds.com; Seitenliste und Format wie im Crawl: displayRecord)
function snippet(SITE_CATEGORIES) {
  const sleep = ms => new Promise(r => setTimeout(r, ms));
  const norm = s => String(s || "").normalize("NFC").replace(/\s+/g, " ").trim();
  const num = s => { const t = norm(s); return /^\d+(\.\d+)?$/.test(t) ? parseFloat(t) : null; };
  const LABELS = ["Portionsgröße (g)", "Brennwert (kJ)", "Brennwert (kcal)", "Fett (g)", "davon gesättigte Fettsäuren (g)", "Kohlenhydrate (g)", "davon Zucker (g)", "Ballaststoffe (g)", "Eiweiß (g)", "Salz (g)"];
  const API = ["primary_serving_size", "energy_kJ", "energy_kcal", "fat", "saturated_fat", "carbohydrate", "sugar", "fiber", "protein", "salt"];
  const W = window.__MC = window.__MC || { list: [], rec: {}, err: {} };
  const cellText = c => norm((c.querySelector("[aria-hidden='true']") || c).textContent);
  async function read(pathName) {
    const f = document.createElement("iframe");
    f.style.cssText = "position:fixed;left:-2600px;top:0;width:1280px;height:1400px;border:0;";
    document.body.appendChild(f);
    try {
      f.src = location.origin + pathName;
      let d = null, btn = null;
      for (let i = 0; i < 100 && !btn; i++) {
        await sleep(200);
        d = f.contentDocument;
        if (!d || !d.body) continue;
        const hd = [...d.querySelectorAll("h1,h2,h3,h4,h5")].find(x => norm(x.textContent) === "Nährwerte");
        btn = hd && hd.querySelector("button");
      }
      if (!btn) throw new Error("kein „Nährwerte“-Knopf (Seite: " + norm((d && d.title) || "") + ")");
      let rows = null;
      for (let k = 0; k < 4 && !rows; k++) {
        if (btn.getAttribute("aria-expanded") !== "true") btn.click();
        for (let i = 0; i < 25 && !rows; i++) {
          await sleep(200);
          const t = d.querySelector("table");
          const trs = t ? [...t.querySelectorAll("tr")] : [];
          const got = trs.map(tr => [...tr.querySelectorAll("th,td")].map(cellText));
          if (got.some(r => r[0] === "Brennwert (kcal)" && num(r[2]) != null)) rows = got;
        }
      }
      if (!rows) throw new Error("Tabelle leer");
      const byLabel = Object.fromEntries(rows.filter(r => LABELS.includes(r[0])).map(r => [r[0], r]));
      if (Object.keys(byLabel).length !== LABELS.length) throw new Error("Zeilen fehlen: " + LABELS.filter(l => !byLabel[l]).join(", "));
      const idEl = d.querySelector("[data-product-id]");
      const pageId = idEl ? +idEl.getAttribute("data-product-id") : null;
      W.rec[pathName] = [pathName, pageId, LABELS.map(l => num(byLabel[l][2])), LABELS.slice(1).map(l => num(byLabel[l][1]))];
      W.title = W.title || {};
      W.title[pathName] = norm((d.querySelector("h1") || {}).textContent || "");
      delete W.err[pathName];
    } catch (e) { W.err[pathName] = String(e.message || e); }
    finally { f.remove(); }
  }
  window.MC_PAGES = async function () {
    const decode = s => s.replace(/&#34;/g, '"').replace(/&amp;/g, "&").replace(/&reg;/g, "®");
    const key = s => norm(s).toLowerCase().replace(/[®™]/g, "").replace(/\(extra\)/g, "").replace(/\b\d+(?:[.,]\d+)?\s?(ml|g|l)\b/g, "").replace(/[-–]/g, " ").replace(/\s*[+&]\s*/g, " & ").replace(/\s+/g, " ").trim();
    const entries = [];
    for (const slug of SITE_CATEGORIES) {
      const html = await (await fetch("/de/de-de/produkte/alle-produkte/" + slug + ".html")).text();
      const re = /<li class="cmp-category__item" data-product-id="(\d+)">\s*<a href="([^"]+)"[^>]*?dc:title&#34;:&#34;(.*?)&#34;/g;
      let m;
      while ((m = re.exec(html))) {
        const pageId = +m[1], page = m[2], name = norm(decode(m[3]));
        if (!entries.some(x => x.page === page || (x.pageId === pageId && key(x.name) === key(name)))) entries.push({ pageId, name, page });
      }
      await sleep(300);
    }
    W.list = entries.map(e => e.page);
    return { pages: W.list.length };
  };
  window.MC_CAPTURE = async function (from, n, par) {
    const todo = W.list.slice(from, from + n);
    if (!todo.length) return "fertig: " + Object.keys(W.rec).length + " Seiten gelesen, " + Object.keys(W.err).length + " Fehler";
    par = par || 3;
    let i = 0;
    await Promise.all(Array.from({ length: par }, async () => { while (i < todo.length) { const p = todo[i++]; await read(p); } }));
    return { gelesen: Object.keys(W.rec).length, von: W.list.length, fehler: Object.keys(W.err).length, weiter: from + n };
  };
  window.MC_STATUS = () => ({ seiten: W.list.length, gelesen: Object.keys(W.rec).length, fehler: W.err, fehlt: W.list.filter(p => !W.rec[p] && !W.err[p]).length });
  window.MC_RETRY = async function (par) {
    const todo = W.list.filter(p => !W.rec[p]);
    let i = 0;
    await Promise.all(Array.from({ length: par || 2 }, async () => { while (i < todo.length) { const p = todo[i++]; await read(p); } }));
    return window.MC_STATUS();
  };
  const sorted = () => W.list.map(p => W.rec[p]).filter(Boolean).sort((a, b) => (a[0] < b[0] ? -1 : a[0] > b[0] ? 1 : 0));
  window.MC_EXPORT = async function () {
    const pages = sorted(), json = JSON.stringify(pages);
    const buf = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(json));
    const sha256 = [...new Uint8Array(buf)].map(b => b.toString(16).padStart(2, "0")).join("");
    return { sha256, pages: pages.length, values: pages.reduce((a, r) => a + r[2].filter(v => v != null).length + r[3].filter(v => v != null).length, 0), length: json.length };
  };
  // Jede Anzeige gegen die Schnittstelle unter der Nummer der Seite (dieselbe Abfrage, die die Seite macht)
  window.MC_DIFFS = async function () {
    const out = [];
    for (const r of sorted()) {
      const it = (await (await fetch("/dnaapp/itemDetails?country=DE&language=de&showLiveData=true&item=" + r[1])).json()).item || {};
      const by = Object.fromEntries((((it.nutrient_facts || {}).nutrient) || []).map(x => [x.nutrient_name_id, x]));
      const portion = API.map(k => (by[k] ? num(String(by[k].value).split("/")[0]) : null));
      const per100 = API.slice(1).map(k => (by[k] && typeof by[k].hundred_g_per_product === "string" ? num(by[k].hundred_g_per_product) : null));
      if (JSON.stringify(portion) !== JSON.stringify(r[2]) || JSON.stringify(per100) !== JSON.stringify(r[3])) out.push({ page: r[0], anzeige: [r[2], r[3]], schnittstelle: [portion, per100] });
      await sleep(120);
    }
    return { geprueft: sorted().length, abweichend: out.length, out };
  };
  window.MC_SLICE = (from, n) => JSON.stringify(sorted().slice(from, from + n));
  return "Snippet geladen: MC_PAGES, MC_CAPTURE, MC_STATUS, MC_RETRY, MC_EXPORT, MC_DIFFS, MC_SLICE";
}

async function expected() {
  const problems = [];
  const { entries } = await C.readSite(problems);
  if (problems.length) throw new Error(problems.join("\n"));
  const pages = [];
  for (const e of entries) pages.push(C.displayRecord(e.page, e.pageId, await C.apiItem(e.pageId)));
  pages.sort((a, b) => (a[0] < b[0] ? -1 : a[0] > b[0] ? 1 : 0));
  return pages;
}

async function main() {
  const args = process.argv.slice(2);
  if (args[0] === "--save") {
    const sha = (args[1] || "").trim().toLowerCase();
    if (!/^[0-9a-f]{64}$/.test(sha)) throw new Error("Aufruf: node mcdonalds-capture.js --save <sha256 aus MC_EXPORT()>");
    if (!fs.existsSync(PENDING)) throw new Error("Keine erwartete Anzeige gefunden (" + PENDING + ") — zuerst node mcdonalds-capture.js");
    const pend = U.readJSON(PENDING);
    const mine = C.controlHash(pend.pages);
    if (mine !== sha) throw new Error("Prüfsumme anders: Browser " + sha + ", erwartet " + mine + " (" + pend.pages.length + " Seiten) — im Browser await MC_DIFFS() ausführen und die Seiten ansehen, nichts übernehmen");
    const out = { _source: "Nährwert-Anzeige jeder Produktseite von mcdonalds.com/de, im Browser abgelesen (mcdonalds-capture.js: Seite im iframe geladen, „Nährwerte“ aufgeklappt, Tabelle gelesen); je Seite [Pfad, Produktnummer der Seite, je Portion (g, kJ, kcal, Fett, gesättigte, KH, Zucker, Ballaststoffe, Eiweiß, Salz), je 100 g (kJ … Salz)]. Übernommen nur bei gleicher Prüfsumme wie die Schnittstelle unter der Nummer jeder Seite.",
      readAt: pend.at.slice(0, 10), sha256: mine, pages: pend.pages };
    fs.writeFileSync(C.CONTROL, JSON.stringify(out, null, 1) + "\n", "utf8");
    console.log("Übernommen: " + pend.pages.length + " Produktseiten (" + pend.pages.reduce((a, r) => a + r[2].filter(v => v != null).length + r[3].filter(v => v != null).length, 0) + " Werte) → " + path.relative(__dirname, C.CONTROL));
    return;
  }
  const pages = await expected();
  const at = new Date().toISOString();
  fs.writeFileSync(PENDING, JSON.stringify({ at, pages }), "utf8");
  console.error("Erwartete Anzeige: " + pages.length + " Produktseiten, Prüfsumme " + C.controlHash(pages) + " → " + PENDING);
  console.log("(" + snippet.toString() + ")(" + JSON.stringify(C.SITE_CATEGORIES) + ");");
}
if (require.main === module) main().catch(e => { console.error("FEHLER: " + e.message); process.exit(1); });
module.exports = { snippet, expected, PENDING };

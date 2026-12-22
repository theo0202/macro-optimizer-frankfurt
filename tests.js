// Logik-Tests für index.html (ohne Browser): node tests.js
// Harness wie im London-Tool: das EINE attributlose Inline-<script> per Regex laden, React/ReactDOM/document/localStorage
// stubben, per indirektem eval ausführen und die zu testenden Funktionen an globalThis.__t hängen.
// Strings immer als check(name, a === b, true) prüfen (check vergleicht Zahlen mit Toleranz 0.05, Booleans mit ===).
const fs = require("fs");
const html = fs.readFileSync(__dirname + "/index.html", "utf8");
const m = html.match(/<script>([\s\S]*?)<\/script>/);
if (!m) { console.error("FAIL: inline <script> nicht gefunden"); process.exit(1); }
const SCRIPT = m[1];

global.React = { useState: () => [null, () => {}], useMemo: (f) => f, useEffect: () => {}, createElement: (...a) => (global.__h ? global.__h(...a) : null) };
global.ReactDOM = { render: () => {}, createRoot: () => ({ render: () => {} }) };
global.document = { getElementById: () => null };
const lsStore = new Map();
global.localStorage = { getItem: k => (lsStore.has(k) ? lsStore.get(k) : null), setItem: (k, v) => lsStore.set(k, String(v)), removeItem: k => lsStore.delete(k) };

(0, eval)(SCRIPT + "\n;globalThis.__t = { LS_PREFIX, LS, lsGet, lsSet, COMPLEAT, DEANDAVID, KEYS, sumN, score, scoreVec, sortResults, parseMacroScreenshot, SHELLFISH_RE, SHELLFISH_NAMES, SHELLFISH_SAFE, isShellfish, comboLabel, acOrderSteps, resultKey, alaCarteCombos, bowlCombos, bowlShareL, bowlShareLB, bowlKcalShareMin, BOWL_MAX_WORK, BOWL_MAX_MS, bowlOverLB, bowlRole, bowlEuro, bowlPreselectNote, bowlSubtitle, compleatEntry, bowlSummary, bowlOrderSteps, bowlSearchEntries, bowlExcludables, bowlIncludables, addInclude, includablesFor, bowlOptimize, bowlEntry, BOWL_LABELS, bowlValidate, switchPass, COMPLEAT_BLOCKED, compleatOptimize, RESERVED_TABS, defaultRestoState, initRestoStates, allState, toggleSwitch, optimizeAC, runOptimize, orderStepsFor, searchEntriesFor, summarizeResult, RESTAURANTS, RESTO_BY_KEY, validateRegistry, optimizeAll, buildSearchIndex, SEARCH_INDEX, foldVariants, searchItems, orderTotal, matchesQuery, excludablesFor, SPECIAL_TABS, DEFAULT_TAB, bowlIndex, BOWL_INDEX_CACHE, BOWL_INDEX_MAX_POINTS, bowlScoreKeys, switchForce, switchForcePass, switchLimit, bowlExtrasChip, COMPLEAT_QUINOA, COMPLEAT_EXTRAS, SUBWAY, SUBWAY_BLOCKED, SUBWAY_SWITCHES, SUBWAY_NOTE, subwayCombos, subwayOptimize, subwaySummary, subwayOrderSteps, subwaySearchEntries, subwayMenu, subwayMenuOf, subwayValidate, bowlSameKey, bowlDedupe, MCDONALDS, CHIDOBA, CHIDOBA_SWITCHES, CHIDOBA_TYPES, CHIDOBA_NOTE, chidobaMenu, chidobaCombos, chidobaOptimize, chidobaSummary, chidobaOrderSteps, chidobaRemovals, chidobaSearchEntries, chidobaListEntries, chidobaValidate, chidobaSnackMenu, chidobaSnackGroup, chidobaItemsMax, CHIDOBA_ITEMS_CAP, chidobaCard, chidobaConfigCard, chidobaStepEntries, chidobaCatOn, subwaySetVeggies, subwayVeggieIngs, LORYS, KAFFEEBOHNE, acVariantKey, acExcluded, STADTSALAT, STADTSALAT_SWITCHES, STADTSALAT_KIND, STADTSALAT_NOTE, stadtsalatMenus, stadtsalatCombos, stadtsalatSameKey, stadtsalatSummary, stadtsalatOrderSteps, stadtsalatSearchEntries, stadtsalatListEntries, stadtsalatValidate, BEETSROOTS, FITKITCHEN, BURGERMEISTER, acAddonPlan, EDEKA, PREPMYMEAL, edekaCats, edekaCatalog, edekaScale, edekaSearch, edekaFixes, edekaSaveFix, edekaClearFix, edekaApplyFix, edekaById, edekaTotal, edekaItemsOf, edekaLoad, edekaSave, edekaMode, edekaOptimize, edekaValidate, edekaListEntries, edekaSearchEntries, edekaExtra, edekaStatus, MEALS, mealProductList, MEALS_ASOF, MEALS_BOXES, mealsConfigCard, mealSearchText, mealsOptimize, mealsValidate, mealItems, mealsOrderSteps, nutritionCopyText, CopyNutrition, SHARE_VIEWS, SHARE_VIEW, shareViewFrom, visibleTabs, VISIBLE_TABS, viewSearchIndex, VIEW_SEARCH_INDEX, viewShows, SHOW_SCREENSHOT_IMPORT, showTabRow, SHOW_TAB_ROW, APP_CODE, appNeedsCode, appUnlock, AppGate, compleatBuilderAvailable, compleatBuildMode, compleatCleanPicks, compleatStaleNote, compleatAmountNote, compleatFixNote, compleatFixFooter, compleatUnavailable, compleatUnavailableNote, compleatSoldOutNote, compleatPickList, compleatCanAdd, compleatPickStep, bowlAssemble, bowlRequireHint, compleatManualResult, compleatCompletionMenu, compleatComplete, compleatBuildLoad, compleatBuildSave, compleatConfigCard, compleatBuilder, OrderGuide, MacroBars, bowlPanel, bowlCard, bowlConfigParts, EDEKA_FIX_CODE, edekaFixToggle, edekaFixUnlock, edekaConfigCard, EDEKA_ALL, EATHAPPY, EATHAPPY_DATA, EATHAPPY_SWITCHES, EH_BUILD_MAX, EH_BUILD_NOTE, isExpired, ehWarn, ehStatus, ehGram, ehBox, ehNote, ehBuildLoad, ehBuildResult, ehValidate, ehMoveIds, edekaCard, edekaPanel, edekaSetMode, EDEKA_AI_MODEL, EDEKA_AI_EFFORT, EDEKA_AI_SDK_URL, EDEKA_AI_KEYS, EDEKA_AI_TOP, edekaAiAvailable, edekaAiKey, edekaAiSetKey, edekaAiMaskKey, edekaAiClean, edekaAiLoad, edekaAiCatalog, edekaAiSystem, edekaAiSchema, edekaAiInfo, edekaAiUserText, edekaAiParams, edekaAiErrorText, edekaAiParse, edekaAiSanitize, edekaAiAsk, edekaAiRanges, edekaAiScore, edekaAiScoreV, edekaAiChecks, edekaAiSlotItems, edekaAiPool, edekaAiCombos, edekaAiSubmit, edekaAiCard, edekaSlotCombos, edekaSlotOptimize, EDEKA_SLOTS, TAB_TARGET_FIELDS, initTabTargets, tabTargetValue, buildTargets, advSummary, tabTargetsHint, BLOCKHOUSE, BLOCKHOUSE_SWITCHES, BLOCKHOUSE_EXTRAS, BLOCKHOUSE_FIX_NOTE, BLOCKHOUSE_FIX_FOOTER, BLOCKHOUSE_KIND, BLOCKHOUSE_MENUS, BLOCKHOUSE_NOTE, blockhouseMenus, blockhouseCombos, blockhouseOptimize, blockhouseSummary, blockhouseCard, blockhouseNotes, blockhousePanel, blockhouseOrderSteps, blockhouseSearchEntries, blockhouseListEntries, blockhouseConfigCard, blockhouseValidate, blockhouseSub, BLOCKHOUSE_BUILD, BLOCKHOUSE_BUILD_QTY, BLOCKHOUSE_BUILD_MAINS, BLOCKHOUSE_BUILD_NOTE, BLOCKHOUSE_STEAK_SET, blockhouseBuildMode, blockhouseBuildMenu, blockhouseBuildMain, blockhouseBuildPick, blockhouseBuildLoad, blockhouseBuildSave, blockhouseBuildSet, blockhouseBuildResult, blockhouseBuilder, blockhouseMain, blockhouseBuildStep, blockhouseBuildFix, blockhouseBuildLocked, bowlRequireHint, COMPLEATWINTER, CW_NOTE, CW_SWITCHES, CW_EXTRAS, compleatWinterMenus, compleatWinterOptimize, compleatWinterSameKey, compleatWinterListEntries, compleatWinterValidate, compleatWinterKeep, CW_VARIANTS, variantMenuCombos, CW_UE, CWU_NOTE, CWU_SWITCHES, cwMake, CW_WOLT, CWW_NOTE, CWW_SWITCHES, MCDONALDS_ALL, deDate, MCD_WOLT_NOTE, MCD_WOLT_FOOTER, mcdAllNote, MCD_ALL_FOOTER, MCD_BUILD_QTY, MCD_BUILD_NOTE, mcdBuildMode, mcdBuildItems, mcdBuildClean, mcdBuildStep, mcdCanAdd, mcdBuildLoad, mcdBuildSet, mcdBuildResult, mcdConfigTop, mcdBuilder, ResultCard, KNUSPR, KNUSPR_ITEMS, KN_BY_ID, KN_CAT, KN_SLOTS, KN_LAMBDA, KN_VEG_G, KN_VEG_DEF, KN_EGG_G, KN_FAT_LO, KN_FAT_HI, KN_WHOLE_RE, knItem, knTargetKcal, knLo, knBounds, knPoolOk, knSlotItems, knTerms, knFit, knExact3, knGreedy, knVertex, knSimplexFit, knObjective, knScale, knDish, knCand, knDishes, KNUSPR_SWITCHES, knusprMode, knClean, knusprLoad, knusprSave, knPool, knusprOptimize, knusprConfigCard, knusprSummary, knusprCard, knusprPanel, knusprOrderSteps, knusprSearchEntries, knusprListEntries, knusprValidate, knSearch, knBrowse, knDefaultG, knFitPicks, knusprBuilder, knCost, knPackCount, knAmountText, knLink, KNUSPR_NOTE, KN_SAVED_NOTE, KN_COMPLETE_NOTE, KN_NAME_MAX, KN_SAVE_MAX, KN_SAVE_ERR, knCleanName, knNameKey, knToday, knSnap, knSnapOk, knSnapItem, knItemOf, knNewId, knSavedClean, knSavedAdd, knSavedRename, knSavedDelete, knSavedDish, knSavedResults, knDoSave, knLoadSaved, knRenameSaved, KnSaveForm, KnSavedActions };");
const T = globalThis.__t;
const U = require("./update-lib.js");

let failures = 0, passes = 0;
const approx = (a, b) => Math.abs(a - b) < 0.05;
const check = (name, actual, expected) => {
  const ok = typeof expected === "boolean" ? actual === expected : approx(actual, expected);
  if (ok) passes++; else failures++;
  console.log(`${ok ? "PASS" : "FAIL"}  ${name}: ${actual}${typeof expected === "boolean" ? "" : ` (erwartet ${expected})`}`);
};
const sect = s => console.log("\n── " + s + " ──");
// Asynchrone Prüfungen (Claude-Aufruf mit Test-Attrappe): laufen nacheinander nach den synchronen, die Zusammenfassung wartet auf sie
let asyncChain = Promise.resolve();
const checkAsync = (name, fn) => { asyncChain = asyncChain.then(fn).then(v => check(name, v, true), e => check(name + " — Fehler: " + (e && e.message), false, true)); };
// Test-Helfer: Item mit stimmigen kcal (4·C + 4·P + 9·F), Ziel im Makro-Modus, sortierte id-Signatur eines Ergebnisses
const it = (id, cat, carbs, protein, fat, extra) => Object.assign({ id, name: id, cat, kcal: 4 * carbs + 4 * protein + 9 * fat, fat, sat: 0, carbs, sugars: 0, fibre: 0, protein, salt: 0 }, extra || {});
const tgt = (protein, carbs, fat, more) => Object.assign({ protein, carbs, fat, kcal: protein * 4 + carbs * 4 + fat * 9, fibMin: null, fibMax: null, sMin: null, sMax: null }, more || {});
const kcalT = (kcal, more) => Object.assign({ protein: 0, carbs: 0, fat: 0, kcal, fibMin: null, fibMax: null, sMin: null, sMax: null }, more || {});
const ids = r => (r ? r.items.map(x => x.id).sort().join("|") : "");
const throws = f => { try { f(); return false; } catch (e) { return true; } };

// ── Struktur / Harness ──
sect("Struktur / Harness");
check("genau EIN attributloses Inline-<script>", (html.match(/<script>/g) || []).length, 1);
check("React-Destructuring wie London", SCRIPT.includes("const { useState, useMemo, useEffect, createElement: h } = React;"), true);
check("Pflicht-Zutaten landen in fra_included (LS.included)", T.LS.included === "included", true);
check("localStorage nur über LS_PREFIX + key", /localStorage\.\w+\((?!LS_PREFIX \+)/.test(SCRIPT), false);
check("LS_PREFIX ist fra_", T.LS_PREFIX === "fra_", true);
T.lsSet(T.LS.ownOrder, [{ qty: 2 }]);
check("lsSet schreibt fra_own_order (nicht own_order)", lsStore.has("fra_own_order") && !lsStore.has("own_order"), true);
T.lsSet(T.LS.excluded, { compleat: ["huehnchen"] });
check("Ausschluss-Liste landet in fra_excluded", lsStore.has("fra_excluded") && T.lsGet(T.LS.excluded, {}).compleat[0] === "huehnchen", true);
check("lsGet liest zurück", T.lsGet(T.LS.ownOrder, [])[0].qty, 2);
lsStore.set("fra_kaputt", "{kein json");
check("lsGet: kaputtes JSON → Fallback", T.lsGet("kaputt", "fb") === "fb", true);
check("lsGet: fehlender Key → Fallback", T.lsGet("gibtsnicht", 7), 7);
check("keine Vergleiche mit Registry-Keys im Code (Registry statt Sonderlogik)", T.RESTAURANTS.every(r => !new RegExp('===\\s*"' + r.key + '"').test(SCRIPT)), true);
check("DEFAULT_TAB = erstes Registry-Restaurant", T.DEFAULT_TAB === (T.RESTAURANTS[0] ? T.RESTAURANTS[0].key : "all"), true);
check("Spezial-Tabs in Reihenfolge: Add own order · Accurate · All", T.SPECIAL_TABS.map(s => s.key).join(",") === "search,accurate,all", true);
check("Spezial-Tabs = RESERVED_TABS", T.SPECIAL_TABS.every(s => T.RESERVED_TABS.includes(s.key)), true);
check("Demo Bistro vollständig entfernt (Code, Registry, Dateien)", !/DEMO|Demo Bistro/.test(SCRIPT) && !T.RESTO_BY_KEY.demo && !fs.existsSync(__dirname + "/demo-update.js") && !fs.existsSync(__dirname + "/data/demo-raw.json"), true);

// ── sumN ──
sect("sumN");
const a1 = { kcal: 100.04, fat: 1, sat: 0.5, carbs: 10, sugars: 2, fibre: 1, protein: 5, salt: 0.33 };
const a2 = { kcal: 0.03, fat: 2, sat: 0.25, carbs: 5, sugars: 1, fibre: 0.5, protein: 10, salt: 0.33 };
check("sumN: Rundung auf 1 Dezimale (100.04 + 0.03 → 100.1)", T.sumN([a1, a2], 1).kcal, 100.1);
check("sumN: Salz 0.33 + 0.33 → 0.7", T.sumN([a1, a2], 1).salt, 0.7);
check("sumN: alle 8 Keys vorhanden", T.KEYS.every(k => typeof T.sumN([a1], 1)[k] === "number"), true);
check("sumN: mult ×2", T.sumN([a1], 2).protein, 10);
check("sumN: singleItems zählen ×1", T.sumN([a1], 2, [a2]).protein, 20);
check("sumN: fehlende Keys = 0, null-Items übersprungen", T.sumN([{ kcal: 50 }, null], 1).fat, 0);
check("sumN: leere Liste = 0", T.sumN([], 1).kcal, 0);

// ── score + scoreVec ──
sect("score / scoreVec");
const tS = tgt(50, 100, 20);
const aS = { kcal: 0, protein: 50, carbs: 100, fat: 20, fibre: 0, salt: 0 };
check("score Makro: exakt = 0", T.score(aS, tS, "macros", {}), 0);
check("score Makro: Protein −10 → 10/50×3 = 0.6", T.score({ ...aS, protein: 40 }, tS, "macros", {}), 0.6);
check("score Makro: Carbs +10 → 10/100×2 = 0.2", T.score({ ...aS, carbs: 110 }, tS, "macros", {}), 0.2);
check("score Makro: Fett −2 → 2/20×2 = 0.2", T.score({ ...aS, fat: 18 }, tS, "macros", {}), 0.2);
check("score Makro: Ziel 0 wird ignoriert", T.score({ ...aS, fat: 99 }, { ...tS, fat: 0 }, "macros", {}), 0);
const tK = kcalT(500);
const hiP = { kcal: 500, protein: 50, carbs: 50, fat: 0, fibre: 0, salt: 0 }; // Protein- und Carb-Anteil je 0.4
check("score kcal: Abweichung ×4 (600 statt 500 → 0.8)", T.score({ kcal: 600, protein: 0, carbs: 0, fat: 0, fibre: 0, salt: 0 }, tK, "calories", {}), 0.8);
check("score kcal: High Protein belohnt (−0.4×2 = −0.8)", T.score(hiP, tK, "calories", { hp: true }), -0.8);
check("score kcal: Low Carb bestraft (+0.4×2 = +0.8)", T.score(hiP, tK, "calories", { lc: true }), 0.8);
const fatty = { kcal: 500, protein: 10, carbs: 20, fat: 46.7, fibre: 0, salt: 0 };
check("score kcal: HP+LF bevorzugt proteinreich vor fettreich", T.score(hiP, tK, "calories", { hp: true, lf: true }) < T.score(fatty, tK, "calories", { hp: true, lf: true }), true);
check("score: Fibre unter Min → (10−4)×0.5 = 3", T.score({ ...aS, fibre: 4 }, { ...tS, fibMin: 10 }, "macros", {}), 3);
check("score: Fibre über Max → (9−5)×0.5 = 2", T.score({ ...aS, fibre: 9 }, { ...tS, fibMax: 5 }, "macros", {}), 2);
check("score: Salz unter Min → (1−0.5)×0.3 = 0.15", T.score({ ...aS, salt: 0.5 }, { ...tS, sMin: 1 }, "macros", {}), 0.15);
check("score: Salz über Max → (3−2)×0.3 = 0.3", T.score({ ...aS, salt: 3 }, { ...tS, sMax: 2 }, "macros", {}), 0.3);
check("score: Fibre-Strafe auch im kcal-Modus", T.score({ ...hiP, fibre: 4 }, { ...tK, fibMin: 10 }, "calories", {}), 3);
let svSeed = 7, svOk = true;
const svRnd = () => (svSeed = (svSeed * 16807) % 2147483647) / 2147483647;
for (let i = 0; i < 400; i++) {
  const n = T.KEYS.map(() => Math.round(svRnd() * 2000) / 10);
  const obj = Object.fromEntries(T.KEYS.map((k, j) => [k, n[j]]));
  const t = i % 2 ? tgt(Math.round(svRnd() * 150), Math.round(svRnd() * 150), Math.round(svRnd() * 50), { fibMin: svRnd() < 0.3 ? 10 : null, fibMax: svRnd() < 0.3 ? 20 : null, sMin: svRnd() < 0.3 ? 1 : null, sMax: svRnd() < 0.3 ? 3 : null }) : kcalT(Math.round(200 + svRnd() * 900), { fibMin: svRnd() < 0.3 ? 12 : null });
  const p = { hp: svRnd() < 0.5, lp: svRnd() < 0.2, hc: svRnd() < 0.3, lc: svRnd() < 0.3, hf: svRnd() < 0.2, lf: svRnd() < 0.5 };
  const mode = i % 2 ? "macros" : "calories";
  if (Math.abs(T.scoreVec(n, t, mode, p) - T.score(obj, t, mode, p)) > 1e-12) svOk = false;
}
check("scoreVec == score (400 Zufallsfälle, beide Modi, Constraints)", svOk, true);

// ── sortResults ──
sect("sortResults");
const srcRes = [
  { nutrition: { kcal: 590, protein: 45, carbs: 40, fat: 30 }, score: 0.05 },
  { nutrition: { kcal: 500, protein: 30, carbs: 50, fat: 20 }, score: 0.1 },
  { nutrition: { kcal: 700, protein: 60, carbs: 70, fat: 10 }, score: 0.2 },
  { nutrition: { kcal: 610, protein: 45, carbs: 60, fat: 15 }, score: 0.3 },
];
const tgts = { kcal: 600, protein: 50, carbs: 60, fat: 15 };
const monotone = (arr, key, tv) => arr.every((r, i) => i === 0 || Math.abs(arr[i - 1].nutrition[key] - tv) <= Math.abs(r.nutrition[key] - tv));
check("sortResults 'score' = unverändert (gleiche Referenz)", T.sortResults(srcRes, "score", tgts) === srcRes, true);
check("sortResults kcal: aufsteigende |Ist−Ziel|", monotone(T.sortResults(srcRes, "kcal", tgts), "kcal", 600), true);
check("sortResults protein: aufsteigende |Ist−Ziel|", monotone(T.sortResults(srcRes, "protein", tgts), "protein", 50), true);
check("sortResults carbs: Top = exakter Treffer (60 g)", T.sortResults(srcRes, "carbs", tgts)[0].nutrition.carbs, 60);
check("sortResults: Tie-Breaker Score (590/610 kcal gleich weit → Score 0.05 zuerst)", T.sortResults(srcRes, "kcal", tgts)[0].score, 0.05);
check("sortResults mutiert Original nicht", srcRes.map(r => r.score).join(",") === "0.05,0.1,0.2,0.3", true);

// ── alaCarteCombos ──
sect("alaCarteCombos");
const A = it("a", "x", 40, 10, 5), Bq = it("b", "x", 10, 30, 5), C = it("c", "x", 20, 5, 10), Dd = it("d", "x", 5, 20, 2), E = it("e", "x", 30, 2, 1);
const POOL = [A, Bq, C, Dd, E];
const rSingle = T.alaCarteCombos(tgt(10, 40, 5), "macros", {}, POOL, 1);
check("Singles: exakter Treffer zuerst (a, Score 0)", rSingle[0].items.length === 1 && rSingle[0].items[0].id === "a" && rSingle[0].score === 0, true);
check("maxN=1: nur Einzel-Items", rSingle.every(r => r.items.length === 1), true);
const rPair = T.alaCarteCombos(tgt(40, 50, 10), "macros", {}, POOL, 2);
check("Paare: a+b als Top-1", ids(rPair[0]) === "a|b", true);
check("maxN=2: höchstens 2 Items", rPair.every(r => r.items.length <= 2), true);
const rDup = T.alaCarteCombos(tgt(20, 80, 10), "macros", {}, POOL, 2);
check("Duplikate erlaubt: 2× a als Top-1", ids(rDup[0]) === "a|a", true);
const rTri = T.alaCarteCombos(tgt(45, 70, 20), "macros", {}, POOL, 3);
check("Beam (maxN=3): a+b+c als Top-1", ids(rTri[0]) === "a|b|c", true);
check("maxN=3: höchstens 3 Items", rTri.every(r => r.items.length <= 3), true);
check("Nutrition = Summe der Items", rTri.every(r => approx(r.nutrition.kcal, Math.round(r.items.reduce((s, x) => s + x.kcal, 0) * 10) / 10)), true);
check("Ergebnisse nach Score sortiert", rTri.every((r, i) => i === 0 || rTri[i - 1].score <= r.score), true);
check("Top 20", rTri.length, 20);
const rInf = T.alaCarteCombos(tgt(200, 300, 60), "macros", {}, POOL, Infinity);
check("∞-Modus: Kombos mit 4+ Items", rInf.some(r => r.items.length >= 4), true);
check("∞-Modus: Sicherheitsdeckel 12 Items", rInf.every(r => r.items.length <= 12), true);
check("maxN=5 deckelt bei 5", T.alaCarteCombos(tgt(200, 300, 60), "macros", {}, POOL, 5).every(r => r.items.length <= 5), true);
const rReq = T.alaCarteCombos(tgt(40, 50, 10), "macros", {}, POOL, 3, { resultFilter: items => items.some(x => x.id === "e") });
check("resultFilter: jedes Ergebnis enthält e", rReq.length > 0 && rReq.every(r => r.items.some(x => x.id === "e")), true);
const rDist = T.alaCarteCombos(tgt(20, 80, 10), "macros", {}, POOL, 3, { distinctBy: x => x.id });
check("distinctBy: kein Item doppelt", rDist.length > 0 && rDist.every(r => new Set(r.items.map(x => x.id)).size === r.items.length), true);
const rDedup = T.alaCarteCombos(tgt(40, 50, 10), "macros", {}, POOL, 3, { dedupKey: items => String(items.length) });
check("dedupKey: je Key nur das beste Ergebnis", rDedup.length === 3 && new Set(rDedup.map(r => r.items.length)).size === 3, true);
const rBase = T.alaCarteCombos(tgt(40, 50, 10), "macros", {}, [Bq, C, Dd, E], 2, { baseItems: [A] });
check("baseItems: in jeder Kombo enthalten", rBase.every(r => r.items.some(x => x.id === "a")), true);
check("baseItems: 'nur Basis' möglich + Top-1 = a+b", rBase.some(r => r.items.length === 1) && ids(rBase[0]) === "a|b", true);
check("opts {} = identisch zu ohne opts", JSON.stringify(T.alaCarteCombos(tgt(45, 70, 20), "macros", {}, POOL, 3, {}).map(r => r.nutrition)) === JSON.stringify(rTri.map(r => r.nutrition)), true);
// Schneller Weg (19.10.2026, ohne Ergebnis-Filter/Dedup): nur die besten Kandidaten je Stufe werden ausformuliert. Referenz = die bisherige
// vollständige Ausformulierung (Singles + alle Paare, Beam über die besten 80, ab Stufe 4 nur verbessernde Zusätze) — Ergebnis muss identisch sein
function acCombosFull(t, mode, p, pool, maxN, o) {
  pool = pool.filter(x => !T.isShellfish(x));
  const dk = o.distinctBy || null, distinctOk = dk ? (items, x) => { const k = dk(x); return !items.some(y => dk(y) === k); } : null;
  const B = o.baseItems && o.baseItems.length ? o.baseItems : null, cents = x => Math.round((x.price || 0) * 100);
  const mp = o.maxPrice == null || o.maxPrice === "" ? NaN : Number(o.maxPrice), budget = isFinite(mp) ? Math.round(mp * 100) : Infinity;
  if (B && B.reduce((a, x) => a + cents(x), 0) > budget) return [];
  const mk = items => { const c = items.reduce((a, x) => a + cents(x), 0); if (c > budget) return null;
    const n = T.sumN(items, 1), r = { items, nutrition: n, score: T.score(n, t, mode, p) }; if (o.priced) r.price = c / 100; return r; };
  const R = [], byScore = (a, b) => a.score - b.score;
  if (B) R.push(mk(B.slice()));
  if (maxN >= 1) for (const x of pool) { const r = mk(B ? [...B, x] : [x]); if (r) R.push(r); }
  if (maxN >= 2) {
    const pairs = [];
    for (let i = 0; i < pool.length; i++) for (let j = i; j < pool.length; j++) {
      if (dk && dk(pool[i]) === dk(pool[j])) continue;
      const r = mk(B ? [...B, pool[i], pool[j]] : [pool[i], pool[j]]); if (!r) continue; R.push(r); pairs.push(r);
    }
    if (maxN >= 3) {
      pairs.sort(byScore);
      const seen = new Set(); let frontier = [];
      for (const pr of pairs.slice(0, 80)) for (const x of pool) {
        if (distinctOk && !distinctOk(pr.items, x)) continue;
        const items = [...pr.items, x], key = items.map(y => y.id).sort().join("|");
        if (seen.has(key)) continue; seen.add(key);
        const r = mk(items); if (!r) continue; R.push(r); frontier.push(r);
      }
      let depth = 3;
      while (depth < maxN && depth < 12 && frontier.length) {
        frontier.sort(byScore); frontier = frontier.slice(0, 80);
        const next = [];
        for (const pr of frontier) for (const x of pool) {
          if (distinctOk && !distinctOk(pr.items, x)) continue;
          const items = [...pr.items, x], key = items.map(y => y.id).sort().join("|");
          if (seen.has(key)) continue; seen.add(key);
          const r = mk(items); if (r && r.score < pr.score) { R.push(r); next.push(r); }
        }
        frontier = next; depth++;
      }
    }
  }
  R.sort(byScore);
  return R.slice(0, 20);
}
check("alaCarteCombos, schneller Weg ohne Filter/Dedup = vollständige Ausformulierung: identische Top 20 (Items, Reihenfolge, Score, Preis, Nährwerte) in 160 Zufallsfällen — mit wertgleichen Items (Gleichstände), Basis, Preislimit, distinctBy, maxN 2/3/4/5/∞, Makro- und Kalorien-Modus", (() => {
  let seed = 20261019;
  const rnd = () => { seed = (seed * 1103515245 + 12345) % 2147483648; return seed / 2147483648; };
  const pick = a => a[Math.floor(rnd() * a.length)];
  const mkItem = (id, src) => { const P = src ? src.protein : Math.round(rnd() * 40), Cc = src ? src.carbs : Math.round(rnd() * 70), F = src ? src.fat : Math.round(rnd() * 25 * 10) / 10;
    return { id, name: id, cat: "x", kcal: Math.round((4 * P + 4 * Cc + 9 * F) * 10) / 10, fat: F, sat: 0, carbs: Cc, sugars: 0, fibre: src ? src.fibre : Math.round(rnd() * 8), protein: P, salt: src ? src.salt : Math.round(rnd() * 30) / 10,
      price: src ? src.price : Math.round((0.5 + rnd() * 4) * 100) / 100 }; };
  for (let k = 0; k < 160; k++) {
    const n = 4 + Math.floor(rnd() * 40), pool = [];
    for (let i = 0; i < n; i++) pool.push(i > 2 && rnd() < 0.2 ? mkItem("p" + i, pick(pool)) : mkItem("p" + i));   // 20 % Klone → Gleichstände
    const base = rnd() < 0.3 ? [mkItem("b0"), ...(rnd() < 0.5 ? [mkItem("b1")] : [])] : [];
    const t = { protein: 20 + Math.round(rnd() * 120), carbs: 20 + Math.round(rnd() * 160), fat: 5 + Math.round(rnd() * 50), fibMin: rnd() < 0.2 ? 10 : null, fibMax: null, sMin: null, sMax: rnd() < 0.2 ? 3 : null };
    t.kcal = t.protein * 4 + t.carbs * 4 + t.fat * 9;
    const mode = rnd() < 0.6 ? "macros" : "calories", p = mode === "calories" ? { hp: rnd() < 0.5, lf: rnd() < 0.5, lc: rnd() < 0.3 } : {};
    const o = { baseItems: base, priced: true, maxPrice: rnd() < 0.3 ? 6 + Math.round(rnd() * 14) : null };
    if (rnd() < 0.2) o.distinctBy = x => x.id;
    const maxN = pick([2, 3, 4, 5, Infinity]);
    const sig = rs => JSON.stringify(rs.map(r => [r.items.map(x => x.id).join(","), r.score, r.price, r.nutrition]));
    if (sig(T.alaCarteCombos(t, mode, p, pool, maxN, o)) !== sig(acCombosFull(t, mode, p, pool, maxN, o))) return false;
  }
  return true;
})(), true);
const SHRIMP = it("garnelen", "x", 40, 10, 5, { name: "Garnelen Bowl" });
check("Schalentier nie im Ergebnis (auch bei exaktem Treffer)", T.alaCarteCombos(tgt(10, 40, 5), "macros", {}, [SHRIMP, ...POOL], 3).every(r => r.items.every(x => x.id !== "garnelen")), true);

// ── isShellfish ──
sect("isShellfish");
const shellDE = ["Garnelen Bowl", "Riesengarnelen", "Scampi fritti", "Gambas al Ajillo", "Nordseekrabben", "Krabbencocktail", "Flusskrebse", "Hummer-Suppe", "Languste", "Miesmuscheln", "Jakobsmuscheln", "Austern", "Tintenfischringe", "Calamari fritti", "Calamares", "Sepia-Risotto", "Oktopus-Salat", "Pulpo a la Gallega", "Meeresfrüchte-Pizza", "Pizza Frutti di Mare", "Ebi Nigiri", "California Roll"];
const shellEN = ["Prawn crackers", "King Prawn Curry", "Shrimp Tempura", "Crab Cake", "Lobster Roll", "Langoustine", "Crayfish & Rocket", "Mussels", "Clam Chowder", "Oysters", "Scallops", "Squid", "Octopus", "Seafood Platter"];
check("isShellfish: deutsche Namen → true", shellDE.every(n => T.isShellfish({ name: n })), true);
check("isShellfish: englische Namen → true", shellEN.every(n => T.isShellfish({ name: n })), true);
check("isShellfish: 'Prawnless Crackers' → false", T.isShellfish({ name: "Prawnless Crackers" }), false);
check("isShellfish: Fisch/Fleisch/Veggie → false", ["Lachs Bowl", "Thunfisch Salat", "Salmon Nigiri", "Kabeljau", "Fish & Chips", "Hähnchen Bowl", "Falafel Wrap", "Döner Kebab", "Hummus Teller", "Pulled Salmon, 100 g"].every(n => !T.isShellfish({ name: n })), true);
check("SHELLFISH_SAFE: Austernpilze / Oyster mushrooms / Muschelnudeln → false", ["Austernpilze", "Ramen mit Austernpilzen", "Oyster mushrooms", "Crispy Oyster Mushroom Bao", "Muschelnudeln mit Tomatensauce"].every(n => !T.isShellfish({ name: n })), true);
check("SHELLFISH_SAFE greift nicht, wenn echtes Schalentier daneben steht", T.isShellfish({ name: "Muschelnudeln mit Garnelen" }), true);
check("Flag shellfish:true (Allergenliste „enthält“) → true", T.isShellfish({ name: "Rainbow Roll", shellfish: true }) && !T.isShellfish({ name: "Rainbow Roll" }), true);
T.SHELLFISH_NAMES.add("house special");
check("SHELLFISH_NAMES: exakter Name (+ Suffix in Klammern) → true", T.isShellfish({ name: "House Special" }) && T.isShellfish({ name: "House Special (groß)" }), true);
T.SHELLFISH_NAMES.delete("house special");
check("isShellfish: null / ohne Namen → false", T.isShellfish(null) === false && T.isShellfish({}) === false, true);

// ── Registry ──
sect("Registry");
const regProblems = T.validateRegistry(T.RESTAURANTS);
if (regProblems.length) console.log(regProblems.join("\n"));
check("validateRegistry(RESTAURANTS) ohne Probleme", regProblems.length, 0);
check("keys eindeutig", new Set(T.RESTAURANTS.map(r => r.key)).size === T.RESTAURANTS.length, true);
check("RESTO_BY_KEY deckt alle ab", T.RESTAURANTS.every(r => T.RESTO_BY_KEY[r.key] === r), true);
check("Plattform je Eintrag: Lieferando / Wolt / Uber Eats — oder In-Store (Supermarkt) bzw. Restaurant (vor Ort bestellt, Block House seit 29.11.2026) bzw. Compleat shop (Abholung, Compleat Chili & Curry seit 01.12.2026) bzw. Knuspr (Lieferdienst mit Supermarkt-Sortiment, seit 10.12.2026)", T.RESTAURANTS.every(r => ["Lieferando", "Wolt", "Uber Eats", "In-Store", "Restaurant", "Compleat shop", "Knuspr"].includes(r.platform)), true);
const goodAC = () => ({ key: "testac", name: "Test AC", kind: "ac", gradient: ["#000", "#111"], label: "TEST", platform: "Wolt", accurate: true, maxN: 5,
  data: { cats: [{ id: "k1", name: "K1", on: true }], items: [it("i1", "k1", 10, 10, 1)] }, switches: [] });
check("validateRegistry: gültiger Test-Eintrag ok", T.validateRegistry([goodAC()]).length, 0);
check("validateRegistry: doppelter key erkannt", T.validateRegistry([goodAC(), goodAC()]).some(p => p.includes("key doppelt")), true);
check("validateRegistry: reservierter key erkannt", T.validateRegistry([{ ...goodAC(), key: "all" }]).some(p => p.includes("reserviert")), true);
const badItem = goodAC(); badItem.data.items.push({ ...it("i2", "k9", 1, 1, 1), protein: "12" });
const badP = T.validateRegistry([badItem]);
check("validateRegistry: unbekannte Kategorie erkannt", badP.some(p => p.includes("unbekannter Kategorie")), true);
check("validateRegistry: nicht-numerisches Makro erkannt", badP.some(p => p.includes("protein ist keine Zahl")), true);
const dupId = goodAC(); dupId.data.items.push(it("i1", "k1", 1, 1, 1));
check("validateRegistry: doppelte Item-id erkannt", T.validateRegistry([dupId]).some(p => p.includes("Item-id fehlt/doppelt")), true);
const grp = goodAC(); grp.switches = [{ id: "s1", label: "S1", def: true, filter: () => true, group: "g" }, { id: "s2", label: "S2", def: true, filter: () => true, group: "g" }];
check("validateRegistry: Gruppe mit 2× def:true erkannt", T.validateRegistry([grp]).some(p => p.includes("Gruppe g")), true);
const noEff = goodAC(); noEff.switches = [{ id: "s1", label: "S1", def: false }];
check("validateRegistry: Schalter ohne Wirkung erkannt", T.validateRegistry([noEff]).some(p => p.includes("ohne Wirkung")), true);
check("validateRegistry: BYO ohne Methoden erkannt", T.validateRegistry([{ ...goodAC(), key: "testbyo", kind: "byo", data: undefined }]).some(p => p.includes("BYO-Methode fehlt")), true);
check("validateRegistry: meldet Probleme aus r.validate()", T.validateRegistry([{ ...goodAC(), validate: () => ["Datenfehler X"] }]).some(p => p.includes("Datenfehler X")), true);
check("validateRegistry: force-Schalter nur als Liste von Zutat-ids und nur bei Build-Your-Own", (() => { const a = goodAC(); a.switches = [{ id: "f", label: "F", def: true, force: ["x"] }]; const b = goodAC(); b.switches = [{ id: "f", label: "F", def: true, force: "x" }]; return T.validateRegistry([a]).some(p => /force/.test(p)) && T.validateRegistry([b]).some(p => /force/.test(p)) && !T.validateRegistry([b]).some(p => /ohne Wirkung/.test(p)); })(), true);
check("switchForce: Zutat-ids der aktiven force-Schalter", T.switchForce({ switches: [{ id: "a", force: ["x", "y"] }, { id: "b", force: ["z"] }, { id: "c", filter: () => true }] }, { sw: { a: true, b: false, c: true } }).join() === "x,y", true);

// ── optimizeAC (generisch, Test-Restaurant) ──
sect("optimizeAC (Test-Restaurant)");
const TR = {
  key: "testr", name: "Test R", kind: "ac", gradient: ["#000", "#111"], label: "TEST", platform: "Lieferando", accurate: true, maxN: 5,
  data: {
    cats: [{ id: "mains", name: "Mains", on: true }, { id: "sides", name: "Sides", on: true }, { id: "desserts", name: "Desserts", on: false }, { id: "drinks", name: "Drinks", on: true, drink: true }],
    items: [
      it("m1", "mains", 60, 40, 15), it("m2", "mains", 50, 30, 20), it("s1", "sides", 20, 5, 5), it("s2", "sides", 10, 20, 3, { sauce: true }),
      it("d1", "desserts", 40, 5, 10), it("dr1", "drinks", 60, 40, 15), it("fish1", "mains", 45, 35, 10, { fish: true }),
    ],
  },
  switches: [
    { id: "noSauce", label: "No sauce", def: true, filter: x => !x.sauce },
    { id: "noFish", label: "No fish", def: false, inAll: true, filter: x => !x.fish },
    { id: "onlySides", label: "Only sides", def: false, overridesCats: true, filter: x => x.cat === "sides", group: "mode" },
    { id: "mustSide", label: "Must include a side", def: false, require: items => items.some(x => x.cat === "sides"), group: "mode" },
  ],
};
check("Test-Restaurant ist gültig", T.validateRegistry([TR]).length, 0);
const stTR = T.defaultRestoState(TR);
check("defaultRestoState: Kategorien = on", stTR.cats.mains === true && stTR.cats.desserts === false, true);
check("defaultRestoState: Schalter = def, maxN 5, sel null", stTR.sw.noSauce === true && stTR.sw.noFish === false && stTR.maxN === 5 && stTR.sel === null, true);
check("initRestoStates: ein State je Restaurant", Object.keys(T.initRestoStates([TR, goodAC()])).join(",") === "testr,testac", true);
const tTR = tgt(40, 60, 15); // = m1 (und = Getränk dr1)
const rTR = T.optimizeAC(TR, tTR, "macros", {}, stTR);
const allItems = res => res.flatMap(r => r.items);
check("optimizeAC: liefert Ergebnisse", rTR.length > 0, true);
check("Kategorien: inaktive Kategorie (desserts) nie im Pool", allItems(rTR).every(x => x.cat !== "desserts"), true);
check("drink: Getränk nie im Pool — auch bei exaktem Treffer + aktivem Chip", allItems(rTR).every(x => x.cat !== "drinks"), true);
check("filter: No sauce AN → kein sauce-Item", allItems(rTR).every(x => !x.sauce), true);
check("filter: No sauce AUS → sauce-Item möglich (Top-1 = m1+s2)", ids(T.optimizeAC(TR, tgt(60, 70, 18), "macros", {}, { ...stTR, sw: { ...stTR.sw, noSauce: false } })[0]) === "m1|s2", true);
check("Chips: nur desserts an → nur desserts", allItems(T.optimizeAC(TR, tTR, "macros", {}, { ...stTR, cats: { mains: false, sides: false, desserts: true, drinks: true } })).every(x => x.cat === "desserts"), true);
const rOnly = T.optimizeAC(TR, tTR, "macros", {}, { ...stTR, cats: { mains: false, sides: false, desserts: false, drinks: false }, sw: { ...stTR.sw, onlySides: true } });
check("overridesCats: 'Only sides' ignoriert die (ausgeschalteten) Chips", rOnly.length > 0 && allItems(rOnly).every(x => x.cat === "sides"), true);
check("overridesCats: andere Filter wirken weiter (No sauce)", allItems(rOnly).every(x => !x.sauce), true);
const rMust = T.optimizeAC(TR, tTR, "macros", {}, { ...stTR, sw: { ...stTR.sw, mustSide: true } });
check("require: 'Must include a side' → jedes Ergebnis mit Side", rMust.length > 0 && rMust.every(r => r.items.some(x => x.cat === "sides")), true);
const swG = T.toggleSwitch(TR, { noSauce: true, noFish: false, onlySides: true, mustSide: false }, "mustSide", true);
check("group: einer an → andere derselben Gruppe aus", swG.mustSide === true && swG.onlySides === false, true);
check("group: Schalter anderer/ohne Gruppe unberührt", swG.noSauce === true && swG.noFish === false, true);
const swOff = T.toggleSwitch(TR, swG, "mustSide", false);
check("group: Ausschalten schaltet nichts anderes an", swOff.mustSide === false && swOff.onlySides === false, true);
check("maxN aus dem State (1 → nur Singles)", T.optimizeAC(TR, tTR, "macros", {}, { ...stTR, maxN: 1 }).every(r => r.items.length === 1), true);
const stAll = T.allState(TR, 2);
check("allState: inAll überschreibt def (noFish), sonst def", stAll.sw.noFish === true && stAll.sw.noSauce === true && stAll.sw.onlySides === false, true);
check("allState: maxN vom All-Chip", stAll.maxN, 2);
check("Ausschluss: exakter Treffer m1 ausgeschlossen → nie im Ergebnis", ids(T.optimizeAC(TR, tTR, "macros", {}, stTR)[0]) === "m1" && allItems(T.optimizeAC(TR, tTR, "macros", {}, stTR, new Set(["m1"]))).every(x => x.id !== "m1"), true);
check("Ausschluss über runOptimize durchgereicht", allItems(T.runOptimize(TR, tTR, "macros", {}, stTR, new Set(["m1", "m2"]))).every(x => x.id !== "m1" && x.id !== "m2"), true);
check("excludablesFor (à la carte): alle Items außer Getränken", T.excludablesFor(TR).map(x => x.id).join(",") === "m1,m2,s1,s2,d1,fish1" && T.excludablesFor(TR)[0].group === "Mains", true);
check("switchPass: nur aktive filter-Schalter", T.switchPass(TR, stTR)(it("x", "mains", 1, 1, 1, { sauce: true })) === false && T.switchPass(TR, { sw: {} })(it("x", "mains", 1, 1, 1, { sauce: true })) === true, true);
// Preise, Preislimit und Pflicht-Produkte („Must include“ à la carte, User 16.09.2026)
const TRP = { ...TR, key: "testp", data: { cats: TR.data.cats, items: TR.data.items.map((x, i) => ({ ...x, price: [5, 4, 2, 1.5, 3, 2, 6][i] })) } };
check("Test-Restaurant mit Preisen gültig; Preis keine Zahl → gemeldet", T.validateRegistry([TRP]).length === 0 && T.validateRegistry([{ ...TRP, data: { cats: TR.data.cats, items: [{ ...TRP.data.items[0], price: "5" }] } }]).some(p => /price/.test(p)), true);
const rP1 = T.optimizeAC(TRP, tTR, "macros", {}, stTR);
check("Preise: jedes Ergebnis trägt price = Σ Item-Preise; ohne Preisdaten kein price", rP1.length > 0 && rP1.every(r => Math.abs(r.price - r.items.reduce((a, x) => a + x.price, 0)) < 1e-9) && rTR.every(r => r.price === undefined), true);
check("Preislimit 6 €: kein Ergebnis teurer; ohne Preisdaten wirkt das Limit nicht", (() => { const r = T.optimizeAC(TRP, { ...tTR, maxPrice: 6 }, "macros", {}, stTR); const r0 = T.optimizeAC(TR, { ...tTR, maxPrice: 1 }, "macros", {}, stTR); return r.length > 0 && r.every(x => x.price <= 6 + 1e-9) && rP1.some(x => x.price > 6) && r0.length === rTR.length; })(), true);
check("Preislimit unter dem Preis der Pflicht-Produkte → keine Ergebnisse", T.optimizeAC(TRP, { ...tTR, maxPrice: 4 }, "macros", {}, stTR, null, ["m1"]).length, 0);
const rIncAC = T.optimizeAC(TRP, tgt(50, 90, 20), "macros", {}, stTR, null, ["d1", "s2"]);
check("Pflicht-Produkte: in jeder Bestellung — auch aus ausgeschalteter Kategorie (d1) und am Schalter vorbei (s2 sauce)", rIncAC.length > 0 && rIncAC.every(r => r.items.some(x => x.id === "d1") && r.items.some(x => x.id === "s2")), true);
check("Pflicht-Produkte zählen zu „Max. items“ (maxN 3 → höchstens 1 Zusatz); maxN = Anzahl Pflicht → nur die Pflicht-Produkte", T.optimizeAC(TRP, tTR, "macros", {}, { ...stTR, maxN: 3 }, null, ["d1", "s2"]).every(r => r.items.length <= 3) && (() => { const r = T.optimizeAC(TRP, tTR, "macros", {}, { ...stTR, maxN: 2 }, null, ["d1", "s2"]); return r.length === 1 && ids(r[0]) === "d1|s2"; })(), true);
check("Pflicht-Produkt unbekannt oder Getränk → [] mit missing; ausgeschlossen → still ignoriert", (() => { const a = T.optimizeAC(TRP, tTR, "macros", {}, stTR, null, ["gibtsnicht"]); const b = T.optimizeAC(TRP, tTR, "macros", {}, stTR, null, ["dr1"]); const c = T.optimizeAC(TRP, tTR, "macros", {}, stTR, new Set(["m1"]), ["m1"]); return a.length === 0 && a.missing.join() === "gibtsnicht" && b.missing.join() === "dr1" && c.length > 0 && allItems(c).every(x => x.id !== "m1"); })(), true);
check("runOptimize reicht Pflicht-Produkte an à la carte durch; includablesFor (à la carte) = Ausschluss-Liste mit Rolle item", T.runOptimize(TRP, tTR, "macros", {}, stTR, new Set(), new Set(["s1"])).every(r => r.items.some(x => x.id === "s1")) && T.includablesFor(TRP).map(x => x.id + ":" + x.role).join(",") === "m1:item,m2:item,s1:item,s2:item,d1:item,fish1:item", true);
check("alaCarteCombos: maxN 0 mit Basis → nur die Basis; Basis über dem Preislimit → []", (() => { const b = TRP.data.items.slice(0, 2); const r = T.alaCarteCombos(tTR, "macros", {}, TRP.data.items, 0, { baseItems: b, priced: true }); return r.length === 1 && r[0].items.length === 2 && r[0].price === 9 && T.alaCarteCombos(tTR, "macros", {}, TRP.data.items, 3, { baseItems: b, priced: true, maxPrice: 8 }).length === 0; })(), true);
check("allow-Schalter: Items nur mit eingeschaltetem Schalter (à la carte + switchPass), Pflicht geht vorbei; validateRegistry kennt allow", (() => {
  const TRA = { ...TRP, key: "testa", switches: [...TR.switches, { id: "addFish", label: "Add fish", def: false, allow: x => !!x.fish }] };
  const off = T.optimizeAC(TRA, tgt(45, 35, 10), "macros", {}, T.defaultRestoState(TRA)), on = T.optimizeAC(TRA, tgt(45, 35, 10), "macros", {}, { ...T.defaultRestoState(TRA), sw: { ...T.defaultRestoState(TRA).sw, addFish: true } });
  const pick = T.optimizeAC(TRA, tgt(45, 35, 10), "macros", {}, T.defaultRestoState(TRA), null, ["fish1"]);
  const bad = { ...TRA, switches: [{ id: "a", label: "A", def: false, allow: "x" }] };
  return T.validateRegistry([TRA]).length === 0 && allItems(off).every(x => !x.fish) && allItems(on).some(x => x.fish) && pick.every(r => r.items.some(x => x.id === "fish1"))
    && T.switchPass(TRA, { sw: {} })(TRP.data.items[6]) === false && T.switchPass(TRA, { sw: { addFish: true } })(TRP.data.items[6]) === true && T.validateRegistry([bad]).some(p => /allow/.test(p));
})(), true);
check("acOrderSteps: orderNote an den Namen gehängt", (() => { const st1 = T.acOrderSteps([{ id: "n9", name: "9 Nuggets", orderNote: "Sauce 1/2, Sauce 2/2: Ohne Sauce" }, { id: "n9", name: "9 Nuggets", orderNote: "Sauce 1/2, Sauce 2/2: Ohne Sauce" }]); return st1.length === 1 && st1[0].l === "2×" && st1[0].v === "9 Nuggets — Sauce 1/2, Sauce 2/2: Ohne Sauce"; })(), true);
// À la carte mit Varianten (Die gruene Kaffeebohne, User 17.09.2026): Gericht (product) × Optionen (choices)
const vit = (id, prod, ch, carbs, protein, fat, price) => it(id, "mains", carbs, protein, fat, { name: prod + (ch.length ? " · " + ch.join(" · ") : ""), price, product: prod, productName: prod.toUpperCase(), choices: ch, orderName: prod.toUpperCase(), orderNote: "Opt: " + ch.join("/") });
const TRV = {
  key: "testv", name: "Test V", kind: "ac", gradient: ["#000", "#111"], label: "TESTV", platform: "Wolt", accurate: true, maxN: 5, switches: [],
  data: {
    cats: [{ id: "mains", name: "Mains", on: true }, { id: "sides", name: "Sides", on: true }],
    choices: [{ id: "p1", name: "Chicken", group: "Protein option" }, { id: "p2", name: "Tofu", group: "Protein option" }, { id: "c1", name: "Rice", group: "Carb option" }, { id: "c2", name: "Salad", group: "Carb option" }],
    items: [
      vit("b1_p1_c1", "b1", ["p1", "c1"], 80, 40, 10, 12), vit("b1_p1_c2", "b1", ["p1", "c2"], 10, 38, 9, 12), vit("b1_p2_c1", "b1", ["p2", "c1"], 82, 28, 16, 13), vit("b1_p2_c2", "b1", ["p2", "c2"], 12, 26, 15, 13),
      vit("b2_p1", "b2", ["p1"], 20, 30, 8, 10), vit("b2_p2", "b2", ["p2"], 22, 18, 14, 11),
      it("s1", "sides", 30, 5, 10, { price: 3 }), it("s2", "sides", 5, 20, 12, { price: 4 }), it("s3", "sides", 40, 2, 1, { price: 2 }),
    ],
  },
};
const stV = T.defaultRestoState(TRV);
check("Varianten: Test-Restaurant gültig; ungültige choices/product-Kollision gemeldet", T.validateRegistry([TRV]).length === 0 && T.validateRegistry([{ ...TRV, data: { ...TRV.data, items: [...TRV.data.items, vit("x", "b1", ["zz"], 1, 1, 1, 1)] } }]).some(p => /choices ungültig/.test(p)) && T.validateRegistry([{ ...TRV, data: { ...TRV.data, items: [...TRV.data.items, it("b1", "sides", 1, 1, 1, { price: 1 })] } }]).some(p => /kollidiert/.test(p)), true);
check("Varianten: Ausschluss-Liste = Gerichte (productName) + Optionen, Pflicht-Liste = nur Gerichte", T.excludablesFor(TRV).map(x => x.id + "=" + x.name).join(",") === "b1=B1,b2=B2,s1=s1,s2=s2,s3=s3,p1=Chicken,p2=Tofu,c1=Rice,c2=Salad" && T.includablesFor(TRV).map(x => x.id + ":" + x.role).join(",") === "b1:item,b2:item,s1:item,s2:item,s3:item", true);
check("Varianten: Ausschluss eines Gerichts entfernt alle Varianten, einer Option alle Varianten mit ihr", (() => { const a = T.optimizeAC(TRV, tgt(60, 90, 20), "macros", {}, stV, new Set(["b1"])); const b = T.optimizeAC(TRV, tgt(60, 90, 20), "macros", {}, stV, new Set(["p1"])); return a.length > 0 && allItems(a).every(x => x.product !== "b1") && b.length > 0 && allItems(b).every(x => !(x.choices || []).includes("p1")) && T.acExcluded(TRV.data.items[0], new Set(["c1"])) && !T.acExcluded(TRV.data.items[1], new Set(["c1"])); })(), true);
check("Varianten: Pflicht-Gericht → jede Bestellung enthält genau eine seiner Varianten als Basis (Optimizer wählt die Variante); alle Varianten ausgeschlossen → missing", (() => { const r = T.optimizeAC(TRV, tgt(70, 60, 25), "macros", {}, stV, null, ["b1"]); const m = T.optimizeAC(TRV, tgt(70, 60, 25), "macros", {}, stV, new Set(["p1", "p2"]), ["b1"]); return r.length > 0 && r.every(x => x.items.some(y => y.product === "b1")) && new Set(r.map(x => x.items.find(y => y.product === "b1").id)).size > 1 && m.length === 0 && m.missing.join() === "b1"; })(), true);
check("Varianten: Pflicht-Gericht exakt — bestes Ergebnis = vollständige Durchrechnung (Basis + 1 und + 2 Items, Makro + Kalorien, mit/ohne Preislimit)", (() => {
  const pool = TRV.data.items, vs = pool.filter(x => x.product === "b1");
  const cases = [[tgt(70, 60, 25), "macros", {}, null], [tgt(90, 150, 30), "macros", {}, null], [kcalT(900), "calories", { hp: true }, null], [tgt(80, 100, 25), "macros", {}, 20]];
  return cases.every(([tt, md, pp, mp]) => [2, 3].every(maxN => {
    let best = Infinity;
    const ok = items => mp == null || items.reduce((a, x) => a + x.price, 0) <= mp + 1e-9;
    for (const v of vs) { if (ok([v])) best = Math.min(best, T.score(T.sumN([v], 1), tt, md, pp)); for (let i = 0; i < pool.length; i++) { if (ok([v, pool[i]])) best = Math.min(best, T.score(T.sumN([v, pool[i]], 1), tt, md, pp)); if (maxN === 3) for (let j = i; j < pool.length; j++) if (ok([v, pool[i], pool[j]])) best = Math.min(best, T.score(T.sumN([v, pool[i], pool[j]], 1), tt, md, pp)); } }
    const r = T.optimizeAC(TRV, { ...tt, maxPrice: mp }, md, pp, { ...stV, maxN }, null, ["b1"]);
    return r.length > 0 && Math.abs(r[0].score - best) < 1e-9;
  }));
})(), true);
check("Varianten: wertgleiche Bestellungen (gleiche Gerichte, Nährwerte, Preis — z.B. Option bei Gericht A statt B getauscht) nur einmal; acOrderSteps nutzt orderName", (() => {
  const a = [TRV.data.items[4], TRV.data.items[5]], b = [TRV.data.items[5], TRV.data.items[4]];
  const r = T.optimizeAC(TRV, tgt(70, 60, 25), "macros", {}, stV);
  const st1 = T.acOrderSteps([TRV.data.items[1]]);
  return T.acVariantKey(a) === T.acVariantKey(b) && T.acVariantKey(a) !== T.acVariantKey([TRV.data.items[4]]) && new Set(r.map(x => T.acVariantKey(x.items))).size === r.length && st1[0].v === "B1 — Opt: p1/c2";
})(), true);

// ── Build-Your-Own-Schnittstelle (Stub) ──
sect("Build-Your-Own-Schnittstelle (Stub)");
let seenArgs = null;
const BYO = {
  key: "testbyo", name: "Test BYO", kind: "byo", gradient: ["#000", "#111"], label: "TEST BYO", platform: "Uber Eats", accurate: false, maxN: 5, switches: [],
  optimize: (t, mode, p, st, ex, r) => { seenArgs = { ex, r }; const parts = [it("base", "b", 50, 10, 5), it("prot", "p", 0, 30, 5)]; const n = T.sumN(parts, 1); return [{ key: "base+prot", items: parts, nutrition: n, score: T.score(n, t, mode, p) }]; },
  renderConfig: () => null, renderCard: () => null, renderPanel: () => null,
  orderSteps: () => [{ l: "Base", v: "base" }, { l: "Protein", v: "prot" }],
  searchEntries: () => [it("base", "b", 50, 10, 5, { name: "BYO Base" }), it("gar", "p", 0, 20, 2, { name: "Extra Garnelen" })],
  excludables: () => [{ id: "base", name: "BYO Base", group: "Base" }],
  summary: () => "Base + Protein",
};
check("BYO-Stub ist gültig", T.validateRegistry([BYO]).length, 0);
const exStub = new Set(["base"]);
const rB = T.runOptimize(BYO, tTR, "macros", {}, T.defaultRestoState(BYO), exStub);
check("runOptimize → BYO.optimize (mit Ausschluss-Set + Eintrag)", rB.length === 1 && rB[0].key === "base+prot" && seenArgs.ex === exStub && seenArgs.r === BYO, true);
check("resultKey: BYO-eigener key", T.resultKey(rB[0]) === "base+prot", true);
check("orderStepsFor → BYO.orderSteps", T.orderStepsFor(BYO, rB[0]).length, 2);
check("summarizeResult → BYO.summary", T.summarizeResult(BYO, rB[0]) === "Base + Protein", true);
check("excludablesFor → BYO.excludables", T.excludablesFor(BYO).length === 1 && T.excludablesFor(BYO)[0].id === "base", true);
const idxB = T.buildSearchIndex([BYO]);
check("Such-Index nutzt BYO.searchEntries (Schalentier gefiltert)", idxB.length === 1 && idxB[0].name === "BYO Base" && idxB[0].resto === "Test BYO", true);

// ── optimizeAll (All / Accurate) ──
sect("optimizeAll (All / Accurate)");
const TR2 = { ...TR, key: "testr2", name: "Test R2", accurate: false };
const cross = [TR, TR2, BYO];
const rAllT = T.optimizeAll(tTR, "macros", {}, 5, false, cross);
check("All: 1..20 Ergebnisse", rAllT.length > 0 && rAllT.length <= 20, true);
check("All: max. 1 Treffer pro Restaurant", new Set(rAllT.map(r => r._resto)).size === rAllT.length, true);
check("All: alle 3 Test-Restaurants vertreten", rAllT.length, 3);
check("All: nach Score sortiert", rAllT.every((r, i) => i === 0 || rAllT[i - 1].score <= r.score), true);
check("All: Treffer = bestes Ergebnis des Restaurants (Default-Kategorien + inAll)", ids(rAllT.find(r => r._resto === "testr")) === ids(T.optimizeAC(TR, tTR, "macros", {}, T.allState(TR, 5))[0]), true);
const tFish = tgt(35, 45, 10); // = fish1
check("Restaurant-Tab (def): Fisch-Item ist Top-1", ids(T.optimizeAC(TR, tFish, "macros", {}, stTR)[0]) === "fish1", true);
check("All: inAll (No fish an) filtert das Fisch-Item", T.optimizeAll(tFish, "macros", {}, 5, false, [TR]).every(r => r.items.every(x => !x.fish)), true);
check("All: Max-Items-Chip wird durchgereicht (1 → Singles)", T.optimizeAll(tTR, "macros", {}, 1, false, [TR, TR2]).every(r => r.items.length === 1), true);
check("All: Ausschluss-Listen je Restaurant gelten auch hier", T.optimizeAll(tTR, "macros", {}, 5, false, [TR, TR2], { testr: ["m1"] }).find(r => r._resto === "testr").items.every(x => x.id !== "m1") && ids(T.optimizeAll(tTR, "macros", {}, 5, false, [TR, TR2], { testr: ["m1"] }).find(r => r._resto === "testr2")) === "m1", true);
const rAccT = T.optimizeAll(tTR, "macros", {}, 5, true, cross);
check("Accurate: nur accurate:true", rAccT.length === 1 && rAccT[0]._resto === "testr", true);
const inAll = T.RESTAURANTS.filter(r => !r.skipAll);
const accReal = inAll.filter(r => r.accurate).map(r => r.key).sort().join(",");
check("Accurate (echte Registry): genau die accurate-Restaurants ohne skipAll", T.optimizeAll(tgt(65, 85, 20), "macros", {}, 5, true).map(r => r._resto).sort().join(",") === accReal, true);
check("All (echte Registry): 1 Treffer je Restaurant; skipAll (Supermarkt, Pre-selected meals, Knuspr) bleibt draußen", T.optimizeAll(tgt(65, 85, 20), "macros", {}, 5, false).length === inAll.length && inAll.length === T.RESTAURANTS.length - 3 && !T.optimizeAll(tgt(65, 85, 20), "macros", {}, 5, false).some(r => r._resto === "edeka" || r._resto === "meals" || r._resto === "knuspr"), true);

// ── SEARCH_INDEX / searchItems / matchesQuery ──
sect("SEARCH_INDEX / searchItems / matchesQuery");
check("SEARCH_INDEX automatisch aus der Registry", T.SEARCH_INDEX.length > 0 && T.SEARCH_INDEX.length === T.buildSearchIndex(T.RESTAURANTS).length, true);
check("SEARCH_INDEX: jeder Eintrag mit resto + name + 8 Makros", T.SEARCH_INDEX.every(x => x.resto && x.name && T.KEYS.every(k => typeof x[k] === "number")), true);
check("SEARCH_INDEX: kein Schalentier", T.SEARCH_INDEX.every(x => !T.isShellfish(x)), true);
check("SEARCH_INDEX: keine Duplikate (resto|name|kcal)", new Set(T.SEARCH_INDEX.map(x => x.resto + "|" + x.name + "|" + x.kcal)).size === T.SEARCH_INDEX.length, true);
const dupR = { ...TR, data: { cats: TR.data.cats, items: [...TR.data.items, { ...TR.data.items[0], id: "m1b" }] } };
check("buildSearchIndex: exakte Duplikate entfernt", T.buildSearchIndex([dupR]).length === T.buildSearchIndex([TR]).length, true);
const IDX = T.buildSearchIndex([{ ...TR, key: "u1", name: "Café Müller", data: { cats: [{ id: "k", name: "K", on: true }], items: [
  it("x1", "k", 50, 10, 10, { name: "Hähnchen Bowl" }), it("x2", "k", 30, 5, 5, { name: "Süßkartoffel-Pommes" }),
  it("x3", "k", 40, 8, 12, { name: "Kaesespaetzle" }), it("x4", "k", 20, 2, 1, { name: "Weißwurst Brezel Menü" }),
  it("x5", "k", 45, 10, 5, { name: "Muesli" }), it("x6", "k", 10, 1, 1, { name: "Bowl" }), it("x7", "k", 30, 20, 5, { name: "Garnelen Bowl" }) ] } }]);
const names = (q, lim) => T.searchItems(q, lim, IDX).map(x => x.name);
check("searchItems: leere Query → []", T.searchItems("", 60, IDX).length, 0);
check("searchItems: Umlaut-Query ('hähnchen')", names("hähnchen").includes("Hähnchen Bowl"), true);
check("searchItems: ae findet ä ('haehnchen')", names("haehnchen").includes("Hähnchen Bowl"), true);
check("searchItems: ohne Umlaut findet ä ('hahnchen')", names("hahnchen").includes("Hähnchen Bowl"), true);
check("searchItems: ue + ss finden ü + ß ('suesskartoffel')", names("suesskartoffel").includes("Süßkartoffel-Pommes"), true);
check("searchItems: ä-Query findet ae-Schreibweise ('käsespätzle')", names("käsespätzle").includes("Kaesespaetzle"), true);
check("searchItems: 'weißwurst' und 'weisswurst'", names("weißwurst").includes("Weißwurst Brezel Menü") && names("weisswurst").includes("Weißwurst Brezel Menü"), true);
check("searchItems: ü-Query findet ue ('müsli' → Muesli)", names("müsli").includes("Muesli"), true);
check("searchItems: Mehrwort-AND ('bowl hähnchen')", names("bowl hähnchen").join("|") === "Hähnchen Bowl", true);
check("searchItems: Restaurantname matcht ('mueller' → alle)", names("mueller").length === IDX.length, true);
check("searchItems: kürzester Name zuerst ('bowl')", names("bowl")[0] === "Bowl", true);
check("searchItems: respektiert limit", names("k", 2).length <= 2, true);
check("searchItems: Schalentier nicht im Index ('garnelen')", names("garnelen").length, 0);
check("matchesQuery: leer = Treffer, Umlaute, alle Begriffe", T.matchesQuery("Röstzwiebeln, 20 g", "") && T.matchesQuery("Röstzwiebeln, 20 g", "roestzw") && T.matchesQuery("Röstzwiebeln, 20 g", "rost 20") && !T.matchesQuery("Röstzwiebeln, 20 g", "rost 50"), true);

// ── orderTotal ──
sect("orderTotal");
const oi1 = { kcal: 100, fat: 5, sat: 1, carbs: 10, sugars: 2, fibre: 1, protein: 8, salt: 0.5 };
const oi2 = { kcal: 200, fat: 10, sat: 2, carbs: 20, sugars: 4, fibre: 2, protein: 16, salt: 1 };
const ot = T.orderTotal([{ item: oi1, qty: 2 }, { item: oi2, qty: 1 }]);
check("orderTotal kcal (2×100 + 1×200 = 400)", ot.kcal, 400);
check("orderTotal protein (2×8 + 1×16 = 32)", ot.protein, 32);
check("orderTotal salt (2×0.5 + 1×1 = 2)", ot.salt, 2);
check("orderTotal Rundung 1 Dezimale (3×0.33 → 1)", T.orderTotal([{ item: { salt: 0.33 }, qty: 3 }]).salt, 1);
check("orderTotal leere Bestellung → alles 0", T.orderTotal([]).kcal === 0 && T.orderTotal([]).protein === 0, true);

// ── comboLabel / acOrderSteps / resultKey ──
sect("comboLabel / acOrderSteps / resultKey");
check("comboLabel: '2× a + b'", T.comboLabel([A, A, Bq]) === "2× a + b", true);
const steps = T.acOrderSteps([A, Bq, A]);
check("acOrderSteps: Mengen + Reihenfolge des ersten Auftretens", steps.length === 2 && steps[0].l === "2×" && steps[0].v === "a" && steps[1].l === "1×" && steps[1].v === "b", true);
check("resultKey: sortierte ids, reihenfolgeunabhängig", T.resultKey({ items: [Bq, A] }) === "a|b" && T.resultKey({ items: [A, Bq] }) === "a|b", true);
check("resultKey: null → null", T.resultKey(null) === null, true);

// ── Bowl-Engine (generisch, Test-Menü) ──
sect("Bowl-Engine (bowlCombos, Test-Menü)");
const opt = (id, group, carbs, protein, fat, more) => Object.assign({ id, name: id, short: id, group, ing: (more && more.ing) || id, maxQty: 1, price: 1, kcal: 4 * carbs + 4 * protein + 9 * fat, fat, sat: 0, carbs, sugars: 0, fibre: 0, protein, salt: 0 }, more || {});
// reis_h = halbe Portion Reis (halbe Menge, halber Preis) · bohnen = steht in der Protein-Gruppe, zählt aber als Extra (wie Edamame bei Uber Eats)
const TMENU = { item: "Test Bowl", basePrice: 2, groups: [
  { id: "base", name: "Basis", min: 0, max: 3, none: null, options: [opt("reis", "base", 60, 6, 1, { maxQty: 4, price: 2.5 }), opt("reis_h", "base", 30, 3, 0.5, { ing: "reis", half: true, maxQty: 4, price: 1.25 }), opt("salat", "base", 3, 1, 0, { maxQty: 4, price: 2 }), opt("nudeln", "base", 45, 20, 4, { price: 3.5 })] },
  { id: "protein", name: "Proteine", min: 0, max: 10, none: null, options: [opt("huhn", "protein", 1, 23, 3, { maxQty: 10, price: 3 }), opt("tofu", "protein", 3, 12, 7, { maxQty: 10, price: 2.5 }), opt("lachs", "protein", 0, 20, 14, { price: 4 }), opt("bohnen", "protein", 8, 10, 1, { role: "extra", maxQty: 5, price: 1.5 })] },
  { id: "extra", name: "Extras", min: 0, max: 30, none: null, options: [opt("huhn_x", "extra", 1, 23, 3, { ing: "huhn", price: 3 }), opt("ei", "extra", 0, 7, 5), opt("mais", "extra", 6, 1, 1), opt("nuss", "extra", 1, 3, 13, { crunch: true }), opt("avo", "extra", 1, 1, 4, { price: 1.5 }), opt("garnele", "extra", 0, 18, 1, { name: "Garnelen, 50 g" }), opt("pfeffer", "extra", 0, 0, 0, { price: 0 })] },
  { id: "dip", name: "Dip", min: 1, max: 1, none: "Ohne Dip", options: [opt("curry", "dip", 8, 0, 30, { price: 2 }), opt("tzatziki", "dip", 5, 11, 0, { price: 2 })] },
] };
const tB = tgt(60, 70, 18);
const rTB = T.bowlCombos(TMENU, tB, "macros", {}, { cap: 2, maxExtras: 3 });
const cnt = (r, role) => r.parts.filter(pt => T.bowlRole(pt.opt) === role).reduce((s, pt) => s + pt.qty, 0);
const ingHU = r => { const m = {}; for (const pt of r.parts) if (["base", "protein"].includes(T.bowlRole(pt.opt))) m[pt.opt.ing] = (m[pt.opt.ing] || 0) + (pt.opt.half ? 1 : 2) * pt.qty; return m; };
check("bowlCombos: liefert Ergebnisse (≤ 20)", rTB.length > 0 && rTB.length <= 20, true);
check("jede Bowl: ≥1 Base und ≥1 Protein (nach Rolle)", rTB.every(r => cnt(r, "base") >= 1 && cnt(r, "protein") >= 1), true);
check("Portionen-Deckel je Zutat (cap 2 = höchstens 2 ganze Portionen, halbe = ½), Extras je 1×", rTB.every(r => Object.values(ingHU(r)).every(v => v <= 4) && r.parts.every(pt => T.bowlRole(pt.opt) !== "extra" || pt.qty === 1)), true);
check("Gruppen-Maximum Basis (max 3 Auswahlen)", T.bowlCombos(TMENU, tgt(30, 400, 5), "macros", {}, { cap: 4, maxExtras: 0 }).every(r => cnt(r, "base") <= 3), true);
check("maxQty der Option (nudeln 1×)", T.bowlCombos(TMENU, tgt(200, 200, 30), "macros", {}, { cap: 4, maxExtras: 5 }).every(r => r.parts.every(pt => pt.opt.id !== "nudeln" || pt.qty <= 1)), true);
check("maxExtras 3 / 0", rTB.every(r => cnt(r, "extra") <= 3) && T.bowlCombos(TMENU, tB, "macros", {}, { cap: 2, maxExtras: 0 }).every(r => cnt(r, "extra") === 0), true);
check("Protein-Duplikat unter Extras wird nie genutzt (läuft über die Protein-Rolle)", T.bowlCombos(TMENU, tgt(150, 60, 10), "macros", {}, { cap: 4, maxExtras: 5 }).every(r => r.parts.every(pt => pt.opt.id !== "huhn_x")), true);
check("höchstens ein Dip", rTB.every(r => r.items.filter(x => T.bowlRole(x) === "dip").length <= 1), true);
check("Schalentier-Option nie im Ergebnis", T.bowlCombos(TMENU, tgt(80, 60, 5), "macros", {}, { cap: 2, maxExtras: 5 }).every(r => r.items.every(x => x.id !== "garnele")), true);
check("Option ohne Nährwerte (alles 0) wird nie vorgeschlagen (keine Doppel-Ergebnisse)", T.bowlCombos(TMENU, tB, "macros", {}, { cap: 2, maxExtras: 5 }).every(r => r.items.every(x => x.id !== "pfeffer")), true);
check("keep-Filter wirkt (keine Dips / kein Crunch)", T.bowlCombos(TMENU, tB, "macros", {}, { cap: 2, maxExtras: 3, keep: x => T.bowlRole(x) !== "dip" && !x.crunch }).every(r => !r.dip && r.items.every(x => !x.crunch)), true);
check("Pflicht nicht erfüllbar (keine Base erlaubt) → keine Ergebnisse", T.bowlCombos(TMENU, tB, "macros", {}, { cap: 2, maxExtras: 3, keep: x => x.group !== "base" }).length, 0);
check("nutrition = sumN der Items, Score darauf, sortiert", rTB.every(r => JSON.stringify(r.nutrition) === JSON.stringify(T.sumN(r.items, 1)) && Math.abs(r.score - T.score(r.nutrition, tB, "macros", {})) < 1e-12) && rTB.every((r, i) => i === 0 || rTB[i - 1].score <= r.score), true);
check("Keys eindeutig und stabil", new Set(rTB.map(r => r.key)).size === rTB.length && JSON.stringify(rTB.map(r => r.key)) === JSON.stringify(T.bowlCombos(TMENU, tB, "macros", {}, { cap: 2, maxExtras: 3 }).map(r => r.key)), true);
check("exakter Treffer wird gefunden (reis + huhn + ei + tzatziki)", (() => { const tt = tgt(6 + 23 + 7 + 11, 60 + 1 + 0 + 5, 1 + 3 + 5 + 0); const r0 = T.bowlCombos(TMENU, tt, "macros", {}, { cap: 2, maxExtras: 3 })[0]; return r0.score < 1e-9 && r0.key === "reisx1+huhnx1+eix1|tzatziki"; })(), true);
// Rollen: role überschreibt die Gruppe
check("Rolle: Option der Protein-Gruppe mit role extra (Bohnen) erfüllt „≥1 Protein“ nicht", T.bowlCombos(TMENU, tB, "macros", {}, { cap: 2, maxExtras: 3, keep: x => x.group !== "protein" || x.id === "bohnen" }).length, 0);
check("Rolle extra zählt als Extra (maxExtras 0 → nie Bohnen; exakter Treffer mit Bohnen als Extra)", T.bowlCombos(TMENU, tgt(80, 60, 10), "macros", {}, { cap: 2, maxExtras: 0 }).every(r => r.items.every(x => x.id !== "bohnen")) && (() => { const r0 = T.bowlCombos(TMENU, tgt(6 + 23 + 10, 60 + 1 + 8, 1 + 3 + 1), "macros", {}, { cap: 2, maxExtras: 2 })[0]; return r0.rawScore < 1e-9 && r0.parts.some(pt => pt.opt.id === "bohnen" && pt.qty === 1); })(), true);
// Halbe Portionen
const rHalf = T.bowlCombos(TMENU, tgt(40, 150, 15), "macros", {}, { cap: 3, maxExtras: 2 });
check("halbe Portion neben erlaubter ganzer höchstens 1× (2 halbe = 1 ganze → keine Doppel-Ergebnisse)", rHalf.length > 0 && rHalf.every(r => r.parts.every(pt => !pt.opt.half || pt.qty === 1)), true);
check("ganze Portion ausgeschlossen → halbe darf mehrfach (bis zum Deckel: cap 2 = 4 halbe)", (() => { const r = T.bowlCombos(TMENU, tgt(12, 120, 3), "macros", {}, { cap: 2, maxExtras: 0, keep: x => !["reis", "salat", "nudeln"].includes(x.id) }); return r.length > 0 && r.some(x => x.parts.some(pt => pt.opt.id === "reis_h" && pt.qty >= 2)) && r.every(x => x.parts.every(pt => pt.opt.id !== "reis_h" || pt.qty <= 4)); })(), true);
check("Deckel in halben Portionen: cap 1 → nie ganze + halbe derselben Zutat", T.bowlCombos(TMENU, tgt(30, 200, 10), "macros", {}, { cap: 1, maxExtras: 1 }).every(r => !(r.parts.some(pt => pt.opt.id === "reis") && r.parts.some(pt => pt.opt.id === "reis_h"))), true);
// Preise + Preislimit
const priceOf = (menu, r) => Math.round((menu.basePrice + r.parts.reduce((s, pt) => s + pt.opt.price * pt.qty, 0) + (r.dip ? r.dip.price : 0)) * 100) / 100;
check("Preis = Grundpreis + Σ Optionspreise × Menge (inkl. Dip)", rTB.every(r => typeof r.price === "number" && Math.abs(r.price - priceOf(TMENU, r)) < 1e-9), true);
const rP = T.bowlCombos(TMENU, tB, "macros", {}, { cap: 2, maxExtras: 3, maxPrice: 9 });
check("Preislimit 9 €: Ergebnisse vorhanden, keines teurer — ohne Limit gibt es teurere", rP.length > 0 && rP.every(r => r.price <= 9 + 1e-9) && rTB.some(r => r.price > 9), true);
check("Preislimit unter dem Grundpreis → keine Bowl", T.bowlCombos(TMENU, tB, "macros", {}, { cap: 2, maxExtras: 3, maxPrice: 1.99 }).length, 0);
check("Preislimit null / leer = kein Limit", [null, undefined, ""].every(v => JSON.stringify(T.bowlCombos(TMENU, tB, "macros", {}, { cap: 2, maxExtras: 3, maxPrice: v }).map(r => r.key)) === JSON.stringify(rTB.map(r => r.key))), true);
check("bowlEuro: „€12.50“", T.bowlEuro(12.5) === "€12.50" && T.bowlEuro(0) === "€0.00", true);
// Mindestpreis (User 29.11.2026: „wie Max Price auch noch Minimum Price … bei compleat Wolt“): harte Untergrenze inkl. Grundpreis
const rMinP = T.bowlCombos(TMENU, tB, "macros", {}, { cap: 2, maxExtras: 3, minPrice: 14 }), rMinMax = T.bowlCombos(TMENU, tB, "macros", {}, { cap: 2, maxExtras: 3, minPrice: 12, maxPrice: 13 });
check("Mindestpreis 14 €: Ergebnisse vorhanden, keines billiger — ohne Grenze gibt es billigere; mit Preislimit 13 € und Mindestpreis 12 € nur dazwischen; Mindestpreis über dem Preislimit → keine Bowl; null/leer/unter dem Grundpreis = keine Grenze",
  rMinP.length > 0 && rMinP.every(r => r.price >= 14 - 1e-9 && Math.abs(r.price - priceOf(TMENU, r)) < 1e-9) && rTB.some(r => r.price < 14) && rMinMax.length > 0 && rMinMax.every(r => r.price >= 12 - 1e-9 && r.price <= 13 + 1e-9) &&
  T.bowlCombos(TMENU, tB, "macros", {}, { cap: 2, maxExtras: 3, minPrice: 14, maxPrice: 13 }).length === 0 &&
  [null, undefined, "", 1.5].every(v => JSON.stringify(T.bowlCombos(TMENU, tB, "macros", {}, { cap: 2, maxExtras: 3, minPrice: v }).map(r => r.key)) === JSON.stringify(rTB.map(r => r.key))), true);
check("Arbeitsbudget: winziges Budget → Suche endet früh mit Flag approx, Regeln bleiben erfüllt", (() => { const r = T.bowlCombos(TMENU, tB, "macros", {}, { cap: 2, maxExtras: 3, maxWork: 40 }); return r.approx === true && r.length > 0 && r.every(x => cnt(x, "base") >= 1 && cnt(x, "protein") >= 1 && Object.values(ingHU(x)).every(v => v <= 4)); })(), true);
check("Arbeitsbudget: normale Suche ohne approx-Flag; raw-Rangliste trägt das Flag ebenfalls", rTB.approx === undefined && T.bowlCombos(TMENU, tB, "macros", {}, { cap: 2, maxExtras: 3, raw: true, maxWork: 40 }).approx === true && T.BOWL_MAX_WORK > 1e6, true);

// Vollständige Durchrechnung mit identischen Regeln (Rollen, halbe Portionen, Deckel, Preislimit) — Referenz für die Exaktheit der Suche:
// die 30 besten Roh-Scores, aufsteigend
function exhaustiveBowl(menu, t, mode, p, o) {
  const role = x => x.role || x.group;
  const keep = x => !T.isShellfish(x) && (!o.keep || o.keep(x));
  const need = Object.assign({ base: true, protein: true }, menu.require || {});
  const inc = new Set(o.include || []);
  const all = menu.groups.flatMap(g => g.options.map(x => ({ x, g })));
  const vec = x => T.KEYS.map(k => x[k] || 0);
  const cents = x => Math.round((x.price || 0) * 100);
  const Z = () => [0, 0, 0, 0, 0, 0, 0, 0];
  const fixed = menu.fixed || [];
  if (fixed.some(x => T.isShellfish(x))) return [];
  const gmax = { base: Infinity, protein: Infinity };
  let emax = Infinity;
  for (const { x, g } of all) { const r = role(x); if (r in gmax) gmax[r] = Math.min(gmax[r], g.max); else if (r === "extra" && !g.own) emax = Math.min(emax, g.max); }
  const protIngs = menu.proteinExtras ? new Set() : new Set(all.filter(({ x }) => role(x) === "protein").map(({ x }) => x.ing));
  // Pflicht-Zutaten: Rolle laut Menü (nur pickRoles; Wolt-Duplikate unter Extras zählen nicht)
  const incRole = new Map();
  for (const { x } of all) if (inc.has(x.ing) && (!menu.pickRoles || menu.pickRoles.includes(role(x))) && !(role(x) === "extra" && protIngs.has(x.ing)) && !incRole.has(x.ing)) incRole.set(x.ing, role(x));
  for (const ing of inc) if (!incRole.has(ing)) return [];
  // Welche Werte den Score ändern können — unabhängig von bowlScoreKeys durch Stören von scoreVec ermittelt
  let sd = 11;
  const rr = () => (sd = (sd * 16807) % 2147483647) / 2147483647;
  const matters = T.KEYS.map((_, k) => { for (let i = 0; i < 40; i++) { const n = T.KEYS.map(() => rr() * 300 + 1); const n2 = n.slice(); n2[k] += 0.5 + rr() * 40; if (Math.abs(T.scoreVec(n2, t, mode, p) - T.scoreVec(n, t, mode, p)) > 1e-12) return true; } return false; });
  // fester Anteil: Bestandteile ohne Auswahl + Pflicht-Extras
  const off = Z();
  let offPc = 0;
  const addOff = x => { const v = vec(x); for (let k = 0; k < 8; k++) off[k] += v[k]; offPc += cents(x); };
  fixed.forEach(addOff);
  const EA = all.filter(({ x }) => role(x) === "extra" && keep(x) && !protIngs.has(x.ing));
  const forced = [];
  for (const ing of inc) if (incRole.get(ing) === "extra") { const e = EA.find(y => y.x.ing === ing); if (!e) return []; forced.push(e); }
  for (const g of menu.groups) if (g.own && forced.filter(e => e.g.id === g.id).length > g.max) return [];
  forced.forEach(e => addOff(e.x));
  const budget = (o.maxPrice == null ? Infinity : Math.round(o.maxPrice * 100) - Math.round((menu.basePrice || 0) * 100)) - offPc;
  if (budget < 0) return [];
  const minB = (o.minPrice == null || o.minPrice === "" ? -Infinity : Math.round(o.minPrice * 100) - Math.round((menu.basePrice || 0) * 100)) - offPc; // Mindestpreis
  // Kern je Portionen-Rolle: je Zutat ganze Optionen (auch Varianten) je ≤ min(maxQty, cap) + halbe (≤ 1 neben erlaubter ganzer, sonst
  // ≤ min(maxQty, 2·cap)), 2·Σganze + halbe ≤ 2·cap; Pflicht-Zutaten der Rolle brauchen mindestens eine Portion
  const capH = ing => Math.max(0, Math.min(2 * o.cap, (o.capMax || {})[ing] == null ? Infinity : o.capMax[ing]) - ((o.capUsed || {})[ing] || 0)); // Rest-Deckel je Zutat (capMax, capUsed)
  const coreCombos = r => {
    const byIng = new Map();
    for (const { x } of all) if (role(x) === r && keep(x)) { const e = byIng.get(x.ing) || { full: [], half: null }; if (x.half) e.half = x; else e.full.push(x); byIng.set(x.ing, e); }
    const must = [...incRole].filter(([, rr2]) => rr2 === r).map(([ing]) => ing);
    if (must.some(ing => !byIng.has(ing))) return null;
    let out = [{ n: Z(), c: 0, pc: 0, sat: 0 }];
    for (const [ing, { full, half }] of byIng) {
      let fv = [{ q: 0, hu: 0, n: Z(), pc: 0 }];
      for (const f of full) {
        const nx = [];
        for (const s0 of fv) for (let a = 0; a <= Math.min(f.maxQty || 1, Math.floor(capH(ing) / 2)); a++) {
          if (s0.hu + 2 * a > capH(ing)) continue;
          const v = vec(f);
          nx.push({ q: s0.q + a, hu: s0.hu + 2 * a, n: s0.n.map((y, k) => y + v[k] * a), pc: s0.pc + cents(f) * a });
        }
        fv = nx;
      }
      const bMax = half ? Math.min(half.maxQty || 1, full.length ? 1 : capH(ing)) : 0;
      const isMust = must.includes(ing), nx = [];
      for (const s0 of out) for (const fq of fv) for (let b = 0; b <= bMax; b++) {
        if (fq.hu + b > capH(ing) || s0.c + fq.q + b > gmax[r]) continue;
        const n = s0.n.map((y, k) => y + fq.n[k]);
        if (b) { const v = vec(half); for (let k = 0; k < 8; k++) n[k] += v[k] * b; }
        nx.push({ n, c: s0.c + fq.q + b, pc: s0.pc + fq.pc + (b ? cents(half) * b : 0), sat: s0.sat + (isMust && fq.q + b > 0 ? 1 : 0) });
      }
      out = nx;
    }
    return out.filter(s0 => s0.c >= (need[r] ? 1 : 0) && s0.sat === must.length);
  };
  const bc = coreCombos("base"), pc = coreCombos("protein");
  if (!bc || !pc) return [];
  // Einzelauswahl (dip, side): keine oder eine Option; Pflicht-Zutat → nur deren Varianten
  const choice = r => {
    const opts = all.filter(({ x }) => role(x) === r && keep(x)).map(({ x }) => x);
    const must = [...incRole].filter(([, rr2]) => rr2 === r).map(([ing]) => ing);
    if (must.length > 1) return null;
    if (must.length === 1) { const v = opts.filter(x => x.ing === must[0]); return v.length ? v : null; }
    if (need[r]) return opts.length ? opts : null; // Pflicht-Rolle (require.side / require.dip): genau eine Option
    return [null, ...opts];
  };
  const D = choice("dip"), SD = choice("side");
  if (!D || !SD) return [];
  // freie Extras: keine Pflicht-Extras, keine pick-Optionen, nur mit Wirkung auf den Score; Grenzen je Klasse (Extras-Chip bzw. own-Gruppe)
  const E = EA.filter(e => incRole.get(e.x.ing) !== "extra" && !e.x.pick && vec(e.x).some((v, k) => v > 0 && matters[k]));
  const maxE = Math.max(0, Math.min(emax, o.maxExtras == null ? Infinity : o.maxExtras) - forced.filter(e => !e.g.own).length);
  const capOf = key => key === "" ? maxE : menu.groups.find(g => g.id === key).max - forced.filter(e => e.g.id === key).length;
  const es = [], used = new Map();
  const rec = (i, n, pr) => {
    es.push({ n, pr, k: i === 0 && !n.some(v => v !== 0) && pr === 0 && !es.length ? 0 : 1 }); // k = 0 nur für die leere Extras-Teilmenge (erster Eintrag)
    for (let j = i; j < E.length; j++) {
      const key = E[j].g.own ? E[j].g.id : "", c = used.get(key) || 0;
      if (c >= capOf(key)) continue;
      used.set(key, c + 1);
      const v = vec(E[j].x);
      rec(j + 1, n.map((x, k) => x + v[k]), pr + cents(E[j].x));
      used.set(key, c);
    }
  };
  rec(0, Z(), 0);
  const top = [], n = Z();
  let thr = Infinity;
  for (const d of D) for (const sd2 of SD) {
    const cv = off.slice(), cpc = (d ? cents(d) : 0) + (sd2 ? cents(sd2) : 0);
    for (const x of [d, sd2]) if (x) { const v = vec(x); for (let k = 0; k < 8; k++) cv[k] += v[k]; }
    for (const bn of bc) for (const pn of pc) {
      const cp = bn.pc + pn.pc + cpc;
      if (cp > budget) continue;
      const cn = cv.map((x, k) => x + bn.n[k] + pn.n[k]);
      for (const en of es) {
        if (cp + en.pr > budget || cp + en.pr < minB) continue;
        if (!en.k && !d && !sd2 && !bn.c && !pn.c && !fixed.length && !forced.length) continue; // nichts gewählt = keine Bestellung
        for (let k = 0; k < 8; k++) n[k] = cn[k] + en.n[k];
        const sc = T.scoreVec(n, t, mode, p);
        if (sc >= thr) continue;
        let i = top.length;
        top.push(sc);
        while (i > 0 && top[i - 1] > sc) { top[i] = top[i - 1]; i--; }
        top[i] = sc;
        if (top.length > 30) top.pop();
        if (top.length === 30) thr = top[29];
      }
    }
  }
  return top;
}
// Exaktheits-Vergleiche ohne Zeitbudget (sonst hinge das Ergebnis von der Rechnergeschwindigkeit ab)
const rawTop = (menu, t, mode, p, o) => T.bowlCombos(menu, t, mode, p, Object.assign({ maxMs: Infinity }, o, { raw: true })).map(r => r.rawScore);
const sameTop = (a, b) => a.length === b.length && a.every((s, i) => Math.abs(s - b[i]) < 1e-9);
check("Mindestpreis: Top 30 = vollständige Durchrechnung (Test-Menü: Makro- und Kalorien-Modus mit/ohne Präferenzen, mit Preislimit, Pflicht-Zutat, halben Portionen; kleine Ziele, bei denen nur eine schlechtere Portion den Mindestpreis erreicht)", (() => {
  const ok = (tt, md, pp, oo) => sameTop(rawTop(TMENU, tt, md, pp, oo), exhaustiveBowl(TMENU, tt, md, pp, oo));
  return ok(tB, "macros", {}, { cap: 2, maxExtras: 3, minPrice: 14 }) && ok(tgt(30, 40, 10), "macros", {}, { cap: 2, maxExtras: 3, minPrice: 16 }) && ok(tgt(20, 20, 5), "macros", {}, { cap: 3, maxExtras: 2, minPrice: 18 }) &&
    ok(tB, "macros", {}, { cap: 3, maxExtras: 2, minPrice: 12, maxPrice: 15 }) && ok(kcalT(500), "calories", { hp: true, lf: true }, { cap: 2, maxExtras: 3, minPrice: 13 }) &&
    ok(kcalT(400), "calories", {}, { cap: 2, maxExtras: 3, minPrice: 15 }) && ok(tB, "macros", {}, { cap: 2, maxExtras: 3, minPrice: 14, include: ["tofu"] }) &&
    ok(tgt(40, 150, 15), "macros", {}, { cap: 3, maxExtras: 2, minPrice: 17 }) && ok(tgt(30, 40, 10, { fibMin: 5 }), "macros", {}, { cap: 2, maxExtras: 3, minPrice: 15 });
})(), true);
const rawT = T.bowlCombos(TMENU, tB, "macros", {}, { cap: 2, maxExtras: 3, raw: true });
check("opts.raw: Rangliste { key, rawScore, price } mit 30 Einträgen, aufsteigend, Keys eindeutig", rawT.length === 30 && rawT.every((x, i) => typeof x.key === "string" && typeof x.price === "number" && (i === 0 || rawT[i - 1].rawScore <= x.rawScore)) && new Set(rawT.map(x => x.key)).size === 30, true);
const oT = { cap: 3, maxExtras: 4 };
let exOkT = 0; const exTargets = [tgt(60, 70, 18), tgt(35, 130, 8), tgt(110, 40, 30), tgt(45, 90, 45), tgt(70, 20, 12, { fibMin: 5, sMax: 1 })];
for (const tt of exTargets) if (sameTop(rawTop(TMENU, tt, "macros", {}, oT), exhaustiveBowl(TMENU, tt, "macros", {}, oT))) exOkT++;
check("Makro-Modus: Top 30 = vollständige Durchrechnung (Test-Menü mit halber Portion + Rollen, 5 Ziele)", exOkT, exTargets.length);
let exKT = 0; const exKTargets = [[kcalT(450), { hp: true, lf: true }], [kcalT(700), { hc: true, lf: true }], [kcalT(900), { lc: true, hp: true }], [kcalT(350), { lp: true, hf: true }], [kcalT(520, { fibMin: 3, sMax: 1 }), { hp: true }], [kcalT(600), {}]];
for (const [tt, pp] of exKTargets) if (sameTop(rawTop(TMENU, tt, "calories", pp, oT), exhaustiveBowl(TMENU, tt, "calories", pp, oT))) exKT++;
check("Kalorien-Modus mit/ohne Präferenzen: Top 30 = vollständige Durchrechnung (Test-Menü, 6 Ziele)", exKT, exKTargets.length);
let exPT = 0; const exPTargets = [[tgt(60, 70, 18), "macros", {}, 8], [tgt(35, 130, 8), "macros", {}, 9.5], [tgt(110, 40, 30), "macros", {}, 11], [kcalT(700), "calories", { hp: true, lf: true }, 8.5], [kcalT(500), "calories", {}, 7]];
for (const [tt, md, pp, mp] of exPTargets) if (sameTop(rawTop(TMENU, tt, md, pp, { ...oT, maxPrice: mp }), exhaustiveBowl(TMENU, tt, md, pp, { ...oT, maxPrice: mp }))) exPT++;
check("Preislimit: Top 30 = vollständige Durchrechnung (Test-Menü, 5 Ziele, Makro + Kalorien)", exPT, exPTargets.length);
// Pflicht-Zutaten (User 16.09.2026): Extras fest, Einzelauswahl nur diese Zutat, Portionen-Rollen ≥1 (halbe zählt)
const hasIng = (r, ing) => r.items.some(x => x.ing === ing);
const rInc = T.bowlCombos(TMENU, tB, "macros", {}, { cap: 2, maxExtras: 3, include: ["lachs", "avo", "tzatziki"] });
check("Pflicht: Lachs (Protein), Avocado (Extra) und Tzatziki (Dip) in JEDER Bowl, Regeln bleiben erfüllt", rInc.length > 0 && rInc.every(r => hasIng(r, "lachs") && hasIng(r, "avo") && r.dip && r.dip.id === "tzatziki" && cnt(r, "base") >= 1 && cnt(r, "extra") <= 3), true);
check("Pflicht-Extra zählt zu maxExtras, geht aber vor (maxExtras 0 → genau die Pflicht-Extras)", (() => { const r = T.bowlCombos(TMENU, tB, "macros", {}, { cap: 2, maxExtras: 0, include: ["ei", "mais"] }); return r.length > 0 && r.every(x => cnt(x, "extra") === 2 && hasIng(x, "ei") && hasIng(x, "mais")); })(), true);
check("Pflicht-Extra ohne Nährwerte (Pfeffer) ist trotzdem in jeder Bowl", (() => { const r = T.bowlCombos(TMENU, tB, "macros", {}, { cap: 2, maxExtras: 2, include: ["pfeffer"] }); return r.length > 0 && r.every(x => hasIng(x, "pfeffer")); })(), true);
check("Pflicht-Base mit halber Portion: jede Bowl hat Reis (ganz oder halb), keine Doppel-Keys", (() => { const r = T.bowlCombos(TMENU, tgt(20, 60, 8), "macros", {}, { cap: 2, maxExtras: 1, include: ["reis"] }); return r.length > 0 && r.every(x => hasIng(x, "reis")) && new Set(r.map(x => x.key)).size === r.length && r.some(x => x.parts.some(pt => pt.opt.id === "reis_h")); })(), true);
check("Pflicht-Protein (Hähnchen) ersetzt das Duplikat unter Extras nicht (läuft über die Protein-Rolle)", (() => { const r = T.bowlCombos(TMENU, tB, "macros", {}, { cap: 2, maxExtras: 3, include: ["huhn"] }); return r.length > 0 && r.every(x => x.parts.some(pt => pt.opt.id === "huhn") && x.items.every(y => y.id !== "huhn_x")); })(), true);
check("Pflicht nicht verfügbar (per keep ausgeschlossen / Schalentier / unbekannt) → [] mit missing", (() => { const a = T.bowlCombos(TMENU, tB, "macros", {}, { cap: 2, maxExtras: 3, include: ["avo"], keep: x => x.id !== "avo" }); const b = T.bowlCombos(TMENU, tB, "macros", {}, { cap: 2, maxExtras: 3, include: ["garnele"] }); const c = T.bowlCombos(TMENU, tB, "macros", {}, { cap: 2, maxExtras: 3, include: ["gibtsnicht"] }); return a.length === 0 && a.missing.join() === "avo" && b.missing.join() === "garnele" && c.missing.join() === "gibtsnicht"; })(), true);
check("zwei Pflicht-Dips → [] mit conflict", (() => { const r = T.bowlCombos(TMENU, tB, "macros", {}, { cap: 2, maxExtras: 3, include: ["curry", "tzatziki"] }); return r.length === 0 && r.conflict.length === 2; })(), true);
check("Pflicht + Preislimit: Pflicht-Extras zählen zum Preis", (() => { const r = T.bowlCombos(TMENU, tB, "macros", {}, { cap: 2, maxExtras: 3, include: ["avo"], maxPrice: 9 }); return r.length > 0 && r.every(x => x.price <= 9 + 1e-9 && Math.abs(x.price - priceOf(TMENU, x)) < 1e-9); })(), true);
const incCases = [[tgt(60, 70, 18), "macros", {}, ["lachs"]], [tgt(35, 130, 8), "macros", {}, ["reis", "ei"]], [tgt(110, 40, 30), "macros", {}, ["curry", "nudeln"]], [kcalT(700), "calories", { hp: true, lf: true }, ["avo", "tofu"]], [kcalT(500), "calories", {}, ["tzatziki", "reis"]], [tgt(45, 90, 45), "macros", {}, ["huhn", "pfeffer", "mais"]], [kcalT(600), "calories", { lc: true }, ["salat", "bohnen"]]];
let exInc = 0;
for (const [tt, md, pp, inc] of incCases) if (sameTop(rawTop(TMENU, tt, md, pp, { ...oT, include: inc }), exhaustiveBowl(TMENU, tt, md, pp, { ...oT, include: inc }))) exInc++;
check("Pflicht-Zutaten: Top 30 = vollständige Durchrechnung (Test-Menü, Makro + Kalorien mit/ohne Präferenzen, 7 Fälle)", exInc, incCases.length);
let exIncP = 0;
for (const [tt, md, pp, inc, mp] of [[tgt(60, 70, 18), "macros", {}, ["lachs", "avo"], 11], [kcalT(650), "calories", { hp: true }, ["reis"], 9]]) if (sameTop(rawTop(TMENU, tt, md, pp, { ...oT, include: inc, maxPrice: mp }), exhaustiveBowl(TMENU, tt, md, pp, { ...oT, include: inc, maxPrice: mp }))) exIncP++;
check("Pflicht-Zutaten + Preislimit: Top 30 = vollständige Durchrechnung (2 Fälle)", exIncP, 2);
// Unverträgliche Optionen (noWith, seit 02.12.2026 — Compleat Chili & Curry): eigene vollständige Durchrechnung an einem kleinen Menü mit Konflikten
// Gericht–Beilage, Gericht–Extra und Beilage–Extra; jede Kombination aus Gericht (genau 1), Beilagen-Portionen, Extras und Dip, ohne Konflikt
const TNW = { item: "Test noWith", basePrice: 1, require: { base: false, protein: true }, groups: [
  { id: "gericht", name: "Gericht", min: 1, max: 1, none: null, options: [opt("ga", "gericht", 50, 20, 8, { role: "protein", price: 9, noWith: ["x1", "p2"] }), opt("gb", "gericht", 40, 25, 12, { role: "protein", price: 10, noWith: ["x2"] }), opt("gc", "gericht", 60, 10, 5, { role: "protein", price: 8 })] },
  { id: "beil", name: "Beilagen", min: 0, max: 2, none: null, options: [opt("p1", "beil", 30, 3, 1, { role: "base", maxQty: 2, price: 2 }), opt("p2", "beil", 2, 18, 2, { role: "base", maxQty: 2, price: 3, noWith: ["x3"] }), opt("p3", "beil", 10, 10, 10, { role: "base", price: 2.5 })] },
  { id: "ext", name: "Extras", min: 0, max: 10, none: null, options: [opt("x1", "ext", 5, 6, 4, { role: "extra" }), opt("x2", "ext", 1, 9, 1, { role: "extra", price: 1.5 }), opt("x3", "ext", 12, 1, 0, { role: "extra" }), opt("x4", "ext", 0, 2, 9, { role: "extra", price: 0.5 }), opt("x5", "ext", 8, 4, 2, { role: "extra" })] },
  { id: "dip", name: "Dip", min: 0, max: 1, none: "ohne", options: [opt("d1", "dip", 6, 0, 12, { role: "dip", price: 1 }), opt("d2", "dip", 4, 7, 1, { role: "dip", price: 1 })] },
] };
const nwClash = (a, b) => (a.noWith || []).includes(b.ing) || (b.noWith || []).includes(a.ing);
const exhaustiveNW = (t, mode, p, o) => {
  const G = id => TNW.groups.find(g => g.id === id).options, cents = x => Math.round((x.price || 0) * 100), inc = new Set(o.include || []);
  const bases = [], B = G("beil");
  const rec = (i, picked) => { if (i === B.length) { if (picked.length <= 2) bases.push(picked.slice()); return; } for (let a = 0; a <= Math.min(B[i].maxQty || 1, o.cap); a++) { for (let z = 0; z < a; z++) picked.push(B[i]); rec(i + 1, picked); picked.length -= a; } };
  rec(0, []);
  const E = G("ext"), forced = E.filter(x => inc.has(x.ing)).length, free = Math.max(0, o.maxExtras - forced);
  const budget = o.maxPrice == null ? Infinity : Math.round(o.maxPrice * 100), top = [];
  for (const g of G("gericht")) for (const bs of bases) for (let m = 0; m < 1 << E.length; m++) for (const d of [null, ...G("dip")]) {
    const es = E.filter((_, j) => (m >> j) & 1), items = [g, ...bs, ...es, ...(d ? [d] : [])];
    if (es.filter(x => !inc.has(x.ing)).length > free || [...inc].some(id => !items.some(x => x.ing === id))) continue;
    if (items.some((a, i) => items.some((b, j) => j > i && nwClash(a, b)))) continue;
    if (cents({ price: TNW.basePrice }) + items.reduce((s, x) => s + cents(x), 0) > budget) continue;
    const n = T.KEYS.map(k => items.reduce((s, x) => s + (x[k] || 0), 0));
    top.push(T.scoreVec(n, t, mode, p));
  }
  return top.sort((a, b) => a - b).slice(0, 30);
};
const nwCases = [[tgt(60, 70, 18), "macros", {}, { cap: 2, maxExtras: 3 }], [tgt(35, 110, 12), "macros", {}, { cap: 2, maxExtras: 2 }], [tgt(90, 60, 30), "macros", {}, { cap: 1, maxExtras: 4 }],
  [kcalT(700), "calories", { hp: true, lf: true }, { cap: 2, maxExtras: 3 }], [kcalT(500), "calories", {}, { cap: 2, maxExtras: 2 }], [tgt(60, 70, 18), "macros", {}, { cap: 2, maxExtras: 3, maxPrice: 16 }],
  [tgt(60, 70, 18), "macros", {}, { cap: 2, maxExtras: 2, include: ["x1"] }], [tgt(50, 80, 15), "macros", {}, { cap: 2, maxExtras: 3, include: ["p2"] }], [tgt(50, 80, 15), "macros", {}, { cap: 2, maxExtras: 3, include: ["x3", "ga"] }],
  [kcalT(650), "calories", { hc: true }, { cap: 2, maxExtras: 3, include: ["x2"] }]];
check("noWith: Top 30 = vollständige Durchrechnung (" + nwCases.length + " Fälle: Makro- und Kalorien-Modus mit/ohne Präferenzen, Preislimit, Pflicht-Extra und -Beilage, Pflicht-Gericht mit Konflikt); kein Ergebnis mit unverträglichen Optionen, ohne noWith andere Rangliste",
  nwCases.filter(([tt, md, pp, oo]) => sameTop(rawTop(TNW, tt, md, pp, oo), exhaustiveNW(tt, md, pp, oo))).length === nwCases.length &&
  nwCases.every(([tt, md, pp, oo]) => T.bowlCombos(TNW, tt, md, pp, oo).every(r => r.items.every((a, i) => r.items.every((b, j) => j <= i || !nwClash(a, b))))) &&
  T.bowlCombos(TNW, tgt(50, 80, 15), "macros", {}, { cap: 2, maxExtras: 3, include: ["x1"] }).every(r => !r.items.some(x => x.id === "ga")) &&
  JSON.stringify(rawTop(TNW, tgt(60, 70, 18), "macros", {}, { cap: 2, maxExtras: 3 })) !== JSON.stringify(rawTop({ ...TNW, groups: TNW.groups.map(g => ({ ...g, options: g.options.map(x => ({ ...x, noWith: undefined })) })) }, tgt(60, 70, 18), "macros", {}, { cap: 2, maxExtras: 3 })), true);

// Menü ohne Basis-Pflicht, mit festem Bestandteil, Brot (side) und Varianten (2 Portionen Dressing / Brot) — Muster Dean & David
const TSAL = { item: "Test Salad", basePrice: 7.25, require: { base: false, protein: true },
  fixed: [opt("blatt", "fixed", 2.8, 1.4, 0.3, { price: 0 })],
  groups: [
    { id: "dressing", name: "Dressing", min: 1, max: 1, none: "ohne Dressing", options: [opt("caesar", "dressing", 5.4, 1.2, 23.2, { role: "dip", price: 0 }), opt("caesar2", "dressing", 10.8, 2.4, 46.4, { role: "dip", ing: "caesar", variant: true, price: 0.8, orderName: "caesar", order: [{ group: "extra", name: "Extra Dressing/Sauce" }] }), opt("tahini", "dressing", 6.1, 3.4, 15.5, { role: "dip", price: 0 }), opt("tahini2", "dressing", 12.2, 6.8, 31, { role: "dip", ing: "tahini", variant: true, price: 0.8, orderName: "tahini", order: [{ group: "extra", name: "Extra Dressing/Sauce" }] })] },
    { id: "brot", name: "Brot", min: 0, max: 3, none: "ohne Brot", options: [opt("brot", "brot", 11.5, 2.1, 1.4, { role: "side", price: 0 }), opt("brot2", "brot", 23, 4.2, 2.8, { role: "side", ing: "brot", variant: true, price: 0.3, orderName: "brot", order: [{ group: "extra", name: "extra Brot" }] })] },
    { id: "extra", name: "Extra Brot/Dressing", min: 0, max: 999, none: null, options: [] },
    { id: "extras", name: "Extras", min: 0, max: 999, none: null, options: [opt("chicken", "extras", 2.4, 15.2, 3.8, { role: "protein", maxQty: 999, price: 3.75 }), opt("lachs2", "extras", 1.2, 12.7, 5.9, { role: "protein", maxQty: 999, price: 4.25 }), opt("halloumi", "extras", 1.9, 19.5, 23.1, { role: "protein", maxQty: 999, price: 3.75 }), opt("avocado", "extras", 0.9, 0.4, 3.1, { role: "extra", maxQty: 999, price: 2.25 }), opt("ei2", "extras", 0.2, 5.3, 4.5, { role: "extra", maxQty: 999, price: 1.25 }), opt("croutons", "extras", 9.8, 1.8, 1.5, { role: "extra", maxQty: 999, price: 1.25 }), opt("kartoffeln", "extras", 18.3, 2.3, 5.3, { role: "extra", maxQty: 999, price: 3.75 }), opt("gurke", "extras", 0.5, 0.2, 0.1, { role: "extra", maxQty: 999, price: 1.25 }), opt("gewuerz", "extras", 0, 0, 0, { role: "extra", maxQty: 999, price: 0 })] },
  ] };
const TBOWL = { ...TSAL, item: "Test Bowl bar", require: { base: true, protein: true }, groups: [{ id: "basis", name: "Basis", min: 1, max: 1, none: null, options: [opt("jasmin", "basis", 74, 6.5, 0.6, { role: "base", price: 0 }), opt("quinoa", "basis", 46.4, 6.4, 3, { role: "base", price: 0 })] }, ...TSAL.groups] };
const tSal = tgt(45, 40, 25), oS = { cap: 2, maxExtras: 3 };
// Einzelauswahl als Pflicht (seit 29.11.2026, Block House Steak-Menü: Salat oder Vorgericht): require.side / require.dip
check("require.side / require.dip (Einzelauswahl Pflicht, seit 29.11.2026): jede Bowl hat genau ein Brot bzw. genau einen Dip; Top 30 = vollständige Durchrechnung (Test-Salat, Makro + Kalorien mit Präferenzen, mit Preislimit); bowlRequireHint nennt sie; ohne Option der Rolle → []", (() => {
  const S1 = { ...TSAL, require: { base: false, protein: true, side: true } }, S2 = { ...TSAL, require: { base: false, protein: true, side: true, dip: true } };
  const cases = [[S1, tSal, "macros", {}, {}], [S1, kcalT(650), "calories", { hp: true }, {}], [S2, tgt(30, 20, 40), "macros", {}, {}], [S2, tSal, "macros", {}, { maxPrice: 16 }], [S1, tgt(60, 15, 20), "macros", {}, { include: ["chicken"] }]];
  const exact = cases.every(([m, tt, md, pp, o]) => sameTop(rawTop(m, tt, md, pp, { ...oS, ...o }), exhaustiveBowl(m, tt, md, pp, { ...oS, ...o })));
  const r1 = T.bowlCombos(S1, tgt(60, 5, 10), "macros", {}, oS), r2 = T.bowlCombos(S2, tgt(60, 5, 5), "macros", {}, oS), r0 = T.bowlCombos(TSAL, tgt(60, 5, 10), "macros", {}, oS);
  const noBread = T.bowlCombos(S1, tSal, "macros", {}, { ...oS, keep: x => x.ing !== "brot" });
  return exact && r1.length > 0 && r1.every(r => !!r.side) && r2.length > 0 && r2.every(r => !!r.side && !!r.dip) && r0.some(r => !r.side) &&
    T.bowlRequireHint(S2) === "1+ protein, 1 side, 1 dip" && T.bowlRequireHint(TSAL) === "1+ protein" && Array.isArray(noBread) && noBread.length === 0;
})(), true);
const rSal = T.bowlCombos(TSAL, tSal, "macros", {}, oS);
check("require base:false → Bowls ohne Basis erlaubt, ≥1 Protein bleibt Pflicht", rSal.length > 0 && rSal.every(r => cnt(r, "base") === 0 && cnt(r, "protein") >= 1), true);
check("fester Bestandteil (Blattsalat) in jeder Bowl: items + Nährwerte, kein Aufpreis", rSal.every(r => r.fixed.length === 1 && r.items[0].id === "blatt" && JSON.stringify(r.nutrition) === JSON.stringify(T.sumN(r.items, 1)) && Math.abs(r.price - (7.25 + r.parts.reduce((a, pt) => a + pt.opt.price * pt.qty, 0) + (r.dip ? r.dip.price : 0) + (r.side ? r.side.price : 0))) < 1e-9), true);
check("Einzelauswahl: höchstens ein Dressing (auch als 2-Portionen-Variante) und höchstens ein Brot", rSal.every(r => r.items.filter(x => T.bowlRole(x) === "dip").length <= 1 && r.items.filter(x => T.bowlRole(x) === "side").length <= 1), true);
check("Brot-Variante (2 Scheiben, +0,30 €) und Dressing-Variante (+0,80 €) werden gewählt, wenn sie passen", (() => { const tt = tgt(1.4 + 4.2 + 15.2 + 2.4, 2.8 + 23 + 2.4 + 10.8, 0.3 + 2.8 + 3.8 + 46.4); const r0 = T.bowlCombos(TSAL, tt, "macros", {}, oS)[0]; return r0.rawScore < 1e-9 && r0.side.id === "brot2" && r0.dip.id === "caesar2" && Math.abs(r0.price - (7.25 + 3.75 + 0.3 + 0.8)) < 1e-9; })(), true);
check("Key enthält Brot und Dressing; Keys eindeutig", rSal.every(r => (r.side ? r.key.includes("|" + r.side.id + "|") : true)) && new Set(rSal.map(r => r.key)).size === rSal.length, true);
check("Zusammenfassung: Teile, dann Brot, dann Dressing (Kurznamen)", (() => { const r = { parts: [{ opt: { short: "Chicken" }, qty: 2 }], side: { short: "2× Landbrot" }, dip: { short: "Caesar" } }; return T.bowlSummary(r) === "2× Chicken + 2× Landbrot + Caesar"; })(), true);
check("Order Guide: Varianten → Name in der eigenen Gruppe + „Extra …“ in der Bestellschritt-Gruppe; „ohne …“ bei leerer Einzelauswahl; Stepper-Extras mit Menge", (() => {
  const X = id => TSAL.groups.flatMap(g => g.options).find(o => o.id === id);
  const st1 = T.bowlOrderSteps(TSAL, { parts: [{ opt: X("chicken"), qty: 2 }, { opt: X("avocado"), qty: 1 }], side: X("brot2"), dip: X("caesar2") });
  const st2 = T.bowlOrderSteps(TSAL, { parts: [{ opt: X("chicken"), qty: 1 }], side: null, dip: null });
  const v = (st, l) => (st.find(x => x.l === l) || {}).v;
  return v(st1, "Dressing") === "caesar" && v(st1, "Brot") === "brot" && v(st1, "Extra Brot/Dressing") === "extra Brot · Extra Dressing/Sauce" && v(st1, "Extras") === "2× chicken · 1× avocado"
    && v(st2, "Dressing") === "ohne Dressing" && v(st2, "Brot") === "ohne Brot" && v(st2, "Extra Brot/Dressing") === undefined;
})(), true);
check("Pflicht bei Varianten: Dressing Tahini → jede Bowl hat Tahini (1 oder 2 Portionen); Brot → jede Bowl hat Brot", (() => { const r = T.bowlCombos(TSAL, tSal, "macros", {}, { ...oS, include: ["tahini", "brot"] }); return r.length > 0 && r.every(x => x.dip && x.dip.ing === "tahini" && x.side && x.side.ing === "brot") && r.some(x => x.dip.id === "tahini2" || x.side.id === "brot2"); })(), true);
check("Basis-Pflicht im Bowl-Menü: genau eine Basis (Gruppe max 1)", (() => { const r = T.bowlCombos(TBOWL, tgt(50, 110, 25), "macros", {}, oS); return r.length > 0 && r.every(x => cnt(x, "base") === 1); })(), true);
let exSal = 0;
const salCases = [[TSAL, tSal, "macros", {}, oS], [TSAL, tgt(70, 25, 40), "macros", {}, { cap: 3, maxExtras: 4 }], [TSAL, kcalT(600), "calories", { hp: true, lf: true }, oS], [TSAL, kcalT(450), "calories", {}, oS], [TBOWL, tgt(50, 110, 25), "macros", {}, oS], [TBOWL, kcalT(800), "calories", { hc: true }, oS],
  [TSAL, tSal, "macros", {}, { ...oS, include: ["halloumi", "avocado"] }], [TSAL, kcalT(650), "calories", { hp: true }, { ...oS, include: ["caesar", "gewuerz"] }], [TBOWL, tgt(60, 90, 20), "macros", {}, { ...oS, include: ["quinoa", "brot", "lachs2"] }], [TSAL, tSal, "macros", {}, { ...oS, maxPrice: 14 }], [TBOWL, tgt(60, 90, 20), "macros", {}, { ...oS, include: ["ei2"], maxPrice: 16 }]];
for (const [mn, tt, md, pp, oo] of salCases) if (sameTop(rawTop(mn, tt, md, pp, oo), exhaustiveBowl(mn, tt, md, pp, oo))) exSal++;
check("Salat-/Bowl-Muster (fester Bestandteil, Brot, Varianten, ohne Basis-Pflicht): Top 30 = vollständige Durchrechnung (11 Fälle inkl. Pflicht + Preislimit)", exSal, salCases.length);
check("bowlValidate: Test-Salat gültig; meldet Variante ohne Grundoption und Bestellschritt mit unbekannter Gruppe", (() => {
  const data = { ingredients: ["blatt", "caesar", "tahini", "brot", "chicken", "lachs2", "halloumi", "avocado", "ei2", "croutons", "kartoffeln", "gurke", "gewuerz"].map(id => ({ id, name: id, per100: { kcal: 1, fat: 0, sat: 0, carbs: 0, sugars: 0, fibre: 0, protein: 0, salt: 0 } })), salad: TSAL };
  const okV = T.bowlValidate(data, ["salad"]).length === 0;
  const bad = JSON.parse(JSON.stringify(data));
  bad.salad.groups[0].options = bad.salad.groups[0].options.filter(o => o.id !== "tahini");
  bad.salad.groups[1].options[1].order[0].group = "gibtsnicht";
  const P = T.bowlValidate(bad, ["salad"]);
  return okV && P.some(x => /Variante ohne Grundoption/.test(x)) && P.some(x => /Bestellschritt ohne gültige Gruppe/.test(x));
})(), true);
check("bowlIncludables: je Zutat einmal mit Rolle, ohne Varianten, ohne Wolt-Duplikat, ohne Schalentier/Gesperrtes", (() => {
  const a = T.bowlIncludables(TSAL, new Set(["croutons"])); const b = T.bowlIncludables(TMENU, null);
  return a.map(x => x.id).join() === "caesar,tahini,brot,chicken,lachs2,halloumi,avocado,ei2,kartoffeln,gurke,gewuerz" && a.find(x => x.id === "caesar").role === "dip" && a.find(x => x.id === "brot").role === "side"
    && b.filter(x => x.id === "huhn").length === 1 && b.find(x => x.id === "huhn").role === "protein" && !b.some(x => x.id === "garnele") && b.find(x => x.id === "reis").name === "reis";
})(), true);
check("addInclude: keine Doppelten; ein neuer Dip ersetzt den alten, Extras/Proteine bleiben", (() => { const inc = T.bowlIncludables(TSAL, null); const l1 = T.addInclude(["caesar", "avocado"], "tahini", inc); const l2 = T.addInclude(l1, "avocado", inc); const l3 = T.addInclude(l2, "brot", inc); return l1.join() === "avocado,tahini" && l2.join() === "tahini,avocado" && l3.join() === "tahini,avocado,brot"; })(), true);

// Muster Subway: Sub (protein, genau 1, Variante „Extra Fleisch“), Brot (base, genau 1), Käse (side), Extras (Extras-Chip), Veggies (own + pick),
// Saucen (own, max 2; Sub s_pb laut groupMax nur 1 — gilt in subwayCombos), Seasonings (own); proteinExtras + pickRoles
const TSUB = { item: "Test Sub", basePrice: 0, require: { base: true, protein: true }, proteinExtras: true, pickRoles: ["side", "extra"], groups: [
  { id: "sub", name: "Create Your Own", min: 1, max: 1, none: null, options: [
    opt("s_huhn", "sub", 4, 13, 1.3, { role: "protein", price: 8.99, sizeName: "s_huhn - 15-CM", none: { kaese: "ohne Käse" } }),
    opt("s_ham", "sub", 0.7, 5.4, 1, { role: "protein", ing: "ham", price: 7.59, sizeName: "s_ham - 15-CM" }),
    opt("s_pb", "sub", 8.1, 10, 2.3, { role: "protein", price: 8.99, groupMax: { saucen: 1 }, sizeName: "s_pb - 15-CM" }),
    opt("s_veg", "sub", 0, 0, 0, { role: "protein", price: 6.49, sizeName: "s_veg - 15-CM" }),
    opt("s_huhn2", "sub", 8, 26, 2.6, { role: "protein", ing: "s_huhn", variant: true, price: 11.18, orderName: "s_huhn", order: [{ group: "extras", name: "Extra Fleisch / Protein" }] }),
    opt("s_ham2", "sub", 1.4, 10.8, 2, { role: "protein", ing: "ham", variant: true, price: 9.78, orderName: "s_ham", order: [{ group: "extras", name: "Extra Fleisch / Protein" }] }),
  ] },
  { id: "brot", name: "Brot", min: 1, max: 1, none: null, options: [opt("italian", "brot", 36, 7, 2.1, { role: "base", price: 0 }), opt("oat", "brot", 41, 9.5, 2.6, { role: "base", price: 0 }), opt("gf", "brot", 53, 3.3, 6.6, { role: "base", price: 1.49 })] },
  { id: "zubereitung", name: "Zubereitungsart", min: 1, max: 1, none: null, choices: ["Getoastet", "Ungetoastet"], options: [] },
  { id: "kaese", name: "Käse", min: 0, max: 1, none: "ohne Käse", options: [opt("scheibe", "kaese", 0.4, 2.3, 3.5, { role: "side", price: 0 }), opt("cheddar", "kaese", 0, 2.8, 3.8, { role: "side", price: 0 })] },
  { id: "extras", name: "Extras", min: 0, max: 15, none: null, options: [opt("bacon", "extras", 0.2, 3, 2.8, { role: "extra", price: 1.49 }), opt("ham_x", "extras", 0.7, 5.4, 1, { role: "extra", ing: "ham", price: 1.49 }), opt("tuna", "extras", 2.5, 12, 10, { role: "extra", price: 1.49 }), opt("frisch", "extras", 0.5, 1.2, 2.2, { role: "extra", price: 0.89, sauce: true })] },
  { id: "veggies", name: "Veggies", min: 1, max: 14, none: "ohne Veggies", own: true, options: [opt("tomate", "veggies", 0.8, 0.3, 0.1, { role: "extra", pick: true, price: 0 }), opt("mais", "veggies", 0.8, 0.2, 0.1, { role: "extra", pick: true, price: 0 }), opt("jala", "veggies", 0.1, 0, 0, { role: "extra", pick: true, price: 0 })] },
  { id: "saucen", name: "Saucen", min: 0, max: 2, none: "ohne Saucen", own: true, options: [opt("chipotle", "saucen", 1.3, 0.1, 6.3, { role: "extra", price: 0 }), opt("onion", "saucen", 5.6, 0.1, 0.1, { role: "extra", price: 0 }), opt("mayo", "saucen", 0.6, 0, 4.9, { role: "extra", price: 0 }), opt("balsamico", "saucen", 0, 0, 0, { role: "extra", price: 0, kcal: 1 })] },
  { id: "seasonings", name: "Seasonings", min: 0, max: 3, none: null, own: true, options: [opt("roest", "seasonings", 2.9, 0.4, 3, { role: "extra", price: 0 })] },
] };
const tSub = tgt(45, 90, 25), oSub = { cap: 1, maxExtras: 3 };
const inG = (r, gid) => r.parts.filter(pt => pt.opt.group === gid).length;
const rSub = T.bowlCombos(TSUB, tSub, "macros", {}, oSub);
check("Muster Subway: genau 1 Sub + 1 Brot, Käse ≤ 1, Saucen ≤ 2 (eigene Grenze), Extras ≤ 3, ohne Pflicht nie Veggies (pick)", rSub.length > 0 && rSub.every(r => cnt(r, "protein") === 1 && cnt(r, "base") === 1 && (r.side ? 1 : 0) <= 1 && inG(r, "saucen") <= 2 && inG(r, "extras") <= 3 && inG(r, "veggies") === 0), true);
check("eigene Grenze zählt nicht zum Extras-Chip: maxExtras 0 → keine Extras, Saucen trotzdem (Fett-Ziel)", (() => { const r = T.bowlCombos(TSUB, tgt(20, 50, 30), "macros", {}, { cap: 1, maxExtras: 0 }); return r.length > 0 && r.every(x => inG(x, "extras") === 0) && r.some(x => inG(x, "saucen") > 0); })(), true);
check("pick: Veggies nur als Pflicht-Zutat — dann in jeder Bestellung, ohne Extras-Chip zu belasten", (() => { const r = T.bowlCombos(TSUB, tSub, "macros", {}, { cap: 1, maxExtras: 0, include: ["tomate", "mais"] }); return r.length > 0 && r.every(x => hasIng(x, "tomate") && hasIng(x, "mais") && !hasIng(x, "jala") && inG(x, "extras") === 0); })(), true);
check("proteinExtras: Ham als Extra auf einem anderen Sub (exakter Treffer s_huhn + italian + ham_x)", (() => { const r0 = T.bowlCombos(TSUB, tgt(13 + 7 + 5.4, 4 + 36 + 0.7, 1.3 + 2.1 + 1), "macros", {}, oSub)[0]; return r0.rawScore < 1e-9 && r0.parts.some(pt => pt.opt.id === "ham_x") && r0.parts.some(pt => pt.opt.id === "s_huhn"); })(), true);
check("pickRoles: Pflicht „ham“ = das Extra, nicht das Sub; Brot/Sub nicht als Pflicht wählbar", (() => { const r = T.bowlCombos(TSUB, tSub, "macros", {}, { ...oSub, include: ["ham"] }); const inc = T.bowlIncludables(TSUB, null); return r.length > 0 && r.every(x => x.parts.some(pt => pt.opt.id === "ham_x")) && r.some(x => !x.parts.some(pt => T.bowlRole(pt.opt) === "protein" && pt.opt.ing === "ham")) && !inc.some(x => ["base", "protein"].includes(x.role)) && inc.find(x => x.id === "ham").role === "extra" && inc.some(x => x.id === "tomate"); })(), true);
check("mehr Pflicht-Saucen als die eigene Grenze (3 bei max 2) → [] mit conflict", (() => { const r = T.bowlCombos(TSUB, tSub, "macros", {}, { ...oSub, include: ["chipotle", "onion", "mayo"] }); return r.length === 0 && r.conflict.length === 3; })(), true);
check("wirkungslose Extras: Balsamico (nur 1 kcal) im Makro-Modus nie, im Kalorien-Modus als exakter Treffer; bowlScoreKeys", (() => {
  const a = T.bowlCombos(TSUB, tgt(30, 60, 10), "macros", {}, oSub).every(r => !hasIng(r, "balsamico"));
  const r0 = T.bowlCombos(TSUB, kcalT(4 * 36 + 4 * 7 + 9 * 2.1 + 1), "calories", {}, { cap: 1, maxExtras: 0, keep: x => ["s_veg", "italian", "balsamico"].includes(x.id) })[0];
  const k1 = T.bowlScoreKeys(tgt(30, 60, 0), "macros", {}).join(), k2 = T.bowlScoreKeys(kcalT(500, { sMax: 2 }), "calories", { hp: true }).join();
  return a && r0.rawScore < 1e-9 && hasIng(r0, "balsamico") && k1 === "false,false,false,true,false,false,true,false" && k2 === "true,false,false,false,false,false,true,true";
})(), true);
check("bowlIndex mit Klassen: Punktzahl = Π Σ C(n,k), jede Teilmenge einmal, Grenzen je Klasse eingehalten", (() => {
  const mk = (id, ci) => ({ opt: { id: "bi_" + id }, pc: 0, ci, v: [1, 0, 0, 0, 0, 0, 0, 0] });
  const ex = [mk("a", 0), mk("b", 0), mk("c", 1), mk("d", 1), mk("e", 1), mk("f", 2)];
  const idx = T.bowlIndex(ex, [1, 2, 1]), masks = Array.from(idx.M.slice(0, idx.N));
  const ok = masks.every(mask => { const c = [0, 0, 0]; ex.forEach((e, j) => { if ((mask >>> j) & 1) c[e.ci]++; }); return c[0] <= 1 && c[1] <= 2 && c[2] <= 1; });
  return idx.N === 3 * 7 * 2 && new Set(masks).size === idx.N && ok && T.bowlIndex(ex.map(e => ({ ...e, ci: 0 })), 2).N === 1 + 6 + 15;
})(), true);
check("Schlanker Index (01.11.2026): je Punkt nur die Bitmaske (Uint32), jede Teilmenge einmal; Summen und Preise aus den Byte-Tabellen = Summe der Extras; jede Box (Float32, nach außen gerundet) enthält die exakten Summen aller Punkte darunter (8 Werte), PMIN = billigster Punkt", (() => {
  let sd = 4711; const rr = () => (sd = (sd * 16807) % 2147483647) / 2147483647;
  const ex = Array.from({ length: 19 }, (_, j) => ({ opt: { id: "lx_" + j }, pc: Math.floor(rr() * 400), ci: j % 7 === 6 ? 1 : 0, v: T.KEYS.map(() => Math.round(rr() * 3000) / 100) }));
  const idx = T.bowlIndex(ex, [5, 2]);
  const sum = m => { const v = [0, 0, 0, 0, 0, 0, 0, 0]; let p = 0; ex.forEach((e, j) => { if ((m >>> j) & 1) { e.v.forEach((x, k) => { v[k] += x; }); p += e.pc; } }); return [v, p]; };
  const tab = m => { const b = [m & 255, (m >>> 8) & 255, (m >>> 16) & 255, m >>> 24]; return [T.KEYS.map((_, k) => b.reduce((a, x, g) => a + idx.TV[g][x * 8 + k], 0)), b.reduce((a, x, g) => a + idx.TP[g][x], 0)]; };
  let ok = true;
  const visit = nd => {
    const pts = [];
    if (idx.NL[nd] < 0) for (let i = idx.NS[nd]; i < idx.NE[nd]; i++) pts.push(idx.M[i]);
    else for (const c of [idx.NL[nd], idx.NR[nd]]) { if (!(c > nd)) ok = false; for (const m of visit(c)) pts.push(m); }
    let pm = Infinity;
    for (const m of pts) { const [v, p] = sum(m); pm = Math.min(pm, p); for (let k = 0; k < 8; k++) if (!(v[k] >= idx.LO[nd * 8 + k] && v[k] <= idx.HI[nd * 8 + k])) ok = false; }
    if (pts.length && idx.PMIN[nd] !== pm) ok = false;
    return pts;
  };
  const all = visit(0);
  const tabOk = all.filter((_, i) => i % 97 === 0).every(m => { const [v, p] = sum(m), [w, q] = tab(m); return p === q && v.every((x, k) => Math.abs(x - w[k]) < 1e-9); });
  return ok && tabOk && all.length === idx.N && new Set(all).size === idx.N && idx.M instanceof Uint32Array && idx.M.length === idx.N && idx.LO instanceof Float32Array && idx.N === (1 + 17 + 136 + 680 + 2380 + 6188) * 4;
})(), true);
// Exaktheit mit vielen Extras (7 und 8): Test-Menü mit 13 Extras gegen die vollständige Durchrechnung
const TM8 = { item: "Test Bowl 8", basePrice: 2, groups: [
  { id: "base", name: "Basis", min: 0, max: 5, none: null, options: [opt("r8", "base", 60, 6, 1, { maxQty: 4, price: 2.5 }), opt("q8", "base", 48, 12, 5, { maxQty: 4, price: 3.5 })] },
  { id: "protein", name: "Proteine", min: 0, max: 10, none: null, options: [opt("h8", "protein", 1.6, 23, 2.7, { maxQty: 10, price: 3 })] },
  { id: "extra", name: "Extras", min: 0, max: 30, none: null, options: [["t", 1.75, 0.35, 0.05], ["g", 0.9, 0.3, 0.05], ["k", 2.5, 0.5, 0.05], ["s", 0.12, 0.88, 0.12], ["rk", 2, 1, 0.05], ["gk", 0.5, 0.86, 0.18], ["gr", 2.55, 0.11, 0.09], ["er", 4.5, 2.6, 0.15], ["ed", 4.25, 5, 0], ["ma", 5.5, 1.25, 0.6], ["fe", 0.15, 8.4, 11.75], ["av", 1.26, 0.53, 4.38], ["ei", 0.3, 6.55, 5.6]].map(([id, c, p, f], i) => opt("x8" + id, "extra", c, p, f, { price: 1 + (i % 3) * 0.5, fibre: (i % 4) * 0.8 })) },
] };
const ex8 = [[tgt(45, 90, 18), "macros", {}, { cap: 2, maxExtras: 8 }], [tgt(30, 70, 25), "macros", {}, { cap: 2, maxExtras: 7 }], [kcalT(650), "calories", { hp: true, lf: true }, { cap: 2, maxExtras: 8 }],
  [tgt(60, 110, 20), "macros", {}, { cap: 2, maxExtras: 8, maxPrice: 14 }], [kcalT(500, { fibMin: 6 }), "calories", { lc: true }, { cap: 1, maxExtras: 8 }]];
check("Viele Extras (7 und 8, User 01.11.2026): Top 30 = vollständige Durchrechnung (Test-Menü mit 13 Extras; Makro/Kalorien, Preislimit, Ballaststoff-Minimum)", ex8.filter(([tt, md, pp, oo]) => sameTop(rawTop(TM8, tt, md, pp, oo), exhaustiveBowl(TM8, tt, md, pp, oo))).length, ex8.length);
check("Bestellschritte: „Extra …“-Einträge zuerst, keine Menge bei Gruppen mit max 1, leere Pflicht-/Einzelauswahl-Gruppe → „ohne …“", (() => {
  const X = id => TSUB.groups.flatMap(g => g.options).find(o => o.id === id);
  const st1 = T.bowlOrderSteps(TSUB, { parts: [{ opt: X("italian"), qty: 1 }, { opt: X("s_huhn2"), qty: 1 }, { opt: X("bacon"), qty: 1 }], side: null, dip: null });
  const v = l => (st1.find(x => x.l === l) || {}).v;
  return v("Brot") === "italian" && v("Create Your Own") === "s_huhn" && v("Extras") === "Extra Fleisch / Protein · bacon" && v("Veggies") === "ohne Veggies" && v("Käse") === "ohne Käse" && v("Saucen") === undefined && v("Zubereitungsart") === undefined;
})(), true);
check("bowlValidate: Muster Subway gültig (own-Gruppen mit max < 6 erlaubt); meldet pick außerhalb von Extras und ungültige pickRoles", (() => {
  const data = { ingredients: [...new Set(TSUB.groups.flatMap(g => g.options.map(o => o.ing)))].map(id => ({ id, name: id, per100: { kcal: 1, fat: 0, sat: 0, carbs: 0, sugars: 0, fibre: 0, protein: 0, salt: 0 } })), sub: TSUB };
  const P0 = T.bowlValidate(data, ["sub"]);
  const bad = JSON.parse(JSON.stringify(data));
  bad.sub.groups[1].options[0].pick = true; bad.sub.pickRoles = ["side", "gibtsnicht"];
  const P = T.bowlValidate(bad, ["sub"]);
  return P0.length === 0 && P.some(x => /pick nur bei Extras/.test(x)) && P.some(x => /pickRoles ungültig/.test(x));
})(), true);
const subCases = [[tSub, "macros", {}, oSub], [tgt(70, 60, 30), "macros", {}, { cap: 1, maxExtras: 2 }], [kcalT(650), "calories", { hp: true, lf: true }, oSub], [kcalT(450), "calories", {}, oSub],
  [tgt(30, 80, 20), "macros", {}, { ...oSub, include: ["tomate", "chipotle"] }], [kcalT(700), "calories", { hc: true }, { cap: 1, maxExtras: 2, include: ["ham", "scheibe"] }],
  [tgt(50, 70, 20, { fibMin: 3 }), "macros", {}, { ...oSub, maxPrice: 12 }], [tgt(40, 60, 15), "macros", {}, { cap: 1, maxExtras: 1, keep: x => x.id !== "onion" }]];
let exSub = 0;
for (const [tt, md, pp, oo] of subCases) if (sameTop(rawTop(TSUB, tt, md, pp, oo), exhaustiveBowl(TSUB, tt, md, pp, oo))) exSub++;
check("Muster Subway: Top 30 = vollständige Durchrechnung (eigene Grenzen, pick, proteinExtras, pickRoles, Pflicht, Preislimit; 8 Fälle)", exSub, subCases.length);
// Referenz für subwayCombos: jedes Sub einzeln vollständig durchrechnen (Wolt-Grenzen des Subs, gleichnamiges Extra entfällt) und Ranglisten mischen
function exhaustiveSubway(menu, t, mode, p, o) {
  const role = x => x.role || x.group;
  const extraIngs = new Set(menu.groups.flatMap(g => g.options.filter(x => role(x) === "extra").map(x => x.ing)));
  let top = [];
  for (const sub of menu.groups.find(g => g.id === "sub").options) {
    if (sub.variant || (o.keep && !o.keep(sub))) continue;
    const m = { ...menu, groups: menu.groups.map(g => sub.groupMax && sub.groupMax[g.id] != null ? { ...g, max: sub.groupMax[g.id] } : g) };
    const keep = x => (role(x) !== "protein" || x.ing === sub.ing) && !(extraIngs.has(sub.ing) && role(x) === "extra" && x.ing === sub.ing) && (!o.keep || o.keep(x));
    top = top.concat(exhaustiveBowl(m, t, mode, p, { ...o, keep }));
  }
  return top.sort((a, b) => a - b).slice(0, 30);
}
const subRaw = (menu, tt, md, pp, oo) => T.subwayCombos(menu, tt, md, pp, Object.assign({ maxMs: Infinity }, oo, { raw: true })).map(r => r.rawScore);
const swCases = [[tSub, "macros", {}, oSub], [tgt(60, 70, 35), "macros", {}, { cap: 1, maxExtras: 2 }], [kcalT(700), "calories", { hp: true }, { ...oSub, include: ["ham"] }], [kcalT(500), "calories", {}, { ...oSub, include: ["tomate"] }], [tgt(35, 75, 30), "macros", {}, { ...oSub, maxPrice: 11 }]];
let exSW = 0;
for (const [tt, md, pp, oo] of swCases) if (sameTop(subRaw(TSUB, tt, md, pp, oo), exhaustiveSubway(TSUB, tt, md, pp, oo))) exSW++;
check("subwayCombos (Muster): Top 30 = Durchrechnung je Sub (Sub-Grenzen, gleichnamiges Extra entfällt; 5 Fälle)", exSW, swCases.length);
check("subwayCombos: nie Sub + gleichnamiges Extra; Sub mit groupMax saucen 1 höchstens 1 Sauce, andere bis 2; Ergebnisse tragen size", (() => {
check("bowlDedupe: gleiche Zutaten + Werte in anderer Anordnung → nur die günstigste (Position der ersten); andere Werte bleiben getrennt", (() => {
  const o = (id, ing, kcal, extra) => Object.assign({ id, ing, kcal, fat: 1, sat: 0, carbs: 2, sugars: 0, fibre: 0, protein: 3, salt: 0 }, extra || {});
  const mk = (parts, price, extra) => Object.assign({ parts: parts.map(p => ({ opt: p, qty: 1 })), side: null, dip: null, fixed: [], price, nutrition: { kcal: 1 } }, extra || {});
  const a = mk([o("cup_chicken", "chicken", 100), o("x_beef", "beef", 150)], 21.97), b = mk([o("cup_beef", "beef", 150), o("x_chicken", "chicken", 100)], 19.47), c = mk([o("cup_beef", "beef", 150), o("x_chicken2", "chicken", 101)], 10);
  const d = mk([o("cup_chicken", "chicken", 100), o("x_beef", "beef", 150)], 21.97, { type: "salat" });
  const out = T.bowlDedupe([a, b, c, d]);
  return out.length === 3 && out[0] === b && out[1] === c && out[2] === d && T.bowlSameKey(a) === T.bowlSameKey(b) && T.bowlSameKey(a) !== T.bowlSameKey(c);
})(), true);
check("bowlValidate: Zutaten mit valuesOnOptions brauchen keine per100-Werte", (() => { const data = { ingredients: [...new Set(TSUB.groups.flatMap(g => g.options.map(o => o.ing)))].map(id => ({ id, name: id, valuesOnOptions: true })), sub: TSUB }; const bad = { ingredients: data.ingredients.map(({ valuesOnOptions, ...x }) => x), sub: TSUB }; return T.bowlValidate(data, ["sub"]).length === 0 && T.bowlValidate(bad, ["sub"]).some(p => /per100/.test(p)); })(), true);
  const r = T.subwayCombos(TSUB, tgt(30, 60, 45), "macros", {}, { cap: 1, maxExtras: 3 }), rp = T.subwayCombos(TSUB, tgt(30, 60, 45), "macros", {}, { cap: 1, maxExtras: 3, keep: x => T.bowlRole(x) !== "protein" || x.ing === "s_pb" });
  const TS2 = { ...TSUB, size: "15-CM" };
  return r.length > 0 && r.every(x => !(x.parts.some(pt => pt.opt.id === "s_ham" || pt.opt.id === "s_ham2") && x.parts.some(pt => pt.opt.id === "ham_x"))) && r.some(x => inG(x, "saucen") === 2)
    && rp.length > 0 && rp.every(x => inG(x, "saucen") <= 1) && T.subwayCombos(TS2, tSub, "macros", {}, oSub).every(x => x.size === "15-CM");
})(), true);

// ── Compleat: Daten ──
sect("Compleat: Daten (Shop + Wolt + Uber Eats)");
const CR = T.RESTO_BY_KEY.compleat, CU = T.RESTO_BY_KEY.compleatuber;
const rawC = U.readJSON(__dirname + "/data/compleat-raw.json");
const updC = require("./compleat-update.js");
const W = T.COMPLEAT.wolt, WG = Object.fromEntries(W.groups.map(g => [g.id, g]));
const wopt = id => W.groups.flatMap(g => g.options).find(o => o.id === id);
const UE = T.COMPLEAT.ubereats, UG = Object.fromEntries(UE.groups.map(g => [g.id, g]));
const ueAll = UE.groups.flatMap(g => g.options);
const uopt = name => ueAll.find(o => o.name === name);
check("Registry: Compleat (Wolt) + Compleat (Uber Eats) — BYO, accurate, eigenes Menü, gemeinsame Ausschluss-Liste", !!CR && !!CU && CR.kind === "byo" && CU.kind === "byo" && CR.platform === "Wolt" && CU.platform === "Uber Eats" && CR.accurate === true && CU.accurate === true && CR.menu === W && CU.menu === UE && CR.exclusionKey === "compleat" && CU.exclusionKey === "compleat" && CR.name === "Compleat (Wolt)" && CU.name === "Compleat (Uber Eats)", true);
check("COMPLEAT-Block = compleat-update.js(data/compleat-raw.json) — Wolt + Uber Eats (Block aktuell)", (() => { const bw = updC.buildMenu(rawC, "wolt"), bu = updC.buildMenu(rawC, "ubereats"); return JSON.stringify(W.groups) === JSON.stringify(bw.groups) && JSON.stringify(UE.groups) === JSON.stringify(bu.groups) && W.basePrice === bw.basePrice && UE.basePrice === bu.basePrice && W.item === bw.item && UE.item === bu.item && JSON.stringify(W.preselected || []) === JSON.stringify(bw.preselected) && JSON.stringify(UE.preselected || []) === JSON.stringify(bu.preselected); })(), true);
check("Datensatz vollständig: alle Shop-Zutaten im Block (auch die, die Wolt nicht führt: Gemüsemix, Kürbiswürfel 50 g)", T.COMPLEAT.ingredients.length === rawC.ingredients.length && ["gemuesemix", "kuerbiswuerfel_mariniert_50g"].every(id => T.COMPLEAT.ingredients.some(x => x.id === id)), true);
const valC = T.bowlValidate(T.COMPLEAT);
if (valC.length) console.log(valC.join("\n"));
check("bowlValidate(COMPLEAT) ohne Probleme (beide Menüs)", valC.length, 0);
check("bowlValidate erkennt Fehler (Preis fehlt, Kern-Rolle in zwei Gruppen)", (() => { const bad = JSON.parse(JSON.stringify(T.COMPLEAT)); delete bad.ubereats.groups[0].options[0].price; bad.ubereats.groups[2].options.push({ ...bad.ubereats.groups[0].options[1], id: "x_dup", group: bad.ubereats.groups[2].id }); const P = T.bowlValidate(bad, ["ubereats"]); return P.some(x => /price fehlt/.test(x)) && P.some(x => /Rolle base steht in mehreren Gruppen/.test(x)); })(), true);
// Wolt
check("Wolt-Gruppen (im Bestellfenster abgelesen, zuletzt 15.11.2026): Basis 5 (mit Salat-Mix, Quinoa, Kürbis und Protein Nudeln) · Proteine 6 (mit Mushroots) · Extras 30 · Dips 16 + „Ohne Dip“ — was das Fenster gerade nicht zeigt (15.11.2026: Protein Tsatsiki Dip; 10.11.2026: Salat-Mix, Grünkohl, Ajvar, Guacamole, Joghurt-Salatdressing, Balsamico Dressing), bleibt mit Nährwerten im Tab (User 03.11.2026)", WG.base.options.length === 5 && WG.protein.options.length === 6 && WG.extra.options.length === 30 && WG.dip.options.length === 16 && WG.dip.none === "Ohne Dip", true);
check("Wolt: „Rotes Pesto, 80g“ (seit 21.10.2026 wieder) unter „Dein Dip“ für 1,00 € = Shop-Werte je 100 g × 80 g (264 kcal / 22,96 g F / 10,24 g KH / 3,68 g E) · Guacamole: wechselt bei Wolt (21.–26.10. und 02.–14.11.2026 nicht im Fenster, seit 15.11.2026 wieder; „Guacamole“ ohne Mengenangabe → Shop-Portion 100 g = 194 kcal, 3,00 €), bleibt immer im Tab; bei Uber Eats „Guacamole (100g)“ · _meta.notOnWolt und woltMapUnused zählen nur, was Wolt gerade nicht führt (= genau die markierten Optionen)", (() => {
  const rp = wopt("dip_rotes_pesto_80g"), ing = T.COMPLEAT.ingredients.find(x => x.id === "rotes_pesto");
  const marked = [...new Set(W.groups.flatMap(g => g.options).filter(o => o.notListed).map(o => o.name))].sort().join("|");
  return !!rp && rp.name === "Rotes Pesto, 80g" && rp.price === 1 && rp.amount === 80 && rp.role === "dip" && T.KEYS.every(k => Math.abs(rp[k] - Math.round(ing.per100[k] * rp.amount / 100 * 100) / 100) < 1e-9) &&
    rp.kcal === 264 && rp.fat === 22.96 && rp.carbs === 10.24 && rp.protein === 3.68 &&
    (() => { const g = W.groups.flatMap(x => x.options).filter(o => o.ing === "guacamole"), u = uopt("Guacamole (100g)"), gi = T.COMPLEAT.ingredients.find(x => x.id === "guacamole");
      return g.length === 1 && g[0].name === "Guacamole" && g[0].amount === 100 && g[0].price === 3 && g[0].kcal === 194 && u.amount === 100 && u.price === 3 && u.kcal === gi.per100.kcal && u.kcal === 194 &&
        rawC._meta.notOnWolt.includes("Guacamole (100g)") === !!g[0].notListed; })() &&
    [...rawC._meta.woltMapUnused].sort().join("|") === marked;
})(), true);
check("Wolt-Grenzen: Basis 0–5 · Proteine 0–10 · Extras 0–30 · Dip genau 1", WG.base.max === 5 && WG.protein.max === 10 && WG.extra.max === 30 && WG.dip.min === 1 && WG.dip.max === 1, true);
check("Wolt-Mengen: Basmatireis/Salat-Mix bis 4×, Protein Nudeln 1×, Hähnchen bis 10×, Pulled Salmon 1×, Extras 1×", wopt("base_basmatireis_250_g").maxQty === 4 && wopt("base_salat_mix_80_g").maxQty === 4 && wopt("base_protein_nudeln_200_g").maxQty === 1 && wopt("protein_haehnchen_80_g").maxQty === 10 && wopt("protein_pulled_salmon_80_g").maxQty === 1 && WG.extra.options.every(o => o.maxQty === 1), true);
check("Wolt: Grundpreis 3 € (seit 27.09.2026, vorher 2 €), jede Option mit Preis, Rolle = Gruppe", W.basePrice === 3 && W.item === "Build your Bowl" && W.groups.every(g => g.options.every(o => typeof o.price === "number" && o.role === g.id)), true);
// Bis 26.09.2026 zeigte Wolt 4 € auf der Menükarte (Grundpreis 2 € + im Pflicht-Dip vorausgewählter „Curvy Curry Dip“, User-Rückfrage 16.09.2026).
// Seit 27.09.2026 ist „Ohne Dip“ die Standard-Option (Wolt-Web-UI: Button 3,00 € = Grundpreis) → keine Vorauswahl mit Aufpreis, kein Hinweis.
check("Wolt: keine Vorauswahl mehr (Standard-Dip „Ohne Dip“) → Menükarte = Grundpreis 3 €, kein Hinweistext", !(W.preselected && W.preselected.length) && rawC.wolt.cardPrice === 3 && rawC.wolt.itemPrice === 3 && T.bowlPreselectNote(W, "Wolt") === "", true);
check("bowlPreselectNote: wählt eine Plattform etwas mit Aufpreis vor, nennt der Hinweis Kartenpreis, Vorauswahl und „Ohne …“ (Testmenü)", (() => { const m = Object.assign({}, W, { preselected: [{ group: "dip", name: "Curvy Curry Dip", price: 2 }] }); const n = T.bowlPreselectNote(m, "Wolt"); return n.includes("Wolt shows €5.00") && n.includes("Curvy Curry Dip €2.00") && n.includes("Ohne Dip"); })(), true);
check("bowlPreselectNote (Uber Eats): keine Vorauswahl → kein Hinweis", T.bowlPreselectNote(UE, "Uber Eats") === "" && !(UE.preselected && UE.preselected.length) && rawC.ubereats.cardPrice === rawC.ubereats.itemPrice, true);
check("Hinweistext beider Compleat-Tabs bindet bowlPreselectNote ein", (SCRIPT.match(/bowlPreselectNote\(m,/g) || []).length === 2, true);
check("bowlValidate meldet Vorauswahl auf unbekannte Gruppe", (() => { const bad = JSON.parse(JSON.stringify(T.COMPLEAT)); bad.wolt.preselected = [{ group: "gibtsnicht", name: "X", price: 1 }]; return T.bowlValidate(bad, ["wolt"]).some(x => /preselected: unbekannte Gruppe/.test(x)); })(), true);
check("Wolt-Preise: Basmatireis 2,50 € · Hähnchen 3,00 € · Pulled Salmon 4,00 €", wopt("base_basmatireis_250_g").price === 2.5 && wopt("protein_haehnchen_80_g").price === 3 && wopt("protein_pulled_salmon_80_g").price === 4, true);
check("Salat-Mix: seit 02.11.2026 auch bei Wolt 80 g wie im Shop (13,6 kcal; bis dahin nannte Wolt 100 g = 17 kcal), weder ×1,25 noch andere Werte je 100 g", wopt("base_salat_mix_80_g").name === "Salat-Mix, 80 g" && wopt("base_salat_mix_80_g").amount === 80 && wopt("base_salat_mix_80_g").kcal === 13.6 && T.COMPLEAT.ingredients.find(x => x.id === "salatmix").portion === 80 && T.COMPLEAT.ingredients.find(x => x.id === "salatmix").per100.kcal === 17, true);
check("Basmatireis 250 g: 330 kcal · 70 g KH · 7,5 g P", wopt("base_basmatireis_250_g").kcal === 330 && wopt("base_basmatireis_250_g").carbs === 70 && wopt("base_basmatireis_250_g").protein === 7.5, true);
check("Walnusskerne 20 g: 140,8 kcal (bis 09.11.2026 zeigte der Shop fälschlich 7 kcal)", wopt("extra_walnusskerne_20_g").kcal, 140.8);
check("Röstzwiebeln 20 g: 118 kcal (bis 09.11.2026 rechnete die Shop-Anzeige mit 18 g)", wopt("extra_roestzwiebeln_20_g").kcal, 118);
check("Granatapfelkerne 15 g: 11,1 kcal (Shop rechnet mit 20 g)", wopt("extra_granatapfelkerne_15_g").kcal, 11.1);
check("Sojasoße 20 ml: typische Werte (USDA, User 27.10.2026) — 11,47 kcal / 1,76 g E / 2,97 g Salz (die Shop-Werte ergäben 4,2 kcal / 0,48 g E / 2,87 g Salz, die Shop-Anzeige rechnet zudem mit 40 ml)", wopt("dip_sojasosse_20ml").kcal === 11.47 && wopt("dip_sojasosse_20ml").protein === 1.76 && wopt("dip_sojasosse_20ml").salt === 2.97, true);
check("Hart gekochtes Ei 50 g (neu bei Wolt): offizielle Shop-Werte 77,5 kcal / 6,55 g P", wopt("extra_hart_gekochtes_ei_50_g").kcal === 77.5 && wopt("extra_hart_gekochtes_ei_50_g").protein === 6.55, true);
check("Portionswerte = pro 100 g × Menge / 100 (alle Wolt-Optionen)", W.groups.flatMap(g => g.options).every(o => { const ing = T.COMPLEAT.ingredients.find(x => x.id === o.ing); return T.KEYS.every(k => Math.abs(o[k] - Math.round(ing.per100[k] * o.amount / 100 * 100) / 100) < 1e-9); }), true);
// Uber Eats
check("Uber Eats „Selbst zusammenstellen“: Grundpreis 3 € (seit 27.09.2026, vorher 1 €), Gruppen Base · Proteine · Vitamine · Toppings · Dips", UE.item === "Selbst zusammenstellen" && UE.basePrice === 3 && UE.groups.map(g => g.name).join("|") === "Base|Proteine|Vitamine|Toppings|Dips", true);
check("Uber Eats: Base 10 (Basmati, Salatmix, Kürbis, Quinoa, Protein-Pasta, je ganz + halb) · Proteine 17 · Vitamine 14 · Toppings 8 · Dips 16 + „ohne Dip“ (Optionen gerade ausverkaufter Zutaten kämen aus dem letzten Lauf)", UG.base.options.length === 10 && UG.protein.options.length === 17 && UG.vitamine.options.length === 14 && UG.toppings.options.length === 8 && UG.dip.options.length === 16 && UG.dip.none === "ohne Dip", true);
check("Uber Eats: Gruppen bis 100 Auswahlen, Dips Pflicht (1–100), Stepper Base bis 10×, sonst bis 5×", UE.groups.every(g => g.max === 100) && UG.dip.min === 1 && UG.base.options.every(o => o.maxQty === 10) && UE.groups.filter(g => g.id !== "base").every(g => g.options.every(o => o.maxQty === 5)), true);
check("Uber Eats: Rollen — 12 Haupt-Protein-Optionen (inkl. halber, mit Mushroots), Ei/Edamame/Erbsen/Feta/Ziegenkäse unter „Proteine“ als Extras, Vitamine + Toppings Extras", ueAll.filter(o => o.role === "protein").length === 12 && ["hart_gekochtes_ei", "edamame", "erbsen", "feta_kaese", "ziegenkaese"].every(id => ueAll.filter(o => o.ing === id).length === 1 && ueAll.filter(o => o.ing === id).every(o => o.role === "extra" && o.group === "protein")) && UG.vitamine.options.every(o => o.role === "extra") && UG.toppings.options.every(o => o.role === "extra") && UG.base.options.every(o => o.role === "base") && UG.dip.options.every(o => o.role === "dip"), true);
check("Uber Eats: 11 halbe Portionen (5 Base, 6 Proteine), je halbe Menge zum halben Preis der ganzen — außer Mushroots (45 g / 2 € neben 75 g / 3 €) und seit 10.11.2026 Rinderhackbällchen (halbe 50 g / 1,50 € neben ganzer 90 g / 3 €), beide dokumentiert", (() => { const hs = ueAll.filter(o => o.half); const ok = o => { const f = ueAll.find(y => !y.half && y.ing === o.ing && y.group === o.group); return !!f && f.amount === 2 * o.amount && Math.abs(f.price - 2 * o.price) < 1e-9; }; const nd = rawC._meta.ubereats.halfNotDouble; return hs.length === 11 && UG.base.options.filter(o => o.half).length === 5 && hs.filter(o => !ok(o)).map(o => o.ing).sort().join() === "mushroots_pilzbaellchen,rinderhackbaellchen" && nd.length === 2 && nd.some(x => /45 g/.test(x)) && nd.some(x => /^Rinderhackbällchen - Halbe Portion \(50g\) — .*50 g für 1,50 €, ganze Portion 90 g/.test(x)); })(), true);
check("Uber Eats: Salatmix 80 g = Shop-Portion (13,6 kcal), halbe 40 g (6,8 kcal)", uopt("Salatmix (80g)").amount === 80 && uopt("Salatmix (80g)").kcal === 13.6 && uopt("Salatmix - Halbe Portion (40g)").kcal === 6.8, true);
check("Uber Eats: Preise Basmati Reis 2,50 € · halbe 1,25 € · Pulled Salmon 4,00 € · Chili Gewürz 0 €", uopt("Basmati Reis (250g)").price === 2.5 && uopt("Basmati Reis - Halbe Portion (125g)").price === 1.25 && uopt("Pulled Salmon (80g)").price === 4 && uopt("Chili Gewürz (1g)").price === 0, true);
check("Uber Eats: Portionswerte = pro 100 g × Menge / 100 (alle Optionen)", ueAll.every(o => { const ing = T.COMPLEAT.ingredients.find(x => x.id === o.ing); return T.KEYS.every(k => Math.abs(o[k] - Math.round(ing.per100[k] * o.amount / 100 * 100) / 100) < 1e-9); }), true);
check("Uber Eats: Kurznamen ohne Menge, halbe Portion als „½ …“", uopt("Basmati Reis (250g)").short === "Basmati Reis" && uopt("Hühnchen - Halbe Portion (40g)").short === "½ Hühnchen" && uopt("Olivenöl (20ml), Salz & halbe Zitrone").short === "Olivenöl, Salz & halbe Zitrone", true);
check("Uber Eats: Quinoa seit 21.10.2026 im Rechner-Menü — ganz 250 g (305 kcal, 3,50 €) und halb 125 g (152,5 kcal, 1,75 €), nichts als gesperrt übersprungen", (() => { const q = uopt("Bunter Bio Quinoa (250g)"), h = uopt("Bunter Bio Quinoa - Halbe Portion (125g)"); return ueAll.filter(o => o.ing === "bunter_bio_quinoa").length === 2 && q.kcal === 305 && q.price === 3.5 && q.role === "base" && h.half === true && h.kcal === 152.5 && h.price === 1.75 && updC.buildMenu(rawC, "ubereats").skipped.length === 0; })(), true);
check("Uber Eats: Halbe Limette (ohne offizielle Werte) gibt es dort seit 27.09.2026 nicht mehr → keine Option ohne Werte", !ueAll.some(o => /Limette/.test(o.name)) && rawC._meta.ubereats.noData.length === 0, true);
check("Uber Eats: kcal-Angaben geprüft — Abweichungen nur Granatapfelkerne (15 statt 11,1) und, solange Uber Eats sie zeigt, Protein-Pasta halbe (238 statt 190,5; am 21.10.2026 ausverkauft und ausgeblendet); Sojasauce seit der Erfassung vom 02.12.2026 „adds 4 Cal.“ = Shop-Werte × 20 ml (vom 27.09. bis 01.12.2026 8 = Shop-Anzeige mit 40 ml; geprüft gegen die offiziellen Shop-Werte, auch wenn der Rechner seit 27.10.2026 typische Werte nimmt); Quinoa nicht mehr (bis zur Erfassung vom 03.11.2026 nannte Uber Eats noch die alten 130 / 65 kcal, seit dem 10.11.2026 305 / 153 = die neuen Shop-Werte)", (() => {
  const capU = U.readJSON(__dirname + "/data/compleat-ubereats-menu.json"), ppHalf = capU.groups.some(g => g.options.some(o => o.title === "Protein-Pasta - Halbe Portion (100g)"));
  return rawC._meta.ubereats.kcalDiffs.map(d => d.ubereats + ":" + d.ubereatsKcal + ":" + d.shopKcal).sort().join("|") === ["Granatapfelkerne (15g):15:11.1", ...(ppHalf ? ["Protein-Pasta - Halbe Portion (100g):238:190.5"] : [])].join("|") &&
    capU.groups.find(g => g.title === "Dips").options.find(o => o.title === "Sojasauce (20ml)").subtitle === "adds 4 Cal.";
})(), true);
check("Uber Eats: seit der Erfassung vom 10.11.2026 dieselben Mengen wie der Shop (bis 03.11.2026 noch Hühnchen, Vegane Hackbällchen, Rinderhackbällchen, Pulled Salmon je 100 g) — Mengenabweichung nur noch beim Ei (Name „(40g)“ wie im Shop, gerechnet 50 g laut kcal-Angabe), jede Shop-Zutat angeboten", rawC._meta.ubereats.portionDiffs.map(d => d.ubereats + ":" + d.ubereatsAmount + ":" + d.shopPortion).join("|") === "Hart gekochtes Ei (40g):50:40" && rawC._meta.ubereats.notOnUberEats.every(n => rawC.ingredients.some(x => x.shopName === n && UE.groups.some(g => g.options.some(o => o.ing === x.id && o.notListed)))), true);
check("Uber-Eats-Erfassung (zuletzt 07.12.2026; was Uber Eats gerade ausblendet, wechselt täglich — am 02.12.2026 Trüffel Light und Honey Muscle Mustard, am 07.12.2026 Protein-Pasta ganz und halb und Trüffel Light): jede gelistete Option des Uber-Eats-Tabs steht in der Erfassung, jede markierte (notListed, Datum bis zur Erfassung) nicht — die markierten bleiben aus dem letzten Lauf im Tab (User 03.11.2026), = _meta.notListed.ubereats; sonst nur „ohne Dip“ und die Werbe-Gruppe „Bock auf unsere Seasonals?“ (maxPermitted 0, ignoriert); die fünf Gruppen Dips, Base, Proteine, Vitamine, Toppings (Reihenfolge im Fenster wechselt, siehe windowOrder); Zeitstempel, Grundpreis und Produktseite = raw.json", (() => {
  const capU = U.readJSON(__dirname + "/data/compleat-ubereats-menu.json"), titles = capU.groups.flatMap(g => g.options.map(o => o.title)), opts = UE.groups.flatMap(g => g.options);
  const listed = opts.filter(o => !o.notListed), hidden = opts.filter(o => o.notListed), promo = capU.groups.filter(g => g.maxPermitted === 0), day = capU.capturedAt.slice(0, 10);
  const metaNL = (rawC._meta.notListed.ubereats || []).map(x => x.name + ":" + x.since).sort().join();
  return capU.capturedAt >= "2026-12-07" && listed.length > 50 && listed.every(o => titles.includes(o.name)) && hidden.every(o => !titles.includes(o.name) && /^2026-\d\d-\d\d$/.test(o.notListed) && o.notListed <= day) &&
    hidden.map(o => o.name + ":" + o.notListed).sort().join() === metaNL && titles.length === listed.length + 1 + promo.reduce((a, g) => a + g.options.length, 0) && titles.includes("ohne Dip") &&
    promo.length === 1 && promo[0].title === "Bock auf unsere Seasonals?" && capU.groups.filter(g => g.maxPermitted !== 0).map(g => g.title).sort().join() === "Base,Dips,Proteine,Toppings,Vitamine" &&
    /ubereats\.com\/de-en\/store\/compleat-frankfurt-nordend\//.test(capU.pageUrl) && rawC.ubereats.capturedAt === capU.capturedAt && rawC.ubereats.itemPrice === capU.item.price / 100;
})(), true);
// Sojasauce mit typischen Werten (User 27.10.2026: „die Nährwerte der Sojasoße bei Compleat scheinen nicht realistisch — nimm lieber die typischen
// Nährwerte für Sojasauce“): USDA FoodData Central #174277 statt der Shop-Werte; die Shop-Werte bleiben für alle Kontrollen gegen den Shop
const sojaC = rawC.ingredients.find(x => x.id === "sojasauce"), sojaB = T.COMPLEAT.ingredients.find(x => x.id === "sojasauce");
check("Sojasauce: typische Werte statt der Shop-Werte (User 27.10.2026) — USDA FoodData Central #174277 (gebraute Sojasauce, Shoyu) je 100 g: 53 kcal / 8,14 g E / 4,13 g KH (4,93 „by difference“ − 0,8 Ballaststoffe) / 0,57 g F / 0,4 g Zucker / 13,725 g Salz (Natrium 5490 mg × 2,5); je 100 ml über das USDA-Portionsgewicht 1 tbsp (14,79 ml) = 16 g: 57,35 kcal / 8,81 g E / 4,47 g KH / 14,85 g Salz", (() => {
  const r = sojaC.reference, f = 16 / 14.78676478125, g = r.per100g;
  return sojaC.unit === "ml" && sojaC.portion === 20 && /^USDA FoodData Central, SR Legacy #174277 /.test(sojaC.valuesFrom) && r.label === "USDA FoodData Central" &&
    g.kcal === 53 && g.protein === 8.14 && g.carbs === 4.13 && g.fat === 0.57 && g.sat === 0.073 && g.sugars === 0.4 && g.fibre === 0.8 && g.salt === 13.725 &&
    U.KEYS.every(k => sojaC.per100[k] === U.round(g[k] * f, 2)) && sojaC.per100.kcal === 57.35 && sojaC.per100.protein === 8.81 && sojaC.per100.carbs === 4.47 && sojaC.per100.salt === 14.85 &&
    r.unitFactor === 1.082 && /1 tbsp \(14,79 ml\) = 16 g/.test(r.density) && U.checkItem({ ...g }).length === 0 && U.checkItem({ ...sojaC.per100 }).length === 0 &&
    U.KEYS.every(k => sojaC.perPortion[k] === U.round(sojaC.per100[k] * 20 / 100, 2));
})(), true);
check("Sojasauce: die offiziellen Shop-Werte bleiben dokumentiert und in allen Kontrollen — shopPer100 (21 kcal / 2,4 g E / 2,3 g KH / 14,35 g Salz je 100 ml) = Shop-Karte; das Salz passt zur Referenz (±5 %), Eiweiß nur ein Viertel; _meta.referenceValues, Auffälligkeit und Entscheidung vom 27.10.2026; Shop-Anzeige-Bug (40 ml: 8 statt 4 kcal) gegen die Shop-Werte; die kcal-Angabe von Uber Eats (seit 02.12.2026 4 kcal, vorher 8) wird gegen die Shop-Werte geprüft — passt, also keine Abweichung (mit den typischen Werten wären es 11)", (() => {
  const card = rawC.shopItems.find(x => x.name === "Sojasauce (20ml)"), rv = rawC._meta.referenceValues || [], bug = rawC._meta.displayBugs.find(b => b.id === "sojasauce"), an = rawC._meta.anomalies.find(a => a.id === "sojasauce");
  return U.KEYS.every(k => sojaC.shopPer100[k] === card.per100[k]) && sojaC.shopPer100.kcal === 21 && sojaC.shopPer100.protein === 2.4 && sojaC.shopPer100.carbs === 2.3 && sojaC.shopPer100.salt === 14.35 &&
    Math.abs(sojaC.per100.salt / sojaC.shopPer100.salt - 1) < 0.05 && sojaC.shopPer100.protein < sojaC.per100.protein / 3 &&
    rv.length === 1 && rv[0].id === "sojasauce" && JSON.stringify(rv[0].per100) === JSON.stringify(sojaC.per100) && JSON.stringify(rv[0].shopPer100) === JSON.stringify(sojaC.shopPer100) &&
    !!an && an.issues.some(x => /User 27[.]10[.]2026/.test(x) && /Drittel/.test(x)) && rawC._meta.decisions.some(d => /^User 27[.]10[.]2026/.test(d) && /Sojasauce/.test(d) && /#174277/.test(d)) &&
    !!bug && bug.shopZeigtKcal === 8 && bug.richtigKcal === 4 && !rawC._meta.ubereats.kcalDiffs.some(d => d.ubereats === "Sojasauce (20ml)") &&
    U.readJSON(__dirname + "/data/compleat-ubereats-menu.json").groups.find(g => g.title === "Dips").options.find(o => o.title === "Sojasauce (20ml)").subtitle === "adds 4 Cal." &&
    /const REFERENCE = \{/.test(fs.readFileSync(__dirname + "/compleat-crawl.js", "utf8"));
})(), true);
check("Sojasauce in beiden Menüs mit den typischen Werten: Wolt „Sojasoße , 20ml“ (1 €, 1×) und Uber Eats „Sojasauce (20ml)“ (1 €, bis 5×) je 11,47 kcal / 1,76 g E / 0,89 g KH / 0,12 g F / 0,17 g Ballaststoffe / 2,97 g Salz; der Block trägt Quelle (ref) und Shop-Werte (shopPer100), sonst hat keine Zutat Referenzwerte", (() => {
  const w = wopt("dip_sojasosse_20ml"), u = uopt("Sojasauce (20ml)");
  const ok = o => !!o && o.amount === 20 && o.unit === "ml" && o.role === "dip" && o.price === 1 && o.kcal === 11.47 && o.protein === 1.76 && o.carbs === 0.89 && o.fat === 0.12 && o.fibre === 0.17 && o.salt === 2.97;
  return ok(w) && ok(u) && w.maxQty === 1 && u.maxQty === 5 && sojaB.ref === "USDA FoodData Central" &&
    JSON.stringify(sojaB.per100) === JSON.stringify(sojaC.per100) && JSON.stringify(sojaB.shopPer100) === JSON.stringify(sojaC.shopPer100) &&
    T.COMPLEAT.ingredients.filter(x => x.ref).length === 1 && rawC.ingredients.filter(x => x.reference).length === 1;
})(), true);
check("App: die Config-Karte beider Compleat-Tabs (auch im Baukasten „Build my order“) sagt, dass die Sojasauce mit typischen Werten rechnet — Quelle, 57 kcal / 8,8 g Eiweiß je 100 ml statt der Shop-Werte 21 kcal / 2,4 g; die Fußzeile nennt die Quelle", (() => {
  const text = (R, st) => {
    global.__h = (type, props, ...children) => ({ type, props: props || {}, children });
    const out = []; const walk = x => { if (x == null || x === false || x === true) return; if (Array.isArray(x)) return x.forEach(walk); if (typeof x !== "object") return out.push(String(x)); walk(x.children); };
    walk(R.renderConfig({ R, st, tg: {}, update: () => {} }));
    global.__h = null;
    return out.join(" ");
  };
  const sw = "Sojasoße uses typical values (USDA FoodData Central: 57 kcal, 8.8 g protein per 100 ml) instead of the Compleat shop's 21 kcal and 2.4 g protein, which are implausibly low.";
  const stW = T.defaultRestoState(CR), stB = Object.assign({}, stW, { extra: Object.assign({}, stW.extra, { build: true }) });
  return text(CR, stW).includes(sw) && text(CU, T.defaultRestoState(CU)).includes(sw.replace("Sojasoße", "Sojasauce")) && text(CR, stB).includes(sw) &&
    CR.footer.includes("typical values for Sojasoße: USDA FoodData Central") && CU.footer.includes("typical values for Sojasauce: USDA FoodData Central");
})(), true);
check("verify-compleat.js und verify-compleat-presets.js prüfen den Shop-Datensatz (bei Referenzwerten die offiziellen shopPer100): Word-Export der Sojasauce = Shop-Werte × 40 ml (8 kcal / 5,74 g Salz)", (() => {
  const src = fs.readFileSync(__dirname + "/verify-compleat.js", "utf8"), srcP = fs.readFileSync(__dirname + "/verify-compleat-presets.js", "utf8");
  return /const shopValues = ing => ing\.shopPer100 \|\| ing\.per100;/.test(src) && /shownFor\(shopValues\(ing\), k, amount\)/.test(src) &&
    /const per100 = ing\.shopPer100 \|\| ing\.per100;/.test(srcP) && Number((sojaC.shopPer100.kcal * 40 / 100).toFixed(0)) === 8 && Number((sojaC.shopPer100.salt * 40 / 100).toFixed(2)) === 5.74;
})(), true);
// Pulled Salmon ohne Ballaststoffe (User 11.11.2026: „Mache die Ballaststoffe bei dem Pulled Salmon bei Compleat raus. Sind bestimmt falsch
// oder“): 6 g je 100 g bei „LACHS, Speisesalz, Rauch“ = Quellfehler → 0 g im Rechner, die Shop-Werte bleiben für alle Kontrollen
const salmC = rawC.ingredients.find(x => x.id === "pulled_salmon"), salmB = T.COMPLEAT.ingredients.find(x => x.id === "pulled_salmon");
check("Pulled Salmon: 0 statt 6 g Ballaststoffe je 100 g (User 11.11.2026) — Zutaten nur „LACHS, Speisesalz, Rauch“, die 215 kcal passen ohne Ballaststoffe besser zu den Makros (210,8; mit 2 kcal je g 222,8); alle übrigen Werte = Shop (20,3 g E / 14,4 g F / 3,5 g ges. / 0 g KH / 2,2 g Salz); je 80 g 0 g Ballaststoffe; CORRECTED mit dem Shop-Wert beim Einbau (Abbruch, wenn Compleat ihn ändert); _meta.corrections, Auffälligkeit und Entscheidung", (() => {
  const c = rawC._meta.corrections || [], an = rawC._meta.anomalies.find(a => a.id === "pulled_salmon"), src = fs.readFileSync(__dirname + "/compleat-crawl.js", "utf8");
  const macros = 4 * salmC.shopPer100.protein + 4 * salmC.shopPer100.carbs + 9 * salmC.shopPer100.fat;
  return salmC.ingredients === "LACHS, Speisesalz, Rauch" && salmC.per100.fibre === 0 && salmC.shopPer100.fibre === 6 && salmC.perPortion.fibre === 0 &&
    U.KEYS.filter(k => salmC.per100[k] !== salmC.shopPer100[k]).join() === "fibre" && salmC.per100.kcal === 215 && salmC.per100.protein === 20.3 && salmC.per100.fat === 14.4 && salmC.per100.sat === 3.5 && salmC.per100.carbs === 0 && salmC.per100.salt === 2.2 &&
    Math.abs(macros - 210.8) < 1e-9 && Math.abs(215 - macros) < Math.abs(215 - (macros + 2 * 6)) && U.checkItem({ ...salmC.per100 }).length === 0 &&
    salmC.perPortion.kcal === 172 && salmC.perPortion.protein === 16.24 && salmC.perPortion.fat === 11.52 && salmC.perPortion.salt === 1.76 &&
    JSON.stringify(salmC.corrected) === JSON.stringify({ keys: ["fibre"], note: "salmon, salt and smoke contain no fibre" }) && !salmC.reference &&
    c.length === 1 && c[0].id === "pulled_salmon" && JSON.stringify(c[0].shop) === JSON.stringify({ fibre: 6 }) && JSON.stringify(c[0].values) === JSON.stringify({ fibre: 0 }) && /User 11[.]11[.]2026/.test(c[0].why) &&
    !!an && an.issues.length === 1 && /LACHS, Speisesalz, Rauch/.test(an.issues[0]) && /User 11[.]11[.]2026/.test(an.issues[0]) && /0 g/.test(an.issues[0]) &&
    rawC._meta.decisions.some(d => /^User 11[.]11[.]2026/.test(d) && /Pulled Salmon/.test(d) && /Ballaststoffe/.test(d)) && /Pulled Salmon mit 0 statt 6 g Ballaststoffen/.test(rawC._meta.basis) &&
    /const CORRECTED = \{/.test(src) && /pulled_salmon: \{\s*shop: \{ fibre: 6 \},\s*values: \{ fibre: 0 \}/.test(src) && !/^\s*pulled_salmon: "/m.test(src) &&
    rawC.ingredients.filter(x => x.corrected).length === 1;
})(), true);
check("Pulled Salmon: die offiziellen Shop-Werte bleiben in allen Kontrollen — shopPer100 = beide Shop-Karten (80 g und halbe 40 g, je 6 g je 100 g); die einzeln abgelesene Shop-Anzeige (4,8 g je 80 g, 2,4 g je 40 g) wird weiter gegen die Shop-Werte geprüft; Word-Export, Fertig-Bowls und Wolt-Produktinfo rechnen mit shopPer100", (() => {
  const cards = rawC.shopItems.filter(x => /^Pulled Salmon/.test(x.name)), ctl = U.readJSON(__dirname + "/data/compleat-shop-anzeige.json"), shown = n => { const x = ctl.items.find(y => y.name === n); return x && (x.shown || (x.lastRead && x.lastRead.shown)); };
  const vs = require("./verify-compleat-shop.js").compare(rawC.shopItems, ctl), src = fs.readFileSync(__dirname + "/compleat-crawl.js", "utf8");
  return cards.length === 2 && cards.every(x => U.KEYS.every(k => x.per100[k] === salmC.shopPer100[k])) && shown("Pulled Salmon (80g)").fibre === "4.8" && shown("Pulled Salmon - Halbe Portion (40g)").fibre === "2.4" &&
    vs.problems.length === 0 && /const per100 = byId\[o\.ingredient\]\.shopPer100 \|\| byId\[o\.ingredient\]\.per100/.test(src);
})(), true);
check("Pulled Salmon in beiden Menüs mit 0 g Ballaststoffen, sonst Shop-Werte × Menge: Wolt „Pulled Salmon, 80 g“ (unter „Deine Proteine“, kein Duplikat unter Extras) und Uber Eats „Pulled Salmon (80g)“ je 172 kcal / 16,24 g E / 11,52 g F / 1,76 g Salz, halbe Portion (40 g) 86 kcal / 8,12 g E; Block trägt fix + shopPer100, keine Quelle (ref); im Such-Index von „Add own order“ 0 g", (() => {
  const all = [wopt("protein_pulled_salmon_80_g"), uopt("Pulled Salmon (80g)"), uopt("Pulled Salmon - Halbe Portion (40g)")];
  const full = o => o.amount === 80 && o.kcal === 172 && o.protein === 16.24 && o.fat === 11.52 && o.sat === 2.8 && o.salt === 1.76;
  const idx = T.SEARCH_INDEX.filter(x => /^Compleat/.test(x.resto) && /^Pulled Salmon/.test(x.name));
  return all.every(o => !!o && o.ing === "pulled_salmon" && o.fibre === 0) && full(all[0]) && full(all[1]) && all[2].amount === 40 && all[2].kcal === 86 && all[2].protein === 8.12 && W.groups.flatMap(g => g.options).filter(o => o.ing === "pulled_salmon").length === 1 &&
    salmB.per100.fibre === 0 && salmB.shopPer100.fibre === 6 && salmB.fix === "salmon, salt and smoke contain no fibre" && !salmB.ref &&
    T.COMPLEAT.ingredients.filter(x => x.fix).length === 1 && idx.length === 3 && idx.every(x => x.fibre === 0);
})(), true);
check("App: Config-Karte beider Compleat-Tabs (auch im Baukasten „Build my order“) und Fußzeile sagen, dass Pulled Salmon mit 0 statt 6 g Ballaststoffen je 100 g rechnet — mit Grund; ohne Pulled Salmon im Menü kein Hinweis", (() => {
  const text = (R, st) => {
    global.__h = (type, props, ...children) => ({ type, props: props || {}, children });
    const out = []; const walk = x => { if (x == null || x === false || x === true) return; if (Array.isArray(x)) return x.forEach(walk); if (typeof x !== "object") return out.push(String(x)); walk(x.children); };
    walk(R.renderConfig({ R, st, tg: {}, update: () => {} }));
    global.__h = null;
    return out.join(" ");
  };
  const note = "Pulled Salmon counts 0 g fibre instead of the Compleat shop's 6 g fibre per 100 g — salmon, salt and smoke contain no fibre.";
  const stW = T.defaultRestoState(CR), stB = Object.assign({}, stW, { extra: Object.assign({}, stW.extra, { build: true }) });
  const noSalmon = Object.assign({}, W, { groups: W.groups.map(g => Object.assign({}, g, { options: g.options.filter(o => o.ing !== "pulled_salmon") })) });
  return T.compleatFixNote(W) === " " + note && T.compleatFixNote(UE) === " " + note && T.compleatFixNote(noSalmon) === "" &&
    text(CR, stW).includes(note) && text(CU, T.defaultRestoState(CU)).includes(note) && text(CR, stB).includes(note) &&
    CR.footer.includes(" · corrected: Pulled Salmon fibre 0 instead of 6 g per 100 g") && CU.footer.includes(" · corrected: Pulled Salmon fibre 0 instead of 6 g per 100 g");
})(), true);
check("Fußzeilen der Compleat-Tabs nennen die Daten der Kontrollen aus den Daten (bis 10.11.2026 standen dort fest „last on 03.11.2026“ und „captured 03.11.2026“): Shop-Anzeige zuletzt abgelesen = _meta.shopControl.readAt, Uber Eats erfasst = capturedAt der Erfassung, Wolt = Stand des Abrufs", (() => {
  const d = iso => iso.slice(8, 10) + "." + iso.slice(5, 7) + "." + iso.slice(0, 4);
  return T.COMPLEAT.shopCheckedAt === rawC._meta.shopControl.readAt && T.COMPLEAT.ubereats.capturedAt === rawC.ubereats.capturedAt.slice(0, 10) && !("capturedAt" in W) &&
    CR.footer.includes("last on " + d(rawC._meta.shopControl.readAt) + ")") && CU.footer.includes("last on " + d(rawC._meta.shopControl.readAt) + ")") &&
    CU.footer.endsWith("captured " + d(rawC.ubereats.capturedAt)) && CR.footer.endsWith(" · " + d(rawC._meta.fetchedAt)) && !/03\.11\.2026/.test(CR.footer + CU.footer);
})(), true);
// beide Plattformen
check("Crunch = Erdnüsse, Walnusskerne, Röstzwiebeln, Schwarzer Sesam + Functional Fall Crunch (Kürbiskerne, Nüsse; seit 27.09.2026) — beide Menüs", [...new Set([...W.groups, ...UE.groups].flatMap(g => g.options).filter(o => o.crunch).map(o => o.ing))].sort().join(",") === "erdnuesse,functional_fall_crunch,roestzwiebeln,schwarzer_sesam,walnusskerne", true);
check("Hinweis am Schalter „No crunch“ nennt jede Crunch-Zutat beider Menüs (auch den Functional Fall Crunch)", (() => { const hint = CR.switches.find(s => s.id === "noCrunch").hint; return CR.switches === CU.switches && [...W.groups, ...UE.groups].flatMap(g => g.options).filter(o => o.crunch).every(o => hint.includes(o.short)); })(), true);
const quinoa = T.COMPLEAT.ingredients.find(x => x.id === "bunter_bio_quinoa");
check("Quinoa: neue offizielle Werte seit 21.10.2026 (vorher 52 kcal je 100 g, vom 15.09. bis 20.10.2026 gesperrt) — 122 kcal / 2 g F / 19,4 g KH / 4,7 g E / 0,7 g Salz je 100 g, ganze und halbe Portion gleich; nicht mehr gesperrt (User 21.10.2026), alter und neuer Stand in _meta.valueChanges", (() => {
  const vc = (rawC._meta.valueChanges || []).filter(v => /Quinoa/.test(v.name));
  return !!quinoa && !quinoa.blocked && T.COMPLEAT_BLOCKED.size === 0 && quinoa.portion === 250 && quinoa.halfPortion === 125 &&
    quinoa.per100.kcal === 122 && quinoa.per100.fat === 2 && quinoa.per100.carbs === 19.4 && quinoa.per100.protein === 4.7 && quinoa.per100.salt === 0.7 &&
    vc.length === 2 && vc.every(v => v.changedAt === "2026-10-21" && v.old.kcal === 52 && v.new.kcal === 122 && v.keys.length === 8) &&
    rawC.shopItems.find(x => x.name === "Bunter Bio Quinoa - Halbe Portion (125g)").per100.protein === 4.7 &&
    rawC._meta.decisions.some(d => /^User 21[.]10[.]2026/.test(d) && /Quinoa/.test(d));
})(), true);
check("Quinoa im Wolt-Menü: „Bunter Quinoa, 250 g“ unter „Deine Basis“ für 3,50 €, bis 4× — je Portion 305 kcal / 11,75 g E / 48,5 g KH / 5 g F", (() => { const w = W.groups.flatMap(g => g.options).filter(o => o.ing === "bunter_bio_quinoa"), o = w[0]; return w.length === 1 && o.name === "Bunter Quinoa, 250 g" && o.group === "base" && o.role === "base" && o.price === 3.5 && o.maxQty === 4 && o.amount === 250 && o.kcal === 305 && o.protein === 11.75 && o.carbs === 48.5 && o.fat === 5; })(), true);
check("Sperre bleibt als Mechanismus: wird eine Zutat gesperrt (Test: Quinoa), lässt compleat-update.js sie aus beiden Plattform-Menüs weg (Wolt 1, Uber Eats 2 Optionen übersprungen); aktuell ist nichts gesperrt", (() => { const t = JSON.parse(JSON.stringify(rawC)); t.ingredients.find(x => x.id === "bunter_bio_quinoa").blocked = "Test"; const w = updC.buildMenu(t, "wolt"), u = updC.buildMenu(t, "ubereats"); return w.skipped.length === 1 && /Quinoa/.test(w.skipped[0]) && u.skipped.length === 2 && [...w.groups, ...u.groups].every(g => g.options.every(o => o.ing !== "bunter_bio_quinoa")) && updC.buildMenu(rawC, "wolt").skipped.length === 0 && !rawC.ingredients.some(x => x.blocked); })(), true);
check("Kein Schalentier bei Compleat (Allergene + Namen, beide Menüs)", T.COMPLEAT.ingredients.every(x => !x.shellfish && !T.isShellfish(x)) && [...W.groups, ...UE.groups].every(g => g.options.every(o => !T.isShellfish(o))), true);
const metaC = rawC._meta;
check("_meta: 8 dokumentierte Auffälligkeiten (Quinoa seit den neuen Werten vom 21.10.2026 nicht mehr; halbe Kürbis-Portion mit anderem Zucker je 100 g; seit 27.10.2026 die Shop-Werte der Sojasauce, im Rechner ersetzt)", metaC.anomalies.map(a => a.id).sort().join(",") === "avocado,chili_gewuerz,edamame,honey_muscle_mustard,kuerbiswuerfel_mariniert,olivenoel_salz_halbe_zitrone,pulled_salmon,sojasauce", true);
check("_meta: 3 Anzeige-Bugs im Shop dokumentiert (Ei mit 50 statt 40 g, Granatapfelkerne mit 20 statt 15 g, Sojasauce mit 40 statt 20 ml) — Walnusskerne, Functional Fall Crunch und Röstzwiebeln rechnet die Anzeige seit dem 10.11.2026 richtig mit 20 g (_meta.portionChanges: Anzeige-Menge 1/1/18 → 20)", metaC.displayBugs.map(b => b.id).sort().join(",") === "granatapfelkerne,hart_gekochtes_ei,sojasauce" &&
  ["Walnusskerne (20g):1", "Functional Fall Crunch (20g):1", "Röstzwiebeln (20g):18"].every(e => { const [n, d] = e.split(":"); return metaC.portionChanges.some(c => c.where === "Shop" && c.name === n && c.oldName === n && c.oldDisplay === +d && c.newDisplay === 20 && c.changedAt === "2026-11-10"); }), true);
check("_meta: Mengenabweichung Wolt ↔ Shop: nur noch Hart gekochtes Ei (50 statt 40 g; der Salat-Mix hat seit 02.11.2026 bei beiden 80 g)", metaC.portionDiffs.map(d => d.wolt).join("|") === "Hart gekochtes Ei, 50 g", true);
check("_meta: Koriander in der Guacamole vermerkt", metaC.dislikes.some(d => /Guacamole/.test(d) && /Koriander/i.test(d)), true);
check("_meta: Entscheidungen des Users mit Datum (inkl. Preislimit + Uber Eats)", metaC.decisions.length >= 7 && metaC.decisions.every(d => /^User [0-9]{2}[.][0-9]{2}[.][0-9]{4}/.test(d)) && metaC.decisions.some(d => /Preislimit/.test(d)) && metaC.decisions.some(d => /Uber Eats/.test(d)), true);
check("_meta: 4-€-Rückfrage dokumentiert (damals 2 € + vorausgewählter Dip, seit 27.09.2026 „Ohne Dip“) + Entscheidung 27.09.2026 (neue Zutaten, ausverkauft drin, gestrichen raus)", metaC.decisions.some(d => /User 16[.]09[.]2026/.test(d) && /4 €/.test(d) && /damals 2 € Grundpreis/.test(d) && /Ohne Dip/.test(d)) && metaC.decisions.some(d => /^User 27[.]09[.]2026/.test(d) && /ausverkaufte drin/.test(d)) && /keine Vorauswahl/.test(metaC.woltRules) && /keine Vorauswahl/.test(metaC.ubereatsRules), true);
check("verify-compleat.js: Word-Export = nachgerechnete Shop-Anzeige; Quinoa als „seit dem Word-Export geändert“ erkannt (Word zeigt genau den alten Stand aus _meta.valueChanges)", (() => { try { const out = String(require("child_process").execFileSync(process.execPath, [__dirname + "/verify-compleat.js"], { stdio: "pipe" })); return /Seit dem Word-Export geändert: Bunter Bio Quinoa \(250g\) \(Compleat hat die Werte am 2026-10-21 geändert/.test(out); } catch (e) { return false; } })(), true);
check("_meta: halbe Portionen haben je 100 g dieselben Werte wie die ganze — Ausnahme Kürbis (Zucker 1,7 statt 1,5; geprüft und akzeptiert); Quinoa seit 21.10.2026 ganz = halb (vorher halbe Portion 0,9 statt 1,8 g Eiweiß)", (() => { const h = Object.fromEntries(metaC.halfPortionDiffs.map(d => [d.id, d])); return metaC.halfPortionDiffs.length === 1 && !h.bunter_bio_quinoa && h.kuerbiswuerfel_mariniert.halb.sugars === 1.7 && h.kuerbiswuerfel_mariniert.ganz.sugars === 1.5 && metaC.halfPortionAccepted.length === 1 && /Kürbis/.test(metaC.halfPortionAccepted[0]); })(), true);
// Abgleich mit den 41 Fertig-Bowls des Onlineshops (data/compleat-presets.json, Anzeige vom 16.09.2026)
const presetsC = U.readJSON(__dirname + "/data/compleat-presets.json");
const vp = require("./verify-compleat-presets.js");
const vpRes = vp.verifyPresets(rawC, presetsC);
if (vpRes.failures.length) vpRes.failures.forEach(f => console.log(f));
check("Fertig-Bowls: 41 Bowls, Shop-Rechnung reproduziert jede Anzeige, keine unerklärte Abweichung", presetsC.bowls.length === 41 && vpRes.failures.length === 0, true);
check("Fertig-Bowls: unser Datensatz trifft 31 von 41 Anzeigen im Rahmen der Rundung (Rest = bekannte Shop-Effekte; bis 26.09.2026 33 — die zwei Super Bowls enthalten die gestrichene Süßkartoffel)", vpRes.rows.filter(r => r.direct).length, 31);
check("Fertig-Bowls (User-Beispiele): Classic Bowl - High Protein 730 kcal ohne Abweichung · Super Bowl - High Protein 759 kcal nur noch über die gestrichene Süßkartoffel erklärt", (() => { const c = vpRes.rows.find(x => x.name === "Classic Bowl - High Protein"), sb = vpRes.rows.find(x => x.name === "Super Bowl - High Protein"); return !!c && c.direct && c.shown.kcal === 730 && Math.abs(c.ours.kcal - 730) < 1 && Math.abs(c.ours.protein - c.shown.protein) <= 0.05 && !!sb && !sb.direct && sb.why.join() === "fehlt|Süßkartoffel (250g)" && sb.shown.kcal === 759 && Math.abs(sb.ours.kcal - 759) < 1; })(), true);
check("Fertig-Bowls: Shop-Rundung (kcal je Option gerundet, Rest Σ Wert × Menge / 100) — Super Bowl HP 759 statt ungerundet 758,3", (() => { const b = presetsC.bowls.find(x => x.name === "Super Bowl - High Protein"); const t = vp.shopTotal(b.items.map(it => ({ per100: it.per100, q: it.shopAmount }))); return t.kcal === 759 && t.carbs === 72.3 && t.fat === 20.6; })(), true);
check("Fertig-Bowls: Datenfehler im Datensatz fällt auf (Hühnchen-Eiweiß verfälscht → Abgleich meldet Probleme)", (() => { const bad = JSON.parse(JSON.stringify(rawC)); bad.ingredients.find(x => x.id === "huehnchen").per100.protein = 25; return vp.verifyPresets(bad, presetsC).failures.length > 0; })(), true);
check("verify-compleat-presets.js läuft ohne Probleme", (() => { try { require("child_process").execFileSync(process.execPath, [__dirname + "/verify-compleat-presets.js"], { stdio: "pipe" }); return true; } catch (e) { return false; } })(), true);
// Herbst-Karte (User 27.09.2026): neue Zutaten, gestrichene Zutaten, ausverkauft ≠ gestrichen, einzeln angeklickte Shop-Anzeige
check("Neu bei Wolt (27.09.2026): Kürbis 200 g (Base, 112,8 kcal, 3,50 €, 1×), Mushroots 75 g (Protein, 155,25 kcal / 16,5 g P, 3 €, 1×), Ziegenkäse 60 g (174,6 kcal / 12 g P, 2,50 €), Rote Beete 70 g, Grünkohl 20 g, Functional Fall Crunch 20 g (101,4 kcal, Crunch), Trüffel/Siracha/Aioli Light je 3 €", (() => {
  const k = wopt("base_kuerbis_200_g"), m = wopt("protein_pilzbaellchen_mushroots_75_g"), z = wopt("extra_ziegenkaese_60_g"), f = wopt("extra_functional_fall_crunch_20_g");
  return !!k && k.ing === "kuerbiswuerfel_mariniert" && k.role === "base" && k.kcal === 112.8 && k.price === 3.5 && k.maxQty === 1 &&
    !!m && m.ing === "mushroots_pilzbaellchen" && m.role === "protein" && m.kcal === 155.25 && m.protein === 16.5 && m.price === 3 && m.maxQty === 1 &&
    !!z && z.kcal === 174.6 && z.protein === 12 && z.price === 2.5 && wopt("extra_rote_beete_70_g").kcal === 30.1 && wopt("extra_gruenkohl_20_g").kcal === 7.4 && !!f && f.kcal === 101.4 && f.crunch === true && f.price === 1 &&
    ["dip_trueffel_light_inlead_80_g:78.4", "dip_siracha_mayo_light_inlead_80_g:76", "dip_aioli_light_inlead_80_g:77.6"].every(e => { const [id, kc] = e.split(":"); const o = wopt(id); return !!o && o.kcal === +kc && o.price === 3; });
})(), true);
check("Gestrichen = nicht mehr im Shop-Sortiment (auch nicht mit forceStockStatus): Süßkartoffel weder im Datensatz noch in einem Menü, dokumentiert in _meta.removedIngredients", !rawC.ingredients.some(x => x.id === "suesskartoffel") && ![...W.groups, ...UE.groups].some(g => g.options.some(o => /süßkartoffel/i.test(o.name))) && metaC.removedIngredients.some(r => r.id === "suesskartoffel" && /^2026-/.test(r.removedAt)), true);
check("Ausverkauft ≠ gestrichen: ausverkaufte Zutaten (soldOut) bleiben im Datensatz; fehlt eine Option auf einer Plattform, bleibt sie aus dem letzten Lauf im Menü (notListed + notListedSince, User 03.11.2026) — solange die Zutat im Shop-Sortiment ist", (() => {
  const so = new Set(rawC.ingredients.filter(x => x.soldOut).map(x => x.id));
  const carried = [...rawC.wolt.groups, ...rawC.ubereats.groups].flatMap(g => g.options.filter(o => o.notListed));
  return metaC.soldOut.length >= so.size && carried.every(o => rawC.ingredients.some(x => x.id === o.ingredient) && /^\d{4}-\d{2}-\d{2}$/.test(o.notListedSince)) && [...so].every(id => rawC.ingredients.some(x => x.id === id)) && /forceStockStatus/.test(metaC.sources.stock) && ![...rawC.wolt.groups, ...rawC.ubereats.groups].some(g => g.options.some(o => o.soldOut));
})(), true);
check("Kürbiswürfel mariniert: Base 200 g (+ halbe 100 g bei Uber Eats) und als Vitamin 50 g eigene Zutat (gleiche Werte je 100 g, sameAs)", (() => {
  const a = T.COMPLEAT.ingredients.find(x => x.id === "kuerbiswuerfel_mariniert"), b = T.COMPLEAT.ingredients.find(x => x.id === "kuerbiswuerfel_mariniert_50g"), rb = rawC.ingredients.find(x => x.id === "kuerbiswuerfel_mariniert_50g");
  return !!a && !!b && a.portion === 200 && a.halfPortion === 100 && b.portion === 50 && rb.sameAs === "kuerbiswuerfel_mariniert" && JSON.stringify(a.per100) === JSON.stringify(b.per100) &&
    uopt("Kürbiswürfel mariniert (50g)").ing === "kuerbiswuerfel_mariniert_50g" && uopt("Kürbiswürfel mariniert (50g)").role === "extra" && uopt("Kürbiswürfel mariniert - halbe Portion (100g)").ing === "kuerbiswuerfel_mariniert";
})(), true);
check("Hart gekochtes Ei: Shop heißt „(40g)“, die Shop-Anzeige rechnet mit 50 g (78 kcal), Wolt nennt 50 g; Uber Eats heißt seit 10.11.2026 auch „(40g)“, nennt aber 78 kcal (= 50 g) → beide Plattformen 77,5 kcal (UE_AMOUNT, nameAmount 40 → Hinweis nur im Uber-Eats-Tab)", (() => {
  const e = uopt("Hart gekochtes Ei (40g)"), f = rawC._meta.ubereats.amountFixed;
  return T.COMPLEAT.ingredients.find(x => x.id === "hart_gekochtes_ei").portion === 40 && wopt("extra_hart_gekochtes_ei_50_g").kcal === 77.5 && !!e && e.amount === 50 && e.nameAmount === 40 && e.kcal === 77.5 && e.protein === 6.55 && e.price === 1 &&
    !uopt("Hart gekochtes Ei (50g)") && f.length === 1 && f[0].ubereats === "Hart gekochtes Ei (40g)" && f[0].ubereatsKcal === 78 && f[0].amount === 50 && f[0].nameAmount === 40 && /40g/.test(metaC.eggNote) && /50 g/.test(metaC.eggNote) && /10\.11\.2026/.test(metaC.eggNote) &&
    T.compleatAmountNote(UE, "Uber Eats") === " Uber Eats labels Hart gekochtes Ei 40 g, but its own calorie figure fits 50 g — the values here use 50 g." && T.compleatAmountNote(W, "Wolt") === "" &&
    !W.groups.some(g => g.options.some(o => o.nameAmount != null)) && UE.groups.flatMap(g => g.options).filter(o => o.nameAmount != null).length === 1;
})(), true);
check("UE_AMOUNT bricht ab, wenn sich die kcal-Angabe von Uber Eats ändert (Test: 62 statt 78 kcal) — und gilt nur für genau diesen Namen", (() => {
  const src = fs.readFileSync(__dirname + "/compleat-crawl.js", "utf8");
  return /const UE_AMOUNT = \{/.test(src) && src.includes('"Hart gekochtes Ei (40g)": { amount: 50, kcal: 78,') && src.includes("UE_AMOUNT neu prüfen") && src.includes("if (fix) opt.nameAmount = sp.amount;");
})(), true);
check("Shop-Anzeige einzeln angeklickt (zuletzt 07.12.2026: 62 Karten direkt, Protein-Pasta ganz und halb und Trüffel Light ausverkauft — wechselt): alle 65 Karten durchgegangen — wählbare abgelesen (Menge 1), ausverkaufte mit ihrer letzten früheren Ablesung (lastRead, älter als die Ablesung) —, 65 Karten / 520 Werte = Shop-API × Anzeige-Menge; Quinoa mit den neuen Werten (305 kcal je 250 g); verify-compleat-shop.js grün", (() => {
  const ctl = U.readJSON(__dirname + "/data/compleat-shop-anzeige.json"), r = require("./verify-compleat-shop.js").compare(rawC.shopItems, ctl);
  let ok = true; try { require("child_process").execFileSync(process.execPath, [__dirname + "/verify-compleat-shop.js"], { stdio: "pipe" }); } catch (e) { ok = false; }
  const read = ctl.items.filter(x => x.shown), last = ctl.items.filter(x => !x.shown && x.lastRead);
  const c = n => { const x = ctl.items.find(y => y.name === n); return x && (x.shown ? x : x.lastRead); };
  const q = c("Bunter Bio Quinoa (250g)"), qh = c("Bunter Bio Quinoa - Halbe Portion (125g)");
  return ok && r.problems.length === 0 && ctl.readAt >= "2026-12-07" && ctl.items.length === 65 && read.length + last.length === 65 && read.length >= 55 &&
    read.every(x => !x.soldOut && x.qty === 1) && last.every(x => x.soldOut === true && x.lastRead.readAt < ctl.readAt) &&
    r.checked === 65 && r.values === 8 * r.checked && r.earlier.length === last.length && r.soldOutNotChecked.length === 0 &&
    metaC.shopControl.checked === r.checked && metaC.shopControl.values === r.values && metaC.shopControl.earlier.length === last.length && rawC.shopItems.length >= 65 &&
    !!q && q.shown.kcal === "305" && q.shown.protein === "11.8" && q.shown.carbs === "48.5" && q.shown.fat === "5.0" && !!qh && qh.shown.kcal === "153" && qh.shown.protein === "5.9";
})(), true);
check("Shop-Anzeige: Ajvar (105 kcal / 5,3 g F / 11,0 g KH / 1,4 g E), Guacamole (194 kcal), Rotes Pesto (264 kcal / 23,0 g F / 10,2 g KH / 3,7 g E) und Chili Gewürz (ausgewählt zeigt der Shop überall „--“ = 0) einzeln abgelesen (gerade ausverkaufte Karten mit ihrer letzten Ablesung)", (() => {
  const ctl = U.readJSON(__dirname + "/data/compleat-shop-anzeige.json"), c = n => { const x = ctl.items.find(y => y.name === n); return x.shown ? x : x.lastRead; };
  const a = c("Ajvar (100g)"), g = c("Guacamole (100g)"), ch = c("Chili Gewürz (1g)"), rp = c("Rotes Pesto (80g)");
  if (!(rp && rp.qty === 1 && rp.shown.kcal === "264" && rp.shown.fat === "23.0" && rp.shown.carbs === "10.2" && rp.shown.protein === "3.7" && rp.shown.salt === "1.92")) return false;
  return a.qty === 1 && a.shown.kcal === "105" && a.shown.fat === "5.3" && a.shown.carbs === "11.0" && a.shown.protein === "1.4" && a.shown.salt === "1.40" &&
    g.qty === 1 && g.shown.kcal === "194" && g.shown.protein === "1.7" && ch.qty === 1 && U.KEYS.every(k => ch.shown[k] === "--") &&
    U.KEYS.every(k => rawC.shopItems.find(x => x.name === "Chili Gewürz (1g)").per100[k] === 0);
})(), true);
check("Shop-Anzeige übernehmen (merge): heute ausverkaufte Karte behält ihre letzte Ablesung als lastRead (auch über mehrere Durchgänge), heute abgelesene Karten bleiben unverändert; wählbar, aber nie abgelesen → Problem", (() => {
  const vs = require("./verify-compleat-shop.js");
  const old = { readAt: "2026-01-01T10:00:00.000Z", items: [{ name: "A (10g)", uuid: "a", group: "G", qty: 1, shown: { kcal: "5" } }, { name: "B (10g)", uuid: "b", group: "G", qty: 1, shown: { kcal: "7" } }, { name: "C (10g)", uuid: "c", group: "G", soldOut: true, overlay: "Ausverkauft" }] };
  const fresh1 = { readAt: "2026-02-01T10:00:00.000Z", page: "p", items: [{ name: "A (10g)", uuid: "a", group: "G", soldOut: true, overlay: "Ausverkauft" }, { name: "B (10g)", uuid: "b", group: "G", qty: 1, shown: { kcal: "8" } }, { name: "C (10g)", uuid: "c", group: "G", soldOut: true, overlay: "Ausverkauft" }] };
  const m1 = vs.merge(fresh1, old), m2 = vs.merge(Object.assign({}, fresh1, { readAt: "2026-03-01T10:00:00.000Z" }), m1);
  const ctl = U.readJSON(__dirname + "/data/compleat-shop-anzeige.json");
  const never = JSON.parse(JSON.stringify(ctl)); const z = never.items.find(x => x.name === "Ziegenkäse (60g)"); delete z.shown; delete z.qty; z.soldOut = true;
  return m1.readAt === fresh1.readAt && m1.items[0].soldOut === true && m1.items[0].lastRead.readAt === old.readAt && m1.items[0].lastRead.shown.kcal === "5" && m1.items[1].shown.kcal === "8" && !m1.items[1].lastRead && !m1.items[2].lastRead &&
    m2.items[0].lastRead.readAt === old.readAt && m2.readAt === "2026-03-01T10:00:00.000Z" && typeof m1._source === "string" &&
    vs.compare(rawC.shopItems, never).problems.some(p => /Ziegenkäse/.test(p) && /noch nie abgelesen/.test(p));
})(), true);
check("Ajvar: bei Wolt „Ajvar, 100g“ für 3 € (11.10.–01.11.2026 und seit 15.11.2026 im Fenster, User 15.11.2026: „ajvar und balsamico sind wieder verfügbar“; vom 02. bis 14.11.2026 nicht — blieb markiert im Wolt-Tab, User 03.11.2026); im Shop und bei Uber Eats „Ajvar (100g)“ für 3 €, 105 kcal / 1,4 g E / 11 g KH / 5,3 g F = Shop-Werte je 100 g × 100 g; ist er nicht gelistet, nennen ihn notOnWolt und woltMapUnused; der WOLT_MAP-Eintrag bleibt stehen", (() => {
  const u = uopt("Ajvar (100g)"), a = wopt("dip_ajvar_100g"), ing = rawC.ingredients.find(x => x.id === "ajvar"), src = fs.readFileSync(__dirname + "/compleat-crawl.js", "utf8");
  return !!a && !!u && a.name === "Ajvar, 100g" && a.amount === 100 && a.kcal === 105 && a.price === 3 && (!a.notListed || (a.notListed >= "2026-11-02" && a.notListed <= T.COMPLEAT.asOf)) &&
    metaC.notOnWolt.includes("Ajvar (100g)") === !!a.notListed && metaC.woltMapUnused.includes("Ajvar, 100g") === !!a.notListed && U.KEYS.every(k => a[k] === u[k]) &&
    !!u && u.ing === "ajvar" && u.group === "dip" && u.role === "dip" && u.amount === 100 && u.price === 3 &&
    u.kcal === 105 && u.protein === 1.4 && u.carbs === 11 && u.fat === 5.3 && u.sat === 0.6 && u.sugars === 9.2 && u.fibre === 3 && u.salt === 1.4 &&
    !!ing && ing.portion === 100 && U.KEYS.every(k => Math.abs(ing.per100[k] - u[k]) < 1e-9) &&
    src.includes('"Ajvar, 100g": "ajvar"') && T.excludablesFor(CR).some(x => x.id === "ajvar") && T.excludablesFor(CU).some(x => x.id === "ajvar");
})(), true);
check("Balsamico Dressing: bei Wolt „Balsamico Dressing , 80g“ (mit Wolts Leerzeichen) für 1,00 €, bei Uber Eats „Balsamico Dressing (80g)“ für 2,00 € — beide 80 g = Shop-Werte je 100 g × 80 g: 46,4 kcal / 0,08 g E / 7,04 g KH / 1,84 g F / 6,72 g Zucker / 1,6 g Salz; vom 02. bis 14.11.2026 nicht im Wolt-Fenster (blieb markiert im Tab), seit 15.11.2026 wieder (User 15.11.2026)", (() => {
  const w = wopt("dip_balsamico_dressing_80g"), u = uopt("Balsamico Dressing (80g)"), ing = rawC.ingredients.find(x => x.id === "balsamico_dressing");
  return !!w && !!u && !!ing && w.amount === 80 && u.amount === 80 && w.price === 1 && u.price === 2 && w.role === "dip" && u.role === "dip" && ing.portion === 80 &&
    w.kcal === 46.4 && w.protein === 0.08 && w.carbs === 7.04 && w.fat === 1.84 && w.sugars === 6.72 && w.salt === 1.6 && U.KEYS.every(k => w[k] === u[k] && Math.abs(w[k] - Math.round(ing.per100[k] * 80) / 100) < 1e-9) &&
    (!w.notListed || (w.notListed >= "2026-11-02" && w.notListed <= T.COMPLEAT.asOf)) && metaC.woltMapUnused.includes("Balsamico Dressing , 80g") === !!w.notListed;
})(), true);
check("Shop-Anzeige-Abgleich erkennt Fehler: verfälschter Wert → Abweichung; fehlende Karte einer verfügbaren Zutat → Problem", (() => {
  const vs = require("./verify-compleat-shop.js"), ctl = U.readJSON(__dirname + "/data/compleat-shop-anzeige.json");
  const bad = JSON.parse(JSON.stringify(ctl)); bad.items.find(x => x.name === "Ziegenkäse (60g)").shown.protein = "13.0";
  const miss = JSON.parse(JSON.stringify(ctl)); miss.items = miss.items.filter(x => x.name !== "Rote Beete (70g)");
  return vs.compare(rawC.shopItems, bad).problems.some(p => /Ziegenkäse/.test(p) && /protein/.test(p)) && vs.compare(rawC.shopItems, miss).problems.some(p => /Rote Beete/.test(p));
})(), true);
check("Änderungsbericht des Crawls vorhanden (_meta.lastChanges: Shop, Wolt, Uber Eats, Preise, Mengen, Werte)", ["since", "shopAdded", "shopRemoved", "woltAdded", "woltRemoved", "ubereatsAdded", "ubereatsRemoved", "prices", "portions", "values"].every(k => k in metaC.lastChanges), true);
// Neue Mengen (User 02.11.2026: „Compleat hat seine Gramm-Auswahl verändert … bspw. Hähnchen und Rinderhackbällchen“)
check("Neue Mengen im Shop (02.11.2026): Hühnchen, Vegane Hackbällchen, Pulled Salmon 80 g (halbe 40 g), Rinderhackbällchen 90 g (halbe weiter 50 g); Veganes Hühnchen 80 g und Mushroots 75 g unverändert; Werte je 100 g dieselben wie vorher", (() => {
  const ing = id => T.COMPLEAT.ingredients.find(x => x.id === id);
  return ing("huehnchen").portion === 80 && ing("huehnchen").halfPortion === 40 && ing("vegane_hackbaellchen").portion === 80 && ing("vegane_hackbaellchen").halfPortion === 40 && ing("pulled_salmon").portion === 80 && ing("pulled_salmon").halfPortion === 40 &&
    ing("rinderhackbaellchen").portion === 90 && ing("rinderhackbaellchen").halfPortion === 50 && ing("veganes_huehnchen_planted_chicken").portion === 80 && ing("mushroots_pilzbaellchen").portion === 75 &&
    ing("huehnchen").per100.kcal === 125 && ing("huehnchen").per100.protein === 23.2 && ing("rinderhackbaellchen").per100.kcal === 222 && ing("rinderhackbaellchen").per100.protein === 14 && ing("vegane_hackbaellchen").per100.kcal === 154 && ing("pulled_salmon").per100.kcal === 215;
})(), true);
check("Neue Mengen bei Wolt (02.11.2026), alle Werte = Shop je 100 g × Wolt-Menge, Preise unverändert: Hähnchen, 80 g 100 kcal / 18,56 g E, 3 € · Rinderhackbällchen, 90 g 199,8 kcal / 12,6 g E, 3 € · Vegane Hackbällchen, 80 g 123,2 kcal, 3 € · Pulled Salmon, 80 g 172 kcal, 4 € · Salat-Mix, 80 g 13,6 kcal, 2,50 €; auch die Duplikate unter „Deine Extras“", (() => {
  const a = wopt("protein_haehnchen_80_g"), b = wopt("protein_rinderhackbaellchen_90_g"), c = wopt("protein_vegane_hackbaellchen_80_g"), d = wopt("protein_pulled_salmon_80_g"), e = wopt("base_salat_mix_80_g");
  const scaled = o => { const i = T.COMPLEAT.ingredients.find(x => x.id === o.ing); return T.KEYS.every(k => Math.abs(o[k] - Math.round(i.per100[k] * o.amount) / 100) < 1e-9); };
  return a.name === "Hähnchen, 80 g" && a.amount === 80 && a.kcal === 100 && a.protein === 18.56 && a.price === 3 && b.name === "Rinderhackbällchen, 90 g" && b.amount === 90 && b.kcal === 199.8 && b.protein === 12.6 && b.price === 3 &&
    c.name === "Vegane Hackbällchen, 80 g" && c.amount === 80 && c.kcal === 123.2 && c.price === 3 && d.name === "Pulled Salmon, 80 g" && d.amount === 80 && d.kcal === 172 && d.price === 4 && d.maxQty === 1 && e.price === 2.5 && [a, b, c, d, e].every(scaled) &&
    wopt("extra_haehnchen_80_g").kcal === 100 && wopt("extra_rinderhackbaellchen_90_g").kcal === 199.8 && wopt("extra_vegane_hackbaellchen_80_g").kcal === 123.2 && !W.groups.flatMap(g => g.options).some(o => /, 100 g$/.test(o.name) && ["huehnchen", "rinderhackbaellchen", "vegane_hackbaellchen", "pulled_salmon", "salatmix"].includes(o.ing));
})(), true);
check("Neue Mengen in der Shop-Anzeige einzeln abgelesen (02. und 03.11.2026): Hühnchen (80g) 100 kcal / 2,2 g F / 1,3 g KH / 18,6 g E · halbe (40g) 50 kcal · Rinderhackbällchen (90g) 200 kcal / 12,6 g E · halbe (50g) 111 kcal · Vegane Hackbällchen (80g) 123 kcal · Pulled Salmon (80g) 172 kcal", (() => {
  const ctl = U.readJSON(__dirname + "/data/compleat-shop-anzeige.json"), c = n => (ctl.items.find(x => x.name === n) || {}).shown || {};
  const h = c("Hühnchen (80g)"), r = c("Rinderhackbällchen (90g)");
  return h.kcal === "100" && h.fat === "2.2" && h.carbs === "1.3" && h.protein === "18.6" && h.salt === "0.86" && c("Hühnchen - Halbe Portion (40g)").kcal === "50" && r.kcal === "200" && r.protein === "12.6" && r.fat === "12.6" && r.carbs === "9.0" &&
    c("Rinderhackbällchen - Halbe Portion (50g)").kcal === "111" && c("Vegane Hackbällchen (80g)").kcal === "123" && c("Vegane Hackbällchen - Halbe Portion (40g)").kcal === "62" && c("Pulled Salmon (80g)").kcal === "172" && c("Pulled Salmon - Halbe Portion (40g)").kcal === "86" && !ctl.items.some(x => /^(Hühnchen|Rinderhackbällchen|Vegane Hackbällchen|Pulled Salmon) \(100g\)$/.test(x.name));
})(), true);
check("_meta.portionChanges (kumuliert): Shop 7 Karten mit altem und neuem Namen und alter Anzeige-Menge, Wolt 8 Optionen (Basis, Proteine, Extras); Uber Eats keine — lastChanges nennt sie im Änderungsbericht; Preise und Werte je 100 g unverändert", (() => {
  const pc = (metaC.portionChanges || []).filter(c => c.changedAt === "2026-11-02"), sh = pc.filter(c => c.where === "Shop"), wo = pc.filter(c => c.where === "Wolt");
  const hu = sh.find(c => c.name === "Hühnchen (80g)"), rh = sh.find(c => c.name === "Rinderhackbällchen (90g)");
  return sh.length === 7 && wo.length === 8 && pc.filter(c => c.where === "Uber Eats").length === 0 && hu.oldName === "Hühnchen (100g)" && hu.old === 100 && hu.new === 80 && hu.oldDisplay === 100 && hu.newDisplay === 80 && rh.old === 100 && rh.new === 90 &&
    !sh.some(c => /Rinderhackbällchen - Halbe/.test(c.name)) && wo.some(c => c.group === "Deine Basis" && c.oldName === "Salat-Mix, 100 g" && c.name === "Salat-Mix, 80 g") && !(metaC.valueChanges || []).some(v => v.changedAt === "2026-11-02");
})(), true);
check("Uber Eats nennt seit 10.11.2026 die neuen Mengen (bis 03.11.2026 noch 100 g): Hühnchen (80g) 100 kcal / 18,56 g E, halbe (40g) 50 kcal, Rinderhackbällchen (90g) 199,8 kcal, halbe weiter (50g) für 1,50 € — kein „still lists“-Hinweis mehr; der Mechanismus bleibt (Test: Uber Eats mit 100 g → shopAmount 80 und Hinweis), der Ei-Hinweis steht nur im Uber-Eats-Tab", (() => {
  const h = uopt("Hühnchen (80g)"), hh = uopt("Hühnchen - Halbe Portion (40g)"), r = uopt("Rinderhackbällchen (90g)"), rr = uopt("Rinderhackbällchen - Halbe Portion (50g)");
  const stale = T.compleatStaleNote(UE, "Uber Eats"), staleW = T.compleatStaleNote(W, "Wolt");
  const cfgText = (R, st) => { const out = [], old = global.__h; global.__h = (type, props, ...kids) => { for (const k of kids.flat(Infinity)) if (typeof k === "string") out.push(k); return null; }; try { R.renderConfig({ R, st, tg: {}, update: () => {} }); } finally { global.__h = old; } return out.join(" "); };
  const t100 = JSON.parse(JSON.stringify(rawC)); t100.ubereats.groups.find(g => g.id === "protein").options.find(o => o.ingredient === "huehnchen" && !o.half).amount = 100;
  const old = updC.buildMenu(t100, "ubereats"), hOld = old.groups.flatMap(g => g.options).find(o => o.ing === "huehnchen" && !o.half), staleOld = T.compleatStaleNote(old, "Uber Eats");
  const cu = cfgText(CU, T.defaultRestoState(CU)), cr = cfgText(CR, T.defaultRestoState(CR));
  return h.amount === 80 && h.kcal === 100 && h.protein === 18.56 && h.price === 3 && h.shopAmount === undefined && hh.amount === 40 && hh.kcal === 50 && hh.price === 1.5 && r.amount === 90 && r.kcal === 199.8 && r.price === 3 && r.shopAmount === undefined && rr.amount === 50 && rr.price === 1.5 &&
    ueAll.every(o => o.shopAmount === undefined) && stale === "" && staleW === "" && hOld.amount === 100 && hOld.shopAmount === 80 && staleOld.includes("Hühnchen with 100 g (Compleat shop: 80 g)") &&
    !cu.includes("still lists") && !cr.includes("still lists") && cu.includes("Uber Eats labels Hart gekochtes Ei 40 g, but its own calorie figure fits 50 g") && !cr.includes("labels Hart gekochtes Ei");
})(), true);
// Wolt-Bestellfenster + Wolt-Produktinfo (User 03.11.2026: „Hast du die Wolt-Bestellfenster-Gramm-Angaben gecheckt?“)
check("Wolt-Bestellfenster im Browser abgelesen (03., 10. und 15.11.2026): jede Option des Fensters vom 15.11.2026 steht mit genau diesem Namen, dieser Menge und diesem Preis im Wolt-Tab — Basis 5 (Salat-Mix wieder dabei, am 10.11.2026 fehlte er), Proteine 6, 15 Dips (Ajvar, Balsamico Dressing, Guacamole und Joghurt-Salatdressing wieder dabei, vom 02. bis 14.11.2026 fehlten sie; der Protein Tsatsiki Dip fehlt, er bleibt markiert im Tab); was ein Fenster nicht zeigt, bleibt im Tab (User 03.11.2026); je Option Werte = Shop je 100 g × Wolt-Menge", (() => {
  const want = { base: [["Basmatireis, 250 g", 250, 2.5], ["Salat-Mix, 80 g", 80, 2.5], ["Bunter Quinoa, 250 g", 250, 3.5], ["Protein Nudeln, 200 g", 200, 3.5], ["Kürbis, 200 g", 200, 3.5]],
    protein: [["Hähnchen, 80 g", 80, 3], ["Veganes Hähnchen, 80 g", 80, 3], ["Vegane Hackbällchen, 80 g", 80, 3], ["Rinderhackbällchen, 90 g", 90, 3], ["Pulled Salmon, 80 g", 80, 4], ["Pilzbällchen „Mushroots“, 75 g", 75, 3]],
    dip: [["Curvy Curry Dip", 80, 2], ["Honey Muscle Mustard Dip", 80, 2], ["Joghurt-Salatdressing", 80, 2], ["Power Peanut Dip", 80, 2], ["Sexy Sesame Dip", 80, 2], ["Champion Chili-Dip", 80, 2], ["Guacamole", 100, 3], ["Rotes Pesto, 80g", 80, 1],
      ["Ajvar, 100g", 100, 3], ["Sojasoße , 20ml", 20, 1], ["Olivenöl und halbe Zitrone", 20, 2], ["Balsamico Dressing , 80g", 80, 1], ["Trüffel Light (Inlead), 80 g", 80, 3], ["Siracha Mayo Light (Inlead), 80 g", 80, 3], ["Aioli Light (Inlead), 80 g", 80, 3]] };
  const has = (id, [n, a, p]) => WG[id].options.filter(o => o.name === n && o.amount === a && o.price === p).length === 1;
  const ok = o => { const i = T.COMPLEAT.ingredients.find(x => x.id === o.ing); return T.KEYS.every(k => Math.abs(o[k] - Math.round(i.per100[k] * o.amount) / 100) < 1e-9); };
  return Object.entries(want).every(([id, list]) => list.every(x => has(id, x))) && WG.base.options.length === 5 && WG.protein.options.length === 6 &&
    WG.dip.options.length === 16 && WG.dip.options.filter(o => !want.dip.some(([n]) => n === o.name)).map(o => o.name).join() === "Protein Tsatsiki Dip" && W.groups.flatMap(g => g.options).every(ok);
})(), true);
check("Dips ohne Mengenangabe bei Wolt (9 im Tab: Curvy Curry, Honey Muscle Mustard, Joghurt-Salatdressing, Power Peanut, Sexy Sesame, Champion Chili, Guacamole, Olivenöl und halbe Zitrone, Protein Tsatsiki): der Tab rechnet mit der Shop-Portion — 80 g, Guacamole und Protein Tsatsiki 100 g, Olivenöl 20 ml; _meta.portionAssumed nennt genau die, die Wolt gerade führt (15.11.2026: 8, ohne den Protein Tsatsiki Dip; 03.11.2026: 7)", (() => {
  const noAmount = WG.dip.options.filter(o => !/\d\s*(g|ml)$/i.test(o.name)), listed = noAmount.filter(o => !o.notListed);
  return noAmount.map(o => o.name + ":" + o.amount + o.unit).sort().join("|") === ["Curvy Curry Dip:80g", "Honey Muscle Mustard Dip:80g", "Joghurt-Salatdressing:80g", "Power Peanut Dip:80g", "Sexy Sesame Dip:80g", "Champion Chili-Dip:80g", "Guacamole:100g", "Olivenöl und halbe Zitrone:20ml", "Protein Tsatsiki Dip:100g"].sort().join("|") &&
    noAmount.every(o => o.amount === T.COMPLEAT.ingredients.find(x => x.id === o.ing).portion) && metaC.portionAssumed.length === listed.length &&
    listed.every(o => metaC.portionAssumed.some(p => p.startsWith("„" + o.name + "“: ") && p.endsWith(" " + o.amount + " " + o.unit)));
})(), true);
check("Wolt-Produktinfo: Parser liest Gruppe, Option und beide Schreibweisen der Nährwerte („Fett: 5,3 g (davon gesättigte Fettsäuren: 0,9 g)“ und „· Fett 4,8 g“), fehlende Werte = null, Allergene, HTML-Zeichen", (() => {
  const { parseWoltProductInfo: pw } = require("./compleat-crawl.js");
  const html = '<h1>Build your Bowl</h1><p>mit einer Base</p><h2 class="a">Deine Basis</h2><div><a href="#x"><h3 class="b">Kürbis, 200 g</h3></a><p class="c">Nährwertangaben: pro 100 g\nEnergie: 466 kJ / 112,8 kcal\nFett: 5,3 g (davon gesättigte Fettsäuren: 0,9 g)\nKohlenhydrate: 11,4 g (davon Zucker: 3,0 g)\nBallaststoffe: 3,2 g\nEiweiß: 1,5 g\nSalz: 1,1 g\n</p></div><h2>Dein Dip</h2><h3>Pilz &quot;A&quot;,  75 g</h3><p>Allergene: • Enthält Eier</p><p>Nährwertangaben: pro 80 g: 325 kJ / 78 kcal \n· Fett 4,8 g\n · gesättigte Fettsäuren 0,7 g\n · Kohlenhydrate 7,8 g \n· Zucker 4,1 g \n· Eiweiß 0,1 g \n· Salz 1,5 g</p><h3>Ohne Angaben</h3><p>Zusatzstoffe: keine</p>';
  const p = pw(html), k = p[0].nutrition, d = p[1].nutrition;
  return p.length === 3 && p[0].group === "Deine Basis" && p[0].name === "Kürbis, 200 g" && k.label === "pro 100 g" && k.kcal === 112.8 && k.fat === 5.3 && k.sat === 0.9 && k.carbs === 11.4 && k.sugars === 3 && k.fibre === 3.2 && k.protein === 1.5 && k.salt === 1.1 &&
    p[1].group === "Dein Dip" && p[1].name === 'Pilz "A", 75 g' && /Eier/.test(p[1].allergens) && d.label === "pro 80 g" && d.kcal === 78 && d.fat === 4.8 && d.sat === 0.7 && d.carbs === 7.8 && d.sugars === 4.1 && d.fibre === null && d.protein === 0.1 && d.salt === 1.5 && p[2].nutrition === null;
})(), true);
check("Wolt-Produktinfo (Kontrolle im Crawl, _meta.woltProductInfo): 9 Optionen mit eigenen Nährwerten (Mushroots unter Proteine und Extras; Grünkohl nur, solange Wolt ihn führt), jede trifft den Wolt-Tab auf 1 kcal / 0,15 g — „pro 100 g“ in Wolts Text gilt tatsächlich für die Portion (Mushroots 75 g: 155,3 kcal = 207 je 100 g × 75 g); kein Schalentier", (() => {
  const v = metaC.woltProductInfo.values, names = v.map(x => x.name);
  const find = (group, name) => W.groups.find(g => g.name === group).options.find(o => o.name === name);
  const m = v.find(x => x.name === "Pilzbällchen „Mushroots“, 75 g");
  const expect = ["Kürbis, 200 g", "Pilzbällchen „Mushroots“, 75 g", 'Pilzbällchen "Mushroots", 75 g', "Rote Beete, 70 g", "Ziegenkäse, 60 g", "Grünkohl, 20 g", "Trüffel Light (Inlead), 80 g", "Siracha Mayo Light (Inlead), 80 g", "Aioli Light (Inlead), 80 g"].filter(n => W.groups.some(g => g.options.some(o => o.name === n && !o.notListed)));
  return /^https:\/\/prodinfo\.wolt\.com\/de\/[0-9a-f]+\/[0-9a-f]+/.test(metaC.woltProductInfo.url) && expect.length >= 8 && v.length === expect.length && expect.every(n => names.includes(n)) &&
    v.every(x => { const o = find(x.group, x.name); return !!o && o.amount === x.amount && T.KEYS.every(k => x.wolt[k] == null || Math.abs(x.wolt[k] - o[k]) <= (k === "kcal" ? 1 : 0.15)); }) &&
    m.label === "pro 100 g" && m.wolt.kcal === 155.3 && m.wolt.protein === 16.5 && Math.abs(m.ours.kcal - 155.25) < 0.01 && metaC.woltProductInfo.options >= 30 && fs.readFileSync(__dirname + "/compleat-crawl.js", "utf8").includes("krebstier|weichtier");
})(), true);
check("verify-compleat.js gleicht auch die Karten mit neuer Menge ab: Word-Text „Hühnchen (100g)“ über _meta.portionChanges → Hühnchen (80g), mit der damaligen Menge 100 g; Röstzwiebeln mit der damaligen Anzeige-Menge 18 g (seit 10.11.2026 20 g); 41 von 42 Produkten (nur die gestrichene Süßkartoffel fehlt)", (() => { try { const out = String(require("child_process").execFileSync(process.execPath, [__dirname + "/verify-compleat.js"], { stdio: "pipe" })); return /abgeglichen: 41 \(328 Werte\)/.test(out) && /Anzeige-Menge seit dem Word-Export geändert \(mit der damaligen Anzeige-Menge abgeglichen\): Röstzwiebeln \(20g\) \(Anzeige 18 → 20 g am 2026-11-10\)/.test(out) && /Nicht im Shop-Datensatz: Süßkartoffel \(250g\)\n/.test(out.replace(/\r/g, "")) && /Hühnchen \(100g\) → Hühnchen \(80g\)/.test(out) && /Rinderhackbällchen \(100g\) → Rinderhackbällchen \(90g\)/.test(out); } catch (e) { return false; } })(), true);
check("Skill „compleat-aktualisieren“: SKILL.md mit Auslösern und dem Ablauf (Crawl, Shop-Anzeige, Uber-Eats-Erfassung, Abgleiche, Tests)", (() => { const p = __dirname + "/.claude/skills/compleat-aktualisieren/SKILL.md"; if (!fs.existsSync(p)) return false; const t = fs.readFileSync(p, "utf8"); return /^---\nname: compleat-aktualisieren\n/.test(t.replace(/\r/g, "")) && /aktualisiere compleat/i.test(t) && ["compleat-crawl.js", "compleat-shop-capture.js", "ubereats-capture.js", "verify-compleat-shop.js", "node tests.js"].every(x => t.includes(x)); })(), true);

check("Freundes-Link (User 27.09.2026): ?view=compleat zeigt nur Compleat (Wolt) und Edeka Graf — kein Uber Eats, keine anderen Restaurants, keine Spezial-Tabs; ohne Parameter alles; unbekannte Ansicht → volle App", (() => {
  const v = T.visibleTabs(T.SHARE_VIEWS.compleat), all = T.visibleTabs(null);
  return T.shareViewFrom("?view=compleat") === T.SHARE_VIEWS.compleat && T.shareViewFrom("?view=gibtsnicht") === null && T.shareViewFrom("?view=toString") === null && T.shareViewFrom("") === null &&
    T.SHARE_VIEW === null && T.VISIBLE_TABS === T.VISIBLE_TABS && all.special.length === 3 && all.restos.length === T.RESTAURANTS.length &&
    v.special.length === 0 && v.restos.map(r => r.key).join() === "compleat,edeka" && T.SHARE_VIEWS.compleat.keys.every(k => !!T.RESTO_BY_KEY[k]) && T.DEFAULT_TAB === T.RESTAURANTS[0].key;
})(), true);
check("Freundes-Link: die Tab-Zeile der App nutzt die sichtbaren Tabs (VISIBLE_TABS), nicht direkt SPECIAL_TABS/RESTAURANTS", /\.\.\.VISIBLE_TABS\.special\.map\(/.test(SCRIPT) && /\.\.\.VISIBLE_TABS\.restos\.map\(/.test(SCRIPT) && !/\.\.\.SPECIAL_TABS\.map\(s=>btn/.test(SCRIPT), true);
check("Freundes-Link „nur Compleat“ (User 03.10.2026): ?view=compleat-only zeigt nur Compleat (Wolt) — ein einziger Tab, deshalb ohne Tab-Zeile; die übrigen Ansichten behalten ihre Tab-Zeile", (() => {
  const v = T.visibleTabs(T.SHARE_VIEWS["compleat-only"]);
  return T.shareViewFrom("?view=compleat-only") === T.SHARE_VIEWS["compleat-only"] && v.special.length === 0 && v.restos.map(r => r.key).join() === "compleat" &&
    T.showTabRow(v) === false && T.showTabRow(T.visibleTabs(T.SHARE_VIEWS.compleat)) === true && T.showTabRow(T.visibleTabs(null)) === true && T.SHOW_TAB_ROW === true &&
    Object.values(T.SHARE_VIEWS).every(sv => (sv.keys ? sv.keys.length > 0 && !sv.without : Array.isArray(sv.without)) && [...(sv.keys || []), ...(sv.without || []), ...Object.keys(sv.names || {})].every(k => !!T.RESTO_BY_KEY[k]) &&
      (sv.special || []).every(k => ["search", "accurate", "all"].includes(k)));
})(), true);
check("Freundes-Links blenden Teile aus (hide, User 03.10.2026): beide ohne „Meal data for your app“ und ohne „Import from screenshot“; ohne Link ist alles da", (() =>
  T.viewShows(null, "copy") && T.viewShows(null, "screenshot") &&
  !T.viewShows(T.SHARE_VIEWS.compleat, "copy") && !T.viewShows(T.SHARE_VIEWS.compleat, "screenshot") &&
  !T.viewShows(T.SHARE_VIEWS["compleat-only"], "copy") && !T.viewShows(T.SHARE_VIEWS["compleat-only"], "screenshot") &&
  T.SHOW_SCREENSHOT_IMPORT === true)(), true);
check("Freundes-Links in der App: der Kopier-Text rendert dort nichts (CopyNutrition → null, ohne Link das Textfeld); Screenshot-Import und Tab-Zeile hängen an SHOW_SCREENSHOT_IMPORT bzw. SHOW_TAB_ROW", (() => {
  global.__h = (type, props, ...children) => ({ type, props: props || {}, children });
  const n = { kcal: 500, protein: 40, carbs: 50, fat: 10 };
  const inApp = T.CopyNutrition({ n }), inShare = T.CopyNutrition({ n, view: T.SHARE_VIEWS.compleat }), inOnly = T.CopyNutrition({ n, view: T.SHARE_VIEWS["compleat-only"] });
  global.__h = null;
  return inApp != null && typeof inApp === "object" && inShare === null && inOnly === null &&
    /SHOW_SCREENSHOT_IMPORT&&h\("div",\{style:\{marginBottom:16\}\},\s*h\("label"/.test(SCRIPT) && (SCRIPT.match(/"Import from screenshot"/g) || []).length === 1 &&
    /SHOW_TAB_ROW&&h\("div",\{style:\{display:"flex",flexWrap:"wrap",gap:8,marginBottom:16\}\},\s*\.\.\.VISIBLE_TABS\.special\.map\(/.test(SCRIPT);
})(), true);
check("Ganze App nur mit Code (User 03.10.2026): ohne Freundes-Link fragt die App den Code ab, bis er auf dem Gerät gespeichert ist; Freundes-Links (und nur bekannte Ansichten) brauchen keinen", (() =>
  T.APP_CODE === "1303" && T.LS.unlocked === "unlocked" && T.appNeedsCode(null, null) === true && T.appNeedsCode(null, "0000") === true && T.appNeedsCode(null, "1303") === false &&
  T.appNeedsCode(T.SHARE_VIEWS.compleat, null) === false && T.appNeedsCode(T.SHARE_VIEWS["compleat-only"], null) === false &&
  T.appNeedsCode(T.shareViewFrom("?view=gibtsnicht"), null) === true)(), true);
check("Code-Abfrage der ganzen App: falscher Code speichert nichts, 1303 merkt sich das Gerät unter „fra_unlocked“; Abfrage-Karte mit Passwortfeld (Zifferntastatur) und „Unlock“; die App startet über Root statt direkt", (() => {
  const before = lsStore.has("fra_unlocked") ? lsStore.get("fra_unlocked") : null;
  lsStore.delete("fra_unlocked");
  const bad = T.appUnlock("0000"), afterBad = lsStore.has("fra_unlocked");
  const ok = T.appUnlock(" 1303 "), stored = lsStore.get("fra_unlocked");
  lsStore.delete("fra_unlocked"); if (before != null) lsStore.set("fra_unlocked", before);
  global.__h = (type, props, ...children) => ({ type, props: props || {}, children });
  const find = (n, pred, out = []) => { if (n == null || typeof n !== "object") return out; if (Array.isArray(n)) { n.forEach(x => find(x, pred, out)); return out; } if (pred(n)) out.push(n); find(n.children, pred, out); return out; };
  const texts = n => { const out = []; const walk = x => { if (x == null || x === false || x === true) return; if (Array.isArray(x)) return x.forEach(walk); if (typeof x !== "object") return out.push(String(x)); walk(x.children); }; walk(n); return out; };
  const tree = T.AppGate({ onUnlock: () => {} });
  global.__h = null;
  const inp = find(tree, x => x.type === "input"), btn = find(tree, x => x.type === "button"), box = find(tree, x => x.props && x.props["aria-label"] === "Code");
  return bad === false && afterBad === false && ok === true && stored === JSON.stringify("1303") &&
    inp.length === 0 && box.length === 1 && texts(box[0]).join("") === "Code" && !/type:\s*"password"/.test(SCRIPT) &&   // kein Passwortfeld mehr (iPhone-Homescreen-App, 30.10.2026)
    btn.filter(b => texts(b).join("") === "Unlock").length === 1 && btn.map(b => texts(b).join("")).filter(t => /^\d$/.test(t)).sort().join("") === "0123456789" && btn.some(b => texts(b).join("") === "⌫") &&
    texts(tree).includes("Enter the code") && /render\(h\(Root\)\)/.test(SCRIPT) && !/render\(h\(App\)\)/.test(SCRIPT) &&
    /appNeedsCode\(SHARE_VIEW, lsGet\(LS\.unlocked, null\)\)/.test(SCRIPT) && /locked \? h\(AppGate, \{ onUnlock:/.test(SCRIPT);
})(), true);
check("Freunde-Version (User 11.10.2026): ?view=friends zeigt die ganze App ohne „Accurate restaurants“ und ohne die Uber-Eats-Tabs von Compleat (Compleat (Uber Eats), seit 02.12.2026 auch Compleat Chili & Curry (Uber Eats)) und — seit 10.12.2026 abends — ohne Knuspr (Delivery); Pre-selected meals heißen dort „Edeka Graf Pre-selected meals“ (in der vollen App unverändert)", (() => {
  const fv = T.SHARE_VIEWS.friends, v = T.visibleTabs(fv), out = ["compleatuber", "compleatwinteruber", "knuspr"];
  return T.shareViewFrom("?view=friends") === fv && v.special.map(s => s.key).join() === "search,all" &&
    v.restos.map(r => r.key).join() === T.RESTAURANTS.filter(r => !out.includes(r.key)).map(r => r.key).join() && v.restos.length === T.RESTAURANTS.length - 3 && JSON.stringify(fv.without) === JSON.stringify(out) &&
    v.restos.find(r => r.key === "meals").name === "Edeka Graf Pre-selected meals" && T.RESTO_BY_KEY.meals.name === "Pre-selected meals" &&
    v.restos.filter(r => r.key !== "meals").every(r => r === T.RESTO_BY_KEY[r.key]) && T.showTabRow(v) === true &&
    T.visibleTabs(null).restos.find(r => r.key === "meals").name === "Pre-selected meals";
})(), true);
check("Freunde-Version: ohne „Import from screenshot“, ohne „Meal data for your app“, ohne „Build my order“ und ohne Code beim Öffnen; die Label correction bleibt hinter dem Code 1303", (() => {
  const fv = T.SHARE_VIEWS.friends;
  return !T.viewShows(fv, "copy") && !T.viewShows(fv, "screenshot") && T.compleatBuilderAvailable(fv) === false && T.appNeedsCode(fv, null) === false && T.EDEKA_FIX_CODE === "1303" &&
    /h\("span", \{ onClick:\(\) => edekaFixToggle\(ctx\)/.test(SCRIPT) && /edekaFixUnlocked \? \{ fix: true \} : \{ fixAsk: true/.test(SCRIPT);
})(), true);
check("Freunde-Version: Compleat (Uber Eats) ist ganz raus — nicht in „All restaurants“ und nicht im Such-Index von „Add own order“; die volle App hat beides weiter", (() => {
  const fv = T.SHARE_VIEWS.friends, v = T.visibleTabs(fv), idx = T.viewSearchIndex(fv), t = tgt(65, 85, 20);
  const all = T.optimizeAll(t, "macros", {}, 5, false, v.restos), full = T.optimizeAll(t, "macros", {}, 5, false);
  return all.length > 0 && !all.some(r => r._resto === "compleatuber") && all.some(r => r._resto === "compleat") && full.some(r => r._resto === "compleatuber") &&
    !idx.some(x => x.resto === "Compleat (Uber Eats)") && idx.some(x => x.resto === "Compleat (Wolt)") && idx.some(x => x.resto === "Edeka Graf Pre-selected meals") &&
    !idx.some(x => x.resto === "Pre-selected meals") && T.SEARCH_INDEX.some(x => x.resto === "Compleat (Uber Eats)") && T.viewSearchIndex(null) === T.SEARCH_INDEX && idx.length < T.SEARCH_INDEX.length &&
    /optimizeAll\(targets, mode, prefs, maxAll, tab === "accurate", VISIBLE_TABS\.restos, excl, incl\)/.test(SCRIPT) && /searchItems\(searchQ, 60, VIEW_SEARCH_INDEX\)/.test(SCRIPT);
})(), true);
check("Compleat-Hinweistext: nennt die nicht gelisteten und die beim letzten Abruf ausverkauften Zutaten genau dann, wenn es welche im Menü gibt", (() => {
  const inMenu = W.groups.some(g => g.options.some(o => o.notListed)), so = T.COMPLEAT.ingredients.filter(x => x.soldOut).map(x => x.id), soIn = W.groups.some(g => g.options.some(o => !o.notListed && so.includes(o.ing)));
  global.__h = (type, props, ...children) => ({ type, props: props || {}, children });
  const out = []; const walk = x => { if (x == null || x === false || x === true) return; if (Array.isArray(x)) return x.forEach(walk); if (typeof x !== "object") return out.push(String(x)); walk(x.children); };
  walk(CR.renderConfig({ R: CR, st: T.defaultRestoState(CR), tg: {}, update: () => {} }));
  global.__h = null;
  const n = out.join(" ");
  return /^\d{4}-\d{2}-\d{2}$/.test(T.COMPLEAT.asOf) && (inMenu ? /Not on Wolt on \d{2}\.\d{2}\.\d{4}: /.test(n) : !/Not on Wolt on/.test(n)) && (soIn ? /Sold out in the Compleat shop on \d{2}\.\d{2}\.\d{4}: /.test(n) : !/Sold out/.test(n)) && /base price €3\.00/.test(n);
})(), true);

// ── Compleat: Optimizer ──
sect("Compleat: Optimizer (Wolt + Uber Eats)");
const stC0 = T.defaultRestoState(CR); // echte Defaults: „Quinoa base“ AN (User 01.11.2026), 8 Extras (Wolt seit 29.11.2026, Uber Eats seit 02.12.2026)
const noQ = st => Object.assign({}, st, { sw: Object.assign({}, st.sw, { quinoa: false }) });
const stC = noQ(stC0); // die folgenden Tests prüfen die übrigen Regeln ohne „Quinoa base“ (der Schalter hat einen eigenen Abschnitt weiter unten)
check("Default: Quinoa base AN (User 01.11.2026), No dip AN, No crunch AUS, max. 2 Portionen — beide Compleat-Tabs; Extras-Chip 0–8 mit Start 8: Wolt seit 29.11.2026, Uber Eats seit 02.12.2026 (vorher 6; bis 31.10.2026 5 von 0–6)", stC0.sw.quinoa === true && stC0.sw.noDip === true && stC0.sw.noCrunch === false && stC0.extra.maxExtras === 8 && stC0.extra.cap === 2 &&
  CR.extras.def === 8 && CR.extras.max === 8 && T.COMPLEAT_EXTRAS === CR.extras && T.COMPLEAT_EXTRAS === CU.extras && T.bowlExtrasChip(CR).max === 8 && T.bowlExtrasChip(CU).def === 8 && T.bowlExtrasChip({}).def === 5 && T.bowlExtrasChip({}).max === 6, true);
const run = (t, st, ex, mode, p) => T.runOptimize(CR, t, mode || "macros", p || {}, st, ex || new Set());
const cntC = (r, role) => r.parts.filter(pt => T.bowlRole(pt.opt) === role).reduce((s, pt) => s + pt.qty, 0);
const priceC = (menu, r) => Math.round((menu.basePrice + r.parts.reduce((s, pt) => s + pt.opt.price * pt.qty, 0) + (r.dip ? r.dip.price : 0)) * 100) / 100;
const tDef = tgt(65, 85, 20);
const rDef = run(tDef, stC);
check("Standardziele: Ergebnisse vorhanden", rDef.length > 0, true);
check("Keine Pflicht-Gruppe (User 11.10.2026): beide Compleat-Menüs mit require { base:false, protein:false } — abgeleitet aus den Plattform-Gruppen (Basis und Proteine min 0, nur der Dip Pflicht und mit „ohne Dip“); Hinweis „every group optional“", (() => {
  const mins = pf => Object.fromEntries(rawC[pf].groups.map(g => [g.id, [g.min, !!g.noneOption]]));
  const mw = mins("wolt"), mu = mins("ubereats");
  return W.require.base === false && W.require.protein === false && UE.require.base === false && UE.require.protein === false &&
    mw.base[0] === 0 && mw.protein[0] === 0 && mw.extra[0] === 0 && mw.dip[0] === 1 && mw.dip[1] === true && mu.base[0] === 0 && mu.protein[0] === 0 && mu.vitamine[0] === 0 && mu.toppings[0] === 0 && mu.dip[0] === 1 && mu.dip[1] === true &&
    T.bowlRequireHint(W) === "every group optional" && CR.inputHint() === "Build your Bowl: every group optional" && CU.inputHint() === "Selbst zusammenstellen: every group optional" &&
    T.bowlRequireHint({}) === "1+ base, 1+ protein" && T.bowlRequireHint({ require: { base: false } }) === "1+ protein" && [CR, CU].every(R => {
      const texts = [], old = global.__h; global.__h = (type, props, ...kids) => { for (const k of kids.flat(Infinity)) if (typeof k === "string") texts.push(k); return null; };
      try { R.renderConfig({ st: T.defaultRestoState(R), update: () => {} }); } finally { global.__h = old; }
      return texts.some(x => /no group is required/.test(x) && /without a base or without a (main )?protein/.test(x)) && !texts.some(x => /at least 1 base/.test(x));
    });
})(), true);
check("Standardziele (C 85 / P 65 / F 20): die Vorschläge haben von selbst Base und Protein — nie eine leere Bestellung", rDef.every(r => cntC(r, "base") >= 1 && cntC(r, "protein") >= 1 && r.items.length > 0), true);
check("Ohne Base (User 11.10.2026): Ziel = genau 2× Hähnchen → die beste Bestellung ist „2× Hähnchen“ ohne Base und ohne Extras (Score ≈ 0, die Nährwerte der Ergebnisse sind auf 1 Dezimale gerundet); Karte „no base“, Order Guide ohne „Deine Basis“, Preis = Grundpreis + 2 Portionen", (() => {
  const h1 = wopt("protein_haehnchen_80_g"), r = run(tgt(2 * h1.protein, 2 * h1.carbs, 2 * h1.fat), stC), st = T.orderStepsFor(CR, r[0]);
  let sub = null; const old = global.__h; global.__h = (type, props) => { if (props && typeof props.sub === "string") sub = props.sub; return null; };
  try { CR.renderCard(r[0], { selected: false, onSelect: () => {} }); } finally { global.__h = old; }
  return r.length === 20 && r[0].parts.length === 1 && r[0].parts[0].opt.id === h1.id && r[0].parts[0].qty === 2 && !r[0].dip && r[0].score < 0.1 && cntC(r[0], "base") === 0 &&
    sub === "Build your Bowl · no base · 2 protein · 0 extras · no dip" && T.bowlSummary(r[0]) === "2× Hähnchen" &&
    st.length === 3 && st[0].v === "Build your Bowl" && st[1].l === "Deine Proteine" && st[1].v === "2× Hähnchen, 80 g" && st[2].l === "Dein Dip" && st[2].v === "Ohne Dip" &&
    Math.abs(r[0].price - (W.basePrice + 2 * h1.price)) < 1e-9 && run(tgt(2 * h1.protein, 2 * h1.carbs, 2 * h1.fat), Object.assign({}, stC, { sw: Object.assign({}, stC.sw, { noUnavailable: false }) })).some(x => cntC(x, "base") >= 1) && r.every(x => x.items.length > 0);
})(), true);
check("Ohne Protein und ohne Extras: Ziel = genau 1× Basmatireis → die beste Bestellung ist nur „Basmatireis“ (Karte „no protein“); nur ein Extra geht auch (Ziel = Feta); Uber Eats: Ziel = Hühnchen (80g) → „Hühnchen“ ohne Base", (() => {
  const bb = wopt("base_basmatireis_250_g"), r = run(tgt(bb.protein, bb.carbs, bb.fat), stC), fe = wopt("extra_feta_50_g"), rf = run(tgt(fe.protein, fe.carbs, fe.fat), stC);
  const uh = uopt("Hühnchen (80g)"), ru = T.runOptimize(CU, tgt(uh.protein, uh.carbs, uh.fat), "macros", {}, noQ(T.defaultRestoState(CU)), new Set());
  let sub = null; const old = global.__h; global.__h = (type, props) => { if (props && typeof props.sub === "string") sub = props.sub; return null; };
  try { CR.renderCard(r[0], { selected: false, onSelect: () => {} }); } finally { global.__h = old; }
  const stf = T.orderStepsFor(CR, rf[0]), stu = T.orderStepsFor(CU, ru[0]);
  return r[0].items.length === 1 && r[0].items[0].id === bb.id && sub === "Build your Bowl · 1 base · no protein · 0 extras · no dip" &&
    rf[0].items.length === 1 && rf[0].items[0].id === fe.id && cntC(rf[0], "base") === 0 && cntC(rf[0], "protein") === 0 && stf.length === 3 && stf[1].l === "Deine Extras" && stf[1].v === "Feta, 50 g" &&
    ru[0].items.length === 1 && ru[0].items[0].id === uh.id && cntC(ru[0], "base") === 0 && stu.length === 3 && stu[1].l === "Dips" && stu[1].v === "ohne Dip" && stu[2].l === "Proteine" && stu[2].v === "1× Hühnchen (80g)"; // Uber Eats: Dips zuerst wie im Fenster (seit 02.12.2026)
})(), true);
check("Nie die leere Bestellung: winzige Ziele (P 1 / C 1 / F 1 bzw. 5 kcal) → jede Bowl hat mindestens eine Zutat; Top 30 = vollständige Durchrechnung (die leere Bestellung zählt in beiden nicht)", (() => {
  const oW = { cap: 2, maxExtras: 2, keep: x => !T.COMPLEAT_BLOCKED.has(x.ing) && T.bowlRole(x) !== "dip" };
  const cases = [[tgt(1, 1, 1), "macros", {}], [kcalT(5), "calories", {}], [kcalT(5), "calories", { hp: true }], [tgt(3, 2, 0.5), "macros", {}]];
  return cases.every(([tt, md, pp]) => {
    const a = T.bowlCombos(W, tt, md, pp, Object.assign({ maxMs: Infinity }, oW, { raw: true })), b = exhaustiveBowl(W, tt, md, pp, oW), full = T.bowlCombos(W, tt, md, pp, Object.assign({ maxMs: Infinity }, oW));
    return a.length === 30 && !a.some(x => x.key === "|nodip") && sameTop(a.map(x => x.rawScore), b) && full.length === 20 && full.every(x => x.items.length > 0);
  });
})(), true);
check("Ohne Pflicht-Gruppe bleibt die Suche exakt: Top 30 = vollständige Durchrechnung bei Low Carb, ohne Protein, mit Dips, mit Preislimit und im Kalorien-Modus (Wolt + Uber Eats klein)", (() => {
  const kW = x => !T.COMPLEAT_BLOCKED.has(x.ing), noDip = x => kW(x) && T.bowlRole(x) !== "dip";
  const small = x => ["basmati_reis", "salatmix", "huehnchen", "pulled_salmon", "brokkoli", "avocado", "edamame", "mais", "feta_kaese", "curvy_curry", "ajvar"].includes(x.ing);
  const cases = [
    [W, tgt(60, 6, 20), "macros", {}, { cap: 2, maxExtras: 3, keep: noDip }], [W, tgt(8, 75, 3), "macros", {}, { cap: 2, maxExtras: 3, keep: noDip }],
    [W, tgt(30, 20, 25), "macros", {}, { cap: 1, maxExtras: 3, keep: kW }], [W, tgt(60, 6, 20), "macros", {}, { cap: 2, maxExtras: 3, keep: noDip, maxPrice: 9 }],
    [W, kcalT(250), "calories", { hp: true, lc: true }, { cap: 1, maxExtras: 3, keep: noDip }], [W, kcalT(300), "calories", {}, { cap: 2, maxExtras: 2, keep: noDip }],
    [UE, tgt(45, 5, 15), "macros", {}, { cap: 2, maxExtras: 3, keep: small }], [UE, kcalT(200), "calories", { lf: true }, { cap: 1, maxExtras: 3, keep: small }],
  ];
  return cases.every(([m, tt, md, pp, oo]) => sameTop(rawTop(m, tt, md, pp, oo), exhaustiveBowl(m, tt, md, pp, oo)));
})(), true);
check("No dip AN → nie ein Dip", rDef.every(r => !r.dip), true);
check("Deckel: je Base/Protein ≤ 2, Extras ≤ 8 (Default-Chip im Wolt-Tab seit 29.11.2026) und je 1×", rDef.every(r => r.parts.every(pt => pt.qty <= (T.bowlRole(pt.opt) === "extra" ? 1 : 2)) && cntC(r, "extra") <= 8), true);
check("nie Schalentier, nie eine gesperrte Zutat", rDef.every(r => r.items.every(x => !T.COMPLEAT_BLOCKED.has(x.ing) && !T.isShellfish(x))), true);
check("Chili Gewürz (alle Werte 0) nie vorgeschlagen → keine Doppel-Ergebnisse", rDef.every(r => r.items.every(x => x.ing !== "chili_gewuerz")) && new Set(rDef.map(r => r.key.replace(/\+?extra_chili[^+|]*/g, ""))).size === rDef.length, true);
const b1 = wopt("base_basmatireis_250_g"), p1 = wopt("protein_haehnchen_80_g"), d1 = wopt("dip_curvy_curry_dip");
const tDip = tgt(b1.protein + p1.protein + d1.protein, b1.carbs + p1.carbs + d1.carbs, b1.fat + p1.fat + d1.fat);
const stDipOn = { ...stC, sw: { ...stC.sw, noDip: false } };
check("No dip AUS → passender Dip wird genommen (Basmatireis + Hähnchen + Curvy Curry)", (() => { const r0 = run(tDip, stDipOn)[0]; return !!r0.dip && r0.dip.id === "dip_curvy_curry_dip"; })(), true);
check("No dip AN → derselbe Zielwert ohne Dip", run(tDip, stC).every(r => !r.dip), true);
check("Pflicht-Dip auf Wolt (Protein Tsatsiki Dip): in „Must include“ und „Exclude items“ wählbar; als Pflicht steckt er in jeder Bowl (auch mit No dip AN), Preis inkl. 3 €, Order Guide „Dein Dip: Protein Tsatsiki Dip“; ausgeschlossen kommt er nie", (() => {
  const dp = W.groups.flatMap(g => g.options).find(o => o.ing === "protein_tzatziki"), rs = T.runOptimize(CR, tDef, "macros", {}, stC, new Set(), new Set(["protein_tzatziki"])), rx = T.runOptimize(CR, tDip, "macros", {}, stDipOn, new Set(["protein_tzatziki"]), new Set());
  const st = T.orderStepsFor(CR, rs[0]);
  return T.includablesFor(CR).some(x => x.id === "protein_tzatziki" && x.role === "dip") && T.excludablesFor(CR).some(x => x.id === "protein_tzatziki" && x.group === "Dein Dip") &&
    rs.length > 0 && !rs.missing && rs.every(r => !!r.dip && r.dip.id === dp.id && Math.abs(r.price - priceC(W, r)) < 1e-9 && r.price >= W.basePrice + 3) &&
    st[st.length - 1].l === "Dein Dip" && st[st.length - 1].v === "Protein Tsatsiki Dip" && rx.length > 0 && rx.every(r => !r.dip || r.dip.ing !== "protein_tzatziki");
})(), true);
const s1 = wopt("base_salat_mix_80_g"), wn = wopt("extra_walnusskerne_20_g");
const tCrunch = tgt(s1.protein + p1.protein + wn.protein, s1.carbs + p1.carbs + wn.carbs, s1.fat + p1.fat + wn.fat);
check("No crunch AUS → Walnusskerne möglich", run(tCrunch, stC).some(r => r.parts.some(pt => pt.opt.crunch)), true);
check("No crunch AN → nie Erdnüsse/Walnusskerne/Röstzwiebeln/Sesam", run(tCrunch, { ...stC, sw: { ...stC.sw, noCrunch: true } }).every(r => r.items.every(x => !x.crunch)), true);
check("Ausschluss 'huehnchen' → nie Hähnchen (Proteine + Extras)", run(tDef, stC, new Set(["huehnchen"])).every(r => r.items.every(x => x.ing !== "huehnchen")), true);
check("alle Basen ausgeschlossen → Bowls ohne Base (keine Pflicht-Gruppe, User 11.10.2026)", (() => { const r = run(tDef, stC, new Set(["basmati_reis", "salatmix", "protein_pasta", "kuerbiswuerfel_mariniert", "bunter_bio_quinoa"])); return r.length > 0 && r.every(x => cntC(x, "base") === 0 && x.items.length > 0); })(), true);
check("Mushroots (27.09.2026) zählt als Haupt-Protein; das Duplikat unter „Deine Extras“ läuft nur über die Protein-Rolle (wie Hähnchen) — mit 6 Extras darf eine Bowl auch ganz ohne Protein dabei sein (keine Pflicht-Gruppe)", (() => { const r = run(tgt(50, 60, 20), stC, new Set(["huehnchen", "veganes_huehnchen_planted_chicken", "rinderhackbaellchen", "vegane_hackbaellchen", "pulled_salmon"])); const mr = x => x.parts.some(pt => pt.opt.ing === "mushroots_pilzbaellchen" && T.bowlRole(pt.opt) === "protein"); return r.length > 0 && mr(r[0]) && r.filter(mr).length >= 15 && r.every(x => !x.parts.some(pt => pt.opt.id === "extra_pilzbaellchen_mushroots_75_g") && x.parts.every(pt => T.bowlRole(pt.opt) !== "protein" || pt.opt.ing === "mushroots_pilzbaellchen")); })(), true);
check("Portionen-Chip 1 → keine Doppelportion", run(tgt(120, 150, 25), { ...stC, extra: { ...stC.extra, cap: 1 } }).every(r => r.parts.every(pt => pt.qty === 1)), true);
check("Portionen-Chip 4 → Basis ≤ 5, Protein-Gruppe ≤ 10, Nudeln/Lachs ≤ 1", run(tgt(200, 350, 40), { ...stC, extra: { ...stC.extra, cap: 4 } }).every(r => cntC(r, "base") <= 5 && cntC(r, "protein") <= 10 && r.parts.every(pt => !["base_protein_nudeln_200_g", "protein_pulled_salmon_80_g"].includes(pt.opt.id) || pt.qty === 1)), true);
check("Extras-Chip 0 → keine Extras", run(tDef, { ...stC, extra: { ...stC.extra, maxExtras: 0 } }).every(r => cntC(r, "extra") === 0), true);
check("Kalorien-Modus (450 kcal, HP + LF) liefert gültige Bowls", (() => { const r = run(kcalT(450), stC, null, "calories", { hp: true, lf: true }); return r.length > 0 && r.every(x => x.items.length > 0 && !x.dip && x.parts.every(pt => pt.qty <= (T.bowlRole(pt.opt) === "extra" ? 1 : 2))); })(), true);
// Preise (Wolt)
check("Wolt: Preis je Bowl = 2 € Grundpreis + Σ Optionspreise", rDef.every(r => typeof r.price === "number" && Math.abs(r.price - priceC(W, r)) < 1e-9), true);
check("Wolt: „No dip“ AN → Preis ohne Dip-Aufschlag; Order Guide sagt „Ohne Dip“ (Wolt hat „Curvy Curry Dip“ 2 € vorausgewählt)", rDef.every(r => !r.dip && Math.abs(r.price - (W.basePrice + r.parts.reduce((a, pt) => a + pt.qty * pt.opt.price, 0))) < 1e-9) && T.bowlOrderSteps(W, rDef[0]).slice(-1)[0].v === "Ohne Dip", true);
const rCap = run({ ...tDef, maxPrice: 12 }, stC);
check("Preislimit über die Ziele (t.maxPrice = 12 €): Ergebnisse, keines teurer — ohne Limit teurer", rCap.length > 0 && rCap.every(r => r.price <= 12 + 1e-9) && rDef[0].price > 12, true);
check("Preislimit unter dem Grundpreis (1,50 €) → keine Bowl", run({ ...tDef, maxPrice: 1.5 }, stC).length, 0);
const oC = { cap: 2, maxExtras: 2, keep: x => !T.COMPLEAT_BLOCKED.has(x.ing) };
let exOkC = 0; const exC = [tgt(65, 85, 20), tgt(40, 60, 25), tgt(90, 50, 15), tgt(31, 80, 33)];
for (const tt of exC) if (sameTop(rawTop(W, tt, "macros", {}, oC), exhaustiveBowl(W, tt, "macros", {}, oC))) exOkC++;
check("Makro-Modus: Top 30 = vollständige Durchrechnung (Compleat Wolt inkl. Dips, 4 Ziele)", exOkC, exC.length);
let exKC = 0; const exKCTargets = [[kcalT(450), { hp: true, lf: true }], [kcalT(800), { hc: true }], [kcalT(650, { fibMin: 10, sMax: 3 }), { lc: true, lf: true }], [kcalT(1000), { hp: true, hf: true }]];
for (const [tt, pp] of exKCTargets) if (sameTop(rawTop(W, tt, "calories", pp, oC), exhaustiveBowl(W, tt, "calories", pp, oC))) exKC++;
check("Kalorien-Modus mit Präferenzen: Top 30 = vollständige Durchrechnung (Compleat Wolt inkl. Dips, 4 Ziele)", exKC, exKCTargets.length);
let exPC = 0; const exPCT = [[tgt(65, 85, 20), "macros", {}], [tgt(31, 80, 33), "macros", {}], [kcalT(600), "calories", { hp: true, lf: true }]];
for (const [tt, md, pp] of exPCT) if (sameTop(rawTop(W, tt, md, pp, { ...oC, maxPrice: 11 }), exhaustiveBowl(W, tt, md, pp, { ...oC, maxPrice: 11 }))) exPC++;
check("Preislimit 11 €: Top 30 = vollständige Durchrechnung (Compleat Wolt inkl. Dips, 3 Ziele)", exPC, exPCT.length);
// Untergrenzen der Kern-Suche: LB(Kern) ≤ Score JEDER Erweiterung (Zufallsfälle aus Compleat-Optionen)
let sdLB = 20260915; const rndLB = () => (sdLB = (sdLB * 1103515245 + 12345) % 2147483648) / 2147483648;
const vecsLB = [...W.groups, ...UE.groups].flatMap(g => g.options).filter(x => !T.COMPLEAT_BLOCKED.has(x.ing)).map(x => T.KEYS.map(k => x[k] || 0));
const addRnd = (v, n) => { const out = v.slice(); for (let j = 0; j < n; j++) { const u = vecsLB[Math.floor(rndLB() * vecsLB.length)]; for (let k = 0; k < 8; k++) out[k] += u[k]; } return out; };
const PREFS_LB = [{ hp: true, lf: true }, { hc: true }, { lc: true, hp: true }, { lp: true, hf: true }, { hf: true, lc: true }, { lf: true }, { lp: true }];
const LBN = 700; let lbShareOk = 0, lbOverOk = 0;
for (let i = 0; i < LBN; i++) {
  const pp = PREFS_LB[i % PREFS_LB.length];
  const more = i % 3 === 0 ? { fibMax: 4 + rndLB() * 10, sMax: 1 + rndLB() * 4 } : i % 3 === 1 ? { fibMin: 5, sMin: 1 } : {};
  const tk = kcalT(Math.round(150 + rndLB() * 1100), more);
  const rho = Math.min(...vecsLB.filter(v => v[0] > 0).map(v => T.bowlShareL(v, pp) / v[0]));
  const c = addRnd([0, 0, 0, 0, 0, 0, 0, 0], 1 + Math.floor(rndLB() * 4)), e = addRnd(c, Math.floor(rndLB() * 10));
  if (T.bowlShareLB(c, tk, pp, rho, 1e9) <= T.scoreVec(e, tk, "calories", pp) + 1e-9) lbShareOk++;
  const tm = tgt(Math.round(20 + rndLB() * 140), Math.round(10 + rndLB() * 160), Math.round(3 + rndLB() * 50), more);
  if (T.bowlOverLB(c, tm, "macros", {}, 1) <= T.scoreVec(e, tm, "macros", {}) + 1e-9) lbOverOk++;
}
check("bowlShareLB ≤ Score jeder Erweiterung (700 Zufallsfälle, Kalorien-Modus mit Präferenzen)", lbShareOk, LBN);
check("bowlOverLB ≤ Score jeder Erweiterung (700 Zufallsfälle, Makro-Modus)", lbOverOk, LBN);
check("bowlShareLB schneidet: Kern mit 2000 kcal bei 450-kcal-Ziel → Untergrenze > 10", T.bowlShareLB([2000, 50, 0, 200, 0, 0, 100, 0], kcalT(450), { hp: true, lf: true }, -1.2, 1e9) > 10, true);
let kmOk = 0, kmN = 0, lbKOk = 0;
for (let i = 0; i < 400; i++) {
  const L = (rndLB() - 0.45) * 900, kLo = 1 + rndLB() * 900, kHi = kLo + rndLB() * 1200, T0 = rndLB() < 0.1 ? 0 : Math.round(150 + rndLB() * 1100);
  const m = T.bowlKcalShareMin(L, kLo, kHi, T0);
  let min = Infinity; for (let k = 0; k <= 400; k++) { const K = kLo + (kHi - kLo) * k / 400; min = Math.min(min, (T0 > 0 ? Math.abs(K - T0) / Math.max(T0, 1) * 4 : 0) + L / K); }
  kmN++; if (m <= min + 1e-9 && m >= min - 0.02) kmOk++;
  // bowlShareLB mit kmax: Erweiterung e mit kcal ≤ kmax
  const pp = PREFS_LB[i % PREFS_LB.length], tk = kcalT(Math.round(150 + rndLB() * 1100));
  const rho = Math.min(...vecsLB.filter(v => v[0] > 0).map(v => T.bowlShareL(v, pp) / v[0]));
  const c = addRnd([0, 0, 0, 0, 0, 0, 0, 0], 1 + Math.floor(rndLB() * 3)), e = addRnd(c, Math.floor(rndLB() * 8));
  if (T.bowlShareLB(c, tk, pp, rho, 1e9, e[0] + rndLB() * 200) <= T.scoreVec(e, tk, "calories", pp) + 1e-9) lbKOk++;
}
check("bowlKcalShareMin = Minimum über das kcal-Intervall (400 Zufallsfälle, dichtes Raster als Referenz)", kmOk, kmN);
check("bowlShareLB mit erreichbarer kcal-Obergrenze ≤ Score jeder Erweiterung (400 Zufallsfälle)", lbKOk, 400);
const stepsC = T.orderStepsFor(CR, rDef[0]);
check("Order Guide (Wolt): Item → Deine Basis → Deine Proteine → (Deine Extras) → Dein Dip", stepsC[0].l === "Item" && stepsC[0].v === "Build your Bowl" && stepsC[1].l === "Deine Basis" && stepsC[2].l === "Deine Proteine" && stepsC[stepsC.length - 1].l === "Dein Dip", true);
check("Order Guide (Wolt): Mengen bei Basis/Proteinen („1×“/„2×“), Extras ohne Menge, kein Dip → „Ohne Dip“", /^\d× /.test(stepsC[1].v) && /^\d× /.test(stepsC[2].v) && stepsC.filter(s => s.l === "Deine Extras").every(s => !/×/.test(s.v)) && stepsC[stepsC.length - 1].v === "Ohne Dip", true);
check("Zusammenfassung mit Kurznamen", T.summarizeResult(CR, rDef[0]) === T.bowlSummary(rDef[0]) && !/, \d/.test(T.bowlSummary(rDef[0])), true);
check("Untertitel im Detail-Panel: „Build your Bowl · N components · €Preis“", T.bowlSubtitle(W, rDef[0]) === "Build your Bowl · " + rDef[0].items.length + " components · " + T.bowlEuro(rDef[0].price), true);
const exC2 = T.excludablesFor(CR);
check("Ausschluss-Liste (Wolt): jede Zutat einmal, Quinoa (seit 21.10.2026) dabei, Hähnchen unter „Deine Proteine“", new Set(exC2.map(x => x.id)).size === exC2.length && exC2.some(x => x.id === "bunter_bio_quinoa" && x.group === "Deine Basis") && exC2.find(x => x.id === "huehnchen").group === "Deine Proteine", true);

// Uber Eats
const stU0 = T.defaultRestoState(CU), stU = noQ(stU0);
const runU = (t, st, ex, mode, p) => T.runOptimize(CU, t, mode || "macros", p || {}, st || stU, ex || new Set());
const rU = runU(tDef);
check("Uber Eats: Defaults wie Wolt (Quinoa base AN, No dip AN, No crunch AUS, 2 Portionen, seit 02.12.2026 auch 8 Extras — vorher 6)", stU0.sw.quinoa === true && stU0.sw.noDip === true && stU0.sw.noCrunch === false && stU0.extra.maxExtras === 8 && stU0.extra.cap === 2, true);
check("Uber Eats: Standardziele liefern Bowls — von selbst mit Base und Haupt-Protein, kein Dip", rU.length > 0 && rU.every(r => cntC(r, "base") >= 1 && cntC(r, "protein") >= 1 && !r.dip), true);
check("Uber Eats: nie Limette, Chili, Schalentier oder eine gesperrte Zutat", rU.every(r => r.items.every(x => !T.COMPLEAT_BLOCKED.has(x.ing) && !/Limette/.test(x.name) && x.ing !== "chili_gewuerz" && !T.isShellfish(x))), true);
const huC = r => { const m = {}; for (const pt of r.parts) if (["base", "protein"].includes(T.bowlRole(pt.opt))) m[pt.opt.ing] = (m[pt.opt.ing] || 0) + (pt.opt.half ? 1 : 2) * pt.qty; return m; };
const rUbig = runU(tgt(160, 220, 40), { ...stU, extra: { ...stU.extra, cap: 3 } });
check("Uber Eats: halbe Portion höchstens 1× neben der ganzen, Deckel je Zutat in halben Portionen (cap 3), Extras je 1×", rUbig.length > 0 && rUbig.every(r => r.parts.every(pt => (!pt.opt.half || pt.qty === 1) && (T.bowlRole(pt.opt) !== "extra" || pt.qty === 1)) && Object.values(huC(r)).every(v => v <= 6)), true);
const hF = uopt("Hühnchen (80g)"), hH = uopt("Hühnchen - Halbe Portion (40g)"), bF = uopt("Basmati Reis (250g)");
check("Uber Eats: 120 g Hühnchen = ganze (80 g) + halbe Portion (40 g) (exakter Treffer)", (() => { const tt = tgt(bF.protein + hF.protein + hH.protein, bF.carbs + hF.carbs + hH.carbs, bF.fat + hF.fat + hH.fat); const r0 = runU(tt, { ...stU, extra: { ...stU.extra, maxExtras: 0 } })[0]; return r0.rawScore < 1e-9 && r0.parts.some(pt => pt.opt === hF && pt.qty === 1) && r0.parts.some(pt => pt.opt === hH && pt.qty === 1); })(), true);
check("Uber Eats: keine Protein-Pflicht mehr — alle Haupt-Proteine ausgeschlossen → Bowls ohne Haupt-Protein (Ei/Edamame/Erbsen/Feta/Ziegenkäse bleiben Extras)", (() => { const r = runU(tDef, stU, new Set(["huehnchen", "veganes_huehnchen_planted_chicken", "rinderhackbaellchen", "vegane_hackbaellchen", "pulled_salmon", "mushroots_pilzbaellchen"])); return r.length > 0 && r.every(x => cntC(x, "protein") === 0 && x.items.length > 0); })(), true);
check("Uber Eats: No dip AUS → passender Dip (Basmati + Hühnchen + Curvy Curry), höchstens einer", (() => { const d = uopt("Curvy Curry (80g)"); const tt = tgt(bF.protein + hF.protein + d.protein, bF.carbs + hF.carbs + d.carbs, bF.fat + hF.fat + d.fat); const r = runU(tt, { ...stU, sw: { ...stU.sw, noDip: false } }); return r[0].dip === d && r.every(x => x.items.filter(y => T.bowlRole(y) === "dip").length <= 1); })(), true);
check("Uber Eats: Preis = 1 € Grundpreis + Σ Optionspreise", rU.every(r => typeof r.price === "number" && Math.abs(r.price - priceC(UE, r)) < 1e-9), true);
const rUp = runU({ ...tDef, maxPrice: 10 });
check("Uber Eats: Preislimit 10 € → Ergebnisse, keines teurer", rUp.length > 0 && rUp.every(r => r.price <= 10 + 1e-9), true);
check("Uber Eats: Standard-Einstellungen bleiben im Arbeitsbudget (Makro- und Kalorien-Modus, kein approx; mit und ohne „Quinoa base“)", !rU.approx && !runU(kcalT(450), stU, null, "calories", { hp: true, lf: true }).approx && !runU(tgt(40, 60, 15)).approx && !runU(kcalT(750), stU, null, "calories", { hc: true }).approx &&
  !runU(tDef, stU0).approx && !runU(kcalT(450), stU0, null, "calories", { hp: true, lf: true }).approx && !runU(tgt(40, 60, 15), stU0).approx, true);
check("Zeitbudget: maxMs 0 bei aufwendiger Uber-Eats-Suche → Abbruch mit approx, Bowls trotzdem gültig; Standard 500 ms", (() => { const r = T.bowlCombos(UE, tgt(140, 150, 50), "macros", {}, { cap: 4, maxExtras: 6, keep: x => !T.COMPLEAT_BLOCKED.has(x.ing), maxMs: 0 }); return r.approx === true && r.length > 0 && r.every(x => x.items.length > 0 && x.parts.every(pt => !pt.opt.half || pt.qty === 1)) && T.BOWL_MAX_MS === 500 && T.BOWL_MAX_WORK === Infinity; })(), true);
check("Uber Eats: Ausschluss 'huehnchen' → nie Hühnchen (ganz + halb)", runU(tDef, stU, new Set(["huehnchen"])).every(r => r.items.every(x => x.ing !== "huehnchen")), true);
const stepsU = T.orderStepsFor(CU, rU[0]);
check("Uber Eats Order Guide in der Reihenfolge des Uber-Eats-Fensters (User 02.12.2026; Erfassung: Dips → Base → Proteine → Vitamine → Toppings): „Selbst zusammenstellen“ → „Dips: ohne Dip“ → Base → Proteine → …, jede Auswahl mit Menge; windowOrder = Erfassung; Wolt ohne eigene Reihenfolge (Fenster = Menü)", (() => {
  const capU = U.readJSON(__dirname + "/data/compleat-ubereats-menu.json"), titles = capU.groups.map(g => g.title), seq = stepsU.slice(1).map(x => x.l);
  const wo = capU.groups.map(g => (UE.groups.find(x => x.name === g.title) || {}).id).filter(Boolean), stW0 = T.orderStepsFor(CR, rDef[0]).slice(1).map(x => x.l);
  return stepsU[0].l === "Item" && stepsU[0].v === "Selbst zusammenstellen" && JSON.stringify(UE.windowOrder) === JSON.stringify(wo) && JSON.stringify(updC.buildMenu(rawC, "ubereats").windowOrder) === JSON.stringify(UE.windowOrder) &&
    seq.join() === titles.filter(x => seq.includes(x)).join() && stepsU[1].l === "Dips" && stepsU[1].v === "ohne Dip" && seq.includes("Base") && seq.includes("Proteine") &&
    stepsU.slice(2).every(x => x.v.split(" · ").every(v => /^\d× /.test(v))) && !W.windowOrder && updC.buildMenu(rawC, "wolt").windowOrder === null && stW0.join() === W.groups.map(g => g.name).filter(n => stW0.includes(n)).join() &&
    T.bowlOrderSteps({ ...UE, windowOrder: null }, rU[0]).slice(1).map(x => x.l)[0] === "Base";
})(), true);
const exclU = T.excludablesFor(CU);
check("Uber Eats Ausschluss-Liste: je Zutat einmal (ganz + halb zusammen, Quinoa einmal), ohne Limette, Name ohne Menge", new Set(exclU.map(x => x.id)).size === exclU.length && exclU.filter(x => x.id === "bunter_bio_quinoa").length === 1 && !exclU.some(x => /Limette/.test(x.name)) && exclU.find(x => x.id === "huehnchen").name === "Hühnchen" && exclU.find(x => x.id === "huehnchen").group === "Proteine", true);
// Uber Eats exakt — kleine Konfigurationen, damit die vollständige Durchrechnung schnell bleibt
const oU1 = { cap: 1, maxExtras: 1, keep: x => !T.COMPLEAT_BLOCKED.has(x.ing) && T.bowlRole(x) !== "dip" };
const oU0 = { cap: 1, maxExtras: 0, keep: x => !T.COMPLEAT_BLOCKED.has(x.ing) };
const oUh = { cap: 2, maxExtras: 3, keep: x => ["basmati_reis", "salatmix", "huehnchen", "pulled_salmon", "brokkoli", "avocado", "edamame", "mais", "curvy_curry"].includes(x.ing) };
let exUok = 0; const exUT = [
  [tgt(65, 85, 20), "macros", {}, oU1], [tgt(40, 120, 30), "macros", {}, oU1],
  [kcalT(450), "calories", { hp: true, lf: true }, oU1], [kcalT(800), "calories", { hc: true }, oU1],
  [tgt(50, 70, 25), "macros", {}, oU0], [kcalT(650), "calories", { lc: true, hp: true }, oU0],
  [tgt(80, 100, 20), "macros", {}, oUh], [kcalT(700), "calories", { hp: true }, oUh],
  [tgt(65, 85, 20), "macros", {}, { ...oU1, maxPrice: 9 }], [tgt(80, 100, 20), "macros", {}, { ...oUh, maxPrice: 12.5 }],
];
for (const [tt, md, pp, oo] of exUT) if (sameTop(rawTop(UE, tt, md, pp, oo), exhaustiveBowl(UE, tt, md, pp, oo))) exUok++;
check("Uber Eats: Top 30 = vollständige Durchrechnung (Makro/Kalorien, halbe Portionen, Dips, Preislimit; 10 Fälle)", exUok, exUT.length);
// Pflicht-Zutaten bei Compleat (User 16.09.2026)
const runI = (R, t, st, ex, inc) => T.runOptimize(R, t, "macros", {}, st, ex || new Set(), new Set(inc));
check("Compleat Wolt: Pflicht Pulled Salmon → in jeder Bowl, Regeln + Deckel bleiben", (() => { const r = runI(CR, tDef, stC, null, ["pulled_salmon"]); return r.length > 0 && r.every(x => x.items.some(y => y.ing === "pulled_salmon") && cntC(x, "base") >= 1 && !x.dip); })(), true);
check("Pflicht geht am Schalter vorbei: „No dip“ AN + Pflicht Curvy Curry → Curvy Curry in jeder Bowl; „No crunch“ AN + Erdnüsse → drin", (() => { const a = runI(CR, tDef, stC, null, ["curvy_curry"]); const b = runI(CR, tDef, { ...stC, sw: { ...stC.sw, noCrunch: true } }, null, ["erdnuesse"]); return a.length > 0 && a.every(x => x.dip && x.dip.ing === "curvy_curry") && b.length > 0 && b.every(x => x.items.some(y => y.ing === "erdnuesse")); })(), true);
check("Pflicht nie gegen Ausschluss: ausgeschlossene Pflicht wird ignoriert; Pflicht Quinoa (seit 21.10.2026 nicht mehr gesperrt) → Quinoa in jeder Bowl", (() => { const a = runI(CR, tDef, stC, new Set(["avocado"]), ["avocado"]); const b = runI(CR, tDef, stC, null, ["bunter_bio_quinoa"]); return a.length > 0 && a.every(x => x.items.every(y => y.ing !== "avocado")) && b.length > 0 && b.every(x => x.items.some(y => y.ing === "bunter_bio_quinoa")); })(), true);
check("Plattform-Unterschied: Pflicht Gemüsemix (nicht bei Wolt) → Wolt [] mit missing, Uber Eats Bowls mit Gemüsemix", (() => { const w = runI(CR, tDef, stC, null, ["gemuesemix"]); const u = runI(CU, tDef, stU, null, ["gemuesemix"]); return w.length === 0 && w.missing.join() === "gemuesemix" && u.length > 0 && u.every(x => x.items.some(y => y.ing === "gemuesemix")); })(), true);
check("Uber Eats: Pflicht Hühnchen darf auch als halbe Portion erfüllt werden", (() => { const u = runI(CU, tgt(30, 70, 15), stU, null, ["huehnchen"]); return u.length > 0 && u.every(x => x.items.some(y => y.ing === "huehnchen")) && u.some(x => x.parts.some(pt => pt.opt.ing === "huehnchen" && pt.opt.half)); })(), true);
check("includables: Wolt mit Quinoa (Rolle base) und ohne Protein-Duplikate, Uber Eats ohne Limette; gemeinsamer Schlüssel compleat", (() => { const w = T.includablesFor(CR), u = T.includablesFor(CU); return w.some(x => x.id === "bunter_bio_quinoa" && x.role === "base") && w.filter(x => x.id === "huehnchen").length === 1 && w.find(x => x.id === "huehnchen").role === "protein" && !u.some(x => /limette/i.test(x.name)) && CR.exclusionKey === CU.exclusionKey; })(), true);
check("All: Pflicht-Liste (inclMap.compleat) gilt für Wolt UND Uber Eats", (() => { const a = T.optimizeAll(tDef, "macros", {}, 5, false, undefined, {}, { compleat: ["avocado"] }); const w = a.find(r => r._resto === "compleat"), u = a.find(r => r._resto === "compleatuber"); return !!w && !!u && w.items.some(x => x.ing === "avocado") && u.items.some(x => x.ing === "avocado"); })(), true);
let exUI = 0;
const exUIC = [[tgt(65, 85, 20), "macros", {}, { ...oU1, include: ["avocado"] }], [kcalT(600), "calories", { hp: true }, { ...oUh, include: ["huehnchen", "mais"] }], [tgt(80, 100, 20), "macros", {}, { ...oUh, include: ["pulled_salmon", "curvy_curry"] }]];
for (const [tt, md, pp, oo] of exUIC) if (sameTop(rawTop(UE, tt, md, pp, oo), exhaustiveBowl(UE, tt, md, pp, oo))) exUI++;
check("Uber Eats mit Pflicht-Zutaten: Top 30 = vollständige Durchrechnung (3 Fälle, halbe Portionen, Dip)", exUI, exUIC.length);
// ── Compleat „Build my order“ (User 04.10.2026; nur in der vollen App) ──
sect("Compleat: Build my order");
const uoptId = id => UE.groups.flatMap(g => g.options).find(o => o.id === id);
const stBuild = (R, picks, more, sw) => { const s = T.defaultRestoState(R); s.sw = Object.assign({}, s.sw, { quinoa: false }, sw || {}); s.extra = Object.assign({}, s.extra, { build: true, complete: true, picks }, more || {}); return s; };
const runB = (R, t, st, ex, inc, mode, p) => T.runOptimize(R, t, mode || "macros", p || {}, st, ex || new Set(), new Set(inc || []));
const qtyOf = (r, id) => r.parts.filter(pt => pt.opt.id === id).reduce((s, pt) => s + pt.qty, 0) + (r.dip && r.dip.id === id ? 1 : 0);
const sumPrice = (menu, r) => Math.round((menu.basePrice + r.items.reduce((s, x) => s + x.price, 0)) * 100) / 100;
check("Nur in der vollen App: ohne Freundes-Link verfügbar, in beiden Freundes-Links nicht; der Modus-Umschalter hängt an compleatBuilderOn()", T.compleatBuilderAvailable(null) === true &&
  T.compleatBuilderAvailable(T.SHARE_VIEWS.compleat) === false && T.compleatBuilderAvailable(T.SHARE_VIEWS["compleat-only"]) === false &&
  /compleatBuilderOn\(\) && h\("div", \{ style: \{ display: "flex", gap: 8, marginBottom: 12 \} \},\s*h\("button", \{ onClick: \(\) => compleatBuildSet\(ctx, R, \{ build: false \}\)/.test(SCRIPT) &&
  /const compleatBuildMode = st => compleatBuilderOn\(\) &&/.test(SCRIPT), true);
check("Start: Modus „Suggest bowls“, leere Auswahl, Schalter „Complete to my macros“ aus — beide Compleat-Tabs; die Vorschläge laufen wie bisher", (() => {
  const w = T.defaultRestoState(CR).extra, u = T.defaultRestoState(CU).extra;
  return w.build === false && w.complete === false && Object.keys(w.picks).length === 0 && u.build === false && u.complete === false &&
    CR.controls(T.defaultRestoState(CR)) === null && CR.hideResults(T.defaultRestoState(CR)) === false && CR.renderExtra({ st: T.defaultRestoState(CR) }) === null &&
    JSON.stringify(run(tDef, stC).map(r => r.key)) === JSON.stringify(rDef.map(r => r.key));
})(), true);
check("Stepper mit den Wolt-Grenzen: Extras höchstens 1×, „Deine Basis“ höchstens 5 Portionen, Dip ersetzt den alten (genau einer), − entfernt", (() => {
  let p = {};
  p = T.compleatPickStep(W, p, "extra_avocado_35_g", 1); const a1 = p.extra_avocado_35_g;
  p = T.compleatPickStep(W, p, "extra_avocado_35_g", 1); const a2 = p.extra_avocado_35_g;
  for (let i = 0; i < 4; i++) p = T.compleatPickStep(W, p, "base_basmatireis_250_g", 1);
  p = T.compleatPickStep(W, p, "base_salat_mix_80_g", 1); p = T.compleatPickStep(W, p, "base_salat_mix_80_g", 1);
  const bases = p.base_basmatireis_250_g + p.base_salat_mix_80_g;
  p = T.compleatPickStep(W, p, "dip_curvy_curry_dip", 1); p = T.compleatPickStep(W, p, "dip_honey_muscle_mustard_dip", 1);
  const dips = Object.keys(p).filter(k => k.startsWith("dip_"));
  p = T.compleatPickStep(W, p, "extra_avocado_35_g", -1);
  return a1 === 1 && a2 === 1 && p.base_basmatireis_250_g === 4 && bases === 5 && dips.join() === "dip_honey_muscle_mustard_dip" && !("extra_avocado_35_g" in p) &&
    T.compleatCanAdd(W, p, W.groups.find(g => g.id === "base"), wopt("base_kuerbis_200_g")) === false;
})(), true);
check("Stepper mit den Uber-Eats-Grenzen: Extras bis 5×, mehrere Dips und ein Dip mehrfach erlaubt, Proteine bis 5×", (() => {
  let p = {};
  for (let i = 0; i < 6; i++) p = T.compleatPickStep(UE, p, "vitamine_avocado_35g", 1);
  p = T.compleatPickStep(UE, p, "dip_curvy_curry_80g", 1); p = T.compleatPickStep(UE, p, "dip_curvy_curry_80g", 1); p = T.compleatPickStep(UE, p, "dip_guacamole_100g", 1);
  for (let i = 0; i < 7; i++) p = T.compleatPickStep(UE, p, "protein_huehnchen_80g", 1);
  return p.vitamine_avocado_35g === 5 && p.dip_curvy_curry_80g === 2 && p.dip_guacamole_100g === 1 && p.protein_huehnchen_80g === 5;
})(), true);
check("Gespeicherte Auswahl übersteht eine reine Mengenänderung (Wolt 02.11.2026, Uber Eats 10.11.2026): die alte id protein_haehnchen_100_g wird zur neuen protein_haehnchen_80_g, bei Uber Eats protein_huehnchen_100g → protein_huehnchen_80g und die halbe Portion 50g → 40g; Mengen und Grenzen gelten weiter; eine id ohne Entsprechung fällt weg; dieselbe Zutat in einer anderen Gruppe wird nicht getroffen", (() => {
  const c = T.compleatCleanPicks(W, { protein_haehnchen_100_g: 2, base_salat_mix_100_g: 1, extra_rinderhackbaellchen_100_g: 1, protein_gibtsnicht_100_g: 3 }), u = T.compleatCleanPicks(UE, { protein_huehnchen_100g: 2, protein_huehnchen_halbe_portion_50g: 1 });
  return JSON.stringify(c) === JSON.stringify({ base_salat_mix_80_g: 1, protein_haehnchen_80_g: 2, extra_rinderhackbaellchen_90_g: 1 }) && !("extra_haehnchen_80_g" in c) && JSON.stringify(u) === JSON.stringify({ protein_huehnchen_80g: 2, protein_huehnchen_halbe_portion_40g: 1 }) &&
    T.compleatCleanPicks(W, { protein_haehnchen_100_g: 99 }).protein_haehnchen_80_g === 10;
})(), true);
check("Gespeicherte Auswahl wird bereinigt: unbekannte Optionen fallen weg, Mengen auf maxQty und die Gruppen-Grenze gekürzt", (() => {
  const c = T.compleatCleanPicks(W, { gibtsnicht: 2, extra_avocado_35_g: 3, base_basmatireis_250_g: 9, base_salat_mix_80_g: 4, dip_curvy_curry_dip: 1, dip_honey_muscle_mustard_dip: 1, protein_haehnchen_80_g: "2" });
  return !("gibtsnicht" in c) && c.extra_avocado_35_g === 1 && c.base_basmatireis_250_g === 4 && c.base_salat_mix_80_g === 1 && c.dip_curvy_curry_dip === 1 && !("dip_honey_muscle_mustard_dip" in c) && c.protein_haehnchen_80_g === 2;
})(), true);
check("Schalter aus (Wolt): genau die Auswahl — Nährwerte = Summe, Preis = 3 € Grundpreis + Optionen, Order Guide wie im Wolt-Fenster", (() => {
  const picks = { base_basmatireis_250_g: 1, protein_haehnchen_80_g: 2, extra_edamame_50_g: 1, extra_avocado_35_g: 1 };
  const r = T.compleatManualResult(W, picks, tDef, "macros", {});
  const items = [wopt("base_basmatireis_250_g"), wopt("protein_haehnchen_80_g"), wopt("protein_haehnchen_80_g"), wopt("extra_edamame_50_g"), wopt("extra_avocado_35_g")];
  const n = T.sumN(items, 1), steps = T.bowlOrderSteps(W, r).map(s => s.l + ": " + s.v);
  return Math.abs(r.nutrition.kcal - n.kcal) < 1e-9 && Math.abs(r.nutrition.protein - n.protein) < 1e-9 && Math.abs(r.price - (3 + 2.5 + 2 * 3 + 1.5 + 1.5)) < 1e-9 &&
    r.dip === null && T.bowlSummary(r) === "Basmatireis + 2× Hähnchen + Edamame + Avocado" &&
    steps.join(" | ") === "Item: Build your Bowl | Deine Basis: 1× Basmatireis, 250 g | Deine Proteine: 2× Hähnchen, 80 g | Deine Extras: Edamame, 50 g · Avocado, 35 g | Dein Dip: Ohne Dip";
})(), true);
check("Schalter aus (Uber Eats): 2× Avocado, 2× Curvy Curry + Guacamole, ½ Hühnchen — alles mit Menge im Order Guide, die Karte zählt 3 Dips", (() => {
  const picks = { base_salatmix_80g: 1, protein_huehnchen_halbe_portion_40g: 1, vitamine_avocado_35g: 2, dip_curvy_curry_80g: 2, dip_guacamole_100g: 1 };
  const r = T.compleatManualResult(UE, picks, tDef, "macros", {});
  const steps = T.bowlOrderSteps(UE, r);
  const dips = steps.find(s => s.l === "Dips").v, vit = steps.find(s => s.l === "Vitamine").v;
  global.__h = (type, props, ...children) => ({ type, props: props || {}, children });
  const card = T.bowlCard(r, { selected: false, onSelect: () => {} }, UE);
  global.__h = null;
  return r.dip === null && dips === "2× " + uoptId("dip_curvy_curry_80g").name + " · 1× " + uoptId("dip_guacamole_100g").name && vit === "2× " + uoptId("vitamine_avocado_35g").name &&
    Math.abs(r.price - (3 + 2.5 + 1.5 + 2 * 1.5 + 2 * 2 + 3)) < 1e-9 && / · 3× dip$/.test(card.props.sub) && r.items.length === 7;
})(), true);
check("Schalter aus: keine Ergebnisliste (hideResults), keine Schalter und Listen (controls); Schalter an: Ergebnisse, nur „Must include“ ruht", (() => {
  const off = stBuild(CR, {}, { complete: false }), on = stBuild(CR, {});
  const c0 = CR.controls(off), c1 = CR.controls(on);
  return CR.hideResults(off) === true && c0.switches === false && c0.include === false && c0.exclude === false &&
    CR.hideResults(on) === false && c1.switches === true && c1.include === false && c1.exclude === true && CU.hideResults(stBuild(CU, {}, { complete: false })) === true;
})(), true);
check("Schalter an: jede Bowl enthält die Auswahl (mindestens deren Mengen), bei den Standardzielen von selbst mit Base, Preis = Grundpreis + Optionen, Nährwerte = Summe, 🔒-Mengen", (() => {
  const picks = { protein_haehnchen_80_g: 1, extra_avocado_35_g: 1 };
  const r = runB(CR, tDef, stBuild(CR, picks));
  return r.length > 0 && r.every(x => qtyOf(x, "protein_haehnchen_80_g") >= 1 && qtyOf(x, "extra_avocado_35_g") === 1 && cntC(x, "base") >= 1 && cntC(x, "protein") >= 1 &&
    Math.abs(x.price - sumPrice(W, x)) < 1e-9 && Math.abs(x.nutrition.kcal - T.sumN(x.items, 1).kcal) < 1e-9 && JSON.stringify(x.locked) === JSON.stringify(picks)) &&
    r.some(x => x.parts.length > 2);
})(), true);
check("Portionen-Chip zählt die Auswahl: 2× Hähnchen gewählt, Chip 2 → nie mehr Hähnchen; Chip 3 → höchstens 3", (() => {
  const picks = { protein_haehnchen_80_g: 2 }, t = tgt(120, 90, 20);
  const a = runB(CR, t, stBuild(CR, picks, { cap: 2 })), b = runB(CR, t, stBuild(CR, picks, { cap: 3 }));
  return a.length > 0 && a.every(x => qtyOf(x, "protein_haehnchen_80_g") === 2) && b.length > 0 && b.every(x => qtyOf(x, "protein_haehnchen_80_g") <= 3) && b.some(x => qtyOf(x, "protein_haehnchen_80_g") === 3);
})(), true);
check("Uber Eats: eine gewählte halbe Portion zählt ½ zum Chip (Chip 1 + ½ Hühnchen → höchstens noch ½ Hühnchen dazu)", (() => {
  const r = runB(CU, tgt(70, 80, 20), stBuild(CU, { protein_huehnchen_halbe_portion_40g: 1 }, { cap: 1 }));
  const hu = x => x.parts.filter(pt => pt.opt.ing === "huehnchen").reduce((s, pt) => s + (pt.opt.half ? 1 : 2) * pt.qty, 0);
  return r.length > 0 && r.every(x => hu(x) <= 2 && hu(x) >= 1 && !x.parts.some(pt => pt.opt.ing === "huehnchen" && !pt.opt.half));
})(), true);
check("Extras-Chip zählt die Auswahl: 3 Extras gewählt + Chip 3 → keine weiteren Extras; Chip 5 → höchstens 2 dazu", (() => {
  const picks = { protein_haehnchen_80_g: 1, extra_edamame_50_g: 1, extra_mais_50_g: 1, extra_brokkoli_100_g: 1 };
  const a = runB(CR, tDef, stBuild(CR, picks, { maxExtras: 3 })), b = runB(CR, tDef, stBuild(CR, picks, { maxExtras: 5 }));
  return a.length > 0 && a.every(x => cntC(x, "extra") === 3) && b.length > 0 && b.every(x => cntC(x, "extra") <= 5) && b.some(x => cntC(x, "extra") > 3);
})(), true);
check("Dip gewählt → genau dieser Dip in jeder Bowl (auch mit „No dip“ AN); ohne gewählten Dip und „No dip“ AN → kein Dip", (() => {
  const a = runB(CR, tDef, stBuild(CR, { dip_curvy_curry_dip: 1 })), b = runB(CR, tDef, stBuild(CR, { protein_haehnchen_80_g: 1 }));
  return a.length > 0 && a.every(x => x.dip && x.dip.id === "dip_curvy_curry_dip" && !x.parts.some(pt => T.bowlRole(pt.opt) === "dip")) && b.length > 0 && b.every(x => !x.dip);
})(), true);
check("Ausschlüsse und Schalter gelten nur fürs Ergänzte: ausgeschlossene, aber gewählte Avocado bleibt; ausgeschlossener Mais wird nie ergänzt; „No crunch“ AN, gewählte Walnüsse bleiben", (() => {
  const st = stBuild(CR, { extra_avocado_35_g: 1, extra_walnusskerne_20_g: 1 }); st.sw = Object.assign({}, st.sw, { noCrunch: true });
  const r = runB(CR, tDef, st, new Set(["avocado", "mais"]));
  return r.length > 0 && r.every(x => qtyOf(x, "extra_avocado_35_g") === 1 && qtyOf(x, "extra_walnusskerne_20_g") === 1 && !x.items.some(y => y.ing === "mais") && x.items.filter(y => y.crunch).length === 1);
})(), true);
check("„Must include“ ruht im Baukasten: Pflicht Pulled Salmon ändert die Vorschläge nicht", (() => {
  const st = stBuild(CR, { protein_haehnchen_80_g: 1 });
  return JSON.stringify(runB(CR, tDef, st, null, ["pulled_salmon"]).map(x => x.key)) === JSON.stringify(runB(CR, tDef, st).map(x => x.key));
})(), true);
check("Protein-Duplikate unter „Deine Extras“ kommen auch beim Ergänzen nicht dazu — selbst wenn das Protein ausgeschöpft ist (Pulled Salmon 1× gewählt)", (() => {
  const r = runB(CR, tgt(90, 90, 25), stBuild(CR, { protein_pulled_salmon_80_g: 1 }, { cap: 4 }));
  return r.length > 0 && r.every(x => !x.parts.some(pt => ["extra_haehnchen_80_g", "extra_veganes_haehnchen_80_g", "extra_rinderhackbaellchen_90_g", "extra_vegane_hackbaellchen_80_g", "extra_pilzbaellchen_mushroots_75_g"].includes(pt.opt.id)) && qtyOf(x, "protein_pulled_salmon_80_g") === 1);
})(), true);
check("Preislimit gilt für die ganze Bowl inkl. Auswahl; Auswahl schon über dem Limit → keine Bowl", (() => {
  const picks = { protein_pulled_salmon_80_g: 1, extra_feta_50_g: 1 };
  const a = runB(CR, Object.assign({}, tDef, { maxPrice: 14 }), stBuild(CR, picks)), b = runB(CR, Object.assign({}, tDef, { maxPrice: 8 }), stBuild(CR, picks));
  return a.length > 0 && a.every(x => x.price <= 14 + 1e-9) && b.length === 0;
})(), true);
check("Ergänzen ohne Pflicht-Gruppe: nur ein Extra gewählt (Avocado) + Low-Carb-Ziel → es kommt keine Base dazu; nur eine Base gewählt + Ziel fast ohne Eiweiß → kein Protein dazu; die Auswahl allein kann schon die beste Bowl sein", (() => {
  const a = runB(CR, tgt(54, 4, 20), stBuild(CR, { extra_avocado_35_g: 1 })), b = runB(CR, tgt(8, 75, 3), stBuild(CR, { base_basmatireis_250_g: 1 }));
  const only = runB(CR, tgt(7.5, 70, 0.8), stBuild(CR, { base_basmatireis_250_g: 1 }));
  return a.length > 0 && cntC(a[0], "base") === 0 && a.every(x => qtyOf(x, "extra_avocado_35_g") === 1) && b.length > 0 && cntC(b[0], "protein") === 0 && b.every(x => qtyOf(x, "base_basmatireis_250_g") >= 1) &&
    only.length > 0 && only[0].items.length === 1 && only[0].items[0].id === "base_basmatireis_250_g" && T.compleatCompletionMenu(W, { extra_avocado_35_g: 1 }).menu.require.base === false &&
    T.compleatCompletionMenu({ ...W, require: undefined }, { extra_avocado_35_g: 1 }).menu.require.base === true && T.compleatCompletionMenu({ ...W, require: undefined }, { base_basmatireis_250_g: 1 }).menu.require.base === false;
})(), true);
check("Leere Auswahl + Schalter an → ganze Bowls (dieselben Regeln wie die Vorschläge, nur ohne „Must include“)", (() => {
  const r = runB(CR, tDef, stBuild(CR, {}));
  return r.length > 0 && JSON.stringify(r.map(x => x.score.toFixed(9))) === JSON.stringify(rDef.map(x => x.score.toFixed(9)));
})(), true);
// Exaktheit des Ergänzens: Restraum + capUsed in der Bowl-Suche = vollständige Durchrechnung (exhaustiveBowl kennt capUsed)
let exBld = 0;
const exBldC = [
  [W, { protein_haehnchen_80_g: 1, extra_avocado_35_g: 1 }, tgt(65, 85, 20), "macros", {}, 2],
  [W, { base_basmatireis_250_g: 1, protein_haehnchen_80_g: 2 }, tgt(90, 110, 25), "macros", {}, 2],
  [W, { dip_curvy_curry_dip: 1, extra_edamame_50_g: 1 }, kcalT(700), "calories", { hp: true, lf: true }, 2],
  [UE, { protein_huehnchen_halbe_portion_50g: 1, base_salatmix_80g: 1 }, tgt(60, 90, 20), "macros", {}, 1],
  [UE, { protein_huehnchen_100g: 1, vitamine_avocado_35g: 2 }, kcalT(650), "calories", { hp: true }, 1],
];
for (const [menu, picks, tt, md, pp, me] of exBldC) {
  const cm = T.compleatCompletionMenu(menu, picks);
  const small = menu === UE ? x => ["basmati_reis", "salatmix", "huehnchen", "pulled_salmon", "brokkoli", "avocado", "edamame", "mais", "curvy_curry"].includes(x.ing) : x => !T.COMPLEAT_BLOCKED.has(x.ing);
  const oo = { cap: 2, maxExtras: me, capUsed: cm.capUsed, keep: small };
  if (sameTop(rawTop(cm.menu, tt, md, pp, oo), exhaustiveBowl(cm.menu, tt, md, pp, oo))) exBld++;
}
check("Ergänzen exakt: Top 30 = vollständige Durchrechnung im Restraum (Wolt + Uber Eats, halbe Portionen, Dip gewählt, Makro/Kalorien; 5 Fälle)", exBld, exBldC.length);
check("capUsed: ohne Angabe unverändert; belegte halbe Portionen kürzen den Deckel je Zutat (Test-Menü, auch exakt gegen die Durchrechnung)", (() => {
  const a = rawTop(TMENU, tB, "macros", {}, { cap: 2, maxExtras: 3 }), b = rawTop(TMENU, tB, "macros", {}, { cap: 2, maxExtras: 3, capUsed: {} });
  const ok = cu => sameTop(rawTop(TMENU, tB, "macros", {}, { cap: 2, maxExtras: 3, capUsed: cu }), exhaustiveBowl(TMENU, tB, "macros", {}, { cap: 2, maxExtras: 3, capUsed: cu }));
  const r3 = T.bowlCombos(TMENU, tB, "macros", {}, { cap: 2, maxExtras: 3, capUsed: { reis: 3 }, maxMs: Infinity });
  const h4 = T.bowlCombos(TMENU, tB, "macros", {}, { cap: 2, maxExtras: 3, capUsed: { huhn: 4 }, maxMs: Infinity });
  const reisHU = x => x.parts.filter(pt => pt.opt.ing === "reis").reduce((s, pt) => s + (pt.opt.half ? 1 : 2) * pt.qty, 0);
  return sameTop(a, b) && ok({ reis: 3 }) && ok({ reis: 1, huhn: 2 }) && ok({ huhn: 4, tofu: 3 }) &&
    r3.length > 0 && r3.every(x => reisHU(x) <= 1) && r3.some(x => reisHU(x) === 1) && h4.length > 0 && h4.every(x => !x.parts.some(pt => pt.opt.id === "huhn"));
})(), true);
check("Gespeichert je Tab unter „fra_compleat_build“ (Auswahl + Schalter, nicht der Modus); der Start lädt sie bereinigt", (() => {
  const before = lsStore.has("fra_compleat_build") ? lsStore.get("fra_compleat_build") : null;
  T.compleatBuildSave("compleat", { build: true, complete: true, picks: { protein_haehnchen_80_g: 2, gibtsnicht: 1 } });
  T.compleatBuildSave("compleatuber", { build: true, complete: false, picks: { vitamine_avocado_35g: 2 } });
  const raw = JSON.parse(lsStore.get("fra_compleat_build")), w = T.defaultRestoState(CR).extra, u = T.defaultRestoState(CU).extra;
  lsStore.delete("fra_compleat_build"); if (before != null) lsStore.set("fra_compleat_build", before);
  return T.LS.compleatBuild === "compleat_build" && !("build" in raw.compleat) && raw.compleat.complete === true && w.build === false && w.complete === true &&
    JSON.stringify(w.picks) === JSON.stringify({ protein_haehnchen_80_g: 2 }) && u.complete === false && u.picks.vitamine_avocado_35g === 2 && T.defaultRestoState(CR).extra.complete === false;
})(), true);
check("Config-Karte: Umschalter „Suggest bowls“ / „Build my order“; im Baukasten der Schalter „Complete to my macros“, Chips nur mit Ergänzen", (() => {
  global.__h = (type, props, ...children) => ({ type, props: props || {}, children });
  const texts = n => { const out = []; const walk = x => { if (x == null || x === false || x === true) return; if (Array.isArray(x)) return x.forEach(walk); if (typeof x !== "object") return out.push(String(x)); walk(x.children); }; walk(n); return out.join(" "); };
  const cfg = st => texts(CR.renderConfig({ R: CR, st, tg: {}, update: () => {} }));
  const sug = cfg(T.defaultRestoState(CR)), off = cfg(stBuild(CR, {}, { complete: false })), on = cfg(stBuild(CR, {}));
  global.__h = null;
  return sug.includes("🎯 Suggest bowls") && sug.includes("🛠 Build my order") && sug.includes("Max. extras per bowl") && !sug.includes("Complete to my macros") &&
    off.includes("✨ Complete to my macros") && !off.includes("Max. extras per bowl") && off.includes("Nothing is added") &&
    on.includes("Max. extras per bowl") && on.includes("Your picks stay in every suggestion");
})(), true);
check("Baukasten: Gruppen wie im Wolt-Fenster mit Stepper; Schalter aus → Bestellung mit Summe, Kopier-Text, Aufschlüsselung und Order Guide; an → nur die Summe der Auswahl", (() => {
  global.__h = (type, props, ...children) => ({ type, props: props || {}, children });
  const find = (n, pred, out = []) => { if (n == null || typeof n !== "object") return out; if (Array.isArray(n)) { n.forEach(x => find(x, pred, out)); return out; } if (pred(n)) out.push(n); find(n.children, pred, out); return out; };
  const texts = n => { const out = []; const walk = x => { if (x == null || x === false || x === true) return; if (Array.isArray(x)) return x.forEach(walk); if (typeof x !== "object") return out.push(String(x)); walk(x.children); }; walk(n); return out.join(" "); };
  const picks = { base_basmatireis_250_g: 1, protein_haehnchen_80_g: 2 };
  const mk = st => CR.renderExtra({ R: CR, st, tg: { kcal: 780, carbs: 85, protein: 65, fat: 20, fibre: 0, salt: 0 }, targets: tDef, mode: "macros", prefs: {}, inc: new Set(), update: () => {} });
  const off = mk(stBuild(CR, picks, { complete: false })), on = mk(stBuild(CR, picks)), empty = mk(stBuild(CR, {}, { complete: false }));
  global.__h = null;
  const og = find(off, x => x.type === T.OrderGuide), cp = find(off, x => x.type === T.CopyNutrition);
  return texts(off).includes("Deine Basis") && texts(off).includes("Deine Proteine") && texts(off).includes("▸ Deine Extras") && texts(off).includes("Your order") &&
    og.length === 1 && og[0].props.steps.map(s => s.v).join(" | ") === "Build your Bowl | 1× Basmatireis, 250 g | 2× Hähnchen, 80 g | Ohne Dip" && cp.length === 1 &&
    find(on, x => x.type === T.OrderGuide).length === 0 && texts(on).includes("Your picks") && texts(empty).includes("Nothing picked yet");
})(), true);
check("Detail-Panel einer ergänzten Bowl: 🔒 für die eigene Auswahl (mit „N yours“, wenn der Optimizer mehr davon nimmt), Legende; ohne Auswahl keine 🔒", (() => {
  global.__h = (type, props, ...children) => ({ type, props: props || {}, children });
  const texts = n => { const out = []; const walk = x => { if (x == null || x === false || x === true) return; if (Array.isArray(x)) return x.forEach(walk); if (typeof x !== "object") return out.push(String(x)); walk(x.children); }; walk(n); return out.join(" "); };
  const r = runB(CR, tgt(120, 90, 20), stBuild(CR, { protein_haehnchen_80_g: 1 }, { cap: 3 }));
  const more = r.find(x => qtyOf(x, "protein_haehnchen_80_g") > 1);
  const t1 = texts(CR.renderPanel(more, { R: CR, st: stBuild(CR, {}), inc: new Set(["huehnchen"]) })), t0 = texts(CR.renderPanel(rDef[0], { R: CR, st: stC, inc: new Set() }));
  global.__h = null;
  return !!more && t1.includes("🔒 = your picks") && /🔒 \d× Hähnchen, 80 g \(1 yours\)/.test(t1) && !t1.includes("★") && !t0.includes("🔒");
})(), true);
// ── Compleat: „Quinoa base“ und Extras-Chip bis 8 (User 01.11.2026) ──
sect("Compleat: Quinoa base + Extras bis 8 (User 01.11.2026)");
const QW = wopt("base_bunter_quinoa_250_g"), QU = uoptId("base_bunter_bio_quinoa_250g"), QUh = uoptId("base_bunter_bio_quinoa_halbe_portion_125g");
const quinoaParts = r => r.parts.filter(pt => pt.opt.ing === "bunter_bio_quinoa");
const oneQuinoa = (r, full) => { const q = quinoaParts(r); return q.length === 1 && q[0].qty === 1 && q[0].opt === full; };
check("Schalter „Quinoa base“: erster Compleat-Schalter, Default AN, legt Quinoa fest (force) mit höchstens 1 Portion (limit) und ohne halbe Portion (filter); Hinweis; derselbe für Wolt und Uber Eats; Registry ohne Probleme", (() => {
  const s = CR.switches[0];
  return s.id === "quinoa" && s.label === "Quinoa base" && s.def === true && s.inAll === undefined && T.COMPLEAT_QUINOA === "bunter_bio_quinoa" && JSON.stringify(s.force) === '["bunter_bio_quinoa"]' && JSON.stringify(s.limit) === '{"bunter_bio_quinoa":1}' &&
    s.filter(QUh) === false && s.filter(QU) === true && s.filter(QW) === true && s.filter(wopt("base_basmatireis_250_g")) === true && /exactly one portion of quinoa \(250 g\)/.test(s.hint) &&
    CR.switches === CU.switches && T.validateRegistry([CR, CU]).length === 0 && !!QW && !!QU && !!QUh && QW.price === 3.5 && QU.price === 3.5;
})(), true);
check("switchLimit / switchForcePass: limit in halben Portionen (1 Portion = 2), nur bei eingeschaltetem Schalter; der eigene filter gilt auch für die festgelegte Zutat, andere Optionen unberührt", (() => {
  const on = T.switchLimit(CR, stC0), off = T.switchLimit(CR, stC), fp = T.switchForcePass(CR, stC0), fo = T.switchForcePass(CR, stC);
  return JSON.stringify(on) === '{"bunter_bio_quinoa":2}' && JSON.stringify(off) === "{}" && fp(QUh) === false && fp(QU) === true && fp(uopt("Hühnchen - Halbe Portion (40g)")) === true && fo(QUh) === true &&
    T.switchForce(CR, stC0).join() === "bunter_bio_quinoa" && T.switchForce(CR, stC).length === 0;
})(), true);
const rQ = T.runOptimize(CR, tDef, "macros", {}, stC0, new Set(), new Set());
check("Default (Wolt, Standardziele): jede Bowl hat genau 1× „Bunter Quinoa, 250 g“; Order Guide „Deine Basis: … 1× Bunter Quinoa, 250 g …“; Preis inkl. 3,50 €; höchstens 8 Extras (Default seit 29.11.2026)", rQ.length === 20 && rQ.every(r => oneQuinoa(r, QW) && Math.abs(r.price - priceC(W, r)) < 1e-9 && cntC(r, "extra") <= 8) &&
  T.orderStepsFor(CR, rQ[0]).find(x => x.l === "Deine Basis").v.split(" · ").includes("1× Bunter Quinoa, 250 g"), true);
check("Andere Basen bleiben möglich, aber nie eine zweite Quinoa-Portion — auch bei viel Kohlenhydraten und Portionen-Chip 4", (() => {
  const r = T.runOptimize(CR, tgt(70, 200, 25), "macros", {}, Object.assign({}, stC0, { extra: Object.assign({}, stC0.extra, { cap: 4 }) }), new Set(), new Set());
  return r.length > 0 && r.every(x => oneQuinoa(x, QW)) && r.some(x => cntC(x, "base") >= 2);
})(), true);
check("Ziel = genau 2× Quinoa: mit „Quinoa base“ nie 2×, ausgeschaltet ist „2× Bunter Quinoa“ die beste Bowl (Score 0); Ziel = 1× Quinoa → nur Quinoa", (() => {
  const t2 = tgt(2 * QW.protein, 2 * QW.carbs, 2 * QW.fat), t1 = tgt(QW.protein, QW.carbs, QW.fat);
  const on = T.runOptimize(CR, t2, "macros", {}, stC0, new Set(), new Set()), off = T.runOptimize(CR, t2, "macros", {}, stC, new Set(), new Set()), one = T.runOptimize(CR, t1, "macros", {}, stC0, new Set(), new Set());
  return on.length > 0 && on.every(x => oneQuinoa(x, QW)) && off[0].parts.length === 1 && off[0].parts[0].opt === QW && off[0].parts[0].qty === 2 && off[0].rawScore < 1e-9 &&
    one[0].items.length === 1 && one[0].items[0] === QW && one[0].rawScore < 1e-9 && T.bowlSummary(one[0]) === "Bunter Quinoa";
})(), true);
check("Uber Eats (Default): jede Bowl hat genau 1× „Bunter Bio Quinoa (250g)“, nie die halbe Portion — auch mit Pflicht Quinoa und einem Ziel, das die halbe träfe; ausgeschaltet nimmt die Pflicht die halbe", (() => {
  const hh = uopt("Hühnchen (80g)"), tt = tgt(QUh.protein + hh.protein, QUh.carbs + hh.carbs, QUh.fat + hh.fat);
  const r = T.runOptimize(CU, tDef, "macros", {}, stU0, new Set(), new Set());
  const a = T.runOptimize(CU, tt, "macros", {}, stU0, new Set(), new Set(["bunter_bio_quinoa"])), b = T.runOptimize(CU, tt, "macros", {}, stU, new Set(), new Set(["bunter_bio_quinoa"]));
  return r.length > 0 && r.every(x => oneQuinoa(x, QU)) && a.length > 0 && a.every(x => oneQuinoa(x, QU)) && b[0].rawScore < 1e-9 && quinoaParts(b[0]).length === 1 && quinoaParts(b[0])[0].opt === QUh &&
    T.orderStepsFor(CU, r[0]).find(x => x.l === "Base").v.split(" · ").includes("1× Bunter Bio Quinoa (250g)");
})(), true);
check("Quinoa ausgeschlossen („Exclude items“) → der Schalter legt nichts fest, Bowls ohne Quinoa (Wolt + Uber Eats)", [[CR, stC0], [CU, stU0]].every(([R, st]) => { const r = T.runOptimize(R, tDef, "macros", {}, st, new Set(["bunter_bio_quinoa"]), new Set()); return r.length > 0 && r.every(x => quinoaParts(x).length === 0); }), true);
check("All restaurants: Compleat (Wolt + Uber Eats) mit „Quinoa base“ wie im Tab (inAll = Default AN)", (() => {
  const a = T.optimizeAll(tDef, "macros", {}, 5, false, undefined, {}, {});
  const w = a.find(r => r._resto === "compleat"), u = a.find(r => r._resto === "compleatuber");
  return !!w && !!u && oneQuinoa(w, QW) && oneQuinoa(u, QU);
})(), true);
check("„Build my order“ + Ergänzen mit „Quinoa base“: ohne Quinoa in der Auswahl kommt genau 1× dazu; gewählte Quinoa (1× bzw. 2×) bleibt, dazu kommt keine; Uber Eats: ½ gewählt → keine weitere", (() => {
  const on = { quinoa: true }, qh = x => quinoaParts(x).reduce((a, pt) => a + (pt.opt.half ? 1 : 2) * pt.qty, 0);
  const a = runB(CR, tDef, stBuild(CR, { protein_haehnchen_80_g: 1 }, null, on));
  const b = runB(CR, tDef, stBuild(CR, { base_bunter_quinoa_250_g: 1 }, null, on));
  const c = runB(CR, tgt(80, 160, 25), stBuild(CR, { base_bunter_quinoa_250_g: 2 }, null, on));
  const d = runB(CU, tDef, stBuild(CU, { base_bunter_bio_quinoa_halbe_portion_125g: 1 }, null, on));
  return a.length > 0 && a.every(x => oneQuinoa(x, QW) && qtyOf(x, "protein_haehnchen_80_g") >= 1) && b.length > 0 && b.every(x => qtyOf(x, "base_bunter_quinoa_250_g") === 1) &&
    c.length > 0 && c.every(x => qtyOf(x, "base_bunter_quinoa_250_g") === 2) && d.length > 0 && d.every(x => qh(x) === 1);
})(), true);
check("„Build my order“: Basis-Gruppe schon voll (5 Portionen) → keine Quinoa erzwungen, trotzdem Vorschläge; Quinoa ausgeschlossen → keine dazu; Hinweis im Baukasten", (() => {
  const on = { quinoa: true };
  const a = runB(CR, tDef, stBuild(CR, { base_basmatireis_250_g: 4, base_salat_mix_80_g: 1 }, null, on));
  const b = runB(CR, tDef, stBuild(CR, { protein_haehnchen_80_g: 1 }, null, on), new Set(["bunter_bio_quinoa"]));
  global.__h = (type, props, ...children) => ({ type, props: props || {}, children });
  const out = []; const walk = x => { if (x == null || x === false || x === true) return; if (Array.isArray(x)) return x.forEach(walk); if (typeof x !== "object") return out.push(String(x)); walk(x.children); };
  walk(CR.renderConfig({ R: CR, st: stBuild(CR, {}, null, on), update: () => {} }));
  global.__h = null;
  return a.length > 0 && a.every(x => quinoaParts(x).length === 0) && b.length > 0 && b.every(x => quinoaParts(x).length === 0) && /“Quinoa base” adds one portion only if you haven't picked quinoa yourself/.test(out.join(" "));
})(), true);
check("capMax (Schalter mit limit): Top 30 = vollständige Durchrechnung — Test-Menü mit/ohne Pflicht und capUsed, Compleat Wolt klein mit Quinoa-Pflicht und 1 Portion (Makro + Kalorien)", (() => {
  const ok = (m, tt, md, pp, oo) => sameTop(rawTop(m, tt, md, pp, oo), exhaustiveBowl(m, tt, md, pp, oo));
  const kW = x => !T.COMPLEAT_BLOCKED.has(x.ing) && T.bowlRole(x) !== "dip";
  const qO = { cap: 2, maxExtras: 2, capMax: { bunter_bio_quinoa: 2 }, include: ["bunter_bio_quinoa"], keep: kW };
  return ok(TMENU, tB, "macros", {}, { cap: 3, maxExtras: 3, capMax: { reis: 2 } }) && ok(TMENU, tgt(40, 150, 15), "macros", {}, { cap: 3, maxExtras: 2, capMax: { reis: 1, huhn: 2 } }) &&
    ok(TMENU, tB, "macros", {}, { cap: 2, maxExtras: 3, capMax: { reis: 2 }, include: ["reis"], keep: x => !x.half }) && ok(TMENU, kcalT(650), "calories", { hp: true }, { cap: 2, maxExtras: 3, capMax: { reis: 3 }, capUsed: { reis: 1 } }) &&
    ok(W, tDef, "macros", {}, qO) && ok(W, kcalT(700), "calories", { hp: true, lf: true }, qO) &&
    T.bowlCombos(TMENU, tgt(30, 250, 10), "macros", {}, { cap: 4, maxExtras: 1, capMax: { reis: 2 } }).every(x => x.parts.filter(pt => pt.opt.ing === "reis").reduce((a, pt) => a + (pt.opt.half ? 1 : 2) * pt.qty, 0) <= 2);
})(), true);
check("Extras-Chip: Compleat 0–8 (beide Tabs, auch beim Ergänzen), Dean & David weiter 0–6 mit Default 5", (() => {
  global.__h = (type, props, ...children) => ({ type, props: props || {}, children });
  const chips = n => { const out = []; const walk = x => { if (x == null || typeof x !== "object") return; if (Array.isArray(x)) return x.forEach(walk); if (x.props && x.props.small && /^\d$/.test(String(x.props.label))) out.push(x.props.label); walk(x.children); }; walk(n); return out.join(","); };
  const DS = T.RESTO_BY_KEY.deandavidsalad;
  const w = chips(CR.renderConfig({ R: CR, st: stC0, update: () => {} })), u = chips(CU.renderConfig({ R: CU, st: stU0, update: () => {} })), b = chips(CR.renderConfig({ R: CR, st: stBuild(CR, {}), update: () => {} }));
  const d = chips(DS.renderConfig({ R: DS, st: T.defaultRestoState(DS), update: () => {} }));
  global.__h = null;
  return w === "0,1,2,3,4,5,6,7,8,1,2,3,4" && u === w && b === w && d === "0,1,2,3,4,5,6,1,2,3,4" && T.defaultRestoState(DS).extra.maxExtras === 5 && DS.extras.def === 5 && DS.extras.max === 6 &&
    T.bowlValidate(T.COMPLEAT, null, 8).length === 0 && T.bowlValidate({ ingredients: TMENU.groups.flatMap(g => g.options).map(o => ({ id: o.ing, per100: Object.fromEntries(T.KEYS.map(k => [k, 0])) })), m: { ...TMENU, groups: TMENU.groups.map(g => g.id === "extra" ? { ...g, max: 7 } : g) } }, ["m"], 8).some(x => /max < 8 \(Extras-Chip bis 8\)/.test(x));
})(), true);
check("Extras-Chip 8: Ziel = Quinoa + 8 kleine Extras → genau diese Bowl (Score 0, 8 Extras im Order Guide) — im Wolt-Tab schon mit dem Default (8 seit 29.11.2026); mit Chip 6 (Uber-Eats-Default) nicht erreichbar (höchstens 6 Extras)", (() => {
  const ids = ["extra_tomaten_50_g", "extra_gurken_50_g", "extra_karotten_50_g", "extra_babyspinat_20_g", "extra_rotkohl_geraspelt_50_g", "extra_gruenkohl_20_g", "extra_granatapfelkerne_15_g", "extra_erbsen_50_g"].map(wopt);
  const all = [QW, ...ids], tt = tgt(all.reduce((a, o) => a + o.protein, 0), all.reduce((a, o) => a + o.carbs, 0), all.reduce((a, o) => a + o.fat, 0));
  const avOff = st => Object.assign({}, st, { sw: Object.assign({}, st.sw, { noUnavailable: false }) }); // unabhängig davon, was Wolt gerade führt (10.11.2026: Grünkohl nicht)
  const r8 = T.runOptimize(CR, tt, "macros", {}, avOff(stC0), new Set(), new Set());
  const r6 = T.runOptimize(CR, tt, "macros", {}, avOff(Object.assign({}, stC0, { extra: Object.assign({}, stC0.extra, { maxExtras: 6 }) })), new Set(), new Set());
  const ex = T.orderStepsFor(CR, r8[0]).find(x => x.l === "Deine Extras");
  return ids.every(Boolean) && r8[0].rawScore < 1e-9 && cntC(r8[0], "extra") === 8 && oneQuinoa(r8[0], QW) && ids.every(o => qtyOf(r8[0], o.id) === 1) && !!ex && ex.v.split(" · ").length === 8 &&
    r6.length > 0 && r6.every(x => cntC(x, "extra") <= 6) && r6[0].rawScore > 1e-6;
})(), true);
check("8 Extras im Zeitbudget (Standardziele, Wolt + Uber Eats, Makro- und Kalorien-Modus, kein approx); Index schlank: Uber Eats mit allen 26 wirksamen Extras (Schalter „Exclude unavailable ingredients“ AUS) 2 533 987 Teilmengen in < 25 Byte je Teilmenge (bisher 150); Cache bleibt unter seiner Punkt-Grenze", (() => {
  const st8 = st => Object.assign({}, st, { sw: Object.assign({}, st.sw, { noUnavailable: false }), extra: Object.assign({}, st.extra, { maxExtras: 8 }) });
  const rw = T.runOptimize(CR, tDef, "macros", {}, st8(stC0), new Set(), new Set()), ru = T.runOptimize(CU, tDef, "macros", {}, st8(stU0), new Set(), new Set());
  const ku = T.runOptimize(CU, kcalT(780), "calories", { hp: true, lf: true }, st8(stU0), new Set(), new Set());
  const idx = [...T.BOWL_INDEX_CACHE.values()].find(x => x.N === 2533987);
  const bytes = x => [x.M, x.LO, x.HI, x.PMIN, x.PMAX, x.NL, x.NR, x.NS, x.NE, ...x.TV, ...x.TP].reduce((a, y) => a + y.byteLength, 0);
  const total = [...T.BOWL_INDEX_CACHE.values()].reduce((a, x) => a + x.N, 0);
  return !rw.approx && !ru.approx && !ku.approx && rw.length > 0 && ru.length > 0 && rw.every(x => cntC(x, "extra") <= 8 && oneQuinoa(x, QW)) && ru.every(x => cntC(x, "extra") <= 8 && oneQuinoa(x, QU)) &&
    !!idx && bytes(idx) / idx.N < 25 && (total <= T.BOWL_INDEX_MAX_POINTS || T.BOWL_INDEX_CACHE.size === 1);
})(), true);
// plattformübergreifend
// Gerade nicht bestellbare Zutaten (User 03.11.2026: „Bitte tu sie wieder rein und baue einen Schalter ein, der sie erst deaktiviert … Default = Schalter aktiviert“)
// Die Logik läuft gegen ein Test-Menü mit markierter Option, damit sie nicht am Wolt-Stand des Tages hängt
const flagMenu = (menu, ing, since) => ({ ...menu, groups: menu.groups.map(g => ({ ...g, options: g.options.map(o => (o.ing === ing ? { ...o, notListed: since || "2026-11-02" } : o)) })) });
const flagR = (R, ing) => ({ ...R, menu: flagMenu(R.menu, ing) });
const unflagged = ing => ({ ...W, groups: W.groups.map(g => ({ ...g, options: g.options.map(o => { if (o.ing !== ing) return o; const { notListed, ...rest } = o; return rest; }) })) });
const swOffU = st => ({ ...st, sw: { ...st.sw, noUnavailable: false } });
check("Schalter „Exclude unavailable ingredients“ in beiden Compleat-Tabs: Default AN, gilt auch für force-Zutaten; compleatUnavailable: nur „die Plattform führt die Option nicht“ — im Shop Ausverkauftes zählt nicht (User 03.11.2026: die App weiß nicht täglich live, was ausverkauft ist)", (() => {
  const s = CR.switches.find(x => x.id === "noUnavailable"), sold = T.COMPLEAT.ingredients.find(x => x.soldOut);
  return !!s && CU.switches.includes(s) && s.def === true && s.overridesForce === true && /Must include/.test(s.hint) && T.defaultRestoState(CR).sw.noUnavailable === true && T.defaultRestoState(CU).sw.noUnavailable === true &&
    T.compleatUnavailable({ ing: "x", notListed: "2026-11-02" }) === true && T.compleatUnavailable({ ing: "x" }) === false && (!sold || T.compleatUnavailable({ ing: sold.id }) === false) && !/sold out/i.test(s.hint) && CR.switches.map(x => x.id).join() === "quinoa,noDip,noCrunch,noUnavailable";
})(), true);
// Was Wolt gerade nicht führt, wechselt täglich (02.11.2026: vier Dips; 10.11.2026 dazu Salat-Mix und Grünkohl; 11.11.2026 Grünkohl wieder da)
// → geprüft wird, dass alles im Tab bleibt und die Markierung zu _meta.notListed passt, nicht der Stand eines Tages
check("Nicht gelistete Wolt-Optionen bleiben im Tab (seit 03.11.2026): die vier Dips (Guacamole 100 g 3 €, Joghurt-Salatdressing 80 g 2 €, Ajvar 100 g 3 €, Balsamico Dressing 80 g 1 €), Salat-Mix (80 g, 2,50 €) und Grünkohl (20 g, 1,50 €) sind im Wolt-Tab, Werte = Shop je 100 g × Menge, in „Must include“ und „Exclude items“ wählbar — gelistet oder mit Datum markiert (frühestens 02.11.2026, spätestens Stand der Daten); die Markierungen = _meta.notListed; 16 Dips", (() => {
  const want = { dip_joghurt_salatdressing: ["joghurt_salatdressing", 80, 2, 114.4], dip_guacamole: ["guacamole", 100, 3, 194], dip_ajvar_100g: ["ajvar", 100, 3, 105], dip_balsamico_dressing_80g: ["balsamico_dressing", 80, 1, 46.4], base_salat_mix_80_g: ["salatmix", 80, 2.5, 13.6], extra_gruenkohl_20_g: ["baby_gruenkohl", 20, 1.5, 7.4] };
  const dated = o => o.notListed == null || (/^\d{4}-\d\d-\d\d$/.test(o.notListed) && o.notListed >= "2026-11-02" && o.notListed <= T.COMPLEAT.asOf);
  const marked = W.groups.flatMap(g => g.options.filter(o => o.notListed).map(o => o.name + ":" + o.notListed)).sort().join("|");
  return Object.entries(want).every(([id, [ing, g, pr, kc]]) => { const o = wopt(id), i = T.COMPLEAT.ingredients.find(x => x.id === ing); return !!o && o.ing === ing && dated(o) && o.amount === g && o.price === pr && Math.abs(o.kcal - kc) < 1e-9 && T.KEYS.every(k => Math.abs(o[k] - Math.round(i.per100[k] * o.amount) / 100) < 1e-9) && T.includablesFor(CR).some(x => x.id === ing) && T.excludablesFor(CR).some(x => x.id === ing); }) &&
    W.groups.every(g => g.options.every(dated)) && marked === metaC.notListed.wolt.map(x => x.name + ":" + x.since).sort().join("|") && WG.dip.options.length === 16;
})(), true);
check("Schalter AN (Default): eine nicht gelistete Option kommt nie vor, auch mit „No dip“ AUS und wenn sie exakt zum Ziel passt; Schalter AUS: genau diese Bestellung (Hähnchen + Guacamole) ist die beste", (() => {
  const R = flagR(CR, "guacamole"), g = R.menu.groups.flatMap(x => x.options).find(o => o.ing === "guacamole"), h1 = wopt("protein_haehnchen_80_g"), t = tgt(h1.protein + g.protein, h1.carbs + g.carbs, h1.fat + g.fat);
  const a = T.bowlOptimize(t, "macros", {}, stDipOn, new Set(), R, new Set()), b = T.bowlOptimize(t, "macros", {}, swOffU(stDipOn), new Set(), R, new Set());
  return a.length > 0 && a.every(x => !x.dip || x.dip.ing !== "guacamole") && b.length > 0 && !!b[0].dip && b[0].dip.ing === "guacamole" && b[0].parts.length === 1 && b[0].parts[0].opt.id === h1.id && b[0].score < 0.1;
})(), true);
check("Must include schlägt den Schalter: Pflicht-Dip Guacamole (nicht gelistet) steckt auch mit Schalter AN und „No dip“ AN in jeder Bowl, Preis inkl. 3 €, Order Guide „Dein Dip: Guacamole“, Panel warnt; ausgeschlossen kommt er nie", (() => {
  const R = flagR(CR, "guacamole"), g = R.menu.groups.flatMap(x => x.options).find(o => o.ing === "guacamole");
  const rs = T.bowlOptimize(tDef, "macros", {}, stC, new Set(), R, new Set(["guacamole"])), st = T.orderStepsFor(R, rs[0]);
  const rx = T.bowlOptimize(tDef, "macros", {}, swOffU(stDipOn), new Set(["guacamole"]), R, new Set());
  global.__h = (type, props, ...children) => ({ type, props: props || {}, children });
  const out = []; const walk = x => { if (x == null || x === false || x === true) return; if (Array.isArray(x)) return x.forEach(walk); if (typeof x !== "object") return out.push(String(x)); walk(x.children); };
  const entry = T.compleatEntry({ key: "tflag", menuKey: "wolt", name: "T", platform: "Wolt", label: "T", gradient: ["#000", "#000"], footer: "", note: () => "" });
  entry.menu = R.menu;
  walk(entry.renderPanel(rs[0], { R: entry, st: stC, inc: new Set(["guacamole"]) }));
  global.__h = null;
  return rs.length > 0 && !rs.missing && rs.every(r => !!r.dip && r.dip.ing === "guacamole" && r.price >= W.basePrice + g.price) && st[st.length - 1].l === "Dein Dip" && st[st.length - 1].v === "Guacamole" &&
    out.join(" ").includes("Guacamole: not available right now — check the Wolt order window.") && rx.length > 0 && rx.every(r => !r.dip || r.dip.ing !== "guacamole");
})(), true);
check("„Quinoa base“ + nicht bestellbare Quinoa: mit Schalter AN kommt keine Quinoa in die Bowl (auch beim Ergänzen), mit Schalter AUS wieder genau 1×, als Must include immer", (() => {
  const R = flagR(CR, "bunter_bio_quinoa"), base = T.defaultRestoState(CR), hasQ = x => x.parts.some(pt => pt.opt.ing === "bunter_bio_quinoa");
  const qty = x => x.parts.filter(pt => pt.opt.ing === "bunter_bio_quinoa").reduce((s, pt) => s + pt.qty, 0);
  const on = T.bowlOptimize(tDef, "macros", {}, base, new Set(), R, new Set()), off = T.bowlOptimize(tDef, "macros", {}, swOffU(base), new Set(), R, new Set()), inc = T.bowlOptimize(tDef, "macros", {}, base, new Set(), R, new Set(["bunter_bio_quinoa"]));
  const cOn = T.compleatComplete(R, tDef, "macros", {}, stBuild(CR, {}, null, { quinoa: true }), new Set()), cOff = T.compleatComplete(R, tDef, "macros", {}, stBuild(CR, {}, null, { quinoa: true, noUnavailable: false }), new Set());
  return on.length > 0 && on.every(x => !hasQ(x)) && off.length > 0 && off.every(x => qty(x) === 1) && inc.length > 0 && inc.every(x => qty(x) === 1) && cOn.length > 0 && cOn.every(x => !hasQ(x)) && cOff.length > 0 && cOff.every(x => qty(x) === 1);
})(), true);
check("Baukasten: nicht gelistete Option ist wählbar und zeigt „not on Wolt since 02.11.2026“; beim Ergänzen kommt sie mit Schalter AN nicht dazu, die eigene Auswahl bleibt; Schalter AUS: sie darf dazukommen", (() => {
  const R = flagR(CR, "guacamole"), M = R.menu, g = M.groups.flatMap(x => x.options).find(o => o.ing === "guacamole"), dipG = M.groups.find(x => x.id === "dip");
  const p = T.compleatPickStep(M, {}, g.id, 1), h1 = wopt("protein_haehnchen_80_g"), t = tgt(h1.protein + g.protein, h1.carbs + g.carbs, h1.fat + g.fat);
  const stAdd = (picks, sw) => { const s = stBuild(CR, picks, null, Object.assign({ noDip: false }, sw)); return s; };
  const add = T.compleatComplete(R, t, "macros", {}, stAdd({}, {}), new Set()), addOff = T.compleatComplete(R, t, "macros", {}, stAdd({}, { noUnavailable: false }), new Set()), mine = T.compleatComplete(R, tDef, "macros", {}, stAdd({ [g.id]: 1 }, {}), new Set());
  const out = []; const walk = x => { if (x == null || x === false || x === true) return; if (Array.isArray(x)) return x.forEach(walk); if (typeof x !== "object") return out.push(String(x)); walk(x.children); };
  const entry = T.compleatEntry({ key: "tflag2", menuKey: "wolt", name: "T", platform: "Wolt", label: "T", gradient: ["#000", "#000"], footer: "", note: () => "" });
  entry.menu = M;
  global.__h = (type, props, ...children) => ({ type, props: props || {}, children });
  walk(entry.renderExtra({ st: stBuild(CR, {}, { open: { dip: true } }), update: () => {} }));
  const rowText = out.join(" "); out.length = 0;
  walk(entry.renderExtra({ st: stBuild(CR, { [g.id]: 1 }, { complete: false }), tg: tDef, targets: tDef, mode: "macros", prefs: {}, update: () => {} }));
  const orderText = out.join(" ");
  global.__h = null;
  if (!orderText.includes("Guacamole: not available right now — check the Wolt order window.")) return false;
  out.length = 0; out.push(rowText);
  return p[g.id] === 1 && T.compleatCanAdd(M, {}, dipG, g) === true && JSON.stringify(T.compleatCleanPicks(M, p)) === JSON.stringify(p) && out.join(" ").includes("not on Wolt since 02.11.2026") &&
    add.length > 0 && add.every(x => !x.dip || x.dip.ing !== "guacamole") && addOff.length > 0 && !!addOff[0].dip && addOff[0].dip.ing === "guacamole" && mine.length > 0 && mine.every(x => x.dip && x.dip.id === g.id);
})(), true);
check("Hinweistext je Plattform: nennt, was die Plattform gerade nicht führt, und den Schalter; ohne solche Optionen nichts; steht in der Config-Karte", (() => {
  const noneNote = T.compleatUnavailableNote({ groups: [{ options: [{ ing: "x", short: "X" }] }] }, "Wolt"), n = T.compleatUnavailableNote(flagMenu({ groups: [{ options: [{ ing: "guacamole", short: "Guacamole" }, { ing: "x", short: "X" }] }] }, "guacamole"), "Wolt");
  const real = W.groups.flatMap(g => g.options).filter(o => o.notListed).map(o => o.short), noteW = T.compleatUnavailableNote(W, "Wolt");
  const texts = [], old = global.__h; global.__h = (type, props, ...kids) => { for (const k of kids.flat(Infinity)) if (typeof k === "string") texts.push(k); return null; };
  try { CR.renderConfig({ R: CR, st: T.defaultRestoState(CR), tg: {}, update: () => {} }); } finally { global.__h = old; }
  return noneNote === "" && /^ Not on Wolt on \d{2}\.\d{2}\.\d{4}: Guacamole — “Exclude unavailable ingredients”/.test(n) && !/\bX\b/.test(n) && real.every(x => noteW.includes(x)) && (real.length === 0 || texts.some(x => x.includes("Exclude unavailable ingredients")));
})(), true);
check("Hinweis „Not on …“ nennt den Stand des Plattform-Menüs: Uber Eats den Tag der Erfassung (capturedAt — am 19.11.2026 zeigte Uber Eats eine Sicherheitsprüfung, das Menü blieb vom 15.11.2026), Wolt den Abruf (asOf)", (() => {
  const opt = { groups: [{ options: [{ ing: "guacamole", short: "Guacamole", notListed: "2026-11-02" }] }] };
  const u = T.compleatUnavailableNote(Object.assign({ capturedAt: "2026-11-15" }, opt), "Uber Eats"), w = T.compleatUnavailableNote(opt, "Wolt");
  const realU = T.compleatUnavailableNote(UE, "Uber Eats"), dd = iso => iso.slice(8, 10) + "." + iso.slice(5, 7) + "." + iso.slice(0, 4);
  return /^ Not on Uber Eats on 15\.11\.2026: Guacamole — /.test(u) && w.startsWith(" Not on Wolt on " + dd(T.COMPLEAT.asOf) + ": Guacamole") &&
    /^\d{4}-\d{2}-\d{2}$/.test(UE.capturedAt) && (realU === "" || realU.startsWith(" Not on Uber Eats on " + dd(UE.capturedAt) + ": "));
})(), true);
check("Im Shop Ausverkauftes taucht normal auf (User 03.11.2026): auch mit Schalter AN ist eine als ausverkauft geführte Zutat in den Vorschlägen möglich, ohne Warnung im Panel; der Hinweis nennt sie mit Datum, Wolts Chili Gewürz bleibt normal; nicht gelistete Optionen stehen nicht doppelt im Hinweis", (() => {
  const so = T.COMPLEAT.ingredients.filter(x => x.soldOut).map(x => x.id);
  const fake = { groups: [{ options: [{ ing: so[0] || "chili_gewuerz", short: "Sold", notListed: undefined }, { ing: so[0] || "chili_gewuerz", short: "Hidden", notListed: "2026-11-02" }] }] };
  const sn = so.length ? T.compleatSoldOutNote(fake) : "";
  // Filter des Schalters: Option einer ausverkauften Zutat bleibt, nicht gelistete fällt weg
  const sw = CR.switches.find(x => x.id === "noUnavailable");
  const pass = o => sw.filter(o);
  const soldOpts = W.groups.flatMap(g => g.options).filter(o => so.includes(o.ing) && !o.notListed);
  return soldOpts.every(pass) && !pass({ ing: "x", notListed: "2026-11-02" }) && pass({ ing: "x" }) && (!so.length || (sn.includes("Sold") && !sn.includes("Hidden") && /Sold out in the Compleat shop on \d{2}\.\d{2}\.\d{4}: /.test(sn) && /out of date/.test(sn)));
})(), true);
check("All restaurants: Schalter gilt (Default AN) — keine nicht bestellbare Zutat im Compleat-Treffer", (() => { const a = T.optimizeAll(tDip, "macros", {}, 5, false); return ["compleat", "compleatuber"].every(k => { const r = a.find(x => x._resto === k); return !r || r.items.every(o => !T.compleatUnavailable(o)); }); })(), true);
check("Crawl: carryNotListed — fehlende Option bleibt mit Preis und Menge (seit heute); altes Datum bleibt, ohne Menge im Namen gilt die Shop-Portion, soldOut fällt weg; neue Menge derselben Zutat ersetzt die alte; aus dem Shop gestrichen = raus; halbe Portion getrennt von der ganzen", (() => {
  const { carryNotListed: cn } = require("./compleat-crawl.js");
  const byId = { a: { portion: 100, unit: "g" }, b: { portion: 80, unit: "g" }, c: { portion: 90, unit: "g" } };
  const grp = { options: [{ name: "C, 90 g", ingredient: "c", amount: 90 }] };
  cn(grp, [{ name: "A, 100g", ingredient: "a", amount: 100, unit: "g", price: 3 }, { name: "B", ingredient: "b", amount: 50, unit: "g", price: 2, notListed: true, notListedSince: "2026-01-01", soldOut: true }, { name: "C, 100 g", ingredient: "c", amount: 100, unit: "g" }, { name: "D, 10 g", ingredient: "d", amount: 10, unit: "g" }, { name: "C - Halbe Portion (50g)", ingredient: "c", amount: 50, unit: "g", half: true }], byId, "2026-11-03");
  const o = n => grp.options.find(x => x.name === n), none = { options: [] };
  cn(none, null, byId, "2026-11-03");
  return grp.options.length === 4 && o("A, 100g").notListed === true && o("A, 100g").notListedSince === "2026-11-03" && o("A, 100g").price === 3 && o("A, 100g").amount === 100 && o("B").amount === 80 && o("B").notListedSince === "2026-01-01" && !("soldOut" in o("B")) && !o("C, 100 g") && !o("D, 10 g") && o("C - Halbe Portion (50g)").notListed === true && !o("C, 90 g").notListed && none.options.length === 0;
})(), true);
check("Such-Index: beide Plattformen mit eigenen Namen (Hähnchen, 80 g · Hühnchen (80g)), Quinoa seit 21.10.2026 dabei, keine Limette", T.SEARCH_INDEX.filter(x => x.resto === "Compleat (Wolt)" && x.name === "Hähnchen, 80 g").length === 1 && T.SEARCH_INDEX.filter(x => x.resto === "Compleat (Uber Eats)" && x.name === "Hühnchen (80g)").length === 1 && T.SEARCH_INDEX.some(x => x.resto === "Compleat (Wolt)" && x.name === "Bunter Quinoa, 250 g") && T.SEARCH_INDEX.some(x => x.resto === "Compleat (Uber Eats)" && x.name === "Bunter Bio Quinoa (250g)") && !T.SEARCH_INDEX.some(x => /^Compleat/.test(x.resto) && /limette/i.test(x.name)), true);
check("Suche 'haehnchen' findet Hähnchen + Veganes Hähnchen (Wolt)", (() => { const nm = T.searchItems("haehnchen").map(x => x.name); return nm.includes("Hähnchen, 80 g") && nm.includes("Veganes Hähnchen, 80 g"); })(), true);
check("Suche 'huehnchen uber' findet Uber-Eats-Hühnchen (ganz + halb)", (() => { const nm = T.searchItems("huehnchen uber").map(x => x.name); return nm.includes("Hühnchen (80g)") && nm.includes("Hühnchen - Halbe Portion (40g)"); })(), true);
const allC = T.optimizeAll(tDef, "macros", {}, 5, false);
check("All: beide Compleat-Einträge mit je einem Treffer und Preis", allC.filter(r => r._resto === "compleat").length === 1 && allC.filter(r => r._resto === "compleatuber").length === 1 && allC.filter(r => /^compleat/.test(r._resto)).every(r => typeof r.price === "number"), true);
check("All: gemeinsame Ausschluss-Liste (exclMap.compleat) gilt für Wolt UND Uber Eats", (() => { const a = T.optimizeAll(tDef, "macros", {}, 5, false, undefined, { compleat: ["huehnchen"] }); const w = a.find(r => r._resto === "compleat"), u = a.find(r => r._resto === "compleatuber"); return !!w && !!u && w.items.every(x => x.ing !== "huehnchen") && u.items.every(x => x.ing !== "huehnchen"); })(), true);
check("All: Preislimit gilt auch dort", T.optimizeAll({ ...tDef, maxPrice: 12 }, "macros", {}, 5, false).every(r => r.price == null || r.price <= 12 + 1e-9), true);
check("resultKey stabil über Neuberechnung (Karten-Markierung)", T.resultKey(run(tDef, stC)[0]) === T.resultKey(rDef[0]), true);

// ── Compleat (Wolt): Fibre Min startet bei 18 g (User 28.11.2026: „mache bei compleat wolt standardmässig ballaststoffe minimum auf 18g“) ──
sect("Compleat: Fibre Min 18 g, 8 Extras und Min. price als Startwerte (Wolt seit 28./29.11.2026, Uber Eats seit 02.12.2026)");
const fT = more => Object.assign({ fibMin: "", fibMax: "", sMin: "", sMax: "", maxPrice: "" }, more || {});
check("Registry: nur die beiden Compleat-Tabs haben eigene Startwerte (targetDefaults { fibMin: 18, minPrice: null } — Wolt seit 28./29.11.2026, Uber Eats seit 02.12.2026: „Ja, 3. aber nicht für die Chili und Curry“); die Chili-&-Curry-Tabs und alle anderen nicht; validateRegistry ohne Problem",
  JSON.stringify(CR.targetDefaults) === '{"fibMin":18,"minPrice":null}' && JSON.stringify(CU.targetDefaults) === '{"fibMin":18,"minPrice":null}' && T.RESTAURANTS.filter(r => r.targetDefaults).map(r => r.key).join() === "compleat,compleatuber" && T.RESTAURANTS.filter(r => /^compleatwinter/.test(r.key)).every(r => !r.targetDefaults) && T.validateRegistry(T.RESTAURANTS).length === 0, true);
check("initTabTargets: { compleat: { fibMin: 18, minPrice: \"\" }, compleatuber: dasselbe } (null → leeres Feld); tabTargetValue: eigener Wert des Tabs (auch geleert) vor dem globalen, ohne eigenen der globale",
  JSON.stringify(T.initTabTargets(T.RESTAURANTS)) === '{"compleat":{"fibMin":18,"minPrice":""},"compleatuber":{"fibMin":18,"minPrice":""}}' && JSON.stringify(T.initTabTargets([{ key: "x", targetDefaults: { sMax: null } }])) === '{"x":{"sMax":""}}' &&
  T.tabTargetValue({ fibMin: 18 }, "fibMin", "") === 18 && T.tabTargetValue({ fibMin: "" }, "fibMin", 5) === "" && T.tabTargetValue({ fibMin: 18 }, "sMax", 3) === 3 && T.tabTargetValue(null, "fibMin", 7) === 7, true);
check("buildTargets: Makro-Modus kcal aus P/C/F, Fibre Min 18 → t.fibMin 18, leere Felder → null, Preislimit nur ≥ 0, Mindestpreis nur > 0 (fehlt das Feld → null); Kalorien-Modus nur kcal", (() => {
  const a = T.buildTargets("macros", 65, 85, 20, 450, fT({ fibMin: 18, sMax: 5, maxPrice: 12 })), b = T.buildTargets("calories", 65, 85, 20, 450, fT({ maxPrice: -1 }));
  const c = T.buildTargets("macros", 65, 85, 20, 450, fT({ minPrice: 15 })), d = T.buildTargets("macros", 65, 85, 20, 450, fT({ minPrice: 0 }));
  return a.kcal === 780 && a.protein === 65 && a.carbs === 85 && a.fat === 20 && a.fibMin === 18 && a.fibMax === null && a.sMin === null && a.sMax === 5 && a.maxPrice === 12 && a.minPrice === null &&
    b.kcal === 450 && b.protein === 0 && b.fibMin === null && b.sMax === null && b.maxPrice === null && c.minPrice === 15 && d.minPrice === null && T.buildTargets("macros", 65, 85, 20, 450, { fibMin: "" }).minPrice === null;
})(), true);
check("Eingeklappter Link „Fibre / Salt / Price ▾“ nennt die aktiven Grenzen („ · fibre ≥ 18 g · min €15.00 · max €25.00“); Hinweis in beiden Compleat-Tabs: „Compleat (Wolt) keeps its own Fibre Min (starts at 18 g) and Min. price …“, im Chili-&-Curry-Tab keiner",
  T.advSummary(T.buildTargets("macros", 65, 85, 20, 450, fT({ fibMin: 18 }))) === " · fibre ≥ 18 g" &&
  T.advSummary(T.buildTargets("macros", 65, 85, 20, 450, fT({ fibMin: 17.5, fibMax: 40, sMin: 1, sMax: 5, maxPrice: 12 }))) === " · fibre ≥ 17.5 g · fibre ≤ 40 g · salt ≥ 1 g · salt ≤ 5 g · max €12.00" &&
  T.advSummary(T.buildTargets("macros", 65, 85, 20, 450, fT())) === "" && T.advSummary(T.buildTargets("macros", 65, 85, 20, 450, fT({ maxPrice: 9.5 }))) === " · max €9.50" &&
  T.advSummary(T.buildTargets("macros", 65, 85, 20, 450, fT({ fibMin: 18, minPrice: 15, maxPrice: 25 }))) === " · fibre ≥ 18 g · min €15.00 · max €25.00" &&
  T.tabTargetsHint(CR) === "Compleat (Wolt) keeps its own Fibre Min (starts at 18 g) and Min. price — changing them here doesn't affect the other tabs." && T.tabTargetsHint(CU) === "Compleat (Uber Eats) keeps its own Fibre Min (starts at 18 g) and Min. price — changing them here doesn't affect the other tabs." && T.tabTargetsHint(T.RESTO_BY_KEY.compleatwinter) === "" &&
  T.tabTargetsHint({ name: "X", targetDefaults: { minPrice: 12 } }) === "X keeps its own Min. price (starts at €12.00) — changing it here doesn't affect the other tabs.", true);
check("validateRegistry: targetDefaults mit unbekanntem Feld, negativem Wert, leerem Objekt oder geerbtem Namen → Problem; { fibMin: 18, sMax: null } ok", (() => {
  const bad = d => T.validateRegistry([Object.assign({}, CR, { targetDefaults: d })]).some(x => /targetDefaults/.test(x));
  return bad({ fibre: 18 }) && bad({ fibMin: -1 }) && bad({}) && bad({ toString: 1 }) && bad([18]) && bad({ minPrice: -1 }) && !bad({ fibMin: 18, sMax: null }) && !bad({ minPrice: null }) && !bad({ minPrice: 15 });
})(), true);
const avOffF = st => Object.assign({}, st, { sw: Object.assign({}, st.sw, { noUnavailable: false }) }); // unabhängig davon, was Wolt gerade führt
check("Optimizer (Wolt, Default-Schalter): Ziel P60/C40/F20 — ohne Grenze hat die beste Bowl unter 18 g Ballaststoffe, mit Fibre Min 18 jede der besten 8 mindestens 17 g; Kalorien-Modus 450 kcal (HP + LF) ebenso", (() => {
  const go = (t, md, pp) => T.runOptimize(CR, t, md, pp, avOffF(stC0), new Set(), new Set());
  const a = go(tgt(60, 40, 20), "macros", {}), b = go(tgt(60, 40, 20, { fibMin: 18 }), "macros", {});
  const c = go(kcalT(450), "calories", { hp: true, lf: true }), d = go(kcalT(450, { fibMin: 18 }), "calories", { hp: true, lf: true });
  return a[0].nutrition.fibre < 18 && b.length >= 8 && b.slice(0, 8).every(x => x.nutrition.fibre >= 17) && c[0].nutrition.fibre < 18 && d.length >= 8 && d.slice(0, 8).every(x => x.nutrition.fibre >= 17) &&
    !a.approx && !b.approx && !c.approx && !d.approx;
})(), true);
check("Fibre Min 18: Top 30 = vollständige Durchrechnung (Compleat Wolt klein: inkl. Dips bzw. mit Quinoa-Pflicht; Makro- und Kalorien-Modus)", (() => {
  const ok = (tt, md, pp, oo) => sameTop(rawTop(W, tt, md, pp, oo), exhaustiveBowl(W, tt, md, pp, oo));
  const kW = x => !T.COMPLEAT_BLOCKED.has(x.ing) && T.bowlRole(x) !== "dip";
  const qO = { cap: 2, maxExtras: 2, capMax: { bunter_bio_quinoa: 2 }, include: ["bunter_bio_quinoa"], keep: kW };
  return ok(tgt(60, 40, 20, { fibMin: 18 }), "macros", {}, oC) && ok(tgt(65, 85, 20, { fibMin: 18 }), "macros", {}, qO) &&
    ok(kcalT(450, { fibMin: 18 }), "calories", { hp: true, lf: true }, qO) && ok(kcalT(600, { fibMin: 18 }), "calories", { hp: true, lf: true }, oC);
})(), true);
check("All restaurants rechnet mit den globalen Zielen: ohne Fibre Min hat Compleats beste Bowl bei P60/C40/F20 unter 18 g Ballaststoffe (der Startwert des Tabs gilt dort nicht)", (() => {
  const w = T.optimizeAll(tgt(60, 40, 20), "macros", {}, 5, false, [CR], {}, {})[0];
  return !!w && w._resto === "compleat" && w.nutrition.fibre < 18;
})(), true);
// Extras-Chip startet im Wolt-Tab bei 8 (User 29.11.2026: „und bitte 8 als maximum extras per bowl als default anstatt der derzeitigen 6“)
check("Extras-Chip startet im Wolt-Tab bei 8 (aktiver Chip in der Config-Karte), seit 02.12.2026 auch im Uber-Eats-Tab (vorher 6); „All restaurants“ rechnet mit denselben Defaults (allState)", (() => {
  global.__h = (type, props, ...children) => ({ type, props: props || {}, children });
  const act = n => { const out = []; const walk = x => { if (x == null || typeof x !== "object") return; if (Array.isArray(x)) return x.forEach(walk); if (x.props && x.props.small && /^\d$/.test(String(x.props.label))) out.push(x.props.label + (x.props.active ? "*" : "")); walk(x.children); }; walk(n); return out.slice(0, 9).filter(l => l.endsWith("*")).join(); };
  const w = act(CR.renderConfig({ R: CR, st: T.defaultRestoState(CR), update: () => {} })), u = act(CU.renderConfig({ R: CU, st: T.defaultRestoState(CU), update: () => {} }));
  global.__h = null;
  return w === "8*" && u === "8*" && T.allState(CR, 5).extra.maxExtras === 8 && T.allState(CU, 5).extra.maxExtras === 8;
})(), true);
check("Default 8 Extras (Wolt) mit Fibre Min 18: Standardziele, kleine und große Ziele sowie Kalorien-Modus 450 kcal (HP + LF) im Zeitbudget (kein approx), höchstens 8 Extras je Bowl", (() => {
  const go = (t, md, pp) => T.runOptimize(CR, t, md, pp, stC0, new Set(), new Set());
  const rs = [go(tgt(65, 85, 20, { fibMin: 18 }), "macros", {}), go(tgt(40, 50, 15, { fibMin: 18 }), "macros", {}), go(tgt(110, 150, 40, { fibMin: 18 }), "macros", {}), go(kcalT(450, { fibMin: 18 }), "calories", { hp: true, lf: true })];
  return rs.every(r => r.length > 0 && !r.approx && r.every(x => cntC(x, "extra") <= 8));
})(), true);
// „Min. price“ (User 29.11.2026: „Und mache wie Max Price auch noch Minimum Price Schalter rein bei compleat Wolt“)
check("Min. price im Wolt-Tab (Default-Tab: 8 Extras, Quinoa base, Fibre Min 18): Mindestpreis 25 € → jede Bowl ≥ 25 € (Preis = Menüpreise), kein approx; ohne Mindestpreis ist die beste Bowl billiger; mit Preislimit 27 € nur dazwischen; die Chili-&-Curry-Tabs haben kein eigenes Feld", (() => {
  const go = (t, md, pp) => T.runOptimize(CR, t, md || "macros", pp || {}, stC0, new Set(), new Set());
  const a = go(tgt(65, 85, 20, { fibMin: 18 })), b = go(tgt(65, 85, 20, { fibMin: 18, minPrice: 25 })), c = go(tgt(65, 85, 20, { fibMin: 18, minPrice: 25, maxPrice: 27 }));
  const k = go(kcalT(450, { fibMin: 18, minPrice: 22 }), "calories", { hp: true, lf: true });
  return a[0].price < 25 && b.length > 0 && !b.approx && b.every(r => r.price >= 25 - 1e-9 && Math.abs(r.price - priceC(W, r)) < 1e-9) && c.length > 0 && c.every(r => r.price >= 25 - 1e-9 && r.price <= 27 + 1e-9) &&
    !k.approx && k.length > 0 && k.every(r => r.price >= 22 - 1e-9) && !Object.prototype.hasOwnProperty.call(T.initTabTargets(T.RESTAURANTS), "compleatwinter");
})(), true);
check("Min. price: Top 30 = vollständige Durchrechnung (Compleat Wolt klein mit Quinoa-Pflicht bzw. inkl. Dips; Makro-, Kalorien-Modus, mit Fibre Min 18 und Preislimit)", (() => {
  const ok = (tt, md, pp, oo) => sameTop(rawTop(W, tt, md, pp, oo), exhaustiveBowl(W, tt, md, pp, oo));
  const kW = x => !T.COMPLEAT_BLOCKED.has(x.ing) && T.bowlRole(x) !== "dip";
  const qO = { cap: 2, maxExtras: 2, capMax: { bunter_bio_quinoa: 2 }, include: ["bunter_bio_quinoa"], keep: kW };
  return ok(tgt(65, 85, 20, { fibMin: 18 }), "macros", {}, { ...qO, minPrice: 20 }) && ok(tgt(40, 50, 15), "macros", {}, { ...qO, minPrice: 18 }) &&
    ok(kcalT(450, { fibMin: 18 }), "calories", { hp: true, lf: true }, { ...qO, minPrice: 17, maxPrice: 21 }) && ok(tgt(35, 45, 12), "macros", {}, { ...oC, minPrice: 16 });
})(), true);
check("Min. price beim Ergänzen in „Build my order“ (Wolt): die ganze Bowl inkl. eigener Auswahl kostet mindestens den Mindestpreis", (() => {
  const r = runB(CR, tgt(65, 85, 20, { minPrice: 24 }), stBuild(CR, { protein_haehnchen_80_g: 1 }));
  return r.length > 0 && r.every(x => qtyOf(x, "protein_haehnchen_80_g") >= 1 && x.price >= 24 - 1e-9 && Math.abs(x.price - sumPrice(W, x)) < 1e-9);
})(), true);
// Compleat (Uber Eats) bekommt dieselben Startwerte (User 02.12.2026: Punkt 3 „Fibre Min 18 g, 8 Extras und Min. price auch für Compleat (Uber Eats)“ — „Ja, 3. aber nicht für die Chili und Curry“)
check("Uber Eats (Default-Tab: 8 Extras, Quinoa base, Fibre Min 18): Standardziele, P60/C40/F20, P40/C50/F15 und 450 kcal (HP + LF) im Zeitbudget, jede der besten 8 mit mindestens 17 g Ballaststoffen und höchstens 8 Extras; bei P60/C40/F20 ohne Grenze unter 18 g", (() => {
  const go = (t, md, pp) => T.runOptimize(CU, t, md || "macros", pp || {}, stU0, new Set(), new Set());
  const rs = [go(tgt(65, 85, 20, { fibMin: 18 })), go(tgt(60, 40, 20, { fibMin: 18 })), go(tgt(40, 50, 15, { fibMin: 18 })), go(kcalT(450, { fibMin: 18 }), "calories", { hp: true, lf: true })];
  return rs.every(r => r.length >= 8 && !r.approx && r.slice(0, 8).every(x => x.nutrition.fibre >= 17 && cntC(x, "extra") <= 8)) && go(tgt(60, 40, 20))[0].nutrition.fibre < 18;
})(), true);
check("Min. price im Uber-Eats-Tab (seit 02.12.2026): Mindestpreis 25 € → jede Bowl ≥ 25 € (Preis = Menüpreise inkl. 3 € Grundpreis), kein approx; ohne Mindestpreis ist die beste Bowl billiger; mit Preislimit 27 € nur dazwischen; Kalorien-Modus mit 22 €", (() => {
  const go = (t, md, pp) => T.runOptimize(CU, t, md || "macros", pp || {}, stU0, new Set(), new Set());
  const a = go(tgt(65, 85, 20, { fibMin: 18 })), b = go(tgt(65, 85, 20, { fibMin: 18, minPrice: 25 })), c = go(tgt(65, 85, 20, { fibMin: 18, minPrice: 25, maxPrice: 27 }));
  const k = go(kcalT(450, { fibMin: 18, minPrice: 22 }), "calories", { hp: true, lf: true });
  return a[0].price < 25 && b.length > 0 && !b.approx && b.every(r => r.price >= 25 - 1e-9 && Math.abs(r.price - priceC(UE, r)) < 1e-9) && c.length > 0 && !c.approx && c.every(r => r.price >= 25 - 1e-9 && r.price <= 27 + 1e-9) &&
    k.length > 0 && !k.approx && k.every(r => r.price >= 22 - 1e-9);
})(), true);
check("Min. price (Uber Eats): Top 30 = vollständige Durchrechnung (halbe Portionen, Dip, Fibre Min 18; Makro- und Kalorien-Modus, mit Preislimit)", (() => {
  const ok = (tt, md, pp, oo) => sameTop(rawTop(UE, tt, md, pp, oo), exhaustiveBowl(UE, tt, md, pp, oo));
  return ok(tgt(80, 100, 20), "macros", {}, { ...oUh, minPrice: 14 }) && ok(kcalT(700), "calories", { hp: true }, { ...oUh, minPrice: 12, maxPrice: 16 }) &&
    ok(tgt(65, 85, 20, { fibMin: 18 }), "macros", {}, { ...oU1, minPrice: 11 }) && ok(tgt(50, 70, 25, { fibMin: 18 }), "macros", {}, { ...oUh, minPrice: 15 });
})(), true);
check("Min. price beim Ergänzen in „Build my order“ (Uber Eats): die ganze Bowl inkl. eigener Auswahl kostet mindestens den Mindestpreis", (() => {
  const id = UE.groups.flatMap(g => g.options).find(o => o.name === "Hühnchen (80g)").id;
  const r = runB(CU, tgt(65, 85, 20, { minPrice: 24 }), stBuild(CU, { [id]: 1 }));
  return r.length > 0 && r.every(x => qtyOf(x, id) >= 1 && x.price >= 24 - 1e-9 && Math.abs(x.price - sumPrice(UE, x)) < 1e-9);
})(), true);

// ── Dean & David (Wolt, Mix Your Own) ──
sect("Compleat Chili & Curry (Compleat-Shop, Cozy Winter Specials; User 01.12.2026)");
// User 01.12.2026: „Baue bei compleat separat die neuen Chili sin carne und Thai lemon Curry ein (separater Tab, nicht beim normalen compleat Build your
// order). Schaue auf Website nach alle Daten zu denen“ — im Compleat-Onlineshop (Abholen & hier essen); seit 02.12.2026 auch bei Uber Eats (13,90 €).
// User 02.12.2026: der Optimizer darf weglassen, was der Shop abwählen lässt (Thai Lemon Curry: Rotkohl, Erbsen, Erdnüsse, Sesam)
{
  const CWB = T.COMPLEATWINTER, CWR = T.RESTO_BY_KEY.compleatwinter;
  const rawW = U.readJSON(__dirname + "/data/compleatwinter-raw.json"), ctlW = U.readJSON(__dirname + "/data/compleatwinter-shop-anzeige.json");
  const crawlW = require("./compleatwinter-crawl.js"), updW = require("./compleatwinter-update.js");
  const G = id => CWB.menu.groups.find(g => g.id === id), VAR = G("gericht").options, STD = VAR.filter(v => !v.removed), XP = G("xprot").options, EXG = G("extras");
  const EXTRA_ALL = [...XP, ...EXG.options];
  const vByName = n => VAR.find(v => v.name === n);
  const ingC = id => T.COMPLEAT.ingredients.find(x => x.id === id);
  const cntX = r => r.parts.filter(pt => pt.opt.group === "xprot" || pt.opt.group === "extras").reduce((s, pt) => s + pt.qty, 0);
  const dishOf = r => r.parts.find(pt => pt.opt.group === "gericht").opt;
  const isThai = r => dishOf(r).dish === "gericht_thai_lemon_curry";
  const stW = patch => { const s = T.defaultRestoState(CWR); return Object.assign(s, patch || {}, { extra: Object.assign({}, s.extra, (patch && patch.extra) || {}), sw: Object.assign({}, s.sw, (patch && patch.sw) || {}) }); };
  const goW = (t, md, pp, st, ex, inc) => CWR.optimize(t, md || "macros", pp || {}, st || stW(), ex || new Set(), CWR, inc || new Set());
  const priceW = r => Math.round(r.parts.reduce((s, pt) => s + pt.opt.price * pt.qty, 0) * 100 + (r.dip ? Math.round(r.dip.price * 100) : 0)) / 100;
  const TOPPINGS = ["rotkohl_geraspelt", "erbsen", "erdnuesse", "schwarzer_sesam"];

  check("Registry: Tab „Compleat Chili & Curry (Shop)“ direkt nach Compleat (Uber Eats), Build-Your-Own, Plattform „Compleat shop“, offizielle Daten (accurate), eigene Ausschluss-/Pflicht-Liste, Extras-Chip 2 von 0–6, Schalter „No dip“ (AN) und „No crunch“ (AUS)", (() => {
    const i = T.RESTAURANTS.indexOf(CWR);
    return !!CWR && T.RESTAURANTS[i - 1].key === "compleatuber" && CWR.kind === "byo" && CWR.platform === "Compleat shop" && CWR.accurate === true && CWR.name === "Compleat Chili & Curry (Shop)" &&
      (CWR.exclusionKey || CWR.key) === "compleatwinter" && CWR.extras.def === 2 && CWR.extras.max === 6 && JSON.stringify(T.defaultRestoState(CWR).sw) === '{"noDip":true,"noCrunch":false}' &&
      T.defaultRestoState(CWR).extra.maxExtras === 2 && CWR.validate().length === 0 && T.validateRegistry(T.RESTAURANTS).length === 0;
  })(), true);
  check("Freundes-Links: in der Freunde-Version (alle außer Compleat (Uber Eats)) dabei, nicht in den Compleat-Links (?view=compleat, ?view=compleat-only)", (() => {
    const keys = v => T.visibleTabs(T.SHARE_VIEWS[v]).restos.map(r => r.key);
    return keys("friends").includes("compleatwinter") && !keys("compleat").includes("compleatwinter") && !keys("compleat-only").includes("compleatwinter");
  })(), true);
  check("Block = Rohdaten: 2 Gerichte (Chili sin Carne, Thai Lemon Curry) je 10,90 €, „Happy Hour“ seit 02.12.2026 08:00–14:00 täglich 9,90 € (vorher 12:00–14:00), Kategorie „Cozy Winter Specials“, Store Frankfurt Nordend; je Gericht drei Bundles, bis auf den Preis identisch (00:00–11:59, 14:01–23:59, Happy Hour); Referenz-Bundle aus „Cozy Winter Specials“", (() => {
    const b = updW.build(rawW);
    return JSON.stringify(b.dishes) === JSON.stringify(CWB.dishes) && JSON.stringify(b.menu) === JSON.stringify(CWB.menu) && JSON.stringify(b.ingredients) === JSON.stringify(CWB.ingredients) && JSON.stringify(b.platforms) === JSON.stringify(CWB.platforms) &&
      b.asOf === CWB.asOf && b.shopCheckedAt === CWB.shopCheckedAt;
  })() && CWB.dishes.map(d => d.name).join("|") === "Chili sin Carne|Thai Lemon Curry" && CWB.dishes.every(d => d.price === 10.9 && d.hhPrice === 9.9 && d.hhName === d.name + ' "Happy Hour"') &&
    JSON.stringify(CWB.happyHour) === '{"from":"08:00","to":"14:00","daily":true}' && CWB.category === "Cozy Winter Specials" && /^Frankfurt Nordend/.test(CWB.store) &&
    rawW.dishes.every(d => d.bundles.length === 3 && d.bundles.map(b => b.hours ? b.hours.map(h => h.from + "–" + h.to)[0] : "-").sort().join(",") === "00:00–11:59,08:00–14:00,14:01–23:59" &&
      d.bundles.find(b => b.uuid === d.bundle).cats.includes("Cozy Winter Specials") && d.bundles.find(b => b.name !== d.name).cats.includes("Happy Hour Deals")), true);
  check("Änderungsbericht des Crawls (02.12.2026, kumuliert in _meta.changes): Kokos Curry 200 → 250 g, Happy Hour 12:00 → 08:00 (beide Gerichte), neue Kategorie „Happy Hour Deals“; Kategorie-Namen aus /catalog/v2/menu", (() => {
    const ch = rawW._meta.changes.filter(c => c.date === "2026-12-02").map(c => c.change);
    return ch.includes("Thai Lemon Curry: „Kokos Curry (200g)“ → „Kokos Curry (250g)“ (200 → 250 g)") && ch.filter(c => /Happy Hour 9,90 € 12:00–14:00 täglich → 9,90 € 08:00–14:00 täglich/.test(c)).length === 2 &&
      ch.some(c => /Happy Hour Deals/.test(c)) && Array.isArray(rawW._meta.lastChanges) && /\/catalog\/v2\/menu/.test(fs.readFileSync(__dirname + "/compleatwinter-crawl.js", "utf8"));
  })(), true);
  check("Standard-Zutaten wie auf der Website: Chili = Basmati Reis (250g) + Chili sin Carne (200g) + Mais (25g) (nicht abwählbar); Thai = Basmati Reis (200g) + Kokos Curry (250g, seit 01.12.2026 12:04; vorher „(200g)“) + Rotkohl geraspelt (25g) + Erbsen (25g) + Erdnüsse (20g) + Schwarzer Sesam (3g) (die vier Toppings im Shop abwählbar)",
    CWB.dishes[0].parts.map(p => p.name + (p.removable ? "*" : "")).join("|") === "Basmati Reis (250g)|Chili sin Carne (200g)|Mais (25g)" && CWB.dishes[0].removeGroup === null &&
    CWB.dishes[1].parts.map(p => p.name + (p.removable ? "*" : "")).join("|") === "Basmati Reis (200g)|Kokos Curry (250g)|Rotkohl geraspelt (25g)*|Erbsen (25g)*|Erdnüsse (20g)*|Schwarzer Sesam (3g)*" &&
    CWB.dishes[1].removeGroup === "Entferne den Haken bei Zutaten, die du nicht möchtest" && CWB.dishes[1].parts.find(p => p.ing === "kokos_curry").amount === 250, true);
  check("Protein-Optionen wie auf der Website: Chili „Keine Proteine“ / Rinderhackbällchen (90g) / Vegane Hackbällchen (80g) +2 € / Doppelt Rinderhackbällchen (200g) / Doppelt Vegane Hackbällchen (200g) +5 €; Thai „Keine Proteine“ / Hühnchen (80g) / Veganes Hühnchen planted.chicken (80g) +2 € / Doppelt Veganes Hühnchen planted.chicken (160g) / Doppelt Hühnchen (200g) +5 € — Preis = 10,90 € + Aufpreis",
    STD.map(v => v.proteinName + ":" + v.price).join("|") === "Keine Proteine:10.9|Rinderhackbällchen (90g):12.9|Vegane Hackbällchen (80g):12.9|Doppelt Rinderhackbällchen (200g):15.9|Doppelt Vegane Hackbällchen (200g):15.9|Keine Proteine:10.9|Hühnchen (80g):12.9|Veganes Hühnchen planted.chicken (80g):12.9|Doppelt Veganes Hühnchen planted.chicken (160g):15.9|Doppelt Hühnchen (200g):15.9" &&
    STD.filter(v => v.proteinIng).map(v => v.proteinIng + ":" + v.proteinGrams).join("|") === "rinderhackbaellchen:90|vegane_hackbaellchen:80|rinderhackbaellchen:200|vegane_hackbaellchen:200|huehnchen:80|veganes_huehnchen_planted_chicken:80|veganes_huehnchen_planted_chicken:160|huehnchen:200", true);
  check("Werte je Variante = Σ (Tracker-Werte je 100 g × Menge laut Name) der enthaltenen Standard-Zutaten + Protein-Option; gleiche Zutaten wie in „Selbst zusammenstellen“ mit denselben Werten je 100 g (Kokos Curry und Chili sin Carne neu)", VAR.every(v => {
    const d = rawW.dishes.find(x => x.id === v.dish), p = d.proteins.find(x => x.name === v.proteinName), off = new Set(v.removed || []);
    const per = id => rawW.ingredients.find(x => x.id === id).per100;
    return T.KEYS.every(k => Math.abs(v[k] - (d.parts.filter(q => !off.has(q.ing)).reduce((s, q) => s + per(q.ing)[k] * q.amount / 100, 0) + (p.ing ? per(p.ing)[k] * p.amount / 100 : 0))) < 0.006);
  }) && ["basmati_reis", "mais", "rotkohl_geraspelt", "erbsen", "erdnuesse", "schwarzer_sesam", "huehnchen", "rinderhackbaellchen"].every(id => JSON.stringify(CWB.ingredients.find(x => x.id === id).per100) === JSON.stringify(ingC(id).per100)) &&
    CWB.ingredients.filter(x => x.kind === "part").map(x => x.id).sort().join() === "chili_sin_carne,kokos_curry", true);
  check("Weglassen (User 02.12.2026): je Protein-Option jede Kombination der im Shop abwählbaren Zutaten als Variante — Chili 5 (nichts abwählbar), Thai 5 × 16 = 80 (Rotkohl, Erbsen, Erdnüsse, Sesam); gleicher Preis, Werte und contains ohne die weggelassenen, Name „… · without Erdnüsse (20g)“, Kurzname „(no Erdnüsse)“, crunchParts = enthaltene Erdnüsse/Sesam", (() => {
    const thai = VAR.filter(v => v.dish === "gericht_thai_lemon_curry"), chili = VAR.filter(v => v.dish === "gericht_chili_sin_carne");
    const subsets = new Set(thai.map(v => v.proteinName + "|" + (v.removed || []).join(",")));
    const a = vByName("Thai Lemon Curry · Keine Proteine · without Erdnüsse (20g)"), s0 = vByName("Thai Lemon Curry · Keine Proteine");
    const all = vByName("Thai Lemon Curry · Doppelt Hühnchen (200g) · without Rotkohl geraspelt (25g), Erbsen (25g), Erdnüsse (20g), Schwarzer Sesam (3g)");
    return VAR.length === 85 && STD.length === 10 && chili.length === 5 && chili.every(v => !v.removed && !v.crunchParts) && thai.length === 80 && subsets.size === 80 &&
      thai.every(v => (v.removed || []).every(id => TOPPINGS.includes(id)) && (v.removed || []).every(id => !v.contains[id])) &&
      VAR.every(v => v.price === STD.find(s => s.dish === v.dish && s.proteinName === v.proteinName).price) &&
      !!a && a.short === "Thai Lemon Curry (no Erdnüsse)" && a.id === "thai_lemon_curry_keine_proteine_ohne_erdnuesse" && !a.contains.erdnuesse && a.contains.schwarzer_sesam === 3 &&
      Math.abs(s0.kcal - a.kcal - 125.4) < 0.01 && Math.abs(s0.fat - a.fat - 10.6) < 0.01 && JSON.stringify(a.crunchParts) === '["schwarzer_sesam"]' && JSON.stringify(s0.crunchParts) === '["erdnuesse","schwarzer_sesam"]' &&
      !!all && !all.crunchParts && Math.abs(all.kcal - 731.5) < 0.01 && Math.abs(all.protein - 61.65) < 0.01 && all.short === "Thai Lemon Curry · Doppelt Hühnchen 200 g (no Rotkohl geraspelt, Erbsen, Erdnüsse, Schwarzer Sesam)";
  })(), true);
  check("Shop-Anzeige (zuletzt 07.12.2026 im Browser abgelesen, sha256-geprüft): je Gericht der Grundzustand und jede Protein-Option, beim Thai jede abgewählte Zutat, beim Chili jedes wählbare Extra (ausverkaufte sind gesperrt — wechselt: am 02.12.2026 Honey Muscle Mustard und Trüffel Light, am 07.12.2026 nur Trüffel Light) = Shop-Rechnung aus den API-Werten (kcal je Option gerundet, kJ = kcal × 4,184, sonst toFixed); alle Extras durchgegangen, Preise der Anzeige = Preis des abgelesenen Bundles", (() => {
    const P = [], shop = id => { const x = rawW.ingredients.find(y => y.id === id); return x.shopPer100 || x.per100; };
    let n = 0;
    for (const [key, name] of [["chili", "Chili sin Carne"], ["thai", "Thai Lemon Curry"]]) {
      const d = rawW.dishes.find(x => x.name === name), c = ctlW[key], base = d.parts.map(q => ({ per100: shop(q.ing), q: q.displayAmount, name: q.name }));
      crawlW.sameShown(c.base, crawlW.shopTotal(base), name, P); n++;
      for (const [pn, , shown] of c.proteins) { const p = d.proteins.find(x => x.name === pn); crawlW.sameShown(shown, crawlW.shopTotal(p.ing ? [...base, { per100: shop(p.ing), q: p.displayAmount }] : base), name + " " + pn, P); n++; }
      for (const [rn, , shown] of c.removals || []) { crawlW.sameShown(shown, crawlW.shopTotal(base.filter(x => x.name !== rn)), name + " ohne " + rn, P); n++; }
      if (!d.bundles.some(b => b.uuid === c.bundle)) P.push(name + ": abgelesenes Bundle unbekannt");
    }
    const chili = rawW.dishes.find(x => x.name === "Chili sin Carne"), base = chili.parts.map(q => ({ per100: shop(q.ing), q: q.displayAmount }));
    for (const [en, , shown] of ctlW.chiliExtras.items) { if (!shown) continue; const x = rawW.extras.find(e => e.name === en); crawlW.sameShown(shown, crawlW.shopTotal([...base, { per100: shop(x.ing), q: x.displayAmount }]), en, P); n++; }
    const locked = ctlW.chiliExtras.items.filter(x => !x[2]);
    return P.length === 0 && ctlW.readAt >= "2026-12-07" && n === rawW._meta.shopControl.readings && n === 2 + ctlW.chili.proteins.length + ctlW.thai.proteins.length + (ctlW.thai.removals || []).length + ctlW.chiliExtras.items.length - locked.length &&
      ctlW.chiliExtras.items.length === rawW.extras.length && locked.length <= 3 && locked.every(x => rawW.extras.some(e => e.name === x[0]));
  })(), true);
  check("Beispiele laut Shop-Anzeige: Chili sin Carne 455 kcal / 12,1 g E / 85,0 g KH / 6,5 g F · + Doppelt Vegane Hackbällchen 763 kcal / 47,5 g E · Thai Lemon Curry (seit 01.12.2026 mit 250 g Kokos Curry) 649 kcal / 23,3 g E / 90,7 g KH / 20,8 g F / 9,44 g Salz (vorher 605 kcal) · + Doppelt Hühnchen 899 kcal / 69,7 g E / 93,9 g KH / 26,2 g F · ohne Erdnüsse 524 kcal / 17,7 g E / 10,2 g F", (() => {
    const near = (v, k, want) => Math.abs(v[k] - want) <= (k === "kcal" ? 1 : 0.06);
    const a = vByName("Chili sin Carne · Keine Proteine"), b = vByName("Chili sin Carne · Doppelt Vegane Hackbällchen (200g)"), c = vByName("Thai Lemon Curry · Keine Proteine"), d = vByName("Thai Lemon Curry · Doppelt Hühnchen (200g)");
    const e = vByName("Thai Lemon Curry · Keine Proteine · without Erdnüsse (20g)");
    return near(a, "kcal", 455) && near(a, "protein", 12.1) && near(a, "carbs", 85) && near(a, "fat", 6.5) && near(b, "kcal", 763) && near(b, "protein", 47.5) &&
      near(c, "kcal", 649) && near(c, "protein", 23.3) && near(c, "carbs", 90.7) && near(c, "fat", 20.8) && Math.abs(c.salt - 9.44) < 0.006 && near(d, "kcal", 899) && near(d, "protein", 69.7) && near(d, "carbs", 93.9) && near(d, "fat", 26.2) &&
      near(e, "kcal", 524) && near(e, "protein", 17.7) && near(e, "carbs", 89.5) && near(e, "fat", 10.2);
  })(), true);
  check("Auffälligkeiten dokumentiert: Ballaststoffe für Chili sin Carne (200g) und Kokos Curry (250g) nicht angegeben → 0; Thai Lemon Curry ≈ 9,4 g Salz ohne Protein (Kokos Curry 7 g); seit 01.12.2026 12:04 heißt das Kokos Curry „(250g)“ wie seine defaultQuantity und die Beschreibung nennt Hühnchen 80 g — beide Abweichungen vom 01.12.2026 sind weg (KNOWN_DEFQ leer)",
    CWB.ingredients.filter(x => x.fibreNotDeclared).map(x => x.id).sort().join() === "chili_sin_carne,kokos_curry" && ["chili_sin_carne", "kokos_curry"].every(id => CWB.ingredients.find(x => x.id === id).per100.fibre === 0) &&
    (an => an.length === 1 && /Thai Lemon Curry \(Standard\)/.test(an[0].name) && /Salz 9\.44 g/.test(an[0].issue) && /Kokos Curry \(250g\) 7 g/.test(an[0].issue))(rawW._meta.anomalies.filter(a => !/\(Wolt-Produktinfo\)$/.test(a.name))) &&
    rawW._meta.notDeclared.length === 2 && rawW._meta.notDeclared.some(n => /^Kokos Curry \(250g\)/.test(n)) && rawW._meta.shellfish.length === 0 && rawW._meta.dislikes.length === 0 &&
    /const KNOWN_DEFQ = \{\};/.test(fs.readFileSync(__dirname + "/compleatwinter-crawl.js", "utf8")) && /Hühnchen - 80g/.test(rawW.dishes[1].description) && /Kokos Curry 250g/.test(rawW.dishes[1].description), true);
  check("Andere Plattformen: Uber Eats und Wolt führen die Gerichte seit 02.12.2026 je 13,90 € (Uber Eats im Browser nachgesehen, Wolt-API; am 01.12.2026 und am 02.12.2026 vormittags bei Wolt noch nicht) — der Shop-Tab rechnet weiter mit den Shop-Preisen und nennt beide Tabs im Hinweis",
    rawW._meta.platforms.wolt.listed === true && rawW._meta.platforms.wolt.since === "2026-12-02" && rawW._meta.platforms.wolt.history.length === 2 && rawW._meta.platforms.wolt.history.every(h => h.listed === false) &&
    JSON.stringify(rawW._meta.platforms.wolt.items) === '[{"name":"Chili Sin Carne","price":13.9},{"name":"Thai Lemon Curry","price":13.9}]' &&
    rawW._meta.platforms.ubereats.listed === true && rawW._meta.platforms.ubereats.since === "2026-12-02" &&
    JSON.stringify(rawW._meta.platforms.ubereats.items) === '[{"name":"Chili sin Carne","price":13.9},{"name":"Thai Lemon Curry","price":13.9}]' && rawW._meta.platforms.ubereats.history[0].listed === false &&
    CWB.platforms.ubereats.since === "2026-12-02" && CWB.platforms.wolt.since === "2026-12-02" && CWB.platforms.wolt.items.length === 2 &&
    /Wolt has both since 02\.12\.2026 for €13\.90 each \(tab “Compleat Chili & Curry \(Wolt\)”\); Uber Eats has both since 02\.12\.2026 for €13\.90 each \(tab “Compleat Chili & Curry \(Uber Eats\)”\) — the prices here are the shop's\./.test(T.CW_NOTE), true);
  check("Extras: alle 51 aus „Wähle deine Extras“ mit Shop-Preis (Hühnchen 3 €, Edamame 1,50 €, Ei 1 €, Guacamole 3,50 €) und Werten wie in den übrigen Compleat-Tabs (Tracker je 100 g × Menge laut Name: Ei 40 g = 62 kcal, Sojasauce typische Werte 11,47 kcal, Pulled Salmon ohne Ballaststoffe); die 6 Haupt-Proteine des Wolt-Tabs in der Gruppe xprot (Rolle base), 16 Dips Rolle dip, 29 übrige Extras Rolle extra (≤ 30 für den Extras-Index)", (() => {
    const o = ing => EXTRA_ALL.find(x => x.ing === ing);
    const main = new Set(T.COMPLEAT.wolt.groups.flatMap(g => g.options.filter(x => T.bowlRole(x) === "protein").map(x => x.ing)));
    return EXTRA_ALL.length === 51 && XP.length === 6 && XP.every(x => main.has(x.ing) && x.role === "base") && EXG.options.filter(x => x.role === "dip").length === 16 && EXG.options.filter(x => x.role === "extra").length === 29 &&
      o("huehnchen").price === 3 && o("edamame").price === 1.5 && o("hart_gekochtes_ei").price === 1 && o("guacamole").price === 3.5 && Math.abs(o("hart_gekochtes_ei").kcal - 62) < 0.01 && o("hart_gekochtes_ei").amount === 40 &&
      Math.abs(o("sojasauce").kcal - 11.47) < 0.01 && o("pulled_salmon").fibre === 0 && EXTRA_ALL.every(x => T.KEYS.every(k => Math.abs(x[k] - ingC(x.ing).per100[k] * x.amount / 100) < 0.006)) &&
      EXTRA_ALL.filter(x => x.soldOut).map(x => x.ing).sort().join() === rawW.extras.filter(x => x.soldOut).map(x => x.ing).sort().join();
  })(), true);
  // Optimizer
  const rD = goW(tgt(65, 85, 20)), r0 = goW(tgt(65, 85, 20), null, null, stW({ extra: { maxExtras: 0 } }));
  check("Standardziele (C85/P65/F20, Defaults): bestes Ergebnis Thai Lemon Curry · Doppelt Hühnchen (200g) ohne Rotkohl, Erbsen und Erdnüsse + Extras Baby Spinat + Avocado = 829 kcal / P 63,7 / C 90,9 / F 20, 18,90 €; jede Bestellung genau ein Gericht, höchstens 2 Extras (Extra-Proteine zählen mit), kein Dip, Preis = Σ", rD.length > 0 && !rD.approx &&
    T.summarizeResult(CWR, rD[0]) === "Thai Lemon Curry · Doppelt Hühnchen 200 g (no Rotkohl geraspelt, Erbsen, Erdnüsse) + Baby Spinat + Avocado" && Math.round(rD[0].nutrition.kcal) === 829 && rD[0].nutrition.protein === 63.7 && rD[0].nutrition.fat === 20 && rD[0].price === 18.9 &&
    rD.every(r => r.parts.filter(pt => pt.opt.group === "gericht").length === 1 && cntX(r) <= 2 && !r.dip && Math.abs(r.price - priceW(r)) < 1e-9), true);
  check("Extras-Chip 0: nur Gericht + Protein-Option — bestes Thai Lemon Curry · Doppelt Hühnchen (200g) ohne Rotkohl und Erdnüsse = 767 kcal / P 63,6 / F 15,6, 15,90 €; Chip 1/3/4/6: nie mehr Extras (inkl. Extra-Proteine) als der Chip",
    r0[0].parts.length === 1 && dishOf(r0[0]).name === "Thai Lemon Curry · Doppelt Hühnchen (200g) · without Rotkohl geraspelt (25g), Erdnüsse (20g)" && Math.round(r0[0].nutrition.kcal) === 767 && r0[0].nutrition.protein === 63.6 && r0[0].price === 15.9 && r0.every(r => cntX(r) === 0) &&
    [1, 3, 4, 6].every(n => [tgt(65, 85, 20), tgt(100, 120, 30), tgt(40, 90, 12)].every(t => goW(t, null, null, stW({ extra: { maxExtras: n } })).every(r => cntX(r) <= n))), true);
  check("Weglassen wirkt: fettarmes Ziel (P50/C80/F12, Chip 0) → Thai Lemon Curry mit Hühnchen ohne Erdnüsse; mit vielen Kohlenhydraten und Fett (P50/C100/F30, Chip 0) bleiben die Toppings drin", (() => {
    const a = goW(tgt(50, 80, 12), null, null, stW({ extra: { maxExtras: 0 } })), b = goW(tgt(50, 100, 30), null, null, stW({ extra: { maxExtras: 0 } }));
    return a.length > 0 && isThai(a[0]) && (dishOf(a[0]).removed || []).includes("erdnuesse") && a[0].nutrition.fat <= 16 && b.length > 0 && b.some(r => isThai(r) && !dishOf(r).removed);
  })(), true);
  check("No dip AUS: höchstens ein Dip; No crunch AN: keine Crunch-Extras (Erdnüsse, Walnüsse, Röstzwiebeln, Sesam, Fall Crunch) und das Thai Lemon Curry ohne seine Erdnüsse und den Sesam (seit 02.12.2026; vorher blieben sie)", (() => {
    const a = goW(tgt(60, 100, 40), null, null, stW({ sw: { noDip: false }, extra: { maxExtras: 3 } })), b = goW(tgt(60, 90, 30), null, null, stW({ sw: { noCrunch: true }, extra: { maxExtras: 3 } }));
    return a.some(r => r.dip) && a.every(r => !r.parts.some(pt => T.bowlRole(pt.opt) === "dip")) && b.length > 0 && b.every(r => !r.parts.some(pt => pt.opt.crunch) && !dishOf(r).crunchParts) &&
      b.some(isThai) && b.filter(isThai).every(r => ["erdnuesse", "schwarzer_sesam"].every(id => dishOf(r).removed.includes(id)));
  })(), true);
  check("Must include: Gericht → nur dieses (zwei Gerichte → conflict); Hühnchen → jede Bestellung mit Hühnchen (Protein-Option oder Extra); Erdnüsse → beim Thai über seine Toppings, beim Chili als Extra; Erdnüsse + No crunch → Thai behält seine Erdnüsse (Pflicht schlägt den Schalter), der Sesam geht; Pflicht-Thai + No crunch → ohne Erdnüsse und Sesam; Pflicht-Extra geht vor (Chip 0 + Hühnchen → Chili nur mit dem Pflicht-Hühnchen); unbekannte Zutat → missing", (() => {
    const a = goW(tgt(65, 85, 20), null, null, null, null, new Set(["gericht_thai_lemon_curry"])), c = goW(tgt(65, 85, 20), null, null, null, null, new Set(["gericht_thai_lemon_curry", "gericht_chili_sin_carne"]));
    const hasIng = (r, id) => dishOf(r).contains[id] > 0 || r.parts.some(pt => pt.opt.ing === id && pt.opt.group !== "gericht");
    const h1 = goW(tgt(65, 85, 20), null, null, null, null, new Set(["huehnchen"])), e = goW(tgt(50, 90, 25), null, null, stW({ extra: { maxExtras: 1 } }), null, new Set(["erdnuesse"]));
    const z = goW(tgt(65, 85, 20), null, null, stW({ extra: { maxExtras: 0 } }), null, new Set(["huehnchen"]));
    const ec = goW(tgt(55, 95, 25), null, null, stW({ sw: { noCrunch: true } }), null, new Set(["erdnuesse"])), tc = goW(tgt(65, 85, 20), null, null, stW({ sw: { noCrunch: true } }), null, new Set(["gericht_thai_lemon_curry"]));
    const ech = goW(tgt(50, 90, 25), null, null, stW({ extra: { maxExtras: 1 } }), null, new Set(["erdnuesse", "gericht_chili_sin_carne"]));
    return a.length > 0 && a.every(isThai) && c.length === 0 && !!c.conflict && h1.length > 0 && h1.every(r => hasIng(r, "huehnchen")) &&
      e.length > 0 && e.every(r => hasIng(r, "erdnuesse")) && ech.length > 0 && ech.every(r => !isThai(r) && r.parts.some(pt => pt.opt.ing === "erdnuesse" && pt.opt.group === "extras")) &&
      e.filter(isThai).every(r => cntX(r) <= 1) && z.length > 0 && z.every(r => cntX(r) <= 1 && hasIng(r, "huehnchen")) && z.some(r => !isThai(r) && cntX(r) === 1) &&
      ec.length > 0 && ec.every(r => hasIng(r, "erdnuesse") && !(dishOf(r).crunchParts || []).includes("schwarzer_sesam")) && ec.some(r => isThai(r) && dishOf(r).contains.erdnuesse === 20) &&
      tc.length > 0 && tc.every(r => isThai(r) && !dishOf(r).crunchParts) &&
      (goW(tgt(65, 85, 20), null, null, null, null, new Set(["kokos_curry"])).missing || []).includes("kokos_curry");
  })(), true);
  check("Exclude: Erdnüsse → Thai Lemon Curry nur ohne seine Erdnüsse (abwählbar; bis 01.12.2026 fiel das Gericht ganz weg) und kein Extra Erdnüsse; Hühnchen → keine Variante und kein Extra mit Hühnchen; Gericht → nur das andere; Preislimit 13 € → keine teurere Bestellung", (() => {
    const a = goW(tgt(65, 85, 20), null, null, null, new Set(["erdnuesse"])), b = goW(tgt(65, 85, 20), null, null, null, new Set(["huehnchen"])), c = goW(tgt(65, 85, 20), null, null, null, new Set(["gericht_chili_sin_carne"]));
    const p = goW(tgt(65, 85, 20, { maxPrice: 13 }));
    return a.length > 0 && a.some(isThai) && a.every(r => !dishOf(r).contains.erdnuesse && !r.parts.some(pt => pt.opt.ing === "erdnuesse" && pt.opt.group !== "gericht")) &&
      b.length > 0 && b.every(r => !dishOf(r).contains.huehnchen && !r.parts.some(pt => pt.opt.ing === "huehnchen")) &&
      c.length > 0 && c.every(isThai) && p.length > 0 && p.every(r => r.price <= 13 + 1e-9) && rD.some(r => r.price > 13);
  })(), true);
  // gleichwertige Anordnungen (unabhängig von index.html nachgerechnet): je Variante die Extras, mit denen dieselbe Bestellung (Gericht, Gramm je Zutat)
  // als andere Variante günstiger oder gleich teuer und mit weniger Extras ginge — (a) weggelassene Zutat + dieselbe Zutat in derselben Menge als Extra,
  // (b) „Keine Proteine“ + Extra-Protein = einfache Protein-Option, (c) Protein-Option + dasselbe Protein als Extra = Option mit der Summe der Gramm,
  // (d) Option A + Extra B = Option B + Extra A: die teurere, bei gleichem Preis die mit der später gelisteten Option
  const redOf = v => {
    const s = new Set(), d = CWB.dishes.find(x => x.id === v.dish), rem = (v.removed || []).join();
    const find = (prot, g, r) => VAR.find(w => w.dish === v.dish && (w.proteinIng || null) === prot && (w.proteinGrams || 0) === g && (w.removed || []).join() === r);
    for (const id of v.removed || []) {
      const x = EXTRA_ALL.find(e => e.ing === id), q = d.parts.find(y => y.ing === id);
      if (x && q && x.amount === q.amount && find(v.proteinIng || null, v.proteinGrams || 0, (v.removed || []).filter(r => r !== id).join())) s.add(id); // gleicher Gericht-Preis
    }
    for (const x of XP) {
      if (!v.proteinIng || v.proteinIng === x.ing) { const w = find(x.ing, (v.proteinGrams || 0) + x.amount, rem); if (w && w.price <= v.price + x.price + 1e-9) s.add(x.ing); continue; }
      const y = XP.find(e => e.ing === v.proteinIng), w = find(x.ing, x.amount, rem);
      if (y && w && y.amount === v.proteinGrams && (w.price + y.price < v.price + x.price - 1e-9 || (Math.abs(w.price + y.price - v.price - x.price) < 1e-9 && VAR.indexOf(w) < VAR.indexOf(v)))) s.add(x.ing);
    }
    return s;
  };
  check("Gleichwertige Anordnungen gibt es nur einmal (User 02.12.2026): Thai ohne Erdnüsse + Extra Erdnüsse (20 g, 1 €) = Thai mit seinen Erdnüssen (gratis), ebenso Sesam (3 g); „Keine Proteine“ + Extra Hühnchen (80g, 3 €) = Option „Hühnchen (80g)“ (+2 €), beim Chili Rinderhack (90g) und Vegane Hackbällchen (80g); Veganes Hühnchen (80g) + Extra Veganes Hühnchen = „Doppelt … (160g)“ (gleicher Preis, ohne Extra-Platz); Veganes Hühnchen (80g) + Extra Hühnchen = Hühnchen (80g) + Extra Veganes Hühnchen (gleicher Preis → die früher gelistete Option), Chili Vegane Hackbällchen + Extra Rinderhack = Rinderhack + Extra Vegane Hackbällchen — in keinem Ergebnis (auch mit Pflicht-Erdnüssen/-Hühnchen); Rotkohl und Erbsen (Extra 50 g ≠ 25 g im Gericht) bleiben erlaubt; die App setzt genau diese Extras als noWith; keine zwei Ergebnisse mit demselben Inhalt", (() => {
    const red = v => redOf(v);
    const thaiK = vByName("Thai Lemon Curry · Keine Proteine"), thaiE = vByName("Thai Lemon Curry · Doppelt Hühnchen (200g) · without Erdnüsse (20g), Schwarzer Sesam (3g)");
    const runs = [goW(tgt(40, 86, 21), null, null, stW({ extra: { maxExtras: 1 } })), goW(tgt(45, 95, 25), null, null, stW({ extra: { maxExtras: 2 } }), null, new Set(["erdnuesse"])),
      goW(tgt(70, 90, 22), null, null, stW({ extra: { maxExtras: 2 } }), null, new Set(["huehnchen"])), goW(tgt(60, 110, 30), null, null, stW({ extra: { maxExtras: 4 } })), rD, r0,
      goW(tgt(110, 100, 25), null, null, stW({ extra: { maxExtras: 3 } })), goW(tgt(95, 110, 30), null, null, stW({ extra: { maxExtras: 2 } }), null, new Set(["gericht_chili_sin_carne"]))];
    const bad = x => { const d = dishOf(x), s = red(d); return x.parts.some(pt => (pt.opt.group === "xprot" || pt.opt.group === "extras") && s.has(pt.opt.ing)); };
    const app = new Map(T.CW_VARIANTS.map(v => [v.id, [...(v.noWith || [])].sort().join()]));
    return [...red(thaiK)].sort().join() === "huehnchen,veganes_huehnchen_planted_chicken" && [...red(thaiE)].sort().join() === "erdnuesse,schwarzer_sesam" &&
      [...red(vByName("Chili sin Carne · Keine Proteine"))].sort().join() === "rinderhackbaellchen,vegane_hackbaellchen" && red(vByName("Thai Lemon Curry · Keine Proteine · without Rotkohl geraspelt (25g), Erbsen (25g)")).size === 2 &&
      [...red(vByName("Thai Lemon Curry · Veganes Hühnchen planted.chicken (80g)"))].sort().join() === "huehnchen,veganes_huehnchen_planted_chicken" && red(vByName("Thai Lemon Curry · Hühnchen (80g)")).size === 0 &&
      [...red(vByName("Chili sin Carne · Vegane Hackbällchen (80g)"))].join() === "rinderhackbaellchen" && red(vByName("Chili sin Carne · Rinderhackbällchen (90g)")).size === 0 &&
      VAR.every(v => app.get(v.id) === [...red(v)].sort().join()) && T.CW_VARIANTS.filter(v => v.noWith).length === 70 && VAR.every(v => !v.noWith) &&
      runs.every(r => r.length > 0 && !r.some(bad) && new Set(r.map(T.compleatWinterSameKey)).size === r.length) &&
      runs[0].some(x => isThai(x) && dishOf(x).proteinName === "Hühnchen (80g)") && runs[1].some(x => isThai(x) && dishOf(x).contains.erdnuesse === 20) && runs[2].every(x => dishOf(x).contains.huehnchen || x.parts.some(pt => pt.opt.ing === "huehnchen"));
  })(), true);
  // Vollständige Durchrechnung des Modells (unabhängig von der Aufteilung in Menüs je Anzahl Extra-Proteine): ein Gericht (Variante, auch mit weggelassenen
  // Zutaten; „No crunch“ nur ohne enthaltene abwählbare Crunch-Zutat, außer sie ist Pflicht), Pflicht-Zutaten (enthalten oder als Extra), freie Extras
  // (Haupt-Proteine + übrige, nur mit Wirkung auf den Score) bis Chip − Pflicht-Extras, höchstens ein Dip — ohne die gleichwertigen, aber teureren
  // Anordnungen (redOf: diese Extras nicht zur Variante; verlangt eine Pflicht-Zutat so ein Extra, deckt die günstigere Variante die Bestellung ab)
  const exhaustiveCW = (t, mode, p, o) => {
    const KIND = Object.fromEntries(CWB.ingredients.map(x => [x.id, x.kind])), ex = o.ex || new Set(), inc = new Set([...(o.inc || [])].filter(id => !ex.has(id)));
    const vec = x => T.KEYS.map(k => x[k] || 0), cents = x => Math.round(x.price * 100);
    let sd = 7;
    const rr = () => (sd = (sd * 16807) % 2147483647) / 2147483647;
    const matters = T.KEYS.map((_, k) => { for (let i = 0; i < 40; i++) { const n = T.KEYS.map(() => rr() * 300 + 1); const n2 = n.slice(); n2[k] += 0.5 + rr() * 40; if (Math.abs(T.scoreVec(n2, t, mode, p) - T.scoreVec(n, t, mode, p)) > 1e-12) return true; } return false; });
    const pass = x => inc.has(x.ing) || (!(o.noDip && x.role === "dip") && !(o.noCrunch && x.crunch));
    const dishPick = [...inc].find(id => KIND[id] === "dish"), ingPicks = [...inc].filter(id => KIND[id] === "extra");
    const budget = o.maxPrice == null ? Infinity : Math.round(o.maxPrice * 100);
    const top = [];
    let thr = Infinity;
    for (const v of VAR) {
      if (ex.has(v.ing) || Object.keys(v.contains).some(id => ex.has(id)) || (dishPick && v.ing !== dishPick)) continue;
      if (o.noCrunch && (v.crunchParts || []).some(id => !inc.has(id))) continue;
      const forced = ingPicks.filter(id => !v.contains[id]).map(id => EXTRA_ALL.find(x => x.ing === id)), red = redOf(v);
      if (forced.some(x => red.has(x.ing))) continue;
      const fDip = forced.filter(x => x.role === "dip"), fNon = forced.filter(x => x.role !== "dip");
      if (fDip.length > 1) continue;
      const free = Math.max(0, o.chip - fNon.length);
      const pool = EXTRA_ALL.filter(x => x.role !== "dip" && !ex.has(x.ing) && !red.has(x.ing) && !forced.includes(x) && pass(x) && vec(x).some((val, k) => val > 0 && matters[k]));
      const dips = fDip.length ? fDip : [null, ...EXTRA_ALL.filter(x => x.role === "dip" && !ex.has(x.ing) && pass(x))];
      const base = vec(v);
      let bp = cents(v);
      for (const x of fNon) { const w = vec(x); for (let k = 0; k < 8; k++) base[k] += w[k]; bp += cents(x); }
      const rec = (i, n, pr, left) => {
        for (const d of dips) {
          const pc = pr + (d ? cents(d) : 0);
          if (pc > budget) continue;
          const tot = d ? n.map((y, k) => y + vec(d)[k]) : n, sc = T.scoreVec(tot, t, mode, p);
          if (sc >= thr) continue;
          let j = top.length; top.push(sc); while (j > 0 && top[j - 1] > sc) { top[j] = top[j - 1]; j--; } top[j] = sc;
          if (top.length > 30) top.pop();
          if (top.length === 30) thr = top[29];
        }
        if (!left) return;
        for (let j = i; j < pool.length; j++) { const w = vec(pool[j]); rec(j + 1, n.map((y, k) => y + w[k]), pr + cents(pool[j]), left - 1); }
      };
      rec(0, base, bp, free);
    }
    return top;
  };
  const rawW2 = (t, mode, p, o) => {
    const ex = o.ex || new Set(), inc = new Set([...(o.inc || [])].filter(id => !ex.has(id)));
    const keep = T.compleatWinterKeep(T.switchPass(CWR, stW({ sw: { noDip: !!o.noDip, noCrunch: !!o.noCrunch } })), ex, inc);
    return T.variantMenuCombos(T.compleatWinterMenus(ex, inc, o.chip), t, mode, p, { cap: 1, maxExtras: o.chip, maxPrice: o.maxPrice, keep, raw: true, maxMs: Infinity }, T.compleatWinterSameKey).map(r => r.rawScore);
  };
  const casesW = [
    [tgt(65, 85, 20), "macros", {}, { chip: 2, noDip: true }], [tgt(40, 90, 12), "macros", {}, { chip: 2, noDip: true }], [tgt(100, 120, 30), "macros", {}, { chip: 3, noDip: true }],
    [kcalT(450), "calories", { hp: true, lf: true }, { chip: 2, noDip: true }], [kcalT(800), "calories", { hp: true }, { chip: 2, noDip: true, noCrunch: true }],
    [tgt(60, 95, 25), "macros", {}, { chip: 2, noDip: true, maxPrice: 16 }], [tgt(55, 100, 30), "macros", {}, { chip: 2, noDip: false }],
    [tgt(70, 90, 22), "macros", {}, { chip: 2, noDip: true, inc: ["huehnchen"] }], [tgt(70, 90, 22), "macros", {}, { chip: 2, noDip: true, inc: ["erdnuesse", "edamame"] }],
    [tgt(70, 90, 22), "macros", {}, { chip: 1, noDip: true, inc: ["huehnchen", "edamame"] }], [tgt(60, 100, 30), "macros", {}, { chip: 2, noDip: true, inc: ["curvy_curry"] }],
    [tgt(65, 85, 20), "macros", {}, { chip: 2, noDip: true, ex: new Set(["vegane_hackbaellchen", "gericht_thai_lemon_curry"]) }],
    [tgt(50, 80, 12), "macros", {}, { chip: 1, noDip: true }], [tgt(55, 95, 25), "macros", {}, { chip: 2, noDip: true, noCrunch: true, inc: ["erdnuesse"] }],
    [tgt(65, 85, 20), "macros", {}, { chip: 2, noDip: true, ex: new Set(["erdnuesse", "rotkohl_geraspelt"]) }], [tgt(60, 90, 18), "macros", {}, { chip: 0, noDip: true, noCrunch: true, inc: ["gericht_thai_lemon_curry"] }],
  ];
  check("Top 30 = vollständige Durchrechnung (" + casesW.length + " Fälle: Makro- und Kalorien-Modus, Chip 0–3, Preislimit, Dips, Pflicht-Zutaten enthalten/als Extra/Dip, Pflicht über dem Chip, Ausschlüsse, weggelassene Toppings mit „No crunch“, Pflicht-Erdnüssen und ausgeschlossenen Toppings) — die Aufteilung in Menüs je Anzahl Extra-Proteine ist exakt",
    casesW.filter(([t, md, pp, oo]) => sameTop(rawW2(t, md, pp, oo), exhaustiveCW(t, md, pp, oo))).length, casesW.length);
  check("Order Guide (Compleat-Shop): Gericht mit Kategorie, Preis und Happy Hour → „Wähle deine Proteine …“ mit Aufpreis → „Wähle deine Extras“ mit Menge (oder none) → beim Thai „Entferne den Haken …“: „untick …“ für die weggelassenen Zutaten bzw. „leave all ticked (…)“", (() => {
    const chiliR = goW(tgt(65, 85, 20), null, null, null, null, new Set(["gericht_chili_sin_carne"]))[0], thai = r0[0];
    const a = T.orderStepsFor(CWR, chiliR), b = T.orderStepsFor(CWR, thai);
    const one = n => T.orderStepsFor(CWR, { parts: [{ opt: vByName(n), qty: 1 }], dip: null });
    const s = one("Thai Lemon Curry · Keine Proteine"), all = one("Thai Lemon Curry · Keine Proteine · without Rotkohl geraspelt (25g), Erbsen (25g), Erdnüsse (20g), Schwarzer Sesam (3g)");
    return a[0].l === "Item" && a[0].v === "Chili sin Carne (Cozy Winter Specials) — €10.90; 08:00–14:00 daily as “Chili sin Carne \"Happy Hour\"” €9.90" &&
      a[1].l === "Wähle deine Proteine - Unsere Empfehlung: Rinderhackbällchen" && a[1].v === "Vegane Hackbällchen (80g) (+€2.00)" && a[2].l === "Wähle deine Extras" && a[2].v === "1× Veganes Hühnchen planted.chicken (80g) · 1× Hühnchen (80g)" && a.length === 3 &&
      b[1].v === "Doppelt Hühnchen (200g) (+€5.00)" && b[2].v === "none" && b[3].l === "Entferne den Haken bei Zutaten, die du nicht möchtest" &&
      b[3].v === "untick Rotkohl geraspelt (25g), Erdnüsse (20g) · keep Erbsen (25g), Schwarzer Sesam (3g) ticked — the values are without the unticked ones" &&
      s[3].v === "leave all ticked (Rotkohl geraspelt (25g), Erbsen (25g), Erdnüsse (20g), Schwarzer Sesam (3g)) — they're counted" &&
      all[3].v === "untick Rotkohl geraspelt (25g), Erbsen (25g), Erdnüsse (20g), Schwarzer Sesam (3g) — the values are without the unticked ones";
  })(), true);
  check("Karte/Panel: Titel „Gericht · Protein (no …) + Extras“, Unterzeile „protein +€5.00 · 2 extras · no dip“; Panel mit „In the dish: …“ (nur was drin ist), „left out (untick in the shop): …“ und Total price", (() => {
    global.__h = (type, props, ...children) => ({ type, props: props || {}, children });
    const card = CWR.renderCard(rD[0], { selected: false, onSelect: () => {} }), panel = CWR.renderPanel(rD[0], { R: CWR, inc: new Set() });
    global.__h = null;
    const txt = n => { if (n == null || typeof n !== "object") return n == null ? "" : String(n); if (Array.isArray(n)) return n.map(txt).join(" "); return txt(n.children); };
    return card.props.title === "Thai Lemon Curry · Doppelt Hühnchen 200 g (no Rotkohl geraspelt, Erbsen, Erdnüsse) + Baby Spinat + Avocado" && card.props.sub === "protein +€5.00 · 2 extras · no dip" &&
      txt(panel).includes("In the dish: Basmati Reis (200g) · Kokos Curry (250g) · Schwarzer Sesam (3g) + Doppelt Hühnchen (200g) · left out (untick in the shop): Rotkohl geraspelt (25g), Erbsen (25g), Erdnüsse (20g)") &&
      /Total price/.test(txt(panel)) && /Compleat shop menu prices, no fees/.test(txt(panel));
  })(), true);
  check("Hinweis der Config-Karte: Abholung im Shop, Uber Eats seit 02.12.2026 je 13,90 € mit eigenem Tab (Preise hier = Shop), Preise und Happy Hour 08:00–14:00, Protein-Aufpreise, abwählbare Zutaten dürfen weg, Ballaststoffe nicht angegeben, Salz, gerade ausverkaufte Extras", (() => {
    const n = T.CW_NOTE;
    return /— pickup or eat in: Chili sin Carne and Thai Lemon Curry, €10\.90 each \(08:00–14:00 daily as “Happy Hour” for €9\.90, same values\)\./.test(n) &&
      /Uber Eats has both since 02\.12\.2026 for €13\.90 each \(tab “Compleat Chili & Curry \(Uber Eats\)”\) — the prices here are the shop's\./.test(n) && !/Not on Wolt or Uber Eats/.test(n) && /single \+€2\.00 or double \+€5\.00/.test(n) &&
      /what the shop lets you untick may be left out \(Thai Lemon Curry: Rotkohl geraspelt, Erbsen, Erdnüsse, Schwarzer Sesam — the order guide says what to untick\)/.test(n) &&
      /fibre isn't declared for the chili and the coconut curry/.test(n) && /the Thai Lemon Curry has about 9 g salt/.test(n) &&
      (() => { const so = rawW.extras.filter(x => x.soldOut); return so.length ? new RegExp("Sold out in the shop on " + T.deDate(rawW._meta.fetchedAt).replace(/\./g, "\\.") + ": ").test(n) && so.every(x => n.includes(x.name.replace(/\s*\(\d+(?:[.,]\d+)?\s*(?:g|ml)\)/i, ""))) : !/Sold out in the shop/.test(n); })() &&
      /leaves the peanuts and sesame off the Thai Lemon Curry/.test(T.CW_SWITCHES.find(s => s.id === "noCrunch").hint);
  })(), true);
  check("Listen und Suche: Exclude/Must include = 2 Gerichte (Rolle dish) + 51 Extras (Dips Rolle dip); Such-Index mit den 10 Varianten wie geliefert („Thai Lemon Curry · Doppelt Hühnchen (200g)“, ohne die mit weggelassenen Zutaten); in „All restaurants“ mit einem Treffer", (() => {
    const inc = T.includablesFor(CWR), exc = T.excludablesFor(CWR);
    const all = T.optimizeAll(tgt(65, 85, 20), "macros", {}, 5, false, T.RESTAURANTS);
    return inc.length === 53 && exc.length === 53 && inc.filter(x => x.role === "dish").length === 2 && inc.filter(x => x.role === "dip").length === 16 && CWR.searchEntries().length === 10 && CWR.searchEntries().every(o => !o.removed) &&
      T.searchItems("Thai Lemon Curry Doppelt Hühnchen").some(x => x.name === "Thai Lemon Curry · Doppelt Hühnchen (200g)") && !T.searchItems("Thai Lemon Curry without").length && all.filter(r => r._resto === "compleatwinter").length === 1;
  })(), true);
  check("Laufzeit (Node): Standard, Chip 6, Kalorien-Modus, fettarmes Ziel und Chip 6 mit Dips im Zeitbudget (kein approx)", [goW(tgt(65, 85, 20)), goW(tgt(65, 85, 20), null, null, stW({ extra: { maxExtras: 6 } })), goW(kcalT(450), "calories", { hp: true, lf: true }), goW(tgt(50, 80, 12)), goW(tgt(110, 150, 40), null, null, stW({ extra: { maxExtras: 6 }, sw: { noDip: false } }))].every(r => r.length > 0 && !r.approx), true);

  // ── Uber-Eats-Tab (User 02.12.2026: „Ja, 3. aber nicht für die Chili und Curry“ — Punkt 1: eigener Tab mit 13,90 € und der Bestellanleitung von Uber Eats) ──
  const CUR = T.RESTO_BY_KEY.compleatwinteruber, UEB = CWB.ubereats, ueRaw = rawW.ubereats, capWU = U.readJSON(__dirname + "/data/compleatwinter-ubereats.json");
  const capMod = require("./compleatwinter-ubereats-capture.js");
  const UG2 = id => UEB.menu.groups.find(g => g.id === id), UVAR = UG2("gericht").options, UXP = UG2("xprot").options, UEX = UG2("extras").options, UEXTRA = [...UXP, ...UEX];
  const uByName = n => UVAR.find(v => v.name === n);
  const stU2 = patch => { const s0 = T.defaultRestoState(CUR); return Object.assign(s0, patch || {}, { extra: Object.assign({}, s0.extra, (patch && patch.extra) || {}), sw: Object.assign({}, s0.sw, (patch && patch.sw) || {}) }); };
  const goU = (t, md, pp, st, ex, inc) => CUR.optimize(t, md || "macros", pp || {}, st || stU2(), ex || new Set(), CUR, inc || new Set());
  const isChili = r => dishOf(r).dish === "gericht_chili_sin_carne";
  const CW_UE_V = id => T.CW_UE.VARIANTS.find(v => v.id === id);
  check("Uber Eats: Tab „Compleat Chili & Curry (Uber Eats)“ nach dem Shop- und dem Wolt-Tab — Build-Your-Own, Plattform Uber Eats, offizielle Daten, dieselbe Ausschluss-/Pflicht-Liste (compleatwinter), Extras-Chip 2 von 0–6, Schalter „No dip“ (AN), „No crunch“ (AUS), „Exclude unavailable ingredients“ (AN); keine eigenen Startwerte für Fibre/Min. price (User: „nicht für die Chili und Curry“); nicht in den Freundes-Links", (() => {
    const i = T.RESTAURANTS.indexOf(CUR), keys = v => T.visibleTabs(T.SHARE_VIEWS[v]).restos.map(r => r.key);
    return !!CUR && T.RESTAURANTS[i - 1].key === "compleatwinterwolt" && T.RESTAURANTS[i - 2].key === "compleatwinter" && CUR.kind === "byo" && CUR.platform === "Uber Eats" && CUR.accurate === true && CUR.exclusionKey === "compleatwinter" && CUR.menu === UEB.menu &&
      CUR.extras.def === 2 && CUR.extras.max === 6 && JSON.stringify(T.defaultRestoState(CUR).sw) === '{"noDip":true,"noCrunch":false,"noUnavailable":true}' && T.defaultRestoState(CUR).extra.maxExtras === 2 &&
      !CUR.targetDefaults && T.tabTargetsHint(CUR) === "" && CUR.validate().length === 0 && T.validateRegistry(T.RESTAURANTS).length === 0 &&
      ["friends", "compleat", "compleat-only"].every(v => !keys(v).includes("compleatwinteruber")) && keys("friends").includes("compleatwinter");
  })(), true);
  check("Uber Eats: Erfassung der beiden Produktseiten (zuletzt 07.12.2026, sha256 des kanonischen JSON im Browser und lokal verglichen) — Chili sin Carne und Thai Lemon Curry je 13,90 €, Abschnitt „Cozy Winter Specials“; die Prüfsumme in _source passt zum Inhalt; Erfassungs-Tag = Block", (() => {
    const sha = (capWU._source.match(/([0-9a-f]{64})/) || [])[1], got = require("crypto").createHash("sha256").update(capMod.canonical({ dishes: capWU.dishes }), "utf8").digest("hex");
    return !!sha && sha === got && capWU.dishes.map(d => d.item.title + ":" + d.item.price).join() === "Chili sin Carne:1390,Thai Lemon Curry:1390" && capWU.dishes.every(d => /43b521d0-a77f-5dd2-9577-a8ff8f98ea72/.test(d.pageUrl) && d.capturedAt >= "2026-12-07") &&
      ueRaw.section === "Cozy Winter Specials" && UEB.section === "Cozy Winter Specials" && UEB.capturedAt === capWU.dishes[0].capturedAt.slice(0, 10) && capMod.canonical({ b: [1, { d: 2, c: "x" }], a: null }) === '{"a":null,"b":[1,{"c":"x","d":2}]}';
  })(), true);
  check("Uber Eats: Block = compleatwinter-update.js(raw).ubereats; Rohdaten aus der Erfassung: Gruppen in Fenster-Reihenfolge (Chili: Proteine → Extras → „Entferne den Haken …“; Thai: Base → Proteine → Extras → „Entferne den Haken …“), „Bock auf unsere Seasonals?“ übersprungen; Protein-Optionen und Aufpreise wie im Shop", (() => {
    const b = updW.build(rawW).ubereats, [c, t] = ueRaw.dishes;
    return JSON.stringify(b) === JSON.stringify(UEB) && c.steps.join() === "protein,extras,remove" && t.steps.join() === "base,protein,extras,remove" &&
      ueRaw.skippedGroups.length === 2 && ueRaw.skippedGroups.every(x => /Bock auf unsere Seasonals\?/.test(x)) &&
      ueRaw.dishes.every(d => d.proteins.map(p => p.name + ":" + p.price).join() === rawW.dishes.find(x => x.id === d.id).proteins.map(p => p.name + ":" + p.price).join()) &&
      UEB.dishes.every(d => d.price === 13.9 && !d.hhName) && UEB.dishes[0].proteinGroup === "Wähle deine Proteine - Unsere Empfehlung: Rinderhackbällchen" && UEB.dishes[1].baseGroup === "Base";
  })(), true);
  check("Uber Eats: abwählbar, was Uber Eats abwählen lässt — Thai wie im Shop (Rotkohl, Erbsen, Erdnüsse, Sesam; Base Basmati + Kokos Curry fest), beim Chili sin Carne Basmati Reis (250g) und Mais (25g); das Chili selbst lässt Uber Eats auch abwählen, der Tab nicht (UE_KEEP, User 02.12.2026) → Chili 5 × 4 = 20, Thai 5 × 16 = 80 Varianten, keine ohne Chili", (() => {
    const c = UEB.dishes[0], t = UEB.dishes[1];
    return c.parts.map(p => p.name + (p.removable ? "*" : p.keep ? "!" : "")).join("|") === "Basmati Reis (250g)*|Chili sin Carne (200g)!|Mais (25g)*" &&
      t.parts.map(p => p.name + ":" + p.group + (p.removable ? "*" : "")).join("|") === "Basmati Reis (200g):base|Kokos Curry (250g):base|Rotkohl geraspelt (25g):remove*|Erbsen (25g):remove*|Erdnüsse (20g):remove*|Schwarzer Sesam (3g):remove*" &&
      UVAR.length === 100 && UVAR.filter(v => v.dish === "gericht_chili_sin_carne").length === 20 && UVAR.filter(v => v.dish === "gericht_thai_lemon_curry").length === 80 &&
      UVAR.every(v => v.contains.chili_sin_carne === 200 || v.dish !== "gericht_chili_sin_carne") && UVAR.every(v => v.contains.kokos_curry === 250 || v.dish !== "gericht_thai_lemon_curry") &&
      /const UE_KEEP = \{ "Chili sin Carne": \["Chili sin Carne \(200g\)"\] \};/.test(fs.readFileSync(__dirname + "/compleatwinter-crawl.js", "utf8"));
  })(), true);
  check("Uber Eats: Werte je Variante wie im Shop-Tab (gleiche Zutaten, gleiche Mengen), Preis 13,90 € + Aufpreis (+2 € / +5 €) — also 3 € mehr als im Shop; ohne Basmati 330 kcal weniger (Chili sin Carne · Doppelt Vegane Hackbällchen ohne Basmati Reis = 433 kcal / 40,0 g E / 29,0 g KH / 14,7 g F, 18,90 €)", (() => {
    const shop = new Map(VAR.map(v => [v.id, v]));
    const both = UVAR.filter(v => shop.has(v.id)), a = uByName("Chili sin Carne · Doppelt Vegane Hackbällchen (200g)"), b = uByName("Chili sin Carne · Doppelt Vegane Hackbällchen (200g) · without Basmati Reis (250g)");
    return both.length === 85 && both.every(v => T.KEYS.every(k => v[k] === shop.get(v.id)[k]) && Math.abs(v.price - shop.get(v.id).price - 3) < 1e-9) &&
      UVAR.every(v => Math.abs(v.price - 13.9 - v.proteinPrice) < 1e-9 && [0, 2, 5].includes(v.proteinPrice)) && Math.abs(a.kcal - b.kcal - 330) < 1e-6 &&
      Math.round(b.kcal) === 433 && Math.abs(b.protein - 40.03) < 0.006 && Math.abs(b.carbs - 28.95) < 0.006 && Math.abs(b.fat - 14.7) < 0.006 && b.price === 18.9;
  })(), true);
  check("Uber Eats: Extras — alle 51 Extras des Shops im Tab: was Uber Eats listet, mit Uber-Eats-Preisen (= Shop-Preise, keine Abweichung); was Uber Eats ausblendet (im Shop ausverkauft, wechselt — am 02.12.2026 Trüffel Light und Honey Muscle Mustard, am 07.12.2026 nur Trüffel Light), bleibt mit Shop-Preis und Werten, markiert notListed (Datum bis zur Erfassung, User 03.11.2026); Hart gekochtes Ei mit 50 g laut kcal-Angabe „adds 78 Cal.“ (Name 40 g, nameAmount) — im Shop-Tab 40 g", (() => {
    const o = ing => UEXTRA.find(x => x.ing === ing), sh = ing => EXTRA_ALL.find(x => x.ing === ing);
    const capEx = capWU.dishes.map(d => d.groups.find(g => g.title === "Wähle deine Extras").options.map(x => x.title)), day = capWU.dishes[0].capturedAt.slice(0, 10);
    const nl = UEXTRA.filter(x => x.notListed), on = UEXTRA.filter(x => !x.notListed);
    return UEXTRA.length === 51 && UXP.length === 6 && capEx[0].join() === capEx[1].join() && on.length === capEx[0].length && on.every(x => capEx[0].includes(x.name)) &&
      nl.every(x => !capEx[0].includes(x.name) && /^2026-\d\d-\d\d$/.test(x.notListed) && x.notListed <= day) &&
      ueRaw.priceDiffs.length === 0 && UEXTRA.every(x => Math.abs(x.price - sh(x.ing).price) < 1e-9) && o("hart_gekochtes_ei").amount === 50 && o("hart_gekochtes_ei").nameAmount === 40 && Math.abs(o("hart_gekochtes_ei").kcal - 77.5) < 0.01 &&
      sh("hart_gekochtes_ei").amount === 40 && UEXTRA.filter(x => x.ing !== "hart_gekochtes_ei").every(x => T.KEYS.every(k => x[k] === sh(x.ing)[k])) && !UEXTRA.some(x => x.soldOut);
  })(), true);
  check("Uber Eats: kcal-Angaben („adds N Cal.“) jeder Option = Shop-Werte × Menge (Rundung toleriert) — einzige Abweichung Granatapfelkerne (15g) mit 15 statt 11,1 kcal (= der Anzeige-Fehler des Shops mit 20 g); das Ei passt nur mit 50 g", (() => {
    const kc = st => Number((String(st).match(/adds (\d+) Cal\./) || [])[1]);
    const shopV = id => { const x = rawW.ingredients.find(y => y.id === id); return x.shopPer100 || x.per100; };
    const bad = [];
    for (const d of capWU.dishes) for (const g of d.groups) {
      if (/^Bock/.test(g.title)) continue;
      for (const op of g.options) {
        const dish = rawW.dishes.find(x => x.name === d.item.title), part = dish.parts.find(p => p.name === op.title), prot = dish.proteins.find(p => p.name === op.title), ex = rawW.extras.find(e => e.name === op.title);
        const want = part ? shopV(part.ing).kcal * part.amount / 100 : prot ? (prot.ing ? shopV(prot.ing).kcal * prot.amount / 100 : 0) : ex ? shopV(ex.ing).kcal * (op.title === "Hart gekochtes Ei (40g)" ? 50 : ex.amount) / 100 : NaN;
        if (!(Math.abs(kc(op.subtitle) - want) < 1)) bad.push(op.title);
      }
    }
    return [...new Set(bad)].join() === "Granatapfelkerne (15g)" && ueRaw.kcalDiffs.map(x => x.ubereats).join() === "Granatapfelkerne (15g)" && ueRaw.amountFixed.length === 1 && ueRaw.amountFixed[0].amount === 50;
  })(), true);
  // Optimizer
  const rU2 = goU(tgt(65, 85, 20));
  check("Uber Eats Optimizer: Standardziele → dieselbe beste Bestellung wie im Shop (Thai Lemon Curry · Doppelt Hühnchen ohne Rotkohl, Erbsen und Erdnüsse + Baby Spinat + Avocado = 829 kcal), aber 21,90 € statt 18,90 €; Preis = Σ Optionspreise; nie ein nicht gelistetes Extra", rU2.length > 0 && !rU2.approx &&
    T.summarizeResult(CUR, rU2[0]) === T.summarizeResult(CWR, rD[0]) && Math.round(rU2[0].nutrition.kcal) === 829 && rU2[0].price === 21.9 &&
    rU2.every(r => Math.abs(r.price - priceW(r)) < 1e-9 && !r.items.some(x => x.notListed) && (!r.dip || !r.dip.notListed)), true);
  check("Uber Eats Optimizer: wenig Kohlenhydrate (P50/C40/F15) → Chili sin Carne ohne Basmati Reis (bei Uber Eats abwählbar; im Shop-Tab nicht), das Chili bleibt immer; nie „ohne Basmati“ + Extra Basmati Reis (250g) (dasselbe gratis, noWith)", (() => {
    const r = goU(tgt(50, 40, 15)), s0 = goW(tgt(50, 40, 15));
    const noBas = UVAR.filter(v => (v.removed || []).includes("basmati_reis"));
    return r.length > 0 && isChili(r[0]) && (dishOf(r[0]).removed || []).includes("basmati_reis") && r.every(x => dishOf(x).contains.chili_sin_carne === 200 || !isChili(x)) &&
      s0.every(x => !(dishOf(x).removed || []).includes("basmati_reis")) && noBas.every(v => CW_UE_V(v.id).noWith.includes("basmati_reis")) &&
      r.every(x => !((dishOf(x).removed || []).includes("basmati_reis") && x.parts.some(pt => pt.opt.ing === "basmati_reis" && pt.opt.group !== "gericht")));
  })(), true);
  check("Uber Eats Optimizer: nicht gelistete Extras (nachgestellt: Honey Muscle Mustard mit notListed, dazu was Uber Eats gerade ausblendet) — „Exclude unavailable ingredients“ AN (Default) → nie vorgeschlagen; AUS (mit Dips) dürfen sie; „Must include“ geht vorbei (Honey Muscle Mustard in jeder Bestellung, das Panel warnt „not available right now — check the Uber Eats order window“)", (() => {
    const M2 = JSON.parse(JSON.stringify(UEB.menu));
    for (const g of M2.groups) for (const x of g.options) if (x.ing === "honey_muscle_mustard") x.notListed = "2026-12-03";
    const X = T.cwMake({ platform: "Uber Eats", where: "on Uber Eats", category: UEB.section, dishes: UEB.dishes, menu: M2 });
    const go2 = (t, st, inc) => X.optimize(t, "macros", {}, st, new Set(), CUR, inc || new Set());
    const a = go2(tgt(55, 100, 35), stU2({ sw: { noDip: false }, extra: { maxExtras: 3 } })), b = go2(tgt(55, 100, 35), stU2({ sw: { noDip: false, noUnavailable: false }, extra: { maxExtras: 3 } }));
    const c = go2(tgt(65, 85, 20), stU2(), new Set(["honey_muscle_mustard"]));
    global.__h = (type, props, ...children) => ({ type, props: props || {}, children });
    const panel = X.panel(c[0], { R: CUR, inc: new Set(["honey_muscle_mustard"]) });
    global.__h = null;
    const txt = n => { if (n == null || typeof n !== "object") return n == null ? "" : String(n); if (Array.isArray(n)) return n.map(txt).join(" "); return txt(n.children); };
    const off = r => [...r.items, ...(r.dip ? [r.dip] : [])].some(x => x.notListed);
    return a.length > 0 && !a.some(off) && a.some(r => r.dip) && b.length > 0 && c.length > 0 && c.every(r => r.dip && r.dip.ing === "honey_muscle_mustard") &&
      txt(panel).includes("Honey Muscle Mustard: not available right now — check the Uber Eats order window.") && X.validate().length === 0;
  })(), true);
  // gleichwertige Anordnungen (unabhängig nachgerechnet wie im Shop-Tab, mit den Uber-Eats-Daten)
  const redOfU = v => {
    const s0 = new Set(), d = UEB.dishes.find(x => x.id === v.dish), rem = (v.removed || []).join();
    const find = (prot, g, r) => UVAR.find(w => w.dish === v.dish && (w.proteinIng || null) === prot && (w.proteinGrams || 0) === g && (w.removed || []).join() === r);
    for (const id of v.removed || []) {
      const x = UEXTRA.find(e => e.ing === id), q = d.parts.find(y => y.ing === id);
      if (x && q && x.amount === q.amount && find(v.proteinIng || null, v.proteinGrams || 0, (v.removed || []).filter(r => r !== id).join())) s0.add(id);
    }
    for (const x of UXP) {
      if (!v.proteinIng || v.proteinIng === x.ing) { const w = find(x.ing, (v.proteinGrams || 0) + x.amount, rem); if (w && w.price <= v.price + x.price + 1e-9) s0.add(x.ing); continue; }
      const y = UXP.find(e => e.ing === v.proteinIng), w = find(x.ing, x.amount, rem);
      if (y && w && y.amount === v.proteinGrams && (w.price + y.price < v.price + x.price - 1e-9 || (Math.abs(w.price + y.price - v.price - x.price) < 1e-9 && UVAR.indexOf(w) < UVAR.indexOf(v)))) s0.add(x.ing);
    }
    return s0;
  };
  check("Uber Eats: gleichwertige Anordnungen nur einmal — die App setzt genau die unabhängig nachgerechneten noWith (Erdnüsse/Sesam beim Thai, Basmati Reis beim Chili, Extra-Proteine wie im Shop-Tab); 82 von 100 Varianten mit noWith", T.CW_UE.VARIANTS.length === 100 &&
    UVAR.every(v => [...((CW_UE_V(v.id) || {}).noWith || [])].sort().join() === [...redOfU(v)].sort().join()) && T.CW_UE.VARIANTS.filter(v => v.noWith).length === 82 && UVAR.every(v => !v.noWith), true);
  const exhaustiveU = (t, mode, p, o) => {
    const KIND = Object.fromEntries(CWB.ingredients.map(x => [x.id, x.kind])), ex = o.ex || new Set(), inc = new Set([...(o.inc || [])].filter(id => !ex.has(id)));
    const vec = x => T.KEYS.map(k => x[k] || 0), cents = x => Math.round(x.price * 100);
    let sd = 7;
    const rr = () => (sd = (sd * 16807) % 2147483647) / 2147483647;
    const matters = T.KEYS.map((_, k) => { for (let i = 0; i < 40; i++) { const n = T.KEYS.map(() => rr() * 300 + 1); const n2 = n.slice(); n2[k] += 0.5 + rr() * 40; if (Math.abs(T.scoreVec(n2, t, mode, p) - T.scoreVec(n, t, mode, p)) > 1e-12) return true; } return false; });
    const pass = x => inc.has(x.ing) || (!(o.noDip && x.role === "dip") && !(o.noCrunch && x.crunch) && !(o.noUnav !== false && x.notListed));
    const dishPick = [...inc].find(id => KIND[id] === "dish"), ingPicks = [...inc].filter(id => KIND[id] === "extra");
    const budget = o.maxPrice == null ? Infinity : Math.round(o.maxPrice * 100);
    const top = [];
    let thr = Infinity;
    for (const v of UVAR) {
      if (ex.has(v.ing) || Object.keys(v.contains).some(id => ex.has(id)) || (dishPick && v.ing !== dishPick)) continue;
      if (o.noCrunch && (v.crunchParts || []).some(id => !inc.has(id))) continue;
      const forced = ingPicks.filter(id => !v.contains[id]).map(id => UEXTRA.find(x => x.ing === id)), red = redOfU(v);
      if (forced.some(x => red.has(x.ing))) continue;
      const fDip = forced.filter(x => x.role === "dip"), fNon = forced.filter(x => x.role !== "dip");
      if (fDip.length > 1) continue;
      const free = Math.max(0, o.chip - fNon.length);
      const pool = UEXTRA.filter(x => x.role !== "dip" && !ex.has(x.ing) && !red.has(x.ing) && !forced.includes(x) && pass(x) && vec(x).some((val, k) => val > 0 && matters[k]));
      const dips = fDip.length ? fDip : [null, ...UEXTRA.filter(x => x.role === "dip" && !ex.has(x.ing) && pass(x))];
      const base = vec(v);
      let bp = cents(v);
      for (const x of fNon) { const w = vec(x); for (let k = 0; k < 8; k++) base[k] += w[k]; bp += cents(x); }
      const rec = (i, n, pr, left) => {
        for (const d of dips) {
          const pc = pr + (d ? cents(d) : 0);
          if (pc > budget) continue;
          const tot = d ? n.map((y, k) => y + vec(d)[k]) : n, sc = T.scoreVec(tot, t, mode, p);
          if (sc >= thr) continue;
          let j = top.length; top.push(sc); while (j > 0 && top[j - 1] > sc) { top[j] = top[j - 1]; j--; } top[j] = sc;
          if (top.length > 30) top.pop();
          if (top.length === 30) thr = top[29];
        }
        if (!left) return;
        for (let j = i; j < pool.length; j++) { const w = vec(pool[j]); rec(j + 1, n.map((y, k) => y + w[k]), pr + cents(pool[j]), left - 1); }
      };
      rec(0, base, bp, free);
    }
    return top;
  };
  const rawU2 = (t, mode, p, o) => {
    const ex = o.ex || new Set(), inc = new Set([...(o.inc || [])].filter(id => !ex.has(id)));
    const keep = T.compleatWinterKeep(T.switchPass(CUR, stU2({ sw: { noDip: !!o.noDip, noCrunch: !!o.noCrunch, noUnavailable: o.noUnav !== false } })), ex, inc);
    return T.variantMenuCombos(T.CW_UE.menus(ex, inc, o.chip), t, mode, p, { cap: 1, maxExtras: o.chip, maxPrice: o.maxPrice, keep, raw: true, maxMs: Infinity }, T.compleatWinterSameKey).map(r => r.rawScore);
  };
  const casesU = [
    [tgt(65, 85, 20), "macros", {}, { chip: 2, noDip: true }], [tgt(50, 40, 15), "macros", {}, { chip: 2, noDip: true }], [tgt(45, 30, 12), "macros", {}, { chip: 1, noDip: true }],
    [kcalT(450), "calories", { hp: true, lf: true }, { chip: 2, noDip: true }], [kcalT(700), "calories", { lc: true, hp: true }, { chip: 2, noDip: true, noCrunch: true }],
    [tgt(60, 95, 25), "macros", {}, { chip: 2, noDip: true, maxPrice: 19 }], [tgt(55, 100, 30), "macros", {}, { chip: 2, noDip: false }], [tgt(55, 100, 30), "macros", {}, { chip: 2, noDip: false, noUnav: false }],
    [tgt(70, 60, 22), "macros", {}, { chip: 2, noDip: true, inc: ["basmati_reis"] }], [tgt(60, 50, 22), "macros", {}, { chip: 1, noDip: true, inc: ["gericht_chili_sin_carne", "edamame"] }],
    [tgt(60, 90, 30), "macros", {}, { chip: 2, noDip: true, inc: ["honey_muscle_mustard"] }], [tgt(65, 85, 20), "macros", {}, { chip: 2, noDip: true, ex: new Set(["basmati_reis", "erdnuesse"]) }],
  ];
  check("Uber Eats: Top 30 = vollständige Durchrechnung (" + casesU.length + " Fälle: Makro- und Kalorien-Modus, Chip 1–2, Preislimit, Dips mit und ohne „Exclude unavailable ingredients“, Pflicht-Basmati beim Chili ohne Reis, Pflicht-Gericht + Extra, Pflicht-Dip, der nicht gelistet ist, ausgeschlossene Toppings)",
    casesU.filter(([t, md, pp, oo]) => sameTop(rawU2(t, md, pp, oo), exhaustiveU(t, md, pp, oo))).length, casesU.length);
  check("Uber Eats Order Guide in der Reihenfolge des Bestellfensters: Thai „Thai Lemon Curry (Cozy Winter Specials) — €13.90“ (keine Happy Hour) → „Base: Basmati Reis (200g) · Kokos Curry (250g) — keep both ticked (required)“ → Proteine → Extras → „Entferne den Haken …“; Chili ohne Base, „Entferne den Haken …“ mit Reis, Chili und Mais („keep Chili sin Carne (200g) … ticked“)", (() => {
    const one = n => T.orderStepsFor(CUR, { parts: [{ opt: uByName(n), qty: 1 }], dip: null });
    const t1 = T.orderStepsFor(CUR, rU2[0]), c1 = one("Chili sin Carne · Rinderhackbällchen (90g)"), c2 = one("Chili sin Carne · Doppelt Vegane Hackbällchen (200g) · without Basmati Reis (250g), Mais (25g)");
    return t1.map(x => x.l).join("|") === "Item|Base|Wähle deine Proteine - Unsere Empfehlung: Hühnchen|Wähle deine Extras|Entferne den Haken bei Zutaten, die du nicht möchtest" &&
      t1[0].v === "Thai Lemon Curry (Cozy Winter Specials) — €13.90" && t1[1].v === "Basmati Reis (200g) · Kokos Curry (250g) — keep both ticked (required)" && t1[2].v === "Doppelt Hühnchen (200g) (+€5.00)" &&
      t1[3].v === "1× Baby Spinat (20g) · 1× Avocado (35g)" && t1[4].v === "untick Rotkohl geraspelt (25g), Erbsen (25g), Erdnüsse (20g) · keep Schwarzer Sesam (3g) ticked — the values are without the unticked ones" &&
      c1.map(x => x.l).join("|") === "Item|Wähle deine Proteine - Unsere Empfehlung: Rinderhackbällchen|Wähle deine Extras|Entferne den Haken bei Zutaten, die du nicht möchtest" && c1[0].v === "Chili sin Carne (Cozy Winter Specials) — €13.90" &&
      c1[2].v === "none" && c1[3].v === "leave all ticked (Basmati Reis (250g), Chili sin Carne (200g), Mais (25g)) — they're counted" &&
      c2[3].v === "untick Basmati Reis (250g), Mais (25g) · keep Chili sin Carne (200g) ticked — the values are without the unticked ones";
  })(), true);
  check("Uber Eats: Karte und Panel wie im Shop-Tab, aber „left out (untick on Uber Eats)“ und Untertitel „Uber Eats · …“; Hinweis der Config-Karte: 13,90 € ohne Happy Hour (Shop 10,90 €), was Uber Eats abwählen lässt (Chili: Basmati Reis, Mais), Ei mit 50 g, die gerade nicht gelisteten Extras mit dem Tag der Erfassung (wechselt; 07.12.2026: Trüffel Light); Fußzeile mit dem Tag der Erfassung", (() => {
    global.__h = (type, props, ...children) => ({ type, props: props || {}, children });
    const card = CUR.renderCard(rU2[0], { selected: false, onSelect: () => {} }), panel = CUR.renderPanel(rU2[0], { R: CUR, inc: new Set() });
    global.__h = null;
    const txt = n => { if (n == null || typeof n !== "object") return n == null ? "" : String(n); if (Array.isArray(n)) return n.map(txt).join(" "); return txt(n.children); };
    const n = T.CWU_NOTE, nl = UEXTRA.filter(x => x.notListed), day = T.deDate(UEB.capturedAt);
    return card.props.sub === "protein +€5.00 · 2 extras · no dip" && txt(panel).includes("left out (untick on Uber Eats): Rotkohl geraspelt (25g), Erbsen (25g), Erdnüsse (20g)") && !/not available right now/.test(txt(panel)) &&
      CUR.panelSubtitle(rU2[0]) === "Uber Eats · Thai Lemon Curry · €21.90" &&
      /^Cozy Winter Specials on Uber Eats \(Compleat Frankfurt Nordend\): Chili sin Carne and Thai Lemon Curry, €13\.90 each — no Happy Hour \(in the Compleat shop €10\.90, tab “Compleat Chili & Curry \(Shop\)”\)\./.test(n) &&
      /what Uber Eats lets you untick may be left out \(Chili sin Carne: Basmati Reis, Mais; Thai Lemon Curry: Rotkohl geraspelt, Erbsen, Erdnüsse, Schwarzer Sesam/.test(n) && /The chili and the coconut curry always stay/.test(n) &&
      /Uber Eats labels Hart gekochtes Ei 40 g, but its own calorie figure fits 50 g — the values here use 50 g\./.test(n) &&
      (nl.length ? n.includes("Not on Uber Eats on " + day + ": " + nl.map(x => x.short).join(", ") + " — “Exclude unavailable ingredients”") : !/Not on Uber Eats/.test(n)) &&
      CUR.footer.endsWith("menu & prices: Uber Eats, captured " + day) && /untick them on Uber Eats/.test(CUR.switches.find(x => x.id === "noCrunch").hint);
  })(), true);
  check("Uber Eats: Listen wie im Shop-Tab (2 Gerichte + 51 Extras, gemeinsame Liste compleatwinter), Such-Index mit den 10 Varianten wie geliefert unter „Compleat Chili & Curry (Uber Eats)“, „All restaurants“ mit je einem Treffer pro Tab", (() => {
    const inc = T.includablesFor(CUR), all = T.optimizeAll(tgt(65, 85, 20), "macros", {}, 5, false, T.RESTAURANTS);
    return inc.length === 53 && T.excludablesFor(CUR).length === 53 && inc.map(x => x.id).sort().join() === T.includablesFor(CWR).map(x => x.id).sort().join() && CUR.searchEntries().length === 10 &&
      T.SEARCH_INDEX.filter(x => x.resto === "Compleat Chili & Curry (Uber Eats)").length === 10 && all.filter(r => r._resto === "compleatwinteruber").length === 1 && all.filter(r => r._resto === "compleatwinter").length === 1;
  })(), true);
  check("Uber Eats Laufzeit (Node): Standard, Chip 6, Kalorien-Modus, wenig Kohlenhydrate und Chip 6 mit Dips im Zeitbudget (kein approx — der einmalige Aufbau der Extras-Indizes zählt seit 02.12.2026 nicht mehr zum Budget der Mehr-Menü-Suche, indexMs)",
    [goU(tgt(65, 85, 20)), goU(tgt(65, 85, 20), null, null, stU2({ extra: { maxExtras: 6 } })), goU(kcalT(450), "calories", { hp: true, lf: true }), goU(tgt(50, 40, 15)), goU(tgt(110, 150, 40), null, null, stU2({ extra: { maxExtras: 6 }, sw: { noDip: false } }))].every(r => r.length > 0 && !r.approx) &&
    typeof T.bowlCombos(UEB.menu, tgt(65, 85, 20), "macros", {}, { cap: 1, maxExtras: 2, keep: () => true }).indexMs === "number", true);

  // ── Wolt-Tab (User 02.12.2026: „Die neuen zwei Gerichte sind jetzt auch bei Wolt, baue bitte ein“): Wolt-Menü ohne Extras, Wolts Protein-Mengen, 13,90 € ──
  const CWT = T.RESTO_BY_KEY.compleatwinterwolt, WB = CWB.wolt, woRaw = rawW.wolt, WVAR = WB.menu.groups[0].options;
  const wByName = n => WVAR.find(v => v.name === n);
  const stT = patch => { const s0 = T.defaultRestoState(CWT); return Object.assign(s0, patch || {}, { extra: Object.assign({}, s0.extra, (patch && patch.extra) || {}), sw: Object.assign({}, s0.sw, (patch && patch.sw) || {}) }); };
  const goT = (t, md, pp, st, ex, inc) => CWT.optimize(t, md || "macros", pp || {}, st || stT(), ex || new Set(), CWT, inc || new Set());
  const txtT = n => { if (n == null || typeof n !== "object") return n == null || n === false ? "" : String(n); if (Array.isArray(n)) return n.map(txtT).join(" "); return txtT(n.children); };
  check("Wolt: Tab „Compleat Chili & Curry (Wolt)“ zwischen Shop- und Uber-Eats-Tab — Build-Your-Own, Plattform Wolt, offizielle Daten, dieselbe Ausschluss-/Pflicht-Liste (compleatwinter), ohne Extras-Chip; Schalter „No crunch“ (AUS) und „Exclude unavailable ingredients“ (AN), kein „No dip“ (Wolt hat keine Extras und Dips); keine eigenen Startwerte für Fibre/Min. price; in der Freunde-Version dabei (wie Compleat (Wolt)), nicht in den Compleat-Links", (() => {
    const i = T.RESTAURANTS.indexOf(CWT), keys = v => T.visibleTabs(T.SHARE_VIEWS[v]).restos.map(r => r.key);
    return !!CWT && T.RESTAURANTS[i - 1].key === "compleatwinter" && T.RESTAURANTS[i + 1].key === "compleatwinteruber" && CWT.kind === "byo" && CWT.platform === "Wolt" && CWT.accurate === true &&
      CWT.name === "Compleat Chili & Curry (Wolt)" && CWT.exclusionKey === "compleatwinter" && CWT.menu === WB.menu && !CWT.extras && !CWT.targetDefaults && T.tabTargetsHint(CWT) === "" &&
      JSON.stringify(T.defaultRestoState(CWT).sw) === '{"noCrunch":false,"noUnavailable":true}' && CWT.validate().length === 0 && T.validateRegistry(T.RESTAURANTS).length === 0 &&
      keys("friends").includes("compleatwinterwolt") && !keys("compleat").includes("compleatwinterwolt") && !keys("compleat-only").includes("compleatwinterwolt");
  })(), true);
  check("Wolt: Block = compleatwinter-update.js(raw).wolt; Rohdaten aus der Wolt-API (seit 02.12.2026): beide Gerichte je 13,90 € in „WINTER-MENÜ ❄✨“ (derselbe Artikel noch einmal unter „VEGAN 🌿“), Wolt-Namen „Chili Sin Carne“ / „Thai Lemon Curry“; Gruppen Chili „Deine Basis“ → „Deine Proteine“, Thai dazu „Dein Sonderwunsch“ (0–4); keine Extras", (() => {
    const b = updW.build(rawW).wolt, [c, t] = woRaw.dishes;
    return JSON.stringify(b) === JSON.stringify(WB) && woRaw.category === "WINTER-MENÜ ❄✨" && WB.category === "WINTER-MENÜ ❄✨" && WB.fetchedAt === woRaw.fetchedAt && woRaw.fetchedAt >= "2026-12-02" &&
      woRaw.dishes.map(d => d.name + ":" + d.price).join() === "Chili Sin Carne:13.9,Thai Lemon Curry:13.9" && woRaw.dishes.every(d => d.alsoIn.length === 1 && d.alsoIn[0].category === "VEGAN 🌿") &&
      c.steps.join() === "base,protein" && t.steps.join() === "base,protein,remove" && JSON.stringify(t.groups) === '{"base":"Deine Basis","protein":"Deine Proteine","remove":"Dein Sonderwunsch"}' &&
      JSON.stringify(t.groupRange.remove) === "[0,4]" && JSON.stringify(c.groupRange.protein) === "[1,1]" && WB.menu.groups.length === 1 && WB.dishes.every(d => d.extrasGroup === null && d.price === 13.9) &&
      /chili-sin-carne-itemid-5f7f66423056bd8664280a14$/.test(WB.dishes[0].page) && woRaw.items > 50;
  })(), true);
  check("Wolt: „Deine Basis“ = eine feste Option (Chili „Basmati Reis (250 g) und Chili sin Carne (200 g)“, Thai „Basmati Reis (200 g) und Kokos-Curry (250 g)“) mit den Mengen des Shops; Gewicht laut Wolt 475 g bzw. 523 g = Summe der Standard-Zutaten im Shop — so ist auch belegt, was Wolt nicht nennt: Mais (25 g) beim Chili und die Mengen der Thai-Toppings", (() => {
    const [c, t] = WB.dishes, sum = d => d.parts.reduce((s, p) => s + p.amount, 0);
    return c.baseOption === "Basmati Reis (250 g) und Chili sin Carne (200 g)" && t.baseOption === "Basmati Reis (200 g) und Kokos-Curry (250 g)" && c.unitG === 475 && t.unitG === 523 && sum(c) === 475 && sum(t) === 523 &&
      c.parts.map(p => p.name + (p.unnamed ? "?" : "")).join("|") === "Basmati Reis (250g)|Chili sin Carne (200g)|Mais (25g)?" && woRaw.dishes[0].unitInfo === "475 g" && woRaw.dishes[1].unitInfo === "523 g" &&
      /Mais/.test(woRaw.dishes[0].description) && WB.dishes.every(d => d.baseGroup === "Deine Basis");
  })(), true);
  check("Wolt: Protein-Optionen mit Wolts Mengen und Aufpreisen (+2,50 € / +5,00 €, „Ohne Proteinbeilage“ vorausgewählt) — Chili: Rinderhackbällchen 90/180 g, Vegane Hackbällchen 90/180 g; Thai: Hühnchen 80/160 g („Hühnchen. 80 g“ mit Wolts Punkt), Planted Chicken 80/160 g; Mengen ≠ Shop bei 4 Optionen (Shop 200, 80, 200, 200 g), Aufpreis +2,50 statt +2 € bei den einfachen", (() => {
    const pr = d => d.proteins.map(p => p.name + ":" + (p.ing || "-") + ":" + p.amount + ":" + p.price + (p.preselected ? "*" : "")).join("|");
    return pr(woRaw.dishes[0]) === "Ohne Proteinbeilage:-:0:0*|Rinderhackbällchen, 90 g:rinderhackbaellchen:90:2.5|Rinderhackbällchen, 180 g:rinderhackbaellchen:180:5|Vegane Hackbällchen, 90 g:vegane_hackbaellchen:90:2.5|Vegane Hackbällchen, 180 g:vegane_hackbaellchen:180:5" &&
      pr(woRaw.dishes[1]) === "Ohne Proteinbeilage:-:0:0*|Hühnchen. 80 g:huehnchen:80:2.5|Hühnchen, 160 g:huehnchen:160:5|Planted Chicken, 80 g:veganes_huehnchen_planted_chicken:80:2.5|Planted Chicken 160 g:veganes_huehnchen_planted_chicken:160:5" &&
      WB.amountDiffs.map(x => x.name + ":" + x.amount + "/" + x.shopAmount).join("|") === "Rinderhackbällchen, 180 g:180/200|Vegane Hackbällchen, 90 g:90/80|Vegane Hackbällchen, 180 g:180/200|Hühnchen, 160 g:160/200" &&
      woRaw.priceDiffs.length === 4 && woRaw.priceDiffs.every(x => x.price === 2.5 && x.shopPrice === 2) && JSON.stringify(crawlW.wPortion("Hühnchen. 80 g")) === '{"base":"Hühnchen","amount":80,"unit":"g"}' &&
      crawlW.wPortion("Planted Chicken 160 g").base === "Planted Chicken" && crawlW.wPortion("Planted Chicken 160 g").amount === 160;
  })(), true);
  check("Wolt: weglassbar, was „Dein Sonderwunsch“ anbietet — Thai: ohne Rotkohl / ohne Erbsen / ohne geröstete Erdnüsse / ohne Sesam (= Rotkohl geraspelt 25 g, Erbsen 25 g, Erdnüsse 20 g, Schwarzer Sesam 3 g; im Fenster nichts vorausgewählt, obwohl die API „ohne Rotkohl“ als default_value nennt); Chili: nichts → Chili 5, Thai 5 × 16 = 80 Varianten, Reis und Chili bzw. Curry immer drin", (() => {
    const t = WB.dishes[1];
    return t.parts.filter(p => p.removable).map(p => p.removeName + "=" + p.name).join("|") === "ohne Rotkohl=Rotkohl geraspelt (25g)|ohne Erbsen=Erbsen (25g)|ohne geröstete Erdnüsse=Erdnüsse (20g)|ohne Sesam=Schwarzer Sesam (3g)" &&
      !WB.dishes[0].parts.some(p => p.removable) && WVAR.length === 85 && WVAR.filter(v => v.dish === "gericht_chili_sin_carne").length === 5 && WVAR.filter(v => v.dish === "gericht_thai_lemon_curry").length === 80 &&
      WVAR.every(v => v.contains.basmati_reis > 0 && (v.contains.chili_sin_carne === 200 || v.contains.kokos_curry === 250)) && woRaw.defaultsIgnored.length === 1 && /ohne Rotkohl.*nicht vorausgewählt/.test(woRaw.defaultsIgnored[0]);
  })(), true);
  check("Wolt: Werte = Shop-Werte je 100 g × Wolts Menge (User 06.12.2026: „bitte weiterhin mit compleat shop werten rechnen“) (Chili · Vegane Hackbällchen, 90 g = 455,3 + 138,6 = 593,9 kcal; Thai · Hühnchen, 160 g = 649 + 200 = 849 kcal); bei gleicher Menge wie im Shop dieselben Werte wie der Shop-Tab; Preis 13,90 € + Wolt-Aufpreis", (() => {
    const shop = n => VAR.find(v => v.name === n), per = id => CWB.ingredients.find(x => x.id === id).per100;
    const v1 = wByName("Chili Sin Carne · Vegane Hackbällchen, 90 g"), v0 = wByName("Chili Sin Carne · Ohne Proteinbeilage"), v2 = wByName("Thai Lemon Curry · Hühnchen, 160 g");
    return T.KEYS.every(k => Math.abs(v1[k] - v0[k] - per("vegane_hackbaellchen")[k] * 0.9) < 0.006) && Math.abs(v1.kcal - 593.85) < 0.006 && Math.round(v2.kcal) === 849 &&
      [["Chili Sin Carne · Rinderhackbällchen, 90 g", "Chili sin Carne · Rinderhackbällchen (90g)"], ["Thai Lemon Curry · Hühnchen. 80 g", "Thai Lemon Curry · Hühnchen (80g)"], ["Thai Lemon Curry · Planted Chicken 160 g", "Thai Lemon Curry · Doppelt Veganes Hühnchen planted.chicken (160g)"], ["Chili Sin Carne · Ohne Proteinbeilage", "Chili sin Carne · Keine Proteine"]]
        .every(([w, s]) => T.KEYS.every(k => wByName(w)[k] === shop(s)[k])) && WVAR.every(v => Math.abs(v.price - 13.9 - v.proteinPrice) < 1e-9 && [0, 2.5, 5].includes(v.proteinPrice)) && WVAR.every(v => !v.notListed);
  })(), true);
  check("Wolt: Wolts eigene Nährwertangaben je 100 g (Produktinfo) weichen ab — Chili Sin Carne 110,7 kcal / 22,1 g KH / 1,5 g Ballaststoffe, Shop-Rechnung 95,8 / 17,9 / 0,5; Thai Lemon Curry 134,1 / 20,5 / 2,3 statt 124,0 / 17,4 / 1,1; Fett, Eiweiß, Zucker, Salz passen; die Kohlenhydrate passen zu Basmati mit ~36 statt 28 g je 100 g → dokumentiert (_meta.anomalies), gerechnet wird mit den Shop-Werten", (() => {
    const [c, t] = woRaw.productInfo;
    return c.dish === "Chili Sin Carne" && c.wolt.kcal === 110.7 && c.wolt.carbs === 22.1 && c.wolt.fibre === 1.5 && Math.abs(c.shop.kcal - 95.84) < 0.01 && c.diffs.join() === "kcal,carbs,fibre" && c.basmatiCarbsFit === 36 &&
      t.wolt.kcal === 134.1 && t.wolt.carbs === 20.5 && t.diffs.join() === "kcal,carbs,fibre" && Math.abs(t.basmatiCarbsFit - 36.2) < 1e-9 && rawW._meta.anomalies.filter(a => /\(Wolt-Produktinfo\)$/.test(a.name)).length === 2 &&
      rawW._meta.anomalies.some(a => /Basmati Reis zu 36 statt 28 g/.test(a.issue)) && WB.productInfo.length === 2 && WB.productInfo[1].shop.kcal === 124 &&
      JSON.stringify(woRaw.dishes[1].woltAllergens) === '["Weizen","Soja","Erdnüsse","Sesamsamen"]' && JSON.stringify(woRaw.dishes[0].woltAllergens) === '["Soja","Sellerie"]' &&
      crawlW.parseWoltDishInfo("<p>Zusatzstoffe</p><p>• Keine Zusatzstoffe</p><p>Allergene</p><p>• Enthält Soja und daraus gewonnene Erzeugnisse</p><h3>Nährwertangaben</h3><p>100 g enthalten:</p><p>Energie</p><p>467,8</p><p>kJ</p><p>/</p><p>110,7</p><p>kcal</p><p>Fett</p><p>1,4</p><p>g</p><p>davon gesättigte Fettsäuren</p><p>0,2</p><p>g</p><p>Kohlenhydrate</p><p>22,1</p><p>g</p><p>davon Zucker</p><p>1,5</p><p>g</p><p>Ballaststoffe</p><p>1,5</p><p>g</p><p>Eiweiß</p><p>2,5</p><p>g</p><p>Salz</p><p>0,8</p><p>g</p>").nutrition.carbs === 22.1;
  })(), true);
  // Optimizer
  const rT = goT(tgt(65, 85, 20));
  check("Wolt Optimizer: Standardziele → Thai Lemon Curry · Hühnchen, 160 g ohne Rotkohl, Erbsen und Sesam = 807 kcal / P 58 / C 89,7 / F 23,5, 18,90 € (im Shop mit Extras 18,90 €, bei Uber Eats 21,90 €); jede Bestellung ist genau ein Gericht ohne Extras, Preis = Preis der Variante", rT.length === 20 && !rT.approx &&
    rT[0].parts.length === 1 && dishOf(rT[0]).name === "Thai Lemon Curry · Hühnchen, 160 g · without Rotkohl geraspelt (25g), Erbsen (25g), Schwarzer Sesam (3g)" && Math.round(rT[0].nutrition.kcal) === 807 && rT[0].nutrition.protein === 58 &&
    rT[0].price === 18.9 && rT.every(r => r.parts.length === 1 && !r.dip && r.price === dishOf(r).price), true);
  check("Wolt Optimizer: Kalorien-Modus 450 kcal (HP + LF) → Chili Sin Carne ohne Protein (455 kcal, 13,90 €); fettarm (P50/C80/F12) → Thai mit Hühnchen, 160 g ohne alle vier Toppings; „No crunch“ → keine Variante mit Erdnüssen oder Sesam", (() => {
    const k = goT(kcalT(450), "calories", { hp: true, lf: true }), f = goT(tgt(50, 80, 12)), n = goT(tgt(65, 85, 20), null, null, stT({ sw: { noCrunch: true } }));
    return dishOf(k[0]).name === "Chili Sin Carne · Ohne Proteinbeilage" && k[0].price === 13.9 && (dishOf(f[0]).removed || []).length === 4 && dishOf(f[0]).proteinName === "Hühnchen, 160 g" &&
      n.length > 0 && n.every(r => !dishOf(r).contains.erdnuesse && !dishOf(r).contains.schwarzer_sesam);
  })(), true);
  check("Wolt Optimizer: Must include — ein Protein → nur Gerichte mit diesem Protein (Vegane Hackbällchen: Chili mit 180 g bzw. 90 g), eine Zutat des Gerichts (Erdnüsse → nur Thai mit Erdnüssen), zwei verschiedene Proteine → „passt nicht zusammen“ (conflict; Wolt hat keine Extras), ein Extra aus Shop/Uber Eats (Avocado) → missing („Not on the Wolt menu“); Exclude Hühnchen + Erdnüsse → Planted Chicken ohne Erdnüsse", (() => {
    const a = goT(tgt(65, 85, 20), null, null, null, null, new Set(["vegane_hackbaellchen"])), b = goT(tgt(65, 85, 20), null, null, null, null, new Set(["erdnuesse"]));
    const c = goT(tgt(65, 85, 20), null, null, null, null, new Set(["huehnchen", "rinderhackbaellchen"])), d = goT(tgt(65, 85, 20), null, null, null, null, new Set(["avocado"]));
    const e = goT(tgt(65, 85, 20), null, null, null, new Set(["huehnchen", "erdnuesse"])), g = goT(tgt(65, 85, 20), null, null, null, null, new Set(["gericht_chili_sin_carne"]));
    return a.map(r => dishOf(r).proteinName).join() === "Vegane Hackbällchen, 180 g,Vegane Hackbällchen, 90 g" && b.length === 20 && b.every(r => dishOf(r).contains.erdnuesse === 20) &&
      c.length === 0 && c.conflict && c.conflict.length === 2 && d.length === 0 && d.missing && d.missing.join() === "avocado" && e.length > 0 && e.every(r => !dishOf(r).contains.huehnchen && !dishOf(r).contains.erdnuesse) &&
      dishOf(e[0]).proteinName === "Planted Chicken 160 g" && g.length === 5 && g.every(r => dishOf(r).dish === "gericht_chili_sin_carne");
  })(), true);
  check("Wolt Optimizer: Preislimit €16.40 → nur Gerichte ohne Protein oder mit einfacher Portion (+2,50 €)", (() => {
    const r = goT(tgt(65, 85, 20, { maxPrice: 16.4 }));
    return r.length === 20 && r.every(x => x.price <= 16.4 && dishOf(x).proteinPrice <= 2.5) && dishOf(r[0]).proteinName === "Hühnchen. 80 g";
  })(), true);
  // gerade nicht gelistet (Wolt führt ein Gericht oder eine Protein-Option nicht mehr; User 03.11.2026): Varianten mit notListed — mit nachgestellten Daten
  check("Wolt: nicht gelistete Protein-Option (nachgestellt: „Hühnchen, 160 g“ mit notListed) — „Exclude unavailable ingredients“ AN → nie vorgeschlagen; AUS → wieder die beste; „Must include“ Hühnchen geht vorbei und das Panel warnt „not available right now — check the Wolt order window“", (() => {
    const W2 = JSON.parse(JSON.stringify(WB));
    for (const v of W2.menu.groups[0].options) if (v.proteinName === "Hühnchen, 160 g") v.notListed = "2026-12-03";
    const X = T.cwMake({ platform: "Wolt", where: "on Wolt", category: W2.category, dishes: W2.dishes, menu: W2.menu });
    const go2 = (st, inc) => X.optimize(tgt(65, 85, 20), "macros", {}, st, new Set(), CWT, inc || new Set());
    const a = go2(stT()), b = go2(stT({ sw: { noUnavailable: false } })), c = go2(stT(), new Set(["huehnchen"]));
    global.__h = (type, props, ...children) => ({ type, props: props || {}, children });
    const panel = X.panel(c[0], { R: CWT, inc: new Set(["huehnchen"]) });
    global.__h = null;
    return a.length > 0 && a.every(r => dishOf(r).proteinName !== "Hühnchen, 160 g") && dishOf(b[0]).proteinName === "Hühnchen, 160 g" && dishOf(c[0]).proteinName === "Hühnchen, 160 g" &&
      txtT(panel).includes("not available right now — check the Wolt order window.") && X.validate().length === 0;
  })(), true);
  const exhaustiveT = (t, mode, p, o) => {
    const KIND = Object.fromEntries(CWB.ingredients.map(x => [x.id, x.kind])), ex = o.ex || new Set(), inc = new Set([...(o.inc || [])].filter(id => !ex.has(id)));
    const dishPick = [...inc].find(id => KIND[id] === "dish"), ingPicks = [...inc].filter(id => KIND[id] !== "dish"), budget = o.maxPrice == null ? Infinity : Math.round(o.maxPrice * 100);
    const sc = [];
    for (const v of WVAR) {
      if (ex.has(v.ing) || Object.keys(v.contains).some(id => ex.has(id)) || (dishPick && v.ing !== dishPick) || ingPicks.some(id => !v.contains[id])) continue;
      if (o.noCrunch && (v.crunchParts || []).some(id => !inc.has(id))) continue;
      if (Math.round(v.price * 100) > budget) continue;
      sc.push(T.scoreVec(T.KEYS.map(k => v[k] || 0), t, mode, p));
    }
    return sc.sort((a, b) => a - b).slice(0, 30);
  };
  const rawT2 = (t, mode, p, o) => {
    const ex = o.ex || new Set(), inc = new Set([...(o.inc || [])].filter(id => !ex.has(id)));
    const keep = T.compleatWinterKeep(T.switchPass(CWT, stT({ sw: { noCrunch: !!o.noCrunch } })), ex, inc);
    return T.variantMenuCombos(T.CW_WOLT.menus(ex, inc, 2), t, mode, p, { cap: 1, maxExtras: 2, maxPrice: o.maxPrice, keep, raw: true, maxMs: Infinity }, T.compleatWinterSameKey).map(r => r.rawScore);
  };
  const casesT = [
    [tgt(65, 85, 20), "macros", {}, {}], [tgt(50, 80, 12), "macros", {}, {}], [tgt(50, 40, 15), "macros", {}, {}], [tgt(30, 100, 10), "macros", {}, { noCrunch: true }],
    [kcalT(450), "calories", { hp: true, lf: true }, {}], [kcalT(900), "calories", { hp: true }, {}], [tgt(60, 95, 25), "macros", {}, { maxPrice: 16.4 }],
    [tgt(55, 90, 20), "macros", {}, { inc: ["vegane_hackbaellchen"] }], [tgt(55, 90, 20), "macros", {}, { inc: ["erdnuesse", "gericht_thai_lemon_curry"] }], [tgt(65, 85, 20), "macros", {}, { ex: new Set(["huehnchen", "erbsen"]) }],
  ];
  check("Wolt: Top 30 = vollständige Durchrechnung aller Varianten (" + casesT.length + " Fälle: Makro- und Kalorien-Modus, „No crunch“, Preislimit, Pflicht-Protein, Pflicht-Zutat + Pflicht-Gericht, Ausschlüsse)",
    casesT.filter(([t, md, pp, oo]) => sameTop(rawT2(t, md, pp, oo), exhaustiveT(t, md, pp, oo))).length, casesT.length);
  check("Wolt Order Guide in der Reihenfolge des Bestellfensters: „Thai Lemon Curry (WINTER-MENÜ ❄✨) — €13.90“ → „Deine Basis: Basmati Reis (200 g) und Kokos-Curry (250 g) (preselected, the only option)“ → „Deine Proteine: Hühnchen, 160 g (+€5.00)“ → „Dein Sonderwunsch: tick ohne Rotkohl, ohne Erbsen, ohne Sesam …“; Chili ohne „Dein Sonderwunsch“; Thai mit allen Toppings „tick nothing“", (() => {
    const one = n => T.orderStepsFor(CWT, { parts: [{ opt: wByName(n), qty: 1 }], dip: null });
    const t1 = T.orderStepsFor(CWT, rT[0]), c1 = one("Chili Sin Carne · Ohne Proteinbeilage"), t2 = one("Thai Lemon Curry · Planted Chicken, 80 g");
    return t1.map(x => x.l).join("|") === "Item|Deine Basis|Deine Proteine|Dein Sonderwunsch" && t1[0].v === "Thai Lemon Curry (WINTER-MENÜ ❄✨) — €13.90" &&
      t1[1].v === "Basmati Reis (200 g) und Kokos-Curry (250 g) (preselected, the only option)" && t1[2].v === "Hühnchen, 160 g (+€5.00)" && t1[3].v === "tick ohne Rotkohl, ohne Erbsen, ohne Sesam — the values are without them" &&
      c1.map(x => x.l).join("|") === "Item|Deine Basis|Deine Proteine" && c1[0].v === "Chili Sin Carne (WINTER-MENÜ ❄✨) — €13.90" && c1[2].v === "Ohne Proteinbeilage" &&
      t2[3].v === "tick nothing — Rotkohl geraspelt (25g), Erbsen (25g), Erdnüsse (20g), Schwarzer Sesam (3g) stay in and are counted" && t2[2].v === "Planted Chicken, 80 g (+€2.50)";
  })(), true);
  check("Wolt: Karte („protein +€5.00 · 3 toppings left off“; Chili ohne Toppings-Angabe), Panel („left out (tick “ohne Rotkohl”, “ohne Erbsen”, “ohne Sesam” on Wolt)“), Untertitel „Wolt · …“, Config-Karte ohne Extras-Chip; Hinweis: 13,90 € ohne Extras und Happy Hour, Wolts Mengen, was „Dein Sonderwunsch“ weglassen lässt, Wolts abweichende Nährwertangaben; Fußzeile mit dem Abruf", (() => {
    global.__h = (type, props, ...children) => ({ type, props: props || {}, children });
    const card = CWT.renderCard(rT[0], { selected: false, onSelect: () => {} }), cardC = CWT.renderCard({ key: "x", parts: [{ opt: wByName("Chili Sin Carne · Rinderhackbällchen, 90 g"), qty: 1 }], nutrition: rT[0].nutrition, price: 16.4 }, { selected: false, onSelect: () => {} });
    const panel = CWT.renderPanel(rT[0], { R: CWT, inc: new Set() }), conf = CWT.renderConfig({ st: stT(), update: () => {} });
    global.__h = null;
    const n = T.CWW_NOTE;
    return card.props.sub === "protein +€5.00 · 3 toppings left off" && cardC.props.sub === "protein +€2.50" &&
      txtT(panel).includes("left out (tick “ohne Rotkohl”, “ohne Erbsen”, “ohne Sesam” on Wolt): Rotkohl geraspelt (25g), Erbsen (25g), Schwarzer Sesam (3g)") && !/not available right now/.test(txtT(panel)) &&
      CWT.panelSubtitle(rT[0]) === "Wolt · Thai Lemon Curry · €18.90" && !/Max\. extras/.test(txtT(conf)) && /Cozy Winter Specials on Wolt/.test(txtT(conf)) &&
      /^Cozy Winter Specials on Wolt \(Compleat Nordend, “WINTER-MENÜ ❄✨”, also under “VEGAN 🌿”\): Chili Sin Carne and Thai Lemon Curry, €13\.90 each — no extras and no Happy Hour on Wolt/.test(n) &&
      /\(none, single \+€2\.50 or double \+€5\.00\)/.test(n) && /Wolt's amounts count: Rinderhackbällchen, 180 g \(shop 200 g\), Vegane Hackbällchen, 90 g \(shop 80 g\), Vegane Hackbällchen, 180 g \(shop 200 g\), Hühnchen, 160 g \(shop 200 g\)\./.test(n) &&
      /what Wolt lets you leave off may be left out \(Thai Lemon Curry: Rotkohl geraspelt, Erbsen, Erdnüsse, Schwarzer Sesam — the order guide says what to tick under “Dein Sonderwunsch”\)/.test(n) &&
      /Wolt's own figures per 100 g are higher for Chili Sin Carne \(110\.7 instead of 95\.8 kcal, 22\.1 instead of 17\.9 g carbs, 1\.5 instead of 0\.5 g fibre\)/.test(n) && !/Not on Wolt/.test(n) &&
      CWT.footer.endsWith("× Wolt's amounts · menu, amounts & prices: Wolt, " + T.deDate(woRaw.fetchedAt)) && /tick “ohne geröstete Erdnüsse” and “ohne Sesam” on Wolt/.test(CWT.switches.find(x => x.id === "noCrunch").hint);
  })(), true);
  check("Wolt: Listen = 2 Gerichte (Rolle dish) + 4 Proteine („Deine Proteine“) + 8 Zutaten der Gerichte („In the dish“) — gemeinsame Liste compleatwinter; Such-Index mit den 10 Varianten wie geliefert unter „Compleat Chili & Curry (Wolt)“; „All restaurants“ mit einem Treffer je Chili-&-Curry-Tab", (() => {
    const inc = T.includablesFor(CWT), all = T.optimizeAll(tgt(65, 85, 20), "macros", {}, 5, false, T.RESTAURANTS);
    return inc.length === 14 && T.excludablesFor(CWT).length === 14 && inc.filter(x => x.role === "dish").length === 2 && inc.filter(x => x.group === "Deine Proteine").map(x => x.id).sort().join() === "huehnchen,rinderhackbaellchen,vegane_hackbaellchen,veganes_huehnchen_planted_chicken" &&
      inc.filter(x => x.group === "In the dish").length === 8 && CWT.searchEntries().length === 10 && T.SEARCH_INDEX.filter(x => x.resto === "Compleat Chili & Curry (Wolt)").length === 10 &&
      T.searchItems("Chili Sin Carne Vegane Hackbällchen 90").some(x => x.name === "Chili Sin Carne · Vegane Hackbällchen, 90 g") && ["compleatwinter", "compleatwinterwolt", "compleatwinteruber"].every(k => all.filter(r => r._resto === k).length === 1);
  })(), true);
  check("Wolt Laufzeit (Node): Standard, Kalorien-Modus, fettarm, extrem — je unter 100 ms, kein approx", [goT(tgt(65, 85, 20)), goT(kcalT(450), "calories", { hp: true, lf: true }), goT(tgt(50, 80, 12)), goT(tgt(140, 170, 50))].every(r => r.length > 0 && !r.approx), true);
  // Crawl: Wolt-Antwort aus den Rohdaten nachgebaut (ohne Netz) → readWolt ergibt dieselben Rohdaten; fehlt eine Protein-Option, bleibt sie markiert; Abweichungen brechen ab
  const woltFixture = mut => {
    let n = 0;
    const nid = () => "fx" + (n++), items = [], options = [], cats = [{ name: woRaw.category, item_ids: [] }, { name: "VEGAN 🌿", item_ids: [] }];
    for (const d of woRaw.dishes) {
      const refs = [];
      const mk = (name, vals, min, max, multi) => {
        const g = { id: nid(), name, type: multi ? "multi_choice" : "choice", values: vals.map(v => Object.assign({ id: nid(), multi_choice_config: { total_range: { min: 0, max: multi ? 0 : 1 } } }, v)) };
        g.default_value = g.values[0].id;
        options.push(g); refs.push({ id: nid(), option_id: g.id, name, multi_choice_config: { total_range: { min, max } } });
      };
      mk(d.groups.base, [{ name: d.baseOption, price: 0 }], 1, 1);
      mk(d.groups.protein, d.proteins.filter(p => !p.notListed).map(p => ({ name: p.name, price: Math.round(p.price * 100) })), 1, 1);
      if (d.groups.remove) mk(d.groups.remove, d.parts.filter(p => p.removable).map(p => ({ name: p.removeName, price: 0 })), 0, 4, true);
      for (const [ci, id] of [[0, d.itemId], [1, d.alsoIn[0].itemId]]) { items.push({ id, name: d.name, price: Math.round(d.price * 100), unit_info: d.unitInfo, description: d.description, options: refs, disabled_info: null }); cats[ci].item_ids.push(id); }
    }
    const a = { items, options, categories: cats };
    if (mut) mut(a);
    return a;
  };
  const infoHtml = d => {
    const w = woRaw.productInfo.find(x => x.dish === d.name).wolt, c = v => String(v).replace(".", ",");
    return "<h2>" + d.name + "</h2><h3>Zusatzstoffe</h3>" + d.woltAdditives.map(x => "<p>• " + x + "</p>").join("") + "<h3>Allergene</h3>" + d.woltAllergens.map(x => "<p>• Enthält " + x + " und daraus gewonnene Erzeugnisse</p>").join("") +
      "<h3>Nährwertangaben</h3><p>100 g enthalten:</p><p>Energie</p><p>" + c(w.kj) + "</p><p>kJ</p><p>/</p><p>" + c(w.kcal) + "</p><p>kcal</p><p>Fett</p><p>" + c(w.fat) + "</p><p>g</p><p>davon gesättigte Fettsäuren</p><p>" + c(w.sat) +
      "</p><p>g</p><p>Kohlenhydrate</p><p>" + c(w.carbs) + "</p><p>g</p><p>davon Zucker</p><p>" + c(w.sugars) + "</p><p>g</p><p>Ballaststoffe</p><p>" + c(w.fibre) + "</p><p>g</p><p>Eiweiß</p><p>" + c(w.protein) + "</p><p>g</p><p>Salz</p><p>" + c(w.salt) + "</p><p>g</p>";
  };
  const runWolt = async (fx, prev) => {
    const save = global.fetch, problems = [];
    global.fetch = async url => {
      if (/consumer-assortment/.test(url)) return { ok: true, status: 200, text: async () => JSON.stringify(fx) };
      const m = String(url).match(/prodinfo\.wolt\.com\/de\/[^/]+\/([^?]+)/), d = m && woRaw.dishes.find(x => x.itemId === m[1]);
      if (d) return { ok: true, status: 200, text: async () => infoHtml(d) };
      throw new Error("unerwartete Adresse " + url);
    };
    try { return { out: await crawlW.readWolt(rawW.dishes, new Map(rawW.ingredients.map(x => [x.id, x])), prev, problems, woRaw.fetchedAt), problems }; } finally { global.fetch = save; }
  };
  checkAsync("Wolt-Crawl (readWolt, ohne Netz mit nachgebauter Wolt-Antwort): dieselben Rohdaten wie im Datensatz; fehlt „Hühnchen, 160 g“ bei Wolt, bleibt die Option mit notListed (seit dem Abruf) und kommt in _meta.notListed; ein fehlendes Gericht ohne früheren Stand, eine unbekannte Gruppe, ein anderes Gewicht und eine andere Menge in „Deine Basis“ brechen ab", async () => {
    const pick = o => JSON.stringify([o.dishes, o.amountDiffs, o.priceDiffs, o.productInfo, o.notListed, o.defaultsIgnored, o.category, o.fetchedAt]);
    const a = await runWolt(woltFixture());
    const b = await runWolt(woltFixture(x => { const g = x.options.find(o => o.values.some(v => v.name === "Hühnchen, 160 g")); g.values = g.values.filter(v => v.name !== "Hühnchen, 160 g"); }), { wolt: woRaw });
    const hb = b.out.dishes[1].proteins.find(p => p.name === "Hühnchen, 160 g");
    const c = await runWolt(woltFixture(x => { x.items = x.items.filter(i => i.name !== "Chili Sin Carne"); }), null);
    const d = await runWolt(woltFixture(x => { x.items[0].options = [...x.items[0].options, { id: "neu", option_id: x.options[0].id, name: "Deine Extras", multi_choice_config: { total_range: { min: 0, max: 5 } } }]; }));
    const e = await runWolt(woltFixture(x => { for (const i of x.items) if (i.name === "Thai Lemon Curry") i.unit_info = "500 g"; }));
    const f = await runWolt(woltFixture(x => { x.options[0].values[0].name = "Basmati Reis (300 g) und Chili sin Carne (200 g)"; }));
    return a.problems.length === 0 && pick(a.out) === pick(woRaw) && b.problems.length === 0 && !!hb && hb.notListed === true && hb.notListedSince === woRaw.fetchedAt &&
      b.out.notListed.map(x => x.name).join() === "Thai Lemon Curry: Hühnchen, 160 g" && c.problems.some(p => /„Chili Sin Carne“ nicht gefunden/.test(p)) && d.problems.some(p => /unbekannte Gruppe „Deine Extras“/.test(p)) &&
      e.problems.some(p => /Gewicht „500 g“ ≠ Summe der Standard-Zutaten im Shop \(523 g\)/.test(p)) && f.problems.some(p => /Menge anders als im Shop/.test(p));
  });
}

sect("Dean & David (Wolt, Mix Your Own Salad bar + Bowl bar)");
const rawDD = U.readJSON(__dirname + "/data/deandavid-raw.json");
const updDD = require("./deandavid-update.js");
const DD = T.DEANDAVID, DS = DD.salad, DB = DD.bowl;
const DRS = T.RESTO_BY_KEY.deandavidsalad, DRB = T.RESTO_BY_KEY.deandavidbowl;
const ddOpt = (menu, name) => menu.groups.flatMap(g => g.options).find(o => o.name === name);
const ddG = (menu, id) => menu.groups.find(g => g.id === id);
check("Registry: Dean & David Salad + Bowl (Wolt) — BYO, accurate, gemeinsame Listen (deandavid), Schalter „No dressing“ Default AN", !!DRS && !!DRB && DRS.kind === "byo" && DRB.kind === "byo" && DRS.accurate === true && DRB.accurate === true && DRS.exclusionKey === "deandavid" && DRB.exclusionKey === "deandavid" && DRS.menu === DS && DRB.menu === DB && DRS.switches.length === 1 && DRS.switches[0].id === "noDressing" && DRS.switches[0].def === true, true);
check("DEANDAVID-Block = deandavid-update.js(data/deandavid-raw.json) (Block aktuell)", (() => { const a = updDD.buildMenu(rawDD, "salad"), b = updDD.buildMenu(rawDD, "bowl"); return JSON.stringify(a.groups) === JSON.stringify(DS.groups) && JSON.stringify(b.groups) === JSON.stringify(DB.groups) && JSON.stringify(a.fixed) === JSON.stringify(DS.fixed) && JSON.stringify(b.fixed) === JSON.stringify(DB.fixed) && a.basePrice === DS.basePrice && b.basePrice === DB.basePrice && DD.ingredients.length === rawDD.ingredients.length; })(), true);
const valDD = T.bowlValidate(DD, ["salad", "bowl"]);
if (valDD.length) console.log(valDD.join("\n"));
check("bowlValidate(DEANDAVID) ohne Probleme (Salat + Bowl)", valDD.length, 0);
check("Grundpreis 7,25 € · Salat ohne Basis-Pflicht, Bowl mit · Premium Blattsalatmix fest in beiden (20 kcal, 1,4 g P)", DS.basePrice === 7.25 && DB.basePrice === 7.25 && DS.require.base === false && DB.require.base === true && DS.fixed.length === 1 && DS.fixed[0].kcal === 20 && DS.fixed[0].protein === 1.4 && DB.fixed.length === 1 && DB.fixed[0].ing === "blattsalatmix", true);
check("Salat: 5 Dressings (+5 Varianten) + „ohne Dressing/Sauce“ · Landbrot (+Variante) + „ohne Brot“ · „Extra Brot/Dressing“ nur Bestellschritt · 26 Extras", ddG(DS, "dressing").options.filter(o => !o.variant).length === 5 && ddG(DS, "dressing").options.filter(o => o.variant).length === 5 && ddG(DS, "dressing").none === "ohne Dressing/Sauce" && ddG(DS, "brot").options.length === 2 && ddG(DS, "brot").none === "ohne Brot" && ddG(DS, "extra_brot_dressing").options.length === 0 && ddG(DS, "extras").options.length === 26, true);
check("Bowl: 2 Basen (je 1×) · 4 Saucen (+4 Varianten) + „ohne Dressing“ · Landbrot · 26 Extras", ddG(DB, "basis").options.length === 2 && ddG(DB, "basis").options.every(o => o.role === "base" && o.maxQty === 1) && ddG(DB, "dressing").options.filter(o => !o.variant).length === 4 && ddG(DB, "dressing").none === "ohne Dressing" && ddG(DB, "brot").options.length === 2 && ddG(DB, "extras").options.length === 26, true);
check("Proteine (User 16.09.2026): Chicken, Lachs, Rind, Halloumi, Ziegenkäse, Schafskäse mit Rolle protein; 20 übrige Toppings extra; Wolt-Stepper bis 999", ddG(DS, "extras").options.filter(o => o.role === "protein").map(o => o.name).sort().join("|") === ["Chicken extra", "Halloumi extra", "Lachs extra", "Rind extra", "Schafskäse extra", "Ziegenkäse extra"].sort().join("|") && ddG(DS, "extras").options.filter(o => o.role === "extra").length === 20 && ddG(DS, "extras").options.every(o => o.maxQty === 999), true);
check("Werte pro Portion: Chicken extra = Hähnchen-Filetstreifen 105 kcal / 15,2 g P · Halloumi 293 kcal · Lachs = Räucherlachs 108 kcal · Geg. Kartoffeln = Roast Potatoes 136 kcal · Jasmin-Duftreis 330 kcal", ddOpt(DS, "Chicken extra").kcal === 105 && ddOpt(DS, "Chicken extra").protein === 15.2 && ddOpt(DS, "Halloumi extra").kcal === 293 && ddOpt(DS, "Lachs extra").kcal === 108 && ddOpt(DS, "Geg. Kartoffeln extra").kcal === 136 && ddOpt(DS, "Geg. Kartoffeln extra").ing === "roast_potatoes" && ddOpt(DB, "Jasmin-Duftreis").kcal === 330, true);
check("Preise laut Wolt: Lachs 4,25 € · Avocado 2,25 € · Edamame 1,25 € · Kürbis 3,75 € · Dressing und Brot 0 €", ddOpt(DS, "Lachs extra").price === 4.25 && ddOpt(DS, "Avocado extra").price === 2.25 && ddOpt(DS, "Edamame extra").price === 1.25 && ddOpt(DS, "Kürbis").price === 3.75 && ddOpt(DS, "Caesar Dressing").price === 0 && ddOpt(DS, "Mit knusprigem Landbrot").price === 0, true);
check("Varianten (User 16.09.2026): Caesar ×2 = 468 kcal für +0,80 €, Landbrot ×2 = 138 kcal für +0,30 €, mit Bestellschritten „Extra Dressing/Sauce“ / „extra Brot“", (() => { const c2 = ddOpt(DS, "Caesar Dressing + Extra Dressing/Sauce"), b2 = ddOpt(DS, "Mit knusprigem Landbrot + extra Brot"); return !!c2 && !!b2 && c2.variant === true && c2.kcal === 468 && c2.price === 0.8 && c2.orderName === "Caesar Dressing" && c2.order[0].name === "Extra Dressing/Sauce" && c2.order[0].group === "extra_brot_dressing" && b2.variant === true && b2.kcal === 138 && b2.price === 0.3 && b2.order[0].name === "extra Brot" && b2.short === "2× Landbrot"; })(), true);
check("Ohne offizielle Werte bzw. weggelassen nicht im Menü, aber dokumentiert: Pumpkin spice Gewürz, Marinierte Zwiebeln, Sonnenblumenkerne extra (User 16.09.2026)", [DS, DB].every(m => m.groups.every(g => g.options.every(o => !/Pumpkin spice|Marinierte Zwiebeln|Sonnenblumenkerne/.test(o.name)))) && rawDD._meta.noData.some(x => /Pumpkin spice Gewürz/.test(x)) && rawDD._meta.noData.some(x => /Marinierte Zwiebeln/.test(x)) && rawDD._meta.omitted.some(x => /Sonnenblumenkerne extra/.test(x) && /User 16\.09\.2026/.test(x)), true);
check("Allergenliste: kein Baustein mit Krebs- oder Weichtieren; Landbrot Gluten + Sesam, Halloumi Milch, Lachs Fisch", DD.ingredients.every(x => !x.shellfish) && rawDD._meta.shellfish.length === 0 && DD.ingredients.find(x => x.id === "landbrot").allergens.some(a => /^Gluten/.test(a)) && DD.ingredients.find(x => x.id === "landbrot").allergens.includes("Sesam") && DD.ingredients.find(x => x.id === "halloumi").allergens.includes("Milch") && DD.ingredients.find(x => x.id === "raeucherlachs").allergens.includes("Fisch"), true);
check("Ballaststoffe nicht angegeben → 0 (dokumentiert); Auffälligkeiten dokumentiert (Jasmin-Duftreis Seite 2, Räucherlachs Zucker)", DD.ingredients.every(x => x.perPortion.fibre === 0 && x.per100.fibre === 0) && /Ballaststoffe/.test(rawDD._meta.fibre) && rawDD._meta.anomalies.some(a => a.id === "jasmin_duftreis") && rawDD._meta.anomalies.some(a => a.id === "raeucherlachs"), true);
check("Filialen: Mainzer Landstraße + Tower 185 identisch, MyZeil ohne Marinierte Zwiebeln, Bockenheim ohne Salat bar", /identisch/.test(rawDD._meta.venues["deandavid-mainzer-landstrasse"]) && /identisch/.test(rawDD._meta.venues["deandavid-tower-185"]) && /Marinierte Zwiebeln/.test(rawDD._meta.venues["deandavid-myzeil"]) && /Salad bar fehlt/.test(rawDD._meta.venues["deandavid-bockenheim"]), true);
const stDS = T.defaultRestoState(DRS), stDB = T.defaultRestoState(DRB);
const runDD = (R, t, st, inc, mode, p) => T.runOptimize(R, t, mode || "macros", p || {}, st, new Set(), new Set(inc || []));
const rDS = runDD(DRS, tDef, stDS), rDB = runDD(DRB, tDef, stDB);
check("Defaults: No dressing AN, max. 5 Extras, max. 2 Portionen", stDS.sw.noDressing === true && stDS.extra.maxExtras === 5 && stDS.extra.cap === 2 && stDB.sw.noDressing === true, true);
check("Salat: ≥1 Protein, keine Basis, kein Dressing (Schalter), Blattsalatmix enthalten, Proteine ≤ 2 Portionen, Toppings je 1×", rDS.length > 0 && rDS.every(r => cntC(r, "protein") >= 1 && cntC(r, "base") === 0 && !r.dip && r.fixed.length === 1 && r.items[0].ing === "blattsalatmix" && r.parts.every(pt => T.bowlRole(pt.opt) === "protein" ? pt.qty <= 2 : pt.qty === 1)), true);
check("Bowl: genau eine Basis, ≥1 Protein", rDB.length > 0 && rDB.every(r => cntC(r, "base") === 1 && cntC(r, "protein") >= 1), true);
check("Preis = 7,25 € + Toppings + Brot-/Dressing-Varianten", [...rDS, ...rDB].every(r => Math.abs(r.price - Math.round((7.25 + r.parts.reduce((a, pt) => a + pt.opt.price * pt.qty, 0) + (r.dip ? r.dip.price : 0) + (r.side ? r.side.price : 0)) * 100) / 100) < 1e-9), true);
check("No dressing AUS → Dressing wird genutzt, wenn es passt (höchstens eines)", (() => { const r = runDD(DRS, tgt(40, 30, 45), { ...stDS, sw: { noDressing: false } }); return r.length > 0 && r.some(x => x.dip) && r.every(x => x.items.filter(y => T.bowlRole(y) === "dip").length <= 1); })(), true);
check("Pflicht „Tahini Lemon“ geht am Schalter vorbei; Pflicht Halloumi in jedem Salat", (() => { const r = runDD(DRS, tDef, stDS, ["tahini_lemon", "halloumi"]); return r.length > 0 && r.every(x => x.dip && x.dip.ing === "tahini_lemon" && x.items.some(y => y.ing === "halloumi")); })(), true);
check("Pflicht Jasmin-Duftreis: im Salat-Tab missing, im Bowl-Tab in jeder Bowl", (() => { const s1 = runDD(DRS, tDef, stDS, ["jasmin_duftreis"]); const b1 = runDD(DRB, tDef, stDB, ["jasmin_duftreis"]); return s1.length === 0 && s1.missing.join() === "jasmin_duftreis" && b1.length > 0 && b1.every(x => x.parts.some(pt => pt.opt.ing === "jasmin_duftreis")); })(), true);
check("Order Guide Salat: Item → Dressing („ohne Dressing/Sauce“) → Brot → Extras mit Mengen", (() => { const st1 = DRS.orderSteps(rDS[0]); return st1[0].v === "Mix Your Own Salad bar" && st1[1].l === "WELCHES DRESSING MÖCHTEST DU? (MYO SALAD)" && st1[1].v === "ohne Dressing/Sauce" && st1[2].l === "BROT MIT DAZU?" && st1.slice(-1)[0].l === "WÄHLE DEINE EXTRAS" && st1.slice(-1)[0].v.split(" · ").every(v => /^\d× /.test(v)); })(), true);
check("Order Guide mit Varianten: „Caesar Dressing“, „Mit knusprigem Landbrot“ und beide Extras in „EXTRA BROT/DRESSING DAZU?“", (() => { const X = n => ddOpt(DS, n); const st1 = DRS.orderSteps({ parts: [{ opt: X("Chicken extra"), qty: 1 }], side: X("Mit knusprigem Landbrot + extra Brot"), dip: X("Caesar Dressing + Extra Dressing/Sauce") }); const v = l => (st1.find(x => x.l === l) || {}).v; return v("WELCHES DRESSING MÖCHTEST DU? (MYO SALAD)") === "Caesar Dressing" && v("BROT MIT DAZU?") === "Mit knusprigem Landbrot" && v("EXTRA BROT/DRESSING DAZU?") === "extra Brot · Extra Dressing/Sauce"; })(), true);
check("Suche, Ausschluss, Pflicht: je Zutat ein Eintrag ohne Varianten; Such-Index mit Dean-&-David-Badge", (() => { const inc = T.includablesFor(DRS), ex = T.excludablesFor(DRB); return inc.filter(x => x.id === "caesar").length === 1 && !inc.some(x => /\+ /.test(x.name)) && ex.some(x => x.id === "jasmin_duftreis") && !T.SEARCH_INDEX.some(x => /\+ (Extra Dressing\/Sauce|extra Brot)$/.test(x.name)) && T.SEARCH_INDEX.some(x => x.resto === "Dean & David Salad (Wolt)" && x.name === "Halloumi extra"); })(), true);
check("All: Dean & David Salat + Bowl mit je einem Treffer und Preis", (() => { const a = T.optimizeAll(tDef, "macros", {}, 5, false); return a.filter(r => r._resto === "deandavidsalad").length === 1 && a.filter(r => r._resto === "deandavidbowl").length === 1 && a.filter(r => /^deandavid/.test(r._resto)).every(r => typeof r.price === "number"); })(), true);
let exDD = 0;
const exDDC = [[DS, tDef, "macros", {}, { cap: 2, maxExtras: 2 }], [DS, kcalT(550), "calories", { hp: true, lf: true }, { cap: 2, maxExtras: 2 }], [DB, tgt(50, 110, 20), "macros", {}, { cap: 2, maxExtras: 2 }], [DS, tgt(40, 30, 45), "macros", {}, { cap: 2, maxExtras: 2, include: ["tahini_lemon", "avocado"] }], [DB, kcalT(900), "calories", { hc: true }, { cap: 1, maxExtras: 2, maxPrice: 16 }]];
for (const [mn, tt, md, pp, oo] of exDDC) if (sameTop(rawTop(mn, tt, md, pp, oo), exhaustiveBowl(mn, tt, md, pp, oo))) exDD++;
check("Dean & David: Top 30 = vollständige Durchrechnung (Salat + Bowl, Makro/Kalorien, Pflicht, Preislimit; 5 Fälle)", exDD, exDDC.length);

// ── Subway (Wolt, Create Your Own) ──
sect("Subway (Wolt, Create Your Own)");
const SW = T.RESTO_BY_KEY.subway, SWD = T.SUBWAY, SWS = SWD.small, SWF = SWD.footlong;
const rawSW = U.readJSON(__dirname + "/data/subway-raw.json");
const updSW = require("./subway-update.js");
const subG = (menu, gid) => menu.groups.find(g => g.id === gid) || { options: [] };
const swOpt = (menu, gid, name) => subG(menu, gid).options.find(o => o.name === name);
const swIng = (menu, gid, ing) => subG(menu, gid).options.find(o => o.ing === ing && !o.variant);
const STDV = ["salat", "tomaten", "paprika", "zwiebeln", "mais"];
check("Registry: Subway (Wolt) — BYO, accurate, Listen unter „subway“, Schalter No sauce / No cheese / No seasonings / Standard veggies (alle Default AN)", !!SW && SW.kind === "byo" && SW.accurate === true && SW.platform === "Wolt" && SW.exclusionKey === "subway" && SW.name === "Subway (Wolt)" && SW.switches.map(x => x.id + ":" + x.def).join() === "noSauce:true,noCheese:true,noSeasonings:true,stdVeggies:true" && SW.switches[3].force.join() === STDV.join(), true);
check("SUBWAY-Block = subway-update.js(data/subway-raw.json) — 15-CM + Footlong (Block aktuell)", (() => { const a = updSW.buildMenu(rawSW, "small"), b = updSW.buildMenu(rawSW, "footlong"); return JSON.stringify(a.groups) === JSON.stringify(SWS.groups) && JSON.stringify(b.groups) === JSON.stringify(SWF.groups) && a.size === SWS.size && b.size === SWF.size && a.factor === 1 && b.factor === 2 && SWD.ingredients.length === rawSW.ingredients.length && SWD.stdVeggies.join() === rawSW._meta.stdVeggies.join(); })(), true);
const valSW = T.subwayValidate();
if (valSW.length) console.log(valSW.join("\n"));
check("subwayValidate ohne Probleme (beide Menüs, Footlong = 2 × 15-CM je Option)", valSW.length, 0);
check("Datensatz: alle 160 Zeilen der Nährwerttabelle in 15 Abschnitten (auch Getränke, Cookies, Wraps) — im Tracker nur Sub-Bausteine (User 16.09.2026)", rawSW.products.length === 160 && new Set(rawSW.products.map(x => x.section)).size === 15 && ["Getränke", "Cookies", "Wraps", "Salads", "Baked Potato"].every(sec => rawSW.products.some(x => x.section === sec)) && ![SWS, SWF].some(m => m.groups.some(g => g.options.some(o => /Cookie|Pepsi|Wrap|Potato/.test(o.name)))), true);
check("Subs: 11 Create-Your-Own-Artikel (+ 10 „Extra Fleisch / Protein“-Varianten, nicht bei Veggie Delite®); Italian B.M.T.®, Salami, Tuna raus (User 16.09.2026)", (() => {
  const subs = subG(SWS, "sub").options, names = subs.filter(o => !o.variant).map(o => o.name);
  return names.join("|") === "Beef Chili|Chicken Teriyaki|Plant-based Chicken Teriyaki|Chicken Fajita|Chicken Tandoori|Pulled Chicken Breast|Philly Beef & Cheese|BBQ Rib|Ham|Spicy Vegan Patty|Veggie Delite®" && subs.filter(o => o.variant).length === 10 && !subs.some(o => o.variant && o.ing === "veggie_delite")
    && !subs.some(o => /B\.M\.T|^Salami|^Tuna/.test(o.name)) && rawSW._meta.removed.length === 3 && ["Italian B.M.T.®", "Salami", "Tuna"].every(n => rawSW._meta.removed.some(x => x.startsWith(n + " ")));
})(), true);
check("Ohne offizielle Werte nicht im Tracker, aber dokumentiert: BBQ Pulled Pork/Plant, Dölicious, Nacho Chicken Classic, Sour Cream, Pulled Pork/Plant, Meersalz, Pfefferkörner", ["BBQ Pulled Pork", "BBQ Pulled Plant", "Plant-based Dölicious Chicken (V)", "Nacho Chicken Classic", "Sour Cream", "Pulled Pork", "Pulled Plant", "Meersalz", "Pfefferkörner"].every(n => rawSW._meta.noData.some(x => x.includes("„" + n + "“")) && ![SWS, SWF].some(m => m.groups.some(g => g.options.some(o => o.name === n)))) && ["BBQ Pulled Pork", "Dölicious", "Nacho Chicken Classic", "Sour Cream", "Meersalz"].every(n => T.SUBWAY_NOTE.includes(n.replace("Dölicious", "Dölicious Chicken"))), true);
check("Nie (User 16.09.2026): Extras ohne Extra Käse, Cheddar, Doritos Nacho Cheese, Mozzarella-Emmental-Mix; Käse nur Scheibenkäse, Cheddar, Mozzarella-Emmental-Mix (nie Frischkäse, Vegan Cheese)", [SWS, SWF].every(m => subG(m, "extras").options.map(o => o.name).join("|") === "Bacon|Chicken Teriyaki|Frischkäse|Tuna|Peperoni-Salami|Ham" && subG(m, "kaese").options.map(o => o.name).join("|") === "Scheibenkäse|Cheddar|Mozzarella-Emmental-Mix") && ["Extra Käse", "Doritos Nacho Cheese", "Vegan Cheese"].every(n => rawSW._meta.never.some(x => x.includes("„" + n + "“"))), true);
check("Preise (Wolt Zeil = Liste des Users): Beef Chili 9,79/16,79 € · Ham 7,59/13,19 € · Veggie Delite® 6,49/11,69 € · Extra Fleisch +2,19/+4,29 € · Glutenfrei +1,49/+2,89 € · Peperoni-Salami 1,69/3,39 € · Saucen 0 €", swOpt(SWS, "sub", "Beef Chili").price === 9.79 && swOpt(SWF, "sub", "Beef Chili").price === 16.79 && swOpt(SWS, "sub", "Ham").price === 7.59 && swOpt(SWF, "sub", "Ham").price === 13.19 && swOpt(SWS, "sub", "Veggie Delite®").price === 6.49 && swOpt(SWF, "sub", "Veggie Delite®").price === 11.69 && swOpt(SWS, "sub", "Ham + Extra Fleisch / Protein").price === 9.78 && swOpt(SWF, "sub", "Ham + Extra Fleisch / Protein").price === 17.48 && swOpt(SWS, "brot", "Glutenfrei").price === 1.49 && swOpt(SWF, "brot", "Glutenfrei").price === 2.89 && swOpt(SWS, "extras", "Peperoni-Salami").price === 1.69 && swOpt(SWF, "extras", "Peperoni-Salami").price === 3.39 && subG(SWS, "saucen").options.every(o => o.price === 0) && rawSW._meta.userPrices === "alle 18 Preise wie in der Liste des Users", true);
check("Nährwerte je Portion (15-CM) und ×2 (Footlong): Italian 190/380 kcal · Beef Chili 114/228 · Ham 34 (+ Extra Fleisch 68) · Veggie Delite® 0 · Eisbergsalat = Salat 1,5 · Rote Paprika = Paprika 3 · Scheibenkäse 42", swOpt(SWS, "brot", "Italian").kcal === 190 && swOpt(SWF, "brot", "Italian").kcal === 380 && swOpt(SWS, "sub", "Beef Chili").kcal === 114 && swOpt(SWF, "sub", "Beef Chili").kcal === 228 && swOpt(SWS, "sub", "Ham").kcal === 34 && swOpt(SWS, "sub", "Ham + Extra Fleisch / Protein").kcal === 68 && T.KEYS.every(k => swOpt(SWS, "sub", "Veggie Delite®")[k] === 0) && swOpt(SWS, "veggies", "Eisbergsalat").kcal === 1.5 && swOpt(SWS, "veggies", "Eisbergsalat").ing === "salat" && swOpt(SWS, "veggies", "Rote Paprika").kcal === 3 && swOpt(SWS, "kaese", "Scheibenkäse").kcal === 42, true);
check("Garlic & Herb (Vegan) gesperrt (Portion widerspricht 100 g): im Datensatz, nie im Menü, Auffälligkeit dokumentiert", SWD.ingredients.find(x => x.id === "garlic_herb").blocked === true && T.SUBWAY_BLOCKED.has("garlic_herb") && ![SWS, SWF].some(m => m.groups.some(g => g.options.some(o => o.ing === "garlic_herb"))) && rawSW._meta.anomalies.some(a => /Garlic/.test(a.name)) && rawSW._meta.blocked.length === 1 && subG(SWS, "saucen").options.length === 11, true);
check("Wolt-Grenzen: Brot + Sub genau 1 · Käse 0–1 · Extras bis 15 (Extras-Chip) · Veggies/Saucen/Seasonings eigene Grenze (Saucen 2 bzw. Footlong 3, Plant-based Chicken Teriyaki Footlong 2) · Veggies nur pick", subG(SWS, "brot").max === 1 && subG(SWS, "sub").max === 1 && subG(SWS, "kaese").max === 1 && subG(SWS, "extras").max === 15 && !subG(SWS, "extras").own && ["veggies", "saucen", "seasonings"].every(g => subG(SWS, g).own && subG(SWF, g).own) && subG(SWS, "saucen").max === 2 && subG(SWF, "saucen").max === 3 && swOpt(SWF, "sub", "Plant-based Chicken Teriyaki").groupMax.saucen === 2 && !swOpt(SWS, "sub", "Plant-based Chicken Teriyaki").groupMax && subG(SWS, "veggies").options.length === 10 && subG(SWS, "veggies").options.every(o => o.pick) && ![SWS, SWF].some(m => m.groups.some(g => g.id !== "veggies" && g.options.some(o => o.pick))), true);
check("„ohne …“ je Sub laut Wolt: Beef Chili „ohne Käse“, Ham ohne Käse-Option, Chicken Tandoori „ohne Saucen“, BBQ Rib „ohne Seasonings“, alle „ohne Veggies“", swOpt(SWS, "sub", "Beef Chili").none.kaese === "ohne Käse" && !swOpt(SWS, "sub", "Ham").none.kaese && swOpt(SWS, "sub", "Chicken Tandoori").none.saucen === "ohne Saucen" && swOpt(SWS, "sub", "BBQ Rib").none.seasonings === "ohne Seasonings" && subG(SWS, "sub").options.every(o => o.none.veggies === "ohne Veggies"), true);
check("Frischkäse (Extra) zählt für „No sauce“ (User 16.09.2026); Standard-Veggies = Eisbergsalat, Tomaten, Rote Paprika, Rote Zwiebeln, Mais", swOpt(SWS, "extras", "Frischkäse").sauce === true && subG(SWS, "extras").options.filter(o => o.sauce).length === 1 && STDV.map(id => swIng(SWS, "veggies", id).name).join("|") === "Eisbergsalat|Tomaten|Rote Paprika|Rote Zwiebeln|Mais", true);
check("_meta: Entscheidungen mit Datum, Annahmen, Filialvergleich (Skyline Plaza + Nordwestzentrum), Auffälligkeiten (Vollkornbrot Salz, Bacon Zucker)", rawSW._meta.decisions.length >= 6 && rawSW._meta.decisions.every(d => /^User 16[.]09[.]2026/.test(d)) && rawSW._meta.assumptions.some(a => /Standard veggies/.test(a)) && /Beef Chili/.test(rawSW._meta.venues["subway-franfurt-skyline-plaza"]) && /Ham/.test(rawSW._meta.venues["subway-frankfurt-nordwestzentrum"]) && rawSW._meta.anomalies.some(a => a.name === "Vollkornbrot") && rawSW._meta.anomalies.some(a => a.name === "Bacon") && /Footlong/.test(rawSW._meta.basis), true);
const stSW = T.defaultRestoState(SW);
const swSt = (extra, sw) => ({ ...stSW, extra: { ...stSW.extra, ...(extra || {}) }, sw: { ...stSW.sw, ...(sw || {}) } });
const runSW = (t, st, ex, inc, mode, p) => T.runOptimize(SW, t, mode || "macros", p || {}, st || stSW, new Set(ex || []), new Set(inc || []));
const swOpts = r => [...r.parts.map(pt => pt.opt), r.side, r.dip].filter(Boolean);
const swPrice = r => Math.round(swOpts(r).reduce((a, o) => a + o.price, 0) * 100) / 100;
const rSW = runSW(tDef);
check("Defaults: 15-CM, alle Brote und Subs, max. 5 Extras; No sauce, No cheese, No seasonings (User 16.09.2026), Standard veggies AN", stSW.extra.size === "small" && stSW.extra.breads.length === 0 && stSW.extra.subs.length === 0 && stSW.extra.maxExtras === 5 && stSW.sw.noSauce && stSW.sw.noCheese && stSW.sw.noSeasonings && stSW.sw.stdVeggies, true);
check("Standard: je 1 Sub + 1 Brot, kein Käse, keine Sauce, keine Seasonings, kein Frischkäse, genau die 5 Standard-Veggies, Extras ≤ 5, Preis = Σ Optionen, size 15-CM", rSW.length > 0 && rSW.every(r => cntC(r, "protein") === 1 && cntC(r, "base") === 1 && !r.side && inG(r, "saucen") === 0 && inG(r, "seasonings") === 0 && !swOpts(r).some(o => o.sauce) && swOpts(r).filter(o => o.group === "veggies").map(o => o.ing).sort().join() === STDV.slice().sort().join() && inG(r, "extras") <= 5 && Math.abs(r.price - swPrice(r)) < 1e-9 && r.size === "15-CM"), true);
const rSWmany = [tgt(90, 80, 20), tgt(60, 40, 30), tgt(120, 150, 40), tgt(40, 100, 10)].flatMap(tt => runSW(tt, swSt({ maxExtras: 6 })));
check("nie Sub + gleichnamiges Extra (Ham, Chicken Teriyaki) — doppelt nur über „Extra Fleisch / Protein“; Ham als Extra auf anderen Subs möglich", rSWmany.every(r => { const sub = swOpts(r).find(o => o.group === "sub"); return !swOpts(r).some(o => o.group === "extras" && o.ing === sub.ing); }) && rSWmany.some(r => swOpts(r).some(o => o.group === "extras" && o.ing === "ham")), true);
check("Footlong: Werte = 2 × dieselbe Zusammenstellung in 15-CM, Footlong-Preise, Untertitel „Footlong“", (() => { const r = runSW(tgt(100, 160, 35), swSt({ size: "footlong" })); const small = new Map(SWS.groups.flatMap(g => g.options.map(o => [o.id, o]))); return r.length > 0 && r.every(x => { const n2 = T.sumN(x.items.map(o => small.get(o.id.replace(/^fl_/, ""))), 2); return x.items.every(o => /^fl_/.test(o.id)) && T.KEYS.every(k => Math.abs(n2[k] - x.nutrition[k]) < 1e-6) && Math.abs(x.price - swPrice(x)) < 1e-9 && x.size === SWF.size; }) && SW.panelSubtitle(r[0]).includes("Footlong"); })(), true);
check("No sauce AUS: Saucen genutzt (≤ 2 bei 15-CM, ≤ 3 bei Footlong), Frischkäse möglich", (() => { const a = runSW(tgt(40, 80, 40), swSt({}, { noSauce: false })); const b = runSW(tgt(60, 150, 70), swSt({ size: "footlong" }, { noSauce: false })); return a.some(r => inG(r, "saucen") > 0) && a.every(r => inG(r, "saucen") <= 2) && b.some(r => inG(r, "saucen") === 3) && b.every(r => inG(r, "saucen") <= 3); })(), true);
check("Footlong Plant-based Chicken Teriyaki: höchstens 2 Saucen (Wolt)", (() => { const r = runSW(tgt(60, 150, 70), swSt({ size: "footlong", subs: ["pb_chicken_teriyaki"] }, { noSauce: false })); return r.length > 0 && r.every(x => inG(x, "saucen") <= 2 && swOpts(x).some(o => o.ing === "pb_chicken_teriyaki")) && r.some(x => inG(x, "saucen") === 2); })(), true);
check("No cheese AUS: höchstens ein Käse (Scheibenkäse, Cheddar oder Mozzarella-Emmental-Mix), wird genutzt, wenn er passt", (() => { const r = runSW(tgt(40, 60, 30), swSt({}, { noCheese: false })); return r.some(x => x.side) && r.every(x => !x.side || ["scheibenkaese", "cheddar", "mozzarella_emmental_mix"].includes(x.side.ing)); })(), true);
check("No seasonings AUS: Röstzwiebeln möglich; bei AN nie — als Pflicht trotzdem in jedem Sub", (() => { const tt = tgt(50, 90, 25); const off = runSW(tt, swSt({}, { noSeasonings: false })), on = runSW(tt), pick = runSW(tDef, stSW, null, ["roestzwiebeln"]); return off.some(r => inG(r, "seasonings") > 0) && on.every(r => inG(r, "seasonings") === 0) && pick.length > 0 && pick.every(r => swOpts(r).some(o => o.ing === "roestzwiebeln")); })(), true);
check("Standard veggies AUS → keine Veggies; Pflicht Jalapeños → nur Jalapeños", runSW(tDef, swSt({}, { stdVeggies: false })).every(r => inG(r, "veggies") === 0) && runSW(tDef, swSt({}, { stdVeggies: false }), null, ["jalapenos"]).every(r => swOpts(r).filter(o => o.group === "veggies").map(o => o.ing).join() === "jalapenos"), true);
check("Brot- und Sub-Chips: nur die gewählten (Italian/Honey Oat · Ham/Chicken Fajita)", (() => { const r = runSW(tDef, swSt({ breads: ["italian", "honey_oat"], subs: ["ham", "chicken_fajita"] })); return r.length > 0 && r.every(x => ["italian", "honey_oat"].includes(swOpts(x).find(o => o.group === "brot").ing) && ["ham", "chicken_fajita"].includes(swOpts(x).find(o => o.group === "sub").ing)); })(), true);
check("Ausschluss: Tomaten fehlen in den Standard-Veggies; Ham weder als Sub noch als Extra", runSW(tDef, stSW, ["tomaten"]).every(r => swOpts(r).filter(o => o.group === "veggies").length === 4 && !swOpts(r).some(o => o.ing === "tomaten")) && rSWmany.length > 0 && [tgt(90, 80, 20), tgt(40, 60, 12)].every(tt => runSW(tt, swSt({ maxExtras: 6 }), ["ham"]).every(r => !swOpts(r).some(o => o.ing === "ham"))), true);
check("Pflicht: Chipotle Southwest trotz „No sauce“ in jedem Sub; 3 Saucen bei 15-CM → conflict; Käse-Pflicht trotz „No cheese“", (() => { const a = runSW(tDef, stSW, null, ["chipotle_southwest"]); const b = runSW(tDef, stSW, null, ["chipotle_southwest", "sweet_onion", "ketchup"]); const c = runSW(tDef, stSW, null, ["cheddar"]); return a.length > 0 && a.every(r => swOpts(r).some(o => o.ing === "chipotle_southwest")) && b.length === 0 && b.conflict.length === 3 && c.length > 0 && c.every(r => r.side && r.side.ing === "cheddar"); })(), true);
check("Preislimit 9 €: Ergebnisse, keines teurer", (() => { const r = runSW({ ...tDef, maxPrice: 9 }); return r.length > 0 && r.every(x => x.price <= 9 + 1e-9); })(), true);
const X15 = (gid, name) => swOpt(SWS, gid, name);
const selBC = { parts: [{ opt: X15("brot", "Italian"), qty: 1 }, { opt: X15("sub", "Beef Chili + Extra Fleisch / Protein"), qty: 1 }, { opt: X15("extras", "Bacon"), qty: 1 }, ...STDV.map(id => ({ opt: swIng(SWS, "veggies", id), qty: 1 }))], side: null, dip: null, size: SWS.size, price: 0 };
check("Order Guide: Beef Chili → Deine Größe → Brot → Zubereitungsart → Käse „ohne Käse“ → Extras (Extra Fleisch zuerst) → Veggies", SW.orderSteps(selBC).map(x => x.l + ": " + x.v).join(" | ") === "Item: Beef Chili | Deine Größe: Beef Chili - 15-CM | Brot: Italian | Zubereitungsart: Getoastet or Ungetoastet (your choice) | Käse: ohne Käse | Extras: Extra Fleisch / Protein · Bacon | Veggies: Eisbergsalat · Tomaten · Rote Paprika · Rote Zwiebeln · Mais", true);
check("Order Guide Footlong: Ham ohne Käse-Schritt, Chicken Tandoori „Saucen: ohne Saucen“, ohne Veggies „ohne Veggies“", (() => {
check("Subway: keine Doppel-Anordnungen (Ham-Sub + Chicken Teriyaki = Chicken-Teriyaki-Sub + Ham → nur die günstigere)", (() => { const r = [tgt(40, 50, 10), tgt(45, 60, 12), tgt(60, 50, 15)].map(tt => runSW(tt, swSt({ subs: ["ham", "chicken_teriyaki"], maxExtras: 3 }))); return r.every(list => list.length > 0 && new Set(list.map(T.bowlSameKey)).size === list.length) && r.some(list => list.some(x => swOpts(x).some(o => o.group === "sub" && o.ing === "ham") && swOpts(x).some(o => o.group === "extras" && o.ing === "chicken_teriyaki"))) && r.every(list => !list.some(x => swOpts(x).some(o => o.group === "sub" && o.ing === "chicken_teriyaki" && !o.variant) && swOpts(x).some(o => o.group === "extras" && o.ing === "ham") && swOpts(x).filter(o => o.group === "extras").length === 1 && x.parts.length === 2 + 5)); })(), true);
// Veggies nachträglich im Detail-Panel (User 16.09.2026, wie „Salad“ im London-Tool)
check("subwaySetVeggies: gleiche Veggies → identische Nährwerte, Preis, Teile; key bleibt", [tDef, tgt(90, 120, 30)].flatMap(tt => [runSW(tt).slice(0, 4), runSW(tt, swSt({ size: "footlong" }, { noSauce: false })).slice(0, 4)]).flat().every(r => { const r2 = T.subwaySetVeggies(r, T.subwayVeggieIngs(r)); return r2 !== r && r2.key === r.key && JSON.stringify(r2.nutrition) === JSON.stringify(r.nutrition) && r2.price === r.price && r2.parts.map(pt => pt.opt.id + "x" + pt.qty).join() === r.parts.map(pt => pt.opt.id + "x" + pt.qty).join(); }), true);
check("subwaySetVeggies: Oliven + Jalapeños dazu, Tomaten weg → Nährwerte = Summe der Teile, Veggies in Wolt-Reihenfolge, Order Guide passt; alles weg → „ohne Veggies“", (() => {
  const r = runSW(tDef)[0], cur = T.subwayVeggieIngs(r);
  const r2 = T.subwaySetVeggies(r, [...cur.filter(x => x !== "tomaten"), "jalapenos", "oliven"]);
  const items = [...r2.parts.flatMap(pt => Array(pt.qty).fill(pt.opt)), r2.side, r2.dip].filter(Boolean);
  const exp = T.sumN(items, 1), veg = r2.parts.filter(pt => pt.opt.group === "veggies").map(pt => pt.opt.name).join(" · ");
  const r3 = T.subwaySetVeggies(r2, []);
  const vStep = sel => (SW.orderSteps(sel).find(x => x.l === "Veggies") || {}).v;
  const d = T.KEYS.every(k => Math.abs(r2.nutrition[k] - Math.round((r.nutrition[k] - swIng(SWS, "veggies", "tomaten")[k] + swIng(SWS, "veggies", "jalapenos")[k] + swIng(SWS, "veggies", "oliven")[k]) * 10) / 10) < 0.11);
  return JSON.stringify(r2.nutrition) === JSON.stringify(exp) && d && veg === "Eisbergsalat · Rote Paprika · Rote Zwiebeln · Schwarze Oliven · Jalapeños · Mais" && vStep(r2) === veg && vStep(r3) === "ohne Veggies" && r3.parts.every(pt => pt.opt.group !== "veggies") && r3.price === r.price
    && T.subwayVeggieIngs(T.subwaySetVeggies(r3, STDV)).slice().sort().join() === STDV.slice().sort().join() && JSON.stringify(T.subwaySetVeggies(r3, cur).nutrition) === JSON.stringify(r.nutrition);
})(), true);
check("subwaySetVeggies Footlong: nimmt die Footlong-Veggies (Werte ×2)", (() => { const r = runSW(tgt(100, 160, 35), swSt({ size: "footlong" }))[0]; const r2 = T.subwaySetVeggies(r, ["gurken"]); const v = r2.parts.filter(pt => pt.opt.group === "veggies").map(pt => pt.opt); return v.length === 1 && v[0].id === "fl_" + swIng(SWS, "veggies", "gurken").id && v[0].kcal === 2 * swIng(SWS, "veggies", "gurken").kcal && r2.size === r.size; })(), true);
  const XF = (gid, name) => swOpt(SWF, gid, name);
  const ham = SW.orderSteps({ parts: [{ opt: XF("brot", "Honey Oat"), qty: 1 }, { opt: XF("sub", "Ham"), qty: 1 }], side: null, dip: null, size: SWF.size });
  const tan = SW.orderSteps({ parts: [{ opt: XF("brot", "Sesam"), qty: 1 }, { opt: XF("sub", "Chicken Tandoori"), qty: 1 }], side: XF("kaese", "Cheddar"), dip: null, size: SWF.size });
  const v = (st1, l) => (st1.find(x => x.l === l) || {}).v;
  return v(ham, "Deine Größe") === "Ham - FOOTLONG (30-CM)" && v(ham, "Käse") === undefined && v(ham, "Saucen") === undefined && v(ham, "Veggies") === "ohne Veggies" && v(tan, "Saucen") === "ohne Saucen" && v(tan, "Käse") === "Cheddar";
})(), true);
check("Zusammenfassung: Sub zuerst („2× …“ bei Extra Fleisch), dann Brot, Käse, Extras, Saucen, Seasonings; Veggies nicht", T.subwaySummary({ ...selBC, side: X15("kaese", "Cheddar"), parts: [...selBC.parts, { opt: X15("saucen", "Ketchup"), qty: 1 }, { opt: X15("seasonings", "Röstzwiebeln"), qty: 1 }] }) === "2× Beef Chili + Italian + Cheddar + Bacon + Ketchup + Röstzwiebeln" && T.summarizeResult(SW, rSW[0]) === T.subwaySummary(rSW[0]), true);
check("Suche, Ausschluss, Pflicht: Such-Index je Größe („Italian (Brot, Footlong)“ 380 kcal), ohne Varianten/Garlic/0-Werte; Pflicht ohne Brot/Sub; Ausschluss mit Subs und Broten", (() => {
  const idx = T.SEARCH_INDEX.filter(x => x.resto === "Subway (Wolt)"), inc = T.includablesFor(SW), ex = T.excludablesFor(SW);
  return idx.some(x => x.name === "Italian (Brot, 15-CM)" && x.kcal === 190) && idx.some(x => x.name === "Italian (Brot, Footlong)" && x.kcal === 380) && idx.some(x => x.name === "Ham (sub protein, 15-CM)") && !idx.some(x => /Extra Fleisch|Garlic|Veggie Delite/.test(x.name))
    && !inc.some(x => ["base", "protein"].includes(x.role)) && inc.some(x => x.id === "salat" && x.name === "Eisbergsalat") && inc.find(x => x.id === "ham").role === "extra" && !inc.some(x => x.id === "garlic_herb")
    && ex.some(x => x.id === "italian") && ex.some(x => x.id === "veggie_delite") && new Set(ex.map(x => x.id)).size === ex.length && !ex.some(x => x.id === "garlic_herb");
})(), true);
check("All: Subway mit einem Treffer und Preis", (() => { const a = T.optimizeAll(tDef, "macros", {}, 5, false); return a.filter(r => r._resto === "subway").length === 1 && a.filter(r => r._resto === "subway").every(r => typeof r.price === "number"); })(), true);
const swKeep = x => (T.bowlRole(x) !== "protein" || ["ham", "chicken_teriyaki", "pb_chicken_teriyaki", "chicken_fajita", "veggie_delite"].includes(x.ing)) && (T.bowlRole(x) !== "base" || ["italian", "honey_oat"].includes(x.ing)) && (x.group !== "saucen" || ["chipotle_southwest", "sweet_onion", "lite_mayonnaise", "balsamic_vinegar"].includes(x.ing));
const swExCases = [[SWS, tDef, "macros", {}, { cap: 1, maxExtras: 3, keep: swKeep, include: STDV }], [SWF, tgt(90, 150, 35), "macros", {}, { cap: 1, maxExtras: 3, keep: swKeep, include: STDV }], [SWF, kcalT(1100), "calories", { hp: true, lf: true }, { cap: 1, maxExtras: 2, keep: swKeep }], [SWS, kcalT(550), "calories", {}, { cap: 1, maxExtras: 3, keep: swKeep, include: ["ham", "scheibenkaese"] }], [SWS, tgt(50, 70, 25), "macros", {}, { cap: 1, maxExtras: 3, keep: swKeep, maxPrice: 12 }]];
let exSWr = 0;
for (const [mn, tt, md, pp, oo] of swExCases) if (sameTop(subRaw(mn, tt, md, pp, oo), exhaustiveSubway(mn, tt, md, pp, oo))) exSWr++;
check("Subway exakt: Top 30 = Durchrechnung je Sub (echte Daten, 15-CM + Footlong, Makro/Kalorien, Pflicht, Preislimit; 5 Fälle)", exSWr, swExCases.length);
check("Laufzeit: Standard (15-CM + Footlong) und Footlong mit Saucen + Käse + 6 Extras bleiben im Zeitbudget (kein approx)", !rSW.approx && !runSW(tgt(120, 170, 45), swSt({ size: "footlong" })).approx && !runSW(tgt(90, 160, 35), swSt({ size: "footlong", maxExtras: 6 }, { noSauce: false, noCheese: false })).approx && !runSW(kcalT(1200), swSt({ size: "footlong", maxExtras: 6 }, { noSauce: false, noCheese: false }), null, null, "calories", { hp: true }).approx, true);

// ── McDonald's (Wolt, à la carte) ──
sect("McDonald's (Wolt, à la carte)");
const MC = T.RESTO_BY_KEY.mcdonalds, MCD = T.MCDONALDS, MCA = T.MCDONALDS_ALL, MCALL = T.RESTO_BY_KEY.mcdonaldsall;
const rawMC = U.readJSON(__dirname + "/data/mcdonalds-raw.json");
const ctlMC = U.readJSON(__dirname + "/data/mcdonalds-anzeige.json");
const updMC = require("./mcdonalds-update.js");
const crawlMC = require("./mcdonalds-crawl.js");
const mcItem = name => MCD.items.find(x => x.name === name);
const mcSite = name => rawMC.products.find(p => p.listName === name);
const mcAll = name => MCA.items.find(x => x.name === name);
const mcMac = x => [x.kcal, x.protein, x.carbs, x.fat].join("/");
const mcDisp = p => ctlMC.pages.find(d => d[0] === crawlMC.sitePath(p.page));
check("Registry: McDonald's (Wolt) — à la carte, accurate, Schalter „No sauces & dressings“ Default AN, Desserts-Chip aus", !!MC && MC.kind === "ac" && MC.accurate === true && MC.platform === "Wolt" && MC.name === "McDonald's (Wolt)" && MC.switches.length === 1 && MC.switches[0].id === "noSauce" && MC.switches[0].def === true && MCD.cats.map(c => c.id + ":" + c.on).join() === "burger:true,mcwrap:true,nuggets:true,beilagen:true,desserts:false", true);
check("MCDONALDS- und MCDONALDS_ALL-Block = mcdonalds-update.js(data/mcdonalds-raw.json) (Block aktuell)", (() => {
  const d = updMC.buildData(rawMC), a = updMC.buildAll(rawMC);
  return JSON.stringify(d) === JSON.stringify({ asOf: MCD.asOf, noData: MCD.noData, amountDiffs: MCD.amountDiffs, idFixes: MCD.idFixes, dbOnly: MCD.dbOnly, blocked: MCD.blocked, cats: MCD.cats, items: MCD.items }) &&
    JSON.stringify(a) === JSON.stringify({ asOf: MCA.asOf, readAt: MCA.readAt, pages: MCA.pages, idFixes: MCA.idFixes, dbOnly: MCA.dbOnly, blocked: MCA.blocked, cats: MCA.cats, items: MCA.items });
})(), true);
check("Wolt: 71 bestellbare Produkte im Tracker (Stand 06.12.2026: 73 bei Wolt, 2 gesperrt), jedes mit Wolt-Preis und den offiziellen Werten der Website (Big Mac® 6,99 €, Hamburger 2,79 €, Pommes Frites Groß 463 kcal, 9 Chicken McNuggets® 401 kcal)", MCD.items.length === 71 && rawMC.wolt.items.length === 73 && MCD.items.every(x => typeof x.price === "number" && x.price > 0) &&
  mcItem("Big Mac®").price === 6.99 && mcItem("Hamburger").price === 2.79 && T.KEYS.every(k => mcItem("Big Mac®")[k] === mcSite("Big Mac®").perServing[k]) && mcItem("Pommes Frites Groß").kcal === 463 && mcItem("9 Chicken McNuggets®").kcal === 401 &&
  MCD.items.every(x => { const w = rawMC.wolt.items.find(i => i.name === x.name), p = w && rawMC.products.find(q => q.siteId === w.siteId); return !!p && T.KEYS.every(k => x[k] === p.perServing[k]); }), true);
check("Neue Winter-Produkte bei Wolt mit Website-Werten (kcal/E/KH/F) und Preis: Big Rösti 875/38/60/53 8,79 € (= „Big Rösti Original“), McChicken® 451/18/49/20 5,99 €, Fish Filet Classic 393/17/40/18 5,49 €, McCrispy® Truffle Style 780/36/59/43 6,89 €, Chicken Box 1126/62/73/66 11,99 € (3 Saucen: Ohne Sauce), Curly Fries 458/6/55/23 4,69 € (Sauce: Ohne Sauce), 5 Käsespätzle Snackers 384/14/36/20, Wichtel Mystery Sauce 25ml 44 kcal (Sauce)",
  mcMac(mcItem("Big Rösti")) === "875/38/60/53" && mcItem("Big Rösti").price === 8.79 && rawMC._meta.mapping["Big Rösti"] === "Big Rösti Original" && mcMac(mcItem("McChicken®")) === "451/18/49/20" && mcItem("McChicken®").price === 5.99 &&
  mcMac(mcItem("Fish Filet Classic")) === "393/17/40/18" && mcMac(mcItem("McCrispy® Truffle Style")) === "780/36/59/43" && mcMac(mcItem("Chicken Box")) === "1126/62/73/66" && mcItem("Chicken Box").price === 11.99 &&
  mcItem("Chicken Box").orderNote === "Sauce 1/3, Sauce 2/3, Sauce 3/3: Ohne Sauce" && mcMac(mcItem("Curly Fries")) === "458/6/55/23" && mcItem("Curly Fries").orderNote === "Sauce: Ohne Sauce" &&
  mcMac(mcItem("5 Käsespätzle Snackers")) === "384/14/36/20" && mcItem("Wichtel Mystery Sauce 25ml").kcal === 44 && mcItem("Wichtel Mystery Sauce 25ml").sauce === true, true);
check("Falsche Produktnummer auf mcdonalds.com (06.12.2026): die Seiten von Big Rösti Alpenwinter (Nummer 203417) und Big Rösti No Bacon (203421) zeigen die Werte des McCrispy® Truffle Style (780 kcal, im Browser abgelesen) — der Tracker nimmt ihre eigenen Einträge 203434 (882 kcal / 33 g E) und 203438 (750 / 30), dokumentiert in _meta.idFixes", (() => {
  const fx = n => rawMC._meta.idFixes.find(f => f.name === n), a = fx("Big Rösti Alpenwinter"), b = fx("Big Rösti No Bacon");
  const da = mcDisp(mcSite("Big Rösti Alpenwinter")), db = mcDisp(mcSite("Big Rösti No Bacon"));
  return a.pageId === 203417 && a.apiId === 203434 && b.pageId === 203421 && b.apiId === 203438 && a.pageShows === "McCrispy® Truffle Style" && b.pageShows === "McCrispy® Truffle Style" &&
    mcMac(mcItem("Big Rösti Alpenwinter")) === "882/33/64/54" && mcMac(mcItem("Big Rösti No Bacon")) === "750/30/57/44" && mcSite("Big Rösti Alpenwinter").pageId === 203417 && mcSite("Big Rösti Alpenwinter").siteId === 203434 &&
    da[1] === 203417 && da[2][2] === 780 && db[1] === 203421 && db[2][2] === 780 && /Big Rösti No Bacon and Big Rösti Alpenwinter: their pages on mcdonalds\.com show the values of the McCrispy® Truffle Style \(wrong product number\)/.test(MC.note);
})(), true);
check("Nur in McDonald's Nährwert-Datenbank: McShaker® Fries Cheesy Style (Wolt 4,59 €; mcdonalds.com listet nur die Cheeseburger Style mit anderer Würzmischung) = Eintrag 203199: 161 g, 483 kcal / 5,4 g E / 57 g KH / 24 g F — dokumentiert, im Hinweis genannt; ohne Werte bleibt bei Wolt nichts", (() => {
  const p = mcSite("McShaker® Fries Cheesy Style"), d = rawMC._meta.dbOnly.find(x => x.name === "McShaker® Fries Cheesy Style"), cb = mcSite("McShaker® Fries Cheeseburger Style");
  return !!p && p.dbOnly === true && p.page === null && p.siteId === 203199 && p.servingG === 161 && !!d && d.apiId === 203199 && mcMac(mcItem("McShaker® Fries Cheesy Style")) === "483/5.4/57/24" && mcItem("McShaker® Fries Cheesy Style").price === 4.59 &&
    !!cb && cb.perServing.kcal === 467 && !rawMC.wolt.items.some(i => i.siteId === cb.siteId) && MCD.dbOnly.join() === "McShaker® Fries Cheesy Style" && /McShaker® Fries Cheesy Style: not listed on mcdonalds\.com, but in McDonald's nutrition database/.test(MC.note) && MCD.noData.length === 0 && rawMC._meta.noData.length === 0;
})(), true);
check("Anzeige-Kontrolle (User 06.12.2026: „Schaue die Nährwerte aller Produkte zu 100 % nach“): alle 165 Produktseiten im Browser abgelesen (data/mcdonalds-anzeige.json, Prüfsumme stimmt) — je Seite Portionsgröße, kJ und alle Werte je Portion und je 100 g; jedes Website-Produkt hat seine Ablesung und sie zeigt genau die Werte des Trackers (außer den zwei Seiten mit falscher Nummer)", (() => {
  const pages = rawMC.products.filter(p => p.page);
  const okAll = pages.every(p => { const d = mcDisp(p); if (!d) return false; if (p.pageId) return d[1] === p.pageId; return d[1] === p.siteId && d[2][0] === p.servingG && d[2][1] === p.kj && T.KEYS.every((k, i) => d[2][i + 2] === p.perServing[k]); });
  return ctlMC.pages.length === 165 && pages.length === 165 && crawlMC.controlHash(ctlMC.pages) === ctlMC.sha256 && ctlMC.readAt === "2026-12-06" && okAll &&
    rawMC._meta.displayControl.pages === 165 && rawMC._meta.displayControl.checked === 165 && rawMC._meta.displayControl.values === 3135 && ctlMC.pages.every(d => d[2].length === 10 && d[3].length === 9) &&
    MCA.readAt === "2026-12-06" && MCA.pages === 165 && MCD.items.every(x => { const w = rawMC.wolt.items.find(i => i.name === x.name), p = rawMC.products.find(q => q.siteId === w.siteId); return p.dbOnly || !!mcDisp(p); });
})(), true);
check("Änderungen seit 16.09.2026 (_meta.changes, 06.12.2026): geänderte Werte Double Chickenburger 410 → 425 kcal, Chicken & Cheese Box 1051 → 911 kcal (jetzt 12 McNuggets + 5 Käsespätzle Snackers), Balsamico Dressing 22 → 19 kcal (30 → 25 ml); bei Wolt umbenannt „Chicken + Cheese Box“ → „Chicken & Cheese Box“, weg u.a. Filet-o-Fish® und McRib®, neu u.a. Big Rösti; Frühstück und Getränke erstmals gelesen", (() => {
  const c = rawMC._meta.changes.find(x => x.date === "2026-12-06"), v = n => (c.site.values.find(x => x.name === n) || {}).changes || {};
  return !!c && c.since.slice(0, 10) === "2026-09-16" && v("Double Chickenburger").kcal.join() === "410,425" && v("Chicken & Cheese Box").kcal.join() === "1051,911" && v("Balsamico Dressing 25 ml").kcal.join() === "22,19" &&
    c.wolt.renamed.includes("Chicken + Cheese Box → Chicken & Cheese Box") && c.wolt.removed.some(s => /^Filet-o-Fish®/.test(s)) && c.wolt.removed.some(s => /^McRib®/.test(s)) && c.wolt.added.some(s => /^Big Rösti \(/.test(s)) &&
    c.site.firstRead.some(s => /^McMuffin® Bacon & Egg/.test(s)) && !c.site.added.some(s => /^McMuffin/.test(s)) && c.site.renamed.includes("Balsamico Dressing 30ml → Balsamico Dressing 25 ml");
})(), true);
check("Änderungsbericht erkennt neue, gestrichene und umbenannte Produkte, geänderte Werte und Preise (Testdaten)", (() => {
  const p = (listName, siteId, kcal, cats) => ({ listName, siteId, siteCategories: cats || ["burger"], servingG: 100, allergens: "", ingredients: "", perServing: { kcal, fat: 1, sat: 0, carbs: 1, sugars: 0, fibre: 0, protein: 1, salt: 0 } });
  const prev = { _meta: { fetchedAt: "2026-01-01T00:00:00Z", sources: { nutrition: { categories: ["burger"] } }, noData: [] }, products: [p("A", 1, 100), p("B 30ml", 2, 50), p("C", 3, 10)], wolt: { items: [{ name: "A + X", price: 5, cat: "burger", siteId: 1, siteName: "A", required: [] }] } };
  const out = { _meta: { fetchedAt: "2026-02-01T00:00:00Z", noData: [] }, products: [p("A", 1, 120), p("B 25 ml", 2, 50), p("D", 4, 5), p("E", 5, 5, ["fruehstueck"])], wolt: { items: [{ name: "A & X", price: 6, cat: "burger", siteId: 1, siteName: "A", required: [] }] } };
  const r = crawlMC.changeReport(prev, out);
  return r.site.values.length === 1 && r.site.values[0].changes.kcal.join() === "100,120" && r.site.renamed.join() === "B 30ml → B 25 ml" && r.site.added.join() === "D" && r.site.firstRead.join() === "E" && r.site.removed.join() === "C" &&
    r.wolt.renamed.join() === "A + X → A & X" && r.wolt.prices.join() === "A & X: 5 → 6 €" && !crawlMC.reportEmpty(r) && crawlMC.reportEmpty(crawlMC.changeReport(out, out));
})(), true);
check("Mengenangabe Wolt ≠ Website: „Balsamico Dressing 30ml“ bei Wolt, auf mcdonalds.com seit Herbst 2026 „Balsamico Dressing 25 ml“ (27 g) → Werte der Website (19 kcal), im Hinweis genannt; Mengen im Namen erkannt (auch „0,5l“)", MCD.amountDiffs.length === 1 && MCD.amountDiffs[0].wolt === "Balsamico Dressing 30ml" && MCD.amountDiffs[0].site === "Balsamico Dressing 25 ml" && MCD.amountDiffs[0].g === 27 &&
  mcItem("Balsamico Dressing 30ml").kcal === 19 && /Balsamico Dressing 30ml: mcdonalds\.com now lists “Balsamico Dressing 25 ml” \(27 g\)/.test(MC.note) && crawlMC.amounts("Coca-Cola Classic 0,5l") === "0.5l" && crawlMC.matchKey("Coca-Cola Classic 0,5l") === crawlMC.matchKey("Coca-Cola Classic"), true);
check("Nicht im Wolt-Tab: Frühstück, Getränke, McMenüs, Happy Meals, Bundles, Mehrweg, Milchshakes, McPops-Trios", !MCD.items.some(x => /McMenü|Happy Meal|Bundle|Mehrweg|Milchshake|Iced Coffee|McMuffin|Coca-Cola|Trio$/.test(x.name)) && rawMC._meta.skipped.some(x => /Mehrweg/.test(x)) && rawMC._meta.skipped.some(x => /Milchshake/.test(x)) && rawMC._meta.skipped.some(x => /Trio/.test(x)), true);
check("Pflicht-Auswahlen bei Wolt → Order-Guide-Hinweis: Nuggets „Ohne Sauce“, Salate „Ohne Dressing“, McFlurry Mix & Match „Ohne Zutat“", mcItem("9 Chicken McNuggets®").orderNote === "Sauce 1/2, Sauce 2/2: Ohne Sauce" && mcItem("Big Chicken Salad").orderNote === "Dressing: Ohne Dressing" && mcItem("McFlurry® Original Mix & Match").orderNote === "Zutat (inklusive) 1/2, Zutat (inklusive) 2/2: Ohne Zutat" && !mcItem("Big Mac®").orderNote && mcSite("McFlurry® Original Mix & Match").name === "McFlurry (ohne Wahlzutat)", true);
check("Saucen, Dips und Dressings markiert (12, nur Beilagen & Extras), Burger/Pommes/McFlurry mit „Sauce“ im Namen nicht", MCD.items.filter(x => x.sauce).length === 12 && MCD.items.every(x => !x.sauce || x.cat === "beilagen") && mcItem("Ketchup 20ml").sauce && mcItem("Honig-Senf Dressing 50ml").sauce && mcItem("Hüttengaudi Sauce 25ml").sauce && !mcItem("Big Mac®").sauce && !mcItem("Pommes Frites Groß").sauce && !mcItem("McFlurry® Cookie Dough mit Vanille Sauce").sauce, true);
check("_meta: Entscheidungen mit Datum, Schalentier/Koriander geprüft (Minze nur im Fresh Mint Tee, nicht bei Wolt), Auffälligkeiten dokumentiert (Chickenburger, McPops® Milky Red Velvet, nur kJ: McWrap® Chicken Honig-Senf)", rawMC._meta.decisions.every(d => /^(User )?(16[.]09|06[.]12)[.]2026/.test(d)) && /kein Produkt/.test(rawMC._meta.shellfish) && /kein Produkt des Wolt-Tabs/.test(rawMC._meta.dislikes) &&
  Array.isArray(rawMC._meta.dislikesAll) && rawMC._meta.dislikesAll.length === 1 && /^Fresh Mint Tee: Krauseminze/.test(rawMC._meta.dislikesAll[0]) && rawMC._meta.anomalies.some(a => a.name === "Chickenburger") && rawMC._meta.anomalies.some(a => a.name === "McPops® Milky Red Velvet") &&
  rawMC._meta.anomalies.some(a => a.name === "McWrap® Chicken Honig-Senf" && a.issues.every(s => /kJ/.test(s))), true);
check("Gesperrt (User 06.12.2026: „ja“ — wie bei Lorys, beets&roots, Chidoba und Block House): genau die Produkte, deren offizielle Werte nicht zusammenpassen (Chickenburger, McPops® Milky Red Velvet, Matcha Latte Blueberry, Mezzo Mix, Lipton Ice Tea Pfirsich) — mit Grund im Datensatz, in keinem Tab, nicht in Suche, Listen und Baukasten; der Hinweis nennt sie; nur kJ ≠ kcal sperrt nicht", (() => {
  const names = ["Chickenburger", "McPops® Milky Red Velvet", "Matcha Latte Blueberry", "Mezzo Mix", "Lipton Ice Tea Pfirsich"];
  const odd = rawMC.products.filter(p => U.checkItem(p.perServing).length).map(p => p.listName).sort();
  const bl = rawMC._meta.blocked, allNames = MCA.blocked.slice().sort();
  const lists = [...T.excludablesFor(MC), ...T.includablesFor(MC), ...T.excludablesFor(MCALL), ...T.includablesFor(MCALL)];
  return JSON.stringify(odd) === JSON.stringify(names.slice().sort()) && JSON.stringify(bl.map(b => b.name).sort()) === JSON.stringify(odd) && JSON.stringify(crawlMC.BLOCKED.slice().sort()) === JSON.stringify(odd) &&
    bl.every(b => /^Werte passen nicht zusammen: .*\(gesperrt, User 06\.12\.2026\)$/.test(b.why)) && bl.filter(b => b.onWolt).map(b => b.name).join() === "Chickenburger,McPops® Milky Red Velvet" &&
    rawMC.products.filter(p => p.blocked).length === 5 && MCD.blocked.join() === "Chickenburger,McPops® Milky Red Velvet" &&
    JSON.stringify(allNames) === JSON.stringify(["Chickenburger", "Lipton Ice Tea Pfirsich 0,5l", "Matcha Latte Blueberry", "McPops® Milky Red Velvet", "Mezzo Mix"]) &&
    !mcItem("Chickenburger") && !mcItem("McPops® Milky Red Velvet") && MCA.blocked.every(n => !mcAll(n)) && ![...MCD.items, ...MCA.items].some(x => x.warn) &&
    !T.SEARCH_INDEX.some(x => /^McDonald's/.test(x.resto) && (names.includes(x.name) || MCA.blocked.includes(x.name))) && !lists.some(e => names.includes(e.name) || MCA.blocked.includes(e.name)) &&
    /Left out because mcdonalds\.com's own values don't add up: Chickenburger and McPops® Milky Red Velvet\./.test(MC.note) &&
    /Left out because mcdonalds\.com's own values don't add up: Chickenburger, McPops® Milky Red Velvet, Matcha Latte Blueberry, Mezzo Mix and Lipton Ice Tea Pfirsich 0,5l\./.test(MCALL.note(T.defaultRestoState(MCALL))) &&
    JSON.stringify(T.mcdBuildClean({ chickenburger: 2, mezzo_mix: 1, big_mac: 1 })) === '{"big_mac":1}' && !!mcItem("Double Chickenburger") && !!mcAll("McWrap® Chicken Honig-Senf") && !!mcAll("Coca-Cola Classic 0,5l") &&
    /^mcdonalds\.com's values don't add up: 293 kcal, but 4·carbs \+ 4·protein \+ 9·fat = 258 kcal$/.test(updMC.warnOf(mcSite("Chickenburger").perServing)) && updMC.warnOf(mcSite("Big Mac®").perServing) === null;
})(), true);
check("Hinweis und Fußzeile aus den Daten: falsche Produktnummern, nur Datenbank, Mengenangabe; Fußzeile mit „every product page read on 06.12.2026“ und Stand", /Products where Wolt asks for an included sauce, dressing or topping count without it/.test(MC.note) && /Not in the optimizer: breakfast, drinks, McMenüs, Happy Meals, bundles\.$/.test(MC.note) &&
  MC.footer === "Data: mcdonalds.com/de (official, per product; every product page read on 06.12.2026) · menu & prices: Wolt McDonald's An der Hauptwache · " + T.deDate(MCD.asOf), true);
const stMC = T.defaultRestoState(MC);
const runMC = (t, st, ex, inc, mode, p) => T.runOptimize(MC, t, mode || "macros", p || {}, st || stMC, new Set(ex || []), new Set(inc || []));
const rMC = runMC(tDef);
check("Standard: keine Saucen und keine Desserts, höchstens 5 Produkte, Preis = Σ Wolt-Preise", rMC.length > 0 && rMC.every(r => r.items.length <= 5 && r.items.every(x => !x.sauce && x.cat !== "desserts") && Math.abs(r.price - Math.round(r.items.reduce((a, x) => a + x.price * 100, 0)) / 100) < 1e-9), true);
check("Must include Big Mac® + Pommes Frites Klein: in jeder Bestellung, zählen zu „Max. items“", (() => { const r = runMC(tDef, stMC, null, ["big_mac", "pommes_frites_klein"]); return r.length > 0 && r.every(x => x.items.some(y => y.id === "big_mac") && x.items.some(y => y.id === "pommes_frites_klein") && x.items.length <= 5); })(), true);
check("Must include geht an Desserts-Chip und Saucen-Schalter vorbei (McFlurry, Ketchup); Ausschluss wirkt", (() => { const r = runMC(tDef, stMC, ["big_mac"], ["mcflurry_original_mix_match", "ketchup_20ml"]); return r.length > 0 && r.every(x => x.items.some(y => y.id === "mcflurry_original_mix_match") && x.items.some(y => y.id === "ketchup_20ml") && x.items.every(y => y.id !== "big_mac")); })(), true);
check("Preislimit 8 € (max. 3 Produkte): Ergebnisse, keines teurer", (() => { const r = runMC({ ...tDef, maxPrice: 8 }, { ...stMC, maxN: 3 }); return r.length > 0 && r.every(x => x.price <= 8 + 1e-9 && x.items.length <= 3); })(), true);
check("No sauces & dressings AUS: Saucen möglich", runMC(tgt(30, 60, 40), { ...stMC, sw: { noSauce: false } }).some(r => r.items.some(x => x.sauce)), true);
check("Order Guide mit Hinweis („1× 9 Chicken McNuggets® — Sauce 1/2, Sauce 2/2: Ohne Sauce“), Suche + All mit Preis", (() => { const st1 = T.orderStepsFor(MC, { items: [mcItem("9 Chicken McNuggets®"), mcItem("Big Mac®")] }); const a = T.optimizeAll(tDef, "macros", {}, 5, false); return st1[0].v === "9 Chicken McNuggets® — Sauce 1/2, Sauce 2/2: Ohne Sauce" && st1[1].v === "Big Mac®" && T.SEARCH_INDEX.some(x => x.resto === "McDonald's (Wolt)" && x.name === "Big Mac®") && a.filter(r => r._resto === "mcdonalds").length === 1 && typeof a.find(r => r._resto === "mcdonalds").price === "number"; })(), true);

// ── McDonald's (all products, unabhängig von Wolt) ──
sect("McDonald's (all products — alle Produkte von mcdonalds.com, Build my order)");
check("Registry: McDonald's (all products) direkt nach dem Wolt-Tab — à la carte, Plattform Restaurant, accurate, keine Preise, Schalter „No sauces & dressings“ AN; Kategorien Burger/McWrap/Nuggets/Beilagen an, Frühstück und Desserts aus, Getränke als Getränke-Kategorie (nie in den Vorschlägen)", (() => {
  const i = T.RESTAURANTS.indexOf(MCALL);
  return !!MCALL && T.RESTAURANTS[i - 1] === MC && MCALL.kind === "ac" && MCALL.platform === "Restaurant" && MCALL.accurate === true && MCALL.name === "McDonald's (all products)" && MCALL.label === "MCDONALD'S · ALL PRODUCTS" &&
    MCALL.switches.map(s => s.id + ":" + s.def).join() === "noSauce:true" && MCA.cats.map(c => c.id + ":" + c.on + (c.drink ? ":drink" : "")).join() === "burger:true,mcwrap:true,nuggets:true,beilagen:true,fruehstueck:false,desserts:false,drinks:false:drink" &&
    MCA.items.every(x => x.price == null) && !MCALL.exclusionKey;
})(), true);
check("Alle 161 Produkte im Tracker (166 mit Werten: 165 Produktseiten + McShaker® Fries Cheesy Style aus der Datenbank; 5 gesperrt) mit den Werten der Website und der Portionsgröße; je Kategorie 24 Burger, 3 McWraps, 14 Nuggets & Fingerfood, 21 Beilagen & Extras, 15 Frühstück, 29 Desserts & Gebäck, 55 Getränke & McCafé", (() => {
  const n = id => MCA.items.filter(x => x.cat === id).length;
  return MCA.items.length === 161 && rawMC.products.length === 166 && MCA.items.length === rawMC.products.filter(p => !p.shellfish && !p.blocked).length && [n("burger"), n("mcwrap"), n("nuggets"), n("beilagen"), n("fruehstueck"), n("desserts"), n("drinks")].join() === "24,3,14,21,15,29,55" &&
    rawMC.products.every(p => { const x = mcAll(p.allName); if (p.blocked) return !x; return !!x && T.KEYS.every(k => x[k] === p.perServing[k]) && x.g === p.servingG; }) && new Set(MCA.items.map(x => x.id)).size === MCA.items.length;
})(), true);
check("Kategorien und Namen: Big Mac® Burger, McMuffin® Bacon & Egg und Buttercroissant Frühstück, McSundae® und Bio McFreezy® Desserts, 4 Chicken McNuggets® Nuggets, Milchshakes und „Coca-Cola Classic 0,5l“, „Sprite 0,5l“, „Lipton Ice Tea Peach Zero“ Getränke (Menge aus der Schnittstelle), Big Rösti Alpenwinter mit eigenen Werten (882 kcal), McShaker® Fries Cheesy Style aus der Datenbank", (() => {
  const c = n => (mcAll(n) || {}).cat;
  return c("Big Mac®") === "burger" && c("McMuffin® Bacon & Egg") === "fruehstueck" && c("Buttercroissant") === "fruehstueck" && c("McSundae® Original") === "desserts" && c("Bio McFreezy® Erdbeer-Banane") === "desserts" && c("4 Chicken McNuggets®") === "nuggets" &&
    c("Milchshake Vanillegeschmack 0,4l") === "drinks" && c("Coca-Cola Classic 0,5l") === "drinks" && c("Sprite 0,5l") === "drinks" && c("Lipton Ice Tea Peach Zero") === "drinks" && c("Fresh Mint Tee") === "drinks" &&
    mcAll("Big Rösti Alpenwinter").kcal === 882 && mcAll("Big Rösti Alpenwinter").fixed === true && mcAll("McShaker® Fries Cheesy Style").db === true && c("McShaker® Fries Cheesy Style") === "beilagen" && mcAll("Big Rösti Original").kcal === 875 &&
    MCA.idFixes.length === 2 && MCA.dbOnly.join() === "McShaker® Fries Cheesy Style";
})(), true);
check("Wahlzutaten nur am McFlurry® Original Mix & Match (bis 2 je McFlurry, Order Guide „… — Wahlzutat: …“)", (() => {
  const host = mcAll("McFlurry® Original Mix & Match"), adds = MCA.items.filter(x => x.addon);
  const steps = T.acOrderSteps([host, mcAll("Wahlzutat OREO®"), mcAll("Wahlzutat Smarties®")]);
  return adds.map(x => x.name).join() === "Wahlzutat OREO®,Wahlzutat Smarties®,Wahlzutat Schoko-Sauce,Wahlzutat Karamell-Sauce" && host.addons.length === 1 && host.addons[0].max === 2 && Object.keys(host.addons[0].opts).length === 4 &&
    steps.length === 1 && steps[0].v === "McFlurry® Original Mix & Match — Wahlzutat: Wahlzutat OREO® · Wahlzutat Smarties®";
})(), true);
const stMA = T.defaultRestoState(MCALL);
const runMA = (t, st, ex, inc, mode, p) => T.runOptimize(MCALL, t, mode || "macros", p || {}, st || stMA, new Set(ex || []), new Set(inc || []));
check("Vorschläge (Standard): nur Burger, McWraps, Nuggets, Beilagen; keine Saucen, keine Getränke, kein Frühstück, kein Dessert; höchstens 5 Produkte, ohne Preis", (() => { const r = runMA(tDef); return r.length > 0 && r.every(x => x.items.length <= 5 && x.price == null && x.items.every(y => ["burger", "mcwrap", "nuggets", "beilagen"].includes(y.cat) && !y.sauce)); })(), true);
check("Getränke nie in den Vorschlägen (auch mit allen Chips an) und nicht in Must include / Exclude; Wahlzutaten nur mit McFlurry", (() => {
  const st = { ...stMA, cats: Object.fromEntries(MCA.cats.map(c => [c.id, true])), maxN: Infinity };
  const rs = [runMA(tgt(20, 120, 10), st), runMA(tgt(10, 60, 30), st), runMA(tgt(5, 150, 5), st)];
  return rs.every(r => r.length > 0 && r.every(x => x.items.every(y => y.cat !== "drinks") && (!x.items.some(y => y.addon) || !!T.acAddonPlan(x.items)))) &&
    !T.excludablesFor(MCALL).some(e => MCA.items.find(x => x.id === e.id && x.cat === "drinks")) && !T.includablesFor(MCALL).some(e => MCA.items.find(x => x.id === e.id && x.cat === "drinks"));
})(), true);
check("Must include McMuffin® Bacon & Egg geht am Frühstücks-Chip vorbei; Ausschluss Big Mac® wirkt", (() => { const r = runMA(tDef, stMA, ["big_mac"], ["mcmuffin_bacon_egg"]); return r.length > 0 && r.every(x => x.items.some(y => y.id === "mcmuffin_bacon_egg") && !x.items.some(y => y.id === "big_mac")); })(), true);
check("All restaurants: ein Treffer ohne Preis; Accurate: dabei; Suche von „Add own order“ mit Getränken und Frühstück; Freunde-Version: Tab dabei (ohne „Build my order“)", (() => {
  const a = T.optimizeAll(tDef, "macros", {}, 5, false), acc = T.optimizeAll(tDef, "macros", {}, 5, true), fv = T.visibleTabs(T.SHARE_VIEWS.friends);
  return a.filter(r => r._resto === "mcdonaldsall").length === 1 && a.find(r => r._resto === "mcdonaldsall").price == null && acc.some(r => r._resto === "mcdonaldsall") &&
    T.SEARCH_INDEX.some(x => x.resto === "McDonald's (all products)" && x.name === "Coca-Cola Classic 0,5l") && T.SEARCH_INDEX.some(x => x.resto === "McDonald's (all products)" && x.name === "McMuffin® Bacon & Egg") &&
    fv.restos.some(r => r.key === "mcdonaldsall") && T.compleatBuilderAvailable(T.SHARE_VIEWS.friends) === false;
})(), true);
check("Hinweis und Fußzeile: alle 165 Produktseiten am 06.12.2026 abgelesen, keine Preise, Getränke nur im Baukasten (Freundes-Links ohne Verweis darauf), Wahlzutaten, falsche Produktnummern, Datenbank", (() => {
  const st = T.defaultRestoState(MCALL), n = MCALL.note(st), nf = T.mcdAllNote(false);
  return /all 165 product pages read one by one on 06\.12\.2026/.test(n) && /No prices: the website has none/.test(n) && /Drinks \(incl\. McCafé\) never come up in the suggestions — add them in “Build my order”\./.test(n) && /Wahlzutaten only with a McFlurry® Original Mix & Match/.test(n) &&
    n === T.mcdAllNote(true) && /Drinks \(incl\. McCafé\) never come up in the suggestions\. Sauces/.test(nf) && !/Build my order/.test(nf) &&
    /wrong product number/.test(n) && /McShaker® Fries Cheesy Style: not listed on mcdonalds\.com/.test(n) && MCALL.footer === "Data: mcdonalds.com/de (official, per product; every product page read on 06.12.2026) · " + T.deDate(MCA.asOf) &&
    MCALL.note({ ...st, extra: { ...st.extra, build: true } }) === T.MCD_BUILD_NOTE;
})(), true);
check("„Build my order“: nur in der vollen App; im Baukasten keine Ergebnisliste, keine Chips, keine Schalter und Listen (hideResults, configHide, controls); Start mit „Suggest orders“", (() => {
  const st0 = T.defaultRestoState(MCALL), st1 = { ...st0, extra: { ...st0.extra, build: true } };
  return st0.extra.build === false && !MCALL.hideResults(st0) && MCALL.hideResults(st1) === true && MCALL.configHide(st1) === true && !MCALL.configHide(st0) &&
    JSON.stringify(MCALL.controls(st1)) === JSON.stringify({ switches: false, include: false, exclude: false }) && MCALL.controls(st0) == null && T.mcdBuildMode(st1) === true;
})(), true);
check("Baukasten-Logik: Menge bis 9 je Produkt; Wahlzutat erst mit McFlurry, je McFlurry bis 2 verschiedene (zwei McFlurrys → zweimal OREO), weniger McFlurrys → überzählige Wahlzutaten fallen weg; Summe = Summe der Produkte", (() => {
  const B = T.mcdBuildStep, oreo = mcAll("Wahlzutat OREO®"), flurry = "mcflurry_original_mix_match";
  let p = {};
  const noAdd = !T.mcdCanAdd(p, oreo);
  p = B(p, flurry, 1); p = B(p, "wahlzutat_oreo", 1); p = B(p, "wahlzutat_smarties", 1);
  const third = T.mcdCanAdd(p, mcAll("Wahlzutat Karamell-Sauce")), twice = T.mcdCanAdd(p, oreo);
  const p2 = B(p, flurry, 1), twiceOk = T.mcdCanAdd(p2, oreo), p3 = B(B(p2, "wahlzutat_oreo", 1), flurry, -1);
  let big = {}; for (let i = 0; i < 12; i++) big = B(big, "big_mac", 1);
  const res = T.mcdBuildResult({ big_mac: 2, pommes_frites_klein: 1 }, tDef, "macros", {}), sum = T.sumN([mcAll("Big Mac®"), mcAll("Big Mac®"), mcAll("Pommes Frites klein")], 1);
  return noAdd && third === false && twice === false && twiceOk === true && JSON.stringify(p) === '{"mcflurry_original_mix_match":1,"wahlzutat_oreo":1,"wahlzutat_smarties":1}' &&
    p3.mcflurry_original_mix_match === 1 && (p3.wahlzutat_oreo || 0) + (p3.wahlzutat_smarties || 0) === 2 && !!T.acAddonPlan(T.mcdBuildItems(p3)) && big.big_mac === 9 &&
    res.items.length === 3 && JSON.stringify(res.nutrition) === JSON.stringify(sum) && T.mcdBuildItems({ big_mac: 2 }).length === 2;
})(), true);
check("Speichern und Laden (fra_mcdonalds_build): nur die Auswahl, nicht Modus und Suche; beim Laden bereinigt — unbekannte Produkte raus, Mengen höchstens 9, Wahlzutaten ohne McFlurry weg", (() => {
  const before = lsStore.has("fra_mcdonalds_build") ? lsStore.get("fra_mcdonalds_build") : null;
  let st = { ...T.defaultRestoState(MCALL), extra: { build: true, picks: {}, q: "cola", open: {} } };
  const ctx = { st, update: fn => { const ch = fn(st); st = { ...st, ...ch }; } };
  T.mcdBuildSet(ctx, { picks: { big_mac: 2 } });
  const saved = JSON.parse(lsStore.get("fra_mcdonalds_build"));
  lsStore.set("fra_mcdonalds_build", JSON.stringify({ picks: { big_mac: 30, gibts_nicht: 1, wahlzutat_oreo: 1 } }));
  const l = T.mcdBuildLoad();
  if (before == null) lsStore.delete("fra_mcdonalds_build"); else lsStore.set("fra_mcdonalds_build", before);
  return T.LS.mcdonaldsBuild === "mcdonalds_build" && JSON.stringify(saved) === '{"picks":{"big_mac":2}}' && st.sel === null && st.extra.build === true && st.extra.q === "cola" &&
    l.build === false && l.q === "" && JSON.stringify(l.picks) === '{"big_mac":9}';
})(), true);
check("Baukasten (gerendert): Umschalter „🎯 Suggest orders“ | „🛠 Build my order“, Suchfeld über alle 161 Produkte, Kategorien zum Aufklappen (gewählte genannt), Suche „cola“ findet die Colas; „Your order“ mit MacroBars, Kopier-Text, Liste und Order Guide (McFlurry mit Wahlzutaten); das gesperrte Mezzo Mix findet die Suche nicht", (() => {
  global.__h = (type, props, ...children) => ({ type, props: props || {}, children });
  const texts = n => { const out = []; const walk = x => { if (x == null || x === false || x === true) return; if (Array.isArray(x)) return x.forEach(walk); if (typeof x !== "object") return out.push(String(x)); if (x.props && x.props.placeholder) out.push("{" + x.props.placeholder + "}"); walk(x.children); }; walk(n); return out.join(" "); };
  const find = (n, type) => { let hit = null; const walk = x => { if (hit || x == null || typeof x !== "object") return; if (Array.isArray(x)) return x.forEach(walk); if (x.type === type) { hit = x; return; } walk(x.children); }; walk(n); return hit; };
  const st0 = T.defaultRestoState(MCALL), picks = { big_mac: 1, mcflurry_original_mix_match: 1, wahlzutat_oreo: 1 };
  const ctx = { R: MCALL, st: { ...st0, extra: { build: true, picks, q: "", open: {} } }, tg: { carbs: 85, protein: 65, fat: 20, kcal: 780 }, targets: tDef, mode: "macros", prefs: {}, inc: new Set(), ex: new Set(), update: () => {} };
  const tree = T.mcdBuilder(ctx, MCALL), ui = texts(tree), top = texts(T.mcdConfigTop({ R: MCALL, st: st0, update: () => {} }));
  const srch = texts(T.mcdBuilder({ ...ctx, st: { ...ctx.st, extra: { ...ctx.st.extra, q: "cola" } } }, MCALL)), mz = texts(T.mcdBuilder({ ...ctx, st: { ...ctx.st, extra: { ...ctx.st.extra, q: "mezzo" } } }, MCALL));
  const empty = texts(T.mcdBuilder({ ...ctx, st: { ...ctx.st, extra: { build: true, picks: {}, q: "", open: {} } } }, MCALL));
  const og = find(tree, T.OrderGuide), cn = find(tree, T.CopyNutrition), mb = find(tree, T.MacroBars);
  global.__h = null;
  return /🎯 Suggest orders/.test(top) && /🛠 Build my order/.test(top) && /Build my order · 3 picked/.test(ui) && /\{Search all 161 products/.test(ui) && /▸ Burger 1 picked Big Mac®/.test(ui) && /▸ McNuggets® & Fingerfood 14 products/.test(ui) && /▸ Desserts & Gebäck 2 picked McFlurry® Original Mix & Match · Wahlzutat OREO®/.test(ui) &&
    /Your order/.test(ui) && !!og && !!cn && !!mb && og.props.platform === "Restaurant" && og.props.steps.some(s => s.v === "McFlurry® Original Mix & Match — Wahlzutat: Wahlzutat OREO®") && og.props.steps.some(s => s.v === "Big Mac®") &&
    /Coca-Cola Classic 0,5l/.test(srch) && /Coca-Cola Zero Sugar/.test(srch) && !/▸ Burger/.test(srch) && /No product matches “mezzo”\./.test(mz) && !/Mezzo Mix/.test(mz) && /Nothing picked yet/.test(empty);
})(), true);

// ── Chidoba (Wolt, Cup + Salat) ──
sect("Chidoba (Wolt: Cup, Salat, Burrito, 3er-Tacos + Snacks & Sides)");
const CH = T.RESTO_BY_KEY.chidoba, CHD = T.CHIDOBA;
const rawCH = U.readJSON(__dirname + "/data/chidoba-raw.json");
const ctlCH = U.readJSON(__dirname + "/data/chidoba-rechner.json");
const updCH = require("./chidoba-update.js");
const chG = (menu, gid) => menu.groups.find(g => g.id === gid) || { options: [] };
const chOpt = (menu, gid, name) => chG(menu, gid).options.find(o => o.name === name);
const chFix = (menu, ing) => menu.fixed.find(f => f.ing === ing);
const chSnack = name => CHD.snacks.find(s => s.name === name);
const chRow = (type, label, section) => rawCH.calculator[type].flatMap(s => s.items).find(i => i.label === label && (!section || i.section === section));
const CH_TYPES = ["cup", "salat", "burrito", "taco", "taco_veggie", "taco_vegan"];
check("Registry: Chidoba (Wolt) — BYO, accurate, Listen unter „chidoba“, ein Schalter „No sauce/cheese/dips“ AN (der frühere „Add Chili con carne“ ist jetzt die Kategorie „Chili con Carne“), Max. items 5",
  !!CH && CH.kind === "byo" && CH.accurate === true && CH.platform === "Wolt" && CH.exclusionKey === "chidoba" && CH.maxN === 5 &&
  CH.switches.map(x => x.id + ":" + x.def).join() === "noSauce:true" && T.CHIDOBA_TYPES.join() === CH_TYPES.join(), true);
check("CHIDOBA-Block = chidoba-update.js(data/chidoba-raw.json) — sechs Menüs, Snacks & Sides, Kategorien (Block aktuell)", CH_TYPES.every(tp => { const m = updCH.buildMenu(rawCH, tp); return ["groups", "fixed", "removals", "steps"].every(k => JSON.stringify(m[k]) === JSON.stringify(CHD[tp][k])); }) &&
  JSON.stringify(updCH.buildSnacks(rawCH)) === JSON.stringify(CHD.snacks) && JSON.stringify(updCH.CATS) === JSON.stringify(CHD.cats), true);
const valCH = T.chidobaValidate();
if (valCH.length) console.log(valCH.join("\n"));
check("chidobaValidate ohne Probleme", valCH.length, 0);
check("Kategorien (User 27.09.2026): Hauptprodukte Cup, Salat, Burrito, Tacos (3×) · Snacks & Sides Quesadillas, Crunchwraps, Tostados, Chili con Carne — alle an außer Chili con Carne (bisher „Add Chili con carne“ AUS)",
  CHD.cats.map(c => c.id + ":" + c.kind + ":" + c.on).join() === "cup:main:true,salat:main:true,burrito:main:true,taco:main:true,quesadillas:snack:true,crunchwraps:snack:true,tostados:snack:true,chili:snack:false" &&
  CHD.cats.find(c => c.id === "taco").name === "Tacos (3×)", true);

// ── Daten: Rechner (durchgeklickt) und Wolt ──
check("Rechner durchgeklickt (User 27.09.2026): alle 150 Felder der 8 Rechner-Seiten einzeln an- und abgewählt — jede abgelesene Anzeige = Summe der data-Attribute (1198 von 1200 Zahlen exakt, 2× ±0,1 durch die Animation der Seite)", (() => {
  const F = ["kcal", "fat", "sat", "carbs", "sugars", "protein", "fibre", "natrium"];
  let rows = 0, exact = 0, off = 0, bad = 0;
  for (const [type, ctl] of Object.entries(ctlCH.types)) {
    const items = rawCH.calculator[type].flatMap(s => s.items), up = s => s.toLocaleUpperCase("de-DE");
    const base = ctl.baseline.selected.map(l => items.find(i => !i.multi && up(i.label) === l));
    for (const [sec, label, kind, isB, shown] of ctl.rows) {
      const it = items.find(i => up(i.section) === up(sec) && up(i.label) === label);
      if (!it || (kind === "c") !== it.multi) { bad++; continue; }
      rows++;
      const sel = isB ? base : it.multi ? base.concat([it]) : base.filter(b => b.section !== it.section).concat([it]);
      shown.split("|").forEach((v, q) => { const want = Number(sel.reduce((a, x) => a + ((x.raw && x.raw[F[q]]) || 0), 0).toFixed(1)), d = Math.abs(parseFloat(v.replace(",", ".")) - want); if (d < 1e-9) exact++; else if (d <= 0.1 + 1e-9) off++; else bad++; });
    }
  }
  const rc = rawCH._meta.rechnerControl;
  return bad === 0 && rows === 150 && exact === 1198 && off === 2 && Object.keys(ctlCH.types).length === 8 && rc.fields === 150 && rc.values === 1200 && rc.exact === 1198 && rc.rounding.length === 2 && ctlCH._meta.readAt === "2026-09-27";
})(), true);
check("Produkte laut Wolt Kaiserstraße: 4 Cups, 3 Salate, 4 Burritos (Chicken/Beef 14,49 €, Filetsteak 16,99 €, Barbacoa 15,99 €), 6 Soft-Taco-Boxen (Chicken/Beef 13,69 €, Barbacoa 14,99 €, Mix 13,99 €, Veggie/Vegan 13,29 €)",
  chG(CHD.cup, "produkt").options.map(o => o.name + " " + o.price).sort().join("|") === "Barbacoa Cup 15.99|Beef Cup 14.49|Chicken Cup 14.49|Filetsteak Cup 16.99" &&
  chG(CHD.salat, "produkt").options.map(o => o.name + " " + o.price).sort().join("|") === "Beef Salat 15.69|Chicken Salat 15.69|Filetsteak Salat 18.49" &&
  chG(CHD.burrito, "produkt").options.map(o => o.name + " " + o.price).sort().join("|") === "Barbacoa Burrito 15.99|Beef Burrito 14.49|Chicken Burrito 14.49|Filetsteak Burrito 16.99" &&
  chG(CHD.taco, "produkt").options.map(o => o.name + " " + o.price).sort().join("|") === "3x Barbacoa Soft Taco 14.99|3x Beef Soft Taco 13.69|3x Chicken Soft Taco 13.69|3x Mix Soft Taco 13.99" &&
  chOpt(CHD.taco_veggie, "produkt", "3 x Veggie Soft Taco").price === 13.29 && chOpt(CHD.taco_vegan, "produkt", "3x Vegan Soft Taco").price === 13.29 && /Kaiserstraße/.test(rawCH._meta.sources.wolt.name), true);
check("Nicht im Tracker: Veggie/Vegan/Planted Cups, Salate und Burritos (rohe Paprika ohne Werte); einzelne Tacos (bei Wolt nur 3er); Chicken/Beef Cheese Quesadilla, Sweet Chicken und Chili & Bean Tostado, Lava Cheese Bites (keine Rechner-Werte); Fries und Chips (User 27.09.2026)",
  rawCH._meta.productNoData.length === 9 && ["Veggie Cup", "Vegan Salat", "Planted Chicken Burrito", "Veggie Burrito"].every(n => rawCH._meta.productNoData.some(x => x.startsWith(n))) &&
  ["Chicken Cheese Quesadilla", "Beef Cheese Quesadilla", "Sweet Chicken Tostado", "Chili & Bean Tostado", "Lava Cheese Bites"].every(n => rawCH._meta.snackNoData.some(x => x.startsWith(n))) && rawCH._meta.snackNoData.length === 5 &&
  /Sour Cream/.test(rawCH._meta.snackNoData.find(x => x.startsWith("Chili & Bean"))) &&
  ["Adobada Chili Cheese Fries", "Pepper Corn Fries", "Cajun Fries", "Tortilla Chips"].every(n => rawCH._meta.snackSkipped.some(x => x.startsWith(n))) &&
  rawCH._meta.notOnWolt.some(x => /Taco 1er/.test(x)) && !CHD.snacks.some(s => /Fries|Chips|Lava|Sweet|Chili & Bean|Cheese Quesadilla$/.test(s.name) && !/^Cheese Quesadilla$/.test(s.name)), true);
check("Ohne Werte bzw. nie: Korianderreis/Cilantro (Koriander); Chili Creme, Jalapeños, Chili con Carne und Planted Chicken als Extra, Habanero, Tabasco, Flavored Skin, Tortilla Strips, Cubes bei den Tacos; Salsa Medium/Scharf = Mild",
  rawCH._meta.never.some(x => /Korianderreis/.test(x)) && rawCH._meta.never.some(x => /Cilantro/.test(x)) &&
  ["Chili Creme", "Jalapeños", "Habanero", "Tabasco", "Tortilla Strips", "Flavored Skin"].every(n => rawCH._meta.noData.some(x => x.includes(n))) &&
  rawCH._meta.noData.some(x => x.includes("„Chili con Carne“ (Deine Extras, +1,69 €)")) && rawCH._meta.noData.some(x => x.includes("„Planted Chicken“ (Deine Extras, +3,99 €)")) && rawCH._meta.noData.some(x => /„Cubes“ \(Deine Basis, Soft-Tacos/.test(x)) &&
  rawCH._meta.sameValues.length === 2 && !CH_TYPES.some(tp => CHD[tp].groups.some(g => g.options.some(o => /Koriander|Cilantro|Jalape|Medium|Scharf|Planted|Habanero|Tabasco|Cajun|Ginger|Indian/.test(o.name)))), true);
check("Cup: Basis Gewürzreis/Cubes (+ „Ohne Basis“), abwählbar nur Black Beans, fest gegrillte Paprika & rote Zwiebeln/Eisbergsalat/Limette/Cheddar Jack Cheese (Käse = sauce); Bestellfenster Basis → Zutaten → Cream → Salsa → Extras",
  chG(CHD.cup, "basis").options.map(o => o.name).join() === "Gewürzreis,Cubes" && chG(CHD.cup, "basis").none === "Ohne Basis" && chG(CHD.cup, "zutaten").options.map(o => o.name).join() === "Black Beans" &&
  CHD.cup.fixed.map(f => f.ing).join() === "gegrilltes_gemuese,eisbergsalat,cheddar_jack_cheese,limette" && chFix(CHD.cup, "cheddar_jack_cheese").sauce === true && chFix(CHD.cup, "limette").removeName === "Ohne Limette" &&
  CHD.cup.steps.map(s => s.id + ":" + s.kind).join() === "basis:base,zutaten:standard,cream:choice,salsa:choice,extras:extras" &&
  CHD.cup.steps[1].ohne.join() === "Ohne Black Beans,Ohne gegrillte Paprika & rote Zwiebeln,Ohne Eisbergsalat,Ohne Cheddar Jack Cheese,Ohne Limette" && chOpt(CHD.cup, "produkt", "Chicken Cup").dialog.join() === "basis,zutaten,cream,salsa,extras", true);
check("Salat: Salat-Basis fest, California Dressing fest (sauce), Tortilla Strips immer abgewählt, keine Cheesesauce (Salat-Rechner ohne Wert), keine Basis", CHD.salat.fixed[0].ing === "salatbasis" && CHD.salat.fixed[0].kcal === 39 && !CHD.salat.fixed[0].removeName &&
  chFix(CHD.salat, "california_dressing").sauce === true && CHD.salat.removals.join() === "Ohne Tortilla Strips" && !chOpt(CHD.salat, "extras", "Cheesesauce") && !!chOpt(CHD.cup, "extras", "Cheesesauce") && !chG(CHD.salat, "basis").options.length &&
  CHD.salat.steps.find(s => s.id === "cream").name === "Deine Soße", true);
check("Burrito (Bestellfenster wie in der Einfügung des Users): Tortilla immer (286,7 kcal), Basis = halbe Cup-Portion (Gewürzreis 171,6 / Cubes 135,6 kcal), „Mit Eisbergsalat“ dazunehmbar, Black Beans abwählbar, Flavored Skin ohne Werte (nie gewählt), Guacamole-Extra 1 Kugel",
  chFix(CHD.burrito, "tortilla").kcal === 286.71 && !chFix(CHD.burrito, "tortilla").removeName && chOpt(CHD.burrito, "basis", "Gewürzreis").kcal === 171.59 && chOpt(CHD.burrito, "basis", "Cubes").kcal === 135.6 &&
  chOpt(CHD.cup, "basis", "Gewürzreis").kcal === 343.18 && chG(CHD.burrito, "zutaten").options.map(o => o.name + ":" + (o.addName || o.removeName)).join() === "Eisbergsalat:Mit Eisbergsalat,Black Beans:Ohne Black Beans" &&
  CHD.burrito.steps.map(s => s.id + ":" + s.kind).join() === "basis:base,zutaten:standard,cream:choice,salsa:choice,skin:skip,extras:extras" && CHD.burrito.steps.find(s => s.id === "skin").name === "Dein Flavored Skin" &&
  CHD.burrito.steps[1].ohne.join() === "Mit Eisbergsalat,Ohne Black Beans,Ohne gegrillte Paprika & rote Zwiebeln,Ohne Cheddar Jack Cheese,Ohne Limette" && CHD.burrito.steps[1].max === 4 &&
  chOpt(CHD.burrito, "extras", "Guacamole").kcal === 37.25 && chOpt(CHD.burrito, "produkt", "Chicken Burrito").kcal === chOpt(CHD.cup, "produkt", "Chicken Cup").kcal && rawCH._meta.infos.some(x => /halbe Cup-Portion/.test(x)), true);
check("3er-Soft-Tacos (Rechner „Taco 3er“): 3 Soft-Tortillas fest (270 kcal), Chicken = 3 × Taco-1er-Chicken, Mix = Chicken + Beef + Barbacoa je ein Taco (142,43 kcal, enthält alle drei), Standard Eisbergsalat/Cheddar/Limette/Sour Cream (Sour Cream in „Wähle deine Cream“), keine Basis; Extras = die 3er-„(extra)“-Zeilen, Guacamole 3 Kugeln",
  chFix(CHD.taco, "softtaco").kcal === 270 && chOpt(CHD.taco, "produkt", "3x Chicken Soft Taco").kcal === 140.16 && Math.abs(3 * chRow("Taco 1er", "Chicken", "Fleisch").perPortion.kcal - 140.16) < 0.011 &&
  Math.abs(chOpt(CHD.taco, "produkt", "3x Mix Soft Taco").kcal - (46.72 + 47.71 + 48)) < 1e-9 && chOpt(CHD.taco, "produkt", "3x Mix Soft Taco").contains.join() === "chicken,beef,barbacoa" &&
  CHD.taco.fixed.map(f => f.ing).join() === "softtaco,eisbergsalat,cheddar_jack_cheese,limette,sour_cream" && chFix(CHD.taco, "sour_cream").removeGroup === "tcream" && chFix(CHD.taco, "sour_cream").removeName === "ohne Sour Cream" && chFix(CHD.taco, "sour_cream").sauce === true &&
  chFix(CHD.taco, "eisbergsalat").kcal === 19.5 && !chG(CHD.taco, "basis").options.length && !chG(CHD.taco, "zutaten").options.length && !chG(CHD.taco, "cream").options.length &&
  chOpt(CHD.taco, "extras", "Beef").kcal === 143.14 && chOpt(CHD.taco, "extras", "Guacamole").kcal === 111.75 && chG(CHD.taco, "extras").name === "Wähle deine Extras" &&
  chOpt(CHD.taco, "produkt", "3x Chicken Soft Taco").dialog.join() === "salsa,zutaten,tcream,extras" && chOpt(CHD.taco, "produkt", "3x Beef Soft Taco").dialog.join() === "zutaten,tcream,salsa,extras", true);
check("Veggie/Vegan Soft Tacos: kein Fleisch (0 kcal), Guacamole (3 Kugeln) als Standard ohne sauce-Flag, Black Beans abwählbar, Basis nur Gewürzreis (174,5 kcal; Cubes ohne Taco-Wert); Veggie mit Cheddar + Sour Cream, Vegan ohne",
  T.KEYS.every(k => chOpt(CHD.taco_veggie, "produkt", "3 x Veggie Soft Taco")[k] === 0) && chFix(CHD.taco_veggie, "guacamole").kcal === 111.75 && !chFix(CHD.taco_veggie, "guacamole").sauce && chFix(CHD.taco_veggie, "guacamole").removeName === "ohne Guacmole" &&
  chG(CHD.taco_veggie, "zutaten").options.map(o => o.name).join() === "Black Beans" && chOpt(CHD.taco_veggie, "zutaten", "Black Beans").kcal === 47.67 && chG(CHD.taco_veggie, "basis").options.map(o => o.name + " " + o.kcal).join() === "Gewürzreis 174.5" &&
  !!chFix(CHD.taco_veggie, "cheddar_jack_cheese") && !!chFix(CHD.taco_veggie, "sour_cream") && !chFix(CHD.taco_vegan, "cheddar_jack_cheese") && !chFix(CHD.taco_vegan, "sour_cream") &&
  chOpt(CHD.taco_vegan, "produkt", "3x Vegan Soft Taco").dialog.join() === "basis,zutaten,salsa,extras", true);
check("Snacks & Sides (User 27.09.2026): 12 Wolt-Artikel mit Rechner-Werten, 10 im Tracker — 4 Quesadillas, 2 Crunchwraps, 3 Tostados, Chili con Carne; Werte = Rechner-Zeile, Preise laut Wolt, Chili mit Hinweis „keep Sour Cream and Tortilla Strips“",
  rawCH.wolt.snacks.length === 12 && CHD.snacks.length === 10 && ["quesadillas:4", "crunchwraps:2", "tostados:3", "chili:1"].every(x => { const [c, n] = x.split(":"); return CHD.snacks.filter(s => s.cat === c).length === +n; }) &&
  CHD.snacks.every(s => { const r = chRow(s.cat === "quesadillas" ? "Sides" : "Snacks", s.name); return !!r && T.KEYS.every(k => Math.abs(s[k] - r.perPortion[k]) < 1e-9); }) &&
  chSnack("Crunchwrap Beef").price === 11.99 && rawCH.wolt.snacks.find(s => s.name === "Crunchwrap Barbacoa").price === 14.49 && chSnack("Cheese Quesadilla").price === 6.29 && chSnack("Verde Tostado").price === 8.39 && chSnack("Chili con Carne").price === 8.49 &&
  chSnack("Crunchwrap Beef").kcal === 749.51 && chSnack("Crunchwrap Beef").protein === 31.97 && /keep Sour Cream and Tortilla Strips/.test(chSnack("Chili con Carne").orderNote) && CHD.snacks.filter(s => s.orderNote).length === 1, true);
check("Gesperrt (User 27.09.2026 „Ja nimm sie raus“): Crunchwrap Veggie und Crunchwrap Barbacoa — genau die Snacks, deren kcal laut checkItem nicht zu den Makros passen; mit Grund im Datensatz, aber nicht im Block, in Suche und Listen; als Pflicht → missing", (() => {
  const blocked = rawCH.wolt.snacks.filter(s => s.blocked).map(s => s.name);
  const flagged = rawCH._meta.anomalies.filter(a => a.name.startsWith("Snacks / ") && a.issues.some(i => /^kcal .* ≠ 4·C\+4·P\+9·F/.test(i))).map(a => a.name.slice(9));
  const miss = T.runOptimize(CH, tDef, "macros", {}, T.defaultRestoState(CH), new Set(), new Set(["crunchwrap_veggie"]));
  return blocked.join() === "Crunchwrap Veggie,Crunchwrap Barbacoa" && flagged.slice().sort().join() === blocked.slice().sort().join() &&
    rawCH._meta.blocked.length === 2 && rawCH._meta.blocked.every(b => /User 27[.]09[.]2026: gesperrt/.test(b)) && /872 kcal/.test(rawCH._meta.blocked[0]) && /885 kcal/.test(rawCH._meta.blocked[1]) &&
    !CHD.snacks.some(s => /Crunchwrap (Veggie|Barbacoa)/.test(s.name)) && !CHD.ingredients.some(x => /crunchwrap_(veggie|barbacoa)/.test(x.id)) &&
    !T.SEARCH_INDEX.some(x => x.resto === "Chidoba (Wolt)" && /Crunchwrap (Veggie|Barbacoa)/.test(x.name)) && !T.includablesFor(CH).some(x => /crunchwrap_(veggie|barbacoa)/.test(x.id)) &&
    !T.excludablesFor(CH).some(x => /crunchwrap_(veggie|barbacoa)/.test(x.id)) && miss.length === 0 && Array.isArray(miss.missing) && miss.missing.includes("crunchwrap_veggie") &&
    /Crunchwrap Veggie and Crunchwrap Barbacoa/.test(T.CHIDOBA_NOTE);
})(), true);
check("Auffälligkeiten dokumentiert (unverändert übernommen): Crunchwrap Veggie + Barbacoa (kcal ≠ Makros), Cup ↔ Salat, Taco 3er ≠ 3 × Taco 1er bei Salsa/Cheesesauce/Limette, Taco-Chicken ohne gesättigte Fettsäuren, Chili con Carne, niedriges Natrium",
  ["Snacks / Crunchwrap Veggie", "Snacks / Crunchwrap Barbacoa", "Cup ↔ Salat", "Taco 3er ↔ Taco 1er", "Taco 3er / gesättigte Fettsäuren", "Snacks / Chili con Carne", "Natrium"].every(n => rawCH._meta.anomalies.some(a => a.name === n)) &&
  !rawCH._meta.anomalies.some(a => a.name === "Cup ↔ Burrito") && /Salsa Mild oder Medium/.test(rawCH._meta.anomalies.find(a => a.name === "Taco 3er ↔ Taco 1er").issues[0]), true);
check("_meta: Entscheidungen 16. und 27.09.2026, Annahmen (Mix-Taco, Veggie-Guacamole, Taco-Extras), Koriander-Hinweise (frischer Koriander in Salsa, Guacamole, Crunchwraps, Verde Tostado, Vegan Quesadilla), Wolt-Fenster durchgeklickt, kein Schalentier",
  rawCH._meta.decisions.length === 10 && rawCH._meta.decisions.every(d => /^User (16|27)[.]09[.]2026/.test(d)) && rawCH._meta.decisions.filter(d => /^User 27/.test(d)).length === 3 &&
  rawCH._meta.assumptions.some(a => /Mix Soft Taco/.test(a)) && rawCH._meta.assumptions.some(a => /3 Kugel Guacamole/.test(a)) &&
  ["Salsa Mild oder Medium: frischer Koriander", "Crunchwrap Beef: frischer Koriander", "Verde Tostado: frischer Koriander", "Vegan Quesadilla: frischer Koriander"].every(x => rawCH._meta.coriander.some(c => c.includes(x))) &&
  rawCH._meta.woltDialogs.checkedAt === "2026-09-27" && /kein Baustein/.test(rawCH._meta.shellfish), true);

// ── Optimizer ──
const stCH = T.defaultRestoState(CH);
const chSt = (patch, sw, cats) => ({ ...stCH, ...(patch || {}), extra: { ...stCH.extra, ...((patch && patch.extra) || {}) }, sw: { ...stCH.sw, ...(sw || {}) }, cats: { ...stCH.cats, ...(cats || {}) } });
const CH_MAINS_OFF = { cup: false, salat: false, burrito: false, taco: false };
const runCH = (t, st, ex, inc, mode, p) => T.runOptimize(CH, t, mode || "macros", p || {}, st || stCH, new Set(ex || []), new Set(inc || []));
const chOpts = r => [...r.parts.map(pt => pt.opt), r.side, r.dip].filter(Boolean);
const chPrice = r => Math.round([...r.parts.flatMap(pt => Array(pt.qty).fill(pt.opt)), r.side, r.dip].filter(Boolean).reduce((a, o) => a + o.price * 100, 0)) / 100;
const chItems = r => (r.type === "snacks" ? 0 : 1) + r.parts.filter(pt => pt.opt.group === "snacks").reduce((a, pt) => a + pt.qty, 0);
const rCH = runCH(tDef);
check("Defaults: alle Hauptprodukte + Quesadillas/Crunchwraps/Tostados an, Chili con Carne aus, Max. items 5, max. 5 Extras, No sauce/cheese/dips AN",
  JSON.stringify(stCH.cats) === JSON.stringify({ cup: true, salat: true, burrito: true, taco: true, quesadillas: true, crunchwraps: true, tostados: true, chili: false }) && stCH.maxN === 5 && stCH.extra.maxExtras === 5 && stCH.sw.noSauce === true, true);
check("Standard: höchstens ein Hauptprodukt je Bestellung, keine Sauce/kein Käse, Käse und Limette abgewählt („Ohne …“), kein Chili, höchstens 5 Artikel, Preis = Σ", rCH.length > 0 && rCH.every(r => r.parts.filter(pt => pt.opt.group === "produkt").length === (r.type === "snacks" ? 0 : 1) &&
  chOpts(r).every(o => !o.sauce && o.ing !== "chili_con_carne") && (r.type === "snacks" || (r.removed.some(x => /^ohne Cheddar Jack( Cheese)?$/i.test(x)) && r.removed.some(x => /^ohne Limette$/i.test(x)) && !r.fixed.some(f => f.ing === "cheddar_jack_cheese" || f.ing === "limette"))) &&
  chItems(r) <= 5 && Math.abs(r.price - chPrice(r)) < 1e-9), true);
check("Kombinationen (User 27.09.2026, z.B. 3 Tacos + Snack): nur Tacos + Crunchwraps, 1100 kcal → Taco-Boxen mit Crunchwrap; jede Bestellung höchstens eine Taco-Box, Snacks auch mehrfach, Order Guide mit „+ Item“", (() => {
  const st = chSt(null, null, { cup: false, salat: false, burrito: false, quesadillas: false, tostados: false });
  const r = runCH(tgt(90, 100, 45), st, null, ["crunchwrap_chicken"]);
  const big = runCH(tgt(150, 200, 70), chSt({ maxN: Infinity }, null, { cup: false, salat: false, burrito: false }));
  return r.length > 0 && r.every(x => (x.type.startsWith("taco") || x.type === "snacks") && x.parts.some(pt => pt.opt.ing === "crunchwrap_chicken")) && r.some(x => x.type.startsWith("taco")) &&
    r.filter(x => x.type.startsWith("taco")).every(x => { const st1 = CH.orderSteps(x); return /Soft Taco$/.test(st1[0].v) && st1.some(s => s.l === "+ Item" && /^\d× Crunchwrap Chicken$/.test(s.v)); }) &&
    big.length > 0 && big.some(x => x.type !== "snacks" && x.parts.some(pt => pt.opt.group === "snacks" && pt.qty >= 1)) && big.every(x => chItems(x) <= T.CHIDOBA_ITEMS_CAP);
})(), true);
check("Max. items per order: 1 → keine Snacks neben dem Hauptprodukt (nur Snacks: genau einer); 2 → höchstens ein Snack dazu; ∞ → höchstens 6 Artikel", (() => {
  const t1 = tgt(100, 140, 45);
  const one = runCH(t1, chSt({ maxN: 1 })), two = runCH(t1, chSt({ maxN: 2 })), inf = runCH(tgt(160, 240, 80), chSt({ maxN: Infinity }));
  return one.length > 0 && one.every(r => chItems(r) === 1) && two.length > 0 && two.every(r => chItems(r) <= 2) && two.some(r => chItems(r) === 2) && inf.length > 0 && inf.every(r => chItems(r) <= 6) && T.chidobaItemsMax(chSt({ maxN: Infinity })) === 6;
})(), true);
check("Nur Snacks (alle Hauptprodukte aus): Bestellungen aus Snacks & Sides, auch mehrfach derselbe; Order Guide beginnt mit „Item: N× …“", (() => {
  const r = runCH(tgt(60, 120, 40), chSt(null, null, { ...CH_MAINS_OFF, chili: true }));
  return r.length > 0 && r.every(x => x.type === "snacks" && chItems(x) >= 1 && chItems(x) <= 5) && r.some(x => x.parts.some(pt => pt.qty > 1)) &&
    r.every(x => { const s = CH.orderSteps(x); return s[0].l === "Item" && /^\d× /.test(s[0].v) && s.slice(1).every(y => y.l === "+ Item"); });
})(), true);
check("Kategorie-Chips: Chili con Carne aus → nie (außer Pflicht, auch bei ausgeschaltetem Chip); an → möglich; Snack-Kategorie aus → keine Snacks daraus", (() => {
  const tt = tgt(100, 140, 40);
  const off = runCH(tt), on = runCH(tt, chSt(null, null, { chili: true, quesadillas: false, crunchwraps: false, tostados: false })), pick = runCH(tDef, stCH, null, ["chili_con_carne"]);
  const noQ = runCH(tgt(110, 170, 50), chSt(null, null, { quesadillas: false }));
  return off.every(r => !chOpts(r).some(o => o.ing === "chili_con_carne")) && on.some(r => chOpts(r).some(o => o.ing === "chili_con_carne")) && pick.length > 0 && pick.every(r => chOpts(r).some(o => o.ing === "chili_con_carne")) &&
    noQ.length > 0 && noQ.every(r => !chOpts(r).some(o => o.group === "snacks" && o.cat === "quesadillas"));
})(), true);
check("Produkt-Kategorien: nur Burrito → nur Burritos (+ Snacks); nur Salat → „Ohne California Dressing“ + „Ohne Tortilla Strips“; Pflicht Gewürzreis ohne Snacks → nur Produkte mit Basis", (() => {
  const b = runCH(tDef, chSt(null, null, { cup: false, salat: false, taco: false }));
  const s1 = runCH(tDef, chSt(null, null, { cup: false, burrito: false, taco: false, quesadillas: false, crunchwraps: false, tostados: false }));
  const c1 = runCH(tDef, chSt(null, null, { quesadillas: false, crunchwraps: false, tostados: false }), null, ["gewuerzreis"]);
  return b.length > 0 && b.every(x => x.type === "burrito" || x.type === "snacks") && b.some(x => x.type === "burrito") &&
    s1.length > 0 && s1.every(x => x.type === "salat" && x.removed.includes("Ohne California Dressing") && x.removed.includes("Ohne Tortilla Strips")) &&
    c1.length > 0 && c1.every(x => ["cup", "burrito", "taco_veggie", "taco_vegan"].includes(x.type) && x.side && x.side.ing === "gewuerzreis");
})(), true);
check("Limette standardmäßig raus (User 16.09.2026): nur Limette mit defaultOff; als Pflicht bleibt sie (kein „Ohne Limette“); nicht in der Ausschluss-Liste, aber als Pflicht wählbar",
  CH_TYPES.every(tp => CHD[tp].fixed.filter(f => f.defaultOff).map(f => f.ing).join() === "limette") && (() => { const r = runCH(tDef, stCH, null, ["limette"]); return r.length > 0 && r.every(x => x.type !== "snacks" && x.fixed.some(f => f.ing === "limette") && !x.removed.some(y => /^ohne Limette$/i.test(y))); })() &&
  !T.excludablesFor(CH).some(x => x.id === "limette") && T.includablesFor(CH).some(x => x.id === "limette" && x.role === "fixed"), true);
check("Salsa Mild/Medium bei „No sauce/cheese/dips“ erlaubt (User 16.09.2026); Sour Cream/Guacamole/Cheesesauce/Extra-Käse gefiltert, bei den Tacos fällt die Standard-Sour-Cream weg („ohne Sour Cream“)", (() => {
  const pass = T.switchPass(CH, stCH), sal = chOpt(CHD.cup, "salsa", "Mild");
  const tacos = runCH(tDef, chSt(null, null, { cup: false, salat: false, burrito: false, quesadillas: false, crunchwraps: false, tostados: false }));
  return pass(sal) && !sal.sauce && sal.short === "Salsa Mild/Medium" && sal.orderName === "Mild or Medium (your choice)" && ["cream", "extras"].every(g => chG(CHD.cup, g).options.filter(o => /Sour Cream|Guacamole|Cheesesauce|Cheddar/.test(o.name)).every(o => !pass(o))) &&
    tacos.length > 0 && tacos.every(x => !x.fixed.some(f => f.ing === "sour_cream") && (x.type === "taco_vegan" || x.removed.includes("ohne Sour Cream"))) && runCH(tgt(60, 70, 18)).some(r => chOpts(r).some(o => o.group === "salsa"));
})(), true);
check("No sauce/cheese/dips AUS: Käse (Salat: + California Dressing, Tacos: + Sour Cream) bleibt Standard, Sour Cream/Salsa möglich", (() => {
  const r = runCH(tgt(55, 60, 40), chSt(null, { noSauce: false }));
  return r.length > 0 && r.filter(x => x.type !== "snacks" && x.type !== "taco_vegan").every(x => x.fixed.some(f => f.ing === "cheddar_jack_cheese") && !x.removed.some(y => /^ohne Cheddar/i.test(y)) && (x.type !== "salat" || x.fixed.some(f => f.ing === "california_dressing")) && (!x.type.startsWith("taco") || x.fixed.some(f => f.ing === "sour_cream"))) &&
    r.some(x => chOpts(x).some(o => o.group === "cream" || o.group === "salsa"));
})(), true);
check("Pflicht Guacamole: Veggie-/Vegan-Tacos behalten ihre Standard-Guacamole, die übrigen bekommen das Guacamole-Extra; Pflicht Cheddar bei „No sauce“ AN hält den Standard-Käse", (() => {
  const g = runCH(tgt(50, 90, 30), stCH, null, ["guacamole"]), c = runCH(tDef, stCH, null, ["cheddar_jack_cheese"]);
  return g.length > 0 && g.every(x => x.type !== "snacks" && (x.fixed.some(f => f.ing === "guacamole") || chOpts(x).some(o => o.group === "extras" && o.ing === "guacamole"))) &&
    c.length > 0 && c.every(x => x.type !== "snacks" && x.fixed.some(f => f.ing === "cheddar_jack_cheese"));
})(), true);
check("Pflicht-Snack: aus ausgeschalteter Kategorie möglich; bei Max. items 1 nur als einziger Artikel; Ausschluss eines Snacks → nie", (() => {
  const a = runCH(tgt(90, 110, 40), chSt(null, null, { crunchwraps: false }), null, ["crunchwrap_chicken"]);
  const one = runCH(tgt(40, 60, 40), chSt({ maxN: 1 }), null, ["crunchwrap_beef"]);
  const ex = runCH(tgt(120, 180, 55), chSt({ maxN: Infinity }), ["crunchwrap_beef", "crunchwrap_chicken"]);
  return a.length > 0 && a.every(x => x.parts.some(pt => pt.opt.ing === "crunchwrap_chicken")) && one.length > 0 && one.every(x => x.type === "snacks" && chItems(x) === 1) &&
    ex.length > 0 && ex.every(x => !chOpts(x).some(o => o.ing === "crunchwrap_beef" || o.ing === "crunchwrap_chicken"));
})(), true);
check("Ausschluss: Eisbergsalat → „Ohne Eisbergsalat“ (Cup) bzw. „ohne Eisbergsalat“ (Tacos), beim Burrito kein „Mit Eisbergsalat“; Chicken → weder Chicken-Produkt noch -Extra noch Mix-Tacos", (() => {
  const r = runCH(tDef, stCH, ["eisbergsalat"]);
  const nc = runCH(tgt(90, 70, 25), chSt({ extra: { maxExtras: 6 } }), ["chicken"]);
  return r.length > 0 && r.every(x => !x.fixed.some(f => f.ing === "eisbergsalat") && !chOpts(x).some(o => o.ing === "eisbergsalat") && (!(x.type === "cup" || x.type.startsWith("taco")) || x.removed.some(y => /^ohne Eisbergsalat$/i.test(y)))) &&
    nc.length > 0 && nc.every(x => !chOpts(x).some(o => o.ing === "chicken" || o.ing === "mix_taco"));
})(), true);
check("Burrito „Mit Eisbergsalat“: der Optimizer darf ihn dazunehmen; er steht im Kartentitel und im Order Guide", (() => {
  const r = runCH(tDef, chSt(null, null, { cup: false, salat: false, taco: false }));
  const w = r.filter(x => x.parts.some(pt => pt.opt.addName));
  return w.length > 0 && w.every(x => /Eisbergsalat/.test(T.chidobaSummary(x)) && CH.orderSteps(x).some(s => s.l === "Wähle deine Zutaten" && /^Mit Eisbergsalat/.test(s.v)));
})(), true);
check("keine Doppel-Anordnungen (Chicken Cup + Beef = Beef Cup + Chicken) und keine wertgleichen Veggie-/Vegan-Taco-Paare", [tDef, tgt(80, 60, 25), tgt(100, 90, 30), tgt(80, 110, 35)].every(tt => { const r = runCH(tt); return r.length > 0 && new Set(r.map(T.bowlSameKey)).size === r.length && new Set(r.map(x => x.menu.cat + "|" + T.KEYS.map(k => x.nutrition[k]).join("/") + "|" + x.price)).size === r.length; }), true);
check("Preislimit 20 €: Ergebnisse, keines teurer (auch mit Snacks)", (() => { const r = runCH({ ...tDef, maxPrice: 20 }, chSt({ maxN: Infinity })); return r.length > 0 && r.every(x => x.price <= 20 + 1e-9); })(), true);

// ── Order Guide je Kategorie (Wolt-Bestellfenster, durchgeklickt am 27.09.2026) ──
const chSel = (tp, prodName, more, side, removed, fixed) => { const m = CHD[tp]; return { type: tp, menu: Object.assign({}, m, { groups: [...m.groups, { id: "snacks", name: "Snacks & sides", min: 0, max: 4, none: null, options: CHD.snacks.map(s => Object.assign({}, s, { group: "snacks", role: "base", maxQty: 4 })) }] }), parts: [{ opt: chOpt(m, "produkt", prodName), qty: 1 }, ...(more || [])], side: side || null, dip: null, fixed: fixed || m.fixed, removed: removed || [], price: 0, nutrition: {} }; };
const snackPart = (name, qty) => ({ opt: Object.assign({}, chSnack(name), { group: "snacks", role: "base" }), qty: qty || 1 });
const guide = sel => CH.orderSteps(sel).map(x => x.l + ": " + x.v).join(" | ");
check("Order Guide Cup: Artikel → Deine Basis → Wähle deine Zutaten („Ohne Black Beans · Ohne Cheddar Jack Cheese“) → Cream/Salsa „Ohne …“ → Extras → Snack als weiterer Artikel mit Menge und Hinweis",
  guide(chSel("cup", "Beef Cup", [{ opt: chOpt(CHD.cup, "extras", "Chicken"), qty: 1 }, snackPart("Chili con Carne")], chOpt(CHD.cup, "basis", "Gewürzreis"), ["Ohne Cheddar Jack Cheese"])) ===
  "Item: Beef Cup | Deine Basis: Gewürzreis | Wähle deine Zutaten: Ohne Black Beans · Ohne Cheddar Jack Cheese | Deine Cream: Ohne Creme | Deine Salsa: Ohne Salsa | Deine Extras: Chicken | + Item: 1× Chili con Carne — keep Sour Cream and Tortilla Strips (both are in the values)", true);
check("Order Guide Salat: ohne Basis-Schritt, „Deine Soße: Ohne Cream“, Tortilla Strips + Dressing abgewählt (Fenster-Reihenfolge)",
  guide(chSel("salat", "Chicken Salat", [{ opt: chOpt(CHD.salat, "zutaten", "Black Beans"), qty: 1 }], null, ["Ohne Cheddar Jack Cheese", "Ohne California Dressing", "Ohne Tortilla Strips"])) ===
  "Item: Chicken Salat | Wähle deine Zutaten: Ohne Cheddar Jack Cheese · Ohne Tortilla Strips · Ohne California Dressing | Deine Soße: Ohne Cream | Deine Salsa: Ohne Salsa", true);
check("Order Guide Burrito (wie das Bestellfenster in der Einfügung des Users): Basis → Zutaten („Mit Eisbergsalat · Ohne Black Beans …“) → Cream → Salsa → Extras; Flavored Skin bleibt leer",
  guide(chSel("burrito", "Chicken Burrito", [{ opt: chOpt(CHD.burrito, "zutaten", "Eisbergsalat"), qty: 1 }, { opt: chOpt(CHD.burrito, "salsa", "Mild"), qty: 1 }, { opt: chOpt(CHD.burrito, "extras", "Filetsteak"), qty: 1 }], chOpt(CHD.burrito, "basis", "Cubes"), ["Ohne Cheddar Jack Cheese", "Ohne Limette"])) ===
  "Item: Chicken Burrito | Deine Basis: Cubes | Wähle deine Zutaten: Mit Eisbergsalat · Ohne Black Beans · Ohne Cheddar Jack Cheese · Ohne Limette | Deine Cream: Ohne Creme | Deine Salsa: Mild or Medium (your choice) | Deine Extras: Filetsteak", true);
check("Order Guide Tacos je Produkt in dessen Fenster-Reihenfolge: 3x Chicken (Salsa zuerst) und 3x Beef (Zutaten → Cream → Salsa); „Wähle deine Cream: ohne Sour Cream“", (() => {
  const rem = ["ohne Cheddar Jack", "ohne Limette", "ohne Sour Cream"];
  const c = guide(chSel("taco", "3x Chicken Soft Taco", [{ opt: chOpt(CHD.taco, "salsa", "Mild"), qty: 1 }, { opt: chOpt(CHD.taco, "extras", "Chicken"), qty: 1 }], null, rem));
  const b = guide(chSel("taco", "3x Beef Soft Taco", [snackPart("Crunchwrap Beef", 2)], null, rem));
  return c === "Item: 3x Chicken Soft Taco | Wähle deine Salsa: Mild or Medium (your choice) | Wähle deine Zutaten: ohne Cheddar Jack · ohne Limette | Wähle deine Cream: ohne Sour Cream | Wähle deine Extras: Chicken" &&
    b === "Item: 3x Beef Soft Taco | Wähle deine Zutaten: ohne Cheddar Jack · ohne Limette | Wähle deine Cream: ohne Sour Cream | Wähle deine Salsa: Ohne Salsa | + Item: 2× Crunchwrap Beef";
})(), true);
check("Order Guide Veggie Soft Tacos: Zutaten → Basis → Cream → Salsa (Reihenfolge laut Wolt); nur Snacks: erster Snack = Artikel", guide(chSel("taco_veggie", "3 x Veggie Soft Taco", [], chOpt(CHD.taco_veggie, "basis", "Gewürzreis"), ["Ohne Cheddar Jack Cheese", "ohne Limette", "ohne Sour Cream"])) ===
  "Item: 3 x Veggie Soft Taco | Wähle deine Zutaten: ohne Black Beans · Ohne Cheddar Jack Cheese · ohne Limette | Deine Basis: Gewürzreis | Wähle deine Cream: ohne Sour Cream | Wähle deine Salsa: Ohne Salsa" &&
  guide({ type: "snacks", menu: T.chidobaSnackMenu(4, stCH, null, null), parts: [snackPart("Crunchwrap Beef", 2), snackPart("Chili con Carne")], side: null, dip: null, fixed: [], removed: [] }) === "Item: 2× Crunchwrap Beef | + Item: 1× Chili con Carne — keep Sour Cream and Tortilla Strips (both are in the values)", true);
check("Zusammenfassung + Suche + Listen: „Beef Cup + Gewürzreis + Chicken + Chili con Carne“; Suche mit Produktart und Snacks, ohne Nullwerte; Listen mit Snacks (Rolle base, Gruppe = Kategorie), ohne Salat-Basis/Tortillas", (() => {
  const s = T.chidobaSummary(chSel("cup", "Beef Cup", [{ opt: chOpt(CHD.cup, "extras", "Chicken"), qty: 1 }, snackPart("Chili con Carne")], chOpt(CHD.cup, "basis", "Gewürzreis")));
  const idx = T.SEARCH_INDEX.filter(x => x.resto === "Chidoba (Wolt)"), inc = T.includablesFor(CH), ex = T.excludablesFor(CH);
  return s === "Beef Cup + Gewürzreis + Chicken + Chili con Carne" && idx.some(x => x.name === "Chicken (Cup protein)" && x.kcal === 116.8) && idx.some(x => x.name === "Chicken (Tacos protein)" && x.kcal === 140.16) &&
    idx.some(x => x.name === "Crunchwrap Beef (Snack)") && idx.some(x => x.name === "Cheese Quesadilla (Side)") && idx.some(x => x.name === "Chili con Carne (Snack)") && idx.some(x => x.name === "Salsa Mild/Medium (Cup)") &&
    !idx.some(x => /Veggie Soft Tacos|Vegan Soft Tacos/.test(x.name)) && idx.every(x => x.kcal > 0 || x.protein > 0 || x.carbs > 0 || x.fat > 0) &&
    inc.find(x => x.id === "crunchwrap_beef").role === "base" && inc.find(x => x.id === "crunchwrap_beef").group === "Crunchwraps" && inc.find(x => x.id === "chicken").role === "protein" && inc.find(x => x.id === "mix_taco").name === "Mix Soft Tacos" &&
    !inc.some(x => ["salatbasis", "tortilla", "softtaco"].includes(x.id)) && ex.every(x => x.defaultOff === undefined && x.role === undefined) && new Set(ex.map(x => x.id)).size === ex.length && inc.length === 29 && ex.length === 28;
})(), true);
check("Karten-Untertitel: Burrito mit Basis/Beans/Cream/Salsa/Extras, Tacos mit „no sour cream“, Snacks nur mit Artikelzahl", (() => {
  global.__h = (type, props, ...children) => ({ type, props: props || {}, children });
  const sub = sel => T.chidobaCard(Object.assign({ key: "x", nutrition: T.sumN([], 1), price: 0 }, sel), { selected: false, onSelect: () => {} }).props.sub;
  const b = sub(chSel("burrito", "Beef Burrito", [], chOpt(CHD.burrito, "basis", "Gewürzreis"), [], CHD.burrito.fixed));
  const tc = sub(chSel("taco", "3x Beef Soft Taco", [snackPart("Crunchwrap Beef", 2)], null, ["ohne Sour Cream"], CHD.taco.fixed.filter(f => f.ing !== "sour_cream")));
  const sn = sub({ type: "snacks", menu: T.chidobaSnackMenu(4, stCH), parts: [snackPart("Crunchwrap Beef", 2)], side: null, dip: null, fixed: [], removed: [] });
  global.__h = null;
  return b === "Burrito · Gewürzreis · no beans · no cream · no salsa · 0 extras" && tc === "Tacos · no sour cream · no salsa · 0 extras · + 2 snacks" && sn === "Snacks & sides only · 2 items";
})(), true);
check("Config-Karte: Chips „Main product“ + „Snacks & sides“, „Max. items per order“ 1/2/3/5/∞, „Max. extras per main product“", (() => {
  global.__h = (type, props, ...children) => ({ type, props: props || {}, children });
  const labels = [], texts = []; const walk = n => { if (n == null || n === false) return; if (Array.isArray(n)) return n.forEach(walk); if (typeof n !== "object") return texts.push(String(n)); if (n.props && n.props.label) labels.push(n.props.label + ":" + !!n.props.active); walk(n.children); };
  walk(T.chidobaConfigCard({ st: stCH, update: () => {} }, "x"));
  global.__h = null;
  return labels.join() === "Cup:true,Salat:true,Burrito:true,Tacos (3×):true,Quesadillas:true,Crunchwraps:true,Tostados:true,Chili con Carne:false,1:false,2:false,3:false,5:true,∞:false,0:false,1:false,2:false,3:false,4:false,5:true,6:false" &&
    ["Main product (at most one per order — optimizer chooses the best)", "Snacks & sides (added as they are, also several)", "Max. items per order", "Max. extras per main product"].every(x => texts.includes(x));
})(), true);
check("All: Chidoba mit einem Treffer und Preis", (() => { const a = T.optimizeAll(tDef, "macros", {}, 5, false); return a.filter(r => r._resto === "chidoba").length === 1 && typeof a.find(r => r._resto === "chidoba").price === "number"; })(), true);
// Exaktheit: die Menüs einer Suche (Hauptprodukte mit Snack-Gruppe + „nur Snacks“) vollständig durchrechnen, Ranglisten mischen
const chRaw = (menus, tt, md, pp, oo) => T.chidobaCombos(menus, tt, md, pp, Object.assign({ maxMs: Infinity }, oo, { raw: true })).map(r => r.rawScore);
const chEx = (menus, tt, md, pp, oo) => menus.flatMap(m => exhaustiveBowl(m, tt, md, pp, Object.assign({}, oo, { include: oo.includeFor ? oo.includeFor(m) : oo.include }))).sort((a, b) => a - b).slice(0, 30);
const chCases = [
  [["cup", "salat"], tDef, "macros", {}, stCH, [], 3],
  [["burrito", "taco"], kcalT(900), "calories", { hp: true, lf: true }, chSt(null, null, { quesadillas: false, tostados: false }), [], 3],
  [["taco", "taco_veggie"], tgt(90, 110, 40), "macros", {}, chSt(null, { noSauce: false }, { crunchwraps: true }), ["crunchwrap_beef"], 3],
  [["cup"], tgt(70, 100, 40), "macros", {}, chSt(null, { noSauce: false }), ["guacamole"], 2],
  [[], tgt(60, 120, 45), "macros", {}, chSt(null, null, { chili: true }), [], 4],
  [["salat", "taco_vegan"], kcalT(1200), "calories", {}, stCH, ["black_beans"], 3],
];
let exCH = 0;
for (const [types, tt, md, pp, st, inc, K] of chCases) {
  const picks = new Set(inc), pass = T.switchPass(CH, st);
  const menus = types.map(tp => T.chidobaMenu(tp, st.sw, null, picks, K - 1, st)).concat([T.chidobaSnackMenu(K, st, null, picks)]);
  const oo = { cap: K, maxExtras: 3, includeFor: m => inc.filter(id => !m.fixed.some(f => f.ing === id)), keep: x => picks.has(x.ing) || pass(x) };
  if (sameTop(chRaw(menus, tt, md, pp, oo), chEx(menus, tt, md, pp, oo))) exCH++;
}
check("Chidoba exakt: Top 30 = vollständige Durchrechnung aller Menüs einer Suche inkl. Snacks (Kategorien, Schalter, Pflicht, nur Snacks; 6 Fälle)", exCH, chCases.length);
check("Laufzeit: Standard, ∞ Artikel mit Saucen und 6 Extras sowie Kalorien-Modus mit Präferenzen im Zeitbudget (kein approx)", (() => {
  const a = runCH(tgt(120, 170, 50), chSt({ maxN: Infinity, extra: { maxExtras: 6 } }, { noSauce: false }, { chili: true }));
  const b = runCH(kcalT(1300), chSt({ maxN: Infinity, extra: { maxExtras: 6 } }, { noSauce: false }, { chili: true }), null, null, "calories", { hp: true });
  const c = runCH(kcalT(700), chSt({ maxN: 3 }), null, null, "calories", { lc: true, hf: true });
  return !rCH.approx && a.length > 0 && !a.approx && b.length > 0 && !b.approx && c.length > 0 && !c.approx;
})(), true);

// ── Lorys Gymfood (Wolt, à la carte) ──
sect("Lorys Gymfood (Wolt, à la carte)");
const LY = T.RESTO_BY_KEY.lorys, LYD = T.LORYS;
const rawLY = U.readJSON(__dirname + "/data/lorys-raw.json");
const updLY = require("./lorys-update.js"), crawlLY = require("./lorys-crawl.js");
const lyItem = name => LYD.items.find(x => x.name === name);
const lySite = name => rawLY.site.find(p => p.name === name);
check("Registry: Lorys Gymfood (Wolt) — à la carte, accurate, keine Schalter, Kategorien Bowls/Wraps/Burger/Beilagen (alle an)", !!LY && LY.kind === "ac" && LY.accurate === true && LY.platform === "Wolt" && LY.name === "Lorys Gymfood (Wolt)" && LY.switches.length === 0 && LYD.cats.map(c => c.id + ":" + c.on).join() === "bowls:true,wraps:true,burger:true,beilagen:true" && /standard choice/.test(LY.note) && /fibre, sugar, saturated fat and salt show as 0/.test(LY.note), true);
check("LORYS-Block = lorys-update.js(data/lorys-raw.json) (Block aktuell)", JSON.stringify(updLY.buildData(rawLY)) === JSON.stringify({ cats: LYD.cats, items: LYD.items }), true);
check("Website-Parser: „Kcal … | KH … | E … | F …“ in beliebiger Reihenfolge und Schreibweise; fehlende/doppelte/unbekannte Angaben → Fehler; Wolt-Beschreibung „kcal: … Kh:/C: … E:/P: … F: …“", (() => {
  const a = crawlLY.parseSiteMacros("Tortilla-Wrap\n\nKCAL 575 | KH 49 | E 42 | F 24"), b = crawlLY.parseSiteMacros("Eier\n\nKcal 470 | KH 43 | F 26 | E 24");
  return a.values.kcal === 575 && a.values.carbs === 49 && a.values.protein === 42 && a.values.fat === 24 && b.values.fat === 26 && b.values.protein === 24
    && /fehlt/.test(crawlLY.parseSiteMacros("Kcal 1 | KH 2 | E 3").error) && /doppelt/.test(crawlLY.parseSiteMacros("Kcal 1 | KH 2 | E 3 | E 4").error) && /unbekannt/.test(crawlLY.parseSiteMacros("Kcal 1 | KH 2 | E 3 | Z 4").error) && /keine/.test(crawlLY.parseSiteMacros("nur Text").error)
    && JSON.stringify(crawlLY.parseWoltMacros("… kcal: 688 C: 61 P: 30 F: 35")) === JSON.stringify({ kcal: 688, carbs: 61, protein: 30, fat: 35 }) && crawlLY.parseWoltMacros("Hausgemachter Hummus") === null;
})(), true);
check("17 Gerichte im Tracker (20 bei Wolt; Spicy Gurkensalat, Hummus, Bulking Beef Burger gesperrt) mit Wolt-Preis und Website-Werten (Standard-Auswahl): High Protein Chicken Bowl 17,90 € · 732 kcal / 60 KH / 69 E / 23 F; Chicken Wrap 11,90 €; Plant Based Protein Bowl 12,90 €", LYD.items.length === 17 && rawLY.wolt.items.length === 20 && LYD.items.every(x => typeof x.price === "number" && x.price > 0) && (() => { const b = lyItem("High Protein Chicken Bowl"); return b.price === 17.9 && b.kcal === 732 && b.carbs === 60 && b.protein === 69 && b.fat === 23; })() && lyItem("High Protein Chicken Wrap").price === 11.9 && lyItem("Plant Based Protein Bowl").price === 12.9 && LYD.items.every(x => ["kcal", "carbs", "protein", "fat"].every(k => x[k] === lySite(rawLY.wolt.items.find(w => w.name === x.name).siteName).perServing[k])), true);
check("Nicht angegeben (nur kcal/KH/E/F auf der Website): gesättigte Fettsäuren, Zucker, Ballaststoffe, Salz = 0 und dokumentiert", LYD.items.every(x => x.sat === 0 && x.sugars === 0 && x.fibre === 0 && x.salt === 0) && rawLY._meta.notDeclared.join() === "sat,sugars,fibre,salt" && /nur kcal, Kohlenhydrate, Eiweiß und Fett/.test(rawLY._meta.basis), true);
check("Pflicht-Auswahlen bei Wolt → Standard-Option im Order Guide: Chicken Bowl Sesam-Miso-Sauce, Farmers Bowl Rindfleisch 200g, alle Burger Brioche Bun; optionale Add-ons nicht vorbelegt (im Wolt-UI geprüft)", lyItem("High Protein Chicken Bowl").orderNote === "Sauce nach Wahl (Hühnchen-Bowl): Lorys Sesam-Miso-Sauce" && lyItem("Lorys Farmers Bowl").orderNote === "Proteinauswahl (Lorys Farmers Bowl): Rindfleisch 200g" && LYD.items.filter(x => x.cat === "burger").every(x => x.orderNote === "Bun Type: Brioche Bun") && LYD.items.filter(x => x.orderNote).length === 5 && rawLY._meta.checks.some(c => /Plant Based Protein Bowl.*12,90 €/.test(c)), true);
check("Zuordnung Wolt → Website: Pommes Frites = „Pommes Frites inkl. Dip“ (580 kcal), Süßkartoffelpommes = „Süßkartoffel Pommes inkl. Dip“; Hinweis „inkl. Dip“ dokumentiert", rawLY._meta.mapping["Pommes Frites"] === "Pommes Frites inkl. Dip" && rawLY._meta.mapping["Süßkartoffelpommes"] === "Süßkartoffel Pommes inkl. Dip" && lyItem("Pommes Frites").kcal === 580 && rawLY._meta.notes.length === 2 && rawLY._meta.notes.every(n => /inkl\. Dip/.test(n)), true);
check("Gesperrt (User 16./17.09.2026): Spicy Gurkensalat, Hausgemachter Hummus, Bulking Beef Burger — im Datensatz mit Grund, nicht im Block, nicht in Suche/Listen, Hinweis in der App; Auffälligkeiten bleiben dokumentiert", (() => { const names = ["Spicy Gurkensalat", "Hausgemachter Hummus", "Bulking Beef Burger"]; return names.every(n => { const w = rawLY.wolt.items.find(x => x.name === n); return !!w && /passen nicht zu/.test(w.blocked) && rawLY._meta.blocked.some(b => b.startsWith(n + " — ")) && !LYD.items.some(x => x.name === n) && !T.SEARCH_INDEX.some(x => x.name === n) && !T.includablesFor(LY).some(x => x.name === n) && LY.note.includes(n) && rawLY._meta.anomalies.some(a => a.name === n); }) && rawLY._meta.blocked.length === 3 && /101 kcal passen nicht zu 23 g Fett/.test(rawLY.wolt.items.find(x => x.name === "Spicy Gurkensalat").blocked) && rawLY._meta.decisions.some(d => /Hausgemachter Hummus und Bulking Beef Burger sperren/.test(d)); })(), true);
check("Nicht im Tracker: Breakfast, Shakes/Smoothies, Getränke (User 16.09.2026) — dokumentiert, kein solches Produkt im Block", ["BREAKFAST", "SHAKES", "Protein Shakes/Smoothies", "Alkoholfreie Getränke"].every(n => rawLY._meta.skipped.some(x => x.includes(n))) && !LYD.items.some(x => /Shake|Smoothie|Pancake|Stulle|Eggs|Kola|Wasser/i.test(x.name)) && rawLY._meta.notOnWolt.length === 0, true);
check("_meta: Entscheidungen mit Datum; Auffälligkeiten (Spicy Gurkensalat, Hummus, Bulking Beef Burger) und Wolt-Beschreibung ≠ Website bei 5 Gerichten (Farmers Bowl 1154 vs. 854 kcal); Schalentier/Koriander geprüft", rawLY._meta.decisions.length === 5 && rawLY._meta.decisions.every(d => /^User 1[67][.]09[.]2026/.test(d)) && ["Spicy Gurkensalat", "Hausgemachter Hummus", "Bulking Beef Burger"].every(n => rawLY._meta.anomalies.some(a => a.name === n)) && rawLY._meta.anomalies.some(a => a.name === "Wolt-Beschreibung ≠ Website" && /bei 5 Gerichten/.test(a.issues[0]) && /Lorys Farmers Bowl: Website 1154\/58\/91\/73 · Wolt-Beschreibung 854\/58\/49\/73/.test(a.issues[0])) && /Thunfisch, Lachs = Fisch/.test(rawLY._meta.shellfish) && /kein Tracker-Produkt/.test(rawLY._meta.dislikes), true);
const stLY = T.defaultRestoState(LY);
const runLY = (t, st, ex, inc, mode, p) => T.runOptimize(LY, t, mode || "macros", p || {}, st || stLY, new Set(ex || []), new Set(inc || []));
const rLY = runLY(tDef);
check("Standard: Ergebnisse aus allen vier Kategorien möglich, höchstens 5 Gerichte, Preis = Σ Wolt-Preise; bestes Ergebnis Chicken Wrap + Rote Beete Salat (748 kcal, 16,40 €)", rLY.length > 0 && rLY.every(r => r.items.length <= 5 && Math.abs(r.price - Math.round(r.items.reduce((a, x) => a + x.price * 100, 0)) / 100) < 1e-9) && T.summarizeResult(LY, rLY[0]) === "High Protein Chicken Wrap + Lorys Rote Beete Salat" && rLY[0].nutrition.kcal === 748 && rLY[0].price === 16.4, true);
check("Must include Pure Beef Burger: in jeder Bestellung; Ausschluss Chicken Wrap wirkt", (() => { const r = runLY(tDef, stLY, ["high_protein_chicken_wrap"], ["pure_beef_burger"]); return r.length > 0 && r.every(x => x.items.some(y => y.id === "pure_beef_burger") && !x.items.some(y => y.id === "high_protein_chicken_wrap")); })(), true);
check("Preislimit 15 €: Ergebnisse, keines teurer; Kategorie Burger aus → keine Burger", (() => { const r = runLY({ ...tDef, maxPrice: 15 }); const nb = runLY(tgt(60, 60, 45), { ...stLY, cats: { ...stLY.cats, burger: false } }); return r.length > 0 && r.every(x => x.price <= 15 + 1e-9) && nb.length > 0 && nb.every(x => x.items.every(y => y.cat !== "burger")); })(), true);
check("Order Guide mit Standard-Auswahl („1× High Protein Chicken Bowl — Sauce nach Wahl (Hühnchen-Bowl): Lorys Sesam-Miso-Sauce“), Suche + Listen + All mit Preis", (() => { const st1 = T.orderStepsFor(LY, { items: [lyItem("High Protein Chicken Bowl"), lyItem("Pure Beef Burger")] }); const a = T.optimizeAll(tDef, "macros", {}, 5, false); return st1[0].v === "High Protein Chicken Bowl — Sauce nach Wahl (Hühnchen-Bowl): Lorys Sesam-Miso-Sauce" && st1[1].v === "Pure Beef Burger — Bun Type: Brioche Bun" && T.SEARCH_INDEX.filter(x => x.resto === "Lorys Gymfood (Wolt)").length === 17 && T.includablesFor(LY).length === 17 && T.excludablesFor(LY).length === 17 && a.filter(r => r._resto === "lorys").length === 1 && typeof a.find(r => r._resto === "lorys").price === "number"; })(), true);

// ── Die gruene Kaffeebohne (Wolt, à la carte mit Varianten) ──
sect("Die gruene Kaffeebohne (Wolt, à la carte mit Varianten)");
const KB = T.RESTO_BY_KEY.kaffeebohne, KBD = T.KAFFEEBOHNE;
const rawKB = U.readJSON(__dirname + "/data/kaffeebohne-raw.json");
const updKB = require("./kaffeebohne-update.js"), crawlKB = require("./kaffeebohne-crawl.js");
const kbProd = name => rawKB.wolt.products.find(p => p.name === name);
const kbItem = id => KBD.items.find(x => x.id === id);
check("Registry: Die gruene Kaffeebohne (Wolt) — à la carte, accurate, keine Schalter, Kategorien Balance/High Protein Bowls + Bagels (alle an; Low Carb ohne Gericht → kein Chip)", !!KB && KB.kind === "ac" && KB.accurate === true && KB.platform === "Wolt" && KB.name === "Die gruene Kaffeebohne (Wolt)" && KB.switches.length === 0 && KBD.cats.map(c => c.id + ":" + c.on).join() === "balance:true,highprotein:true,bagels:true" && /low-carb salads and the Salat Mix option/.test(KB.note) && /dip, which has no values/.test(KB.note) && /Lean Super Salad, Vital Boost Bowl, Classic Bowl/.test(KB.note), true);
check("KAFFEEBOHNE-Block = kaffeebohne-update.js(data/kaffeebohne-raw.json) (Block aktuell)", JSON.stringify(updKB.buildData(rawKB)) === JSON.stringify({ cats: KBD.cats, choices: KBD.choices, items: KBD.items }), true);
check("Parser Wolt-Beschreibung: „Nährwerte: Protein … | Fett(i) … | Kohlenhydrate … | Kalorien … kcal (/) … kJ“, Empfehlung; Options-Änderungen mit Vorzeichen", (() => {
  const a = crawlKB.parseNutrition("Protein:\n50 g Feta\n\nNährwerte:\nProtein 47 g | Fetti 22 g | Kohlenhydrate 82 g | Kalorien 713 kcal 2983 kJ\nBei Empfohlenem Hühnchen mit Reis\nAllergene: Erdnüsse");
  const b = crawlKB.parseNutrition("Nährwerte:\nProtein 42 g | Fett 22 g | Kohlenhydrate 47 g | Kalorien 605 kcal\n");
  const o = crawlKB.parseOption("vegane Hünchen (200g) (-12,9 g Protein, +0,3 KH, +10,6 g Fett, +62 kcal, +259kJ)"), d = crawlKB.parseOption("Hähnchen 200g"), sm = crawlKB.parseOption("Salat Mix (80g) Low Carb (-6,4 g Protein, -68,3 KH, -0,5 g Fett, -272 kcal, -1138kJ)");
  return a.values.protein === 47 && a.values.fat === 22 && a.values.carbs === 82 && a.values.kcal === 713 && a.kJ === 2983 && a.basis === "Hühnchen mit Reis" && b.kJ === null && b.values.kcal === 605 && /keine/.test(crawlKB.parseNutrition("Low-Carb-Bagel").error)
    && o.name === "vegane Hünchen (200g)" && JSON.stringify(o.delta) === JSON.stringify({ protein: -12.9, carbs: 0.3, fat: 10.6, kcal: 62, kJ: 259 }) && d.delta === null && sm.name === "Salat Mix (80g) Low Carb" && sm.delta.kcal === -272 && crawlKB.catKey("HEIßGETRÄNKE ☕") === "HEISSGETRÄNKE";
})(), true);
check("22 Gerichte laut Wolt (20 Bowls + Lachs Bagel + Green Power Bagel), 12 gesperrt → 10 im Tracker mit 74 Varianten (Balance 36, High Protein 36, Bagels 2)", rawKB.wolt.products.length === 22 && rawKB._meta.blocked.length === 12 && new Set(KBD.items.map(x => x.product || x.id)).size === 10 && KBD.items.length === 74 && ["lowcarb:0", "balance:36", "highprotein:36", "bagels:2"].every(e => { const [c, n] = e.split(":"); return KBD.items.filter(x => x.cat === c).length === +n; }), true);
check("Gesperrt mit Grund (dem User genannt): Lean Super Salad (Fett 167,7 g), Vital Boost Bowl (kcal ≠ kJ, Quinoa 125 g), Classic Bowl (Makros), Spicy Protein Salad/Bowls (Rinderhack nicht wählbar) — nicht im Block/Suche/Listen", ["Lean Super Salad 38 g Protein – Low Carb", "Vital Boost Bowl 35 g Protein", "Classic Bowl 39 g Protein", "Spicy Protein Salad 24 g Protein - Low Carb", "Spicy Protein Bowl 31 g Protein", "Spicy Protein Bowl 45 g Protein"].every(n => { const p = kbProd(n); return !!p && typeof p.blocked === "string" && rawKB._meta.blocked.some(b => b.startsWith(n + " — ")) && !KBD.items.some(x => x.productName === n || x.name === n) && !T.SEARCH_INDEX.some(x => x.name.startsWith(n)) && !T.includablesFor(KB).some(x => x.name === n); }) && /167,7/.test(kbProd("Lean Super Salad 38 g Protein – Low Carb").blocked) && /1870 kJ/.test(kbProd("Vital Boost Bowl 35 g Protein").blocked) && /Rinderhack/.test(kbProd("Spicy Protein Bowl 45 g Protein").blocked), true);
check("Varianten-Werte = Empfehlung + Änderungen laut Wolt: Shape Bowl 62 g Protein 687 kcal / 59,5 E / 88,6 KH / 7 F · 14,90 €; mit veganen Hackbällchen + Süßkartoffel 698 / 45 / 87,4 / 11,4 · 19,90 €", (() => {
  const d = kbItem("shape_bowl_62_g_protein__haehnchen__basmati_reis"), v = kbItem("shape_bowl_62_g_protein__vegane_hackbaellchen__suesskartoffel");
  return d.name === "Shape Bowl 62 g Protein" && d.kcal === 687 && d.protein === 59.5 && d.carbs === 88.6 && d.fat === 7 && d.price === 14.9 && v.name === "Shape Bowl 62 g Protein · vegane Hackbällchen · Süßkartoffel" && v.kcal === 698 && v.protein === 45 && v.carbs === 87.4 && v.fat === 11.4 && v.price === 19.9 && KBD.items.every(x => x.sat === 0 && x.sugars === 0 && x.fibre === 0 && x.salt === 0);
})(), true);
check("User 17.09.2026: alle Low-Carb-Salate gesperrt (~44 kcal zu viel), ebenso die Option Salat Mix (kein Salat-Mix-Varianten, nicht in den Optionen); Bagels ohne Optionen; Aufpreise: Quinoa/Süßkartoffel +2,50 €, vegane 200 g +2,50 €", (() => { const salads = rawKB.wolt.products.filter(p => p.cat === "lowcarb"); const lb = kbItem("lachs_bagel_36_g_protein"); return salads.length === 8 && salads.every(p => p.blocked) && salads.filter(p => /kcal ~44/.test(p.blocked)).length === 6 && !KBD.items.some(x => x.cat === "lowcarb" || (x.choices || []).includes("salat_mix")) && !KBD.choices.some(c => c.id === "salat_mix") && rawKB._meta.blockedOptions.length === 1 && /Salat Mix/.test(rawKB._meta.blockedOptions[0]) && lb && !lb.product && !lb.orderNote && lb.kcal === 460 && lb.price === 9.5 && kbItem("shape_bowl_36_g_protein__haehnchen__suesskartoffel").price === 16.4 && kbItem("shape_bowl_36_g_protein__vegane_huehnchen__basmati_reis").price === 13.9 && kbItem("shape_bowl_62_g_protein__vegane_huehnchen__basmati_reis").price === 17.4; })(), true);
check("Order Guide je Variante: Gericht (orderName) + Wolt-Optionsnamen in Wolt-Reihenfolge + Pflicht-Dip „any (no nutrition values — leave it out)“", (() => { const st1 = T.orderStepsFor(KB, { items: [kbItem("shape_bowl_62_g_protein__vegane_huehnchen__suesskartoffel"), kbItem("lachs_bagel_36_g_protein")] }); return st1[0].v === "Shape Bowl 62 g Protein — Wähle deine Proteine aus?: vegane Hünchen (200g) · Wähle deine Kohlenhydrate?: Süßkartoffel (250g) · Wähle dein Dip?: any (no nutrition values — leave it out)" && st1[1].v === "Lachs Bagel 36 g Protein" && rawKB._meta.dips.join() === "Mango Chili,French,Honig Senf,Italian,Parmesan"; })(), true);
check("Listen: Ausschluss = 10 Gerichte + 6 Optionen (Hähnchen … Süßkartoffel, ohne Salat Mix), Pflicht = 10 Gerichte; Such-Index mit allen 74 Varianten", T.excludablesFor(KB).length === 16 && KBD.choices.map(c => c.id).join() === "haehnchen,vegane_huehnchen,vegane_hackbaellchen,basmati_reis,bunter_bio_quinoa,suesskartoffel" && T.includablesFor(KB).length === 10 && T.SEARCH_INDEX.filter(x => x.resto === "Die gruene Kaffeebohne (Wolt)").length === 74, true);
check("_meta: Entscheidungen 17.09.2026, weggelassen (Fruit Bowls, Matcha, Eierspeisen, Heißgetränke, Getränke, 4 Frühstücke), Compleat-Kontrolle (5 Optionen gleich, Salat Mix + Quinoa abweichend), Auffälligkeiten (Salat-kcal, Shape Bowl 62)", rawKB._meta.decisions.length === 5 && rawKB._meta.decisions.every(d => /^User 17[.]09[.]2026/.test(d)) && ["FRUIT BOWLS", "MATCHA & CO", "EIERSPEISEN", "HEIßGETRÄNKE", "ALKOHOLFREIE GETRÄNKE", "Frühstücksteller", "Ostend-Frühstück"].every(n => rawKB._meta.skipped.some(x => x.includes(n))) && rawKB._meta.compleatCheck.filter(x => / → gleich$/.test(x)).length === 5 && rawKB._meta.compleatCheck.some(x => /^Salat Mix .* → abweichend$/.test(x)) && rawKB._meta.compleatCheck.some(x => /^Bunter Bio Quinoa .* → abweichend$/.test(x)) && rawKB._meta.anomalies.some(a => /Garden Crunch/.test(a.name)) && rawKB._meta.anomalies.some(a => a.name === "Shape Bowl 62 g Protein" && /62 g/.test(a.issues[0])), true);
const stKB = T.defaultRestoState(KB);
const runKB = (t, st, ex, inc, mode, p) => T.runOptimize(KB, t, mode || "macros", p || {}, st || stKB, new Set(ex || []), new Set(inc || []));
const rKB = runKB(tDef);
check("Standard: höchstens 5 Gerichte, Preis = Σ Wolt-Preise inkl. Aufpreise, keine wertgleichen Doppel-Bestellungen", rKB.length > 0 && rKB.every(r => r.items.length <= 5 && Math.abs(r.price - Math.round(r.items.reduce((a, x) => a + x.price * 100, 0)) / 100) < 1e-9) && new Set(rKB.map(r => T.acVariantKey(r.items))).size === rKB.length, true);
check("Must include Shape Bowl 62 g Protein: jede Bestellung enthält eine Variante (★ im Panel über product), Optimizer wählt Protein/Kohlenhydrate", (() => { const r = runKB(tDef, stKB, null, ["shape_bowl_62_g_protein"]); return r.length > 0 && r.every(x => x.items.some(y => y.product === "shape_bowl_62_g_protein")) && r.some(x => x.items.some(y => y.product === "shape_bowl_62_g_protein" && !(y.choices || []).includes("basmati_reis"))); })(), true);
check("Ausschluss: Option Hähnchen → keine Hähnchen-Variante; Gericht Shape Bowl 36 → keine seiner Varianten; Preislimit 15 € hält", (() => { const a = runKB(tDef, stKB, ["haehnchen"]), b = runKB(tDef, stKB, ["shape_bowl_36_g_protein"]), c = runKB({ ...tDef, maxPrice: 15 }); return a.length > 0 && a.every(x => x.items.every(y => !(y.choices || []).includes("haehnchen"))) && b.length > 0 && b.every(x => x.items.every(y => y.product !== "shape_bowl_36_g_protein")) && c.length > 0 && c.every(x => x.price <= 15 + 1e-9); })(), true);
check("Kaffeebohne exakt mit Pflicht-Gericht: bestes Ergebnis = vollständige Durchrechnung (Basis + 1 bzw. + 2 Gerichte, 3 Fälle)", (() => {
  const pool = KBD.items;
  return [["jungle_power_bowl_64_g_protein", tgt(90, 120, 30)], ["gym_junkie_bowl_50_g_protein", tgt(60, 60, 25)], ["shape_bowl_36_g_protein", tgt(70, 140, 25)]].every(([prod, tt]) => [2, 3].every(maxN => {
    const vs = pool.filter(x => x.product === prod);
    let best = Infinity;
    for (const v of vs) { best = Math.min(best, T.score(T.sumN([v], 1), tt, "macros", {})); for (let i = 0; i < pool.length; i++) { best = Math.min(best, T.score(T.sumN([v, pool[i]], 1), tt, "macros", {})); if (maxN === 3) for (let j = i; j < pool.length; j++) best = Math.min(best, T.score(T.sumN([v, pool[i], pool[j]], 1), tt, "macros", {})); } }
    const r = runKB(tt, { ...stKB, maxN }, null, [prod]);
    return r.length > 0 && Math.abs(r[0].score - best) < 1e-9;
  }));
})(), true);
check("All: Kaffeebohne mit einem Treffer und Preis", (() => { const a = T.optimizeAll(tDef, "macros", {}, 5, false); return a.filter(r => r._resto === "kaffeebohne").length === 1 && typeof a.find(r => r._resto === "kaffeebohne").price === "number"; })(), true);

// ── Stadtsalat (Wolt): ein Gericht mit Protein-Wahl, Extra Zutaten, Dressing ──
sect("Stadtsalat (Wolt, Gericht + Extra Zutaten + Dressing)");
const SS = T.RESTO_BY_KEY.stadtsalat, SSD = T.STADTSALAT;
const rawSS = U.readJSON(__dirname + "/data/stadtsalat-raw.json");
const konfSS = U.readJSON(__dirname + "/data/stadtsalat-konfigurator.json");
const updSS = require("./stadtsalat-update.js");
const ssG = (menu, gid) => menu.groups.find(g => g.id === gid) || { options: [] };
const ssDish = id => ssG(SSD.bowl, "gericht").options.concat(ssG(SSD.snack, "gericht").options).find(o => o.id === id);
const ssX = ing => ssG(SSD.bowl, "extras").options.find(o => o.ing === ing);
const ssDr = id => ssG(SSD.bowl, "dressing").options.find(o => o.id === id);
// Block-Option einer Stadtsalat-Produkt-id (über die Rohdaten: Gericht + Protein → Variante)
const ssVarOf = product => { for (const d of rawSS.wolt.dishes) for (const v of d.variants) if (v.product === product) return ssDish(U.slugId(d.name) + (v.protein ? "__" + U.slugId(v.protein) : "")); return null; };
check("Registry: Stadtsalat (Wolt) — BYO, accurate, Listen unter „stadtsalat“, Schalter „No dressing“ AN (filter)", !!SS && SS.kind === "byo" && SS.accurate === true && SS.platform === "Wolt" && SS.exclusionKey === "stadtsalat" && SS.switches.map(x => x.id + ":" + x.def).join() === "noDressing:true" && typeof SS.switches[0].filter === "function", true);
check("STADTSALAT-Block = stadtsalat-update.js(data/stadtsalat-raw.json) (Block aktuell)", (() => { const d = updSS.buildData(rawSS); return ["ingredients", "dishes", "groupNames", "bowl", "snack"].every(k => JSON.stringify(d[k]) === JSON.stringify(SSD[k])); })(), true);
const valSS = T.stadtsalatValidate();
if (valSS.length) console.log(valSS.join("\n"));
check("stadtsalatValidate ohne Probleme", valSS.length, 0);
check("User 17.09.2026: die 17 Wolt-Gerichte der Liste (16 Bowls + SWEET POTATO SNACK ohne Optionen)", SSD.dishes.map(d => d.name).join("|") === "Falafel Crush|Feel Good|Protein Fit|Harvest Time|Metabolic Balance|Holy Greek|Caesar's Classic|Mexican Taco|CAESAR PROTEIN PLATE|Peachy Feta|SWEET POTATO SNACK|Omega Protein Plate|Peachy Burrata|Fresh Kick|Falafel Protein Plate|Green Power|Ranch Protein Plate" && SSD.dishes.filter(d => d.type === "bowl").length === 16 && SSD.dishes.find(d => d.type === "snack").name === "SWEET POTATO SNACK" && ssG(SSD.snack, "gericht").options.length === 1 && SSD.snack.groups.length === 1, true);
check("Protein-Wahl laut Wolt: Holy Greek, Harvest Time, Protein Fit, Mexican Taco, Caesar's Classic, Green Power je 6 · CAESAR PROTEIN PLATE 3 · Ranch Protein Plate 2 → 41 + 8 ohne Wahl = 49 Bowl-Varianten", (() => { const n = id => ssG(SSD.bowl, "gericht").options.filter(o => o.ing === id).length; return ["holy_greek", "harvest_time", "protein_fit", "mexican_taco", "caesar_s_classic", "green_power"].every(id => n(id) === 6) && n("caesar_protein_plate") === 3 && n("ranch_protein_plate") === 2 && ssG(SSD.bowl, "gericht").options.length === 49 && ["falafel_crush", "feel_good", "metabolic_balance", "peachy_feta", "omega_protein_plate", "peachy_burrata", "fresh_kick", "falafel_protein_plate"].every(id => n(id) === 1 && !ssDish(id).proteinIng); })(), true);
check("Preise: Variante = Wolt-Gericht + Protein-Option (Holy Greek 16,75 + Pulled-Bio-Chicken 1,80 = 18,55 €, Bio-Tofu 16,75 €) = Stadtsalat-Preis; keine Preisabweichung Wolt ↔ Stadtsalat", ssDish("holy_greek__pulled_bio_chicken").price === 18.55 && ssDish("holy_greek__bio_tofu").price === 16.75 && ssDish("holy_greek__bio_steak").price === 20.35 && rawSS.wolt.dishes.every(d => d.variants.every(v => Math.abs(v.price - (d.price + v.optionPrice)) < 1e-9 && Math.abs(v.price - rawSS.products[v.product].price) < 1e-9)) && rawSS._meta.priceDiffs.length === 0, true);
check("Werte je Variante = Stadtsalat-Produkt (alle 8 Werte, ohne Dressing): Holy Greek Pulled-Bio-Chicken 578,49 kcal / 26,86 F / 10,99 ges. / 39,85 KH / 8,99 Z / 6,21 BS / 38,46 E / 5,30 Salz", rawSS.wolt.dishes.every(d => d.variants.every(v => { const o = ssVarOf(v.product); return o && T.KEYS.every(k => o[k] === v.values[k]) && o.weight === v.weight; })) && T.KEYS.map(k => ssDish("holy_greek__pulled_bio_chicken")[k]).join() === "578.49,26.86,10.99,39.85,8.99,6.21,38.46,5.3", true);
check("23 Extra Zutaten mit Wolt-Preis = Stadtsalat-Add-on (Portion laut Shop), je Option bis 10 bei Wolt; Pulled-Bio-Chicken 80 g 172,7 kcal / 23,68 E · 4,49 €", ssG(SSD.bowl, "extras").options.length === 23 && rawSS.extras.every(e => { const o = ssX(U.slugId(e.wolt)); return o && o.price === e.price && o.maxQty === 10 && T.KEYS.every(k => o[k] === rawSS.products[e.product].values[k]); }) && ssX("pulled_bio_chicken").kcal === 172.7 && ssX("pulled_bio_chicken").protein === 23.68 && ssX("pulled_bio_chicken").price === 4.49 && ssX("pulled_bio_chicken").weight === 80, true);
check("Dressings: 6 im Menü (1 Portion inklusive 0 € + Variante „+ Dressing (Extra)“ 2 Portionen +2,00 €); Joghurt-Minze und Gurke-Tahini (Minze) nie — nicht im Block, nicht in Listen/Suche", (() => { const dr = ssG(SSD.bowl, "dressing").options; const base = dr.filter(o => !o.variant), dbl = dr.filter(o => o.variant); return base.length === 6 && dbl.length === 6 && base.every(o => o.price === 0) && dbl.every(o => o.price === 2 && T.KEYS.every(k => Math.abs(o[k] - 2 * base.find(b => b.ing === o.ing)[k]) < 0.011) && o.order[0].group === "dressing_extra") && !dr.some(o => /Minze|Tahini/.test(o.name)) && rawSS.dressings.filter(d => d.never).map(d => d.wolt).join() === "Joghurt-Minze,Gurke-Tahini" && rawSS._meta.never.some(x => /Minze und Limettensaft/.test(x)) && !T.stadtsalatListEntries().some(x => /Minze|Tahini/.test(x.name)) && !T.SEARCH_INDEX.some(x => x.resto === "Stadtsalat (Wolt)" && /Minze|Gurke-Tahini/.test(x.name)); })(), true);
check("Caesar-Dressing 70 g = 323,92 kcal / 33,98 g Fett; 2 Portionen 647,84 kcal · +2,00 €", ssDr("d_caesar").kcal === 323.92 && ssDr("d_caesar").fat === 33.98 && ssDr("d_caesar_2").kcal === 647.84 && ssDr("d_caesar_2").price === 2 && ssDr("d_caesar_2").orderName === "Caesar", true);
// Konfigurator (User 17.09.2026: Proteine und Add-ons einzeln an- und abwählen): jede abgelesene Anzeige aus den Block-Werten nachrechnen (Rundung der Seite)
const ssShown = (i, v) => i === 0 ? Math.round(v) : i === 1 ? Math.floor(v + 1e-9) : Math.round(v * 100) / 100;
const ssVec = (o, mult) => [o.weight * mult, ...["kcal", "fat", "sat", "carbs", "sugars", "fibre", "protein", "salt"].map(k => o[k] * mult), o.price * mult];
const ssSame = (shown, raw) => shown.every((v, i) => Math.abs(v - ssShown(i, raw[i])) < 0.0051);
check("Konfigurator stadtsalat.de: alle 49 Bowl-Varianten (Klick aufs Protein) = Block-Werte (Gewicht, 8 Werte, Preis; kcal abgeschnitten wie die Seite)", konfSS.variants.length === 49 && konfSS.variants.every(x => { const o = ssVarOf(x.product); return o && ssSame(x.shown, ssVec(o, 1)); }), true);
check("Konfigurator: „Double up!“ je Protein (Holy Greek) = Variante + Extra-Zutat desselben Proteins (6×)", konfSS.doubleUp.length === 6 && konfSS.doubleUp.every(x => { const v = ssVarOf(x.product); const e = ssG(SSD.bowl, "extras").options.find(o => rawSS.extras.find(r => r.product === x.addon) && o.name === rawSS.extras.find(r => r.product === x.addon).wolt); return v && e && e.ing === v.proteinIng && ssSame(x.shown, ssVec(v, 1).map((val, i) => val + ssVec(e, 1)[i])); }), true);
check("Konfigurator: jede der 23 Extra Zutaten ×1 und ×2 auf Holy Greek Pulled-Bio-Chicken = Variante + n × Extra-Zutat (46 Anzeigen), zurück auf 0 = Ausgangswert", konfSS.extras.items.length === 23 && konfSS.extras.items.every(x => { const v = ssVarOf(konfSS.extras.base), e = ssX(U.slugId(x.wolt)); return v && e && ssSame(x.x1, ssVec(v, 1).map((val, i) => val + ssVec(e, 1)[i])) && ssSame(x.x2, ssVec(v, 1).map((val, i) => val + ssVec(e, 2)[i])) && ssSame(x.back, ssVec(v, 1)); }), true);
check("Konfigurator: Dressings ändern die Anzeige nicht (nur Preis +2,00 € je Extra-Dressing) → Dressing-Werte aus Shop-API und Allergenliste; Rohdaten-Kontrollen: Allergenliste 81 Produkte, Konfigurator 101 Anzeigen, keine Abweichung", konfSS.dressings.valuesUnchanged === true && Math.abs(konfSS.dressings.x1Price - konfSS.dressings.shown[9] - 2) < 1e-9 && Math.abs(konfSS.dressings.x2Price - konfSS.dressings.shown[9] - 4) < 1e-9 && rawSS._meta.allergene.checked === 81 && rawSS._meta.allergene.diffs.length === 0 && rawSS._meta.konfigurator.checked === 101 && rawSS._meta.konfigurator.diffs.length === 0, true);
check("Enthaltene Extra-Zutaten + Protein-Portionen: Holy Greek = Gurke, Tomate, Bio-Feta + Protein; Ranch/CAESAR PROTEIN PLATE doppeltes Protein; Falafel Protein Plate 1,66× Falafel + 2× Hummus; SWEET POTATO SNACK 3× Süßkartoffel + Bio-Feta", Object.keys(ssDish("holy_greek__bio_steak").contains).sort().join() === "bio_feta,bio_steak,gurke,tomate" && ssDish("ranch_protein_plate__planted_pulled").proteinQty === 2 && ssDish("ranch_protein_plate__planted_pulled").contains.planted_pulled === 2 && ssDish("caesar_protein_plate__mushroots_protein_baellchen").proteinQty === 2 && ssDish("falafel_protein_plate").contains.falafel === 1.66 && ssDish("falafel_protein_plate").contains.hummus === 2 && ssDish("sweet_potato_snack").contains.suesskartoffel === 3 && ssDish("sweet_potato_snack").contains.bio_feta === 1, true);
check("Zutatenliste je Variante (Detail-Panel „In the dish“): Green Power (Bio-Steak) nennt Bio-Steak statt Pulled-Bio-Chicken; Holy Greek (MushRoots) ohne Bio-Zitrone", /Bio-Steak/.test(ssDish("green_power__bio_steak").ingredients) && !/Pulled-Bio-Chicken/.test(ssDish("green_power__bio_steak").ingredients) && /Bio-Zitrone/.test(ssDish("holy_greek__bio_steak").ingredients) && !/Bio-Zitrone/.test(ssDish("holy_greek__mushroots_protein_baellchen").ingredients) && ssG(SSD.bowl, "gericht").options.every(o => typeof o.ingredients === "string" && o.ingredients.length > 0), true);
check("_meta: Entscheidungen User 17.09.2026, Koriander in Mexican Taco + Feel Good (3 g, Flag am Gericht), kein Schalentier, Zusatzverkauf (Sides/Drinks/Desserts/Sonstiges) nicht im Tracker", rawSS._meta.decisions.length === 3 && rawSS._meta.decisions.every(d => /^User 17[.]09[.]2026/.test(d)) && rawSS._meta.decisions.some(d => /No dressing/.test(d)) && rawSS._meta.coriander.join() === "Feel Good (Koriander, 3 g),Mexican Taco (Koriander, 3 g)" && SSD.dishes.filter(d => d.coriander).map(d => d.id).sort().join() === "feel_good,mexican_taco" && typeof rawSS._meta.shellfish === "string" && /keine Zutat/.test(rawSS._meta.shellfish) && rawSS._meta.crossSell.length === 4, true);
check("Auffälligkeiten dokumentiert (9, nicht korrigiert): Holy Greek MushRoots ohne Bio-Zitrone, Holy Greek-Produktwerte +1,39 kcal über der Zutatensumme (6×), Add-ons Bio-Hähnchen/Pulled-Bio-Chicken kcal ≠ 4·C+4·P+9·F", rawSS._meta.anomalies.length === 9 && rawSS._meta.anomalies.filter(a => a.name.startsWith("Holy Greek") && /\+1[.]39/.test(a.issues[0])).length === 6 && rawSS._meta.anomalies.some(a => a.name === "Holy Greek MushRoots Protein-Bällchen" && /ohne Bio-Zitrone/.test(a.issues[0])) && ["Bio-Hähnchen", "Pulled-Bio-Chicken"].every(n => rawSS._meta.anomalies.some(a => a.name === n && /4·C\+4·P\+9·F/.test(a.issues[0]))), true);

const stSS = T.defaultRestoState(SS);
const ssSt = (extra, sw) => ({ ...stSS, extra: { ...stSS.extra, ...(extra || {}) }, sw: { ...stSS.sw, ...(sw || {}) } });
const runSS = (t, st, ex, inc, mode, p) => T.runOptimize(SS, t, mode || "macros", p || {}, st || stSS, new Set(ex || []), new Set(inc || []));
const ssOpts = r => [...r.parts.map(pt => pt.opt), r.dip].filter(Boolean);
const ssExtras = r => r.parts.filter(pt => pt.opt.group === "extras");
const ssDishOf = r => r.parts.find(pt => pt.opt.group === "gericht").opt;
const ssHas = (r, ing) => !!ssDishOf(r).contains[ing] || ssExtras(r).some(pt => pt.opt.ing === ing);
const rSS = runSS(tDef);
check("Defaults: max. 5 Extras, „No dressing“ AN", stSS.extra.maxExtras === 5 && stSS.sw.noDressing === true, true);
check("Standard: genau 1 Gericht, kein Dressing, ≤ 5 Extras je 1×, Preis = Σ Optionspreise, Nährwerte = sumN der Bestandteile", rSS.length > 0 && rSS.every(r => r.parts.filter(pt => pt.opt.group === "gericht").length === 1 && !r.dip && ssExtras(r).length <= 5 && ssExtras(r).every(pt => pt.qty === 1) && new Set(ssExtras(r).map(pt => pt.opt.ing)).size === ssExtras(r).length && Math.abs(r.price - Math.round(ssOpts(r).reduce((a, o) => a + o.price * 100, 0)) / 100) < 1e-9 && T.KEYS.every(k => Math.abs(r.nutrition[k] - T.sumN(ssOpts(r), 1)[k]) < 1e-9)), true);
check("Test-Bestellung 2 (User-Test, Standard-Ziele P65 C85 F20): Platz 1 = Green Power (Bio-Steak) + Bio Beluga-Linse + Bio-Steak + Kichererbse + Tomate — 790,81 kcal / 64,97 E / 77,16 KH / 22,18 F · 25,91 €", (() => { const r = rSS[0], o = ssOpts(r); const sum = k => Math.round(o.reduce((a, x) => a + x[k], 0) * 100) / 100; return T.stadtsalatSummary(r) === "Green Power (Bio-Steak) + Bio Beluga-Linse + Bio-Steak + Kichererbse + Tomate" && sum("kcal") === 790.81 && sum("protein") === 64.97 && sum("carbs") === 77.16 && sum("fat") === 22.18 && sum("sat") === 4.69 && sum("sugars") === 13.19 && sum("fibre") === 14.97 && sum("salt") === 7.12 && r.price === 25.91 && r.nutrition.kcal === 790.8; })(), true);
check("Test-Bestellung 1 (User-Test, Ziele P35 C70 F20): Platz 1 = Green Power (planted.pulled) + Bio Beluga-Linse + Tomate — 619,99 kcal / 34,87 E / 70,16 KH / 20,01 F · 16,53 €", (() => { const r = runSS(tgt(35, 70, 20))[0], o = ssOpts(r); const sum = k => Math.round(o.reduce((a, x) => a + x[k], 0) * 100) / 100; return T.stadtsalatSummary(r) === "Green Power (planted.pulled) + Bio Beluga-Linse + Tomate" && sum("kcal") === 619.99 && sum("protein") === 34.87 && sum("carbs") === 70.16 && sum("fat") === 20.01 && sum("sat") === 2.03 && sum("sugars") === 12.24 && sum("fibre") === 15.56 && sum("salt") === 6.68 && r.price === 16.53; })(), true);
check("„No dressing“ AUS: Dressing möglich (auch 2 Portionen), nie Minze; mit Schalter AN nie", (() => { const on = runSS(tgt(60, 70, 60), ssSt({}, { noDressing: false })), two = runSS(tgt(55, 60, 95), ssSt({}, { noDressing: false })); return on.some(r => r.dip) && two.some(r => r.dip && r.dip.variant) && [...on, ...two].every(r => !r.dip || !/Minze|Tahini/.test(r.dip.name)) && runSS(tgt(60, 70, 60)).every(r => !r.dip); })(), true);
check("Must include Gericht: nur Holy Greek; zwei Gerichte → conflict; addInclude ersetzt das Pflicht-Gericht (Rolle dish)", (() => { const r = runSS(tDef, stSS, null, ["holy_greek"]); const c = runSS(tDef, stSS, null, ["holy_greek", "green_power"]); const inc = T.includablesFor(SS); return r.length > 0 && r.every(x => ssDishOf(x).ing === "holy_greek") && c.length === 0 && c.conflict.join() === "holy_greek,green_power" && T.addInclude(["holy_greek", "avocado"], "green_power", inc).join() === "avocado,green_power"; })(), true);
check("Must include Extra-Zutat: enthält das Gericht sie schon (Bio-Feta im Holy Greek), gilt sie als erfüllt, sonst kommt sie als Extra dazu — jede Bestellung hat Bio-Feta", (() => { const r = runSS(tDef, ssSt({ maxExtras: 3 }), null, ["bio_feta"]); const all = T.stadtsalatMenus(new Set(), new Set(["bio_feta"])); return r.length > 0 && r.every(x => ssHas(x, "bio_feta")) && all.some(m => m.include.length === 0 && ssG(m, "gericht").options.every(o => o.contains.bio_feta)) && all.some(m => m.include.join() === "bio_feta" && ssG(m, "gericht").options.every(o => !o.contains.bio_feta)); })(), true);
check("Must include Protein (Pulled-Bio-Chicken): als Protein-Wahl oder Extra; Must include Dressing Caesar geht am Schalter vorbei", (() => { const r = runSS(tgt(80, 80, 25), stSS, null, ["pulled_bio_chicken"]); const d = runSS(tDef, stSS, null, ["caesar"]); return r.length > 0 && r.every(x => ssHas(x, "pulled_bio_chicken")) && r.some(x => ssDishOf(x).proteinIng !== "pulled_bio_chicken") && d.length > 0 && d.every(x => x.dip && x.dip.ing === "caesar"); })(), true);
check("Exclude: Bio-Feta → kein Gericht mit Feta und kein Feta-Extra; Bio-Steak → keine Steak-Variante, kein Steak-Extra; Gericht Green Power → nie", (() => { const a = runSS(tgt(50, 60, 30), stSS, ["bio_feta"]), b = runSS(tDef, stSS, ["bio_steak", "green_power"]); return a.length > 0 && a.every(x => !ssHas(x, "bio_feta")) && b.length > 0 && b.every(x => !ssHas(x, "bio_steak") && ssDishOf(x).ing !== "green_power"); })(), true);
check("SWEET POTATO SNACK: als Pflicht allein (keine Extras/Dressings, Order Guide nur der Artikel); mit Pflicht-Extra → missing (Snack hat bei Wolt keine Optionen)", (() => { const r = runSS(tDef, stSS, null, ["sweet_potato_snack"]); const m = runSS(tDef, stSS, null, ["sweet_potato_snack", "avocado"]); return r.length === 1 && r[0].type === "snack" && r[0].parts.length === 1 && SS.orderSteps(r[0]).map(x => x.l + ": " + x.v).join() === "Item: SWEET POTATO SNACK" && m.length === 0 && m.missing.join() === "avocado"; })(), true);
check("keine Doppel-Anordnungen: Holy Greek (Bio-Steak) + Extra Pulled-Bio-Chicken = Holy Greek (Pulled-Bio-Chicken) + Extra Bio-Steak → nur die günstigere (24,04 statt 24,84 €)", (() => { const r = runSS(tgt(62, 45, 28), ssSt({ maxExtras: 1 }), null, ["holy_greek", "bio_steak", "pulled_bio_chicken"]); const both = r.filter(x => ssHas(x, "bio_steak") && ssHas(x, "pulled_bio_chicken") && ssExtras(x).length === 1); return r.length > 0 && new Set(r.map(T.stadtsalatSameKey)).size === r.length && both.length === 1 && ssDishOf(both[0]).proteinIng === "pulled_bio_chicken" && both[0].price === 24.04 && [tDef, tgt(90, 80, 30), tgt(40, 40, 27)].every(tt => { const x = runSS(tt); return new Set(x.map(T.stadtsalatSameKey)).size === x.length; }); })(), true);
check("Preislimit 17 €: Ergebnisse, keines teurer", (() => { const r = runSS({ ...tDef, maxPrice: 17 }); return r.length > 0 && r.every(x => x.price <= 17 + 1e-9); })(), true);
const selSS1 = { type: "bowl", parts: [{ opt: ssDish("green_power__planted_pulled"), qty: 1 }, { opt: ssX("bio_beluga_linse"), qty: 1 }, { opt: ssX("tomate"), qty: 1 }], dip: null, side: null, fixed: [], price: 16.53, nutrition: {} };
const selSS2 = { type: "bowl", parts: [{ opt: ssDish("ranch_protein_plate__planted_pulled"), qty: 1 }, { opt: ssX("pulled_bio_chicken"), qty: 1 }], dip: ssDr("d_caesar_2"), side: null, fixed: [], price: 23.34, nutrition: {} };
check("Order Guide (Wolt-Reihenfolge): Artikel → Protein → Dressing (Inklusive) „<Standard> (preselected, required) — not counted, don't use it“ → Extra Zutaten mit Menge", SS.orderSteps(selSS1).map(x => x.l + ": " + x.v).join(" | ") === "Item: Green Power | Protein: planted.pulled | Dressing (Inklusive): Chipotle (preselected, required) — not counted, don't use it | Extra Zutaten: 1× Bio Beluga-Linse · 1× Tomate", true);
check("Order Guide mit 2 Portionen Dressing: „Dressing (Inklusive): Caesar“ + „Dressing (Extra): 1× Caesar“", SS.orderSteps(selSS2).map(x => x.l + ": " + x.v).join(" | ") === "Item: Ranch Protein Plate | Protein: planted.pulled | Dressing (Inklusive): Caesar | Dressing (Extra): 1× Caesar | Extra Zutaten: 1× Pulled-Bio-Chicken", true);
check("Zusammenfassung + Suche + Listen: „Ranch Protein Plate (planted.pulled) + Pulled-Bio-Chicken + 2× Caesar“; Suche mit Varianten/„(extra)“/„(dressing)“; 46 Listen-Einträge (17 Gerichte, 23 Extras, 6 Dressings)", T.stadtsalatSummary(selSS2) === "Ranch Protein Plate (planted.pulled) + Pulled-Bio-Chicken + 2× Caesar" && T.SEARCH_INDEX.some(x => x.resto === "Stadtsalat (Wolt)" && x.name === "Holy Greek · Bio-Steak" && x.kcal === 520.32) && T.SEARCH_INDEX.some(x => x.resto === "Stadtsalat (Wolt)" && x.name === "Avocado (extra)") && T.SEARCH_INDEX.some(x => x.resto === "Stadtsalat (Wolt)" && x.name === "Caesar (dressing)") && T.excludablesFor(SS).length === 46 && T.includablesFor(SS).filter(x => x.role === "dish").length === 17 && T.includablesFor(SS).filter(x => x.role === "dip").length === 6, true);
check("All: Stadtsalat mit einem Treffer und Preis", (() => { const a = T.optimizeAll(tDef, "macros", {}, 5, false); return a.filter(r => r._resto === "stadtsalat").length === 1 && typeof a.find(r => r._resto === "stadtsalat").price === "number"; })(), true);
// Exaktheit: Menüs wie stadtsalatOptimize (inkl. Aufteilung nach Pflicht-Extras) vollständig durchrechnen, Ranglisten mischen
const ssRaw = (menus, tt, md, pp, oo) => T.stadtsalatCombos(menus, tt, md, pp, Object.assign({ maxMs: Infinity }, oo, { raw: true })).map(r => r.rawScore);
const ssEx = (menus, tt, md, pp, oo) => menus.flatMap(m => exhaustiveBowl(m, tt, md, pp, Object.assign({}, oo, { include: m.include }))).sort((a, b) => a - b).slice(0, 30);
const ssCases = [
  [tDef, "macros", {}, stSS, [], [], 2], [tgt(40, 60, 45), "macros", {}, ssSt({}, { noDressing: false }), [], [], 2],
  [kcalT(700), "calories", { hp: true, lf: true }, stSS, [], [], 2], [tgt(70, 60, 30), "macros", {}, stSS, ["bio_feta", "pulled_bio_chicken"], ["gurke"], 2],
  [tgt(55, 90, 25, { maxPrice: 21 }), "macros", {}, ssSt({}, { noDressing: false }), ["caesar"], [], 2], [kcalT(900), "calories", {}, stSS, ["holy_greek"], [], 3],
];
let exSS = 0;
for (const [tt, md, pp, st, inc, ex, me] of ssCases) {
  const picks = new Set(inc), exS = new Set(ex), pass = T.switchPass(SS, st);
  const menus = T.stadtsalatMenus(exS, picks);
  const oo = { cap: 1, maxExtras: me, maxPrice: tt.maxPrice, keep: x => !exS.has(x.ing) && (picks.has(x.ing) || pass(x)) };
  if (sameTop(ssRaw(menus, tt, md, pp, oo), ssEx(menus, tt, md, pp, oo))) exSS++;
}
check("Stadtsalat exakt: Top 30 = vollständige Durchrechnung (Dressing an/aus, Kalorien-Modus, Pflicht-Extras enthalten/nicht, Ausschluss, Preislimit, Pflicht-Gericht; 6 Fälle)", exSS, ssCases.length);
check("Laufzeit: Standard, 6 Extras mit Dressings und Kalorien-Modus im Zeitbudget (kein approx)", !rSS.approx && !runSS(tgt(120, 170, 60), ssSt({ maxExtras: 6 }, { noDressing: false })).approx && !runSS(kcalT(1400), ssSt({ maxExtras: 6 }, { noDressing: false }), null, null, "calories", { hp: true }).approx, true);

// ── beets&roots (Wolt, Kaiserstraße): à la carte mit Kategorien und Dressing-Schalter ──
sect("beets&roots (Wolt, à la carte)");
const BR = T.RESTO_BY_KEY.beetsroots, BRD = T.BEETSROOTS;
const rawBR = U.readJSON(__dirname + "/data/beetsroots-raw.json");
const siteBR = U.readJSON(__dirname + "/data/beetsroots-website.json");
const updBR = require("./beetsroots-update.js");
const brItem = id => BRD.items.find(x => x.id === id);
const brOf = name => BRD.items.filter(x => (x.productName || x.name) === name);
const brRaw = name => rawBR.dishes.find(d => d.name === name);
check("Registry: beets&roots (Wolt) — à la carte, accurate, Schalter No dressing + No desserts AN; „No soups“ entfällt mit der Kategorie (einzige Suppe gesperrt)", !!BR && BR.kind === "ac" && BR.accurate === true && BR.platform === "Wolt" && BR.switches.map(x => x.id + ":" + x.def).join() === "noDressing:true,noDesserts:true" && typeof BR.switches[0].filter === "function" && typeof BR.switches[0].allow === "function" && BR.switches[1].filter({ cat: "desserts" }) === false && BR.switches[1].filter({ cat: "sides" }) === true, true);
check("BEETSROOTS-Block = beetsroots-update.js(data/beetsroots-raw.json) (Block aktuell)", (() => { const d = updBR.buildData(rawBR); return JSON.stringify(d.cats) === JSON.stringify(BRD.cats) && JSON.stringify(d.items) === JSON.stringify(BRD.items); })(), true);
check("Kategorien wie bei Wolt (User 18.09.2026), Chips alle an — ohne „Hot Soups“ (die einzige Suppe ist gesperrt); Getränke und Smoothies nicht im Tracker", BRD.cats.map(c => c.id + ":" + c.name + ":" + c.on).join("|") === "bowls:Bowls:true|salads:Fresh Salads:true|wraps:Grilled Wraps:true|sides:Sides:true|desserts:Desserts:true" && rawBR.wolt.cats.length === 6 && !BRD.items.some(x => x.cat === "soups") && rawBR._meta.skippedCategories.length === 3 && rawBR._meta.skippedCategories.every(x => /Getränke|Smoothies/.test(x)), true);
check("46 Wolt-Gerichte, davon 34 im Tracker (1 ohne vollständige Werte, 11 gesperrt) mit 54 Items; je Gericht ein Eintrag in Ausschluss- und Pflicht-Liste", rawBR.dishes.length === 46 && new Set(BRD.items.map(x => x.product || x.id)).size === 34 && BRD.items.length === 54 && rawBR._meta.noData.length === 1 && /^Burrito Chicken Bowl/.test(rawBR._meta.noData[0]) && !BRD.items.some(x => /^Burrito Chicken Bowl/.test(x.name)) && T.excludablesFor(BR).length === 34 && T.includablesFor(BR).length === 34, true);
check("Werte je Gericht = „i“-Fenster der Website (ohne Dressing), alle 34 Gerichte im Tracker; Ballaststoffe nicht angegeben → 0", (() => {
  const order = ["kcal", "fat", "sat", "carbs", "sugars", "protein", "salt"];
  return BRD.items.every(x => x.fibre === 0) && rawBR.dishes.filter(d => !d.noData && !d.blocked).every(d => {
    const ref = siteBR.dishes[d.name], base = BRD.items.find(x => (x.productName || x.name) === d.name && x.dressing !== "in");
    if (!ref || !base) return false;
    return order.every((k, i) => {
      const num = Number(String(ref.values[i]).split("/")[0].replace(/[^\d.]/g, ""));
      const val = d.dressingFixed ? U.round(num + d.dressing.values[k], 2) : num;
      return Math.abs(base[k] - val) < 0.011;
    });
  });
})(), true);
check("Dressing-Portion aus der Website gerechnet: kcal der Portion / (kcal je 100 g) × 100 — Levante Chicken Bowl 210 kcal ÷ 275 = 76,36 g Tahini dressing → mit Dressing 848 kcal / 43,56 F / 62,72 KH / 44,57 E", (() => {
  const d = brRaw("Levante Chicken Bowl"), out = brItem("levante_chicken_bowl__no_dressing"), inn = brItem("levante_chicken_bowl__with_dressing");
  return d.dressing.name === "Tahini dressing" && d.dressing.portionKcal === 210 && Math.abs(d.dressing.grams - 76.36) < 0.01 && Math.abs(d.dressing.values.fat - 17.56) < 0.02 &&
    out.kcal === 638 && out.fat === 26 && out.protein === 38 && inn.kcal === 848 && Math.abs(inn.fat - 43.56) < 0.011 && Math.abs(inn.carbs - 62.72) < 0.011 && Math.abs(inn.protein - 44.57) < 0.011 && inn.price === out.price;
})(), true);
check("Grilled Wraps: Sauce steckt im Wrap → ein Item mit Dressing (Caesar Chicken Wrap 472 + 116 = 588 kcal), Order Guide sagt „inside the wrap“", (() => {
  const w = brItem("caesar_chicken_wrap"), d = brRaw("Caesar Chicken Wrap");
  return w.dressing === "fixed" && brOf("Caesar Chicken Wrap").length === 1 && w.kcal === 588 && Math.abs(w.protein - (30 + d.dressing.values.protein)) < 0.011 && /inside the wrap/.test(w.orderNote) && rawBR.dishes.filter(x => x.cat === "wraps").every(x => x.dressingFixed && x.dressing);
})(), true);
check("Sauce aus kcal und Werten je 100 g hochgerechnet, auch ohne verknüpftes Dressing-Produkt (User 18.09.2026): 3 Sides über die Beschreibung — Nordic Salmon Side 81 kcal ÷ 415 = 19,52 g Chia Dressing → 310 kcal / 21,03 F / 17,33 E", (() => {
  const fd = rawBR._meta.dressingFromDescription, n = brRaw("Nordic Salmon Side"), inn = brItem("nordic_salmon_side__with_dressing"), out = brItem("nordic_salmon_side__no_dressing");
  const a = brRaw("Avocado Bean Side"), sp = brRaw("Spicy Sweet Potatoes");
  return fd.length === 3 && [n, a, sp].every(d => d.dressing && d.dressing.via === "in der Beschreibung genannt" && d.description.includes(d.dressing.name)) &&
    n.dressing.name === "Chia Dressing" && n.dressing.portionKcal === 81 && n.dressing.per100.kcal === 415 && Math.abs(n.dressing.grams - 19.52) < 0.01 &&
    a.dressing.name === "Basilikum Cashew Dressing" && Math.abs(a.dressing.grams - 15.03) < 0.01 && sp.dressing.name === "Spicy Mayo" && Math.abs(sp.dressing.grams - 19.87) < 0.01 &&
    out.kcal === 229 && inn.kcal === 310 && Math.abs(inn.fat - 21.03) < 0.011 && Math.abs(inn.carbs - 10.71) < 0.011 && Math.abs(inn.protein - 17.33) < 0.011 && Math.abs(inn.salt - 1.51) < 0.011 &&
    rawBR.dishes.filter(d => d.dressing && d.dressing.via === "Dressing-Produkt des Gerichts").length === 28 && BRD.items.filter(x => x.dressing === "in").length === 20 && brOf("Spicy Sweet Potatoes").length === 0;
})(), true);
check("Dressing nicht bezifferbar (zwei Saucen, nur eine gemeinsame kcal-Zahl): nur „ohne Dressing“ — Harissa Double Chicken Bowl, beide Sesame Chicken Noodle Bowls, Harissa Chicken Side", (() => {
  const names = rawBR.dishes.filter(d => d.dressingNote).map(d => d.name);
  return names.length === 4 && names.join("|") === "Harissa Double Chicken Bowl|Sesame Chicken Noodle Bowl|Vegan Sesame Chicken Noodle Bowl|Harissa Chicken Side" &&
    rawBR.dishes.filter(d => d.dressingNote).every(d => /mehrere (Dressings|Saucen)/.test(d.dressingNote)) &&
    names.filter(n => !rawBR.dishes.find(d => d.name === n).blocked).join("|") === "Harissa Double Chicken Bowl|Harissa Chicken Side" &&
    names.filter(n => !rawBR.dishes.find(d => d.name === n).blocked).every(n => brOf(n).length === 1 && brOf(n)[0].dressing === "out" && /don't eat the dressing\/sauce/.test(brOf(n)[0].orderNote));
})(), true);
check("Preise = Wolt (Levante 16,45 € · Caesar Chicken Wrap 11,45 € · Vegan Banana Bread 3,50 €); Website ist meist 2,00 € günstiger", brItem("levante_chicken_bowl__no_dressing").price === 16.45 && brItem("caesar_chicken_wrap").price === 11.45 && brItem("vegan_banana_bread").price === 3.5 && rawBR.dishes.every(d => d.price > 0) && brRaw("Levante Chicken Bowl").websitePrice === 14.45, true);
check("Kontrolle gegen die abgelesenen „i“-Fenster: 46 Gerichte geprüft, keine Abweichung; Quelle und Datum dokumentiert", rawBR._meta.siteControl.checked === 46 && rawBR._meta.siteControl.diffs.length === 0 && rawBR._meta.siteControl.capturedAt === "2026-09-18" && Object.keys(siteBR.dishes).length === 46, true);
check("_meta: Entscheidungen User 18.09.2026, Wolt-Extras ohne Werte nur dokumentiert, kein Schalentier, Koriander/Minze-Listen", rawBR._meta.decisions.length === 5 && rawBR._meta.decisions.every(d => /^User 18[.]09[.]2026/.test(d)) && rawBR._meta.optionGroups.map(g => g.name).join() === "Choose Extras,Choose Vegan Extras" && rawBR._meta.optionGroups[0].options.length === 7 && typeof rawBR._meta.shellfish === "string" && rawBR._meta.coriander.length === 15 && rawBR._meta.mint.length === 6 && rawBR._meta.mint.includes("Levante Chicken Bowl"), true);
check("Gesperrt (User 18.09.2026): genau die 11 Gerichte mit kcal ≠ 4·C+4·P+9·F, mit Grund im Datensatz und ohne Item im Block; Ballaststoffe erklären die Lücke nicht (2 kcal/g kämen obendrauf)", (() => {
  const blocked = rawBR.dishes.filter(d => d.blocked);
  const names = blocked.map(d => d.name).sort().join("|");
  const soll = ["Chicken Thai Rice Bowl", "Crunchy Hummus Protein Bowl", "Gourmet Carrot Cake", "Grilled Pita Bread", "Sesame Chicken Noodle Bowl", "Spicy Sweet Potatoes", "Thai Lentil Soup", "Thai Rice Bowl", "Vegan Chicken Thai Rice Bowl", "Vegan Chocolate Brownie", "Vegan Sesame Chicken Noodle Bowl"].join("|");
  return blocked.length === 11 && names === soll && rawBR._meta.blocked.length === 11 &&
    blocked.every(d => /^User 18[.]09[.]2026: gesperrt — .* \(4·KH [+] 4·E [+] 9·F = \d+ kcal, [-+]\d+ %\)$/.test(d.blocked)) &&
    blocked.every(d => rawBR._meta.anomalies.some(a => a.name === d.name)) &&
    blocked.every(d => brOf(d.name).length === 0 && !T.excludablesFor(BR).some(x => x.name === d.name) && !T.includablesFor(BR).some(x => x.name === d.name)) &&
    // gesperrt ist genau das, was die Plausibilitaetspruefung meldet (Toleranz max(15 kcal, 10 %)); Ballaststoffe wuerden die Luecke vergroessern
    rawBR.dishes.filter(d => !d.noData).every(d => {
      const calc = 4 * d.values.carbs + 4 * d.values.protein + 9 * d.values.fat;
      return (Math.abs(d.values.kcal - calc) > Math.max(15, 0.1 * d.values.kcal)) === !!d.blocked;
    });
})(), true);
check("Auffälligkeiten dokumentiert (11, nicht korrigiert): kcal ≠ 4·C+4·P+9·F bei den Thai-Rice-Bowls, Sesame Noodle Bowls, Thai Lentil Soup u.a.", rawBR._meta.anomalies.length === 11 && ["Thai Rice Bowl", "Chicken Thai Rice Bowl", "Vegan Chicken Thai Rice Bowl", "Sesame Chicken Noodle Bowl", "Thai Lentil Soup"].every(n => rawBR._meta.anomalies.some(a => a.name === n && /4·C\+4·P\+9·F/.test(a.issues[0]))), true);
const stBR = T.defaultRestoState(BR);
const brSt = (sw, cats) => ({ ...stBR, sw: { ...stBR.sw, ...(sw || {}) }, cats: { ...stBR.cats, ...(cats || {}) } });
const runBR = (t, st, ex, inc, mode, p) => T.runOptimize(BR, t, mode || "macros", p || {}, st || stBR, new Set(ex || []), new Set(inc || []));
const rBR = runBR(tDef);
check("Standard (beide Schalter AN): nur Gerichte ohne Dressing bzw. Wraps/dressinglose Gerichte, keine Desserts, kein gesperrtes Gericht, Preis = Σ", rBR.length > 0 && rBR.every(r => r.items.every(x => x.dressing !== "in" && x.cat !== "desserts" && !rawBR.dishes.some(d => d.blocked && d.name === (x.productName || x.name))) && Math.abs(r.price - Math.round(r.items.reduce((a, x) => a + x.price * 100, 0)) / 100) < 1e-9), true);
check("„No dressing“ AUS: nur Items mit Dressing (bzw. Wraps/ohne Dressing), nie die „ohne Dressing“-Variante; Gerichte ohne bezifferbares Dressing fallen weg", (() => {
  const r = runBR(tDef, brSt({ noDressing: false }));
  return r.length > 0 && r.every(x => x.items.every(y => y.dressing !== "out")) && !r.some(x => x.items.some(y => rawBR.dishes.some(d => d.dressingNote && (y.productName || y.name) === d.name)));
})(), true);
check("„No desserts“ AUS: Desserts wieder wählbar; Suppen gibt es gar nicht mehr (Kategorie und Schalter entfallen)", (() => {
  const st = T.defaultRestoState(BR);
  return runBR(tgt(10, 45, 15), brSt({ noDesserts: false })).some(x => x.items.some(y => y.cat === "desserts")) &&
    !("noSoups" in st.sw) && !("soups" in st.cats) && !BRD.items.some(x => x.cat === "soups");
})(), true);
check("Kategorie-Chips: ohne „Bowls“ keine Bowl in den Ergebnissen", runBR(tDef, brSt({}, { bowls: false })).every(r => r.items.every(x => x.cat !== "bowls")), true);
check("Order Guide: „don't eat the …“ ohne Dressing, „included in these values“ mit Dressing, „inside the wrap“ beim Wrap, kein Zusatz ohne Dressing", (() => {
  const steps = sel => T.orderStepsFor(BR, sel).map(x => x.l + " " + x.v).join(" | ");
  const a = steps({ items: [brItem("levante_chicken_bowl__no_dressing")] });
  const b = steps({ items: [brItem("levante_chicken_bowl__with_dressing")] });
  const c = steps({ items: [brItem("caesar_chicken_wrap")] });
  const d = steps({ items: [brItem("grilled_focaccia")] });
  return a === "1× Levante Chicken Bowl — don't eat the Tahini dressing (210 kcal) — these values don't include it" &&
    b === "1× Levante Chicken Bowl — with the Tahini dressing (210 kcal) — included in these values" &&
    c === "1× Caesar Chicken Wrap — Caesar Dressing (vegan) (116 kcal) is inside the wrap — included in these values" && d === "1× Grilled Focaccia";
})(), true);
check("Must include / Exclude gelten fürs Gericht (beide Dressing-Varianten): Pflicht Levante Chicken Bowl in jeder Bestellung, Ausschluss blendet beide Varianten aus", (() => {
  const inc = runBR(tDef, stBR, null, ["levante_chicken_bowl"]);
  const ex = runBR(tDef, stBR, ["caesar_chicken_salad", "levante_chicken_bowl"]);
  return inc.length > 0 && inc.every(r => r.items.some(x => (x.productName || x.name) === "Levante Chicken Bowl")) &&
    ex.length > 0 && ex.every(r => r.items.every(x => !["Caesar Chicken Salad", "Levante Chicken Bowl"].includes(x.productName || x.name)));
})(), true);
check("Preislimit 20 €: Ergebnisse, keines teurer; Suche und All-Tab kennen beets&roots", (() => {
  const r = runBR({ ...tDef, maxPrice: 20 });
  const all = T.optimizeAll(tDef, "macros", {}, 5, false);
  return r.length > 0 && r.every(x => x.price <= 20 + 1e-9) && T.SEARCH_INDEX.some(x => x.resto === "beets&roots (Wolt)" && x.name === "Levante Chicken Bowl" && x.kcal === 638) &&
    all.filter(x => x._resto === "beetsroots").length === 1;
})(), true);

// ── Fit Kitchen (Wolt, à la carte) ──
sect("Fit Kitchen (Wolt, à la carte)");
const FK = T.RESTO_BY_KEY.fitkitchen, FKD = T.FITKITCHEN;
const rawFK = U.readJSON(__dirname + "/data/fitkitchen-raw.json");
const menuFK = U.readJSON(__dirname + "/data/fitkitchen-menu.json");
const updFK = require("./fitkitchen-update.js");
const fkItem = name => FKD.items.find(x => x.name === name);
const stFK = T.defaultRestoState(FK);
const runFK = (t, st, ex, inc) => T.runOptimize(FK, t, "macros", {}, st || stFK, new Set(ex || []), new Set(inc || []));
check("Registry: Fit Kitchen (Wolt), à la carte, accurate, in All/Accurate; Schalter „No sauces“ AN — „No desserts“ entfällt, solange Wolt keine Desserts führt",
  !!FK && FK.kind === "ac" && FK.platform === "Wolt" && FK.accurate === true && !FK.skipAll &&
  FK.switches.map(x => x.id + ":" + x.def).join() === "noSauces:true" && !FKD.cats.some(c => c.id === "desserts"), true);
check("FITKITCHEN-Block = fitkitchen-update.js(data/fitkitchen-raw.json) (Block aktuell)", (() => {
  const d = updFK.buildData(rawFK);
  return JSON.stringify(d.cats) === JSON.stringify(FKD.cats) && JSON.stringify(d.items) === JSON.stringify(FKD.items);
})(), true);
check("27 Wolt-Artikel mit Werten in Wolt-Reihenfolge: Burger 8 · Wraps 5 · Beilagen 1 · Pizza 6 · Dips 7 (Salate ohne Werte → keine Kategorie)",
  FKD.items.length === 27 && FKD.cats.map(c => c.id).join() === "burger,wraps,sides,pizza,dips" && FKD.cats.every(c => c.on) &&
  [["burger", 8], ["wraps", 5], ["sides", 1], ["pizza", 6], ["dips", 7]].every(([c, n]) => FKD.items.filter(x => x.cat === c).length === n), true);
check("Werte = Speisekarte fit-kitchen.de, jeder Artikel gegen seinen Karten-Eintrag; nur kcal/KH/Fett/Eiweiß veröffentlicht → übrige Werte 0", (() => {
  const byKey = {}; for (const s of menuFK.sections) for (const it of s.items) byKey[s.id + "/" + it.name] = it;
  const withData = rawFK.wolt.items.filter(w => !w.noData);
  return withData.length === 27 && withData.every(w => {
    const m = byKey[w.menu], it = FKD.items.find(x => x.name === w.name);
    return !!m && !!it && ["kcal", "carbs", "fat", "protein"].every(k => it[k] === m[k]) && it.price === w.price &&
      it.sat === 0 && it.sugars === 0 && it.fibre === 0 && it.salt === 0;
  });
})(), true);
check("Beispiele: Classic Burger 498 kcal / 16 KH / 25 F / 50 E für 8,20 € · Pizza Chicken 70 g Eiweiß für 11,80 € · Hähnchen Wrap 389 kcal · Avocado Dip 70,1 kcal (30 mL, Soße)", (() => {
  const c = fkItem("Classic Burger"), p = fkItem("Pizza Chicken"), w = fkItem("Hähnchen Wrap"), d = fkItem("Avocado Dip");
  return c.kcal === 498 && c.carbs === 16 && c.fat === 25 && c.protein === 50 && c.price === 8.2 &&
    p.protein === 70 && p.price === 11.8 && w.kcal === 389 && w.protein === 48 &&
    d.kcal === 70.1 && d.sauce === true && d.orderNote === "30 mL" && FKD.items.filter(x => x.sauce).length === 7;
})(), true);
check("Ohne Werte nicht im Tracker (Salate, Pommes, Süßkartoffeln, Chili Cheese Fries, Starter, Gemischter Salat, Classic Dip); Karte ohne Wolt: Cheese-Burger + 2 Desserts; Curry Mayonnaise Dip = Curry-Soße (Annahme)",
  rawFK._meta.noData.length === 8 && ["Falafel Salat", "Heißluft frittierte Pommes", "Classic Dip", "Starter"].every(n => rawFK._meta.noData.some(x => x.startsWith(n + " "))) &&
  !FKD.items.some(x => /Salat$|Pommes|Süßkartoffeln|Fries|Starter|Classic Dip/.test(x.name)) &&
  JSON.stringify(rawFK._meta.notOnWolt) === JSON.stringify(["burger: Cheese", "desserts: Low carb Schoko-Kuchen", "desserts: Low carb Käsekuchen"]) &&
  rawFK._meta.mapping.some(x => /^Curry Mayonnaise Dip = Curry \(Annahme/.test(x)), true);
check("Standard: keine Dips (No sauces AN), Preis = Σ Wolt-Preise, höchstens 5 Artikel; Schalter AUS → Dips möglich; Must include Dip trotz Schalter", (() => {
  const r = runFK(tDef);
  const off = runFK(tgt(60, 25, 25), { ...stFK, sw: { ...stFK.sw, noSauces:false } });
  const inc = runFK(tDef, stFK, null, [fkItem("Mango Dip").id]);
  return r.length > 0 && r.every(x => x.items.length <= 5 && x.items.every(y => !y.sauce) && Math.abs(x.price - Math.round(x.items.reduce((a, y) => a + y.price * 100, 0)) / 100) < 1e-9) &&
    off.length > 0 && off.some(x => x.items.some(y => y.sauce)) &&
    inc.length > 0 && inc.every(x => x.items.some(y => y.name === "Mango Dip"));
})(), true);
check("Preislimit 12 € und Kategorie-Chips wirken; Order Guide nennt die Dip-Menge („Mayonnaise — 30 mL“); Suche, Listen und All", (() => {
  const cap = runFK({ ...tDef, maxPrice: 12 });
  const noPizza = runFK(tDef, { ...stFK, cats: { ...stFK.cats, pizza: false } });
  const steps = T.orderStepsFor(FK, { items: [fkItem("Classic Burger"), fkItem("Mayonnaise")] });
  const all = T.optimizeAll(tDef, "macros", {}, 5, false);
  return cap.length > 0 && cap.every(x => x.price <= 12 + 1e-9) && noPizza.every(x => x.items.every(y => y.cat !== "pizza")) &&
    steps[0].v === "Classic Burger" && steps[1].v === "Mayonnaise — 30 mL" &&
    T.SEARCH_INDEX.filter(x => x.resto === "Fit Kitchen (Wolt)").length === 27 && T.excludablesFor(FK).length === 27 &&
    all.filter(x => x._resto === "fitkitchen").length === 1;
})(), true);
check("_meta: Quelle (Karte + Wolt), Entscheidungen vom 22.09.2026, Legende mit b) Krebstiere / i) Weichtiere → kein Treffer, keine Auffälligkeiten, Wolt-Preise ≠ Karten-Preise dokumentiert",
  /fit-kitchen/.test(rawFK._meta.source) && rawFK._meta.decisions.every(d => /^User 22[.]09[.]2026/.test(d)) && rawFK._meta.decisions.length === 3 &&
  rawFK._meta.legend.b === "Krebstiere" && rawFK._meta.legend.i === "Weichtiere" && typeof rawFK._meta.shellfish === "string" &&
  rawFK._meta.anomalies.length === 0 && rawFK._meta.priceDiffs.length === 19 && JSON.stringify(rawFK._meta.notDeclared) === JSON.stringify(["sat", "sugars", "fibre", "salt"]) &&
  typeof rawFK._meta.coriander === "string", true);

// ── Burgermeister (Wolt, à la carte mit Extras als Optionen; User 20.10.2026) ──
sect("Burgermeister (Wolt, à la carte, Extras als Optionen)");
const BM = T.RESTO_BY_KEY.burgermeister, BMD = T.BURGERMEISTER;
const rawBM = U.readJSON(__dirname + "/data/burgermeister-raw.json");
const updBM = require("./burgermeister-update.js");
const crawlBM = require("./burgermeister-crawl.js");
const bmItem = name => BMD.items.find(x => x.name === name);
const stBM = T.defaultRestoState(BM);
const runBM = (t, st, ex, inc) => T.runOptimize(BM, t, "macros", {}, st || stBM, new Set(ex || []), new Set(inc || []));
const BM_BURGERS = ["Woltmeister", "HAMBURGER", "CHEESEBURGER", "CHILI-CHEESEBURGER", "FLEISCHERMEISTER", "MEISTERBURGER", "MEISTER ALLER KLASSEN®", "HAUSMEISTER®", "WALDMEISTER® (VEGGIE)"];
const BM_EXTRAS = ["extra Fleisch Patty", "extra Veggie Patty", "extra Bacon Scheibe", "extra Käse Scheibe", "extra Jalapeños", "extra Champignons", "extra gebr. Zwiebeln"];
check("Registry: Burgermeister (Wolt), à la carte, accurate, in All/Accurate; Schalter „No sauces“ und „No desserts“ AN; Kategorien Burger · Extras · Fries · Sauce · Cookies",
  !!BM && BM.kind === "ac" && BM.platform === "Wolt" && BM.accurate === true && !BM.skipAll && BM.label === "BURGERMEISTER · FRANKFURT · WOLT" &&
  BM.switches.map(x => x.id + ":" + x.def).join() === "noSauces:true,noDesserts:true" && BMD.cats.map(c => c.id).join() === "burger,extras,fries,sauce,cookies" && BMD.cats.every(c => c.on) &&
  T.RESTAURANTS.indexOf(BM) === T.RESTAURANTS.indexOf(T.RESTO_BY_KEY.fitkitchen) + 1 && T.validateRegistry([BM]).length === 0, true);
check("BURGERMEISTER-Block = burgermeister-update.js(data/burgermeister-raw.json) (Block aktuell)", (() => {
  const d = updBM.buildData(rawBM);
  return JSON.stringify(d.cats) === JSON.stringify(BMD.cats) && JSON.stringify(d.items) === JSON.stringify(BMD.items);
})(), true);
check("Nährwerttabelle (Stand August 2026): 41 Zeilen — Burgers 10, Fries 4, Cookies 3, Milkshakes 6, Drinks 6, Extras 12; der Text in data/burgermeister-naehrwerte.txt ergibt genau die Rohdaten", (() => {
  const P = [], parsed = crawlBM.parseTable(fs.readFileSync(__dirname + "/data/burgermeister-naehrwerte.txt", "utf8"), P);
  const n = s => rawBM.table.filter(r => r.section === s).length;
  const ham = rawBM.table.find(r => r.key === "BURGERS/HAMBURGER");
  return P.length === 0 && parsed.stand === "AUGUST 2026" && rawBM._meta.table.stand === "AUGUST 2026" && JSON.stringify(parsed.rows) === JSON.stringify(rawBM.table) && rawBM.table.length === 41 &&
    [["BURGERS", 10], ["FRIES", 4], ["COOKIES", 3], ["MILKSHAKES", 6], ["DRINKS", 6], ["EXTRAS", 12]].every(([s, c]) => n(s) === c) &&
    ham.qualifier === "PRO STÜCK" && JSON.stringify(ham.values) === JSON.stringify({ kcal: 543, protein: 28, fat: 29.1, carbs: 42.1, sugars: 9.2, fibre: 2.3, salt: 3.17 });
})(), true);
check("24 Items: 9 Burger (mit dem Woltmeister aus „Wolt Specials“), 7 Extras, 4 Fries, 1 Sauce, 3 Cookies; jeder Wert = Tabellen-Zeile, gesättigte Fettsäuren 0 (nicht deklariert), Preis = Wolt", (() => {
  const byKey = Object.fromEntries(rawBM.table.map(r => [r.key, r]));
  const main = rawBM.wolt.items.filter(w => !w.noData);
  const okMain = main.length === 17 && main.every(w => { const it = bmItem(w.name), r = byKey[w.table];
    return !!it && !!r && ["kcal", "protein", "fat", "carbs", "sugars", "fibre", "salt"].every(k => it[k] === r.values[k]) && it.sat === 0 && it.price === w.price; });
  const okAdd = rawBM.addons.length === 7 && rawBM.addons.every(ad => { const it = bmItem(ad.name), r = byKey[ad.table];
    return !!it && it.addon === true && it.cat === "extras" && ["kcal", "protein", "fat", "carbs", "sugars", "fibre", "salt"].every(k => it[k] === r.values[k]) && it.price === ad.price; });
  return okMain && okAdd && BMD.items.length === 24 && [["burger", 9], ["extras", 7], ["fries", 4], ["sauce", 1], ["cookies", 3]].every(([c, k]) => BMD.items.filter(x => x.cat === c).length === k) &&
    BMD.items.filter(x => x.cat === "burger").map(x => x.name).join("|") === BM_BURGERS.join("|") && BMD.items.filter(x => x.addon).map(x => x.name).join("|") === BM_EXTRAS.join("|");
})(), true);
check("Beispiele: HAMBURGER 543 kcal / 28 g E / 29,1 g F / 42,1 g KH für 7,00 € · MEISTER ALLER KLASSEN® 1043 kcal / 62,6 g E für 12,90 € · extra Fleisch Patty 255 kcal / 21,5 g E / 19 g F für 4,00 € · Cheese Fries = Fries + Cheese Sauce (Tabelle in sich stimmig)", (() => {
  const h = bmItem("HAMBURGER"), m = bmItem("MEISTER ALLER KLASSEN®"), p = bmItem("extra Fleisch Patty"), f = bmItem("FRIES"), cf = bmItem("CHEESE FRIES"), cs = bmItem("PORTION CHEESE SAUCE 70g");
  return h.kcal === 543 && h.protein === 28 && h.fat === 29.1 && h.carbs === 42.1 && h.price === 7 && m.kcal === 1043 && m.protein === 62.6 && m.price === 12.9 &&
    p.kcal === 255 && p.protein === 21.5 && p.fat === 19 && p.carbs === 0 && p.price === 4 && cs.sauce === true && cs.kcal === 176 &&
    ["kcal", "protein", "fat", "carbs", "sugars", "fibre"].every(k => approx(cf[k], f[k] + cs[k])) && Math.abs(cf.salt - (f.salt + cs.salt)) < 0.02;
})(), true);
check("Extras je Artikel wie im Wolt-Bestellfenster: 7 Rindfleisch-Burger „Extras“ (bis 7: Bacon, Käse, Jalapeños, Champignons, gebr. Zwiebeln, Fleisch Patty) · WALDMEISTER „Extra“ (bis 6: Veggie Patty, Käse, Champignons, Zwiebeln, Jalapeños) · Woltmeister „Extras dazu?“ (bis 2: Patty, Käse, Bacon) · Fries „Extras“ (bis 5: Champignons, Zwiebeln, „EXTRA Jalapenos“)", (() => {
  const ids = x => Object.keys(x.addons[0].opts).map(k => k.replace("bm_x_", "")).sort().join(",");
  const beef = BMD.items.filter(x => x.cat === "burger" && !/^Woltmeister$|WALDMEISTER/.test(x.name));
  const wald = bmItem("WALDMEISTER® (VEGGIE)"), wolt = bmItem("Woltmeister"), fries = BMD.items.filter(x => x.cat === "fries");
  return beef.length === 7 && beef.every(x => x.addons.length === 1 && x.addons[0].group === "Extras" && x.addons[0].max === 7 && ids(x) === "bacon,cheese,jalapenos,mushrooms,onions,patty") &&
    wald.addons[0].group === "Extra" && wald.addons[0].max === 6 && ids(wald) === "cheese,jalapenos,mushrooms,onions,veggie_patty" &&
    wolt.addons[0].group === "Extras dazu?" && wolt.addons[0].max === 2 && ids(wolt) === "bacon,cheese,patty" &&
    fries.length === 4 && fries.every(x => x.addons[0].group === "Extras" && x.addons[0].max === 5 && ids(x) === "jalapenos,mushrooms,onions" && x.addons[0].opts.bm_x_jalapenos === "EXTRA Jalapenos") &&
    !BMD.items.some(x => x.cat === "sauce" || x.cat === "cookies" ? !!x.addons : false) && bmItem("extra Jalapeños").addon === true;
})(), true);
check("acAddonPlan: ein Extra braucht einen Artikel, der es anbietet — je Artikel jedes Extra höchstens 1×, je Gruppe höchstens bis zur Grenze; Burger vor Fries", (() => {
  const I = n => bmItem(n), plan = list => T.acAddonPlan(list.map(I));
  const two = plan(["HAMBURGER", "HAMBURGER", "extra Fleisch Patty", "extra Fleisch Patty"]);
  const mix = plan(["HAMBURGER", "FRIES", "extra Champignons", "extra Champignons"]);
  const first = plan(["HAMBURGER", "FRIES", "extra Champignons"]);
  return !!plan(["HAMBURGER", "extra Fleisch Patty"]) && plan(["extra Fleisch Patty"]) === null && plan(["FRIES", "extra Fleisch Patty"]) === null &&
    !!plan(["FRIES", "extra Champignons"]) && plan(["HAMBURGER", "extra Fleisch Patty", "extra Fleisch Patty"]) === null &&
    !!two && two.of.get(0).length === 1 && two.of.get(1).length === 1 &&
    plan(["Woltmeister", "extra Fleisch Patty", "extra Käse Scheibe", "extra Bacon Scheibe"]) === null && !!plan(["Woltmeister", "extra Fleisch Patty", "extra Käse Scheibe"]) &&
    plan(["Woltmeister", "extra Champignons"]) === null && plan(["WALDMEISTER® (VEGGIE)", "extra Fleisch Patty"]) === null && plan(["WALDMEISTER® (VEGGIE)", "extra Bacon Scheibe"]) === null &&
    !!plan(["WALDMEISTER® (VEGGIE)", "extra Veggie Patty"]) && plan(["HAMBURGER", "extra Veggie Patty"]) === null &&
    !!mix && mix.of.get(0).length === 1 && mix.of.get(1).length === 1 && first.at.get(2) === 0 && T.acAddonPlan([I("HAMBURGER"), I("FRIES")]).at.size === 0;
})(), true);
check("Optimizer: jede vorgeschlagene Bestellung ist bestellbar (jedes Extra an einem passenden Burger bzw. Fries), Standard ohne Cheese-Sauce-Becher und Cookies, höchstens 5 Artikel, Preis = Σ Wolt-Preise; Extras kommen vor (z.B. Veggie Patty beim Standard-Ziel)", (() => {
  const r = runBM(tDef), hi = runBM(tgt(100, 90, 50));
  const valid = rs => rs.every(x => T.acAddonPlan(x.items) !== null && x.items.length <= 5 && x.items.every(y => !y.sauce && y.cat !== "cookies") &&
    Math.abs(x.price - Math.round(x.items.reduce((a, y) => a + y.price * 100, 0)) / 100) < 1e-9);
  return r.length > 0 && hi.length > 0 && valid(r) && valid(hi) && r.some(x => x.items.some(y => y.addon)) && hi.some(x => x.items.some(y => y.name === "extra Fleisch Patty")) &&
    r[0].items.map(x => x.name).includes("WALDMEISTER® (VEGGIE)") && r[0].items.map(x => x.name).includes("extra Veggie Patty");
})(), true);
check("Optimizer = vollständige Durchrechnung: beste bestellbare Bestellung identisch in 24 Zufallsfällen (Makro-Modus, Max. 3/4/5 Artikel, Pool ohne Sauce/Cookies wie im Standard)", (() => {
  const pool = BMD.items.filter(x => !x.sauce && x.cat !== "cookies");
  let seed = 20261020;
  const rnd = () => { seed = (seed * 1103515245 + 12345) % 2147483648; return seed / 2147483648; };
  for (let k = 0; k < 24; k++) {
    const t = tgt(30 + Math.round(rnd() * 70), 30 + Math.round(rnd() * 120), 10 + Math.round(rnd() * 50)), maxN = [3, 4, 5][k % 3];
    const res = runBM(t, { ...stBM, maxN });
    let best = Infinity;
    const rec = (start, cur) => {
      if (cur.length && T.acAddonPlan(cur)) best = Math.min(best, T.score(T.sumN(cur, 1), t, "macros", {}));
      if (cur.length === maxN) return;
      for (let i = start; i < pool.length; i++) { cur.push(pool[i]); rec(i, cur); cur.pop(); }
    };
    rec(0, []);
    if (!res.length || Math.abs(res[0].score - best) > 1e-9) return false;
  }
  return true;
})(), true);
check("Schalter, Chips, Ausschluss, Must include und Preislimit: „No sauces“ AUS → Cheese-Sauce möglich; Extras-Chip aus → keine Extras; Patty ausgeschlossen → keine; Patty als Pflicht → in jeder Bestellung samt passendem Burger; Preislimit 12 €", (() => {
  const t = tgt(80, 100, 40), patty = bmItem("extra Fleisch Patty").id;
  const sauceOn = runBM(tgt(40, 60, 45), { ...stBM, sw: { ...stBM.sw, noSauces:false } });
  const noExtras = runBM(t, { ...stBM, cats: { ...stBM.cats, extras: false } });
  const ex = runBM(t, stBM, [patty]), inc = runBM(tDef, stBM, null, [patty]), cap = runBM({ ...t, maxPrice: 12 });
  const cookies = runBM(tgt(20, 150, 40), { ...stBM, sw: { ...stBM.sw, noDesserts:false } });
  return sauceOn.some(x => x.items.some(y => y.sauce)) && noExtras.length > 0 && noExtras.every(x => x.items.every(y => !y.addon)) &&
    ex.length > 0 && ex.every(x => x.items.every(y => y.id !== patty)) &&
    inc.length > 0 && inc.every(x => x.items.some(y => y.id === patty) && T.acAddonPlan(x.items) !== null) &&
    cap.length > 0 && cap.every(x => x.price <= 12 + 1e-9) && cookies.some(x => x.items.some(y => y.cat === "cookies"));
})(), true);
check("Order Guide: Extras stehen beim Artikel, der sie aufnimmt („1× HAMBURGER — Extras: extra Fleisch Patty · extra Käse Scheibe“, Fries mit Wolts „EXTRA Jalapenos“); zwei gleiche Burger mit verschiedenen Extras getrennt; Panel nennt „on …“", (() => {
  const I = n => bmItem(n);
  const a = T.orderStepsFor(BM, { items: [I("HAMBURGER"), I("extra Fleisch Patty"), I("extra Käse Scheibe"), I("FRIES"), I("extra Jalapeños")] });
  const b = T.orderStepsFor(BM, { items: [I("HAMBURGER"), I("HAMBURGER"), I("extra Fleisch Patty")] });
  const c = T.orderStepsFor(BM, { items: [I("HAMBURGER"), I("HAMBURGER")] });
  const d = T.acOrderSteps([I("extra Bacon Scheibe")]);
  return a.length === 2 && a[0].l === "1×" && a[0].v === "HAMBURGER — Extras: extra Fleisch Patty · extra Käse Scheibe · extra Jalapeños" && a[1].v === "FRIES" &&
    T.orderStepsFor(BM, { items: [I("FRIES"), I("extra Jalapeños")] })[0].v === "FRIES — Extras: EXTRA Jalapenos" &&
    T.orderStepsFor(BM, { items: [I("WALDMEISTER® (VEGGIE)"), I("extra Veggie Patty")] })[0].v === "WALDMEISTER® (VEGGIE) — Extra: extra Veggie Patty" &&
    b.length === 2 && b[0].v === "HAMBURGER — Extras: extra Fleisch Patty" && b[1].l === "1×" && b[1].v === "HAMBURGER" &&
    c.length === 1 && c[0].l === "2×" && c[0].v === "HAMBURGER" && d.length === 1 && /a Wolt option/.test(d[0].v) &&
    /plan&&plan\.at\.has\(xi\)&&h\("span",\{style:\{color:"#777",fontSize:10\}\},"  on "\+sel\.items\[plan\.at\.get\(xi\)\]\.name\)/.test(SCRIPT);
})(), true);
check("Nicht im Tracker: Menüs (Burger + Fries + Getränk), Getränke, Bier, Milchshakes; Ketchup- und Mayo-Becher 20 mL ohne passende Werte; Lieferandomeister nur bei Lieferando; Extras „geröstete Paprika“ und „Bacon & Onion-Mix“ ohne Werte, „extra Cheesesauce 70g“ = der Becher",
  rawBM._meta.noData.length === 2 && ["PORTION KETCHUP 20ml", "PORTION MAYO 20ml"].every(n => rawBM._meta.noData.some(x => x.startsWith(n + " ")) && !bmItem(n)) &&
  JSON.stringify(Object.keys(rawBM._meta.skippedCategories)) === JSON.stringify(["MENÜ", "ALKOHOLFREIE GETRÄNKE", "ALKOHOLISCHE GETRÄNKE", "SHAKES"]) &&
  rawBM._meta.skippedItems.length === 1 && /^Woltmeister Menü/.test(rawBM._meta.skippedItems[0]) &&
  !BMD.items.some(x => /Menü|MILKSHAKE|COCA|FANTA|SPRITE|WASSER|Bayreuther|KETCHUP|MAYO/.test(x.name)) &&
  rawBM._meta.notOnWolt.some(x => /^BURGERS: LIEFERANDOMEISTER — nur bei Lieferando/.test(x)) && rawBM._meta.notOnWolt.length === 17 &&
  Object.keys(rawBM._meta.addonNoData).join() === "extra geröstete Paprika,Bacon & Onion-Mix" && rawBM._meta.addonAsItem["extra Cheesesauce 70g"] === "PORTION CHEESE SAUCE 70g", true);
check("_meta: Quelle (Tabelle + Wolt), Entscheidung vom 20.10.2026, gesättigte Fettsäuren nicht deklariert, Wolt-kcal ≠ Tabelle dokumentiert (14, z.B. HAMBURGER 693 statt 543 kcal), keine Vorauswahl trotz default_value, kein Schalentier, weder Koriander noch Minze, Auffälligkeiten nur bei Getränken (Sprite, Bier)",
  /Burgermeister-Nutrition-Facts-2026_DE\.pdf/.test(rawBM._meta.source) && rawBM._meta.decisions.length === 1 && /^User 20[.]10[.]2026/.test(rawBM._meta.decisions[0]) &&
  JSON.stringify(rawBM._meta.notDeclared) === JSON.stringify(["sat"]) && rawBM._meta.woltKcal.diffs.length === 14 &&
  rawBM._meta.woltKcal.diffs.includes("HAMBURGER: Wolt 693 kcal · Tabelle 543 kcal") && rawBM._meta.optionDefaults.list.length > 0 && /keine Vorauswahl/.test(rawBM._meta.optionDefaults.note) &&
  typeof rawBM._meta.shellfish === "string" && typeof rawBM._meta.coriander === "string" &&
  rawBM._meta.anomalies.map(a => a.name).join() === "DRINKS/SPRITE 0,3L,DRINKS/BIER 0,33L", true);
check("Suche, Listen, All und Freunde-Version: 24 Items im Such-Index, Must include/Exclude je Item, ein Treffer in „All restaurants“; in ?view=friends sichtbar (nicht in den Compleat-Links)", (() => {
  const all = T.optimizeAll(tDef, "macros", {}, 5, false), fv = T.visibleTabs(T.SHARE_VIEWS.friends);
  return T.SEARCH_INDEX.filter(x => x.resto === "Burgermeister (Wolt)").length === 24 && T.excludablesFor(BM).length === 24 && T.includablesFor(BM).length === 24 &&
    all.filter(x => x._resto === "burgermeister").length === 1 && T.acAddonPlan(all.find(x => x._resto === "burgermeister").items) !== null &&
    fv.restos.some(r => r.key === "burgermeister") && T.viewSearchIndex(T.SHARE_VIEWS.friends).some(x => x.resto === "Burgermeister (Wolt)") &&
    !T.visibleTabs(T.SHARE_VIEWS.compleat).restos.some(r => r.key === "burgermeister") && !T.visibleTabs(T.SHARE_VIEWS["compleat-only"]).restos.some(r => r.key === "burgermeister");
})(), true);

// ── Block House (Restaurant; User 29.11.2026: „baue jetzt block house in den tracker ein. sei sehr aufmerksam dabei! anbei speisekarte und nährwerte“) ──
sect("Block House (Restaurant: Steak-Menüs, Klassische Küche, Bistro, Vegetarisch)");
const BH = T.RESTO_BY_KEY.blockhouse, BHD = T.BLOCKHOUSE;
const rawBH = U.readJSON(__dirname + "/data/blockhouse-raw.json");
const updBH = require("./blockhouse-update.js");
const stBH = T.defaultRestoState(BH);
const runBH = (t, st, ex, inc, md, pp) => T.runOptimize(BH, t, md || "macros", pp || {}, st || stBH, new Set(ex || []), new Set(inc || []));
const bhRaw = name => rawBH.items.find(x => x.name === name);
const bhMain = r => r.parts.find(pt => pt.opt.role === "protein").opt;
const bhDazu = r => r.parts.filter(pt => pt.opt.group === "dazu");
const bhIn = (r, ing) => r.items.some(x => x.ing === ing);
const bhSt = (sw, cats, extra) => Object.assign({}, stBH, { sw: Object.assign({}, stBH.sw, sw || {}), cats: Object.assign({}, stBH.cats, cats || {}), extra: Object.assign({}, stBH.extra, extra || {}) });
const bhGroup = (m, id) => BHD[m].groups.find(g => g.id === id);
check("Registry: Block House (Restaurant), Build-Your-Own mit drei Menüs, accurate, in All/Accurate; Schalter „No dressing“ und „No sauces“ AN; Kategorien Steak-Menüs · Klassische Küche · American Bistro · Vegetarische Küche (alle an); Extras-Chip 2 von 0–4; direkt nach Burgermeister",
  !!BH && BH.kind === "byo" && BH.platform === "Restaurant" && BH.accurate === true && !BH.skipAll && BH.label === "BLOCK HOUSE · RESTAURANT" && BH.exclusionKey === "blockhouse" &&
  BH.switches.map(x => x.id + ":" + x.def).join() === "noDressing:true,noSauces:true" && BHD.cats.map(c => c.id).join() === "steak,klassisch,bistro,veggie" && BHD.cats.every(c => c.on) &&
  JSON.stringify(stBH.cats) === '{"steak":true,"klassisch":true,"bistro":true,"veggie":true}' && JSON.stringify(stBH.extra) === '{"maxExtras":2,"build":false,"bmenu":"andere","picks":{}}' && BH.extras.def === 2 && BH.extras.max === 4 &&
  T.RESTAURANTS.indexOf(BH) === T.RESTAURANTS.indexOf(T.RESTO_BY_KEY.burgermeister) + 1 && T.validateRegistry([BH]).length === 0 && T.blockhouseValidate().length === 0, true);
check("BLOCKHOUSE-Block = blockhouse-update.js(data/blockhouse-raw.json) (Block aktuell)", (() => {
  const d = updBH.buildData(rawBH);
  return ["cats", "ingredients", "info", "blocked", "corrections", "shellfish", "steak", "klassisch", "andere"].every(k => JSON.stringify(d[k]) === JSON.stringify(BHD[k])) && BHD.asOf === rawBH._meta.asOf && BHD.menuEdition === "08/26";
})(), true);
check("Nährwerttabelle (Kennung 6202/80): 65 Produkte in 9 Abschnitten, je 8 Zahlen; jedes der 49 Gerichte der Karte = seine Tabellen-Zeile (kJ, kcal, Fett, gesättigte, KH, Zucker, Eiweiß, Salz; Ballaststoffe nicht deklariert → 0; beim korrigierten Huftsteak die gedruckten Werte in tableValues); 16 Produkte (Kinderkarte, Desserts) ohne Gericht auf der Karte", (() => {
  const rows = fs.readFileSync(__dirname + "/data/blockhouse-naehrwerte.txt", "utf8").split(/\r?\n/).filter(l => l && !/^[#!?]/.test(l));
  const map = new Map(rows.map(l => { const f = l.split(" | "); return [f[1], f]; })), K = ["kJ", "kcal", "fat", "sat", "carbs", "sugars", "protein", "salt"];
  const same = x => { const f = map.get(x.table), v = x.tableValues || x.values; return !!f && f[2] === "Portion" && K.every((k, i) => (k === "kJ" ? x.kJ : v[k]) === U.parseNum(f[3 + i])) && v.fibre === 0; };
  return rows.length === 65 && new Set(rows.map(l => l.split(" | ")[0])).size === 9 && rows.every(l => l.split(" | ").length === 11) && rawBH.items.length === 49 && rawBH.items.every(same) &&
    rawBH.notOnMenu.length === 16 && rawBH.notOnMenu.every(x => ["KINDERKARTE", "DESSERT"].includes(x.section)) && rawBH.notOnMenu.filter(x => x.basis === "100 ml").length === 4 &&
    JSON.stringify(rawBH._meta.notDeclared) === '["fibre"]' && rawBH._meta.source.includes("6202/80");
})(), true);
check("Speisekarte 08/26: Preise aller Gerichte wie gedruckt, Steak-Gewichte (vor dem Grillen) MRS. RUMPSTEAK 180 g · MR. RUMPSTEAK 230 g · HEREFORD RIB-EYE 250 g · MASTERCUT 330 g · FILET MIGNON 160 g · AMERICAN TENDERLOIN 220 g · T-BONE 500 g; Spaghetti mit Putenbruststeak = 15,00 + 7,00 €; Dressings ohne eigenen Preis", (() => {
  const S = { "MRS. RUMPSTEAK": [25, 180], "MR. RUMPSTEAK": [31, 230], "HEREFORD RIB-EYE": [31, 250], "RIB-EYE MASTERCUT, 12 oz.": [37, 330], "FILET MIGNON": [31.5, 160], "AMERICAN TENDERLOIN": [40, 220], "T-BONE STEAK, 1.1 lb": [48, 500] };
  const P = { "Putenbrust": 18, "Salat American": 15, "Filet-Medaillons": 26, "Spaghetti Bolognese": 15, "Norwegischer Fjordlachs": 26, "Lammrücken vom Grill": 26, "Huftsteak": 19,
    "Classic Block Burger": 18, "New York Cheese Burger": 19, "Barbecue Steak Teller": 18, "Fitness-Pfanne": 18, "Garden Potato": 15, "Spaghetti": 15, "Spaghetti mit Putenbruststeak": 22, "Die drei Klassiker": 15,
    "BLOCK HOUSE Salat": 5.9, "Caesar Salad": 11, "Tomaten-Bruschetta": 5.9, "Tomaten und Burrata": 8.5, "Carpaccio vom Rind": 12, "Beef Tatar": 12, "Büsumer Nordseekrabben": 12,
    "Bull Soup": 6.7, "Zwiebelsuppe französische Art": 8.7, "Gulaschsuppe": 6.7, "Kartoffellauchsuppe": 6.7, "BLOCK HOUSE Brot": 1, "Gartengemüse": 4.7, "Baked Potato mit Sour Cream": 4.7,
    "Blattspinat „Brasserie“": 4.7, "Kartoffel-Gratin": 4.7, "Pommes frites": 4.5, "Knackiges Pfannengemüse": 4.7, "Pfefferrahm-Sauce": 2, "Coleslaw": 4, "BBQ-Steaksauce mit Mango": 1,
    "Steak-Knoblauchbutter": 1, "Frisch gebratene Pilzvariation": 4.7, "Sour Cream": 1 };
  return Object.entries(S).every(([n, [p, w]]) => bhRaw(n).price === p && bhRaw(n).weight === w && bhRaw(n).kind === "steak") && Object.entries(P).every(([n, p]) => !!bhRaw(n) && bhRaw(n).price === p) &&
    ["American Dressing", "French Dressing", "Italian Dressing"].every(n => bhRaw(n).price === null && bhRaw(n).kind === "dressing") && rawBH.items.length === Object.keys(S).length + Object.keys(P).length + 3;
})(), true);
check("Beispiele wie gedruckt: MRS. RUMPSTEAK 284,4 kcal / 37,9 g E / 14,4 g F / 0 g KH · T-BONE 520 / 89,6 / 17,6 · Baked Potato mit Sour Cream 367,1 kcal / 13,74 g E / 57,38 g KH / 8,14 g F · BLOCK HOUSE Brot 113,9 kcal mit 7,80 g Fett (Beschriftung „Fett [g]1“ dokumentiert) · Pfefferrahm-Sauce 81,6 kcal · Classic Block Burger 937,55 kcal", (() => {
  const v = n => bhRaw(n).values;
  return v("MRS. RUMPSTEAK").kcal === 284.4 && v("MRS. RUMPSTEAK").protein === 37.9 && v("MRS. RUMPSTEAK").fat === 14.4 && v("MRS. RUMPSTEAK").carbs === 0 &&
    v("T-BONE STEAK, 1.1 lb").kcal === 520 && v("T-BONE STEAK, 1.1 lb").protein === 89.6 && v("T-BONE STEAK, 1.1 lb").fat === 17.6 &&
    v("Baked Potato mit Sour Cream").kcal === 367.1 && v("Baked Potato mit Sour Cream").protein === 13.74 && v("Baked Potato mit Sour Cream").carbs === 57.38 && v("Baked Potato mit Sour Cream").fat === 8.14 &&
    v("BLOCK HOUSE Brot").kcal === 113.9 && v("BLOCK HOUSE Brot").fat === 7.8 && rawBH._meta.labelQuirks.length === 1 && /Fett \[g\]1/.test(rawBH._meta.labelQuirks[0]) &&
    v("Pfefferrahm-Sauce").kcal === 81.6 && v("Classic Block Burger").kcal === 937.55 && bhRaw("Classic Block Burger").variant === "mit gebratenem Pfannengemüse";
})(), true);
check("Gesperrt (mit Grund im Datensatz, nicht im Block, nicht in Suche und Listen): New York Cheese Burger, Barbecue Steak Teller (kcal passen weder zu den eigenen kJ noch zu den Makros; User 08.12.2026: bleiben gesperrt), Steak-Knoblauchbutter (627 kcal je Portion unplausibel); dokumentierte Auffälligkeiten (an den gedruckten Werten): Huftsteak, die beiden Gerichte, Gartengemüse (kJ ≠ kcal, kcal stimmig zu den Makros → im Tracker), Dessert „Eis und Heiß“; der Hinweis nennt die gesperrten, nicht das Huftsteak", (() => {
  const blocked = ["New York Cheese Burger", "Barbecue Steak Teller", "Steak-Knoblauchbutter"], ids = blocked.map(n => bhRaw(n).id);
  const inMenus = new Set(T.BLOCKHOUSE_MENUS.flatMap(m => m.groups.flatMap(g => g.options.map(o => o.ing))));
  const notSuggested = (T.BLOCKHOUSE_NOTE.match(/Not suggested: ([^]*?)\. Desserts/) || [])[1] || "", notOffered = (T.BLOCKHOUSE_BUILD_NOTE.match(/Not offered: ([^]*?);/) || [])[1] || "";
  return blocked.every(n => bhRaw(n).blocked === true && bhRaw(n).blockReason.length > 20) && rawBH.items.filter(x => x.blocked).length === 3 && ids.every(id => !inMenus.has(id) && !T.BLOCKHOUSE_KIND[id]) &&
    JSON.stringify(rawBH._meta.blocked.map(x => x.name)) === JSON.stringify(blocked) && blocked.every(n => notSuggested.includes(n) && notOffered.includes(n)) && !/Huftsteak/.test(notSuggested + notOffered) &&
    JSON.stringify(BHD.blocked.map(x => x.name)) === JSON.stringify(blocked) && !T.SEARCH_INDEX.some(x => x.resto === "Block House (Restaurant)" && blocked.some(n => x.name.startsWith(n))) &&
    !T.blockhouseListEntries().some(x => ids.includes(x.id)) && rawBH._meta.anomalies.map(a => a.name).join() === "Huftsteak,New York Cheese Burger,Barbecue Steak Teller,Gartengemüse,Eis und Heiß" &&
    !bhRaw("Huftsteak").blocked && /3\.756,8 kJ.*im Tracker mit 897,9 kcal aus den kJ/.test(rawBH._meta.anomalies.find(a => a.name === "Huftsteak").note) &&
    inMenus.has("gartengemuese") && /87 g Butter/.test(bhRaw("Steak-Knoblauchbutter").blockReason);
})(), true);
check("Huftsteak mit den kcal aus den eigenen kJ (User 08.12.2026: „Nimm nur das hüftsteak wieder auf“): gedruckt 988,9 kcal (tableValues, unverändert dokumentiert), gerechnet 3.756,8 kJ ÷ 4,184 = 897,9 kcal, alle übrigen Werte wie gedruckt; Korrektur mit Grund und Entscheidung in _meta.corrections; nur das Huftsteak — New York Cheese Burger und Barbecue Steak Teller bleiben gesperrt", (() => {
  const x = bhRaw("Huftsteak"), c = x.correction, tbl = x.tableValues;
  const tableRow = fs.readFileSync(__dirname + "/data/blockhouse-naehrwerte.txt", "utf8").split(/\r?\n/).find(l => l.split(" | ")[1] === "Huftsteak");
  return !!x && !x.blocked && x.kJ === 3756.8 && tbl.kcal === 988.9 && U.parseNum(tableRow.split(" | ")[4]) === 988.9 && x.values.kcal === 897.9 && Math.abs(3756.8 / 4.184 - 897.9) < 0.05 &&
    T.KEYS.every(k => k === "kcal" || x.values[k] === tbl[k]) && x.values.protein === 58.13 && x.values.carbs === 77.72 && x.values.fat === 37.3 && x.price === 19 &&
    c.field === "kcal" && c.table === 988.9 && c.value === 897.9 && /kJ und Makros passen zusammen/.test(c.why) && /^User 08\.12\.2026: „Nimm nur das hüftsteak wieder auf“/.test(c.decided) &&
    JSON.stringify(rawBH._meta.corrections.map(y => y.name)) === '["Huftsteak"]' && rawBH.items.filter(y => y.correction || y.tableValues).length === 1 &&
    U.checkItem(Object.assign({ name: x.name }, x.values)).length === 0 && U.checkItem(Object.assign({ name: x.name }, tbl)).length === 1 &&
    ["New York Cheese Burger", "Barbecue Steak Teller"].every(n => bhRaw(n).blocked && !bhRaw(n).correction);
})(), true);
check("Huftsteak in der App: Klassische Küche (19,00 €) mit 897,9 kcal / 58,13 g Eiweiß / 77,72 g KH / 37,3 g Fett; BLOCKHOUSE.corrections mit dem Satz für die App — im Hinweis der Config-Karte und des Baukastens, in der Fußzeile („corrected: Huftsteak 897.9 kcal from its kJ instead of 988.9“) und im Detail-Panel, sobald das Huftsteak in der Bestellung ist", (() => {
  const o = bhGroup("klassisch", "gericht").options.find(y => y.ing === "huftsteak"), c = BHD.corrections;
  const note = "Huftsteak counts 897.9 kcal, worked out from its own 3,756.8 kJ — the 988.9 kcal printed in Block House's table fit neither its kJ nor its macros.";
  global.__h = (type, props, ...children) => ({ type, props: props || {}, children });
  const texts = n => { const out = []; const walk = x => { if (x == null || x === false || x === true) return; if (Array.isArray(x)) return x.forEach(walk); if (typeof x !== "object") return out.push(String(x)); walk(x.children); }; walk(n); return out.join(" "); };
  const hs = runBH(tDef, null, [], ["huftsteak"]), pan = texts(T.blockhousePanel(hs[0], { inc: new Set(["huftsteak"]) })), other = texts(T.blockhousePanel(runBH(tDef)[0], { inc: new Set() }));
  global.__h = null;
  return !!o && o.kcal === 897.9 && o.protein === 58.13 && o.carbs === 77.72 && o.fat === 37.3 && o.sat === 4.46 && o.sugars === 6.33 && o.salt === 2.59 && o.fibre === 0 && o.price === 19 && o.cat === "klassisch" &&
    c.length === 1 && c[0].id === "huftsteak" && c[0].value === 897.9 && c[0].table === 988.9 && c[0].kJ === 3756.8 && c[0].note === note && T.BLOCKHOUSE_FIX_NOTE === note &&
    T.BLOCKHOUSE_NOTE.includes(note) && T.BLOCKHOUSE_BUILD_NOTE.includes(note) && T.BLOCKHOUSE_FIX_FOOTER === " · corrected: Huftsteak 897.9 kcal from its kJ instead of 988.9" && BH.footer.includes(T.BLOCKHOUSE_FIX_FOOTER) &&
    hs.length > 0 && hs.every(r => r.type === "klassisch" && bhMain(r).ing === "huftsteak") && pan.includes(note) && /On the plate \(values include it\): 160 g aus dem Herzstück der Rinderhüfte/.test(pan) && !other.includes("Huftsteak counts") &&
    T.blockhouseOrderSteps(hs[0])[0].v === "Huftsteak — €19.00" && !T.blockhouseOrderSteps(hs[0]).some(st => /897\.9|988\.9/.test(st.v));
})(), true);
check("Huftsteak im Baukasten (Build my order): unter Klassische Küche wählbar, Summe mit 897,9 kcal (+ Salat auf Wunsch +3,00 €); das Detail-Panel der eigenen Bestellung nennt die Korrektur", (() => {
  const b = T.blockhouseBuildPick({ menu: "andere", picks: {} }, "klassisch", "d_huftsteak"), r = T.blockhouseBuildResult(b, tDef, "macros", {});
  const b2 = { menu: "klassisch", picks: T.compleatPickStep(T.BLOCKHOUSE_BUILD.klassisch, b.picks, "v_block_house_salat", 1) }, r2 = T.blockhouseBuildResult(b2, tDef, "macros", {});
  const salad = bhRaw("BLOCK HOUSE Salat").values;
  return b.menu === "klassisch" && JSON.stringify(b.picks) === '{"d_huftsteak":1}' && r.price === 19 && Math.abs(r.nutrition.kcal - 897.9) < 0.05 && r.nutrition.protein === 58.1 &&
    T.BLOCKHOUSE_BUILD_MAINS.find(x => x.cat.id === "klassisch").mains.some(m => m.opt.id === "d_huftsteak") &&
    r2.price === 22 && Math.abs(r2.nutrition.kcal - (897.9 + salad.kcal)) < 0.05 && T.blockhouseOrderSteps(r2).find(x => x.l === "Salat vorweg").v === "on request: BLOCK HOUSE Salat without dressing (+€3.00)";
})(), true);
check("Schalentier: Büsumer Nordseekrabben (Krabben) nie — nicht im Block, nicht im Such-Index, nicht in den Listen; Koriander/Minze nennt keine Beschreibung; jedes Gericht im Block besteht checkItem (kcal ↔ Makros)", (() => {
  const krabben = bhRaw("Büsumer Nordseekrabben");
  const opts = T.BLOCKHOUSE_MENUS.flatMap(m => m.groups.flatMap(g => g.options));
  return krabben.shellfish === true && T.isShellfish(krabben) && JSON.stringify(BHD.shellfish) === '["Büsumer Nordseekrabben"]' && !opts.some(o => /krabbe/i.test(o.name)) &&
    !T.SEARCH_INDEX.some(x => /krabbe/i.test(x.name)) && !T.blockhouseListEntries().some(x => /krabbe/i.test(x.name)) && rawBH._meta.dislikes.length === 0 &&
    opts.every(o => U.checkItem(o).length === 0);
})(), true);
check("Steak-Menü: 7 Steaks (Werte ohne Beilagen); „Salat vorweg“ im Menüpreis: BLOCK HOUSE Salat ohne Dressing und mit American/French/Italian Dressing (= Summe der offiziellen Werte) oder ein Vorgericht statt Salat +3,00 € (Caesar Salad, Bruschetta, Burrata, Carpaccio, Tatar); „Im Steak-Menü“ Baked Potato + Brot im Preis (incl., eigene Gruppe, 2 von 2); Zum Dazubestellen ohne zweites Brot und zweite Baked Potato. Menüs werden gegessen, wie sie kommen (User 29.11.2026): Salat-Platz Pflicht (require.side, min 1, kein „ohne“), Baked Potato und Brot fest (always)", (() => {
  const v = bhGroup("steak", "vorweg"), m = bhGroup("steak", "menu"), dz = bhGroup("steak", "dazu"), salad = bhRaw("BLOCK HOUSE Salat").values;
  const dOk = ["american_dressing", "french_dressing", "italian_dressing"].every(id => { const o = v.options.find(x => x.dressingIng === id), d = rawBH.items.find(x => x.id === id).values;
    return !!o && o.ing === "block_house_salat" && o.price === 0 && o.incl === true && T.KEYS.every(k => Math.abs(o[k] - (salad[k] + d[k])) < 1e-9); });
  const swaps = v.options.filter(o => o.swap);
  return bhGroup("steak", "steak").options.length === 7 && bhGroup("steak", "steak").options.every(o => o.role === "protein" && o.weight > 0) && dOk &&
    v.options.filter(o => o.ing === "block_house_salat").length === 4 && swaps.map(o => o.ing).join() === "caesar_salad,tomaten_bruschetta,tomaten_und_burrata,carpaccio_vom_rind,beef_tatar" &&
    swaps.every(o => o.price === 3 && o.role === "side") && m.own === true && m.max === 2 && m.options.map(o => o.ing + ":" + o.price + ":" + o.incl).join() === "baked_potato_mit_sour_cream:0:true,block_house_brot:0:true" &&
    !dz.options.some(o => ["baked_potato_mit_sour_cream", "block_house_brot"].includes(o.ing) || o.starter) && dz.options.length === 14 &&
    JSON.stringify(BHD.steak.require) === '{"base":false,"protein":true,"side":true}' && JSON.stringify(BHD.steak.always) === '["baked_potato_mit_sour_cream","block_house_brot"]' &&
    v.min === 1 && v.max === 1 && !("none" in v) && m.min === 2 && !BHD.klassisch.always && !BHD.andere.always && !BHD.klassisch.require.side && !BHD.andere.require.side;
})(), true);
check("Klassische Küche: 7 Gerichte (seit 08.12.2026 mit dem Huftsteak), Salat vorweg auf Wunsch +3,00 € (ohne/mit Dressing); American Bistro + Vegetarisch: 6 Gerichte (Classic Block Burger als Pfannengemüse-Variante, Spaghetti und Spaghetti mit Putenbruststeak 22,00 €), dazu auf Wunsch der BLOCK HOUSE Salat à la carte zum Kartenpreis 5,90 € (ohne/mit Dressing, seit 29.11.2026); Zum Dazubestellen dort mit Brot, Baked Potato, Suppen und Vorspeisen zum vollen Preis", (() => {
  const k = bhGroup("klassisch", "gericht"), kv = bhGroup("klassisch", "vorweg"), a = bhGroup("andere", "gericht"), dz = bhGroup("andere", "dazu");
  return k.options.map(o => o.ing).join() === "putenbrust,salat_american,filet_medaillons,spaghetti_bolognese,norwegischer_fjordlachs,huftsteak,lammruecken_vom_grill" &&
    kv.options.length === 4 && kv.options.every(o => o.price === 3 && o.ing === "block_house_salat") &&
    a.options.map(o => o.ing + ":" + o.cat).join() === "garden_potato:veggie,spaghetti:veggie,spaghetti_mit_putenbruststeak:veggie,die_drei_klassiker:veggie,classic_block_burger:bistro,fitness_pfanne:bistro" &&
    a.options.find(o => o.ing === "spaghetti_mit_putenbruststeak").price === 22 && BHD.info.classic_block_burger.variant === "mit gebratenem Pfannengemüse" &&
    BHD.andere.groups.map(g => g.id).join() === "gericht,vorweg,dazu" && bhGroup("andere", "vorweg").name === "Salat vorweg (€5.90)" && bhGroup("andere", "vorweg").none === "no salad" && bhGroup("andere", "vorweg").max === 1 &&
    bhGroup("andere", "vorweg").options.length === 4 && bhGroup("andere", "vorweg").options.every(o => o.price === 5.9 && o.ing === "block_house_salat" && o.role === "side" && !o.incl && !o.onRequest) &&
    JSON.stringify(bhGroup("andere", "vorweg").options.map(o => T.KEYS.map(k => o[k]))) === JSON.stringify(kv.options.map(o => T.KEYS.map(k => o[k]))) && bhRaw("BLOCK HOUSE Salat").price === 5.9 && dz.options.length === 21 && dz.options.find(o => o.ing === "block_house_brot").price === 1 && dz.options.find(o => o.ing === "carpaccio_vom_rind").price === 12 &&
    JSON.stringify(bhGroup("klassisch", "dazu").options) === JSON.stringify(dz.options);
})(), true);
const rBH = runBH(tDef);
check("Standardziele: Ergebnisse ohne approx; je Bestellung genau ein Hauptgericht, höchstens ein Salat/Vorgericht, ≤ 2 Extras, kein Dressing, keine Sauce (Defaults); Preis = Hauptgericht + Aufpreise + Extras (Teile im Menüpreis 0 €); Nährwerte = Summe der Teile", rBH.length > 0 && !rBH.approx &&
  rBH.every(r => r.parts.filter(pt => pt.opt.role === "protein").length === 1 && bhDazu(r).length <= 2 && !(r.side && r.side.dressingIng) && r.items.every(x => !x.sauce) &&
    Math.abs(r.price - (r.parts.reduce((a, pt) => a + pt.opt.price * pt.qty, 0) + (r.side ? r.side.price : 0))) < 1e-9 && JSON.stringify(r.nutrition) === JSON.stringify(T.sumN(r.items, 1))), true);
check("Menüs werden gegessen, wie sie kommen (User 29.11.2026: „Menüs müssen genauso gegessen werden wie sie kommen!“): jedes vorgeschlagene Steak-Menü hat Salat (oder ein Vorgericht statt Salat), Baked Potato mit Sour Cream und BLOCK HOUSE Brot — auch bei kohlenhydratarmen Zielen, auch mit Pflicht-Steak; Standardziele: 1. FILET MIGNON-Menü komplett = 734,4 kcal / P 55 / C 69,3 / F 26 für 31,50 €", (() => {
  const full = r => r.type !== "steak" || (!!r.side && ["baked_potato_mit_sour_cream", "block_house_brot"].every(id => r.items.filter(x => x.ing === id).length === 1));
  const onlySteak = bhSt(null, { klassisch: false, bistro: false, veggie: false });
  const lc = runBH(tgt(60, 15, 30), onlySteak), fm = runBH(tDef, null, [], ["filet_mignon"]), kc = runBH(kcalT(500), onlySteak, [], [], "calories", { hp: true, lf: true });
  const top = rBH[0], v = id => rawBH.items.find(x => x.id === id).values;
  const sum = k => ["filet_mignon", "block_house_salat", "baked_potato_mit_sour_cream", "block_house_brot"].reduce((a, id) => a + v(id)[k], 0);
  return rBH.some(r => r.type === "steak") && rBH.every(full) && lc.length > 0 && lc.every(r => r.type === "steak" && full(r)) && fm.length > 0 && fm.every(full) && kc.length > 0 && kc.every(full) &&
    T.blockhouseSummary(top) === "FILET MIGNON + Salat" && top.price === 31.5 && T.KEYS.every(k => Math.abs(top.nutrition[k] - sum(k)) < 0.051) && Math.abs(top.nutrition.kcal - 734.4) < 0.05 &&
    T.blockhouseSub(top) === "Steak-Menü · salad, potato & bread · 0 extras";
})(), true);
check("Ausschluss des festen Inhalts: Baked Potato oder Brot in „Exclude items“ → keine Steak-Menüs (die übrigen Kategorien bleiben); nur Steak-Menüs an → Hinweis statt Ergebnis; BLOCK HOUSE Salat ausgeschlossen → Steak-Menüs mit einem Vorgericht statt Salat (+3,00 €)", (() => {
  const onlySteak = bhSt(null, { klassisch: false, bistro: false, veggie: false });
  const a = runBH(tDef, null, ["baked_potato_mit_sour_cream"]), b = runBH(tDef, onlySteak, ["block_house_brot"]), c = runBH(tDef, onlySteak, ["block_house_salat"]);
  const d = runBH(tDef, onlySteak, ["baked_potato_mit_sour_cream", "block_house_brot"]), e = runBH(tDef, null, ["block_house_brot"], ["filet_mignon"]);
  return a.length > 0 && a.every(r => r.type !== "steak") && b.length === 0 && /Every Steak-Menü comes with BLOCK HOUSE Brot — menus are eaten as they come/.test(b.empty) &&
    /Baked Potato mit Sour Cream and BLOCK HOUSE Brot/.test(d.empty) && /they're/.test(d.empty) && e.length === 0 && /BLOCK HOUSE Brot/.test(e.empty) &&
    c.length > 0 && c.every(r => r.type === "steak" && r.side && r.side.swap && r.side.price === 3 && r.side.ing !== "block_house_salat");
})(), true);
check("Schalter aus: „No dressing“ AUS → Salat mit Dressing möglich (fettes Ziel); „No sauces“ AUS → Saucen als Extra möglich (kohlenhydratreiches Ziel)", (() => {
  const a = runBH(tgt(40, 40, 45), bhSt({ noDressing: false })), b = runBH(tgt(55, 130, 20), bhSt({ noSauces: false }, null, { maxExtras: 4 }));
  return a.some(r => r.side && r.side.dressingIng) && b.some(r => r.items.some(x => x.sauce));
})(), true);
check("Must include: MR. RUMPSTEAK → nur dieses Steak-Menü · Putenbrust → nur Putenbrust, auch mit ausgeschalteter Kategorie · French Dressing → der Salat mit French Dressing (in jedem Menü, auch mit „No dressing“ AN) · Carpaccio → im Steak-Menü statt Salat (+3,00 €), sonst als Extra (12,00 €) · Pfefferrahm-Sauce trotz „No sauces“ · zwei Hauptgerichte oder zwei Dressings → conflict · gesperrtes Gericht (New York Cheese Burger) → missing", (() => {
  const s = runBH(tDef, null, [], ["mr_rumpsteak"]), p = runBH(tDef, bhSt(null, { klassisch: false }), [], ["putenbrust"]), d = runBH(tDef, null, [], ["french_dressing"]);
  const c = runBH(tDef, null, [], ["carpaccio_vom_rind"]), pf = runBH(tDef, null, [], ["pfefferrahm_sauce"]);
  return s.length > 0 && s.every(r => r.type === "steak" && bhMain(r).ing === "mr_rumpsteak") && p.length > 0 && p.every(r => bhMain(r).ing === "putenbrust") &&
    d.length > 0 && d.every(r => r.side && r.side.dressingIng === "french_dressing" && ["steak", "klassisch", "andere"].includes(r.type)) &&
    c.length > 0 && c.every(r => (r.type === "steak" ? r.side && r.side.ing === "carpaccio_vom_rind" && r.side.swap && r.side.price === 3 : bhDazu(r).some(pt => pt.opt.ing === "carpaccio_vom_rind" && pt.opt.price === 12))) &&
    c.some(r => r.type === "steak") && pf.length > 0 && pf.every(r => bhIn(r, "pfefferrahm_sauce")) &&
    JSON.stringify(runBH(tDef, null, [], ["mr_rumpsteak", "putenbrust"]).conflict) === '["mr_rumpsteak","putenbrust"]' &&
    JSON.stringify(runBH(tDef, null, [], ["french_dressing", "italian_dressing"]).conflict) === '["french_dressing","italian_dressing"]' && JSON.stringify(runBH(tDef, null, [], ["new_york_cheese_burger"]).missing) === '["new_york_cheese_burger"]';
})(), true);
check("Exclude: BLOCK HOUSE Salat → nie ein Salat (auch nicht mit Dressing) · Baked Potato → weder im Steak-Menü noch als Extra · American Dressing (Schalter aus) → nie mit American Dressing · Kategorie-Chips: Steak-Menüs aus → kein Steak; nur Vegetarisch an → nur vegetarische Gerichte", (() => {
  const a = runBH(tDef, null, ["block_house_salat"]), b = runBH(tDef, null, ["baked_potato_mit_sour_cream"]), c = runBH(tgt(40, 40, 45), bhSt({ noDressing: false }), ["american_dressing"]);
  const d = runBH(tDef, bhSt(null, { steak: false })), e = runBH(tDef, bhSt(null, { steak: false, klassisch: false, bistro: false }));
  return a.length > 0 && a.every(r => !(r.side && r.side.ing === "block_house_salat")) && b.length > 0 && b.every(r => !bhIn(r, "baked_potato_mit_sour_cream")) &&
    c.length > 0 && c.every(r => !(r.side && r.side.dressingIng === "american_dressing")) && d.length > 0 && d.every(r => r.type !== "steak") &&
    e.length > 0 && e.every(r => bhMain(r).cat === "veggie");
})(), true);
check("Preislimit 30 € → keine Bestellung teurer (Steak-Menüs ab 25 €, Gerichte ab 15 €)", (() => { const r = runBH(Object.assign({}, tDef, { maxPrice: 30 })); return r.length > 0 && r.every(x => x.price <= 30 + 1e-9) && rBH.some(x => x.price > 30); })(), true);
check("Order Guide (im Restaurant): Steak-Menü mit Gewicht und Preis → Salat vorweg (ohne Dressing / mit Dressing / Vorgericht statt Salat +€3.00) → Baked Potato und Brot (immer: „eat everything, it's all counted“) → Zum Dazubestellen mit Preisen → Hinweis „ohne Kräuterbutter bestellen“ (AMERICAN TENDERLOIN) bzw. „ohne Meerrettich“ (MASTERCUT); Klassische Küche mit Salat auf Wunsch; Burger mit Variante; Hinweise Salat American und Suppe mit Brot", (() => {
  const steps = r => T.blockhouseOrderSteps(r), lab = r => steps(r).map(s => s.l).join("|");
  const ten = runBH(tDef, null, [], ["american_tenderloin"])[0], carp = runBH(tDef, null, [], ["carpaccio_vom_rind", "filet_mignon"])[0];
  const kl = runBH(tgt(70, 70, 25), null, [], ["putenbrust", "block_house_salat"])[0], bur = runBH(tDef, null, [], ["classic_block_burger", "bull_soup"])[0], sa = runBH(tDef, null, [], ["salat_american"])[0];
  const ts = steps(ten), cs = steps(carp), ks = steps(kl), bs = steps(bur), ss = steps(sa);
  return /^Steak-Menü\|Salat vorweg\|In the menu/.test(lab(ten)) && ts[0].v === "AMERICAN TENDERLOIN (220 g) — €40.00" && ts.some(s => s.l === "Note" && /Kräuterbutter/.test(s.v)) &&
    cs.find(s => s.l === "Salat vorweg").v === "instead of the salad: Carpaccio vom Rind (+€3.00)" && cs.find(s => s.l === "In the menu").v === "Baked Potato mit Sour Cream · BLOCK HOUSE Brot — eat everything, it's all counted" &&
    ts.find(s => s.l === "In the menu").v === "Baked Potato mit Sour Cream · BLOCK HOUSE Brot — eat everything, it's all counted" && !steps(ten).concat(cs).some(s => /leave|not counted/.test(s.v)) &&
    ts.some(s => s.l === "Note" && /^Order it without Kräuterbutter — Block House gives no values for it/.test(s.v)) &&
    T.blockhouseOrderSteps(runBH(tgt(90, 70, 50), null, [], ["rib_eye_mastercut_12_oz"])[0]).some(s => s.l === "Note" && /^Order it without Meerrettich/.test(s.v)) &&
    ks[0].l === "Klassische Küche" && ks[0].v === "Putenbrust — €18.00" && /^on request: BLOCK HOUSE Salat (without dressing|with .+ Dressing) \(\+€3\.00\)$/.test(ks.find(s => s.l === "Salat vorweg").v) &&
    bs[0].l === "American Bistro" && bs[0].v === "Classic Block Burger mit gebratenem Pfannengemüse — €18.00" && bs.some(s => s.l === "Zum Dazubestellen" && /Bull Soup \(€6\.70\)/.test(s.v)) &&
    bs.some(s => s.l === "Note" && /Order it mit gebratenem Pfannengemüse/.test(s.v)) && bs.some(s => s.l === "Note" && /Bull Soup: served with BLOCK HOUSE Brot/.test(s.v)) &&
    ss.some(s => s.l === "Note" && /American or Italian Dressing/.test(s.v));
})(), true);
check("Top 30 = vollständige Durchrechnung (alle drei Menüs gemischt; Makro- und Kalorien-Modus, mit Dressings und Saucen, Preislimit, 3 Extras)", (() => {
  const ok = (t, md, pp, o) => {
    const menus = T.blockhouseMenus(stBH), oo = Object.assign({ cap: 1, maxExtras: 2 }, o);
    const got = T.blockhouseCombos(menus, t, md, pp, Object.assign({ maxMs: Infinity, raw: true }, oo)).map(r => r.rawScore);
    const ref = menus.flatMap(m => exhaustiveBowl(m, t, md, pp, Object.assign({}, oo, { include: [...(oo.include || []), ...(m.always || [])] }))).sort((a, b) => a - b).slice(0, 30);
    return sameTop(got, ref);
  };
  return ok(tDef, "macros", {}, {}) && ok(tgt(90, 60, 30), "macros", {}, {}) && ok(kcalT(700), "calories", { hp: true, lf: true }, {}) && ok(tgt(60, 100, 25), "macros", {}, { maxPrice: 35 }) &&
    ok(tgt(40, 40, 35), "macros", {}, { maxExtras: 3 }) && ok(kcalT(500), "calories", {}, { minPrice: 30 });
})(), true);
check("Suche, Listen, All und Freunde-Version: 45 Einträge im Such-Index (Steaks „(steak only, … g)“, Dressings „(salad dressing)“; das Huftsteak mit 897,9 kcal), 45 Einträge in Must include/Exclude (Hauptgerichte Rolle dish, Dressings Rolle dip); ein Treffer in „All restaurants“; in ?view=friends sichtbar, nicht in den Compleat-Links", (() => {
  const idx = T.SEARCH_INDEX.filter(x => x.resto === "Block House (Restaurant)"), L = T.blockhouseListEntries();
  const all = T.optimizeAll(tDef, "macros", {}, 5, false);
  return idx.length === 45 && idx.some(x => x.name === "MR. RUMPSTEAK (steak only, 230 g)" && x.kcal === 395) && idx.some(x => x.name === "Huftsteak" && x.kcal === 897.9 && x.protein === 58.13) && idx.some(x => x.name === "French Dressing (salad dressing)" && Math.abs(x.kcal - 122) < 1e-9) &&
    L.length === 45 && L.filter(x => x.role === "dish").length === 20 && L.some(x => x.id === "huftsteak" && x.group === "Klassische Küche") && L.filter(x => x.role === "dip").length === 3 && L[0].group === "Steak-Menüs" &&
    all.filter(r => r._resto === "blockhouse").length === 1 && T.visibleTabs(T.SHARE_VIEWS.friends).restos.some(r => r.key === "blockhouse") &&
    !T.visibleTabs(T.SHARE_VIEWS.compleat).restos.some(r => r.key === "blockhouse") && T.viewSearchIndex(T.SHARE_VIEWS.friends).some(x => x.resto === "Block House (Restaurant)");
})(), true);
check("Config-Karte: Hauptgericht-Chips (4), Extras-Chip 0–4 (2 aktiv), Hinweistext; Detail-Panel nennt was auf dem Teller ist (Steak: roh-Gewicht, Werte ohne Beilagen) und die Hinweise; Teile im Menüpreis „incl.“", (() => {
  global.__h = (type, props, ...children) => ({ type, props: props || {}, children });
  const texts = n => { const out = []; const walk = x => { if (x == null || x === false || x === true) return; if (Array.isArray(x)) return x.forEach(walk); if (typeof x !== "object") return out.push(String(x)); if (x.props && x.props.label != null) out.push("[" + x.props.label + (x.props.active ? "*" : "") + "]"); walk(x.children); }; walk(n); return out.join(" "); };
  const cfg = texts(T.blockhouseConfigCard({ R: BH, st: stBH, update: () => {} }));
  const ten = runBH(tDef, null, [], ["american_tenderloin"])[0], pan = texts(T.blockhousePanel(ten, { inc: new Set() }));
  global.__h = null;
  return /\[Steak-Menüs\*\] \[Klassische Küche\*\] \[American Bistro\*\] \[Vegetarische Küche\*\]/.test(cfg) && /\[0\] \[1\] \[2\*\] \[3\] \[4\]/.test(cfg) && /Desserts and the kids' menu aren't on this menu/.test(cfg) &&
    /Steak \(220 g raw, values without sides\): das beste Stück des Filets/.test(pan) && /Order it without Kräuterbutter/.test(pan) && bhIn(ten, "baked_potato_mit_sour_cream") && bhIn(ten, "block_house_brot") && /IM STEAK-MENÜ|Im Steak-Menü/.test(pan) && /incl\./.test(pan) && /menus are eaten as they come/.test(cfg);
})(), true);
check("Salat à la carte bei Bistro/Vegetarisch: Must include Classic Block Burger + BLOCK HOUSE Salat → Salat für 5,90 € (Karte, Order Guide „Salat vorweg … (€5.90)“, Untertitel „salad €5.90“); ohne Salat zeigt das Panel keine leere Salat-Zeile", (() => {
  const r = runBH(tDef, null, [], ["classic_block_burger", "block_house_salat"])[0], b = runBH(tDef, null, [], ["classic_block_burger"]).find(x => !x.side);
  global.__h = (type, props, ...children) => ({ type, props: props || {}, children });
  const texts = n => { const out = []; const walk = x => { if (x == null || x === false || x === true) return; if (Array.isArray(x)) return x.forEach(walk); if (typeof x !== "object") return out.push(String(x)); walk(x.children); }; walk(n); return out.join(" "); };
  const pr = texts(T.blockhousePanel(r, { inc: new Set() })), pb = b ? texts(T.blockhousePanel(b, { inc: new Set() })) : "";
  global.__h = null;
  return !!r && r.type === "andere" && r.side.ing === "block_house_salat" && r.side.price === 5.9 && T.blockhouseOrderSteps(r).find(x => x.l === "Salat vorweg").v === "BLOCK HOUSE Salat without dressing (€5.90)" &&
    /salad €5\.90/.test(T.blockhouseSub(r)) && /Salat vorweg \(€5\.90\)/.test(pr) && !!b && !/Salat vorweg|no salad/.test(pb) && !T.blockhouseOrderSteps(b).some(x => x.l === "Salat vorweg");
})(), true);
// „Build my order“ (User 29.11.2026: „danach baue auch build your own order ein also dass ich einzelne bestandteile der karte selber auswählen kann und nicht von dir die vorschläge basierend auf makros nehmen muss“)
check("Build my order: Registry-Hooks — Baukasten nur im Modus build (renderExtra), dann kein Optimizer (hideResults) und weder Schalter noch Must include/Exclude (controls); Start mit den Vorschlägen; nur volle App (nicht in den Freundes-Links)", (() => {
  const stB = bhSt(null, null, { build: true });
  return T.blockhouseBuildMode(stB) && !T.blockhouseBuildMode(stBH) && BH.hideResults(stB) === true && BH.hideResults(stBH) === false &&
    JSON.stringify(BH.controls(stB)) === '{"switches":false,"include":false,"exclude":false}' && BH.controls(stBH) === null && typeof BH.renderExtra === "function" && BH.renderExtra({ st: stBH, R: BH }) === null &&
    stBH.extra.build === false && T.compleatBuilderAvailable(null) === true && T.compleatBuilderAvailable(T.SHARE_VIEWS.friends) === false && T.runOptimize(BH, tDef, "macros", {}, stB, new Set(), new Set()).length > 0;
})(), true);
check("Baukasten-Menüs = die Menüs der Vorschläge, Zum Dazubestellen aber je Position bis 3× (die Vorschläge bleiben bei 1×); im Steak-Menü dort zusätzlich die fünf Vorgerichte zum vollen Preis (zusätzlich zum Salat), kein zweites Brot / keine zweite Baked Potato; Hauptgerichte aller vier Kategorien (7 + 7 + 2 + 4)", (() => {
  const B = T.BLOCKHOUSE_BUILD, dz = t => B[t].groups.find(g => g.id === "dazu"), sdz = dz("steak").options;
  return ["steak", "klassisch", "andere"].every(t => B[t].groups.map(g => g.id).join() === BHD[t].groups.map(g => g.id).join() && dz(t).options.every(o => o.maxQty === 3) &&
      B[t].groups.filter(g => g.id !== "dazu").every((g, i) => g === BHD[t].groups.filter(gg => gg.id !== "dazu")[i])) &&
    sdz.length === 19 && sdz.filter(o => o.starter).map(o => o.ing + ":" + o.price).join() === "caesar_salad:11,tomaten_bruschetta:5.9,tomaten_und_burrata:8.5,carpaccio_vom_rind:12,beef_tatar:12" &&
    !sdz.some(o => ["baked_potato_mit_sour_cream", "block_house_brot"].includes(o.ing)) && dz("klassisch").options.length === 21 && dz("andere").options.length === 21 &&
    T.BLOCKHOUSE_BUILD_MAINS.map(c => c.cat.id + ":" + c.mains.length).join() === "steak:7,klassisch:7,bistro:2,veggie:4" && T.BLOCKHOUSE_BUILD_QTY === 3 &&
    BHD.steak.groups.find(g => g.id === "dazu").options.every(o => o.maxQty === 1) && JSON.stringify(T.BLOCKHOUSE_STEAK_SET) === '["v_block_house_salat","m_baked_potato_mit_sour_cream","m_block_house_brot"]';
})(), true);
check("Steak wählen = Steak-Menü: BLOCK HOUSE Salat, Baked Potato mit Sour Cream und Brot sind gesetzt (im Menüpreis) — MR. RUMPSTEAK-Menü = Steak (230 g, Werte ohne Beilagen) + Salat + Baked Potato + Brot = 905,4 kcal für 31,00 €; Werte = Summe der offiziellen Tabellen-Zeilen; Order Guide wie im Restaurant", (() => {
  const b = T.blockhouseBuildPick({ menu: "andere", picks: {} }, "steak", "s_mr_rumpsteak"), r = T.blockhouseBuildResult(b, tDef, "macros", {});
  const v = id => rawBH.items.find(x => x.id === id).values, want = ["mr_rumpsteak", "block_house_salat", "baked_potato_mit_sour_cream", "block_house_brot"], st = T.blockhouseOrderSteps(r);
  return b.menu === "steak" && JSON.stringify(b.picks) === '{"s_mr_rumpsteak":1,"v_block_house_salat":1,"m_baked_potato_mit_sour_cream":1,"m_block_house_brot":1}' &&
    T.KEYS.every(k => Math.abs(r.nutrition[k] - want.reduce((a, id) => a + v(id)[k], 0)) < 0.051) && Math.abs(r.nutrition.kcal - 905.36) < 0.05 && r.price === 31 && r.type === "steak" && r.menu === T.BLOCKHOUSE_BUILD.steak &&
    st[0].v === "MR. RUMPSTEAK (230 g) — €31.00" && st[1].v === "BLOCK HOUSE Salat without dressing" && st[2].v === "Baked Potato mit Sour Cream · BLOCK HOUSE Brot — eat everything, it's all counted" && st.length === 3 &&
    T.blockhouseSub(r) === "Steak-Menü · salad, potato & bread · 0 extras" && T.blockhouseSummary(r) === "MR. RUMPSTEAK + Salat" && JSON.stringify(r.nutrition) === JSON.stringify(T.sumN(r.items, 1));
})(), true);
check("Steak-Menü im Baukasten (User 29.11.2026: „Menüs müssen genauso gegessen werden wie sie kommen!“): Baked Potato, Brot und der Salat-Platz lassen sich nicht abwählen (− ohne Wirkung, + bei Baked Potato/Brot auch nicht) · Carpaccio statt Salat +3,00 € · Salat mit French Dressing · Vorgericht zusätzlich zum vollen Preis · 2× Pommes frites + Pfefferrahm-Sauce · höchstens 3× je Position", (() => {
  const M = T.BLOCKHOUSE_BUILD.steak, step = (p, id, d) => T.blockhouseBuildStep("steak", p, id, d), res = p => T.blockhouseBuildResult({ menu: "steak", picks: p }, tDef, "macros", {});
  const p0 = T.blockhouseBuildPick({ menu: "andere", picks: {} }, "steak", "s_mr_rumpsteak").picks;
  const locked = ["m_baked_potato_mit_sour_cream", "m_block_house_brot", "v_block_house_salat"].every(id => JSON.stringify(step(p0, id, -1)) === JSON.stringify(p0)) &&
    JSON.stringify(step(p0, "m_block_house_brot", 1)) === JSON.stringify(p0) && T.blockhouseBuildLocked(M, M.groups.find(g => g.id === "menu")) && T.blockhouseBuildLocked(M, M.groups.find(g => g.id === "vorweg")) &&
    !T.blockhouseBuildLocked(M, M.groups.find(g => g.id === "dazu")) && !T.blockhouseBuildLocked(T.BLOCKHOUSE_BUILD.klassisch, T.BLOCKHOUSE_BUILD.klassisch.groups.find(g => g.id === "vorweg"));
  const p = p0, r1 = res(p);
  const swap = step(p, "v_carpaccio_vom_rind", 1), r2 = res(swap), fr = step(p, "v_salat_french_dressing", 1), r3 = res(fr);
  const more = step(step(step(step(fr, "x_pommes_frites", 1), "x_pommes_frites", 1), "x_pfefferrahm_sauce", 1), "x_beef_tatar", 1), r4 = res(more);
  const g = M.groups.find(gg => gg.id === "dazu"), o = g.options.find(x => x.id === "x_pommes_frites"), three = step(more, "x_pommes_frites", 1);
  const s1 = T.blockhouseOrderSteps(r1), s2 = T.blockhouseOrderSteps(r2), s4 = T.blockhouseOrderSteps(r4);
  return locked && r1.price === 31 && r1.items.some(x => x.ing === "baked_potato_mit_sour_cream") && r1.items.some(x => x.ing === "block_house_brot") && s1.find(x => x.l === "In the menu").v === "Baked Potato mit Sour Cream · BLOCK HOUSE Brot — eat everything, it's all counted" &&
    T.blockhouseSub(r1) === "Steak-Menü · salad, potato & bread · 0 extras" && T.blockhouseSub(r2) === "Steak-Menü · starter instead of salad, potato & bread · 0 extras" &&
    r2.price === 34 && r2.side.ing === "carpaccio_vom_rind" && !r2.items.some(x => x.ing === "block_house_salat") && s2.find(x => x.l === "Salat vorweg").v === "instead of the salad: Carpaccio vom Rind (+€3.00)" &&
    T.blockhouseSummary(r2) === "MR. RUMPSTEAK + Carpaccio vom Rind (instead of salad)" && r3.side.id === "v_salat_french_dressing" && r3.price === 31 && !swap.v_block_house_salat && !fr.v_block_house_salat &&
    Math.abs(r4.price - (31 + 2 * 4.5 + 2 + 12)) < 1e-9 && s4.find(x => x.l === "Zum Dazubestellen").v === "2× Pommes frites (2 × €4.50) · Pfefferrahm-Sauce (€2.00) · Beef Tatar (€12.00)" &&
    s4.find(x => x.l === "Salat vorweg").v === "BLOCK HOUSE Salat with French Dressing" &&
    T.blockhouseSummary(r4) === "MR. RUMPSTEAK + Salat (French Dressing) + 2× Pommes frites + Pfefferrahm-Sauce + Beef Tatar" && T.blockhouseSub(r4) === "Steak-Menü · salad, potato & bread · 4 extras" &&
    three.x_pommes_frites === 3 && T.compleatCanAdd(M, three, g, o) === false && step(three, "x_pommes_frites", 1).x_pommes_frites === 3 && JSON.stringify(r4.nutrition) === JSON.stringify(T.sumN(r4.items, 1)) &&
    Math.abs(r4.nutrition.kcal - (r3.nutrition.kcal + 2 * o.kcal + g.options.find(x => x.id === "x_pfefferrahm_sauce").kcal + g.options.find(x => x.id === "x_beef_tatar").kcal)) < 0.15;
})(), true);
check("Hauptgericht wechseln: Steak → Putenbrust (Klassische Küche): Zum Dazubestellen bleibt, Salat/Baked Potato/Brot des Steak-Menüs fallen weg; Salat auf Wunsch +3,00 € → Classic Block Burger: der Salat bleibt (jetzt 5,90 € à la carte) → Steak: Salat mit demselben Dressing + Baked Potato + Brot → anderes Steak: alles bleibt → Abwählen: à la carte (ohne die Teile des Steak-Menüs)", (() => {
  const M = T.BLOCKHOUSE_BUILD;
  let b = T.blockhouseBuildPick({ menu: "andere", picks: {} }, "steak", "s_filet_mignon");
  b = { menu: b.menu, picks: T.compleatPickStep(M.steak, T.compleatPickStep(M.steak, b.picks, "x_pommes_frites", 1), "x_beef_tatar", 1) };
  const k = T.blockhouseBuildPick(b, "klassisch", "d_putenbrust"), k2 = { menu: "klassisch", picks: T.compleatPickStep(M.klassisch, k.picks, "v_salat_italian_dressing", 1) }, rk = T.blockhouseBuildResult(k2, tDef, "macros", {});
  const a = T.blockhouseBuildPick(k2, "andere", "d_classic_block_burger"), ra = T.blockhouseBuildResult(a, tDef, "macros", {});
  const s1 = T.blockhouseBuildPick(a, "steak", "s_hereford_rib_eye"), s2 = T.blockhouseBuildPick(s1, "steak", "s_mrs_rumpsteak");
  const none = T.blockhouseBuildPick(s2, null, null), rn = T.blockhouseBuildResult(none, tDef, "macros", {});
  const ks = T.blockhouseOrderSteps(rk), as = T.blockhouseOrderSteps(ra), ns = T.blockhouseOrderSteps(rn);
  return k.menu === "klassisch" && JSON.stringify(k.picks) === '{"d_putenbrust":1,"x_pommes_frites":1,"x_beef_tatar":1}' &&
    rk.price === 37.5 && ks.find(x => x.l === "Salat vorweg").v === "on request: BLOCK HOUSE Salat with Italian Dressing (+€3.00)" && T.blockhouseSub(rk) === "Klassische Küche · salad +€3.00 · 2 extras" &&
    a.menu === "andere" && JSON.stringify(a.picks) === '{"d_classic_block_burger":1,"v_salat_italian_dressing":1,"x_pommes_frites":1,"x_beef_tatar":1}' &&
    Math.abs(ra.price - 40.4) < 1e-9 && as.find(x => x.l === "Salat vorweg").v === "BLOCK HOUSE Salat with Italian Dressing (€5.90)" && T.blockhouseSub(ra) === "American Bistro · salad €5.90 · 2 extras" &&
    s1.menu === "steak" && JSON.stringify(s1.picks) === '{"s_hereford_rib_eye":1,"v_salat_italian_dressing":1,"m_baked_potato_mit_sour_cream":1,"m_block_house_brot":1,"x_pommes_frites":1,"x_beef_tatar":1}' &&
    JSON.stringify(s2.picks) === JSON.stringify(Object.assign({ s_mrs_rumpsteak: 1 }, Object.fromEntries(Object.entries(s1.picks).slice(1)))) &&
    none.menu === "andere" && JSON.stringify(none.picks) === '{"x_pommes_frites":1,"x_beef_tatar":1}' && !T.blockhouseMain(rn) &&
    ns.map(x => x.l).join("|") === "À la carte" && ns[0].v === "Pommes frites (€4.50) · Beef Tatar (€12.00)" && T.blockhouseSub(rn) === "à la carte · 2 extras" && rn.price === 16.5 &&
    T.blockhouseBuildMain("steak", s2.picks).ing === "mrs_rumpsteak" && T.blockhouseBuildMain("andere", none.picks) === null;
})(), true);
check("Ohne Hauptgericht: BLOCK HOUSE Salat à la carte (5,90 €) + Bull Soup = 12,60 € → Order Guide „Salat“, „À la carte“ und der Hinweis zum Brot der Suppe", (() => {
  const M = T.BLOCKHOUSE_BUILD.andere, p = T.compleatPickStep(M, T.compleatPickStep(M, {}, "v_block_house_salat", 1), "x_bull_soup", 1);
  const r = T.blockhouseBuildResult({ menu: "andere", picks: p }, tDef, "macros", {}), st = T.blockhouseOrderSteps(r);
  return r.price === 12.6 && st.map(x => x.l).join("|") === "Salat|À la carte|Note" && st[0].v === "BLOCK HOUSE Salat without dressing (€5.90)" && st[1].v === "Bull Soup (€6.70)" &&
    /Bull Soup: served with BLOCK HOUSE Brot/.test(st[2].v) && T.blockhouseSummary(r) === "Salat + Bull Soup" && T.blockhouseSub(r) === "à la carte · salad €5.90 · 1 extra";
})(), true);
check("Speichern und Laden (fra_blockhouse_build): Menü + Auswahl, nicht der Modus; beim Laden bereinigt — unbekannte Optionen raus, Mengen auf die Grenzen (Pommes 9 → 3, zweites Vorgericht weg), ein Steak-Menü bekommt Baked Potato, Brot und Salat zurück (blockhouseBuildFix), ein Steak-Menü ohne gültiges Steak (s_huftsteak gibt es dort nicht — das Huftsteak ist ein Gericht der Klassischen Küche) → à la carte, unbekanntes Menü → à la carte", (() => {
  const before = lsStore.has("fra_blockhouse_build") ? lsStore.get("fra_blockhouse_build") : null;
  let st = { extra: { maxExtras: 2, build: false, bmenu: "andere", picks: {} }, sel: { key: "x" } };
  const ctx = { update: fn => { st = Object.assign({}, st, fn(st)); } };
  const b = T.blockhouseBuildPick({ menu: "andere", picks: {} }, "steak", "s_filet_mignon");
  T.blockhouseBuildSet(ctx, { build: true, bmenu: b.menu, picks: b.picks });
  const saved = JSON.parse(lsStore.get("fra_blockhouse_build")), l1 = T.blockhouseBuildLoad();
  lsStore.set("fra_blockhouse_build", JSON.stringify({ menu: "steak", picks: { s_filet_mignon: 1, x_pommes_frites: 9, x_gibts_nicht: 1, v_block_house_salat: 1, v_beef_tatar: 1 } }));
  const l2 = T.blockhouseBuildLoad();
  lsStore.set("fra_blockhouse_build", JSON.stringify({ menu: "steak", picks: { s_huftsteak: 1, v_block_house_salat: 1, m_block_house_brot: 1, x_coleslaw: 2 } }));
  const l3 = T.blockhouseBuildLoad();
  lsStore.set("fra_blockhouse_build", JSON.stringify({ menu: "quatsch", picks: { x_coleslaw: 1 } }));
  const l4 = T.blockhouseBuildLoad();
  if (before == null) lsStore.delete("fra_blockhouse_build"); else lsStore.set("fra_blockhouse_build", before);
  return st.extra.build === true && st.sel === null && JSON.stringify(saved) === JSON.stringify({ menu: "steak", picks: b.picks }) && T.LS.blockhouseBuild === "blockhouse_build" &&
    l1.bmenu === "steak" && JSON.stringify(l1.picks) === JSON.stringify(b.picks) && JSON.stringify(l2.picks) === '{"s_filet_mignon":1,"v_block_house_salat":1,"m_baked_potato_mit_sour_cream":1,"m_block_house_brot":1,"x_pommes_frites":3}' &&
    JSON.stringify(T.blockhouseBuildFix({ menu: "steak", picks: { s_mr_rumpsteak: 1, v_salat_french_dressing: 1, x_coleslaw: 1 } }).picks) === '{"s_mr_rumpsteak":1,"v_salat_french_dressing":1,"m_baked_potato_mit_sour_cream":1,"m_block_house_brot":1,"x_coleslaw":1}' &&
    JSON.stringify(T.blockhouseBuildFix({ menu: "steak", picks: { s_mr_rumpsteak: 1 } }).picks) === '{"s_mr_rumpsteak":1,"v_block_house_salat":1,"m_baked_potato_mit_sour_cream":1,"m_block_house_brot":1}' &&
    l3.bmenu === "andere" && JSON.stringify(l3.picks) === '{"x_coleslaw":2}' && l4.bmenu === "andere" && JSON.stringify(l4.picks) === '{"x_coleslaw":1}';
})(), true);
check("Baukasten und Config-Karte (gerendert): Umschalter „🎯 Suggest orders“ | „🛠 Build my order“, im Baukasten statt der Chips sein Hinweis; Hauptgericht nach Kategorien (nach dem Wählen zugeklappt), Hinweis „Werte ohne Beilagen“ beim Steak, Gruppen des Steak-Menüs (gesetzte offen), „Your order“ mit MacroBars, Kopier-Text, Aufschlüsselung ohne ★ und Order Guide; ohne Auswahl „Nothing picked yet“", (() => {
  global.__h = (type, props, ...children) => ({ type, props: props || {}, children });
  const texts = n => { const out = []; const walk = x => { if (x == null || x === false || x === true) return; if (Array.isArray(x)) return x.forEach(walk); if (typeof x !== "object") return out.push(String(x)); if (x.props && x.props.label != null) out.push("[" + x.props.label + (x.props.active ? "*" : "") + "]"); walk(x.children); }; walk(n); return out.join(" "); };
  const find = (n, type) => { let hit = null; const walk = x => { if (hit || x == null || typeof x !== "object") return; if (Array.isArray(x)) return x.forEach(walk); if (x.type === type) { hit = x; return; } walk(x.children); }; walk(n); return hit; };
  const b = T.blockhouseBuildPick({ menu: "andere", picks: {} }, "steak", "s_american_tenderloin");
  const ctx = { R: BH, st: bhSt(null, null, { build: true, bmenu: b.menu, picks: b.picks }), tg: { carbs: 85, protein: 65, fat: 20, kcal: 780 }, targets: tDef, mode: "macros", prefs: {}, inc: new Set(["american_tenderloin"]), ex: new Set(), update: () => {} };
  const tree = T.blockhouseBuilder(ctx, BH), ui = texts(tree), cfg = texts(T.blockhouseConfigCard(ctx)), cfg0 = texts(T.blockhouseConfigCard({ R: BH, st: stBH, update: () => {} }));
  const empty = texts(T.blockhouseBuilder(Object.assign({}, ctx, { st: bhSt(null, null, { build: true, bmenu: "andere", picks: {} }) }), BH));
  const og = find(tree, T.OrderGuide), cn = find(tree, T.CopyNutrition), mb = find(tree, T.MacroBars), res = T.blockhouseBuildResult(b, tDef, "macros", {});
  global.__h = null;
  return /Build my order · Steak-Menü · 4 picked/.test(ui) && /▸ Main dish/.test(ui) && /AMERICAN TENDERLOIN/.test(ui) && /for the steak alone \(220 g raw, without sides/.test(ui) &&
    /▾ Salat vorweg/.test(ui) && /▾ Im Steak-Menü/.test(ui) && /▸ Zum Dazubestellen/.test(ui) && /19 options · up to 3 each/.test(ui) && /Your order/.test(ui) && /Kräuterbutter/.test(ui) && !/★/.test(ui) &&
    /always one — swap it/.test(ui) && /always in the menu/.test(ui) && (ui.match(/✓ in the menu/g) || []).length === 2 && /always count/.test(ui) && !/leave one out/.test(ui + cfg) && /always part of it/.test(cfg) &&
    !!og && og.props.platform === "Restaurant" && JSON.stringify(og.props.steps) === JSON.stringify(T.blockhouseOrderSteps(res)) && !!cn && JSON.stringify(cn.props.n) === JSON.stringify(res.nutrition) && !!mb &&
    /🎯 Suggest orders/.test(cfg) && /🛠 Build my order/.test(cfg) && /Pick your order item by item/.test(cfg) && !/\[Steak-Menüs/.test(cfg) && /\[Steak-Menüs\*\]/.test(cfg0) && /🎯 Suggest orders/.test(cfg0) &&
    /▾ Main dish/.test(empty) && /Steak-Menüs/.test(empty) && /Vegetarische Küche/.test(empty) && /Nothing picked yet/.test(empty) && /Build my order · à la carte/.test(empty) && /▸ Salat vorweg \(€5\.90\)/.test(empty) &&
    /steak only, 230 g · 395 kcal/.test(empty) && /Classic Block Burger mit gebratenem Pfannengemüse/.test(empty);
})(), true);
check("Laufzeit: Standard, Kalorien-Modus und schwere Einstellung (alle Schalter aus, 4 Extras, hohe Ziele) im Zeitbudget (kein approx)", (() => {
  const a = runBH(tgt(120, 160, 60), bhSt({ noDressing: false, noSauces: false }, null, { maxExtras: 4 })), b = runBH(kcalT(1200), bhSt({ noDressing: false, noSauces: false }, null, { maxExtras: 4 }), [], [], "calories", { hp: true });
  return !rBH.approx && !a.approx && !b.approx && a.length > 0 && b.length > 0;
})(), true);

// ── EDEKA Graf (In-Store): Supermarkt-Tab mit Build order + Track basket ──
sect("EDEKA Graf (In-Store, Supermarkt)");
const ED = T.RESTO_BY_KEY.edeka, EDD = T.EDEKA;
const rawED = U.readJSON(__dirname + "/data/edeka-raw.json");
const updED = require("./edeka-update.js");
const EHD = T.EATHAPPY, rawEH = U.readJSON(__dirname + "/data/eathappy-raw.json");   // Eat Happy: eigener Datensatz, Block und Tab seit 22.12.2026
const ehId = name => U.slugId("Eat Happy " + name);
const edItem = id => T.EDEKA_ALL.items.find(x => x.id === id);
const edRaw = name => rawED.items.find(x => x.name === name) || rawED.items.find(x => x.idName === name);   // auch über den ursprünglichen Namen (RENAMED)
check("Registry: Edeka Graf (In-Store) — eigener Supermarkt-Tab (byo), accurate, nicht in All/Accurate, Einkaufsliste statt Order Guide, Schalter „No frozen food“ AN, „Include PrepMyMeal“ AUS, „No tuna“ AN, „No fish“ AUS, „Rice + protein + tins“ AUS",
  !!ED && ED.kind === "byo" && ED.platform === "In-Store" && ED.accurate === true && ED.skipAll === true && ED.guideLabel === "🛒 Shopping list (EDEKA Graf)" &&
  ED.switches.map(x => x.id + ":" + x.def).join() === "noFrozen:true,prepMyMeal:false,noTuna:true,noFish:false,riceBowl:false" && typeof ED.hideResults === "function" && typeof ED.renderExtra === "function" && typeof ED.initState === "function", true);
check("EDEKA-Block = edeka-update.js(data/edeka-raw.json) (Block aktuell)", (() => {
  const d = updED.buildData(rawED);
  return JSON.stringify(d.cats) === JSON.stringify(EDD.cats) && JSON.stringify(d.items) === JSON.stringify(EDD.items);
})(), true);
// Fertige Reis-Mischungen (User 13.10.2026): alle verzehrfertigen Mischungs-Beutel der Shop-Kategorien „Reis“ und „Fertiggerichte“
const RICE_NEW = ["Ben's Original Express Linsen Curry Bowl-Reis 220 g", "Ben's Original Express Spicy Curry Bowl-Reis 220 g", "Ben's Original Express Griechisch Djuvec Reis 220 g",
  "Ben's Original Mexikanisch 220 g", "Ben's Original Express Mexikanisch scharf 220 g", "Ben's Original Express nach Art Risi Bisi 220 g", "Ben's Original Express nach Art gebratener Reis 220 g",
  "Ben's Original Express bunter Paprika-Reis 220 g", "Ben's Original Express Curryreis 220 g", "Ben's Original Express Langkorn & Wildreis 220 g", "Ben's Original Express Basmati & Jasminreis 220 g",
  "reis-fit Express Burrito-Bowl-Reis 250 g", "reis-fit Expres Mediterran-Reis 250 g", "reis-fit Express griechischer Reis nach Djuvec-Art 250 g",
  "GUT&GÜNSTIG Expressreis Djuvec 250 g", "GUT&GÜNSTIG Expressreis Asia 250 g", "Tilda Pure Basmatireis gedämpft mit Kokosnuss Chili und Zitronengras 250 g"];
check("Fertige Reis-Mischungen (User 13.10.2026): 17 neue Beutel in „Carbs & bases“ (11× Ben's Original 220 g, 3× reis-fit, 2× GUT&GÜNSTIG, 1× Tilda je 250 g) hinter den 6 bisherigen — ganze Packung, Werte je 100 g = Produktseite, Preis und Link vom Markt", (() => {
  const carbs = EDD.items.filter(x => x.cat === "carbs"), neu = RICE_NEW.map(n => edItem(U.slugId(n)));
  return carbs.length === 30 && carbs.slice(6, 23).map(x => x.id).join("|") === RICE_NEW.map(n => U.slugId(n)).join("|") &&
    neu.every((x, i) => { const r = edRaw(RICE_NEW[i]); return !!x && !!r && x.cat === "carbs" && x.g === x.pack && x.g === (/^Ben's/.test(x.name) ? 220 : 250) && !x.drained && x.price > 0 && x.price === r.price &&
      /^https:\/\/graf-ffm\.edeka\.shop\/Nahrungsmittel-EDEKA\/Fertiggerichte-Beilagen\/(Reis|Fertiggerichte)\//.test(x.url) && /je\s*100\s*g/.test(r.basis) && !r.noData && !r.valuesFrom &&
      U.KEYS.every(k => x.p100[k] === U.round(r.per100[k] || 0, 2)) && x.p100.kcal >= 135 && x.p100.kcal <= 185 && !x.frozen && !x.fish && !x.tuna && !x.eathappy && !x.ref; }) &&
    neu.filter(x => x.brand === "Ben's Original").length === 11 && neu.filter(x => x.brand === "reis-fit").length === 3 && neu.filter(x => x.brand === "GUT&GÜNSTIG" || x.brand === "G&G").length === 2 && neu.filter(x => x.brand === "Tilda").length === 1;
})(), true);
check("Reis-Mischungen, Beispiele je ganzer Packung: Linsen Curry Bowl-Reis 220 g = 367,4 kcal / 9,2 g E / 61,6 g KH / 8,1 g F · reis-fit Burrito-Bowl 250 g = 347,5 / 7 / 60 / 8 · GUT&GÜNSTIG Asia 250 g = 410 kcal (Ballaststoffe nicht angegeben → 0) · Tilda Kokosnuss 250 g = 380 kcal / 15 g F", (() => {
  const s = n => { const x = edItem(U.slugId(n)); return T.edekaScale(x, x.g); };
  const li = s(RICE_NEW[0]), bu = s("reis-fit Express Burrito-Bowl-Reis 250 g"), as = s("GUT&GÜNSTIG Expressreis Asia 250 g"), ti = s(RICE_NEW[16]);
  return Math.abs(li.kcal - 367.4) < 0.05 && Math.abs(li.protein - 9.24) < 0.05 && Math.abs(li.carbs - 61.6) < 0.05 && Math.abs(li.fat - 8.14) < 0.05 &&
    Math.abs(bu.kcal - 347.5) < 0.05 && Math.abs(bu.protein - 7) < 0.05 && Math.abs(bu.carbs - 60) < 0.05 && Math.abs(bu.fat - 8) < 0.05 &&
    Math.abs(as.kcal - 410) < 0.05 && as.fibre === 0 && ["GUT&GÜNSTIG Expressreis Asia 250 g", "GUT&GÜNSTIG Expressreis Djuvec 250 g"].every(n => rawED._meta.noFibre.includes(edRaw(n).name)) &&
    Math.abs(ti.kcal - 380) < 0.05 && Math.abs(ti.fat - 15) < 0.05;
})(), true);
check("Reis-Mischungen: Werte stimmig (kcal ↔ Makros), kein Schalentier; Koriander laut Zutaten nur in „Mexikanisch scharf“ und „Curryreis“ (dem User genannt)", (() => {
  const raws = RICE_NEW.map(edRaw);
  return raws.every(r => U.checkItem({ ...r.per100, fibre: r.per100.fibre || 0 }).length === 0 && !r.shellfish && !!r.ingredients && /Zimmertemperatur|Raumtemperatur|trocken|Kühlschrank/i.test(r.storage || "")) &&
    raws.filter(r => r.herbs).map(r => r.name).join("|") === "Ben's Original Express Mexikanisch scharf 220 g|Ben's Original Express Curryreis 220 g" &&
    rawED._meta.coriander.filter(x => /Ben's Original/.test(x)).length === 2 &&
    rawED._meta.decisions.some(d => /^User 13[.]10[.]2026: fertige Reis-Mischungen/.test(d));
})(), true);
// Express-Reis (User 26.10.2026: „alle Ben's und weitere Express-Reis und Express-Reis/Bohnen-Mischungen, die noch nicht eingebaut sind —
// keine Kochbeutel und nichts, was noch Zubereitung braucht“): die noch fehlenden verzehrfertigen Beutel der Shop-Kategorie „Reis“.
// Die drei 250-g-Beutel von Ben's Original (Express Langkornreis, nach Art Risi Bisi, Reis Mexikanisch) sind seit 29.10.2026 wieder raus
// (User: im Markt gibt es von Ben's Original nur die 220-g-Beutel)
const RICE_EXPRESS = ["Ben's Original Express Natur-Reis Vollkorn 220 g", "Ben's Original Express Langkornreis 220 g", "Ben's Original Express Jasminreis 220 g",
  "Ben's Original Sticky Bowl-Reis 220 g", "reis-fit Express Parboiled-Reis 250 g", "GUT&GÜNSTIG Expressreis Basmati 250 g", "Tilda Pure Basmatireis gedämpft 250 g"];
check("Express-Reis (User 26.10.2026): 7 Beutel in „Carbs & bases“ hinter den Reis-Mischungen (Ben's Original 4× 220 g, reis-fit, GUT&GÜNSTIG, Tilda je 250 g; die drei 250-g-Beutel von Ben's Original seit 29.10.2026 wieder raus) — ganze Packung, Werte je 100 g = Produktseite, Preis und Link vom Markt, verzehrfertig (Mikrowelle/Pfanne)", (() => {
  const carbs = EDD.items.filter(x => x.cat === "carbs"), neu = RICE_EXPRESS.map(n => edItem(U.slugId(n)));
  return carbs.length === 30 && carbs.slice(23).map(x => x.name).join("|") === RICE_EXPRESS.join("|") &&
    neu.every((x, i) => { const r = edRaw(RICE_EXPRESS[i]); return !!x && !!r && x.cat === "carbs" && x.g === x.pack && x.g === Number(RICE_EXPRESS[i].match(/(\d+) g$/)[1]) && !x.drained &&
      (x.unavailable ? x.price > 0 : x.price > 0 && x.price === r.price) &&
      /^https:\/\/graf-ffm\.edeka\.shop\/Nahrungsmittel-EDEKA\/Fertiggerichte-Beilagen\/Reis\//.test(x.url) && /je\s*100\s*g/.test(r.basis) && !r.noData && !r.valuesFrom &&
      U.KEYS.every(k => x.p100[k] === U.round(r.per100[k] || 0, 2)) && x.p100.kcal >= 130 && x.p100.kcal <= 185 && !x.frozen && !x.fish && !x.tuna && !x.eathappy && !x.ref &&
      /vorgegart|dampfgegart|gedämpft|vorgekocht/i.test((r.legal || "") + " " + (r.ingredients || "")); }) &&
    neu.filter(x => x.brand === "Ben's Original").length === 4 && neu.filter(x => x.brand === "reis-fit").length === 1 && neu.filter(x => x.brand === "GUT&GÜNSTIG").length === 1 && neu.filter(x => x.brand === "Tilda").length === 1;
})(), true);
check("Express-Reis, Beispiele je ganzer Packung: Natur-Reis Vollkorn 220 g = 358,6 kcal / 8,1 g E / 68,2 g KH / 5,5 g F / 4,2 g Ballaststoffe · Langkornreis 220 g = 294,8 kcal · GUT&GÜNSTIG Basmati 250 g = 375 kcal (Ballaststoffe nicht angegeben → 0) · Tilda Pure Basmati 250 g = 355 kcal / 4,25 g F · reis-fit Parboiled 250 g = 352,5 kcal", (() => {
  const s = n => { const x = edItem(U.slugId(n)); return T.edekaScale(x, x.g); };
  const na = s(RICE_EXPRESS[0]), la = s(RICE_EXPRESS[1]), gg = s(RICE_EXPRESS[5]), ti = s(RICE_EXPRESS[6]), rf = s(RICE_EXPRESS[4]);
  return Math.abs(na.kcal - 358.6) < 0.05 && Math.abs(na.protein - 8.14) < 0.05 && Math.abs(na.carbs - 68.2) < 0.05 && Math.abs(na.fat - 5.5) < 0.05 && Math.abs(na.fibre - 4.18) < 0.05 &&
    Math.abs(la.kcal - 294.8) < 0.05 && Math.abs(gg.kcal - 375) < 0.05 && gg.fibre === 0 && rawED._meta.noFibre.includes(RICE_EXPRESS[5]) &&
    Math.abs(ti.kcal - 355) < 0.05 && Math.abs(ti.fat - 4.25) < 0.05 && Math.abs(rf.kcal - 352.5) < 0.05;
})(), true);
check("Express-Reis: Werte stimmig (kcal ↔ Makros), kein Schalentier, weder Koriander noch Minze, Lagerung bei Zimmertemperatur; nicht im Tracker: Kochbeutel, reis-fit 8 Minuten, Ebly, Ben's Original Express Basmatireis 250 g (führt der Shop nicht mehr)", (() => {
  const raws = RICE_EXPRESS.map(edRaw);
  return raws.every(r => U.checkItem({ ...r.per100, fibre: r.per100.fibre || 0 }).length === 0 && !r.shellfish && !r.herbs && !!r.ingredients && /Zimmertemperatur|Raumtemperatur/i.test(r.storage || "")) &&
    !EDD.items.some(x => /Kochbeutel|8 Minuten|Ebly|Express Basmatireis 250 g/.test(x.name)) &&
    rawED._meta.decisions.some(d => /^User 26[.]10[.]2026: Express-Reis/.test(d));
})(), true);
check("Ben's Original nur als 220-g-Beutel (User 29.10.2026: „im Edeka gibt es nur die 220-g-Versionen — nur auf Marke Ben's bezogen“): Express Langkornreis, Express nach Art Risi Bisi und Express Reis Mexikanisch 250 g sind raus (dieselben Sorten gibt es als 220-g-Beutel), alle 18 Ben's-Original-Beutel im Tracker haben 220 g, die 250-g-Beutel von reis-fit, GUT&GÜNSTIG und Tilda bleiben; der Crawl führt die drei Produktseiten nicht mehr", (() => {
  const src = fs.readFileSync(__dirname + "/edeka-crawl.js", "utf8"), bens = EDD.items.filter(x => x.brand === "Ben's Original");
  const gone = ["Ben's Original Express Langkornreis 250 g", "Ben's Original Express nach Art Risi Bisi 250 g", "Ben's Original Express Reis Mexikanisch 250 g"];
  const has250 = b => EDD.items.some(x => x.cat === "carbs" && x.brand === b && x.pack === 250);
  return bens.length === 18 && bens.every(x => x.cat === "carbs" && x.pack === 220 && / 220 g$/.test(x.name)) &&
    gone.every(n => !edItem(U.slugId(n)) && !edRaw(n)) &&
    ["Ben's Original Express Langkornreis 220 g", "Ben's Original Express nach Art Risi Bisi 220 g", "Ben's Original Mexikanisch 220 g"].every(n => !!edItem(U.slugId(n))) &&
    ["reis-fit", "GUT&GÜNSTIG", "Tilda"].every(has250) &&
    !/\["carbs", "[^"]*Ben-s-Original[^"]*-250-g\.html"\]/.test(src) &&
    rawED._meta.decisions.some(d => /^User 29[.]10[.]2026: /.test(d) && /Ben's Original/.test(d) && /220-g/.test(d));
})(), true);
// Proteinriegel (User 30.10.2026): alle ESN-, Barebells- und Premier-Protein-Riegel des Marktes in der neuen Kategorie „Protein bars“
const BARS = ["ESN Designer Bar Almond Coconut 45 g", "ESN Designer Bar Dark Chocolate Raspberry 45 g", "ESN Designer Bar Fudge Brownie 45 g",
  "ESN Designer Bar Hazelnut Nougat 45 g", "ESN Designer Bar Peanut Caramel 45 g", "ESN Designer Protein Bar Cinnamon Cereal Flavor 45 g",
  "ESN Designer Protein Bar Dark Chocolate Salted Almond Flavor 45 g", "ESN Designer Protein Bar Dark Cookie White Choc Flavor 45 g",
  "ESN Designer Protein Bar White Chocolate Pistachio Flavor 45 g",
  "Barebells Protein Bar Cookies&Cream 55 g", "Barebells Protein Bar Peanut Butter 55 g", "Barebells Protein Bar Salty Caramel Crunch 55 g",
  "Barebells Proteinriegel Caramel Choco 55 g", "Barebells Proteinriegel Soft Lemon Cheesecake 55 g", "Barebells Soft Proteinriegel Salted Peanut Caramel 55 g",
  "Premier Protein Chocolate Brownie Karamell Bar 50 g", "Premier Protein Chocolate Caramel Proteinriegel 40 g", "Premier Protein Chocolate Peanut Butter Energieriegel 50 g",
  "Premier Protein Deluxe White Chocolate Vanille Energieriegel 50 g", "Premier Protein Double Chocolate Cookie Proteinriegel 40 g"];
check("Proteinriegel (User 30.10.2026: „alle ESN, Barebells und Premier Protein Proteinriegel, die bei Edeka Graf zu kaufen sind, als eigene Kategorie“): neue Kategorie „Protein bars“ direkt hinter „Protein puddings & desserts“ mit 20 Riegeln — 9 ESN Designer Bar à 45 g, 6 Barebells à 55 g, 5 Premier Protein à 40 bzw. 50 g; je Riegel die ganze Packung, Werte je 100 g = Produktseite, Preis und Link vom Markt", (() => {
  const ids = EDD.cats.map(c => c.id), cat = EDD.cats.find(c => c.id === "bars"), bars = EDD.items.filter(x => x.cat === "bars");
  return !!cat && cat.name === "Protein bars" && cat.on === true && ids.indexOf("bars") === ids.indexOf("desserts") + 1 &&
    bars.map(x => x.name).join("|") === BARS.join("|") &&
    bars.filter(x => x.brand === "ESN").length === 9 && bars.filter(x => x.brand === "Barebells").length === 6 && bars.filter(x => x.brand === "Premier Protein").length === 5 &&
    ["ESN", "Barebells", "Premier Protein"].every(b => EDD.items.filter(x => x.brand === b).every(x => x.cat === "bars")) &&
    bars.every(x => { const r = edRaw(x.name); return !!r && x.g === x.pack && x.g === Number(x.name.match(/(\d+) g$/)[1]) && !x.drained &&
      (x.unavailable ? x.price > 0 : x.price > 0 && x.price === r.price) &&
      /^https:\/\/graf-ffm\.edeka\.shop\/Suesswaren-Gebaeck-EDEKA\/Kuchen-Kekse\/Cerealienriegel\//.test(x.url) && /je\s*100\s*g/.test(r.basis) && !r.noData && !r.valuesFrom &&
      U.KEYS.every(k => x.p100[k] === U.round(r.per100[k] || 0, 2)) && x.p100.protein >= 28 &&
      !x.frozen && !x.fish && !x.tuna && !x.eathappy && !x.variable && !x.ref && !r.shellfish && !r.herbs && !!r.ingredients; });
})(), true);
check("Proteinriegel, Beispiele je Riegel: Barebells Cookies&Cream 55 g = 194,2 kcal / 19,8 g E / 17,1 g KH / 6,6 g F · ESN Designer Bar Fudge Brownie 45 g = 185,4 kcal / 14 g E / 14 g KH / 9,5 g F · Premier Protein Chocolate Caramel 40 g = 134,8 kcal / 20 g E / 10,4 g KH / 2,9 g F (Ballaststoffe nicht angegeben → 0) · am meisten Eiweiß je Riegel: Premier Protein Chocolate Brownie Karamell Bar 50 g mit 20,5 g", (() => {
  const s = n => { const x = edItem(U.slugId(n)); return T.edekaScale(x, x.g); };
  const bb = s("Barebells Protein Bar Cookies&Cream 55 g"), esn = s("ESN Designer Bar Fudge Brownie 45 g"), pp = s("Premier Protein Chocolate Caramel Proteinriegel 40 g");
  const best = EDD.items.filter(x => x.cat === "bars").map(x => T.edekaScale(x, x.g)).sort((a, b) => b.protein - a.protein)[0];
  return bb.kcal === 194.2 && bb.protein === 19.8 && bb.carbs === 17.1 && bb.fat === 6.6 && bb.name === "Barebells Protein Bar Cookies&Cream 55 g" &&
    esn.kcal === 185.4 && esn.protein === 14 && esn.carbs === 14 && esn.fat === 9.5 &&
    pp.kcal === 134.8 && pp.protein === 20 && pp.carbs === 10.4 && pp.fat === 2.9 && pp.fibre === 0 && rawED._meta.noFibre.includes("Premier Protein Chocolate Caramel Proteinriegel 40 g") &&
    best.name === "Premier Protein Chocolate Brownie Karamell Bar 50 g" && best.protein === 20.5;
})(), true);
check("Proteinriegel, Plausibilität mit Polyolen (LMIV: Maltit, Glycerin & Co. zählen 2,4 statt 4 kcal/g): die 5 Premier-Protein-Riegel nennen ihre Polyole („davon mehrwertige Alkohole“, 24–26 g je 100 g) und sind damit stimmig — der Deluxe-Riegel fiele ohne sie auf; ESN Peanut Caramel, ESN Dark Cookie White Choc und Barebells Peanut Butter nennen keine Menge → Auffälligkeit mit Erklärung, Werte unverändert; alle 20 enthalten laut Zutaten Polyole", (() => {
  const bars = BARS.map(edRaw), pp = bars.filter(r => /^Premier Protein /.test(r.name));
  const flagged = ["Barebells Protein Bar Peanut Butter 55 g", "ESN Designer Bar Peanut Caramel 45 g", "ESN Designer Protein Bar Dark Cookie White Choc Flavor 45 g"];
  const an = rawED._meta.anomalies.filter(a => BARS.includes(a.name));
  return pp.length === 5 && pp.every(r => r.polyols >= 24 && r.polyols <= 26 && rawED._meta.polyols[r.name] === r.polyols && U.checkItem({ ...r.per100, polyols: r.polyols }).length === 0) &&
    U.checkItem({ ...pp.find(r => /Deluxe/.test(r.name)).per100 }).length === 1 &&
    bars.filter(r => r.polyols == null).length === 15 && Object.keys(rawED._meta.polyols).length === 5 &&
    an.map(a => a.name).sort().join("|") === flagged.join("|") &&
    an.every(a => /^kcal \d+ ≠ 4·C\+4·P\+9·F = \d+$/.test(a.issues[0]) && a.issues.length === 1 && /^enthält laut Zutaten Polyole \(maltit/.test(a.note) && /LMIV/.test(a.note) && /unverändert übernommen/.test(a.note)) &&
    bars.every(r => /maltit/i.test(r.ingredients) && /Süßungsmittel/.test(r.legal || ""));
})(), true);
check("Proteinriegel: nicht im Tracker die ESN All-in-One Men/Women (Kapseln) und Riegel anderer Marken (More Nutrition, Maxbalance, Seitenbacher …); der Crawl führt die 20 Produktseiten unter „bars“; die Entscheidung steht in _meta", (() => {
  const src = fs.readFileSync(__dirname + "/edeka-crawl.js", "utf8");
  return !EDD.items.some(x => /All-in-One|More Nutrition|Maxbalance|Seitenbacher|Grenade|All Stars|KoRo|PowerBar|Multipower|CORNY|Mars Protein/.test(x.name)) &&
    (src.match(/\["bars", "\/Suesswaren-Gebaeck-EDEKA\/Kuchen-Kekse\/Cerealienriegel\/[^"]+\.html"\]/g) || []).length === 20 &&
    rawED._meta.decisions.some(d => /^User 30[.]10[.]2026: /.test(d) && /Protein bars/.test(d) && /ESN All-in-One/.test(d));
})(), true);
check("Proteinriegel in Suche, Listen und „✨ Ask Claude“: Suche „barebells“ findet die 6 Barebells, „Must include“/„Exclude items“ führen alle 20, Claudes Katalog nennt sie mit Kategorie „bars“", (() => {
  const cat = T.edekaAiCatalog().split("\n"), bars = EDD.items.filter(x => x.cat === "bars");
  const line = n => cat[T.EDEKA_ALL.items.findIndex(x => x.name === n)];
  return T.edekaSearch("barebells", 30).length === 6 && T.edekaSearch("barebells", 30).every(x => x.cat === "bars") && T.edekaSearch("esn designer", 30).length === 9 &&
    bars.every(x => T.includablesFor(ED).some(y => y.id === x.id) && T.excludablesFor(ED).some(y => y.id === x.id)) &&
    line("ESN Designer Bar Fudge Brownie 45 g").includes("| bars | 45 g | 185 kcal · P 14 · C 14 · F 9.5") &&
    JSON.stringify(T.edekaAiSchema()).includes("\"bars\"");
})(), true);
// Bohnen-Konserven (User 19.10.2026): alle Dosen mit gegarten Bohnen der Shop-Kategorie „Gemüsekonserven“ — in Wasser [Name, Packung, abgetropft], in Soße [Name, Packung]
const BEANS_WATER = [["EDEKA Bio Kidney Bohnen 400 g", 400, 265], ["EDEKA Herzstücke Kidneybohnen 400 g", 400, 265], ["Alnatura Bio Kidney Bohnen 360 g", 360, 240],
  ["Bonduelle Kidney Bohnen 200 g", 200, 125]];
const BEANS_SAUCE = [["EDEKA Herzstücke Chili-Bohnen 400 g", 400], ["EDEKA Bio Baked Beans 350g", 350], ["Alnatura Bio Baked Beans 360 g", 360],
  ["Rapunzel Bio Gigantes Riesenbohnen in Tomatensauce 230 g", 230], ["Bazar Weisse Bohnen Mediterraner Art 300 g", 300]];
// auf Wunsch wieder raus (User 19.10.2026, später): die 800-g-Dosen und Baked Beans mit mehr als 4 g Zucker je 100 g
const BEANS_REMOVED = ["EDEKA Herzstücke Kidneybohnen 800 g", "Bonduelle Kidney Bohnen 800 g", "GUT&GÜNSTIG Weiße Bohnen 800g",
  "EDEKA Herzstücke Baked Beans mit Ahornsirup 400 g", "Rapunzel Bio Baked Beans weiße Bohnen in Tomatensauce 400 g", "HEINZ Baked Beanz 415 g"];
// Bowl-Zutaten aus Dose und Glas (User 19.10.2026: „ähnliche Dosengemüse oder Hülsenfrüchte, die man gut zur Bowl mit Reis und Huhn hineinschmeißen kann“)
const BOWL_PULSES = ["Alnatura Bio Kichererbsen 330 g", "EDEKA Bio Kichererbsen 350 g", "EDEKA Herzstücke Kichererbsen 300 g", "EDEKA Herzstücke Kichererbsen 400 g", "GUT&GÜNSTIG Kichererbsen 400 g",
  "Bonduelle Linsen 400 g", "EDEKA Bio Braune Linsen 400 g", "EDEKA Herzstücke Braune Linsen 400 g"];
const BOWL_VEG = ["Bonduelle Goldmais 150 g", "Bonduelle Goldmais 300 g", "Bonduelle Bio Goldmais 300 g", "Bonduelle Goldmais Junge Ernte 300 g", "EDEKA Herzstücke Supersweet Mais 150 g",
  "EDEKA Herzstücke Supersweet Mais 330 g", "GUT&GÜNSTIG Sonnenmais 330 g", "Alnatura Bio Mais 340 g", "Bonduelle Goldmais Mexiko Mix 300 g", "EDEKA Herzstücke Mexiko Mix 300g",
  "Bonduelle Goldmais Texas Mix 300 g", "EDEKA Herzstücke Junge Erbsen 330 g", "EDEKA Bio Erbsen 340 g", "GUT&GÜNSTIG Junge Erbsen sehr fein 400 g", "EDEKA Bio Erbsen mit Möhren 340 g",
  "GUT&GÜNSTIG Junge Erbsen mit Möhrchen sehr fein 400 g", "Bonduelle Edamame 155 g", "Bonduelle Grüne Bohnen feine Auslese 400 g", "EDEKA Herzstücke Brechbohnen sehr fein 530 g",
  "Diamond Bambusstreifen 330 g", "Diamond Mungobohnenkeimlinge fein 330 g", "Diamond China Gemüse 330 g", "EDEKA Herzstücke Artischockenherzen 400 g",
  "FEINKOST DITTMANN Spanische Artischockenherzen Natur 390 g", "FEINKOST DITTMANN Spanische Artischockenböden 390 g"];
// User 20.10.2026: die Pilze und alles mit mehr als 2 g Salz je ganzer Packung (nur das Kimchi) wieder raus
const BOWL_REMOVED = ["Korean Street Kimchi 160 g", "EDEKA Herzstücke Champignons 1. Wahl 330 g", "EDEKA Herzstücke Champignons in Scheiben 530 g", "EDEKA Herzstücke Champignons ganze Köpfe 330 g",
  "EDEKA Herzstücke Champignons Minis 330 g", "GUT&GÜNSTIG Champignons geschnitten 290 g", "GUT&GÜNSTIG Champignons, ganze Köpfe 400 g", "EDEKA Herzstücke Pilz Melange, waldfrisch 290 g",
  "GUT&GÜNSTIG Feine Pilzmischung 290 g", "EDEKA Herzstücke Pfifferlinge 180 g", "Waldschatz Pfifferlinge 290 g"];
const BEANS_WAITING = ["EDEKA Herzstücke Schwarze Bohnen 400 g", "EDEKA Bio Cannellini Bohnen 400g"];   // beim Aufnehmen gerade nicht verfügbar (WAITING)
const BEANS_ADDED = ["EDEKA Herzstücke Weiße Riesenbohnen 400 g", "Rapunzel Bio Schwarze Bohnen 400 g", "Rapunzel Bio Weiße Canellini Bohnen 400 g", "Rapunzel Bio Grüne Linsen 400 g", "HAK Schwarze Bohnen 225 g",
  "Rapunzel Bio Borlotti Bohnen 400 g", "Rapunzel Bio Bohnen-Mix 400 g", "Rapunzel Bio Bunte Riesenbohnen 400 g"];   // später einzeln dazu (User 30.10., 03.11., 04.11., 17.11. und 22.11.2026 — die Borlotti und die Bunten Riesenbohnen nur im Laden, Werte von der Herstellerseite)
check("Bohnen-Konserven (User 19.10.2026): 9 neue Dosen in „Beans, chickpeas & lentils (tins)“ hinter den 6 bisherigen (danach die 8 Kichererbsen-/Linsen-Dosen der Bowl-Zutaten) — 4 in Wasser mit dem Abtropfgewicht, 5 in Soße mit dem ganzen Inhalt; Werte je 100 g = Produktseite, Preis und Link vom Markt", (() => {
  const beans = EDD.items.filter(x => x.cat === "beans"), names = beans.slice(6).map(x => x.name).filter(n => !BEANS_WAITING.includes(n) && !BEANS_ADDED.includes(n));
  const one = (n, g, pack, drained) => { const x = edItem(U.slugId(n)), r = edRaw(n);
    return !!x && !!r && x.cat === "beans" && x.g === g && x.pack === pack && !!x.drained === drained && (drained ? r.drainedG === g && g < pack : r.drainedG == null) &&
      x.price > 0 && x.price === r.price && /^https:\/\/graf-ffm\.edeka\.shop\/Nahrungsmittel-EDEKA\/Konserven-Feinkost\/Gemuesekonserven\//.test(x.url) && /je\s*100\s*g/.test(r.basis) &&
      !r.noData && r.fibreDeclared && U.KEYS.every(k => x.p100[k] === U.round(r.per100[k] || 0, 2)) && !x.frozen && !x.fish && !x.tuna && !x.ref; };
  return beans.length === 23 + beans.filter(x => BEANS_WAITING.includes(x.name) || BEANS_ADDED.includes(x.name)).length &&
    names.join("|") === [...BEANS_WATER, ...BEANS_SAUCE].map(b => b[0]).concat(BOWL_PULSES).join("|") &&
    BEANS_WATER.every(([n, pack, dr]) => one(n, dr, pack, true)) && BEANS_SAUCE.every(([n, pack]) => one(n, pack, pack, false)) &&
    [...BEANS_WATER, ...BEANS_SAUCE].map(b => edItem(U.slugId(b[0])).brand).join() ===
      "EDEKA Bio,EDEKA Herzstücke,Alnatura,Bonduelle,EDEKA Herzstücke,EDEKA Bio,Alnatura,Rapunzel,Bazar";
})(), true);
check("Bohnen-Konserven, Beispiele je ganzer Dose: EDEKA Bio Kidney Bohnen 265 g abgetropft = 267,7 kcal / 21,5 g E · Alnatura Kidney Bohnen 240 g = 278,4 kcal / 19,7 g E · Bonduelle Kidney Bohnen 200 g → 125 g = 138,8 kcal / 9,5 g E · EDEKA Bio Baked Beans 350 g samt Soße = 297,5 kcal / 16,8 g E / 11,2 g Zucker · Chili-Bohnen 400 g = 348 kcal / 20 g E · Gigantes 230 g = 280,6 kcal / 10,4 g F", (() => {
  const s = n => { const x = edItem(U.slugId(n)); return T.edekaScale(x, x.g); };
  const bio = s("EDEKA Bio Kidney Bohnen 400 g"), al = s("Alnatura Bio Kidney Bohnen 360 g"), bo = s("Bonduelle Kidney Bohnen 200 g");
  const bb = s("EDEKA Bio Baked Beans 350g"), ch = s("EDEKA Herzstücke Chili-Bohnen 400 g"), gi = s("Rapunzel Bio Gigantes Riesenbohnen in Tomatensauce 230 g");
  const near = (a, b) => Math.abs(a - b) < 0.051;
  return near(bio.kcal, 267.7) && near(bio.protein, 21.5) && near(bio.carbs, 33.7) && /\(265 g drained\)$/.test(bio.name) &&
    near(al.kcal, 278.4) && near(al.protein, 19.7) && near(al.carbs, 36) && /\(240 g drained\)$/.test(al.name) &&
    near(bo.kcal, 138.8) && near(bo.protein, 9.5) && /\(125 g drained\)$/.test(bo.name) &&
    near(bb.kcal, 297.5) && near(bb.protein, 16.8) && near(bb.carbs, 46.9) && near(bb.sugars, 11.2) && bb.name === "EDEKA Bio Baked Beans 350g" && !bb.drained &&
    near(ch.kcal, 348) && near(ch.protein, 20) && near(ch.carbs, 44) && near(gi.kcal, 280.6) && near(gi.fat, 10.4);
})(), true);
check("Abgetropft ist die richtige Basis (User-Rückfrage 19.10.2026): bezogen auf den Doseninhalt samt Aufguss hätten die abgetropften Bohnen 10,2–12,9 g Eiweiß je 100 g — mehr als gekochte Bohnen (USDA: Kidney 8,67 g, Great Northern 8,33 g); die deklarierten 6,1–8,2 g passen zu abgetropften Dosenbohnen (USDA 7,98 g), nicht zum Inhalt samt Aufguss (5,22 g) — seit 26.10.2026 für 10 Dosen (dazu Schwarze Bohnen und Cannellini), seit 22.11.2026 auch für den Rapunzel Bohnen-Mix (10,8 g)", (() => {
  // ohne HAK (User 04.11.2026): wenig Aufguss (200 von 225 g), die Probe trennt dort nicht (eigener Test);
  // ohne die Rapunzel Borlotti (User 17.11.2026, Werte von der Herstellerseite): frisch verarbeitete Bohnen, die Probe gegen getrocknete, gekochte trennt dort nicht — das Etikett sagt „abgetropft“ (eigener Test)
  const tins = rawED.items.filter(x => x.cat === "beans" && /bohnen/i.test(x.name) && x.drainedG != null && x.brand !== "HAK" && !x.storeOnly);
  return tins.length === 14 && tins.some(x => x.name === "Rapunzel Bio Bohnen-Mix 400 g") &&
    tins.every(x => x.drainedG < x.packG && x.per100.protein >= 6 && x.per100.protein <= 8.5 && x.per100.protein * x.packG / x.drainedG > 9.5);
})(), true);
check("EDEKA Herzstücke Weiße Riesenbohnen 400 g (User 30.10.2026): in „Beans, chickpeas & lentils (tins)“ hinter den übrigen Bohnen in Wasser — Weiße Riesenbohnen, Wasser, Salz; Abtropfgewicht 240 von 400 g = 244,8 kcal / 16,3 g E / 33,4 g KH / 2,2 g F je Dose; Werte = Produktseite, Preis und Link vom Markt, stimmig, weder Koriander noch Minze", (() => {
  const n = BEANS_ADDED[0], x = edItem(U.slugId(n)), r = edRaw(n), beans = EDD.items.filter(y => y.cat === "beans").map(y => y.name);
  const sc = x && T.edekaScale(x, x.g);
  return !!x && !!r && x.cat === "beans" && x.drained === true && x.g === 240 && x.pack === 400 && r.drainedG === 240 && x.brand === "EDEKA Herzstücke" &&
    (x.unavailable ? x.price > 0 : x.price > 0 && x.price === r.price) && /Gemuesekonserven\/EDEKA-Herzstuecke-Weisse-Riesenbohnen-400-g\.html$/.test(x.url) &&
    U.KEYS.every(k => x.p100[k] === U.round(r.per100[k] || 0, 2)) && U.checkItem({ ...r.per100 }).length === 0 && r.fibreDeclared && !r.shellfish && !r.herbs &&
    beans.indexOf(n) === beans.indexOf("EDEKA Bio Cannellini Bohnen 400g") + 1 &&
    Math.abs(sc.kcal - 244.8) < 0.05 && Math.abs(sc.protein - 16.3) < 0.05 && Math.abs(sc.carbs - 33.4) < 0.05 && Math.abs(sc.fat - 2.2) < 0.05 && sc.name === n + " (240 g drained)" &&
    rawED._meta.decisions.some(d => /^User 30[.]10[.]2026 \(Riesenbohnen\)/.test(d));
})(), true);
check("Drei Rapunzel-Dosen (User 03.11.2026), Abtropfgewicht 240 von 400 g, in „Beans, chickpeas & lentils (tins)“: Schwarze Bohnen 244,8 kcal / 18,2 g E / 26,1 g KH / 2,0 g F / 24,7 g Ballaststoffe / 1,0 g Salz · Weiße Canellini Bohnen 232,8 / 15,6 / 33,8 / 0,9 / 13,2 / 1,5 · Grüne Linsen 225,6 / 18,0 / 27,6 / 1,7 / 13,9 / 1,7; Werte je 100 g wie auf den Produktseiten abgelesen, stimmig, nur Hülsenfrucht, Wasser, Salz, Marke Rapunzel, Preis und Link vom Markt, weder Schalentier noch Koriander/Minze", (() => {
  const want = {
    "Rapunzel Bio Schwarze Bohnen 400 g": { per: { kcal: 102, fat: 0.82, sat: 0.16, carbs: 10.87, sugars: 0.48, fibre: 10.3, protein: 7.59, salt: 0.428 }, tin: [244.8, 18.2, 26.1, 2, 24.7, 1], file: "Rapunzel-Bio-Schwarze-Bohnen-400-g", after: "EDEKA Herzstücke Weiße Riesenbohnen 400 g", zut: /Bohnen\* schwarz, Wasser, Salz/ },
    "Rapunzel Bio Weiße Canellini Bohnen 400 g": { per: { kcal: 97, fat: 0.38, sat: 0.1, carbs: 14.1, sugars: 0.56, fibre: 5.5, protein: 6.49, salt: 0.625 }, tin: [232.8, 15.6, 33.8, 0.9, 13.2, 1.5], file: "Rapunzel-Bio-Weisse-Canellini-Bohnen-400-g", after: "Rapunzel Bio Schwarze Bohnen 400 g", zut: /Cannellini Bohnen\*, Wasser, Salz/ },
    "Rapunzel Bio Grüne Linsen 400 g": { per: { kcal: 94, fat: 0.7, sat: 0.2, carbs: 11.5, sugars: 0.2, fibre: 5.8, protein: 7.5, salt: 0.7 }, tin: [225.6, 18, 27.6, 1.7, 13.9, 1.7], file: "Rapunzel-Bio-Gruene-Linsen-400-g", after: "EDEKA Herzstücke Braune Linsen 400 g", zut: /Linsen\* grün, Wasser, Salz/ },
  };
  const beans = EDD.items.filter(y => y.cat === "beans").map(y => y.name), near = (a, b) => Math.abs(a - b) < 0.011;
  return Object.entries(want).every(([n, w]) => {
    const x = edItem(U.slugId(n)), r = edRaw(n);
    if (!x || !r) return false;
    const sc = T.edekaScale(x, x.g);
    return x.cat === "beans" && x.brand === "Rapunzel" && x.drained === true && x.g === 240 && x.pack === 400 && r.drainedG === 240 && r.packG === 400 && (x.unavailable ? x.price > 0 : x.price > 0 && x.price === r.price) &&
      new RegExp("Gemuesekonserven/" + w.file + "\\.html$").test(x.url) && U.KEYS.every(k => r.per100[k] === w.per[k] && x.p100[k] === U.round(w.per[k], 2)) && U.checkItem({ ...r.per100 }).length === 0 && r.fibreDeclared && !r.shellfish && !r.herbs && !r.fish && !r.frozen && w.zut.test(r.ingredients) &&
      beans.indexOf(n) === beans.indexOf(w.after) + 1 && sc.name === n + " (240 g drained)" && near(sc.kcal, w.tin[0]) && near(sc.protein, w.tin[1]) && near(sc.carbs, w.tin[2]) && near(sc.fat, w.tin[3]) && near(sc.fibre, w.tin[4]) && near(sc.salt, w.tin[5]);
  }) && rawED._meta.decisions.some(d => /^User 03[.]11[.]2026 \(Rapunzel-Dosen\)/.test(d));
})(), true);
check("HAK Schwarze Bohnen 225 g (User 04.11.2026), hinter den übrigen Bohnen in Wasser: Abtropfgewicht 200 von 225 g = 280 kcal / 16,2 g E / 45,4 g KH / 1,0 g F / 11,8 g Ballaststoffe / 0,5 g Salz, kein Zucker; Werte je 100 g wie auf der Produktseite abgelesen, stimmig, nur schwarze Bohnen, Wasser, Meersalz, Marke HAK, Preis und Link vom Markt, weder Schalentier noch Koriander/Minze; die Eiweiß-Probe der übrigen Dosen trennt hier nicht, das steht in der Entscheidung", (() => {
  const n = "HAK Schwarze Bohnen 225 g", x = edItem(U.slugId(n)), r = edRaw(n), beans = EDD.items.filter(y => y.cat === "beans").map(y => y.name), near = (a, b) => Math.abs(a - b) < 0.011;
  const per = { kcal: 140, fat: 0.5, sat: 0.2, carbs: 22.7, sugars: 0, fibre: 5.9, protein: 8.1, salt: 0.27 };
  if (!x || !r) return false;
  const sc = T.edekaScale(x, x.g), d = rawED._meta.decisions.find(y => /^User 04[.]11[.]2026 [(]HAK[)]/.test(y));
  return x.cat === "beans" && x.brand === "HAK" && r.brand === "HAK" && x.drained === true && x.g === 200 && x.pack === 225 && r.drainedG === 200 && r.packG === 225 && (x.unavailable ? x.price > 0 : x.price > 0 && x.price === r.price) &&
    x.url.endsWith("/Gemuesekonserven/HAK-Schwarze-Bohnen-225-g.html") &&U.KEYS.every(k => r.per100[k] === per[k] && x.p100[k] === U.round(per[k], 2)) && U.checkItem({ ...r.per100 }).length === 0 && r.fibreDeclared && !r.shellfish && !r.herbs && !r.fish && !x.frozen &&
    /schwarze Bohnen,[ ]*Wasser,[ ]*Meersalz/.test(r.ingredients) &&beans.indexOf(n) === beans.indexOf("Rapunzel Bio Weiße Canellini Bohnen 400 g") + 1 && !T.isShellfish(x) &&
    sc.name === n + " (200 g drained)" && near(sc.kcal, 280) && near(sc.protein, 16.2) && near(sc.carbs, 45.4) && near(sc.fat, 1) && near(sc.fibre, 11.8) && near(sc.salt, 0.5) && sc.sugars === 0 &&
    !!d && /trennt hier nicht/.test(d) && /Abtropfgewicht 200 von 225 g/.test(d);
})(), true);
check("Rapunzel Bio Borlotti Bohnen 400 g (User 17.11.2026: im Markt gesehen, der Onlineshop listet sie nicht — „mit Hinweis, dass die ggf. nicht verfügbar sind“): alle Werte von der Herstellerseite shop.rapunzel.de (84 kcal / 5,7 g E / 9,8 g KH / 0,9 g F / 7 g Ballaststoffe / 1,03 g Salz je 100 g), Abtropfgewicht 250 von 400 g = 210 kcal / 14,3 g E / 24,5 g KH / 2,3 g F / 17,5 g Ballaststoffe / 2,6 g Salz je Dose; Preis 2,49 € des Rapunzel-Shops als Annahme, Link auf die Herstellerseite, vorletzte Dose der Kategorie (dahinter seit 22.11.2026 die Bunten Riesenbohnen), stimmig, nur Borlotti Bohnen, Wasser, Meersalz, kein Allergen; die Werte gelten laut Etikett für die abgetropften Bohnen (Entscheidung: Etikett „abgetropft“, die übrigen Rapunzel-Dosen, CREA)", (() => {
  const n = "Rapunzel Bio Borlotti Bohnen 400 g", x = edItem(U.slugId(n)), r = edRaw(n), beans = EDD.items.filter(y => y.cat === "beans").map(y => y.name), near = (a, b) => Math.abs(a - b) < 0.011;
  const per = { kcal: 84, fat: 0.9, sat: 0.19, carbs: 9.8, sugars: 0.49, fibre: 7, protein: 5.7, salt: 1.03 };
  if (!x || !r) return false;
  const sc = T.edekaScale(x, x.g), d = rawED._meta.decisions.find(y => /^User 17[.]11[.]2026 [(]Borlotti[)]/.test(y));
  return x.cat === "beans" && x.brand === "Rapunzel" && r.brand === "Rapunzel" && x.drained === true && x.g === 250 && x.pack === 400 && r.drainedG === 250 && r.packG === 400 &&
    x.price === 2.49 && r.price === 2.49 && /^not in the EDEKA Graf online shop — price assumed: 2,49 € in Rapunzel's own shop$/.test(x.priceNote) &&
    x.url === "https://shop.rapunzel.de/703495/Borlotti-Bohnen-in-der-Dose/" && x.ref === "shop.rapunzel.de (manufacturer)" && x.storeOnly === true && r.storeOnly === true && !x.unavailable && !x.offline &&
    U.KEYS.every(k => r.per100[k] === per[k] && x.p100[k] === U.round(per[k], 2)) && U.checkItem({ ...r.per100 }).length === 0 && r.fibreDeclared && !r.shellfish && !r.herbs && !r.fish && !r.tuna && !x.frozen && !T.isShellfish(x) &&
    /^Borlotti Bohnen\*, Wasser, Meersalz$/.test(r.ingredients) && r.allergens === null && r.allergenInfo === "alle 14 Hauptallergene laut Herstellerseite nicht enthalten" && r.sku === "4006040012023" &&
    beans[beans.length - 2] === n && sc.name === n + " (250 g drained)" &&
    near(sc.kcal, 210) && near(sc.protein, 14.3) && near(sc.carbs, 24.5) && near(sc.fat, 2.3) && near(sc.fibre, 17.5) && near(sc.salt, 2.6) && near(sc.sugars, 1.2) &&
    !!d && /trennt hier nicht/.test(d) && /336 statt 210 kcal/.test(d) && /Abtropfgewicht 250 von 400 g/.test(d) && /\(abgetropft, sgocciolato/.test(d) && /CREA 004115/.test(d) && /134 kcal \/ 9,1 g/.test(d) &&
    Object.keys(rawED._meta.storeOnly)[0] === n && /^am 2026-11-16 im Markt gesehen, im Onlineshop nicht gelistet/.test(rawED._meta.storeOnly[n]) &&
    rawED._meta.manufacturer[n] === x.url && !(n in rawED._meta.notInStore);
})(), true);
check("Borlotti: der Hinweis „not in the online shop — may not be available“ steht überall, wo das Produkt auftaucht — Suche und Stöbern, Warenkorb, Detail-Panel (Status vor „price assumed“), Einkaufsliste und Claudes Katalog; ein Preis vom Etikett (Label correction) ersetzt nur „price assumed“, der Hinweis bleibt; Suche „borlotti“ findet sie, Must include / Exclude führen sie, „Rice + protein + tins“ kann sie als Dose nehmen", (() => {
  const n = "Rapunzel Bio Borlotti Bohnen 400 g", id = U.slugId(n), x = edItem(id), sc = T.edekaScale(x, x.g);
  const fixed = T.edekaApplyFix(x, { [id]: { at: "2026-11-17", price: 2.29 } }), steps = T.orderStepsFor(ED, { items: [sc] });
  const cat = T.edekaAiCatalog().split("\n"), line = cat[T.EDEKA_ALL.items.findIndex(y => y.id === id)];
  const others = EDD.items.filter(y => y.id !== id && !y.storeOnly), tins = T.EDEKA_SLOTS.find(sl => sl.cats.includes("beans"));
  return T.edekaStatus(x) === "not in the online shop — may not be available · price assumed" && T.edekaStatus(sc) === T.edekaStatus(x) &&
    T.edekaStatus(fixed) === "not in the online shop — may not be available" && fixed.price === 2.29 &&
    steps.length === 1 && steps[0].l === "Beans, chickpeas & lentils (tins)" && steps[0].v === n + " (250 g drained) — not in the online shop — may not be available" &&
    line === T.EDEKA_ALL.items.findIndex(y => y.id === id) + " | " + n + " | beans | 250 g drained | 210 kcal · P 14.3 · C 24.5 · F 2.3 | not in the online shop, may not be available in the store" &&
    T.edekaSearch("borlotti", 30).map(y => y.id).join() === id && T.includablesFor(ED).some(y => y.id === id) && T.excludablesFor(ED).some(y => y.id === id) &&
    EDD.items.filter(y => y.storeOnly).length === 2 && others.every(y => !/may not be available/.test(T.edekaStatus(y) || "")) &&
    !!tins && tins.id === "tins" && !(tins.skip || []).includes(id);
})(), true);
check("Rapunzel Bio Bohnen-Mix 400 g (User 22.11.2026, am 17.11. noch temporär nicht verfügbar): aus dem Onlineshop, hinter der HAK-Dose — Kidney Bohnen rot, Feuerbohnen, Kichererbsen, Navy Bohnen weiß, Wasser, Salz; Werte je 100 g = Produktseite (106 kcal / 6,5 g E / 13 g KH / 1,3 g F / 8 g Ballaststoffe / 0,81 g Salz — dieselben wie im Rapunzel-Shop), Abtropfgewicht 240 von 400 g = 254,4 kcal / 15,6 g E / 31,2 g KH / 3,1 g F / 19,2 g Ballaststoffe / 1,9 g Salz je Dose; Preis und Link vom Markt, kein Hinweis „may not be available“, stimmig, weder Schalentier noch Koriander/Minze", (() => {
  const n = "Rapunzel Bio Bohnen-Mix 400 g", x = edItem(U.slugId(n)), r = edRaw(n), beans = EDD.items.filter(y => y.cat === "beans").map(y => y.name), near = (a, b) => Math.abs(a - b) < 0.011;
  const per = { kcal: 106, fat: 1.3, sat: 0.26, carbs: 13, sugars: 1.92, fibre: 8, protein: 6.5, salt: 0.81 };
  if (!x || !r) return false;
  const sc = T.edekaScale(x, x.g), d = rawED._meta.decisions.find(y => /^User 22[.]11[.]2026 [(]Rapunzel Bunte Riesenbohnen [+] Bohnen-Mix[)]/.test(y));
  return x.cat === "beans" && x.brand === "Rapunzel" && x.drained === true && x.g === 240 && x.pack === 400 && r.drainedG === 240 && r.packG === 400 && (x.unavailable ? x.price > 0 : x.price > 0 && x.price === r.price) &&
    x.url.endsWith("/Gemuesekonserven/Rapunzel-Bio-Bohnen-Mix-400-g.html") && !x.storeOnly && !r.storeOnly && !x.ref && !/may not be available/.test(T.edekaStatus(x) || "") &&
    U.KEYS.every(k => r.per100[k] === per[k] && x.p100[k] === U.round(per[k], 2)) && U.checkItem({ ...r.per100 }).length === 0 && r.fibreDeclared && !r.shellfish && !r.herbs && !r.fish && !x.frozen && !T.isShellfish(x) &&
    /Kidney Bohnen\* rot, Feuerbohnen\*, Kichererbsen\*, Navy Bohnen\* weiß\), Wasser, Salz/.test(r.ingredients) && beans.indexOf(n) === beans.indexOf("HAK Schwarze Bohnen 225 g") + 1 &&
    sc.name === n + " (240 g drained)" && near(sc.kcal, 254.4) && near(sc.protein, 15.6) && near(sc.carbs, 31.2) && near(sc.fat, 3.1) && near(sc.fibre, 19.2) && near(sc.salt, 1.9) &&
    !!d && /po odkapání/.test(d) && /10,8 g \(Mix\)/.test(d) && /Kichererbsen-Bohnen-Mix in der Dose/.test(d);
})(), true);
check("Rapunzel Bio Bunte Riesenbohnen 400 g (User 22.11.2026, mit Link auf den Rapunzel-Shop für Edeka Graf genannt; der Onlineshop listet sie nicht): wie die Borlotti alle Werte von der Herstellerseite (92 kcal / 6,36 g E / 11,61 g KH / 0,8 g F / 6,4 g Ballaststoffe / 0,538 g Salz je 100 g), Abtropfgewicht 240 von 400 g = 220,8 kcal / 15,3 g E / 27,9 g KH / 1,9 g F / 15,4 g Ballaststoffe / 1,3 g Salz je Dose; Preis des Rapunzel-Shops als Annahme, Link auf die Herstellerseite, letzte Dose der Kategorie, Hinweis „not in the online shop — may not be available“ (Status, Einkaufsliste, Claudes Katalog), Suche „riesenbohnen bunt“, stimmig, nur Bunte Riesenbohnen, Wasser, Salz, kein Allergen; die Werte gelten laut Etikett fürs Abgetropfte", (() => {
  const n = "Rapunzel Bio Bunte Riesenbohnen 400 g", id = U.slugId(n), x = edItem(id), r = edRaw(n), beans = EDD.items.filter(y => y.cat === "beans").map(y => y.name), near = (a, b) => Math.abs(a - b) < 0.011;
  const per = { kcal: 92, fat: 0.8, sat: 0.14, carbs: 11.61, sugars: 1.09, fibre: 6.4, protein: 6.36, salt: 0.538 };
  if (!x || !r) return false;
  const sc = T.edekaScale(x, x.g), d = rawED._meta.decisions.find(y => /^User 22[.]11[.]2026 [(]Rapunzel Bunte Riesenbohnen [+] Bohnen-Mix[)]/.test(y));
  const steps = T.orderStepsFor(ED, { items: [sc] }), cat = T.edekaAiCatalog().split("\n"), line = cat[T.EDEKA_ALL.items.findIndex(y => y.id === id)];
  return x.cat === "beans" && x.brand === "Rapunzel" && r.brand === "Rapunzel" && x.drained === true && x.g === 240 && x.pack === 400 && r.drainedG === 240 && r.packG === 400 &&
    x.price > 0 && x.price === r.price && x.priceNote === "not in the EDEKA Graf online shop — price assumed: " + r.price.toFixed(2).replace(".", ",") + " € in Rapunzel's own shop" &&
    x.url === "https://shop.rapunzel.de/703550/Bunte-Riesenbohnen-in-der-Dose/" && x.ref === "shop.rapunzel.de (manufacturer)" && x.storeOnly === true && r.storeOnly === true && !x.unavailable && !x.offline &&
    U.KEYS.every(k => r.per100[k] === per[k] && x.p100[k] === U.round(per[k], 2)) && U.checkItem({ ...r.per100 }).length === 0 && r.fibreDeclared && !r.shellfish && !r.herbs && !r.fish && !r.tuna && !x.frozen && !T.isShellfish(x) &&
    /^Bunte Riesenbohnen\*, Wasser, Salz$/.test(r.ingredients) && r.allergens === null && r.allergenInfo === "alle 14 Hauptallergene laut Herstellerseite nicht enthalten" && r.sku === "4006040012047" &&
    beans[beans.length - 1] === n && sc.name === n + " (240 g drained)" &&
    near(sc.kcal, 220.8) && near(sc.protein, 15.3) && near(sc.carbs, 27.9) && near(sc.fat, 1.9) && near(sc.fibre, 15.4) && near(sc.salt, 1.3) &&
    T.edekaStatus(x) === "not in the online shop — may not be available · price assumed" &&
    steps.length === 1 && steps[0].v === n + " (240 g drained) — not in the online shop — may not be available" &&
    /not in the online shop, may not be available in the store$/.test(line) && T.edekaSearch("riesenbohnen bunt", 30).map(y => y.id).join() === id &&
    Object.keys(rawED._meta.storeOnly).join("|") === "Rapunzel Bio Borlotti Bohnen 400 g|" + n && /^am 2026-11-22 vom User für Edeka Graf genannt, im Onlineshop nicht gelistet/.test(rawED._meta.storeOnly[n]) &&
    rawED._meta.manufacturer[n] === x.url && !!d && /po odkapání/.test(d) && /10,6 \(Riesenbohnen\)/.test(d) && /16 verfügbaren Artikeln ohne sie/.test(d);
})(), true);
check("parseRapunzel (edeka-crawl.js) liest eine Rapunzel-Produktseite: Einzelpreis, Inhalt und Abtropfgewicht der Hauptsorte (nicht die der anderen Sorten weiter unten), die Nährwerttabelle „Unzubereitet pro 100 g“, Zutaten und die Allergenliste — „nicht enthalten“ zählt nicht (sonst schlüge „Krebstiere … nicht enthalten“ beim Schalentier-Test an), „enthalten“ schon; eine Allergenliste ohne Krebs- und Weichtiere ist ein Problem", (() => {
  const { parseRapunzel } = require("./edeka-crawl.js");
  const ALL = ["Eier oder Eiererzeugnisse", "Erdnüsse oder Erdnusserzeugnisse", "Fisch oder Fischerzeugnisse", "glutenhaltiges Getreide oder Getreideerzeugnisse", "Krebstiere oder Krebstiererzeugnisse",
    "Lupine oder Lupinenerzeugnisse", "Milch oder Milcherzeugnisse einschließlich Lactose", "Schalenfrüchte oder Schalenfruchterzeugnisse", "Sellerie oder Sellerieerzeugnisse", "Senf oder Senferzeugnisse",
    "Sesamsamen oder Sesamerzeugnisse", "Soja oder Sojaerzeugnisse", "Schwefeldioxid oder Sulfite (mehr als 10mg/kg oder 10 mg/l SO2)", "Weichtiere oder Weichtiererzeugnisse"];
  const page = (contained, list) => '<html><head><script type="application/ld+json">[{"@type":"Product","name":"Test Bohnen in der Dose","sku":"700001","gtin13":"4000000000001","brand":{"@type":"Brand","name":"Rapunzel"},' +
    '"description":"ZutatenTest Bohnen*, Wasser, Meersalz\\nLagerhinweisNach Anbruch gekühlt lagern.Lebensmittelrechtliche VerkehrsbezeichnungTest Bohnen in der Dose",' +
    '"offers":[{"@type":"AggregateOffer","offers":[{"price":2.49},{"price":2.24}]}]}]</script></head><body>' +
    '<div>Einzeln -10% ab 6 Stück 2,49 € /St. pro Stück Inhalt: 400 g ( 9,96 € / 1 kg) Abtropfgewicht: 0,25 Kilogramm</div><div>Produktinfo Marke: Rapunzel Artikel-Nr.: 700001 EAN: 4000000000001</div>' +
    '<p>Zutaten Test Bohnen*, Wasser, Meersalz *aus kontrolliert ökologischer Erzeugung</p>' +
    '<p>Nährwerte Unzubereitet pro 100 g Brennwert kJ 353 kJ Brennwert kcal 84 kcal Fett 0,90 g davon gesättigte Fettsäuren 0,19 g Kohlenhydrate 9,80 g davon Zucker 0,49 g Ballaststoffe 7,0 g Eiweiß 5,70 g Salz 1,030 g</p>' +
    '<p>Allergene ' + list.map(a => a + (contained.includes(a) ? " enthalten" : " nicht enthalten")).join(" ") + ' Nährwertangaben herunterladen</p>' +
    '<div>Schwarze Bohnen Dose 700002 Aktueller Preis: 1,99 € Inhalt: 400 g (8,29 € / 1 kg) Abtropfgewicht: 0,24 Kilogramm</div></body></html>';
  const P1 = [], a = parseRapunzel(page([], ALL), "https://shop.rapunzel.de/test/", P1);
  const P2 = [], b = parseRapunzel(page(["Sellerie oder Sellerieerzeugnisse", "Krebstiere oder Krebstiererzeugnisse"], ALL), "https://shop.rapunzel.de/test/", P2);
  const P3 = []; parseRapunzel(page([], ALL.filter(x => !/^Weichtiere/.test(x))), "https://shop.rapunzel.de/test/", P3);
  return P1.length === 0 && a.name === "Test Bohnen in der Dose" && a.brand === "Rapunzel" && a.price === 2.49 && a.packG === 400 && a.drainedG === 250 &&
    JSON.stringify(a.per100) === JSON.stringify({ kcal: 84, fat: 0.9, sat: 0.19, carbs: 9.8, sugars: 0.49, fibre: 7, protein: 5.7, salt: 1.03 }) && a.fibreDeclared &&
    a.ingredients === "Test Bohnen*, Wasser, Meersalz" && a.allergens === null && a.allergenInfo === "alle 14 Hauptallergene laut Herstellerseite nicht enthalten" &&
    a.storage === "Nach Anbruch gekühlt lagern." && a.legal === "Test Bohnen in der Dose" &&
    P2.length === 0 && b.allergens === "Krebstiere oder Krebstiererzeugnisse, Sellerie oder Sellerieerzeugnisse" &&
    P3.some(p => /Allergenliste unvollständig/.test(p));
})(), true);
check("Beim Aufnehmen gerade nicht verfügbar (WAITING, 19.10.2026): EDEKA Herzstücke Schwarze Bohnen 400 g und EDEKA Bio Cannellini Bohnen 400 g zeigten weder Preis noch Werte → übersprungen statt Abbruch; am 26.10.2026 von selbst mit Werten dazugekommen (in Wasser, Abtropfgewicht: Schwarze Bohnen 265 g = 286,2 kcal / 20,9 g E, Cannellini 240 g = 206,4 kcal / 14,6 g E), WAITING ist wieder leer — der Mechanismus bleibt; der Crawl hält 2 s Abstand (robots.txt)", (() => {
  const src = fs.readFileSync(__dirname + "/edeka-crawl.js", "utf8"), w = rawED._meta.waiting || [];
  const s = n => { const x = edItem(U.slugId(n)); return x && T.edekaScale(x, x.g); }, sb = s(BEANS_WAITING[0]), ca = s(BEANS_WAITING[1]);
  return /const WAITING = new Set\(\[\]\);/.test(src) && /else if \(WAITING\.has\(p\)\)/.test(src) && w.length === 0 &&
    BEANS_WAITING.every(n => { const x = edItem(U.slugId(n)), r = edRaw(n); return !!x && x.cat === "beans" && x.drained === true && x.g === r.drainedG && x.pack === 400 && x.price > 0 && r.fibreDeclared && U.checkItem({ ...r.per100 }).length === 0; }) &&
    Math.abs(sb.kcal - 286.2) < 0.05 && Math.abs(sb.protein - 20.9) < 0.05 && Math.abs(ca.kcal - 206.4) < 0.05 && Math.abs(ca.protein - 14.6) < 0.05 &&
    /CRAWL_DELAY_MS = 2000/.test(src) && !/cl=search/.test(src.replace(/^\s*\/\/.*$/gm, ""));
})(), true);
check("Bohnen-Konserven: Werte stimmig (kcal ↔ Makros), kein Schalentier, weder Koriander noch Minze; nicht im Tracker: Trockenbohnen, grüne Bohnen, Gemüsemischungen mit wenig Bohnen, Bohnen-Eintöpfe, der 3×200-g-Pack — und auf Wunsch (User 19.10.2026, später) die 800-g-Dosen und Baked Beans mit mehr als 4 g Zucker je 100 g", (() => {
  const raws = [...BEANS_WATER, ...BEANS_SAUCE].map(b => edRaw(b[0]));
  return raws.every(r => U.checkItem({ ...r.per100, fibre: r.per100.fibre || 0 }).length === 0 && !r.shellfish && !r.herbs && !!r.ingredients && /bohnen|beans/i.test(r.legal || r.name)) &&
    !EDD.items.some(x => /Müller´s Mühle|Alnatura Bio Mungobohnen|Chili Mix|Eintopf|Bohnensuppe|Junge Brechbohnen 800 g|Kidneybohnen 3 x 200 g/.test(x.name)) &&
    rawED._meta.decisions.some(d => /^User 19[.]10[.]2026: Bohnen in der Dose/.test(d)) &&
    BEANS_REMOVED.every(n => !edRaw(n) && !edItem(U.slugId(n))) && !EDD.items.some(x => x.cat === "beans" && /\b800 ?g\b/.test(x.name)) &&
    EDD.items.filter(x => /Baked Beans?z?\b/.test(x.name)).map(x => x.name).join("|") === "EDEKA Bio Baked Beans 350g|Alnatura Bio Baked Beans 360 g" &&
    EDD.items.filter(x => /Baked Beans?z?\b/.test(x.name)).every(x => x.p100.sugars <= 4) &&
    rawED._meta.decisions.some(d => /^User 19[.]10[.]2026 \(später\): „Die 800 g und Baked Beans mit über 4 g Zucker/.test(d));
})(), true);
check("Bowl-Zutaten (User 19.10.2026, am 20.10.2026 ohne Pilze und Kimchi): 33 neue Dosen und Gläser — 5 Kichererbsen + 3 Linsen in „Beans, chickpeas & lentils (tins)“, 25 in „Edamame, peas & veg (tins)“ (8× Mais, 3 Mais-Mischungen, 5× Erbsen, Edamame, 2× grüne Bohnen, 3× asiatisch, 3× Artischocken in Lake); Werte = Produktseite, Abtropfgewicht, Preis und Link vom Markt", (() => {
  const cat = id => EDD.items.filter(x => x.cat === id).map(x => x.name), ids = EDD.cats.map(c => c.id);
  const one = (n, c) => { const x = edItem(U.slugId(n)), r = edRaw(n);
    return !!x && !!r && x.cat === c && x.price > 0 && x.price === r.price && /^https:\/\/graf-ffm\.edeka\.shop\/Nahrungsmittel-EDEKA\/Konserven-Feinkost\/(Gemuesekonserven|Sauerkonserven)\//.test(x.url) &&
      // gerade nicht verfügbar (20.10.2026: EDEKA Herzstücke Mexiko Mix): Werte und Bezugsgröße stammen aus dem vorigen Lauf (seit 29.10.2026 auch die Bezugsgröße)
      /je\s*100\s*g/.test(r.basis) && (!r.unavailable || !!r.valuesAsOf) && !r.noData && U.KEYS.every(k => x.p100[k] === U.round(r.per100[k] || 0, 2)) && x.pack === r.packG && r.packG < 600 &&
      x.drained === true && x.g === r.drainedG && x.g < x.pack; };
  return ids.indexOf("fresh_veg") === ids.indexOf("veg_tins") + 1 && !ids.includes("mushrooms") &&
    EDD.cats.find(c => c.id === "beans").name === "Beans, chickpeas & lentils (tins)" &&
    cat("beans").filter(n => !BEANS_WAITING.includes(n) && !BEANS_ADDED.includes(n)).slice(-8).join("|") === BOWL_PULSES.join("|") &&
    cat("veg_tins").slice(11).join("|") === BOWL_VEG.join("|") &&
    BOWL_PULSES.every(n => one(n, "beans")) && BOWL_VEG.every(n => one(n, "veg_tins"));
})(), true);
check("Bowl-Zutaten, Beispiele je ganzer Dose: Alnatura Kichererbsen 220 g abgetropft = 281,6 kcal / 19,8 g E · GUT&GÜNSTIG Kichererbsen 265 g = 310,1 kcal / 18 g E · Bonduelle Linsen 265 g = 241,2 kcal / 18,3 g E · GUT&GÜNSTIG Erbsen 280 g = 207,2 kcal / 14,6 g E (Shop-Werte seit 04.11.2026, vorher 201,6 / 15,4) · Bonduelle Edamame 130 g = 161,2 kcal / 14,3 g E · EDEKA Herzstücke Artischockenherzen 240 g = 64,8 kcal / 1,9 g Salz (knapp unter der 2-g-Grenze)", (() => {
  const s = n => { const x = edItem(U.slugId(n)); return T.edekaScale(x, x.g); };
  const near = (a, b) => Math.abs(a - b) < 0.051;
  const al = s("Alnatura Bio Kichererbsen 330 g"), gg = s("GUT&GÜNSTIG Kichererbsen 400 g"), li = s("Bonduelle Linsen 400 g"), er = s("GUT&GÜNSTIG Junge Erbsen sehr fein 400 g");
  const ed = s("Bonduelle Edamame 155 g"), ar = s("EDEKA Herzstücke Artischockenherzen 400 g");
  return near(al.kcal, 281.6) && near(al.protein, 19.8) && /\(220 g drained\)$/.test(al.name) && near(gg.kcal, 310.1) && near(gg.protein, 18) &&
    near(li.kcal, 241.2) && near(li.protein, 18.3) && near(er.kcal, 207.2) && near(er.protein, 14.6) && near(ed.kcal, 161.2) && near(ed.protein, 14.3) &&
    near(ar.kcal, 64.8) && near(ar.salt, 1.9) && /\(240 g drained\)$/.test(ar.name);
})(), true);
check("Bowl-Zutaten: Werte stimmig, kein Schalentier, weder Koriander noch Minze, kein Fisch, höchstens 2 g Salz je ganzer Packung (User 20.10.2026; gezählt wie im Tracker, also abgetropft) — Pilze und Kimchi (3,4 g Salz) wieder raus, die Kategorie „Mushrooms (tins)“ entfällt. Nach den Regeln vom 19.10.2026 nicht drin: Dosen ab 600 g, Mehrfachpacks, Zuckerzusatz mit mehr als 4 g Zucker je 100 g (Rote Bete, geröstete Paprika, Paprikastreifen, Maiskölbchen, Chili Mix); dazu Artischocken in Öl", (() => {
  const all = [...BOWL_PULSES, ...BOWL_VEG], raws = all.map(edRaw), items = all.map(n => edItem(U.slugId(n)));
  const sweet = r => /zucker|sirup|honig/i.test((r.ingredients || "").replace(/kann spuren[\s\S]*$/i, "")) && r.per100.sugars > 4;
  return raws.every(r => !!r && U.checkItem({ ...r.per100, fibre: r.per100.fibre || 0 }).length === 0 && !r.shellfish && !r.herbs && !sweet(r) && r.packG < 600 && !/\d\s*x\s*\d/i.test(r.name)) &&
    items.every(x => !x.fish && !x.tuna && x.p100.salt * x.g / 100 <= 2) &&
    BOWL_REMOVED.every(n => !edRaw(n) && !edItem(U.slugId(n))) && !EDD.cats.some(c => c.id === "mushrooms") &&
    !EDD.items.some(x => /Champignons|Pfifferlinge|Pilz|Kimchi/.test(x.name)) &&
    rawED._meta.decisions.some(d => /^User 20[.]10[.]2026 \(Bowl-Zutaten, später\): „Die Pilze können alle wieder raus/.test(d)) &&
    !EDD.items.some(x => /Rote Bete|Geröstete Paprika|Gerösteter Paprika|Paprika geröstet|Paprika in Streifen|Herzstücke Rote Paprika|Maiskölbchen|Chili Mix|Artischock.*(Toscana|Knoblauch|geschnitten|Marinade)|gegrillte Artischocken|Artischocken Herzen 125 g|Minis 800 g|Sonnenmais 3 x|Erbsen.*3 x|Goldmais 600 g/.test(x.name)) &&
    rawED._meta.decisions.some(d => /^User 19[.]10[.]2026 \(Bowl-Zutaten\)/.test(d));
})(), true);
check("Im Shop umbenannt (13.10.2026: „Snackster, Minigurken“, „Snackster, Mini Pflaumen Tomaten“, „LIKE Like Chicken“; 29.10.2026: „G&G EXPRESSREIS ASIA 250G“ statt „GUT&GÜNSTIG Expressreis Asia 250 g“; 22.11.2026: „BIOE MOEHREN MINI DK II 200G“ statt „EDEKA Bio Möhren Mini, Bio Klasse II 200g“ — seit 10.12.2026 wieder unter dem alten Namen, die id blieb ohnehin dieselbe, weiter mit den Werten der Karottenstifte) — zeigen den neuen Namen, behalten aber ihre id (gespeicherte Picks, Ausschlüsse und meals.json gelten weiter) und ihre Werte", (() => {
  const gu = edItem("edeka_herzstuecke_minigurken_klasse_i_230g"), to = edItem("edeka_herzstuecke_mini_pflaumen_tomaten_klasse_i_250g"), li = edItem("like_meat_like_chicken_180_g");
  const mm = edItem("edeka_bio_moehren_mini_bio_klasse_ii_200g"), sticks = edItem(U.slugId("EDEKA Herzstücke Gemüse Pur Karottenstifte 250 g"));
  if (!(mm && mm.name === "EDEKA Bio Möhren Mini, Bio Klasse II 200g" && mm.brand === "EDEKA Bio" && mm.cat === "fresh_veg" && mm.g === 200 && JSON.stringify(mm.p100) === JSON.stringify(sticks.p100) && /Karottenstifte/.test(mm.ref) &&
    !rawED.items.find(x => x.name === mm.name).formerName)) return false;
  const as = edItem(U.slugId("GUT&GÜNSTIG Expressreis Asia 250 g"));
  const mu = require("./meals-update.js").buildData(U.readJSON(__dirname + "/data/meals.json"), require("./meals-update.js").catalogOf(rawED, rawEH)), m12 = mu.meals.find(m => m.id === "m12");
  return !!gu && gu.name === "EDEKA Herzstücke Snackster, Minigurken Klasse I 230g" && gu.p100.kcal === 15 && gu.ref === "USDA FoodData Central" &&
    !!to && to.name === "EDEKA Herzstücke Snackster, Mini Pflaumen Tomaten Klasse I 250g" && to.p100.kcal === 27 &&
    !!li && li.name === "LIKE Like Chicken 180 g" && li.brand === "LIKE" && li.p100.protein === 18 &&
    !!as && as.name === "G&G EXPRESSREIS ASIA 250G" && as.brand === "G&G" && as.cat === "carbs" && as.pack === 250 && Math.abs(T.edekaScale(as, as.g).kcal - 410) < 0.05 &&
    Object.keys(rawED._meta.renamed).length === 4 && rawED.items.filter(x => x.idName).every(x => x.formerName === x.idName && x.name !== x.idName) &&
    new Set(EDD.items.map(x => x.id)).size === EDD.items.length &&
    // meals.json nennt die Minigurken noch mit dem alten Namen → wird über formerName gefunden, id unverändert
    U.readJSON(__dirname + "/data/meals.json").meals.find(m => m.id === "m12").items.includes("EDEKA Herzstücke Minigurken Klasse I 230g") && m12.items.some(x => x.id === gu.id && x.g === 230);
})(), true);
check("Gerade nicht verfügbar ≠ Daten weg: jede Konserve in Aufguss behält ihr Abtropfgewicht (Bohnen in Soße zählen den ganzen Inhalt) und jedes TK-Gericht sein Tiefkühl-Kennzeichen — auch wenn die Shop-Seite sie gerade ausblendet (13.10.2026: Kidneybohnen, Kichererbsen, Nasi/Bami Goreng)", (() => {
  const sauce = BEANS_SAUCE.map(b => b[0]), tins = EDD.items.filter(x => (x.cat === "beans" || x.cat === "veg_tins") && !sauce.includes(x.name)), tk = EDD.items.filter(x => x.cat === "tkmeals");
  const un = rawED.items.filter(x => x.unavailable);
  return tins.length === 54 + EDD.items.filter(x => BEANS_WAITING.includes(x.name) || BEANS_ADDED.includes(x.name)).length && tins.every(x => x.drained === true && x.g < x.pack && x.g > 0) &&
    sauce.every(n => { const x = edItem(U.slugId(n)); return !!x && !x.drained && x.g === x.pack; }) && tk.length === 6 && tk.every(x => x.frozen === true) &&
    EDD.items.filter(x => x.drained).length === 56 + EDD.items.filter(x => BEANS_WAITING.includes(x.name) || BEANS_ADDED.includes(x.name)).length &&
    // nicht verfügbare Produkte: letzter Preis + Hinweis, Werte vorhanden, Zutaten/Lagerung und (seit 29.10.2026) die Bezugsgröße der Werte aus dem vorigen Lauf übernommen
    // Produkte mit Referenzwerten (FALLBACK: frisches Gemüse ohne Nährwerttabelle, z.B. am 22.11.2026 die Möhren Mini) haben auch verfügbar
    // weder Bezugsgröße noch Zutaten oder Lagerhinweis — ihre Werte stammen aus der benannten Referenz
    un.every(x => x.price > 0 && /temporarily not available|no longer listed/.test(x.priceNote) && U.KEYS.some(k => x.per100[k] > 0) && !x.noData && !!x.valuesAsOf &&
      (x.valuesFrom && !x.manufacturerUrl ? x.basis === "" && !!rawED._meta.referenceValues[x.name] : (!!x.storage || !!x.ingredients) && /^je 100 g/.test(x.basis))) &&
    rawED._meta.unavailable.length === un.length;
})(), true);
const ED_N = 212;   // Produkte des Edeka-Tabs ohne PrepMyMeal (22.12.2026: ohne die 7 Eat-Happy-Boxen, Eat Happy hat einen eigenen Tab; bis dahin 219; 10.12.2026: + 9 vegane Fleischalternativen auf Sojabasis; 22.11.2026: + Rapunzel Bohnen-Mix und Bunte Riesenbohnen, diese nur im Laden; 17.11.2026: + Rapunzel Borlotti Bohnen, nur im Laden; 04.11.2026: + HAK Schwarze Bohnen; 03.11.2026: + 3 Rapunzel-Dosen; 30.10.2026: + Weiße Riesenbohnen; bis 12.10.2026: 114; 13.10.2026: + 17 fertige Reis-Mischungen; 19.10.2026: + 9 Bohnen-Konserven und 44 Bowl-Zutaten; 20.10.2026: − 10 Pilze und Kimchi; 26.10.2026: + 10 Express-Reis-Beutel und die 2 Bohnen-Dosen aus WAITING; 29.10.2026: − 3 Ben's-Original-Beutel à 250 g; 30.10.2026: + 20 Proteinriegel)
check("Alle 212 Produkte des Marktes im Tracker, 21 Kategorien wie vom User gruppiert (22.12.2026: Eat Happy hat einen eigenen Tab; bis dahin 219 / 23 mit 7 Boxen) (10.12.2026 dazu: 9 vegane Fleischalternativen auf Sojabasis — Vegan protein & tofu 18; 22.11.2026 dazu: Rapunzel Bohnen-Mix und Bunte Riesenbohnen — Beans, chickpeas & lentils 33; 17.11.2026 dazu: Rapunzel Borlotti Bohnen — Beans, chickpeas & lentils 31; 04.11.2026 dazu: HAK Schwarze Bohnen — Beans, chickpeas & lentils 30; 03.11.2026 dazu: 3 Rapunzel-Dosen; 30.10.2026 dazu: Protein bars 20 und die Weißen Riesenbohnen — Beans, chickpeas & lentils 26; 22.09.2026: Fish 5; 24.09.2026: Eat Happy Bowls 5 + Sushi 2, 3 Burritos in „Sandwiches & Wraps“, Berries 2, Fresh vegetables 6; 13.10.2026: Carbs & bases 23, seit 26.10.2026 33, seit 29.10.2026 30; Beans, chickpeas & lentils seit 26.10.2026 25; 19.10.2026: Beans, chickpeas & lentils 23, Edamame, peas & veg 37 und Mushrooms 10 — am 20.10.2026 ohne Pilze und Kimchi: Edamame, peas & veg 36), alle Chips an",
  rawED.items.length === ED_N && EDD.items.length === ED_N && T.EDEKA_ALL.items.length === ED_N + 73 && T.EDEKA_ALL.cats.length === 22 && rawED._meta.noData.length === 0 && EDD.items.filter(x => x.cat === "carbs").length === 30 &&
  EDD.items.filter(x => x.cat === "beans").length === 33 && EDD.items.filter(x => x.cat === "veg_tins").length === 36 &&
  EDD.items.filter(x => x.cat === "vegan").length === 18 &&
  EDD.cats.length === 21 && EDD.cats.every(c => c.on === true) && EDD.cats[0].id === "carbs" && EDD.cats[20].id === "waffles" &&
  EDD.cats.map(c => c.id).join().indexOf("herbquark,desserts,bars,beans") > 0 && EDD.items.filter(x => x.cat === "bars").length === 20 &&
  EDD.cats.map(c => c.id).join().indexOf("fresh_veg,berries,gyoza,maultaschen") > 0 &&
  EDD.items.filter(x => x.cat === "fresh_veg").length === 6 && EDD.items.filter(x => x.cat === "berries").length === 2 &&
  EDD.items.filter(x => x.cat === "tkmeals").length === 6 &&
  EDD.items.filter(x => x.cat === "desserts").length === 10 && EDD.items.filter(x => x.cat === "maultaschen").length === 2 &&
  EDD.items.filter(x => x.cat === "waffles").length === 4 &&
  T.excludablesFor(ED).length === ED_N && T.includablesFor(ED).length === ED_N, true);
const VEG_NEW = ["LIKE Like Beef Strips 180 g", "EDEKA Herzstücke Veganes Geschnetzeltes Hähnchen Art 185 g", "EDEKA Herzstücke Veganes Geschnetzeltes Gyros Art 185 g",
  "Rügenwalder Mühle Veganes Mühlen Geschnetzeltes Typ Hähnchen 180 g", "Rügenwalder Mühle Veganes Mühlen Hack 180 g", "Rügenwalder Mühle Vegane Mühlen Frikadellen Minis 165 g",
  "EDEKA Herzstücke Vegane Frikadellen 165 g", "Taifun Bio Tofu Japanische Bratfilets 160 g", "Alnatura Bio Räucher Tofu 200 g"];
check("Vegane Fleischalternativen (User 10.12.2026: „nur solche, bei denen das Protein eine gute Wertigkeit hat … recherchiere vorher“): 9 neue Produkte auf Sojabasis in „Vegan protein & tofu“ (jetzt 18), hinter den bisherigen; Werte = Produktseite × ganze Packung, Preis und Link vom Markt, Marke Rügenwalder Mühle erkannt; jede vegane Zutat mit recherchierter Proteinbasis (Soja: DIAAS 98–107 für Erwachsene; planted. Pulled BBQ: Mischung Erbse/Soja/Sonnenblume), keine mit Weizengluten; Erbsen-Produkte (planted) nachgefragt und Weizengluten (Billie Green) nicht aufgenommen — dokumentiert in _meta.veganProtein", (() => {
  const veg = EDD.items.filter(x => x.cat === "vegan"), rawVeg = rawED.items.filter(x => x.cat === "vegan");
  const okItem = n => { const r = rawED.items.find(x => x.name === n), e = r && edItem(U.slugId(r.idName || r.name));
    return !!r && !!e && e.cat === "vegan" && e.g === r.portionG && r.portionG === r.packG && r.proteinBase === "soja" && JSON.stringify(e.p100) === JSON.stringify(r.per100) &&
      e.price === r.price && typeof e.price === "number" && /^https:\/\/graf-ffm\.edeka\.shop\//.test(e.url) && U.checkItem({ ...r.per100 }).length === 0; };
  const order = veg.map(x => x.name), vp = rawED._meta.veganProtein;
  const rg = rawED.items.find(x => x.name === "Rügenwalder Mühle Veganes Mühlen Geschnetzeltes Typ Hähnchen 180 g"), gy = rawED.items.find(x => x.name === "EDEKA Herzstücke Veganes Geschnetzeltes Gyros Art 185 g");
  const sc = (r, k) => Math.round(r.per100[k] * r.portionG) / 100;
  return veg.length === 18 && VEG_NEW.every(okItem) && VEG_NEW.every((n, i) => order.indexOf(n) === 9 + i) &&
    rawVeg.every(x => (x.proteinBase === "soja" && /soja ?(protein|eiwei|bohnen)/i.test(x.ingredients)) || (x.name === "planted. Pulled BBQ 160 g" && x.proteinBase === "erbse-soja-sonnenblume")) &&
    rawVeg.every(x => !/weizengluten/i.test(x.ingredients || "")) && rawVeg.find(x => x.name === "Rügenwalder Mühle Veganes Mühlen Hack 180 g").brand === "Rügenwalder Mühle" &&
    Object.keys(vp.products).length === 18 && vp.bases.soja.diaas === "98–107" && /Mathai/.test(vp.bases.soja.evidence) && /Fanelli/.test(vp.bases.soja.evidence) && /DIAAS/.test(vp.rule) &&
    vp.notAdded.some(t => /^planted\. chicken Natur/.test(t) && /73/.test(t) && /83/.test(t) && /88/.test(t) && /nachgefragt/.test(t)) &&
    vp.notAdded.some(t => /^Billie Green/.test(t) && /Weizengluten/.test(t) && /DIAAS 25/.test(t)) &&
    !EDD.items.some(x => /planted\. (chicken|Kebab)|Billie Green|Green Mountain/.test(x.name)) &&
    rawED._meta.decisions.some(d => /^User 10\.12\.2026 \(vegane Fleischalternativen\)/.test(d)) &&
    sc(rg, "kcal") === 230.4 && sc(rg, "protein") === 36 && sc(gy, "kcal") === 318.2 && sc(gy, "protein") === 31.45;
})(), true);
check("Gemüse ohne Nährwertangabe bekommt die Werte des jeweiligen Gemüses (User 19.09.2026) — Karottennudeln = Karottenstifte desselben Shops, Zucchini und Gurke aus der USDA-Referenz; Quelle steht am Produkt", (() => {
  const noodleC = edItem(U.slugId("EDEKA Herzstücke Gemüsenudeln Karotte 250 g")), sticks = edItem(U.slugId("EDEKA Herzstücke Gemüse Pur Karottenstifte 250 g"));
  const zuc = edItem(U.slugId("EDEKA Herzstücke Gemüsenudeln Zucchini 250 g")), cuc = edItem(U.slugId("EDEKA Herzstücke Minigurken Klasse I 230g"));
  const refs = Object.keys(rawED._meta.referenceValues);
  return refs.length === 7 && JSON.stringify(noodleC.p100) === JSON.stringify(sticks.p100) && /Karottenstifte/.test(noodleC.ref) &&
    zuc.p100.kcal === 17 && zuc.p100.carbs === 2.11 && zuc.p100.protein === 1.21 && /USDA/.test(zuc.ref) &&
    cuc.p100.kcal === 15 && cuc.p100.carbs === 3.13 && /USDA/.test(cuc.ref) &&
    EDD.items.filter(x => x.ref).length === 19 && EDD.items.filter(x => /USDA|Karottenstifte/.test(x.ref || "")).length === 7 &&   // 25 seit 17.11.2026: + Rapunzel Borlotti (Herstellerseite), 26 seit 22.11.2026: + Bunte Riesenbohnen, 19 seit 22.12.2026: Eat Happy hat seinen eigenen Block
    Math.abs(T.edekaScale(zuc, zuc.g).kcal - 42.5) < 0.05;
})(), true);
check("Jedes Produkt: Werte je 100 g, Menge, Packungsmenge, Preis (oder der Hinweis „no price online“) und Produktseite (Link zum Anklicken; die Rapunzel-Dosen, die der Onlineshop nicht listet — Borlotti und Bunte Riesenbohnen —, verlinken die Herstellerseite) — außer den Kulturheidelbeeren, die online nirgends stehen; validate meldet nichts",
  EDD.items.every(x => x.g > 0 && x.pack > 0 && (typeof x.price === "number" || (x.price === null && /no price online/.test(x.priceNote))) &&
    (x.offline ? x.url === null && x.price === null : (x.storeOnly ? /^https:\/\/shop\.rapunzel\.de\//.test(x.url) : /^https:\/\/(graf-ffm\.edeka\.shop|www\.frosta\.de|www\.edeka\.de\/sortiment)\//.test(x.url)) && !!x.brand) &&
    T.KEYS.every(k => typeof x.p100[k] === "number" && isFinite(x.p100[k]) && x.p100[k] >= 0)) && T.edekaValidate().length === 0, true);
check("Konserven zählen das Abtropfgewicht (User 19.09.2026): 56 Produkte (seit 22.09.2026 mit 2 Thunfisch-Dosen, seit 19.10.2026 mit 4 weiteren Bohnen-Dosen und 33 Bowl-Zutaten), Bonduelle Kidney Bohnen 250 g von 400 g → 92 kcal je 100 g = 230 kcal / 18 g Eiweiß", (() => {
  const raw = edRaw("Bonduelle Kidney Bohnen 400 g"), it = edItem(U.slugId("Bonduelle Kidney Bohnen 400 g")), sc = T.edekaScale(it, it.g);
  return EDD.items.filter(x => x.drained).length === 56 + EDD.items.filter(x => BEANS_WAITING.includes(x.name) || BEANS_ADDED.includes(x.name)).length && raw.drainedG === 250 && raw.packG === 400 && it.g === 250 && it.pack === 400 && it.p100.kcal === 92 &&
    Math.abs(sc.kcal - 230) < 0.05 && Math.abs(sc.protein - 18) < 0.05 && Math.abs(sc.carbs - 27.5) < 0.05 && /\(250 g drained\)$/.test(sc.name);
})(), true);
check("Immer die ganze Packung (User 19.09.2026): 500-g-Becher, Brötchen-Pack und Brot zählen komplett; nur Konserven weichen ab (Abtropfgewicht)", (() => {
  const skyr = edItem(U.slugId("GUT&GÜNSTIG Skyr Natur 500 g")), roll = edItem(U.slugId("Poensgen Körnerbrötchen glutenfrei 2x75 g"));
  const bread = edItem(U.slugId("Mestemacher Westfälischer Pumpernickel 250 g")), rice = edItem(U.slugId("Ben's Original Express Basmatireis 220 g"));
  return skyr.g === 500 && roll.g === 150 && bread.g === 250 && rice.g === 220 &&
    EDD.items.every(x => x.drained ? x.g < x.pack : x.g === x.pack) &&
    T.edekaScale(skyr, skyr.g).name === skyr.name && Math.abs(T.edekaScale(skyr, skyr.g).kcal - skyr.p100.kcal * 5) < 0.05;
})(), true);
check("Neu am 19.09.2026: Protein-Desserts, Maultaschen und Waffeln — ganze Packung, Werte der Produktseite; „Cyclamat“ ist kein Schalentier (enthält nur „clam“)", (() => {
  const pud = edItem(U.slugId("Ehrmann High Protein Chocolate Pudding 200 g")), mt = edItem(U.slugId("Bürger Protein-Maultaschen 300 g"));   // Preise wechseln (Angebote) → gegen die Rohdaten prüfen
  const waf = edItem(U.slugId("EDEKA Bio High Protein Linsen-Waffeln 90 g")), reis = edItem(U.slugId("müller Milchreis High Protein Klassik 180 g"));
  const sp = T.edekaScale(pud, pud.g), sm = T.edekaScale(mt, mt.g), sw = T.edekaScale(waf, waf.g);
  return Math.abs(sp.kcal - 152) < 0.05 && Math.abs(sp.protein - 20) < 0.05 && pud.g === 200 && pud.price === edRaw("Ehrmann High Protein Chocolate Pudding 200 g").price &&
    Math.abs(sm.kcal - 594) < 0.05 && Math.abs(sm.protein - 30) < 0.05 && Math.abs(sm.carbs - 75) < 0.05 && mt.g === 300 &&
    Math.abs(sw.kcal - 340.2) < 0.05 && Math.abs(sw.protein - 22.5) < 0.05 && waf.g === 90 &&
    !!reis && !reis.shellfish && !T.isShellfish(reis) && /Cyclamat/.test(edRaw("müller Milchreis High Protein Klassik 180 g").ingredients) &&
    !Array.isArray(rawED._meta.shellfish);
})(), true);
check("edekaScale: Werte je 100 g × Gramm (1 Dezimale); ungültige Gramm → Menge des Produkts", (() => {
  const it = edItem(U.slugId("Bonduelle Kidney Bohnen 400 g"));
  const half = T.edekaScale(it, 125), bad = T.edekaScale(it, 0), txt = T.edekaScale(it, "abc");
  return Math.abs(half.kcal - 115) < 0.05 && Math.abs(half.protein - 9) < 0.05 && bad.g === it.g && txt.g === it.g && half.price === it.price;
})(), true);
check("Warenkorb/Picks: Menge vervielfacht die Zeile, Summe über sumN; unbekannte Einträge fallen weg", (() => {
  const id = U.slugId("Bonduelle Kidney Bohnen 400 g");
  const one = T.edekaTotal([{ id, g: 250, qty: 1 }]), two = T.edekaTotal([{ id, g: 250, qty: 2 }]);
  return Math.abs(one.kcal - 230) < 0.05 && Math.abs(two.kcal - 460) < 0.05 && Math.abs(two.protein - 36) < 0.05 &&
    T.edekaItemsOf([{ id: "gibtsnicht", g: 100, qty: 1 }]).length === 0;
})(), true);
check("Produktsuche im Tab: umlaut-tolerant über Name und Marke, kürzester Name zuerst", (() => {
  const a = T.edekaSearch("kidney"), b = T.edekaSearch("guenstig skyr"), c = T.edekaSearch("bonduelle erbsen");
  return a.length >= 3 && a.every(x => /kidney/i.test(x.name)) && b.some(x => x.name === "GUT&GÜNSTIG Skyr Natur 500 g") &&
    c.every(x => /Bonduelle/.test(x.name) && /erbsen/i.test(x.name)) && T.edekaSearch("").length === 0;
})(), true);
const edSt = T.defaultRestoState(ED);
const edState = (extra, cats, sw) => ({ ...edSt, extra: { ...edSt.extra, ...(extra || {}) }, cats: { ...edSt.cats, ...(cats || {}) }, sw: { ...edSt.sw, ...(sw || {}) } });
const runED = (t, st, ex, inc) => T.runOptimize(ED, t, "macros", {}, st || edSt, new Set(ex || []), new Set(inc || []));
const rED = runED(tDef);
check("Build order: Vorschläge aus dem Katalog, höchstens „Max. products“, Preis = Summe der Packungspreise", rED.length > 0 &&
  rED.every(r => r.items.length <= 5 && r.items.every(x => !!edItem(x.id)) && Math.abs(r.price - Math.round(r.items.reduce((s, x) => s + x.price * 100, 0)) / 100) < 1e-9), true);
check("Kategorie-Chips und Ausschluss wirken; „Max. products“ 2 begrenzt die Bestellung", (() => {
  const noSkyr = runED(tDef, edState(null, { skyr: false }));
  const ex = runED(tDef, edSt, [U.slugId("Bonduelle Kidney Bohnen 400 g")]);
  const two = runED(tDef, { ...edSt, maxN: 2 });
  return noSkyr.every(r => r.items.every(x => x.cat !== "skyr")) && ex.every(r => r.items.every(x => x.id !== U.slugId("Bonduelle Kidney Bohnen 400 g"))) &&
    two.length > 0 && two.every(r => r.items.length <= 2);
})(), true);
check("„Max. products per order“ mit 4 (User 11.10.2026): Chips 1/2/3/4/5/∞; mit 4 höchstens vier Produkte je Bestellung", (() => {
  global.__h = (type, props, ...children) => ({ type, props: props || {}, children });
  const find = (n, pred, out = []) => { if (n == null || typeof n !== "object") return out; if (Array.isArray(n)) { n.forEach(x => find(x, pred, out)); return out; } if (pred(n)) out.push(n); find(n.children, pred, out); return out; };
  const card = ED.renderConfig({ R: ED, st: edSt, tg: {}, update: () => {} });
  global.__h = null;
  const labels = find(card, x => x.props && x.props.small === true && typeof x.props.label === "string").map(x => x.props.label);
  const r4 = runED(tgt(90, 120, 30), { ...edSt, maxN: 4 }), r3 = runED(tgt(90, 120, 30), { ...edSt, maxN: 3 });
  return labels.join() === "1,2,3,4,5,∞" && r4.length > 0 && r4.every(r => r.items.length <= 4) && r4.some(r => r.items.length === 4) && r3.every(r => r.items.length <= 3);
})(), true);
check("Must include: das Produkt steckt in jeder Bestellung (★) und zählt zu „Max. products“", (() => {
  const id = U.slugId("EDEKA Herzstücke Gyoza Hähnchen 150 g");
  const r = runED(tDef, { ...edSt, maxN: 3 }, null, [id]);
  return r.length > 0 && r.every(x => x.items.some(y => y.id === id && y.must) && x.items.length <= 3) &&
    runED(tDef, edSt, [id], [id]).length > 0;
})(), true);
check("Build around your own picks: gesperrte Produkte sind feste Basis (🔒), mit ihrem Gramm, und zählen zu „Max. products“", (() => {
  const id = U.slugId("Bonduelle Kidney Bohnen 400 g");
  const st = edState({ picks: [{ id, g: 125, qty: 1 }] });
  const r = runED(tDef, { ...st, maxN: 3 });
  const locked = r[0].items.find(x => x.id === id);
  return r.length > 0 && r.every(x => x.items.filter(y => y.id === id).length === 1 && x.items.length <= 3) &&
    locked.locked === true && Math.abs(locked.kcal - 115) < 0.05;
})(), true);
check("Ausgeschlossene Picks fallen weg; Preislimit gilt auch mit Picks", (() => {
  const id = U.slugId("Bonduelle Kidney Bohnen 400 g");
  const st = edState({ picks: [{ id, g: 250, qty: 1 }] });
  const exd = runED(tDef, st, [id]);
  const cap = runED({ ...tDef, maxPrice: 6 }, st);
  return exd.every(r => r.items.every(x => x.id !== id)) && cap.length > 0 && cap.every(r => r.price <= 6 + 1e-9);
})(), true);
check("Track basket: kein Optimizer (hideResults), Modus im State, Warenkorb und Picks werden gespeichert", (() => {
  const track = edState({ mode: "track" });
  return ED.hideResults(track) === true && ED.hideResults(edSt) === false && T.edekaMode(track) === "track" && T.edekaMode(edSt) === "build" &&
    JSON.stringify(Object.keys(T.edekaLoad()).sort()) === JSON.stringify(["ai", "basket", "mode", "picks", "q"]);
})(), true);
check("Einkaufsliste statt Order Guide: je Produkt Kategorie + Name (Marke steht schon im Namen), 🔒 für Picks", (() => {
  const it = edItem(U.slugId("Bonduelle Kidney Bohnen 400 g"));
  const steps = T.orderStepsFor(ED, { items: [T.edekaScale(it, it.g), Object.assign(T.edekaScale(it, 125), { locked: true })] });
  return steps.length === 2 && steps[0].l === "Beans, chickpeas & lentils (tins)" && steps[0].v === "Bonduelle Kidney Bohnen 400 g (250 g drained)" &&
    steps[1].v === "🔒 Bonduelle Kidney Bohnen 400 g (125 g drained)";
})(), true);
check("Supermarkt bleibt aus All/Accurate heraus, steht aber im Such-Index von „Add own order“", (() => {
  const all = T.optimizeAll(tDef, "macros", {}, 5, false);
  return !all.some(r => r._resto === "edeka") && T.SEARCH_INDEX.some(x => x.resto === "Edeka Graf (In-Store)" && /Kidney Bohnen/.test(x.name) && Math.abs(x.kcal - 230) < 0.05);
})(), true);
check("Proteinriegel im Optimizer: nur „Protein bars“ an und „Max. products“ 1 → genau ein Riegel (bei 20 g Eiweiß / 10 g KH / 3 g Fett ein Premier Protein à 40 g); Kategorie aus → kein Riegel; als „Must include“ kommt ein Riegel auch bei ausgeschalteter Kategorie in jede Bestellung; ein Riegel lässt sich als Pick sperren", (() => {
  const onlyBars = Object.fromEntries(EDD.cats.map(c => [c.id, c.id === "bars"]));
  const one = runED(tgt(20, 10, 3), { ...edState(null, onlyBars), maxN: 1 });
  const off = runED(tDef, edState(null, { bars: false }));
  const id = U.slugId("Barebells Protein Bar Cookies&Cream 55 g");
  const must = runED(tDef, edState(null, { bars: false }), null, [id]);
  const pick = runED(tDef, { ...edState({ picks: [{ id, g: 55, qty: 1 }] }), maxN: 3 });
  return one.length > 0 && one.every(r => r.items.length === 1 && r.items[0].cat === "bars") && /^Premier Protein .* 40 g$/.test(one[0].items[0].name) &&
    off.length > 0 && off.every(r => r.items.every(x => x.cat !== "bars")) &&
    must.length > 0 && must.every(r => r.items.some(x => x.id === id && x.must)) &&
    pick.length > 0 && pick.every(r => r.items.filter(x => x.id === id && x.locked).length === 1 && r.items.length <= 3);
})(), true);
// ── „Rice + protein + tins“ (User 06.11.2026): je Bestellung 1 Reis-/Getreidebeutel + 1 Protein (gegartes Hähnchen/Pute oder vegan) + 1–2 Konserven ──
const RB_RICE = ["carbs"], RB_PROT = ["chicken", "vegan"], RB_TINS = ["beans", "veg_tins"];
const rbSt = (extra, cats, sw, maxN) => Object.assign(edState(extra, cats, Object.assign({ riceBowl: true }, sw || {})), maxN ? { maxN } : {});
const rbN = (r, cats) => r.items.filter(x => cats.includes(x.cat)).length;
const rbOk = r => rbN(r, RB_RICE) === 1 && rbN(r, RB_PROT) === 1 && rbN(r, RB_TINS) >= 1 && rbN(r, RB_TINS) <= 2 && r.items.length === rbN(r, RB_RICE) + rbN(r, RB_PROT) + rbN(r, RB_TINS);
const rbRender = f => { global.__h = (type, props, ...children) => ({ type, props: props || {}, children }); try { return f(); } finally { global.__h = null; } };
check("Schalter „Rice + protein + tins“ (User 06.11.2026): Default AUS, nur in Build order sichtbar; Bausteine Reis-Beutel (Carbs & bases, 1), Protein (Cooked chicken & meat oder Vegan protein & tofu, 1 — kein Aufschnitt, kein Fisch) und Konserven (beide Dosen-Kategorien, 1–2, die zweite mit Aufschlag 0,1); vom Fleisch füllen nur die zwei Hähnchenbrust-Filetstücke den Protein-Baustein, die Bernard-Matthews-Filetstreifen nicht", (() => {
  const s = ED.switches.find(x => x.id === "riceBowl"), skip = s.slots[1].skip;
  return !!s && s.def === false && s.label === "Rice + protein + tins" && T.EDEKA_SLOTS === s.slots &&
    JSON.stringify(s.slots.map(x => [x.id, x.cats, x.min, x.max, x.extra || 0])) === JSON.stringify([["rice", ["carbs"], 1, 1, 0], ["protein", ["chicken", "vegan"], 1, 1, 0], ["tins", ["beans", "veg_tins"], 1, 2, 0.1]]) &&
    s.visible(edSt) === true && s.visible(edState({ mode: "track" })) === false && s.visible(edState({ mode: "ai" })) === false &&
    !s.slots.some(sl => sl.cats.some(c => ["coldcuts", "fish", "skyr", "cottage", "prep"].includes(c))) && !s.slots[0].skip &&
    JSON.stringify(EDD.items.filter(x => s.slots[2].skip.includes(x.id)).map(x => x.name)) === JSON.stringify(["Diamond Bambusstreifen 330 g", "Diamond Mungobohnenkeimlinge fein 330 g", "Diamond China Gemüse 330 g"]) &&
    /no Diamond bamboo shoots, mung bean sprouts or China Gemüse/.test(s.hint) &&
    JSON.stringify(EDD.items.filter(x => skip.includes(x.id)).map(x => x.name)) === JSON.stringify(["Bernard Matthews Oldenburg Hähnchen-Filetstreifen 125 g", "Bernard Matthews Oldenburg Puten-Filetstreifen 125 g"]) &&
    JSON.stringify(EDD.items.filter(x => x.cat === "chicken" && !skip.includes(x.id)).map(x => x.name)) === JSON.stringify(["EDEKA Herzstücke Hähnchenbrust-Filetstücke Pikant 150 g", "EDEKA Herzstücke Hähnchenbrust-Filetstück Klassik 150 g"]) &&
    /no Bernard Matthews strips, no cold cuts/.test(s.hint) && /two when one tin can't get close enough/.test(s.hint) && /at 3 there is always just one tin/.test(s.hint);
})(), true);
check("Bernard-Matthews-Filetstreifen (User 06.11.2026: „Diese Hähnchenstreifen und Putenbruststreifen bitte dort nicht berücksichtigen“): mit dem Schalter in keinem Vorschlag — auch nicht mit nur Fleisch als Protein-Kategorie; als Pick sind sie das Protein (kein weiteres); ohne den Schalter schlägt Build order sie weiter vor; validateRegistry meldet skip-Produkte, die fehlen oder nicht zum Baustein gehören", (() => {
  const bm = EDD.items.filter(x => /^Bernard Matthews/.test(x.name)).map(x => x.id);
  const meatOnly = Object.fromEntries(EDD.cats.map(c => [c.id, ["carbs", "chicken", "beans", "veg_tins"].includes(c.id)]));
  const many = [tDef, tgt(50, 70, 20), tgt(80, 110, 25), tgt(40, 60, 12), tgt(60, 50, 25)].flatMap(t => runED(t, rbSt(null, meatOnly)));
  const pick = runED(tDef, rbSt({ picks: [{ id: bm[1], g: 125, qty: 1 }] }));
  const plain = runED(tgt(28, 1, 2), { ...edState(null, Object.fromEntries(EDD.cats.map(c => [c.id, c.id === "chicken"]))), maxN: 1 });
  const badSkip = T.validateRegistry([Object.assign({}, ED, { switches: [{ id: "x", label: "x", def: false, slots: [{ id: "p", label: "p", plural: "ps", cats: ["vegan"], min: 1, max: 1, skip: [bm[0], "gibtsnicht"] }] }] })]);
  return bm.length === 2 && JSON.stringify(T.EDEKA_SLOTS[1].skip) === JSON.stringify(bm) &&
    many.length > 0 && many.every(r => rbOk(r) && r.items.every(x => !bm.includes(x.id)) && r.items.some(x => /^EDEKA Herzstücke Hähnchenbrust-Filetstück/.test(x.name))) &&
    pick.length > 0 && pick.every(r => rbOk(r) && r.items.filter(x => RB_PROT.includes(x.cat)).length === 1 && r.items.some(x => x.id === bm[1] && x.locked)) &&
    plain.some(r => bm.includes(r.items[0].id)) && badSkip.filter(p => /skip-Produkt/.test(p)).length === 2;
})(), true);
check("Die drei asiatischen Diamond-Dosen (User 06.11.2026: Bambusstreifen und Mungobohnenkeimlinge „bitte auch nicht berücksichtigen“; User 09.11.2026: „China Gemüse bitte auch raus“): mit dem Schalter in keinem Vorschlag — mit und ohne Bohnen-Dosen, auch bei kleinen Zielen, bei denen bis dahin das China Gemüse fast alle Vorschläge füllte; als Pick zählen sie als Dose; ohne den Schalter schlägt Build order sie weiter vor", (() => {
  const dia = ["Diamond Bambusstreifen 330 g", "Diamond Mungobohnenkeimlinge fein 330 g", "Diamond China Gemüse 330 g"].map(n => EDD.items.find(x => x.name === n).id);
  const many = [tDef, tgt(50, 70, 20), tgt(35, 60, 10), tgt(40, 50, 12), tgt(60, 80, 15)].flatMap(t => [...runED(t, rbSt()), ...runED(t, rbSt(null, { beans: false }))]);
  const pick = runED(tDef, rbSt({ picks: [{ id: dia[2], g: 175, qty: 1 }] }));
  const plain = runED(tgt(1.6, 0.9, 0.9), { ...edState(null, Object.fromEntries(EDD.cats.map(c => [c.id, c.id === "veg_tins"]))), maxN: 1 });
  const plainChina = runED(tgt(0.9, 0.9, 0.9), { ...edState(null, Object.fromEntries(EDD.cats.map(c => [c.id, c.id === "veg_tins"]))), maxN: 1 });
  return JSON.stringify(T.EDEKA_SLOTS[2].skip) === JSON.stringify(dia) &&
    many.length === 200 && many.every(r => rbOk(r) && r.items.every(x => !dia.includes(x.id))) &&
    pick.length > 0 && pick.every(r => rbOk(r) && r.items.some(x => x.id === dia[2] && x.locked)) &&
    plain.some(r => dia.includes(r.items[0].id)) && plainChina.some(r => r.items[0].id === dia[2]);
})(), true);
check("Schalter aus (Default): Build order wie bisher — die Vorschläge halten sich nicht an Reis + Protein + Dose und tragen keine Bausteine", rED.some(r => !rbOk(r)) && rED.every(r => !r.slotInfo), true);
check("Schalter an: jede Bestellung genau 1 Reis-Beutel + 1 Protein + 1–2 Konserven (3–4 Produkte), sonst nichts; Preis = Summe der Packungen; bei den Standard-Zielen vorn eine Dose, bei großen Zielen zwei; Karte „rice pouch + protein + tin“ bzw. „… + 2 tins“; Score = score(Werte) + 0,1 je zweiter Dose", (() => {
  const r = runED(tDef, rbSt()), big = runED(tgt(80, 110, 25), rbSt());
  const card = rbRender(() => ED.renderCard(r[0], { selected: false, onSelect: () => {} }));
  const two = r.find(x => x.items.length === 4);
  return r.length === 20 && r.every(rbOk) && big.length === 20 && big.every(rbOk) &&
    r.every(x => Math.abs(x.price - Math.round(x.items.reduce((s, y) => s + y.price * 100, 0)) / 100) < 1e-9) &&
    r[0].items.length === 3 && r[0].slotInfo === "rice pouch + protein + tin" && card.props.sub === "3 products · rice pouch + protein + tin" &&
    !!two && two.slotInfo === "rice pouch + protein + 2 tins" && big[0].items.length === 4 &&
    r.every(x => Math.abs(x.score - (T.score(x.nutrition, tDef, "macros", {}) + (x.items.length === 4 ? 0.1 : 0))) < 1e-9);
})(), true);
check("„Rice + protein + tins“ exakt: die besten 20 = vollständige Durchrechnung aller Kombinationen (25 Zufallsfälle aus den echten Bausteinen: Makro- und Kalorien-Modus, Salz-Grenze, Basis aus Picks/Pflicht, Preislimit, Mindest- und Höchstzahlen, Aufschlag); Reihenfolge Score → Preis, wertgleiche einmal", (() => {
  let seed = 20261106; const rnd = () => (seed = (seed * 1103515245 + 12345) % 2147483648) / 2147483648;
  const pickN = (arr, n) => { const a = arr.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a.slice(0, n); };
  const sc = x => T.edekaScale(x, x.g), of = cats => EDD.items.filter(x => cats.includes(x.cat)).map(sc);
  const R0 = of(RB_RICE), P0 = of(RB_PROT), D0 = of(RB_TINS), X0 = EDD.items.filter(x => x.cat === "skyr" || x.cat === "bars").map(sc);
  const cents = x => Math.round((x.price || 0) * 100);
  const brute = (t, mode, p, B, S, maxPrice) => {
    const all = [], budget = maxPrice == null ? Infinity : Math.round(maxPrice * 100);
    let g = 0;
    const go = (si, picks, pen) => {
      if (si === S.length) {
        const items = [...B, ...picks], c = items.reduce((a, x) => a + cents(x), 0);
        if (c > budget) return;
        const n = T.sumN(items, 1);
        all.push({ items, n, s: T.score(n, t, mode, p) + pen, c, g: g++ });
        return;
      }
      const s = S[si];
      const rec = (start, chosen) => {
        if (chosen.length >= s.min) { let pp = pen; for (let k = s.min; k < chosen.length; k++) pp += s.extra; go(si + 1, [...picks, ...chosen], pp); }
        if (chosen.length === s.max) return;
        for (let i = start; i < s.items.length; i++) rec(i, [...chosen, s.items[i]]);
      };
      rec(0, []);
    };
    go(0, [], 0);
    all.sort((a, b) => a.s - b.s || a.c - b.c || a.g - b.g);
    const out = [], seen = new Set();
    for (const r of all) { const k = U.KEYS.map(q => r.n[q]).join("|") + "|" + r.c; if (seen.has(k)) continue; seen.add(k); out.push(r); if (out.length >= 20) break; }
    return out;
  };
  let ok = 0;
  for (let k = 0; k < 25; k++) {
    const mode = rnd() < 0.7 ? "macros" : "calories";
    const t = mode === "macros" ? tgt(30 + rnd() * 60, 40 + rnd() * 90, 8 + rnd() * 25, rnd() < 0.3 ? { sMax: 3 + rnd() * 3 } : {}) : kcalT(450 + rnd() * 600);
    const p = mode === "calories" ? { hp: rnd() < 0.6, lf: rnd() < 0.5 } : {};
    const tinsMin = rnd() < 0.8 ? 1 : 0, tinsMax = tinsMin + 1 + Math.floor(rnd() * 2);
    const S = [
      { min: 1, max: 1, extra: 0, items: pickN(R0, 5) },
      { min: rnd() < 0.8 ? 1 : 0, max: 1, extra: 0, items: pickN(P0, 4) },
      { min: tinsMin, max: tinsMax, extra: [0, 0.1, 0.3][Math.floor(rnd() * 3)], items: pickN(D0, 8) },
    ];
    const B = pickN(X0, Math.floor(rnd() * 3)).map((x, i) => Object.assign({}, x, i ? { must: true } : { locked: true }));
    const maxPrice = rnd() < 0.4 ? 6 + rnd() * 8 : null;
    const mine = T.edekaSlotCombos(t, mode, p, B, S, { maxPrice }), ref = brute(t, mode, p, B, S, maxPrice);
    if (mine.length === ref.length && mine.every((r, i) => r.items.map(x => x.id).join() === ref[i].items.map(x => x.id).join() && Math.abs(r.score - ref[i].s) < 1e-12 &&
      Math.abs(r.price * 100 - ref[i].c) < 1e-6 && JSON.stringify(r.nutrition) === JSON.stringify(ref[i].n))) ok++;
  }
  return ok;
})(), 25);
check("Picks und „Must include“ füllen ihren Baustein: gepickter Reis → kein weiterer Reis; zwei gepickte Dosen → keine weitere; Pflicht-Protein → kein anderes Protein; ein Pick außerhalb der Bausteine (Skyr) kommt obendrauf („+ 1 more“)", (() => {
  // LIKE Like Chicken behält seit der Umbenennung im Shop (13.10.2026) die id des ursprünglichen Namens → über den Namen suchen
  const rice = U.slugId("Ben's Original Express Langkornreis 220 g"), tin = U.slugId("Bonduelle Kidney Bohnen 400 g"), like = EDD.items.find(x => x.name === "LIKE Like Chicken 180 g").id, skyr = U.slugId("GUT&GÜNSTIG Skyr Natur 500 g");
  const a = runED(tDef, rbSt({ picks: [{ id: rice, g: 220, qty: 1 }] }));
  const b = runED(tDef, rbSt({ picks: [{ id: tin, g: 250, qty: 2 }] }));
  const c = runED(tDef, rbSt(), null, [like]);
  const d = runED(tgt(90, 100, 25), rbSt({ picks: [{ id: skyr, g: 500, qty: 1 }] }));
  return a.length > 0 && a.every(r => rbOk(r) && r.items.filter(x => x.cat === "carbs").every(x => x.id === rice && x.locked)) &&
    b.length > 0 && b.every(r => rbOk(r) && rbN(r, RB_TINS) === 2 && r.items.filter(x => x.id === tin && x.locked).length === 2) &&
    c.length > 0 && c.every(r => rbOk(r) && r.items.filter(x => RB_PROT.includes(x.cat)).every(x => x.id === like && x.must)) &&
    d.length > 0 && d.every(r => r.items.some(x => x.id === skyr && x.locked) && rbN(r, RB_RICE) === 1 && rbN(r, RB_PROT) === 1 && rbN(r, RB_TINS) >= 1 && r.items.length <= 5 && / \+ 1 more$/.test(r.slotInfo));
})(), true);
check("„Max. products“ deckelt die Gesamtzahl: 3 → genau eine Dose; 4 mit Skyr-Pick → eine Dose; 2 → Hinweis statt Liste; mit Pick und 3 → Hinweis mit „lock in fewer products“", (() => {
  const skyr = U.slugId("GUT&GÜNSTIG Skyr Natur 500 g"), pk = { picks: [{ id: skyr, g: 500, qty: 1 }] };
  const three = runED(tDef, rbSt(null, null, null, 3)), four = runED(tDef, rbSt(pk, null, null, 4));
  const two = runED(tDef, rbSt(null, null, null, 2)), pk3 = runED(tDef, rbSt(pk, null, null, 3));
  return three.length > 0 && three.every(r => r.items.length === 3 && rbOk(r)) && four.length > 0 && four.every(r => r.items.length === 4 && rbN(r, RB_TINS) === 1) &&
    two.length === 0 && two.empty === "“Rice + protein + tins” needs 3 products here — raise “Max. products per order”." &&
    pk3.length === 0 && pk3.empty === "“Rice + protein + tins” needs 4 products here — raise “Max. products per order” or lock in fewer products.";
})(), true);
check("Die Kategorie-Chips wählen, was einen Baustein füllt: ohne Vegan nur die Hähnchenbrust-Filetstücke, ohne Fleisch nur vegan, ohne Bohnen nur Gemüse-Dosen; ohne „Carbs & bases“ ein Hinweis — ein Pflicht-Reis geht auch dann", (() => {
  const noVegan = runED(tDef, rbSt(null, { vegan: false })), noMeat = runED(tDef, rbSt(null, { chicken: false })), noBeans = runED(tDef, rbSt(null, { beans: false }));
  const noRice = runED(tDef, rbSt(null, { carbs: false })), rice = U.slugId("Ben's Original Express Langkornreis 220 g");
  const must = runED(tDef, rbSt(null, { carbs: false }), null, [rice]);
  return noVegan.length > 0 && noVegan.every(r => rbOk(r) && r.items.some(x => x.cat === "chicken")) &&
    noMeat.length > 0 && noMeat.every(r => rbOk(r) && r.items.some(x => x.cat === "vegan")) &&
    noBeans.length > 0 && noBeans.every(r => rbOk(r) && r.items.every(x => x.cat !== "beans")) &&
    noRice.length === 0 && noRice.empty === "Nothing left for the rice pouch in “Rice + protein + tins” — switch on “Carbs & bases”, or relax the switches, exclusions or the price limit." &&
    must.length > 0 && must.every(r => rbOk(r) && r.items.some(x => x.id === rice && x.must));
})(), true);
check("Ausschlüsse und Preislimit gelten: ein ausgeschlossenes Protein kommt nie; mit 7 € nur Bestellungen bis 7 €; ohne passende Kombination (2 €) keine Ergebnisse; alle Proteine ausgeschlossen → Hinweis", (() => {
  const like = U.slugId("LIKE Like Grilled Chicken 180 g");
  const ex = runED(tDef, rbSt(), [like]), cheap = runED({ ...tDef, maxPrice: 7 }, rbSt()), none = runED({ ...tDef, maxPrice: 2 }, rbSt());
  const noProt = runED(tDef, rbSt(), EDD.items.filter(x => RB_PROT.includes(x.cat)).map(x => x.id));
  return ex.length > 0 && ex.every(r => rbOk(r) && r.items.every(x => x.id !== like)) &&
    cheap.length > 0 && cheap.every(r => rbOk(r) && r.price <= 7 + 1e-9) && none.length === 0 && !none.empty &&
    noProt.length === 0 && noProt.empty === "Nothing left for the protein in “Rice + protein + tins” — relax the switches, exclusions or the price limit.";
})(), true);
check("Nur in Build order: in Ask Claude und Track basket ohne Wirkung; die Nachricht an Claude nennt den Schalter nicht", (() => {
  const info = T.edekaAiInfo({ st: edState(null, null, { riceBowl: true }), R: ED, mode: "macros", targets: tDef, prefs: {}, ex: new Set() });
  const ai = T.edekaOptimize(tDef, "macros", {}, edState({ mode: "ai" }, null, { riceBowl: true }), new Set(), ED, new Set());
  return !info.switches.some(x => x.label === "Rice + protein + tins") && info.switches.length === 4 && Array.isArray(ai) && ai.every(r => !r.slotInfo) &&
    ED.hideResults(edState({ mode: "track" }, null, { riceBowl: true })) === true;
})(), true);
check("validateRegistry prüft slots und visible: unbekannte Kategorie, Kategorie in zwei Bausteinen, max < 1, negativer Aufschlag, visible keine Funktion → Problem", (() => {
  const bad = (slots, visible) => T.validateRegistry([Object.assign({}, ED, { switches: [{ id: "x", label: "x", def: false, slots, visible: visible || (() => true) }] })]);
  const sl = (cats, min, max, extra) => ({ id: "a" + cats.join(""), label: "a", plural: "as", cats, min, max, extra });
  return bad([sl(["carbs"], 1, 1)]).length === 0 && bad([sl(["nope"], 1, 1)]).some(p => /slots muss/.test(p)) &&
    bad([sl(["carbs"], 1, 1), sl(["carbs", "beans"], 1, 2)]).some(p => /slots muss/.test(p)) && bad([sl(["beans"], 0, 0)]).some(p => /slots muss/.test(p)) &&
    bad([sl(["beans"], 1, 2, -1)]).some(p => /slots muss/.test(p)) && bad([sl(["carbs"], 1, 1)], "yes").some(p => /visible ist keine Funktion/.test(p));
})(), true);
check("Laufzeit „Rice + protein + tins“ mit allen Bausteinen (30 Beutel × 20 Proteine × 66 Dosen seit den veganen Fleischalternativen vom 10.12.2026, Node; Median rund 140 ms): unter 1,5 s je Suche", (() => {
  const t0 = performance.now(); runED(tgt(70, 90, 22), rbSt()); runED(tgt(45, 60, 15), rbSt()); return (performance.now() - t0) / 2 < 1500;
})(), true);
check("TK-Fertiggerichte (User 20.09.2026): 6 FRoSTA-Gerichte mit den Werten der verlinkten Herstellerseiten, Preis und Packung vom Markt, alle als Tiefkühl markiert", (() => {
  const ids = ["FRoSTA Hähnchen Geschnetzeltes 500 g", "FRoSTA Hähnchen Curry 500 g", "FRoSTA Nasi Goreng 500 g", "FRoSTA Bami Goreng 500 g", "FRoSTA Hähnchen Paella 500 g", "FRoSTA High Protein Hähnchen mit Reis & Brokkoli 500 g"];
  const items = ids.map(n => edItem(U.slugId(n)));
  const curry = edItem(U.slugId("FRoSTA Hähnchen Curry 500 g")), hp = edItem(U.slugId("FRoSTA High Protein Hähnchen mit Reis & Brokkoli 500 g"));
  const sc = T.edekaScale(hp, hp.g), sCurry = T.edekaScale(curry, curry.g);
  return items.every(x => !!x && x.cat === "tkmeals" && x.frozen === true && x.g === 500 && x.brand === "FRoSTA" && x.ref === "frosta.de (manufacturer)") &&
    // Werte = Herstellerseite (der Shop nennt beim Curry 104 kcal je 100 g, frosta.de 97)
    curry.p100.kcal === 97 && Math.abs(sCurry.kcal - 485) < 0.05 && Math.abs(sCurry.protein - 26) < 0.05 &&
    Math.abs(sc.kcal - 620) < 0.05 && Math.abs(sc.protein - 61.5) < 0.05 && Math.abs(sc.carbs - 50) < 0.05 &&
    // Abweichungen Shop ↔ Hersteller wechseln (26.09.2026: Curry + Nasi Goreng; 13.10.2026: Geschnetzeltes — frosta.de 97 kcal, Shop 102) → der Tracker nimmt immer den Hersteller
    rawED._meta.manufacturerDiffs.filter(d => /FRoSTA/.test(d.name)).every(d => d.diffs.length > 0 && /Herstellerseite/.test(d.note) && items.some(x => x.name === d.name)) &&
    U.KEYS.every(k => items.every(x => Math.abs(x.p100[k] - U.round(edRaw(x.name).per100[k] || 0, 2)) < 1e-9)) && /frosta\.de/.test(edRaw("FRoSTA Hähnchen Geschnetzeltes 500 g").valuesFrom) &&
    Object.keys(rawED._meta.manufacturer).filter(n => /FRoSTA/.test(n)).length === 6;
})(), true);
check("Die verlinkte FRoSTA Paella enthält GARNELEN → nicht im Tracker; stattdessen die Hähnchen Paella ohne Krebs-/Weichtiere. Das Gericht ohne Shop-Listung trägt seinen Preis als Annahme", (() => {
  const nit = rawED._meta.notInTracker;
  const hp = rawED.items.find(x => x.name === "FRoSTA High Protein Hähnchen mit Reis & Brokkoli 500 g");
  const paella = edItem(U.slugId("FRoSTA Hähnchen Paella 500 g"));
  return nit.length === 1 && nit[0].name === "FRoSTA ASC Paella 450 g" && /GARNELEN/.test(nit[0].reason) &&
    !EDD.items.some(x => /ASC Paella/.test(x.name)) && !!paella && !paella.shellfish && !T.isShellfish(paella) &&
    hp.notInStore === true && /price assumed/.test(hp.priceNote) && Object.keys(rawED._meta.notInStore).length === 1 &&
    /assumed/.test(edItem(U.slugId("FRoSTA High Protein Hähnchen mit Reis & Brokkoli 500 g")).priceNote) &&
    // Koriander steckt fest in vier der Gerichte (Abneigung, kein Ausschluss) → gemeldet
    rawED._meta.coriander.filter(x => /FRoSTA/.test(x)).length === 4;
})(), true);
check("✎ Label correction (User 20.09.2026): korrigierte Werte gelten überall im Tab, sind als „edited“ markiert und lassen sich zurücksetzen", (() => {
  const id = U.slugId("FRoSTA Bami Goreng 500 g"), base = edItem(id);
  T.edekaSaveFix(id, { ...Object.fromEntries(T.KEYS.map(k => [k, String(base.p100[k])])), protein: "9.5", kcal: "120", g: "450", price: "5.49" });
  const fixed = T.edekaById(id), sc = T.edekaScale(fixed, fixed.g);
  const inCat = T.edekaCatalog({ ...edSt, sw:{ ...edSt.sw, noFrozen:false } }).find(x => x.id === id);
  const basket = T.edekaTotal([{ id, g:450, qty:1 }]);
  const saved = T.edekaFixes()[id];
  const ok = fixed.p100.protein === 9.5 && fixed.p100.kcal === 120 && fixed.g === 450 && fixed.price === 5.49 && !!fixed.fixed &&
    fixed.p100.carbs === base.p100.carbs && Math.abs(sc.protein - 42.8) < 0.05 && Math.abs(sc.kcal - 540) < 0.05 &&
    !!inCat && inCat.p100.protein === 9.5 && Math.abs(basket.protein - 42.8) < 0.05 &&
    JSON.stringify(Object.keys(saved.p100).sort()) === JSON.stringify(["kcal", "protein"]) && saved.at.length === 10 && saved.at.split("-").length === 3 &&
    // der Datenblock selbst bleibt unangetastet, ebenso der Such-Index von „Add own order“
    T.EDEKA.items.find(x => x.id === id).p100.protein === base.p100.protein &&
    T.SEARCH_INDEX.some(x => x.name === "FRoSTA Bami Goreng 500 g" && Math.abs(x.protein - 33.5) < 0.05);
  T.edekaClearFix(id);
  const back = T.edekaById(id);
  return ok && !back.fixed && back.p100.protein === base.p100.protein && back.g === base.g && back.price === base.price &&
    Object.keys(T.edekaFixes()).length === 0;
})(), true);
check("Label correction mit Code (User 27.09.2026): Klick öffnet erst die Code-Abfrage (Passwortfeld), falscher Code → „Wrong code.“, 1303 → Korrektur-Karte; entsperrt bis zum Neuladen; Code-Felder werden nicht gespeichert", (() => {
  let st = edState({});
  const ctx = () => ({ st, tg: {}, update: fn => { st = Object.assign({}, st, fn(st)); } });
  const setCode = c => { st = Object.assign({}, st, { extra: Object.assign({}, st.extra, { fixCode: c }) }); };
  global.__h = (type, props, ...children) => ({ type, props: props || {}, children });
  const tree = () => { const out = { texts: [], inputs: [] }; const walk = n => { if (n == null || n === false || n === true) return; if (Array.isArray(n)) return n.forEach(walk); if (typeof n !== "object") return out.texts.push(String(n)); if (n.type === "input") out.inputs.push(n.props); walk(n.children); }; walk(T.edekaConfigCard(ctx())); return out; };
  T.edekaFixToggle(ctx());
  const t1 = tree(), ask = !!st.extra.fixAsk && !st.extra.fix && t1.texts.includes("✎ Label correction · code") && t1.inputs.some(p => p.type === "text" && p.inputMode === "numeric" && p.style.WebkitTextSecurity === "disc" && p.autoComplete === "off") && !t1.texts.includes("✎ Label correction");
  setCode("1234"); T.edekaFixUnlock(ctx());
  const wrong = st.extra.fixCodeErr === true && !st.extra.fix && tree().texts.includes("Wrong code.");
  setCode(T.EDEKA_FIX_CODE); T.edekaFixUnlock(ctx());
  const open = st.extra.fix === true && !st.extra.fixAsk && tree().texts.includes("✎ Label correction");
  T.edekaFixToggle(ctx()); const closed = !st.extra.fix && !st.extra.fixAsk;
  T.edekaFixToggle(ctx()); const direct = st.extra.fix === true && !st.extra.fixAsk;
  T.edekaFixToggle(ctx());
  global.__h = null;
  const saved = JSON.stringify(T.edekaLoad());
  return ask && wrong && open && closed && direct && T.EDEKA_FIX_CODE === "1303" && !/fixCode|fixAsk/.test(saved);
})(), true);
check("Label correction: gleiche Werte wie offiziell speichern nichts, der Schlüssel liegt unter „fra_edeka_fix“", (() => {
  const id = U.slugId("Bonduelle Kidney Bohnen 400 g"), base = edItem(id);
  T.edekaSaveFix(id, { ...Object.fromEntries(T.KEYS.map(k => [k, String(base.p100[k])])), g:String(base.g), price:String(base.price) });
  const none = Object.keys(T.edekaFixes()).length === 0;
  T.edekaSaveFix(id, { ...Object.fromEntries(T.KEYS.map(k => [k, ""])), g:"", price:"" });   // leere Felder ändern nichts
  const stillNone = Object.keys(T.edekaFixes()).length === 0;
  return none && stillNone && T.LS.edekaFix === "edeka_fix" && T.LS_PREFIX === "fra_";
})(), true);
check("Fisch (User 22.09.2026): 5 Produkte, Räucherfisch mit ganzer Packung, Thunfisch-Dosen mit Abtropfgewicht 130 g; die Krone-Forelle mit den Werten der verlinkten Herstellerseite", (() => {
  const trout = edItem(U.slugId("Krone ASC Forellen-Filets 100 g")), tunaE = edItem(U.slugId("EDEKA Herzstücke Thunfischfilets in eigenem Saft und Aufguss 185 g"));
  const tunaS = edItem(U.slugId("Saupiquet Thunfisch-Filets Naturale - ohne Öl 185 g")), salmon = edItem(U.slugId("EDEKA Bio Räucherlachs 100 g"));
  const sE = T.edekaScale(tunaE, tunaE.g), sS = T.edekaScale(tunaS, tunaS.g);
  const diff = rawED._meta.manufacturerDiffs.find(d => d.name === "Krone ASC Forellen-Filets 100 g");
  return EDD.items.filter(x => x.cat === "fish").length === 5 && EDD.cats[2].id === "fish" &&
    tunaE.drained === true && tunaE.g === 130 && tunaE.pack === 185 && Math.abs(sE.kcal - 150.8) < 0.05 && Math.abs(sE.protein - 35.5) < 0.05 &&
    tunaS.g === 130 && Math.abs(sS.kcal - 131.3) < 0.05 && Math.abs(sS.protein - 31.2) < 0.05 &&
    // Räucherlachs: seit 19.10.2026 laut Produktseite 150 kcal / 19,4 g Eiweiß je 100 g (bis dahin 156 / 20)
    salmon.g === 100 && salmon.p100.kcal === 150 && salmon.p100.protein === 19.4 &&
    // Hersteller: Salz 2,21 statt 2 laut Shop; Kohlenhydrate/Zucker lässt krone-fisch.de leer → Shop-Wert 0
    trout.p100.salt === 2.21 && trout.p100.carbs === 0 && trout.ref === "krone-fisch.de (manufacturer)" &&
    // die Shop-Werte wechseln (10.12.2026: Shop 161 kcal / 7,7 g Fett, Hersteller 144 / 5,6) — es zählt der Hersteller, das Salz weicht immer ab
    !!diff && diff.diffs.includes("salt Shop 2 ≠ Hersteller 2.21") && diff.gaps.length === 2 && trout.p100.kcal === 144 && trout.p100.fat === 5.6;
})(), true);
check("Schalter „No tuna“ (Default AN) und „No fish“ (Default AUS): Flags aus Allergenangabe und Name; der Lachs-Sandwich zählt als Fisch", (() => {
  const tuna = EDD.items.filter(x => x.tuna).map(x => x.name).sort(), fish = EDD.items.filter(x => x.fish).map(x => x.name);
  const sw = id => ED.switches.find(x => x.id === id);
  const res = sws => runED(tgt(60, 20, 10), edState(null, null, sws));
  const one = sws => runED(tgt(35, 1, 1), { ...edState(null, null, sws), maxN:1 });   // ein Produkt, fast nur Eiweiß → Thunfisch ist ideal
  const def = res({}), noFish = res({ noFish:true }), tunaOk = one({ noTuna:false }), tunaDef = one({});
  return JSON.stringify(tuna) === JSON.stringify(["EDEKA Herzstücke Thunfischfilets in eigenem Saft und Aufguss 185 g", "Saupiquet Thunfisch-Filets Naturale - ohne Öl 185 g"]) &&
    fish.length === 6 && fish.includes("EDEKA Herzstücke Sandwich Lachs 175 g") && !fish.some(n => /Maultaschen|Gyoza|Skyr|Vegan|Burrito/.test(n)) &&
    sw("noTuna").def === true && sw("noFish").def === false &&
    def.length > 0 && def.every(r => r.items.every(x => !EDD.items.find(p => p.id === x.id).tuna)) &&
    noFish.every(r => r.items.every(x => !EDD.items.find(p => p.id === x.id).fish)) &&
    EDD.items.find(p => p.id === tunaOk[0].items[0].id).tuna === true && tunaDef.every(r => r.items.every(x => !EDD.items.find(p => p.id === x.id).tuna));
})(), true);
check("Artikel „temporär nicht verfügbar“ (seit 22.09.2026, z.B. Karottenstifte): letzter bekannter Preis und letzte Werte mit ihrem Stand, sichtbar markiert — die Karottennudeln behalten ihre Referenzwerte", (() => {
  const sticks = edItem(U.slugId("EDEKA Herzstücke Gemüse Pur Karottenstifte 250 g")), noodles = edItem(U.slugId("EDEKA Herzstücke Gemüsenudeln Karotte 250 g"));
  const un = EDD.items.filter(x => x.unavailable), notes = rawED._meta.unavailable;
  // welche Artikel gerade fehlen, wechselt täglich → nur die Regeln prüfen; der Stand übernommener Werte wandert nicht mit jedem Lauf auf „heute“
  return notes.length === un.length && un.every(x => x.price > 0 && /last known price/.test(x.priceNote) && notes.some(n => n.indexOf(x.name + " — ") === 0) &&
      T.edekaScale(x, x.g).unavailable === true && T.edekaStatus(x) === "unavailable online") &&
    rawED.items.filter(x => x.unavailable && x.valuesAsOf).every(x => /^\d{4}-\d{2}-\d{2}$/.test(x.valuesAsOf) && x.valuesAsOf < rawED._meta.fetchedAt.slice(0, 10) &&
      notes.some(n => n.indexOf(x.name + " — ") === 0 && n.indexOf("Nährwerte (" + x.valuesAsOf + ")") > 0)) &&
    (!sticks.unavailable || edRaw("EDEKA Herzstücke Gemüse Pur Karottenstifte 250 g").valuesAsOf === "2026-09-20") &&
    sticks.p100.kcal === 38 && noodles.p100.kcal === 38 && !noodles.unavailable;
})(), true);
check("Produktseite gibt es nicht mehr (der Shop leitet auf die Startseite um; 26.10.2026: Alnatura Bio Kichererbsenwaffeln): nicht still gestrichen und nicht als Umbenennung gedeutet — letzter Stand aus dem vorigen Lauf, als „nicht mehr im Onlineshop“ markiert (Datum der ersten Umleitung), in _meta.unavailable genannt", (() => {
  const src = fs.readFileSync(__dirname + "/edeka-crawl.js", "utf8"), gone = rawED.items.filter(x => x.gone);
  // welche Seiten gerade fehlen, kann sich ändern → nur die Regeln prüfen
  return /const isStart = \/<title>[^\n]*Startseite/.test(src) && src.includes("no longer listed in the online shop") &&
    gone.every(x => x.unavailable === true && /^\d{4}-\d{2}-\d{2}$/.test(x.gone) && x.price > 0 && U.KEYS.some(k => x.per100[k] > 0) && !x.noData &&
      x.priceNote === "no longer listed in the online shop (since " + x.gone + ") — last known price" &&
      rawED._meta.unavailable.some(n => n.indexOf(x.name + " — nicht mehr im Onlineshop (die Produktseite leitet seit " + x.gone + " auf die Startseite um)") === 0) &&
      !!edItem(U.slugId(x.idName || x.name)) && T.edekaStatus(edItem(U.slugId(x.idName || x.name))) === "unavailable online");
})(), true);
check("_meta: Quelle, Rechenbasis (Abtropfgewicht, Bohnen in Soße mit ganzem Inhalt), Entscheidungen vom 19.–26.09., 13., 19. (drei), 20., 26., 29. und 30.10., 03., 04., 17. und 22.11. und 10.12.2026, vier Auffälligkeiten (Zucchini + 3 Proteinriegel mit Polyolen ohne Mengenangabe), kein Schalentier, 6 Tiefkühl-Gerichte, 67 Produkte ohne Ballaststoff-Angabe (seit 10.12.2026 mit den Taifun-Bratfilets, seit 22.12.2026 ohne Eat Happy)",
  /graf-ffm\.edeka\.shop/.test(rawED._meta.source) && /Abtropfgewicht/.test(rawED._meta.basis) && /Soße/.test(rawED._meta.basis) && rawED._meta.decisions.length === 26 &&
  rawED._meta.decisions.every(d => /^User ((19|20|22|24|26)[.]09|(1[39]|2[069]|30)[.]10|(0[34]|17|22)[.]11|10[.]12)[.]2026/.test(d)) && rawED._meta.anomalies.length === 4 && rawED._meta.anomalies[0].name === "EDEKA Herzstücke Gemüsenudeln Zucchini 250 g" &&
  rawED._meta.anomalies.slice(1).every(a => BARS.includes(a.name) && /Polyole/.test(a.note)) &&
  typeof rawED._meta.shellfish === "string" && Array.isArray(rawED._meta.coriander) && Array.isArray(rawED._meta.frozen) && rawED._meta.frozen.length === 6 &&
  rawED._meta.noFibre.length === 67 && EDD.items.filter(x => x.p100.fibre === 0).length >= 67 && EDD.items.length === ED_N, true);

// ── Burritos von edeka.de (User 24.09.2026) ──
const BURRITOS = [["Veggie Avocado", 606, 29.1, 63.9, 18], ["TexMex", 513, 15.6, 64.5, 25.5], ["Chicken BBQ", 540, 18.9, 64.5, 24.9]];
const burId = n => U.slugId("EDEKA Herzstücke Burrito " + n + " 300 g");
check("Burritos (User 24.09.2026): drei EDEKA-Herzstücke-Burritos von edeka.de in „Sandwiches & Wraps“ (vorher „Sandwiches“), ganze Packung 300 g; der Graf-Onlineshop führt sie nicht → kein Preis", (() => {
  return EDD.cats.find(c => c.id === "sandwiches").name === "Sandwiches & Wraps" && EDD.items.filter(x => x.cat === "sandwiches").length === 6 &&
    BURRITOS.every(([n, kcal, f, c, p]) => {
      const it = edItem(burId(n)), raw = edRaw("EDEKA Herzstücke Burrito " + n + " 300 g"), sc = it && T.edekaScale(it, it.g);
      return !!it && it.cat === "sandwiches" && it.g === 300 && it.price === null && /no price online/.test(it.priceNote) && it.ref === "edeka.de (manufacturer)" &&
        /^https:\/\/www\.edeka\.de\/sortiment\/43115011723\d\d\/$/.test(it.url) && raw.sku === it.url.split("/")[4] && raw.noOnlinePrice === true &&
        Math.abs(sc.kcal - kcal) < 0.05 && Math.abs(sc.fat - f) < 0.05 && Math.abs(sc.carbs - c) < 0.05 && Math.abs(sc.protein - p) < 0.05 &&
        sc.name === it.name && T.edekaStatus(it) === "no price online";
    }) && rawED._meta.noOnlinePrice.length === 4 && rawED._meta.noOnlinePrice.filter(n => /Burrito/.test(n)).length === 3 && T.edekaStatus(edItem(U.slugId("FRoSTA High Protein Hähnchen mit Reis & Brokkoli 500 g"))) === "price assumed" &&
    T.edekaStatus(edItem(U.slugId("Bonduelle Kidney Bohnen 400 g"))) === null;
})(), true);
check("Ohne Online-Preis: Vorschläge dürfen einen Burrito enthalten (Preis = bekannte Preise), mit Preislimit nur als 🔒-Pick; Label correction trägt einen Preis nach", (() => {
  const tex = edItem(burId("TexMex")), sc = T.edekaScale(tex, tex.g);
  const one = runED(tgt(sc.protein, sc.carbs, sc.fat), { ...edSt, maxN: 1 });
  const cap = runED({ ...tgt(sc.protein, sc.carbs, sc.fat), maxPrice: 20 }, { ...edSt, maxN: 2 });
  const lock = runED({ ...tDef, maxPrice: 6 }, { ...edState({ picks: [{ id: tex.id, g: 300, qty: 1 }] }), maxN: 2 });
  const withB = runED(tgt(60, 70, 18), { ...edSt, maxN: 2 }, null, [tex.id]);
  const okRun = one[0].items[0].id === tex.id && one[0].price === 0 &&
    cap.length > 0 && cap.every(r => r.items.every(x => x.price !== null)) &&
    lock.length > 0 && lock.every(r => r.items.some(x => x.id === tex.id && x.locked) && r.price <= 6 + 1e-9) &&
    withB.length > 0 && withB.every(r => Math.abs(r.price - Math.round(r.items.reduce((s, x) => s + (x.price || 0) * 100, 0)) / 100) < 1e-9);
  // Preis vom Etikett nachtragen: gilt dann überall, der Hinweis „no price online“ fällt weg; 0 € wird nicht gespeichert
  T.edekaSaveFix(tex.id, { ...Object.fromEntries(T.KEYS.map(k => [k, String(tex.p100[k])])), g: "300", price: "0" });
  const zero = Object.keys(T.edekaFixes()).length === 0;
  T.edekaSaveFix(tex.id, { ...Object.fromEntries(T.KEYS.map(k => [k, String(tex.p100[k])])), g: "300", price: "3.99" });
  const fixed = T.edekaById(tex.id), fixedRun = runED(tgt(sc.protein, sc.carbs, sc.fat), { ...edSt, maxN: 1 });
  const okFix = zero && fixed.price === 3.99 && fixed.priceNote === undefined && T.edekaStatus(fixed) === null &&
    JSON.stringify(Object.keys(T.edekaFixes()[tex.id]).sort()) === JSON.stringify(["at", "price"]) && fixedRun[0].price === 3.99;
  T.edekaClearFix(tex.id);
  return okRun && okFix && T.edekaById(tex.id).price === null && T.edekaValidate().length === 0;
})(), true);
check("Stöbern nur auf Klick (User 24.09.2026): ohne Suchbegriff keine Produktliste, „▾ Browse …“ klappt sie auf — mit allen Produkten der eingeschalteten Kategorien, auch über 200 (mit PrepMyMeal); Suchbegriff → Treffer, ab 24 mit „+ N more“. Warenkorb: Gramm und Mengen-Stepper je Produkt, „+ ?“ bei fehlendem Preis", (() => {
  global.__h = (type, props, ...children) => ({ type, props: props || {}, children });
  const texts = st => { const out = []; const walk = n => { if (n == null || n === false || n === true) return; if (Array.isArray(n)) return n.forEach(walk); if (typeof n !== "object") return out.push(String(n)); walk(n.children); }; walk(T.edekaExtra({ st, tg: {}, update: () => {} })); return out; };
  const cnt = (st, re) => texts(st).filter(x => re.test(x)).length;
  const kidney = U.slugId("Bonduelle Kidney Bohnen 400 g"), tex = burId("TexMex"), nBio = EDD.items.filter(x => T.matchesQuery(x.name + " " + (x.brand || ""), "bio")).length;
  const basket = edState({ mode: "track", basket: [{ id: kidney, g: 250, qty: 1 }, { id: tex, g: 300, qty: 1 }] });
  const ok = cnt(edSt, /^🔒 Lock in$/) === 0 && cnt(edSt, new RegExp("^▾ Browse the categories you switched on \\(" + ED_N + " products\\)$")) === 1 &&
    cnt(edState({ browse: true }), /^🔒 Lock in$/) === ED_N && cnt(edState({ browse: true }), /^▴ Hide the list$/) === 1 &&
    cnt(edState({ browse: true }, null, { prepMyMeal: true }), /^🔒 Lock in$/) === ED_N + 73 &&   // die ganze Liste, auch über 200 Produkte (bis 30.10.2026 abgeschnitten)
    cnt(edState(null, null, { prepMyMeal: true }), new RegExp("^▾ Browse the categories you switched on \\(" + (ED_N + 73) + " products\\)$")) === 1 &&
    cnt(edState({ q: "gyoza" }), /^🔒 Lock in$/) === 2 && cnt(edState({ q: "gyoza" }), /Browse/) === 0 && cnt(edState({ q: "gyoza" }), /more — keep typing/) === 0 &&
    nBio > 24 && cnt(edState({ q: "bio" }), /^🔒 Lock in$/) === 24 && cnt(edState({ q: "bio" }), new RegExp("^\\+ " + (nBio - 24) + " more — keep typing to narrow it down$")) === 1 &&
    cnt(edState({ mode: "track" }), /^\+ Add$/) === 0 && cnt(edState({ mode: "track", browse: true }, { skyr: false }), /^\+ Add$/) === ED_N - 10 &&
    cnt(basket, /^＋ another$/) === 0 && cnt(basket, /^−$/) === 2 &&
    cnt(basket, /^Basket total · €\d+\.\d\d \+ \?$/) === 1 && cnt(basket, /no price online/) === 1;
  global.__h = null;
  return ok && !("browse" in T.edekaLoad());
})(), true);

// ── Beeren und frisches Gemüse ohne Nährwertangabe (User 24.09.2026) ──
check("Beeren (User 24.09.2026): Driscoll's Himbeeren 125 g mit allgemeinen Himbeer-Werten (User 26.09.2026: USDA „Raspberries, raw“ #167755, nicht mehr die der TK-Himbeeren des Shops), Kulturheidelbeeren 125 g mit USDA-Werten — ohne Link und ohne Preis, weil sie online nirgends stehen", (() => {
  const rasp = edItem(U.slugId("Driscoll's Himbeeren Klasse I 125g")), rawR = edRaw("Driscoll's Himbeeren Klasse I 125g");
  const blue = edItem(U.slugId("Kulturheidelbeeren 125 g")), sr = T.edekaScale(rasp, rasp.g), sb = T.edekaScale(blue, blue.g);
  return EDD.cats.find(c => c.id === "berries").name === "Berries" &&
    !!rasp && rasp.cat === "berries" && rasp.g === 125 && rasp.price > 0 && rasp.brand === "Driscoll's" && /^https:\/\/graf-ffm\.edeka\.shop\//.test(rasp.url) &&
    !rawR.refUrl && rasp.ref === "USDA FoodData Central" && /167755/.test(rawED._meta.referenceValues["Driscoll's Himbeeren Klasse I 125g"]) &&
    !/tiefgefroren|TK/.test(rawED._meta.referenceValues["Driscoll's Himbeeren Klasse I 125g"]) &&
    rasp.p100.kcal === 52 && rasp.p100.carbs === 5.44 && rasp.p100.sugars === 4.42 && rasp.p100.fibre === 6.5 && rasp.p100.protein === 1.2 && rasp.p100.fat === 0.65 &&
    Math.abs(sr.kcal - 65) < 0.05 && Math.abs(sr.fibre - 8.1) < 0.06 &&
    !!blue && blue.cat === "berries" && blue.offline === true && blue.url === null && blue.price === null && /no price online/.test(blue.priceNote) &&
    blue.ref === "USDA FoodData Central" && blue.p100.kcal === 57 && blue.p100.carbs === 12.09 && blue.p100.fibre === 2.4 &&
    Math.abs(sb.kcal - 71.3) < 0.05 && Math.abs(sb.carbs - 15.1) < 0.05 && T.edekaStatus(blue) === "no price online" &&
    rawED._meta.offline.length === 1 && /Kulturheidelbeeren/.test(rawED._meta.offline[0]) && /171711/.test(rawED._meta.referenceValues["Kulturheidelbeeren 125 g"]);
})(), true);
check("Frisches Gemüse dazu (User 24.09.2026): EDEKA Bio Möhren Mini 200 g mit den Werten der Karottenstifte, EDEKA Herzstücke Mini Pflaumen Tomaten 250 g mit USDA „Tomatoes, grape, raw“ (Zucker und gesättigte Fettsäuren nennt USDA nicht → 0, dokumentiert)", (() => {
  const mini = edItem(U.slugId("EDEKA Bio Möhren Mini, Bio Klasse II 200g")), sticks = edItem(U.slugId("EDEKA Herzstücke Gemüse Pur Karottenstifte 250 g"));
  const tom = edItem(U.slugId("EDEKA Herzstücke Mini Pflaumen Tomaten Klasse I 250g")), st = T.edekaScale(tom, tom.g);
  return !!mini && mini.cat === "fresh_veg" && mini.g === 200 && mini.price > 0 && JSON.stringify(mini.p100) === JSON.stringify(sticks.p100) && /Karottenstifte/.test(mini.ref) &&
    !!tom && tom.cat === "fresh_veg" && tom.g === 250 && tom.price > 0 && tom.ref === "USDA FoodData Central" &&
    tom.p100.kcal === 27 && tom.p100.carbs === 3.41 && tom.p100.fibre === 2.1 && tom.p100.sugars === 0 && tom.p100.sat === 0 &&
    Math.abs(st.kcal - 67.5) < 0.05 && /321360/.test(rawED._meta.referenceValues[tom.name]) &&
    /sugars, sat/.test(rawED._meta.referenceGaps[tom.name]) && T.edekaValidate().length === 0;
})(), true);
check("Kulturheidelbeeren im Warenkorb: „no price online“, kein Link „open ↗“, Summe „+ ?“", (() => {
  global.__h = (type, props, ...children) => ({ type, props: props || {}, children });
  const texts = st => { const out = []; const walk = n => { if (n == null || n === false || n === true) return; if (Array.isArray(n)) return n.forEach(walk); if (typeof n !== "object") return out.push(String(n)); walk(n.children); }; walk(T.edekaExtra({ st, tg: {}, update: () => {} })); return out; };
  const t = texts(edState({ mode: "track", basket: [{ id: U.slugId("Kulturheidelbeeren 125 g"), g: 125, qty: 1 }] }));
  global.__h = null;
  return t.filter(x => /no price online/.test(x)).length === 1 && !t.some(x => /open ↗/.test(x)) && t.some(x => /^Basket total · €0\.00 \+ \?$/.test(x));
})(), true);

// ── Eat Happy (In-Store): eigener Tab mit dem ganzen Sortiment von eathappy.de (User 22.12.2026) ──
sect("Eat Happy (In-Store — eigener Tab, alle Produkte von eathappy.de)");
const EHC = require("./eathappy-crawl.js"), updEH = require("./eathappy-update.js");
const EH = T.RESTO_BY_KEY.eathappy;
const ehItem = name => EHD.items.find(x => x.id === ehId(name));
const ehStd = name => T.EATHAPPY_DATA.items.find(x => x.id === ehId(name));   // Box beim Standardgewicht, so wie der Optimizer sie nimmt
const ehRaw = name => rawEH.items.find(x => x.siteName === name);
const ehSt0 = T.defaultRestoState(EH);
const ehState = (extra, cats, sw, more) => ({ ...ehSt0, extra: { ...ehSt0.extra, ...(extra || {}) }, cats: { ...ehSt0.cats, ...(cats || {}) }, sw: { ...ehSt0.sw, ...(sw || {}) }, ...(more || {}) });
const runEH = (t, st, ex, inc) => T.runOptimize(EH, t, "macros", {}, st || ehSt0, new Set(ex || []), new Set(inc || []));
const ehTgt = x => tgt(x.protein, x.carbs, x.fat);                             // Ziel genau auf diese Box
const ehRender = f => { global.__h = (type, props, ...children) => ({ type, props: props || {}, children }); try { return f(); } finally { global.__h = null; } };
const ehTexts = n => { const out = []; const walk = x => { if (x == null || x === false || x === true) return; if (Array.isArray(x)) return x.forEach(walk); if (typeof x !== "object") return out.push(String(x)); if (x.props && x.props.label != null) out.push("[" + x.props.label + (x.props.active ? "*" : "") + "]"); walk(x.children); }; walk(n); return out; };
const ehFind = (n, pred) => { const hits = []; const walk = x => { if (x == null || typeof x !== "object") return; if (Array.isArray(x)) return x.forEach(walk); if (pred(x)) hits.push(x); walk(x.children); }; walk(n); return hits; };
// Tab-Zustand mit echtem update: ctx() liefert den Kontext der App, st den aktuellen Stand
const ehApp = start => { let st = start || ehSt0; const app = { get st() { return st; }, ctx: () => ({ R: EH, st, tg: {}, targets: tDef, mode: "macros", prefs: {}, inc: new Set(), ex: new Set(), update: fn => { st = Object.assign({}, st, fn(st)); } }) }; return app; };

check("Registry: Eat Happy (In-Store) — eigener Reiter „wie für alle anderen Restaurants“ (User 22.12.2026) zwischen Block House und Edeka Graf, à la carte, accurate, eigene Listen; „No tuna“ AN, „No fish“ AUS; dabei in All/Accurate, Suche und Freunde-Version, nicht im Link „Compleat + Edeka“; validateRegistry meldet nichts", (() => {
  const i = T.RESTAURANTS.indexOf(EH), keys = v => T.visibleTabs(T.SHARE_VIEWS[v]).restos.map(r => r.key), fv = T.visibleTabs(T.SHARE_VIEWS.friends);
  const all = T.optimizeAll(tDef, "macros", {}, 5, false), acc = T.optimizeAll(tDef, "macros", {}, 5, true);
  return !!EH && EH.name === "Eat Happy (In-Store)" && EH.kind === "ac" && EH.platform === "In-Store" && EH.accurate === true && EH.maxN === 5 && !EH.skipAll && !EH.exclusionKey && !EH.guideLabel &&
    T.RESTAURANTS[i - 1].key === "blockhouse" && T.RESTAURANTS[i + 1] === ED && /^EAT HAPPY · /.test(EH.label) && EH.switches.map(s => s.id + ":" + s.def).join() === "noTuna:true,noFish:false" &&
    [all, acc].every(a => a.filter(r => r._resto === "eathappy").length === 1) && typeof all.find(r => r._resto === "eathappy").price === "number" &&
    keys("friends").includes("eathappy") && fv.restos.find(r => r.key === "eathappy").name === EH.name && !keys("compleat").includes("eathappy") && !keys("compleat-only").includes("eathappy") &&
    T.viewSearchIndex(T.SHARE_VIEWS.friends).some(x => x.resto === EH.name) && T.validateRegistry(T.RESTAURANTS).length === 0 && T.ehValidate().length === 0;
})(), true);
check("EATHAPPY-Block = eathappy-update.js(data/eathappy-raw.json) (Block aktuell)", (() => {
  const d = updEH.buildData(rawEH);
  return JSON.stringify(d.cats) === JSON.stringify(EHD.cats) && JSON.stringify(d.items) === JSON.stringify(EHD.items) && JSON.stringify(d.leftOut) === JSON.stringify(EHD.leftOut) &&
    d.asOf === EHD.asOf && EHD.asOf === rawEH._meta.fetchedAt.slice(0, 10) && d.listed === EHD.listed;
})(), true);
check("Alle Produkte der Website (User 22.12.2026: „Wirklich alle. Nur die nicht, die konkret Garnelen enthalten — Spuren von ist okay“): die Produktliste ist vollständig gelesen (= Sitemap), jedes Produkt ohne Krebs-/Weichtiere in der Allergenliste ist im Tracker, dazu die mit Surimi (User 22.12.2026: „Surimi ist okay“); jedes andere nicht — mit Grund (Garnele, nur Allergenliste)", (() => {
  const L = EHD.leftOut, out = rawEH.items.filter(x => x.shellfish), inn = rawEH.items.filter(x => !x.shellfish && !(x.limitedUntil && x.limitedUntil < EHD.asOf));
  const crust = x => /krebstier|weichtier/i.test(x.allergens || "");
  return rawEH._meta.listing.products === rawEH.items.length && EHD.listed === rawEH.items.length && EHD.items.length === inn.length && inn.length >= 90 && new Set(rawEH.items.map(x => x.url)).size === rawEH.items.length &&
    inn.every(x => (x.surimi ? crust(x) && !x.noShellfish : !crust(x) && x.noShellfish === true) && !!EHD.items.find(y => y.id === U.slugId(x.name))) && out.every(x => crust(x) && !x.surimi && !EHD.items.some(y => y.id === U.slugId(x.name))) &&
    Object.keys(L).join() === "shrimp,allergen" && L.shrimp.length + L.allergen.length === out.length &&
    // die genannten Beispiele: Nigiri Ebi, Sommerrolle Ebi → Garnele, draußen — auch wenn die Box zusätzlich Surimi hat (California Dreamer)
    ["Big Happy Box", "Sommerrolle Ebi", "California Ebi Gurke"].every(n => L.shrimp.includes(n)) && out.filter(x => /surimi/i.test(x.description)).every(x => x.shellfishWhy === "shrimp") &&
    out.filter(x => x.shellfishWhy === "allergen").every(x => !/garnele|surimi|\bebi\b/i.test(x.description + " " + x.pieces.join(" "))) &&
    // „Spuren von Krebstieren“ allein schließt nichts aus
    inn.filter(x => /Krebstier/.test(x.traces || "")).length > 80 && !!ehItem("Futo Nigiri Box") && /Krebstieren/.test(ehRaw("Futo Nigiri Box").traces);
})(), true);
check("Namen wie auf der Website (ohne „Eat Happy“ davor — das sagt schon der Reiter); die ids tragen weiter „eat_happy_“, dieselben wie in den Pre-selected meals und in früher gespeicherten Listen", EHD.items.every(x => x.name === rawEH.items.find(y => U.slugId(y.name) === x.id).siteName && !/^Eat Happy/.test(x.name) && /^eat_happy_/.test(x.id) && x.id === ehId(x.name)) &&
  new Set(EHD.items.map(x => x.name)).size === EHD.items.length && T.MEALS.meals.flatMap(m => m.items).filter(x => x.eathappy).every(x => EHD.items.some(y => y.id === x.id)), true);
check("„California …“ ist kein Schalentier, wenn die Allergenliste es ausschließt (noShellfish) — sonst fehlten alle California-Rollen in Vorschlägen und Suche; jedes andere Schalentier-Wort im Namen greift weiter, ohne geprüfte Allergenliste bleibt die Regel", (() => {
  const cali = EHD.items.filter(x => /california/i.test(x.name));
  return cali.length > 20 && EHD.items.every(x => (x.noShellfish === true) !== (x.surimi === true) && !T.isShellfish(x) && !T.isShellfish(T.ehBox(x))) && cali.every(x => T.isShellfish({ name: x.name })) &&
    T.isShellfish({ name: "California Ebi Gurke", noShellfish: true }) && T.isShellfish({ name: "California Roll", noShellfish: true, shellfish: true }) && T.isShellfish({ name: "California Roll" }) &&
    // Surimi: dieselbe Ausnahme für das Wort „California“, mehr nicht
    !T.isShellfish({ name: "California Klassik Masago", surimi: true }) && T.isShellfish({ name: "California Ebi Surimi", surimi: true }) && T.isShellfish({ name: "California Roll", surimi: true, shellfish: true }) &&
    cali.every(x => T.SEARCH_INDEX.some(y => y.resto === EH.name && y.name === x.name + " (" + x.g + " g typ.)"));
})(), true);
check("Surimi (User 22.12.2026: „Surimi ist okay, ist ja Weißfisch“): Produkte, deren „Krebstiere“ nur vom Surimi kommen, sind ganz normal im Tracker — Vorschläge, Baukasten, Listen, Such-Index —, nie mit Garnele, anderem Schalentier oder Weichtieren; Detail-Panel, Suche und Bestellung im Baukasten sagen mit ⚠, dass die Allergenliste Krebstiere nennt, bei allen anderen Produkten nicht", (() => {
  const sur = EHD.items.filter(x => x.surimi), src = rawEH.items.filter(x => x.surimi), note = "⚠ contains surimi — its allergen list names crustaceans";
  const other = /garnele|\bebi\b|shrimp|krabbe|hummer|languste|muschel|tintenfisch|calamar|oktopus|weichtier/i;
  const rain = ehStd("Rainbow Lachs"), masago = ehStd("California Klassik Masago"), plain = ehStd("California Lachs Avocado"), one = { maxN: 1 };
  const best = x => runEH(ehTgt(x), ehState(null, null, null, one))[0].items[0].id;
  const panel = x => ehTexts(ehRender(() => EH.itemExtra(x, 0, ehApp().ctx()))).join(" "), build = extra => ehTexts(ehRender(() => EH.renderExtra(ehApp(ehState({ build: true, ...extra })).ctx()))).join(" ");
  return sur.length === src.length && sur.length > 0 && src.every(x => /krebstier/i.test(x.allergens) && /surimi/i.test(x.description) && !other.test([x.siteName, x.description, x.allergens, ...x.pieces].join(" ")) && x.fish === true && !x.shellfish) &&
    rain.surimi === true && masago.surimi === true && rain.g === 254 && [[rain.kcal, 411.5], [rain.protein, 17.3], [rain.carbs, 58.4], [rain.fat, 11.7]].every(([a, b]) => Math.abs(a - b) < 0.06) &&
    best(rain) === rain.id && best(masago) === masago.id && !runEH(ehTgt(rain), ehState(null, null, { noFish: true }, one)).some(r => r.items.some(x => x.surimi)) &&
    [panel(rain), build({ q: "rainbow lachs" }), build({ boxes: [{ id: rain.id }] })].every(t => t.includes(note)) && ![panel(plain), build({ q: "california lachs avocado" }), build({ boxes: [{ id: plain.id }] })].some(t => /surimi|crustacean/i.test(t)) &&
    T.ehWarn({ surimi: true, warn: "x" }) === note.slice(2) + " · x" && T.ehWarn({ warn: "x" }) === "x" && T.ehWarn({}) === null &&
    sur.every(x => T.includablesFor(EH).some(y => y.id === x.id) && T.SEARCH_INDEX.some(y => y.resto === EH.name && y.name.indexOf(x.name + " (") === 0)) && T.searchItems("rainbow lachs").length > 0;
})(), true);
check("Sieben Kategorien, jedes Produkt genau einmal: Bowls, gemischte Boxen, California/Futo, Maki/Nigiri/Sashimi, Wraps & Snacks, Desserts, Platten — die Mixe einer Rollenart stehen bei ihren Rollen; alle Chips an außer Desserts (wie bei McDonald's)", (() => {
  const by = id => EHD.items.filter(x => x.cat === id).map(x => x.name);
  return EHD.cats.map(c => c.name + ":" + c.on).join("|") === "Bowls:true|Mixed boxes:true|California & futo rolls:true|Maki, nigiri & sashimi:true|Wraps & snacks:true|Desserts:false|Platters:true" &&
    EHD.cats.map(c => c.id).join() === "eh_bowls,eh_boxes,eh_california,eh_maki,eh_snacks,eh_desserts,eh_platters" && JSON.stringify(EHC.CATS) === JSON.stringify(rawEH.cats) &&
    by("eh_bowls").includes("Poké Bowl Premium") && by("eh_boxes").includes("Sake Box") && by("eh_california").includes("Happy California Mix") && by("eh_maki").includes("Maki Mix Lachs Tuna Groß") &&
    by("eh_snacks").includes("Chicken Katsu Wrap") && by("eh_snacks").includes("Gyoza Vegan") && by("eh_desserts").includes("Mango Sticky Rice") && by("eh_platters").includes("Magic Sushi Love") &&
    EHD.cats.reduce((a, c) => a + by(c.id).length, 0) === EHD.items.length && EH.data.cats === EHD.cats && ehSt0.cats.eh_bowls === true && ehSt0.cats.eh_desserts === false;
})(), true);
const EH_BOXES = [   // Name, Standardgewicht (g), Boxpreis (€), Werte der ganzen Box: kcal, Eiweiß, KH, Fett (eathappy.de, 22.12.2026; die ersten sieben unverändert seit 24.09.2026)
  ["Chicken Karaage Donburi", 341, 8.99, 583.1, 19.4, 95.5, 12.6], ["Donburi Lachs Avocado", 362, 9.49, 590.1, 21.4, 90.5, 14.8],
  ["Chicken Katsu Donburi", 366, 8.99, 658.8, 17.6, 120.8, 11], ["Poké Bowl Lachs", 403, 9.99, 665, 20.2, 92.7, 23],
  ["Poké Bowl Vegan", 419, 9.49, 691.4, 15.1, 104.8, 23.5], ["Lachs Avocado Trio", 290, 10.99, 464, 17.4, 69.6, 11.6],
  ["Futo Nigiri Box", 349, 12.99, 575.9, 22.7, 87.3, 14.7],
  ["Sunset Box", 385, 14.99, 627.6, 25.4, 84.7, 20], ["California Lachs Avocado", 236, 8.99, 410.6, 14.2, 51.9, 15.6], ["Sashimi Lachs", 120, 11.99, 208.8, 21.6, 2.9, 12],
  ["Tuna Wakame Wrap", 379, 8.99, 792.1, 22.4, 113.7, 27.7], ["Yakitori Spieße", 126, 4.99, 225.5, 23.9, 17.6, 6.3], ["Magic Sushi Love", 1656, 74.99, 2699.3, 94.4, 380.9, 82.8],
  ["Mochi Mango", 64, 3.49, 179.2, 1.2, 28.2, 6.1]];
check("Werte: je 100 g laut Produktseite (ganzer Boxinhalt inkl. Saucen) × Standardgewicht, Preis = Shop-Preis der Produktliste; die 7 Boxen vom 24.09.2026 behalten id, Gewicht, Preis und Werte; 14 Beispiele von der Platte bis zum Mochi",
  EH_BOXES.every(([n, g, price, kcal, p, c, f]) => {
    const it = ehItem(n), raw = ehRaw(n), sc = ehStd(n);
    return !!it && it.g === g && it.price === price && raw.price === price && Math.abs(sc.kcal - kcal) < 0.06 && Math.abs(sc.protein - p) < 0.06 && Math.abs(sc.carbs - c) < 0.06 && Math.abs(sc.fat - f) < 0.06;
  }) && EHD.items.every(x => { const r = rawEH.items.find(y => U.slugId(y.name) === x.id); return x.p100.fibre === 0 && x.g === r.packG && x.g > 0 && x.price === r.price && x.price > 0 && x.url === r.url && T.KEYS.every(k => x.p100[k] === U.round(r.per100[k], 2)) &&
    /^https:\/\/www\.eathappy\.de\/produkte\/[a-z0-9-]+\/$/.test(x.url); }) && T.EATHAPPY_DATA.items.length === EHD.items.length, true);
check("Die Gramm-Zahl ist bei jedem Produkt anpassbar (User 22.12.2026: „die gramm zahl sollte wie immer anpassbar sein“): alle Werte folgen, Boxpreis und Name bleiben; leeres oder ungültiges Feld = Standardgewicht, Komma-Gramm gehen, die Bestellliste nennt das Gewicht („224 g typ.“ bzw. „240 g“)", (() => {
  const every = EHD.items.every(x => { const g = Math.round(x.g * 1.07), a = T.ehBox(x), b = T.ehBox(x, String(g));
    return a.g === x.g && a.std === x.g && a.name === x.name && a.orderNote === x.g + " g typ." && a.raw === undefined && b.name === x.name && b.price === x.price && b.g === g && b.std === x.g && b.orderNote === g + " g" && b.raw === String(g) &&
      T.KEYS.every(k => Math.abs(b[k] - Math.round(x.p100[k] * g / 10) / 10) < 1e-9); });
  const it = ehItem("Chicken Karaage Donburi"), more = T.ehBox(it, "355"), S = v => T.ehBox(it, v);
  return every && Math.abs(more.kcal - 607.1) < 0.05 && Math.abs(more.protein - 20.2) < 0.05 && more.price === 8.99 && S("355.5").g === 355.5 && S(355).g === 355 &&
    ["", "abc", "-5", "0", null, undefined].every(v => S(v).g === 341 && S(v).kcal === 583.1) && S("").raw === "" && S("99999").g === 9999 && T.ehGram("12.34") === 12.3 && T.ehGram(" ") === null;
})(), true);
check("Detail-Panel eines Vorschlags: je Box ein Gramm-Feld (Hook itemExtra) — Eingabe rechnet Box, Summe und Bestellliste neu, die übrigen Boxen, Preis und markierte Karte bleiben; Feld leeren → wieder das Standardgewicht, das daneben steht; Link zur Produktseite", (() => {
  const res = runEH(tDef)[0], app = ehApp({ ...ehSt0, sel: res }), n0 = res.nutrition;
  const row = i => ehRender(() => EH.itemExtra(app.st.sel.items[i], i, app.ctx())), input = i => ehFind(row(i), x => x.type === "input")[0];
  const ok0 = res.items.length >= 2 && res.items.every((x, i) => input(i).props.type === "number" && input(i).props.value === x.g && ehTexts(row(i)).includes("g typ.") && ehFind(row(i), y => y.type === "a")[0].props.href === ehItem(x.name).url);
  const a = res.items[0], src = EHD.items.find(x => x.id === a.id), g = src.g + 20;
  input(0).props.onChange({ target: { value: String(g) } });
  const s1 = app.st.sel, b = s1.items[0], ok1 = b.g === g && b.kcal === Math.round(src.p100.kcal * g / 10) / 10 && s1.items.slice(1).every((x, i) => x === res.items[i + 1]) &&
    T.KEYS.every(k => s1.nutrition[k] === T.sumN(s1.items, 1)[k]) && s1.nutrition.kcal > n0.kcal && s1.price === res.price && T.resultKey(s1) === T.resultKey(res) && input(0).props.value === String(g) &&
    ehTexts(row(0)).includes("g · typ. " + src.g) && T.orderStepsFor(EH, s1).some(x => x.v === a.name + " — " + g + " g");
  input(0).props.onChange({ target: { value: "" } });
  const s2 = app.st.sel, ok2 = s2.items[0].g === src.g && JSON.stringify(s2.nutrition) === JSON.stringify(n0) && input(0).props.value === "" && ehTexts(row(0)).includes("g · typ. " + src.g);
  return ok0 && ok1 && ok2 && res.items[0].raw === undefined && typeof EH.itemsHint === "string" && /type in the grams from the label/.test(EH.itemsHint) &&
    SCRIPT.includes("R.itemExtra&&R.itemExtra(x,xi,ctx)") && SCRIPT.includes("R.itemsHint&&h(") && SCRIPT.includes("(R.priceSource||R.platform+\" menu prices, no fees\")");
})(), true);
check("Vorschläge sofort und nur aus Eat Happy: Standardziele → passende Boxen mit Preis = Summe der Boxpreise, ohne Thunfisch und Desserts; dieselbe Box auch mehrfach; Max. items, Preislimit, Kategorie-Chips, „No tuna“ aus, „No fish“ an", (() => {
  const free = runEH(tDef), cents = r => Math.round(r.items.reduce((s, x) => s + x.price * 100, 0)) / 100, src = x => EHD.items.find(y => y.id === x.id);
  const noFish = runEH(tDef, ehState(null, null, { noFish: true })), tunaT = ehTgt(ehStd("Sashimi Thunfisch")), only = runEH(tDef, ehState(null, Object.fromEntries(EHD.cats.map(c => [c.id, c.id === "eh_maki"]))));
  const mochi = ehTgt(ehStd("Mochi Mango")), one = { maxN: 1 };
  return free.length === 20 && free.every(r => r.items.every(x => !!src(x) && !src(x).tuna && x.cat !== "eh_desserts") && Math.abs(r.price - cents(r)) < 1e-9 && r.items.length <= 5) && free[0].score < 0.5 &&
    free.some(r => new Set(r.items.map(x => x.id)).size < r.items.length) && runEH(tDef, ehState(null, null, null, { maxN: 2 })).every(r => r.items.length <= 2) &&
    runEH({ ...tDef, maxPrice: 15 }).length > 0 && runEH({ ...tDef, maxPrice: 15 }).every(r => r.price <= 15 + 1e-9) && only.length > 0 && only.every(r => r.items.every(x => x.cat === "eh_maki")) &&
    noFish.length > 0 && noFish.every(r => r.items.every(x => !src(x).fish)) && runEH(tunaT, ehState(null, null, { noTuna: false }, one))[0].items[0].id === ehId("Sashimi Thunfisch") && runEH(tunaT, ehState(null, null, null, one)).every(r => !src(r.items[0]).tuna) &&
    runEH(mochi, ehState(null, null, null, one)).every(r => r.items[0].cat !== "eh_desserts") && runEH(mochi, ehState(null, { eh_desserts: true }, null, one))[0].items[0].id === ehId("Mochi Mango");
})(), true);
check("„Must include“ und „Exclude items“ mit eigener Liste: Pflicht-Box in jedem Vorschlag (auch Thunfisch und Desserts), ausgeschlossene nie; Kalorien-Modus; All restaurants nimmt die eigenen Listen; Order Guide mit Menge und Gewicht", (() => {
  const inc = T.includablesFor(EH), exc = T.excludablesFor(EH), sake = ehId("Sake Mix"), sash = ehId("Sashimi Thunfisch"), mo = ehId("Mochi Mango");
  const top = runEH(tDef)[0], must = runEH(tDef, null, null, [sash, mo]), ex = runEH(tDef, null, [...new Set(top.items.map(x => x.id))]), cal = T.runOptimize(EH, kcalT(450), "calories", { hp: true, lf: true }, ehSt0, new Set(), new Set());
  const all = T.optimizeAll(tDef, "macros", {}, 5, false, [EH], {}, { eathappy: [sake] })[0], out = T.optimizeAll(tDef, "macros", {}, 5, false, [EH], { eathappy: top.items.map(x => x.id) })[0];
  const steps = T.orderStepsFor(EH, { items: [T.ehBox(ehItem("Sake Mix")), T.ehBox(ehItem("Yakitori Spieße")), T.ehBox(ehItem("Yakitori Spieße")), T.ehBox(ehItem("Yakitori Spieße"), "130")] });
  return inc.length === EHD.items.length && exc.length === EHD.items.length && inc.every(x => x.role === "item") && inc.find(x => x.id === sake).name === "Sake Mix" && exc.find(x => x.id === sake).group === "Mixed boxes" &&
    must.length > 0 && must.every(r => [sash, mo].every(id => r.items.some(x => x.id === id))) && ex.length > 0 && ex.every(r => r.items.every(x => !top.items.some(y => y.id === x.id))) &&
    cal.length > 0 && Math.abs(cal[0].nutrition.kcal - 450) < 45 && all.items.some(x => x.id === sake) && out.items.every(x => !top.items.some(y => y.id === x.id)) &&
    steps.map(x => x.l + x.v).join("|") === "1×Sake Mix — 224 g typ.|2×Yakitori Spieße — 126 g typ.|1×Yakitori Spieße — 130 g" && T.runOptimize(EH, tDef, "macros", {}, ehSt0, new Set(), new Set(["eat_happy_gibtsnicht"])).missing.join() === "eat_happy_gibtsnicht";
})(), true);
check("Nie von selbst vorgeschlagen (pick): Minze/Koriander im Namen (Abneigungen, User 13.09.2026) und der eingelegte Ingwer als reine Beilage; befristete Produkte nach ihrem letzten Tag nicht mehr — als Pflicht und im Baukasten gehen sie", (() => {
  const picks = EHD.items.filter(x => x.pick), ing = ehStd("Ingwer"), allCats = Object.fromEntries(EHD.cats.map(c => [c.id, true])), one = { maxN: 1 };
  const near = runEH(tgt(0, 1.7, 0), ehState(null, allCats, null, one)), must = runEH(tDef, ehState(null, null, null, { maxN: 3 }), null, [ing.id]), build = T.ehBuildResult([{ id: ing.id, g: "20" }], tDef, "macros", {});
  // abgelaufen: das Item der Registry befristen, Vorschlag und Pflicht prüfen, zurücksetzen
  const box = ehStd("Futo Nigiri Box"); box.until = "2020-01-31";
  const gone = runEH(ehTgt(box), ehState(null, null, null, one)), asked = runEH(ehTgt(box), ehState(null, null, null, one), null, [box.id]);
  delete box.until; const again = runEH(ehTgt(box), ehState(null, null, null, one));
  return picks.every(x => /minze|mint|koriander/i.test(x.name) || x.id === ing.id) && picks.length >= 1 && ing.pick === true && EHD.items.filter(x => /\bmint\b/i.test(x.name)).every(x => x.pick === true) &&
    near.every(r => r.items.every(x => !x.pick)) && [tDef, tgt(40, 60, 20), tgt(30, 90, 18)].every(t => runEH(t, ehState(null, allCats)).every(r => r.items.every(x => !x.pick))) && must.length > 0 && must.every(r => r.items.some(x => x.id === ing.id)) && build.items[0].g === 20 &&
    gone.length > 0 && gone.every(r => r.items[0].id !== box.id) && asked[0].items[0].id === box.id && again[0].items[0].id === box.id &&
    T.isExpired({ until: "2026-12-26" }, "2026-12-27") && !T.isExpired({ until: "2026-12-26" }, "2026-12-26") && !T.isExpired({}, "2026-12-27") && !T.isExpired(null);
})(), true);
check("Hinweise je Produkt: befristet („only available until …“), nur an ausgewählten Standorten, auf eathappy.de ausverkauft, Koriander/Minze, „serves about 4“ bei Platten — in Panel und Baukasten", (() => {
  const S = o => T.ehStatus(o), flags = rawEH.items.filter(y => !y.shellfish).every(r => { const y = EHD.items.find(z => z.id === U.slugId(r.name)); return !y || ((y.until || null) === (r.limitedUntil || null) && !!y.selected === !!r.selectedStores && !!y.unavailable === !!r.unavailable && (y.herbs || null) === (r.herbs || null) && (y.serves || null) === (r.serves || null)); });
  const love = ehTexts(ehRender(() => EH.itemExtra(ehStd("Magic Sushi Love"), 0, ehApp().ctx()))).join(" "), rows = ehTexts(ehRender(() => EH.renderExtra(ehApp(ehState({ build: true, q: "magic sushi love" })).ctx()))).join(" ");
  return flags && S({ until: "2999-12-31" }) === "only available until 31.12.2999" && S({ until: "2020-01-31" }) === "was only available until 31.01.2020" && S({ selected: true, herbs: "mint" }) === "only at selected counters · contains mint" &&
    S({ unavailable: true }) === "sold out on eathappy.de" && S({}) === null && /serves about 4/.test(love) && /serves about 4/.test(rows) && /serves about 2–3/.test(rows) && ehItem("Sommerrolle Vegan").herbs === "coriander" && ehItem("Chicken Glasnudelsalat Vietnamese Style").herbs === "coriander";
})(), true);
check("Fisch und Thunfisch laut Allergenliste: jede Box mit Lachs/Thunfisch zählt als Fisch, „vegane Thunfischfüllung“ nicht", (() => {
  const veg = ehItem("Happy California Vegan Mix"), tuna = EHD.items.filter(x => x.tuna);
  return rawEH.items.every(x => !!x.fish === /\bFische?\b/i.test(x.allergens || "")) && /Thunfisch/i.test(ehRaw("Happy California Vegan Mix").description) && !veg.fish && !veg.tuna && tuna.length > 10 && tuna.every(x => x.fish) &&
    ["Sashimi Thunfisch", "Tuna Wakame Wrap", "Lachs Tuna Mix", "Poké Bowl Premium"].every(n => ehItem(n).tuna === true) && ["Donburi Lachs Avocado", "Poké Bowl Lachs", "Lachs Avocado Trio", "Futo Nigiri Box"].every(n => ehItem(n).fish === true && !ehItem(n).tuna);
})(), true);
check("Unstimmige Angaben der Website: Rainbow Mango mit den kcal aus den eigenen kJ (620 kJ = 148,2 statt gedruckter 184 kcal je 100 g; die Makros ergeben 146) — im Panel vermerkt; die beiden Salz-Ausreißer unverändert mit ⚠; alle übrigen Produkte stimmig", (() => {
  const rm = ehItem("Rainbow Mango"), raw = ehRaw("Rainbow Mango"), dy = ehItem("Donburi Yakitori Hühnchen"), ct = ehItem("California Teriyaki Crunch");
  const M = rawEH._meta, plain = EHD.items.every(x => U.checkItem({ ...x.p100 }).length === 0), txt = n => ehTexts(ehRender(() => EH.itemExtra(ehStd(n), 0, ehApp().ctx()))).join(" ");
  return raw.siteValues.kcal === 184 && raw.siteValues.kj === 620 && rm.p100.kcal === 148.2 && /184 kcal/.test(rm.fix) && /620 kJ/.test(rm.fix) && Object.keys(M.corrections).join() === "Rainbow Mango" && Math.abs(ehStd("Rainbow Mango").kcal - 386.8) < 0.06 &&
    dy.p100.salt === 4.6 && ct.p100.salt === 5 && [dy, ct].every(x => /salt figure on eathappy\.de/.test(x.warn)) && Object.keys(M.suspicious).length === 2 && EHD.items.filter(x => x.warn).length === 2 && EHD.items.filter(x => x.fix).length === 1 && plain &&
    /⚠ the salt figure on eathappy\.de \(4\.6 g per 100 g\) looks far too high/.test(txt("Donburi Yakitori Hühnchen")) && /counted with 148 kcal/.test(txt("Rainbow Mango")) && !/⚠/.test(txt("Rainbow Mango")) && M.anomalies.length >= 3;
})(), true);
check("Hinweistext: ganzes Sortiment mit Stand, nicht jede Theke hat jede Box, Gramm vom Etikett, Ballaststoffe 0, wie viele Produkte wegen Krebstieren fehlen (Garnele, Allergenliste) und dass die mit Surimi drin sind; „Build my order“ nur in der vollen App; Fußzeile und Preis-Hinweise nennen eathappy.de", (() => {
  const L = EHD.leftOut, on = T.ehNote(true), off = T.ehNote(false);
  return on.includes("The whole range of eathappy.de (" + EHD.items.length + " products, " + T.deDate(EHD.asOf) + ")") && /differs from store to store/.test(on) && /Fibre is not declared and shows 0/.test(on) &&
    on.includes("Left out: " + (L.shrimp.length + L.allergen.length) + " products that contain crustaceans (" + L.shrimp.length + " with shrimp, " + L.allergen.length + " by its allergen list). " +
      EHD.items.filter(x => x.surimi).length + " products with surimi are in, marked ⚠: surimi is fish, but their allergen list names crustaceans.") &&
    /tap a suggestion or use “Build my order” and type in the grams from the label/.test(on) && /tap a suggestion and type in the grams from the label/.test(off) && !/Build my order/.test(off) &&
    EH.note(ehSt0) === on && EH.note(ehState({ build: true })) === T.EH_BUILD_NOTE && EH.footer.endsWith(T.deDate(EHD.asOf)) && /eathappy\.de/.test(EH.footer) && EH.priceHint.includes(EH.priceSource) && /eathappy\.de/.test(EH.priceSource);
})(), true);
check("„Build my order“ (nur volle App): Umschalter, Suche, Kategorien; jede Box eine eigene Zeile mit Gramm-Feld, „＋ another“ und ✕; Summe, Preis und Bestellliste genau aus den eigenen Boxen; „+ Add“ leert die Suche; Vorschläge, Schalter und Listen ruhen", (() => {
  T.lsSet(T.LS.eathappyBuild, null);
  const app = ehApp(), tree = () => ehRender(() => EH.renderExtra(app.ctx())), btns = t => ehFind(tree(), n => n.type === "button" && n.children[0] === t), inputs = () => ehFind(tree(), n => n.type === "input" && n.props.type === "number");
  const top = ehRender(() => EH.configTop(app.ctx())), start = EH.renderExtra(app.ctx()) === null && EH.hideResults(app.st) === false && EH.configHide(app.st) === false && EH.controls(app.st) === null;
  ehFind(top, n => n.type === "button")[1].props.onClick();
  const inBuild = app.st.extra.build === true && EH.hideResults(app.st) && EH.configHide(app.st) && JSON.stringify(EH.controls(app.st)) === '{"switches":false,"include":false,"exclude":false}' && ehTexts(tree()).some(t => /^Nothing added yet/.test(t)) && btns("+ Add").length === 0;
  // Suche: Treffer nach Länge, „+ Add“ nimmt die Box auf und leert die Suche
  ehFind(tree(), n => n.type === "input" && n.props.type === "text")[0].props.onChange({ target: { value: "sake mix" } });
  const names = ehFind(tree(), n => n.type === "button" && n.children[0] === "+ Add").length, hit = ehTexts(tree()), found = names >= 2 && hit.indexOf("Sake Mix") >= 0 && hit.indexOf("Sake Mix") < hit.indexOf("Sake Box");   // Name vor Kategorie („Mixed boxes“)
  btns("+ Add")[0].props.onClick();
  const added = app.st.extra.boxes.length === 1 && app.st.extra.q === "" && app.st.extra.boxes[0].id === ehId("Sake Mix") && app.st.extra.boxes[0].g === undefined;
  // Kategorie aufklappen, zweite Box, „＋ another“, eigenes Gewicht für die mittlere, erste entfernen
  ehFind(tree(), n => n.type === "button" && ehTexts(n).join("").includes("▸ Wraps & snacks"))[0].props.onClick();
  const rows = ehFind(tree(), n => n.type === "button" && n.children[0] === "+ Add").length === EHD.items.filter(x => x.cat === "eh_snacks").length;
  btns("+ Add")[EHD.items.filter(x => x.cat === "eh_snacks").findIndex(x => x.name === "Yakitori Spieße")].props.onClick();
  btns("＋ another")[1].props.onClick(); inputs()[1].props.onChange({ target: { value: "131.5" } });
  const three = app.st.extra.boxes.map(b => b.id + "@" + (b.g || "")).join("|") === [ehId("Sake Mix") + "@", ehId("Yakitori Spieße") + "@131.5", ehId("Yakitori Spieße") + "@"].join("|");
  const r = T.ehBuildResult(app.st.extra.boxes, tDef, "macros", {}), txt = ehTexts(tree()), n = r.nutrition;
  const sums = Math.abs(n.kcal - (358.4 + 235.4 + 225.5)) < 0.06 && Math.abs(r.price - (9.49 + 2 * 4.99)) < 1e-9 && txt.includes("Your order") && txt.includes("Sake Mix + 2× Yakitori Spieße") && txt.some(t => t === "Total: " + Math.round(n.kcal) + " kcal · P " + n.protein + " · C " + n.carbs + " · F " + n.fat + " · " + T.bowlEuro(r.price)) &&
    ehFind(tree(), x => x.type === T.OrderGuide)[0].props.steps.map(s => s.l + s.v).join("|") === "1×Sake Mix — 224 g typ.|1×Yakitori Spieße — 131.5 g|1×Yakitori Spieße — 126 g typ." && ehFind(tree(), x => x.type === T.CopyNutrition)[0].props.n.kcal === n.kcal && ehFind(tree(), x => x.type === T.MacroBars).length === 1;
  const saved = JSON.stringify(T.lsGet(T.LS.eathappyBuild, null).boxes) === JSON.stringify(app.st.extra.boxes), again = T.ehBuildLoad();
  btns("✕")[0].props.onClick(); const removed = app.st.extra.boxes.length === 2 && app.st.extra.boxes[0].g === "131.5";
  btns("Clear")[0].props.onClick(); const cleared = app.st.extra.boxes.length === 0 && T.lsGet(T.LS.eathappyBuild, null).boxes.length === 0;
  T.lsSet(T.LS.eathappyBuild, null);
  return start && ehTexts(top).join("|") === "🎯 Suggest orders|🛠 Build my order" && inBuild && found && added && rows && three && sums && saved && again.build === false && again.boxes.length === 3 && again.boxes[1].g === "131.5" && removed && cleared && T.compleatBuilderAvailable(T.SHARE_VIEWS.friends) === false;
})(), true);
check("„Build my order“, Speicher und Grenzen: fra_eathappy_build bereinigt geladen (unbekannte Produkte raus, leere und kaputte Gramm → Standardgewicht), höchstens 30 Boxen, Suche zeigt 24 Treffer und sagt, wie viele fehlen, ohne Treffer ein Hinweis; der Modus wird nicht gespeichert", (() => {
  T.lsSet(T.LS.eathappyBuild, { build: true, boxes: [{ id: ehId("Sake Mix"), g: "" }, { id: "gibtsnicht" }, null, { id: ehId("Ingwer"), g: "abc" }, { id: ehId("Sake Box"), g: "400" }] });
  const l = T.ehBuildLoad(); T.lsSet(T.LS.eathappyBuild, "kaputt"); const bad = T.ehBuildLoad(); T.lsSet(T.LS.eathappyBuild, null);
  const many = ehApp(ehState({ build: true, boxes: Array.from({ length: 40 }, () => ({ id: ehId("Sake Mix") })) })), txt = q => ehTexts(ehRender(() => EH.renderExtra(ehApp(ehState({ build: true, q })).ctx())));
  const full = ehFind(ehRender(() => EH.renderExtra(many.ctx())), n => n.type === "button" && n.children[0] === "＋ another"), hits = EHD.items.filter(x => T.matchesQuery(x.name + " " + EHD.cats.find(c => c.id === x.cat).name, "california")).length, la = txt("california");
  return T.LS.eathappyBuild === "eathappy_build" && l.build === false && l.boxes.map(b => b.id + "@" + (b.g === undefined ? "" : b.g)).join("|") === [ehId("Sake Mix") + "@", ehId("Ingwer") + "@", ehId("Sake Box") + "@400"].join("|") && bad.boxes.length === 0 &&
    full.length === T.EH_BUILD_MAX && T.EH_BUILD_MAX === 30 && full.every(b => b.props.disabled === true) && hits > 24 && la.filter(t => t === "+ Add").length === 24 && la.includes("+ " + (hits - 24) + " more — keep typing to narrow it down") && txt("xyz").some(t => /^No product matches “xyz”\.$/.test(t));
})(), true);
check("Such-Index von „Add own order“: jedes Produkt einmal unter „Eat Happy (In-Store)“ mit seinem Standardgewicht im Namen, nichts mehr unter Edeka; „eat happy sunset“ findet die Sunset Box", (() => {
  const idx = T.SEARCH_INDEX.filter(x => x.resto === EH.name), s = T.searchItems("eat happy sunset");
  return idx.length === EHD.items.length && idx.every(x => /\(\d+(\.\d)? g typ\.\)$/.test(x.name)) && !T.SEARCH_INDEX.some(x => x.resto === "Edeka Graf (In-Store)" && /eat happy|donburi|sashimi|yakitori/i.test(x.name)) &&
    s.length === 1 && s[0].name === "Sunset Box (385 g typ.)" && Math.abs(s[0].kcal - 627.6) < 0.06 && T.SEARCH_INDEX.filter(x => /\(meal\)$/.test(x.name) && /donburi/i.test(x.name)).length === 3;
})(), true);
check("Edeka Graf hat mit Eat Happy nichts mehr zu tun (User 22.12.2026): keine Kategorie, kein Produkt, kein Schalter, keine Treffer in der Suche, nichts in Listen, Hinweis- und Fußzeilentext oder im Katalog für „Ask Claude“", (() => {
  const st = edState({ mode: "track", q: "donburi" }), hits = ehTexts(ehRender(() => T.edekaExtra({ st, tg: {}, update: () => {} }))), card = ehTexts(ehRender(() => T.edekaConfigCard({ st: edSt, update: () => {} }))).join(" ");
  return !T.EDEKA_ALL.items.some(x => /^eat_happy_/.test(x.id) || x.eathappy) && !T.EDEKA_ALL.cats.some(c => /^eh_/.test(c.id)) && !ED.switches.some(s => /happy/i.test(s.id + s.label + (s.hint || ""))) && hits.includes("No matches.") &&
    !T.includablesFor(ED).concat(T.excludablesFor(ED)).some(x => /^eat_happy_/.test(x.id)) && !/eat happy|surimi/i.test(card + ED.footer + T.edekaAiSystem()) && T.runOptimize(ED, tDef, "macros", {}, edSt, new Set(), new Set()).length > 0;
})(), true);
check("Umzug gespeicherter Daten: Pflicht- und Ausschluss-Produkte wandern aus der Edeka-Liste in die eigene (sonst zeigte Edeka „Not on the menu“ statt Vorschlägen); Boxen in Warenkorb und Picks und alte Label corrections fallen bei Edeka weg", (() => {
  const mv = T.ehMoveIds, a = mv({ edeka: ["eat_happy_sake_mix", "bonduelle_kidney_bohnen_400_g"], eathappy: ["eat_happy_sake_box"], compleat: ["avocado"] }), b = mv({ edeka: ["eat_happy_sake_mix"] }), same = { edeka: ["bonduelle_kidney_bohnen_400_g"] };
  const before = runED(tDef, edSt, null, ["eat_happy_sake_mix"]), kid = "bonduelle_kidney_bohnen_400_g";
  T.lsSet(T.LS.edeka, { picks: [{ id: ehId("Sake Mix"), g: 230, qty: 1 }], basket: [{ id: ehId("Sake Mix"), g: 230, qty: 1 }, { id: kid, g: 250, qty: 1 }] });
  const l = T.edekaLoad(); T.lsSet(T.LS.edeka, null);
  T.lsSet(T.LS.edekaFix, { [ehId("Sake Mix")]: { at: "2026-12-22", g: 230 }, [kid]: { at: "2026-12-22", g: 240 } });
  const fx = T.edekaFixes(); T.edekaClearFix(kid); const left = T.lsGet(T.LS.edekaFix, null);
  return JSON.stringify(a) === JSON.stringify({ edeka: [kid], eathappy: ["eat_happy_sake_box", "eat_happy_sake_mix"], compleat: ["avocado"] }) && JSON.stringify(b) === '{"eathappy":["eat_happy_sake_mix"]}' && mv(same) === same && JSON.stringify(mv({})) === "{}" &&
    before.missing.join() === "eat_happy_sake_mix" && l.picks.length === 0 && l.basket.map(e => e.id).join() === kid && Object.keys(fx).join() === kid && Object.keys(left).length === 0 &&
    (SCRIPT.match(/\? ehMoveIds\(v\) : \{\}/g) || []).length === 2;
})(), true);
check("Pre-selected meals mit Boxen bleiben: die Einkaufsliste nennt „Eat Happy“ als Station, das Panel zeigt ⚠ auch dort; meals-update.js nimmt Surimi und auffällige Angaben mit", (() => {
  const m27 = T.MEALS.meals.find(m => m.id === "m27"), steps = T.orderStepsFor(T.RESTO_BY_KEY.meals, { meal: m27, items: m27.items }), io = require("./meals-update.js").itemOf;
  const sur = io(ehRaw("Rainbow Lachs")), dy = io(ehRaw("Donburi Yakitori Hühnchen")), txt = ehTexts(ehRender(() => T.edekaPanel({ items: [sur, dy], price: 1 }, {}))).join(" ");
  return steps[0].l === "Eat Happy" && steps[0].v === "Eat Happy Donburi Lachs Avocado (362 g typ.)" && steps[1].l === "Herb quark" && sur.surimi === true && !T.isShellfish(sur) && /salt figure/.test(dy.warn) &&
    /⚠ contains surimi — its allergen list names crustaceans/.test(txt) && /⚠ the salt figure on eathappy\.de/.test(txt) && !("surimi" in io(ehRaw("Donburi Lachs Avocado")));
})(), true);

// Crawl: Parser an nachgebauten Seiten (Aufbau wie eathappy.de am 22.12.2026)
const EH_CARD = (o => '<!-- Product --><div class="' + (o.limited ? "limited-product " : "") + 'product type-product post-' + o.id + " status-publish " + (o.stock || "instock") + " " + o.cats.map(c => "product_cat-" + c).join(" ") + ' product_tag-glutenfrei has-post-thumbnail"><div class="inner"> <a title="' + o.title + '" href="https://www.eathappy.de/produkte/' + o.slug + '/"><span class="image"></span></a> <span class="title">' + o.title + "</span>" +
  (o.limited ? '<a href="#">Dieses Produkt ist nur erhältlich bis 26.12.2026.</a>' : "") + (o.selected ? "<span>Dieses Produkt ist nur an ausgewählten Standorten verfügbar</span>" : "") + "</div></div>");
const EH_PAGE = o => '<link rel="alternate" hreflang="en" href="https://www.eathappy.de/en/products/x/"/><h1 class="h2">' + o.name + '</h1><div class="tabs"><!-- Tab --><div class="tab" id="panel-Beschreibung" role="tabpanel"><div class="text-block"><div class="h5">PRODUKTINFORMATIONEN</div><p>' + o.info + "</p>" + (o.people ? "<p>Verzehrempfehlung: " + o.people + "</p>" : "") + "<p>Gewicht: " + o.weight + "</p>" + (o.perKg ? "<p>Grundpreis: " + o.perKg + "</p>" : "") + "<p>Verzehrfertig, nicht erhitzen.</p><p><em>*Preis kann je nach Abholort variieren. </em></p></div></div>" +
  '<!-- Tab --><div class="tab" id="panel-Einzelstücke">' + (o.pieces || []).map(p => '<span class="title">' + p + "</span>").join("") + "</div>" +
  '<!-- Tab --><div class="tab" id="panel-Nährstoffangaben"><div class="nutrition"><!-- Values --><div class="values"><div class="h6">Durchschnittliche Nährwerte je 100 g</div>' + o.values + '</div> <!-- Info --><div class="info">' + (o.props ? '<div class="h6">Eigenschaften:</div><ul><li>' + o.props + "</li></ul>" : "") + '<div class="h6">Allergene und Zusatzstoffe:</div><p>' + o.allergens + "</p><p><b>Spurenhinweise:</b></p><p>" + o.traces + "</p><small>Zu beachten: <br />Die …</small></div></div></div></div></article></section>" +
  '<script>window.dataLayer.push({ event: "select_item", ecommerce: {"items":[{"item_id":"1409_1","item_name":"' + o.name + '","price":"' + o.price + '"}]} });</' + "script>";
check("Crawl, Produktliste: Name, Link, Website-Kategorien, „nur erhältlich bis“, ausgewählte Standorte, ausverkauft, Preise (dataLayer) und Seitenzahl", (() => {
  const l = EHC.parseList("<div>" + EH_CARD({ id: 1, title: "Weihnachtsbox", slug: "weihnachtsbox", cats: ["mixed-boxen", "sushi-platten"], limited: true }) + EH_CARD({ id: 2, title: "Mochi Duo Lime Mint &amp; Passion Fruit", slug: "mochi-duo", cats: ["dessert", "lunchsnacks"], selected: true }) +
    EH_CARD({ id: 3, title: "Süßes oder Saures Mochi", slug: "suesses", cats: ["dessert"], stock: "outofstock" }) + '</div><a class="page-numbers js-change-page" data-page="2">2</a><a data-page="6">6</a><script>window.dataLayer.push({ event: "view_item_list", ecommerce: {"items":[{"item_id":"1","item_name":"Weihnachtsbox","price":"19.99"},{"item_id":"2","item_name":"Mochi Duo Lime Mint & Passion Fruit","price":"3.49"},{"item_id":"3","item_name":"Süßes oder Saures Mochi","price":"3.49"}]} });</' + "script>");
  return l.pages === 6 && l.cards.length === 3 && l.cards.map(c => c.name).join("|") === "Weihnachtsbox|Mochi Duo Lime Mint & Passion Fruit|Süßes oder Saures Mochi" && l.cards[0].limitedUntil === "2026-12-26" && !l.cards[0].selectedStores && l.cards[1].selectedStores && !l.cards[1].limitedUntil &&
    l.cards[2].outOfStock && !l.cards[0].outOfStock && l.cards[0].siteCats.join() === "mixed-boxen,sushi-platten" && l.cards[1].url === "https://www.eathappy.de/produkte/mochi-duo/" && l.prices.map(p => p.name + p.price).join("|") === "Weihnachtsbox19.99|Mochi Duo Lime Mint & Passion Fruit3.49|Süßes oder Saures Mochi3.49";
})(), true);
check("Crawl, Produktseite: alle drei Schreibweisen der Nährwerttabelle, „1.713 g“, „38.44 €/kg“, „1.2 g“, Personen, Einzelstücke; Allergene ohne Zusatzstoffe und ohne Spuren; fehlende Werte = Problem", (() => {
  const P = [], tr = "Kann Spuren enthalten von: Schalenfrüchten, Krebstieren, Sellerie";
  const a = EHC.parseProduct(EH_PAGE({ name: "Platte A", info: "Unsere Platte (64 Stück) enthält: 8x Maki Lachs", people: "ca. 4-5 Personen", weight: "1.713 g", perKg: "39,69 €/kg*", price: "69.99", pieces: ["Maki Lachs"],
    values: "<p>Energie: 658 kJ | 157 kcal</p><p>Fett: 4,3 g</p><p>davon gesättigte Fettsäuren: 1.2 g</p><p>Kohlenhydrate: 24 g</p><p>davon Zucker: 4,2 g</p><p>Eiweiß: 5,7 g</p><p>Salz: 1,1 g</p>", props: "Laktosefrei", allergens: "Gluten (aus Weizen), Fisch und Sesamsamen</p><p>Mit Konservierungsstoff*, mit Süßungsmittel*", traces: tr }), "u1", P);
  const b = EHC.parseProduct(EH_PAGE({ name: "Box B", info: "Box", weight: "604 g", perKg: "38.44 €/kg", price: "19.99",
    values: "<table><tr><td>Energie [kJ/kcal]</td><td>671 / 160</td></tr><tr><td>Fett [g]</td><td>4,7</td></tr><tr><td>davon gesättigte Fettsäuren [g]</td><td>1,1</td></tr><tr><td>Kohlenhydrate [g]</td><td>23</td></tr><tr><td>davon Zucker [g]</td><td>4,0</td></tr><tr><td>Protein [g]</td><td>6,1</td></tr><tr><td>Salz [g]</td><td>1,28</td></tr></table>", allergens: "—", traces: tr }), "u2", P);
  const c = EHC.parseProduct(EH_PAGE({ name: "Snack C", info: "Snack", weight: "190 g", price: "6.99",
    values: "<p>Energie [kJ/kcal] 882 kJ / 211 kcal (pro 100 g)</p><p>Fett 11 g</p><p>davon gesättigte Fettsäuren 1,7 g</p><p>Kohlenhydrate 16 g</p><p>davon Zucker 7,6 g</p><p>Eiweiß 12 g</p><p>Salz 1,9 g</p>", allergens: "Krebstiere, Soja mit Farbstoff", traces: "Kann Spuren von Eiern enthalten." }), "u3", P);
  const ok = P.length === 0, Q = [];
  EHC.parseProduct(EH_PAGE({ name: "Leer", info: "x", weight: "100 g", price: "1.00", values: "<p>Energie: 100 kJ | 24 kcal</p><p>Fett: 1 g</p>", allergens: "Soja", traces: tr }), "u4", Q);
  return ok && a.g === 1713 && a.pricePerKg === 39.69 && a.price === 69.99 && a.serves === "4–5" && a.per100.kcal === 157 && a.kj === 658 && a.per100.sat === 1.2 && a.per100.protein === 5.7 && a.per100.fibre === null && a.pieces.join() === "Maki Lachs" &&
    a.allergens === "Gluten (aus Weizen), Fisch und Sesamsamen" && /^Mit Konservierungsstoff/.test(a.additives) && /Krebstieren/.test(a.traces) && a.enUrl === "https://www.eathappy.de/en/products/x/" && a.description === "Unsere Platte (64 Stück) enthält: 8x Maki Lachs" && a.instructions === "Verzehrfertig, nicht erhitzen." &&
    b.g === 604 && b.pricePerKg === 38.44 && b.per100.kcal === 160 && b.kj === 671 && b.per100.salt === 1.28 && b.per100.protein === 6.1 && b.allergens === null && b.serves === null &&
    c.per100.kcal === 211 && c.kj === 882 && c.per100.fat === 11 && c.pricePerKg === null && c.allergens === "Krebstiere, Soja" && EHC.shellfishOf(a) === null && EHC.shellfishOf(b) === null && EHC.shellfishOf(c) === "allergen" && Q.filter(t => /Leer: Nährwert \w+ fehlt/.test(t)).length === 5;
})(), true);
check("Crawl, Schalentier-Befund: Garnele/Ebi, Surimi und reine Allergenliste getrennt; Spuren, Austernpilze und vegane Boxen zählen nicht; Surimi neben Garnele, Weichtieren oder einem anderen Schalentier bleibt draußen, Surimi ohne „Krebstiere“ ist einfach Fisch", (() => {
  const s = (name, allergens, description, pieces) => EHC.shellfishOf({ name, allergens, description, pieces });
  return s("Happy Mix", "Krebstiere, Fisch", "1x Nigiri Ebi") === "shrimp" && s("Box", "Krebstiere", "Rollen", ["Nigiri Ebi"]) === "shrimp" && s("Sommerrolle Ebi", "Krebstiere", "mit Garnele") === "shrimp" && s("Rainbow Lachs", "Krebstiere, Fisch", "gefüllt mit Surimi") === "surimi" &&
    s("Feel Good Box", "Gluten, Krebstiere", "4x Maki Lachs") === "allergen" && s("Suppe", "Weichtiere", "x") === "allergen" && s("Maki Lachs", "Fisch", "8x Maki Lachs") === null && s("Bowl", "Soja", "mit Austernpilzen") === null && s("Gurke", null, "Maki Gurke") === null &&
    s("Dreamer", "Krebstiere, Fisch", "8x Rainbow Lachs (gefüllt mit Surimi) 4x Nigiri Ebi") === "shrimp" && s("Box", "Krebstiere, Weichtiere, Fisch", "gefüllt mit Surimi") === "allergen" && s("Box", "Krebstiere, Fisch", "Surimi und Tintenfisch") === "allergen" &&
    s("Box", "Krebstiere, Fisch", "Surimi, Krabben") === "allergen" && s("Roll", "Fisch", "gefüllt mit Surimi") === null && s("Roll", "Fisch, Krebstiere", "gefüllt mit Surimi (Krebsfleischimitat)") === "surimi" && s("Roll", "Fisch", "Krebsfleisch") === "allergen";
})(), true);
check("Crawl, Änderungsbericht: neu, gestrichen, umbenannt, Preis, Gewicht, Werte, ausverkauft, Schalentier/Surimi", (() => {
  const P = o => ({ url: "u/" + o.id, siteName: o.n || "P" + o.id, packG: 100, price: 5, per100: { kcal: 100, fat: 1, sat: 0, carbs: 20, sugars: 0, fibre: 0, protein: 2, salt: 1 }, ...o });
  const r = EHC.changeReport({ items: [P({ id: 1 }), P({ id: 2 }), P({ id: 3 }), P({ id: 4 })] }, [P({ id: 1, price: 5.5, packG: 110 }), P({ id: 2, n: "Neu2", unavailable: true }), P({ id: 4, per100: { ...P({ id: 4 }).per100, kcal: 120 } }), P({ id: 5, shellfish: true })]);
  return r.length === 7 && r.includes("P1: Preis 5.00 → 5.50 €") && r.includes("P1: Gewicht 100 → 110 g") && r.some(t => /^umbenannt: „P2“ → „Neu2“/.test(t)) && r.includes("Neu2: ausverkauft") && r.includes("P4: Werte je 100 g geändert — kcal 100 → 120") &&
    r.some(t => /^neu: P5 .*Schalentier, nicht im Tracker$/.test(t)) && r.includes("nicht mehr auf der Website: P3") && EHC.changeReport(null, []).length === 0 &&
    // Garnele neu in der Box, Surimi erlaubt, unverändertes Surimi ohne Meldung
    EHC.changeReport({ items: [P({ id: 1, noShellfish: true }), P({ id: 2, shellfish: true, shellfishWhy: "surimi" }), P({ id: 3, surimi: true })] }, [P({ id: 1, shellfish: true, shellfishWhy: "shrimp" }), P({ id: 2, surimi: true }), P({ id: 3, surimi: true })]).join("|") ===
      "P1: ohne Krebs-/Weichtiere → Schalentier (shrimp), nicht im Tracker|P2: Schalentier (surimi), nicht im Tracker → Surimi mit Krebstieren laut Allergenliste, im Tracker mit Hinweis";
})(), true);
check("_meta: Quelle, die vier Entscheidungen des Users (Surimi ist okay, eigener Reiter) wie im Crawl-Skript, Kontrolle Liste = Sitemap, Auffälligkeiten und Preis-Abweichungen dokumentiert; der Edeka-Datensatz enthält kein Eat Happy mehr", (() => {
  const M = rawEH._meta, src = fs.readFileSync(__dirname + "/eathappy-crawl.js", "utf8");
  return /eathappy\.de/.test(M.source) && M.decisions.length === 4 && JSON.stringify(M.decisions) === JSON.stringify(EHC.DECISIONS) && JSON.stringify(M.rules) === JSON.stringify(EHC.RULES) && /^User 24\.09\.2026/.test(M.decisions[0]) && /^User 22\.12\.2026/.test(M.decisions[1]) && /^User 22\.12\.2026.*Surimi ist okay/.test(M.decisions[2]) && /^User 22\.12\.2026.*einen eigenen Reiter für Eat Happy/.test(M.decisions[3]) && /Sitemap|sitemap/.test(M.listing.control) && /schwankt täglich/.test(M.basis) && Array.isArray(M.priceDiffs) &&
    /Surimi ist okay/.test(M.shellfish.rule) && M.shellfish.shrimp.length + M.shellfish.allergenListOnly.length === rawEH.items.filter(x => x.shellfish).length && M.surimi.items.join() === rawEH.items.filter(x => x.surimi).map(x => x.siteName).join() && /DELAY_MS = 1000/.test(src) &&
    !rawED.items.some(x => x.eathappy || /Eat Happy/.test(x.name)) && !EDD.items.some(x => x.eathappy) && !EDD.cats.some(c => /^eh_/.test(c.id)) && !/EAT_HAPPY|parseEatHappy/.test(fs.readFileSync(__dirname + "/edeka-crawl.js", "utf8"));
})(), true);

// ── PrepMyMeal: die Tiefkühl-Gerichte, die es bei Edeka Graf gibt (Schalter „Include PrepMyMeal“) ──
// ── EDEKA Graf: „✨ Ask Claude“ (User 30.10.2026) ──
sect("EDEKA Graf: ✨ Ask Claude");
// Test-Attrappe des Anthropic-SDK: dieselbe Fehlerklassen-Hierarchie (alle unter APIError), merkt sich Optionen und Anfrage
class FakeAPIError extends Error { constructor(status, msg, type) { super(String(status) + " " + msg); this.status = status; this.type = type; this.error = { error: { message: msg, type } }; } }
class FakeA {
  constructor(o) { FakeA.opts = o; this.beta = { messages: { create: async p => { FakeA.params = p; FakeA.calls++; if (FakeA.fail) throw FakeA.fail; return FakeA.reply; } } }; }
}
FakeA.APIError = FakeAPIError;
for (const n of ["BadRequestError", "AuthenticationError", "PermissionDeniedError", "NotFoundError", "RateLimitError", "InternalServerError", "APIConnectionError"]) FakeA[n] = class extends FakeAPIError {};
FakeA.calls = 0; FakeA.fail = null; FakeA.reply = null;
const aiReply = obj => ({ stop_reason: "end_turn", content: [{ type: "thinking", thinking: "" }, { type: "text", text: JSON.stringify(obj) }] });
const aiIdx = id => T.EDEKA_ALL.items.findIndex(x => x.id === id);
const noRange = { min: null, max: null };
const aiRanges = o => Object.assign({ kcal: noRange, protein: noRange, carbs: noRange, fat: noRange, fibre: noRange, salt: noRange }, o || {});
// Bauplan, wie Claude ihn zum Beispiel des Users liefern soll (Express-Reis + Hühnchen + Dosengemüse oder -Hülsenfrüchte)
const AI_TEXT = "Express-Reis mit Hühnchen und Dosengemüse oder Dosen-Hülsenfrüchten, ca. 750–800 kcal, mind. 50 g Protein, 60–80 g KH, Rest Fett";
const AI_RICE = T.EDEKA_ALL.items.filter(x => x.cat === "carbs" && /Express|Expres|Sticky|gedämpft|Ben's Original Mexikanisch/i.test(x.name)).map(x => x.id);
const AI_CHICKEN = T.EDEKA_ALL.items.filter(x => x.cat === "chicken" && /Hähnchen/.test(x.name)).map(x => x.id);
const aiSpec = chickenMax => ({ text: AI_TEXT, summary: "Express rice, chicken and tinned vegetables or pulses; 750–800 kcal, at least 50 g protein, 60–80 g carbs, fat open.",
  ranges: aiRanges({ kcal: { min: 750, max: 800 }, protein: { min: 50, max: null }, carbs: { min: 60, max: 80 } }),
  slots: [{ label: "Express rice", cats: [], ids: AI_RICE, exclude: [], min: 1, max: 1 }, { label: "Chicken", cats: [], ids: AI_CHICKEN, exclude: [], min: 1, max: chickenMax || 1 },
    { label: "Tinned veg or pulses", cats: ["veg_tins", "beans"], ids: [], exclude: [], min: 1, max: 1 }], unmatched: [] });
const aiRaw = () => ({ summary: aiSpec(1).summary, ranges: aiSpec(1).ranges,
  slots: [{ label: "Express rice", categories: [], products: AI_RICE.map(aiIdx), excludeProducts: [], min: 1, max: 1 },
    { label: "Chicken", categories: [], products: AI_CHICKEN.map(aiIdx), excludeProducts: [], min: 1, max: 2 },
    { label: "Tinned veg or pulses", categories: ["veg_tins", "beans"], products: [], excludeProducts: [], min: 1, max: 1 }] });
const aiState = (spec, sw) => edState({ mode: "ai", ai: { text: spec ? spec.text : "", spec } }, null, sw);
const aiCtx = (st, more) => Object.assign({ st, R: ED, mode: "macros", targets: tDef, prefs: {}, ex: new Set(), tg: {}, update: () => {} }, more || {});
// Texte und Eingabefelder eines gerenderten Baums (global.__h liefert die Knoten)
const aiTree = node => { const out = { texts: [], inputs: [] }; const walk = n => { if (n == null || n === false || n === true) return; if (Array.isArray(n)) return n.forEach(walk); if (typeof n !== "object") return out.texts.push(String(n)); if (n.type === "input" || n.type === "textarea") out.inputs.push(Object.assign({ tag: n.type }, n.props)); walk(n.children); }; walk(node); return out; };
const aiRender = f => { global.__h = (type, props, ...children) => ({ type, props: props || {}, children }); try { return f(); } finally { global.__h = null; } };
// Vollständige Durchrechnung eines Bauplans (Vergleich für die Suche): alle Multimengen je Slot × alle Slots, gleiche Warenkörbe einmal
const bruteAi = (spec, pool, R, maxPrice) => {
  const S = spec.slots.map(sl => { const items = T.edekaAiSlotItems(sl, pool), out = [], pick = [];
    const rec = start => { if (pick.length >= sl.min) out.push(pick.slice()); if (pick.length === sl.max) return; for (let i = start; i < items.length; i++) { pick.push(i); rec(i); pick.pop(); } };
    rec(0); return { items, out }; });
  const res = new Map();
  const go = (d, acc) => {
    if (d === S.length) {
      const v = T.EDEKA_AI_KEYS.map(k => acc.reduce((s, x) => s + (x[k] || 0), 0)), price = acc.reduce((s, x) => s + (x.price || 0), 0);
      if (maxPrice != null && price > maxPrice + 1e-9) return;
      const key = acc.map(x => x.id).sort().join("|"), sc = T.edekaAiScoreV(v, R);
      if (!res.has(key) || res.get(key) > sc) res.set(key, sc);
      return;
    }
    for (const o of S[d].out) go(d + 1, acc.concat(o.map(i => S[d].items[i])));
  };
  go(0, []);
  return [...res.entries()].sort((a, b) => a[1] - b[1]);
};

check("Dritter Modus „✨ Ask Claude“ nur in der vollen App (in keinem Freundes-Link): Knopf neben Build order / Track basket, im Modus Textfeld statt Kategorien und „Max. products“, „Must include“ ruht, kein Picks-/Warenkorb-Block, Ergebnisliste bleibt", (() => {
  const st = aiState(null), views = Object.values(T.SHARE_VIEWS);
  const card = aiRender(() => aiTree(T.edekaConfigCard(aiCtx(st)))), build = aiRender(() => aiTree(T.edekaConfigCard(aiCtx(edSt))));
  const extra = aiRender(() => T.edekaExtra(aiCtx(st)));
  return T.edekaAiAvailable(null) === true && views.length === 3 && views.every(v => T.edekaAiAvailable(v) === false) &&
    T.edekaMode(st) === "ai" && ED.controls(st).include === false && ED.controls(edSt) === null && ED.hideResults(st) === false && extra === null &&
    card.texts.includes("✨ Ask Claude") && card.texts.includes("🎯 Build order") && card.texts.includes("Describe your meal") && card.inputs.some(p => p.tag === "textarea") &&
    !card.texts.includes("Max. products per order") && !card.texts.includes("Categories") &&
    build.texts.includes("✨ Ask Claude") && build.texts.includes("Max. products per order") && !build.texts.includes("Describe your meal") &&
    ED.inputHint(st) === "EDEKA Graf: used when your wish names no numbers" && ED.inputHint(edSt) === "EDEKA Graf: build a basket";
})(), true);
check("Moduswechsel: zu oder von „Ask Claude“ schließt das Detail-Panel (andere Ergebnisliste), Build ↔ Track nicht", (() => {
  let st = Object.assign({}, edState({}), { sel: { items: [] } });
  const ctx = { update: fn => { st = Object.assign({}, st, fn(st)); } };
  T.edekaSetMode(ctx, "track"); const a = st.sel !== null && T.edekaMode(st) === "track";
  T.edekaSetMode(ctx, "ai"); const b = st.sel === null && T.edekaMode(st) === "ai";
  st.sel = { items: [] }; T.edekaSetMode(ctx, "build"); const c = st.sel === null && T.edekaMode(st) === "build";
  return a && b && c;
})(), true);
check("Was Claude bekommt: Regeln + Kategorien + der ganze Katalog (Nummer = Position, Name, Kategorie, gezählte Menge, offizielle Werte, Flags) als fester Text für den Prompt-Cache — Label corrections ändern ihn nicht", (() => {
  const sys = T.edekaAiSystem(), cat = T.edekaAiCatalog().split("\n");
  const it = name => cat[T.EDEKA_ALL.items.findIndex(x => x.name === name)];
  const rice = U.slugId("Ben's Original Express Langkornreis 220 g");
  T.edekaSaveFix(rice, { kcal: "999" });
  const same = T.edekaAiCatalog() === cat.join("\n");
  T.edekaClearFix(rice);
  return sys === T.edekaAiSystem() && sys.endsWith(cat.join("\n")) && cat.length === T.EDEKA_ALL.items.length && cat.length === ED_N + 73 &&
    cat.every((l, i) => l.startsWith(i + " | " + T.EDEKA_ALL.items[i].name + " | " + T.EDEKA_ALL.items[i].cat + " | ")) &&
    it("Ben's Original Express Langkornreis 220 g").endsWith("| carbs | 220 g | 295 kcal · P 5.9 · C 61.6 · F 2") &&
    it("Bonduelle Kidney Bohnen 400 g").includes("| beans | 250 g drained | 230 kcal ·") &&
    T.EDEKA_ALL.items.every((x, i) => !x.prep || cat[i].endsWith("| PrepMyMeal")) && T.EDEKA_ALL.items.every((x, i) => !x.tuna || / \| .*tuna/.test(cat[i])) &&
    /\| no price online$/.test(it("EDEKA Herzstücke Burrito Chicken BBQ 300 g")) && /unavailable online/.test(it("G&G EXPRESSREIS ASIA 250G")) &&
    T.EDEKA_ALL.cats.every(c => sys.includes("\n" + c.id + " = " + c.name + "\n")) &&
    /never compute or state nutrition values/.test(sys) && /Never invent products/.test(sys) && /allergic to crustaceans and molluscs/.test(sys) && same;
})(), true);
check("Antwort-Schema (structured outputs): jedes Objekt mit additionalProperties false und vollständigem required, Kategorien als enum, keine nicht unterstützten Grenzen (minimum, maxItems …)", (() => {
  const sc = T.edekaAiSchema(), objs = new Set();
  const walk = n => { if (!n || typeof n !== "object") return; if (n.type === "object") objs.add(n); Object.values(n).forEach(walk); };
  walk(sc);
  return objs.size === 4 && [...objs].every(o => o.additionalProperties === false && JSON.stringify(Object.keys(o.properties).sort()) === JSON.stringify(o.required.slice().sort())) &&
    JSON.stringify(sc.properties.slots.items.properties.categories.items.enum) === JSON.stringify(T.EDEKA_ALL.cats.map(c => c.id)) &&
    JSON.stringify(sc.properties.ranges.required) === JSON.stringify(["kcal", "protein", "carbs", "fat", "fibre", "salt"]) &&
    !/"(minimum|maximum|minLength|maxLength|minItems|maxItems|multipleOf)"/.test(JSON.stringify(sc));
})(), true);
check("Anfrage nach der claude-api-Referenz: claude-opus-5-5, effort „medium“, Antwort als JSON-Schema, System-Prompt im Prompt-Cache, Server-Fallback „default“ (beta), ohne forced tool_choice, thinking-Budget und Sampling-Parameter; die Nachricht nennt Wunsch, Ziele, Preislimit, Schalter und Ausschlüsse", (() => {
  const info = T.edekaAiInfo(aiCtx(edState(null, null, { noTuna: true, noFish: false }), { targets: tgt(65, 85, 20, { maxPrice: 12 }), ex: new Set([U.slugId("Bonduelle Kidney Bohnen 400 g")]) }));
  const p = T.edekaAiParams("Express-Reis mit Hühnchen", info), msg = p.messages[0].content;
  const cal = T.edekaAiUserText("x", Object.assign({}, info, { mode: "calories", targets: kcalT(450), prefs: { hp: true, lf: true } }));
  return p.model === "claude-opus-5-5" && T.EDEKA_AI_MODEL === "claude-opus-5-5" && T.EDEKA_AI_EFFORT === "medium" && p.max_tokens === 16000 && p.output_config.effort === "medium" &&
    p.output_config.format.type === "json_schema" && JSON.stringify(p.output_config.format.schema) === JSON.stringify(T.edekaAiSchema()) &&
    p.system.length === 1 && p.system[0].type === "text" && p.system[0].text === T.edekaAiSystem() && p.system[0].cache_control.type === "ephemeral" &&
    JSON.stringify(p.betas) === JSON.stringify(["server-side-fallback-2026-07-01"]) && p.fallbacks === "default" &&
    ["tool_choice", "tools", "thinking", "temperature", "top_p", "top_k"].every(k => !(k in p)) &&
    p.messages.length === 1 && p.messages[0].role === "user" && msg.startsWith("Wish: Express-Reis mit Hühnchen\n") &&
    msg.includes("- Targets in the app: macros mode — carbs 85 g, protein 65 g, fat 20 g (≈ 780 kcal)") && msg.includes("- Price limit for the meal: €12.00") &&
    msg.includes("- Switches on: No frozen food, No tuna · off: Include PrepMyMeal, No fish") && msg.includes("- Excluded by the shopper: Bonduelle Kidney Bohnen 400 g") &&
    cal.includes("calories mode — 450 kcal; preferences: high protein, low fat") && cal.includes("Fibre/salt limits in the app: none") &&
    T.EDEKA_AI_SDK_URL === "https://cdn.jsdelivr.net/npm/@anthropic-ai/sdk@0.135.0/+esm";
})(), true);
check("Antwort → Bauplan: Nummern werden Produkt-ids, falsche Nummern und Kategorien fallen weg, 0–3 Packungen mit min ≤ max, vertauschte/negative Bereiche bereinigt, Slots ohne Produkte als „Not in this shop“", (() => {
  const i1 = T.EDEKA_ALL.items.findIndex(x => x.name === "Ben's Original Express Langkornreis 220 g"), i2 = T.EDEKA_ALL.items.findIndex(x => x.name === "EDEKA Herzstücke Hähnchenbrust-Filetstück Klassik 150 g");
  const sp = T.edekaAiSanitize({ summary: "  ok  ", ranges: aiRanges({ kcal: { min: 800, max: 750 }, protein: { min: -5, max: null }, carbs: { min: 60, max: 80 } }),
    slots: [{ label: "Rice", categories: ["carbs", "nope"], products: [i1, 9999, -1, 2.5], excludeProducts: [i1], min: 1, max: 1 },
      { label: "Chicken", categories: [], products: [i2, i2], excludeProducts: [], min: 2, max: 9 },
      { label: "Lobster", categories: [], products: [], excludeProducts: [], min: 1, max: 1 },
      { label: "", categories: ["veg_tins"], products: [], excludeProducts: [], min: -1, max: 0 }] }, " Wunsch ");
  return sp.summary === "ok" && sp.text === "Wunsch" && sp.model === "claude-opus-5-5" && typeof sp.at === "string" &&
    sp.ranges.kcal.min === 750 && sp.ranges.kcal.max === 800 && sp.ranges.protein.min === null && sp.ranges.carbs.max === 80 && sp.ranges.fat.min === null &&
    sp.slots.length === 2 && JSON.stringify(sp.slots[0].cats) === '["carbs"]' && JSON.stringify(sp.slots[0].ids) === JSON.stringify([T.EDEKA_ALL.items[i1].id]) &&
    JSON.stringify(sp.slots[0].exclude) === JSON.stringify([T.EDEKA_ALL.items[i1].id]) && sp.slots[1].min === 2 && sp.slots[1].max === 3 && sp.slots[1].ids.length === 1 &&
    JSON.stringify(sp.unmatched) === '["Lobster"]';
})(), true);
check("Antwort lesen: Ablehnung (refusal), abgeschnittene Antwort, kein Text, kaputtes JSON → je eine verständliche Meldung; nach einem Fallback-Block zählt der Text danach", (() => {
  const msgOf = f => { try { f(); return null; } catch (e) { return e.aiText; } };
  const ok = T.edekaAiParse({ stop_reason: "end_turn", content: [{ type: "text", text: '{"a":0}' }, { type: "fallback", from: {}, to: {} }, { type: "text", text: '{"a":1}' }] });
  return ok.a === 1 &&
    /declined/.test(msgOf(() => T.edekaAiParse({ stop_reason: "refusal", content: [] }))) &&
    /cut off/.test(msgOf(() => T.edekaAiParse({ stop_reason: "max_tokens", content: [{ type: "text", text: "{" }] }))) &&
    /no plan/.test(msgOf(() => T.edekaAiParse({ stop_reason: "end_turn", content: [{ type: "thinking", thinking: "" }] }))) &&
    /couldn't be read/.test(msgOf(() => T.edekaAiParse({ stop_reason: "end_turn", content: [{ type: "text", text: "kein JSON" }] })));
})(), true);
check("SDK-Fehler → ein Satz für den User (typisierte Fehler, spezifischste zuerst): falscher Schlüssel (401), keine Berechtigung, Modell fehlt, Rate-Limit, überlastet (529), Serverfehler, kein Netz, 400 mit der Meldung der API, sonst Status + Meldung", (() => {
  const A = FakeA, txt = e => T.edekaAiErrorText(e, A);
  return /didn't accept the API key/.test(txt(new A.AuthenticationError(401, "invalid x-api-key", "authentication_error"))) &&
    /isn't allowed/.test(txt(new A.PermissionDeniedError(403, "x", "permission_error"))) && /isn't available/.test(txt(new A.NotFoundError(404, "x", "not_found_error"))) &&
    /Too many requests/.test(txt(new A.RateLimitError(429, "rate", "rate_limit_error"))) &&
    /overloaded/.test(txt(new A.InternalServerError(529, "Overloaded", "overloaded_error"))) && /server error/.test(txt(new A.InternalServerError(500, "boom", "api_error"))) &&
    /No connection/.test(txt(new A.APIConnectionError(undefined, "Connection error.", undefined))) &&
    txt(new A.BadRequestError(400, "Your credit balance is too low", "invalid_request_error")) === "Claude rejected the request: Your credit balance is too low" &&
    txt(new A.APIError(402, "billing problem", "billing_error")) === "Claude returned an error (402): billing problem" && /Couldn't reach Claude/.test(T.edekaAiErrorText(new Error("x"), null));
})(), true);
check("API-Schlüssel nur auf diesem Gerät (fra_ai_key): ohne Schlüssel zeigt die Karte das Passwortfeld, gespeichert nur maskiert („sk-ant-…XYZ9“) mit „Remove“; „✨ Suggest meals“ geht erst mit Schlüssel und Text; kein Schlüssel im Quelltext", (() => {
  const before = lsStore.get("fra_ai_key"); lsStore.delete("fra_ai_key");
  const st = aiState(null); st.extra.ai.text = AI_TEXT;
  const findBtn = node => { let b = null; const walk = n => { if (!n || typeof n !== "object" || b) return; if (Array.isArray(n)) return n.forEach(walk); if (n.type === "button" && (n.children || []).some(c => /Suggest meals/.test(String(c)))) b = n; walk(n.children); }; walk(node); return b; };
  const noKey = aiRender(() => T.edekaAiCard(aiCtx(st)));
  const t1 = aiRender(() => aiTree(T.edekaAiCard(aiCtx(st))));
  T.edekaAiSetKey("  sk-ant-api03-abcdefghijklmnop-XYZ9  ");
  const k = T.edekaAiKey(), withKey = aiRender(() => T.edekaAiCard(aiCtx(st))), t2 = aiRender(() => aiTree(withKey));
  const emptyText = aiState(null), noText = aiRender(() => T.edekaAiCard(aiCtx(emptyText)));
  T.edekaAiSetKey("");
  const gone = T.edekaAiKey() === null;
  if (before != null) lsStore.set("fra_ai_key", before);
  return t1.texts.includes("Claude API key") && t1.inputs.some(p => p.type === "text" && p.style.WebkitTextSecurity === "disc" && p.autoComplete === "off") && !t1.texts.some(x => /Remove/.test(x)) && findBtn(noKey).props.disabled === true &&
    k === "sk-ant-api03-abcdefghijklmnop-XYZ9" && T.edekaAiMaskKey(k) === "sk-ant-…XYZ9" && t2.texts.includes("🔑 API key saved on this device (sk-ant-…XYZ9)") && t2.texts.includes("Remove") &&
    !t2.texts.includes("Claude API key") && findBtn(withKey).props.disabled === false && findBtn(noText).props.disabled === true && gone &&
    T.LS.aiKey === "ai_key" && !/sk-ant-[A-Za-z0-9_-]{8,}/.test(SCRIPT);
})(), true);
check("Ohne Bauplan: Hinweis statt Ergebnissen (mit bzw. ohne Schlüssel); der letzte Bauplan aus fra_edeka_ai kommt beim Start bereinigt zurück (unbekannte Produkte/Kategorien fallen weg)", (() => {
  const before = lsStore.get("fra_ai_key"); lsStore.delete("fra_ai_key");
  const none = runED(tDef, aiState(null));
  T.edekaAiSetKey("sk-ant-test-0000000000000");
  const none2 = runED(tDef, aiState(null));
  T.edekaAiSetKey(""); if (before != null) lsStore.set("fra_ai_key", before);
  lsStore.set("fra_edeka_ai", JSON.stringify({ text: "x", spec: Object.assign(aiSpec(1), { slots: [{ label: "A", cats: ["gibtsnicht"], ids: ["gibts_nicht", AI_RICE[0]], exclude: [], min: 1, max: 1 }, { label: "B", cats: [], ids: ["weg"], exclude: [], min: 1, max: 1 }] }) }));
  const ld = T.edekaLoad().ai;
  lsStore.delete("fra_edeka_ai");
  return none.length === 0 && /Add your Claude API key/.test(none.empty) && /Suggest meals/.test(none2.empty) && T.LS.edekaAi === "edeka_ai" &&
    ld.text === "x" && ld.spec.slots.length === 1 && JSON.stringify(ld.spec.slots[0].ids) === JSON.stringify([AI_RICE[0]]) && ld.spec.slots[0].cats.length === 0 && T.edekaLoad().ai.spec === null;
})(), true);
const rAI1 = runED(tDef, aiState(aiSpec(1))), rAI2 = runED(tDef, aiState(aiSpec(2)));
check("Beispiel des Users (Bauplan wie von Claude): Express-Reis + Hühnchen + Dosengemüse oder -Hülsenfrüchte, 750–800 kcal, ≥ 50 g Protein, 60–80 g KH, Rest Fett → die besten Vorschläge treffen alle Bereiche; Produkte in der Reihenfolge der Slots, Preis = Packungspreise", (() => {
  return rAI1.length >= 10 && rAI1.slice(0, 5).every(r => r.ai.checks.length === 3 && r.ai.checks.every(c => c.ok)) &&
    rAI1.every(r => r.items.length === 3 && r.items[0].aiSlot === "Express rice" && AI_RICE.includes(r.items[0].id) && r.items[1].aiSlot === "Chicken" && AI_CHICKEN.includes(r.items[1].id) &&
      r.items[2].aiSlot === "Tinned veg or pulses" && ["veg_tins", "beans"].includes(r.items[2].cat)) &&
    rAI1.every(r => Math.abs(r.price - Math.round(r.items.reduce((s, x) => s + x.price * 100, 0)) / 100) < 1e-9 && Math.abs(r.nutrition.kcal - T.sumN(r.items, 1).kcal) < 1e-9) &&
    rAI1.every((r, i) => i === 0 || rAI1[i - 1].score <= r.score + 1e-12) && !rAI1.approx &&
    // 1. Vorschlag: Ben's Original Express Spicy Curry Bowl-Reis + Bernard Matthews Hähnchen-Filetstreifen + ITA-SAN Edamame (230 g abgetropft)
    rAI1[0].items.map(x => x.name).join(" + ") === "Ben's Original Express Spicy Curry Bowl-Reis 220 g + Bernard Matthews Oldenburg Hähnchen-Filetstreifen 125 g + ITA-SAN Edamame Sojabohnen 400 g (230 g drained)" &&
    Math.abs(rAI1[0].nutrition.kcal - 771.7) < 0.05 && Math.abs(rAI1[0].nutrition.protein - 59.2) < 0.05 && Math.abs(rAI1[0].nutrition.carbs - 70.4) < 0.05;
})(), true);
check("Zweite Hähnchen-Packung erlaubt (max 2): Vorschläge mit 2× Hähnchen; wertgleiche Warenkörbe (alle acht Werte und Preis gleich) erscheinen nur einmal — Hähnchen „Pikant“ und „Klassik“ bleiben getrennt (0,5 statt 0,1 g Zucker je 100 g)", (() => {
  const vk = rAI2.map(r => T.KEYS.map(k => r.nutrition[k]).join("|") + "|" + r.price);
  const pool = T.edekaAiPool(edSt, new Set(), tDef, ED).map(x => T.edekaScale(x, x.g));
  const ck = pool.find(x => x.id === AI_CHICKEN[0]), twin = Object.assign({}, ck, { id: "zwilling", name: "Zwilling" });
  const spec = { ranges: aiRanges({ protein: { min: 20, max: null } }), slots: [{ label: "C", cats: [], ids: [ck.id, "zwilling"], exclude: [], min: 1, max: 1 }] };
  const merged = T.edekaAiCombos(spec, pool.concat([twin]), { maxMs: 1e9 }), apart = T.edekaAiCombos(spec, pool.concat([Object.assign({}, twin, { price: twin.price + 0.1 })]), { maxMs: 1e9 });
  return rAI2.length > 0 && rAI2[0].ai.checks.every(c => c.ok) && new Set(vk).size === vk.length && rAI2.some(r => r.items.filter(x => x.aiSlot === "Chicken").length === 2) &&
    merged.length === 1 && apart.length === 2 &&
    rAI2.filter(r => /Curryreis 220 g/.test(r.items[0].name) && r.items.filter(x => /Hähnchenbrust-Filetstück/.test(x.name)).length === 2 && /Mungobohnenkeimlinge/.test(r.items[3].name)).length === 3;
})(), true);
check("Suche exakt: die besten Warenkörbe = vollständige Durchrechnung aller Kombinationen (25 Zufalls-Baupläne mit 1–3 Slots, 0–2 Packungen je Slot, Bereichen und Preislimit)", (() => {
  let seed = 7; const rnd = () => (seed = (seed * 1103515245 + 12345) % 2147483648) / 2147483648;
  const pool = T.edekaAiPool(edSt, new Set(), tDef, ED).map(x => T.edekaScale(x, x.g));
  const pickN = n => { const out = new Set(); while (out.size < n) out.add(pool[Math.floor(rnd() * pool.length)].id); return [...out]; };
  let ok = true;
  for (let c = 0; c < 25 && ok; c++) {
    const L = 1 + Math.floor(rnd() * 3);
    const slots = Array.from({ length: L }, (_, i) => { const min = rnd() < 0.3 ? 0 : 1; return { label: "S" + i, cats: [], ids: pickN(3 + Math.floor(rnd() * 5)), exclude: [], min, max: Math.max(min, 1 + Math.floor(rnd() * 2)) }; });
    const k = 500 + Math.floor(rnd() * 500);
    const spec = { slots, ranges: aiRanges({ kcal: { min: k, max: k + 50 + Math.floor(rnd() * 100) }, protein: rnd() < 0.7 ? { min: 30 + Math.floor(rnd() * 30), max: null } : noRange,
      carbs: rnd() < 0.5 ? { min: 40, max: 90 } : noRange, fat: rnd() < 0.3 ? { min: null, max: 25 } : noRange }) };
    const maxPrice = rnd() < 0.3 ? 6 + Math.floor(rnd() * 6) : null;
    const R = T.edekaAiRanges(spec, tDef, "macros");
    const got = T.edekaAiCombos(spec, pool, { maxPrice, maxMs: 1e9, raw: true }), brute = bruteAi(spec, pool, R, maxPrice);
    ok = got.length === Math.min(T.EDEKA_AI_TOP, brute.length) && !got.approx && got.every((g, i) => Math.abs(g.rawScore - brute[i][1]) < 1e-9);
    if (!ok) console.log("  Fall " + c + ": " + got.length + " vs " + brute.length);
  }
  return ok;
})(), true);
check("Bewertung: außerhalb eines Bereichs zählt der Abstand (×100) — jeder Warenkorb in allen Bereichen liegt vor jedem, der einen verfehlt; ohne Bereiche gelten die Ziele der App als Punkt-Ziele; Zeitbudget → „approx“", (() => {
  const R = T.edekaAiRanges(aiSpec(1), tDef, "macros");
  const inside = T.edekaAiScore({ kcal: 751, protein: 50, carbs: 60.1, fat: 40 }, R), out = T.edekaAiScore({ kcal: 775, protein: 49.9, carbs: 70, fat: 20 }, R);
  const R0 = T.edekaAiRanges({ ranges: aiRanges() }, tDef, "macros"), Rc = T.edekaAiRanges({ ranges: aiRanges() }, kcalT(450), "calories");
  const pool = T.edekaAiPool(edSt, new Set(), tDef, ED).map(x => T.edekaScale(x, x.g));
  const big = { ranges: aiRanges({ kcal: { min: 3000, max: 3100 } }), slots: [0, 1, 2].map(i => ({ label: "All " + i, cats: T.EDEKA_ALL.cats.map(c => c.id), ids: [], exclude: [], min: 1, max: 2 })) };
  const tiny = T.edekaAiCombos(big, pool, { maxMs: 0 });
  return inside < out && R0[1].min === 65 && R0[1].max === 65 && R0[2].min === 85 && R0[3].max === 20 && R0[0] === null && Rc[0].min === 450 && Rc[1] === null && tiny.approx === true;
})(), true);
check("Schalter, Ausschlüsse und Preislimit gelten auch für „Ask Claude“: „No tuna“ leert einen Thunfisch-Slot (die Meldung nennt Slot und Schalter), ausgeschlossene Produkte fallen weg, mit Preislimit nur Produkte mit Preis und kein Warenkorb über dem Limit", (() => {
  const tunaIds = T.EDEKA.items.filter(x => x.tuna).map(x => x.id);   // die zwei Dosen des Marktes
  const spec = { text: "t", summary: "", ranges: aiRanges({ protein: { min: 25, max: null } }), slots: [{ label: "Tuna", cats: [], ids: tunaIds, exclude: [], min: 1, max: 1 }], unmatched: [] };
  const blocked = runED(tDef, aiState(spec)), freed = runED(tDef, aiState(spec, { noTuna: false })), ex = runED(tDef, aiState(spec, { noTuna: false }), [tunaIds[0]]);
  const capped = runED(Object.assign({}, tDef, { maxPrice: 9 }), aiState(aiSpec(1)));
  return tunaIds.length === 2 && blocked.length === 0 && /“Tuna”/.test(blocked.empty) && /“No tuna”/.test(blocked.empty) &&
    freed.length === 2 && ex.length === 1 && ex[0].items[0].id === tunaIds[1] &&
    capped.length > 0 && capped.every(r => r.price <= 9 + 1e-9 && r.items.every(x => typeof x.price === "number"));
})(), true);
check("Karte, Panel und Bauplan: Karte „✓ all your ranges“ bzw. „✗ protein …“, Panel „Your wish“ mit ✓/✗ je Bereich und „for: <Slot>“ je Produkt, Untertitel nennt Claudes Plan; die Config-Karte zeigt Claudes Lesart, die Bereiche und je Slot die Zahl der Produkte", (() => {
  const r = rAI1[0];
  const bad = Object.assign({}, r, { ai: { checks: [{ k: "kcal", ok: true, text: "772 kcal (750–800)" }, { k: "protein", ok: false, text: "protein 46.2 g (≥ 50)" }] } });
  const card = aiRender(() => T.edekaCard(r, { selected: false, onSelect: () => {} })), badCard = aiRender(() => T.edekaCard(bad, { selected: false, onSelect: () => {} }));
  const panel = aiRender(() => aiTree(T.edekaPanel(r, {})));
  const st = aiState(aiSpec(1)); st.extra.ai.text = AI_TEXT + " (geändert)";
  const plan = aiRender(() => aiTree(T.edekaConfigCard(aiCtx(st))));
  return card.props.sub === "3 products · ✓ all your ranges" && badCard.props.sub === "3 products · ✗ protein 46.2 g (≥ 50)" &&
    panel.texts.includes("Your wish") && panel.texts.includes("✓ 772 kcal (750–800)") && panel.texts.includes("✓ protein 59.2 g (≥ 50)") && panel.texts.includes("for: Express rice") &&
    ED.panelSubtitle(r).startsWith("EDEKA Graf · ✨ Claude's plan · 3 products") &&
    plan.texts.includes("Claude's plan") && plan.texts.includes(aiSpec(1).summary) && ["750–800 kcal", "protein ≥ 50 g", "carbs 60–80 g", "fat: any"].every(x => plan.texts.includes(x)) &&
    plan.texts.includes("1× Express rice · " + AI_RICE.length + " products") && plan.texts.some(x => /^1× Tinned veg or pulses · \d+ products$/.test(x)) &&
    plan.texts.some(x => x.startsWith("Plan for: “Express-Reis mit Hühnchen"));
})(), true);
checkAsync("Wunsch an Claude (Test-Attrappe des SDK): Browser-Client mit dem Schlüssel des Geräts (dangerouslyAllowBrowser, 1 Wiederholung, 90 s), genau eine Anfrage, Antwort → Bauplan mit Produkt-ids; ohne Schlüssel keine Anfrage; Fehler des SDK als Satz", async () => {
  FakeA.calls = 0; FakeA.fail = null; FakeA.reply = aiReply(aiRaw());
  const info = T.edekaAiInfo(aiCtx(edSt));
  const spec = await T.edekaAiAsk(AI_TEXT, info, { Anthropic: FakeA, apiKey: "sk-ant-test" });
  let noKey = null; try { await T.edekaAiAsk("x", info, { Anthropic: FakeA, apiKey: null }); } catch (e) { noKey = e.aiText; }
  FakeA.fail = new FakeA.AuthenticationError(401, "invalid x-api-key", "authentication_error");
  let auth = null; try { await T.edekaAiAsk("x", info, { Anthropic: FakeA, apiKey: "sk-ant-test" }); } catch (e) { auth = e.aiText; }
  FakeA.fail = null;
  return FakeA.opts.apiKey === "sk-ant-test" && FakeA.opts.dangerouslyAllowBrowser === true && FakeA.opts.maxRetries === 1 && FakeA.opts.timeout === 90000 &&
    FakeA.calls === 2 && FakeA.params.model === "claude-opus-5-5" && spec.slots.length === 3 && JSON.stringify(spec.slots[0].ids) === JSON.stringify(AI_RICE) &&
    JSON.stringify(spec.slots[1].ids) === JSON.stringify(AI_CHICKEN) && spec.slots[1].max === 2 && JSON.stringify(spec.slots[2].cats) === '["veg_tins","beans"]' && spec.ranges.kcal.min === 750 &&
    spec.text === AI_TEXT && noKey === "Add your Claude API key below first." && /didn't accept the API key/.test(auth);
});
checkAsync("„✨ Suggest meals“: während der Anfrage busy, danach Bauplan im State und in fra_edeka_ai (ohne busy/err), Detail-Panel zu; ein Fehler erscheint als Meldung und der alte Bauplan bleibt", async () => {
  lsStore.delete("fra_edeka_ai");
  let st = Object.assign({}, aiState(null), { sel: { items: [] } }); st.extra.ai = { text: AI_TEXT, spec: null };
  const ctx = () => aiCtx(st, { update: fn => { st = Object.assign({}, st, fn(st)); } });
  FakeA.fail = null; FakeA.reply = aiReply(aiRaw());
  const p = T.edekaAiSubmit(ctx(), { Anthropic: FakeA, apiKey: "sk-ant-test" });
  const busy = st.extra.ai.busy === true;
  await p;
  const saved = JSON.parse(lsStore.get("fra_edeka_ai"));
  const okSpec = !!st.extra.ai.spec && st.extra.ai.busy === false && st.sel === null && saved.spec.slots.length === 3 && saved.text === AI_TEXT && !("busy" in saved) && !("err" in saved);
  FakeA.fail = new FakeA.RateLimitError(429, "rate", "rate_limit_error");
  await T.edekaAiSubmit(ctx(), { Anthropic: FakeA, apiKey: "sk-ant-test" });
  const errShown = /Too many requests/.test(st.extra.ai.err) && !!st.extra.ai.spec && st.extra.ai.busy === false;
  FakeA.fail = null; lsStore.delete("fra_edeka_ai");
  return busy && okSpec && errShown;
});

sect("PrepMyMeal (im Edeka-Tab)");
const PMM = T.PREPMYMEAL;
const rawPMM = U.readJSON(__dirname + "/data/prepmymeal-raw.json");
const sitePMM = U.readJSON(__dirname + "/data/prepmymeal-site.json");
const updPMM = require("./prepmymeal-update.js");
const pmmItem = name => PMM.items.find(x => x.name.indexOf(name) === 0);
const pmmSt = (on, cats) => ({ ...edSt, sw: { ...edSt.sw, prepMyMeal: !!on }, cats: { ...edSt.cats, ...(cats || {}) } });
check("PREPMYMEAL-Block = prepmymeal-update.js(data/prepmymeal-raw.json) (Block aktuell)", (() => {
  const d = updPMM.buildData(rawPMM);
  return JSON.stringify(d.cats) === JSON.stringify(PMM.cats) && JSON.stringify(d.items) === JSON.stringify(PMM.items);
})(), true);
check("Alle 73 Gerichte der Collection „ready2go-gerichte-de“ im Tracker: eigene Kategorie, je Gericht Werte je 100 g, ganze Packung, Preis und Produktseite; Flags prep/pick/frozen",
  rawPMM.meals.length === 73 && PMM.items.length === 73 && PMM.cats.length === 1 && PMM.cats[0].id === "prep" && PMM.cats[0].name === "PrepMyMeal (frozen)" &&
  PMM.items.every(x => x.prep === true && x.pick === true && x.frozen === true && x.cat === "prep" && x.brand === "prepmymeal" && x.id.indexOf("pmm_") === 0 &&
    x.g > 0 && x.g === x.pack && x.price > 0 && /^https:\/\/prepmymeal\.com\/products\//.test(x.url) &&
    T.KEYS.every(k => typeof x.p100[k] === "number" && isFinite(x.p100[k]) && x.p100[k] >= 0)) && T.edekaValidate().length === 0, true);
check("Werte = die Nährwerttabelle jeder Produktseite, gegen alle 73 Kacheln der Meal-Box-Seite geprüft (bei XL-Gerichten nennt die Kachel eine Portion = halbe Packung)", (() => {
  if (rawPMM._meta.siteControl.diffs.length !== 0 || rawPMM._meta.siteControl.checked !== 73 || sitePMM.meals.length !== 73) return false;
  return sitePMM.meals.every(s => {
    const m = rawPMM.meals.find(x => x.name === s.name);
    const item = m && PMM.items.find(x => x.id === "pmm_" + U.slugId(m.name));
    if (!item) return false;
    const sc = T.edekaScale(item, item.g), f = s.xl ? 2 : 1;
    return m.portions === (s.xl ? 2 : 1) &&
      ["kcal", "protein", "carbs", "fat"].every(k => Math.abs(sc[k] - s[k] * f) <= Math.max(1.5, s[k] * f * 0.03));
  });
})(), true);
check("Beispiele: Burrito Bowl 500 g = 625 kcal / 45 g Eiweiß / 10,49 € · Lasagne 440 g = 602,8 kcal (Kachel 603) · Paella (XL, 2 Portionen) 1000 g = 980 kcal; 20 XL-Gerichte tragen „2 Portionen“", (() => {
  const b = pmmItem("Burrito Bowl"), l = pmmItem("Lasagne"), xl = pmmItem("Paella (XL");
  const sb = T.edekaScale(b, b.g), sl = T.edekaScale(l, l.g), sx = T.edekaScale(xl, xl.g);
  return b.g === 500 && Math.abs(sb.kcal - 625) < 0.05 && Math.abs(sb.protein - 45) < 0.05 && b.price === rawPMM.meals.find(m => m.name === "Burrito Bowl").price && sb.name === b.name &&
    l.g === 440 && Math.abs(sl.kcal - 602.8) < 0.05 && xl.g === 1000 && xl.portions === 2 && Math.abs(sx.kcal - 980) < 0.05 &&
    PMM.items.filter(x => x.portions === 2).length === 20;
})(), true);
check("Schalter AUS (Default, User 19.09.2026): die Gerichte gibt es im Tab nirgends — kein Kategorie-Chip, keine Treffer, nicht im Katalog, nicht als Pflicht", (() => {
  const off = pmmSt(false), b = pmmItem("Burrito Bowl");
  const must = runED(tDef, off, null, [b.id]);
  return T.edekaCats(off).length === T.EDEKA.cats.length && !T.edekaCats(off).some(c => c.id === "prep") &&
    T.edekaCatalog(off).length === ED_N && T.edekaSearch("burrito bowl", 30, off).every(x => !x.prep) && T.edekaSearch("burrito bowl 500", 30, off).length === 0 && !T.edekaSearch("", 1000, off).some(x => x.prep) &&
    runED(tDef, off).every(r => r.items.every(x => !x.prep)) && must.length === 0 && (must.missing || []).length === 1;
})(), true);
check("Schalter AN: Kategorie-Chip und Suche zeigen die Gerichte, der Optimizer schlägt sie aber nie von selbst vor (pick)", (() => {
  const on = pmmSt(true);
  const hits = T.edekaSearch("burrito bowl", 30, on).filter(x => x.prep);   // ohne den reis-fit Burrito-Bowl-Reis des Marktes
  return T.edekaCats(on).length === T.EDEKA.cats.length + 1 && T.edekaCatalog(on).length === ED_N + 73 &&
    hits.length === 1 && hits[0].prep === true && hits[0].name === "Burrito Bowl 500 g" &&
    runED(tDef, on).length > 0 && runED(tDef, on).every(r => r.items.every(x => !x.prep)) &&
    runED(tgt(120, 150, 40), on).every(r => r.items.every(x => !x.prep)) &&
    runED(tDef, on, null, null).every(r => r.items.every(x => !x.prep));
})(), true);
check("Nur das gesuchte Gericht zählt (User 19.09.2026): gesperrt („🔒 Lock in“) steckt genau dieses eine in jeder Bestellung, der Rest wird passend ergänzt", (() => {
  const b = pmmItem("Burrito Bowl");
  const st = { ...pmmSt(true), extra: { ...edSt.extra, picks: [{ id: b.id, g: b.g, qty: 1 }] }, maxN: 3 };
  const r = runED(tDef, st);
  const locked = r.length ? r[0].items.find(x => x.id === b.id) : null;
  return r.length > 0 && r.every(x => x.items.filter(y => y.id === b.id).length === 1 && x.items.every(y => !y.prep || y.id === b.id) && x.items.length <= 3) &&
    locked.locked === true && Math.abs(locked.kcal - 625) < 0.05 && Math.abs(r[0].price - Math.round(r[0].items.reduce((s, x) => s + x.price * 100, 0)) / 100) < 1e-9;
})(), true);
check("Gesperrtes Gericht mit halber Packung und Preislimit; ohne den Schalter fällt der Pick weg", (() => {
  const b = pmmItem("Burrito Bowl");
  const ext = { ...edSt.extra, picks: [{ id: b.id, g: 250, qty: 1 }] };
  const half = runED(tDef, { ...pmmSt(true), extra: ext, maxN: 2 });
  const cap = runED({ ...tDef, maxPrice: 12 }, { ...pmmSt(true), extra: ext, maxN: 2 });
  const off = runED(tDef, { ...pmmSt(false), extra: ext, maxN: 2 });
  const it = half.length ? half[0].items.find(x => x.id === b.id) : null;
  return half.length > 0 && Math.abs(it.kcal - 312.5) < 0.05 && it.name === "Burrito Bowl 500 g (250 g)" &&
    cap.length > 0 && cap.every(r => r.price <= 12 + 1e-9) && off.every(r => r.items.every(x => x.id !== b.id));
})(), true);
check("Tiefkühl-Schalter lässt PrepMyMeal durch (die Gerichte haben ihren eigenen), Schalentier- und Ausschluss-Regel gelten weiter", (() => {
  const b = pmmItem("Burrito Bowl"), fr = ED.switches.find(x => x.id === "noFrozen"), pr = ED.switches.find(x => x.id === "prepMyMeal");
  const ext = { ...edSt.extra, picks: [{ id: b.id, g: b.g, qty: 1 }] };
  return fr.filter({ frozen: true, prep: true }) === true && !fr.filter({ frozen: true }) && fr.filter({}) === true &&
    pr.def === false && pr.allow({ prep: true }) === true && !pr.allow({}) &&
    PMM.items.every(x => !T.isShellfish(x)) && runED(tDef, { ...pmmSt(true), extra: ext }, [b.id]).every(r => r.items.every(x => x.id !== b.id));
})(), true);
check("Stöbern ohne Suchbegriff (User 19.09.2026): alle Produkte der aktiven Kategorien in Kategorie-Reihenfolge; nichts aktiv → leere Liste", (() => {
  const only = id => Object.fromEntries(T.EDEKA_ALL.cats.map(c => [c.id, c.id === id]));
  const cottage = T.edekaSearch("", 1000, pmmSt(false, only("cottage")));
  const prep = T.edekaSearch("", 1000, pmmSt(true, only("prep")));
  const all = T.edekaSearch("", 1000, pmmSt(false)), withPrep = T.edekaSearch("", 1000, pmmSt(true));
  const order = T.EDEKA_ALL.cats.map(c => c.id);
  return cottage.length === 3 && cottage.every(x => x.cat === "cottage") && prep.length === 73 && prep.every(x => x.prep) &&
    all.length === ED_N && withPrep.length === ED_N + 73 && withPrep.every((x, i, a) => i === 0 || order.indexOf(a[i - 1].cat) <= order.indexOf(x.cat)) &&
    T.edekaSearch("", 1000, pmmSt(true, Object.fromEntries(order.map(id => [id, false])))).length === 0 &&
    T.edekaSearch("", 5, pmmSt(true)).length === 5;
})(), true);
check("Ausschluss- und Pflicht-Liste: Sortiment des Marktes, nicht PrepMyMeal (die Gerichte kommen über „Lock in“ rein); „Add own order“ findet sie trotzdem", (() => {
  const idx = T.SEARCH_INDEX.filter(x => x.resto === "Edeka Graf (In-Store)");
  return T.excludablesFor(ED).length === ED_N && T.includablesFor(ED).length === ED_N &&
    !T.excludablesFor(ED).concat(T.includablesFor(ED)).some(x => x.id.indexOf("pmm_") === 0) &&
    idx.length === ED_N + 73 && idx.some(x => x.name === "Burrito Bowl 500 g" && Math.abs(x.kcal - 625) < 0.05) &&
    idx.some(x => x.name === "Bonduelle Kidney Bohnen 400 g (250 g drained)") &&
    T.searchItems("burrito bowl").some(x => x.resto === "Edeka Graf (In-Store)");
})(), true);
check("Einkaufsliste: die Gerichte stehen unter „PrepMyMeal (frozen)“ mit 🔒, der Supermarkt-Tab bleibt aus All/Accurate heraus", (() => {
  const b = pmmItem("Burrito Bowl");
  const steps = T.orderStepsFor(ED, { items: [Object.assign(T.edekaScale(b, b.g), { locked: true })] });
  return steps.length === 1 && steps[0].l === "PrepMyMeal (frozen)" && steps[0].v === "🔒 prepmymeal · Burrito Bowl 500 g" &&
    !T.optimizeAll(tDef, "macros", {}, 5, false).some(r => r._resto === "edeka");
})(), true);
check("_meta: Quelle, Rechenbasis „ganze Packung“, drei Entscheidungen vom 19.09.2026, kein Schalentier (Austernpilz ist ein Pilz), 9 Gerichte mit Koriander, 44 ohne Ballaststoff-Angabe, 2 Gewichts-Auffälligkeiten",
  /prepmymeal\.com/.test(rawPMM._meta.source) && rawPMM._meta.collection === "ready2go-gerichte-de" && /ganze Packung/.test(rawPMM._meta.basis) &&
  rawPMM._meta.decisions.length === 3 && rawPMM._meta.decisions.every(d => /^User 19[.]09[.]2026/.test(d)) &&
  typeof rawPMM._meta.shellfish === "string" && rawPMM._meta.coriander.length === 9 && rawPMM._meta.noFibre.length === 44 &&
  PMM.items.filter(x => x.p100.fibre === 0).length === 44 && rawPMM._meta.anomalies.length === 2 &&
  rawPMM._meta.anomalies.map(a => a.name).join(" / ") === "Philly Cheese & Beef Bowl / Rumpsteak mit Rosmarinkartoffeln", true);

// ── Pre-selected meals: kuratierte Kombis aus Edeka-Produkten ──
sect("Pre-selected meals (Edeka Graf)");
const ME = T.RESTO_BY_KEY.meals, MED = T.MEALS;
const rawME = U.readJSON(__dirname + "/data/meals.json");
const updME = require("./meals-update.js"), rawTAB = updME.catalogOf(rawED, rawEH);   // Markt + Eat Happy (seit 22.12.2026 zwei Datensätze)
const meal = id => MED.meals.find(m => m.id === id);
const mealRes = (t, st) => T.runOptimize(ME, t || tDef, "macros", {}, st || T.defaultRestoState(ME), new Set(), new Set());
check("Registry: Pre-selected meals — eigener Tab (byo), nicht in All/Accurate, zeigt alle Gerichte, Einkaufsliste wie im Supermarkt",
  !!ME && ME.kind === "byo" && ME.platform === "In-Store" && ME.skipAll === true && ME.showAll === true &&
  ME.guideLabel === "🛒 Shopping list (EDEKA Graf)" && ME.switches.map(x => x.id + ":" + x.def).join() === "mustEatHappy:false" && typeof ME.switches[0].require === "function" &&
  typeof ME.optimize === "function" && T.mealsValidate().length === 0 && T.validateRegistry(T.RESTAURANTS).length === 0 &&
  // keine Ausschluss-Liste → keine leere Karte „Exclude items“ (nur mit gespeicherten alten Ausschlüssen)
  T.excludablesFor(ME).length === 0 && SCRIPT.includes("R&&ctl.exclude&&(excludables.length>0||exList.length>0)&&h(ExcludeCard,"), true);
check("MEALS-Block ist ein Schnappschuss (User 19.09.2026): Gerichte, Produkte und Mengen = meals-update.js(meals.json + Edeka-Daten); Preise und Werte dürfen sich seitdem geändert haben (Angebote wechseln)", (() => {
  const fresh = updME.buildData(rawME, rawTAB), shape = d => JSON.stringify({ cats: d.cats, meals: d.meals.map(m => ({ id: m.id, name: m.name, cat: m.cat, items: m.items.map(x => x.id + "@" + x.g) })) });
  return shape(fresh) === shape({ cats: MED.cats, meals: MED.meals });
})(), true);
check("29 Gerichte (User 19.09.2026: seine 7 Ideen, 3 fettärmere Varianten, 8 Vorschläge; 24.09.2026: 2 Vorschläge + 2 eigene Kombis; 26.09.2026: 7 eigene Kombis aus Build order), je höchstens 4 verschiedene Produkte aus den Tabs Edeka Graf und Eat Happy (bis 25.09.2026: 3), Gruppen Warm/Cold",
  MED.meals.length === 29 && MED.meals.every(m => m.items.length >= 1 && new Set(m.items.map(x => x.id)).size <= 4 && m.items.every(x => (x.eathappy ? EHD : T.EDEKA_ALL).items.some(p => p.id === x.id))) &&
  MED.meals.filter(m => new Set(m.items.map(x => x.id)).size === 4).map(m => m.id).join() === "m25,m26" &&
  MED.cats.map(c => c.id + ":" + c.on).join() === "warm:true,cold:true" && MED.meals.filter(m => m.cat === "warm").length === 15 &&
  new Set(MED.meals.map(m => m.id)).size === 29, true);
check("Behälter-Hinweis wird aus den Produkten abgeleitet (User 19.09.2026: Konserve abtropfen zählt auch): 20× nötig, 9× nicht; „cold cuts go on the roll“ nur, wo Brötchen und Aufschnitt dabei sind", (() => {
  const needs = m => m.items.some(x => x.drained) || m.items.some(x => x.cat === "carbs" || x.cat === "gyoza");
  return MED.meals.filter(m => m.container).length === 20 && MED.meals.filter(m => !m.container).length === 9 &&
    ["m22", "m23", "m27"].every(id => meal(id).container === false) && ["m24", "m25", "m26", "m28"].every(id => meal(id).container === true) &&
    ["m18", "m19", "m20"].every(id => meal(id).container === false && !/roll/.test(meal(id).why)) && meal("m21").container === true &&
    /cold cuts go on the roll/.test(meal("m16").why) && !/roll/.test(meal("m3").why) &&
    MED.meals.every(m => m.container === needs(m)) &&
    // ohne Schüssel: Salate, Becher, Brötchen mit Aufschnitt · mit Schüssel: Dose (m13/m14), Reis (m2), Gyoza (m4)
    meal("m3").container === false && meal("m12").container === false && meal("m16").container === false &&
    meal("m13").container === true && meal("m14").container === true && meal("m2").container === true && meal("m4").container === true &&
    /drain the tin/.test(meal("m13").why) && /Heat the rice/.test(meal("m2").why) && /out of its own pot/.test(meal("m16").why);
})(), true);
check("Der Block ist ein Schnappschuss (User 19.09.2026): jedes Produkt trägt Name, Menge, Preis, Link und alle acht Werte im Block — die Gerichte hängen nicht am Edeka-Katalog", (() => {
  const items = MED.meals.flatMap(m => m.items);
  return /^\d{4}-\d{2}-\d{2}$/.test(MED.updated) && items.length === 87 &&
    items.every(x => x.name && (x.brand || x.offline) && x.cat && x.g > 0 && (typeof x.price === "number" || (x.price === null && !!x.priceNote)) &&
      (x.offline ? x.url === null : /^https:/.test(x.url)) && T.KEYS.every(k => typeof x[k] === "number")) &&
    items.filter(x => x.offline).every(x => x.name === "Kulturheidelbeeren 125 g" && x.price === null) &&
    T.mealItems(meal("m4")) === meal("m4").items &&
    // Werte = die des Edeka-Produkts bei dieser Menge
    (() => { const x = meal("m4").items.find(y => y.drained), p = T.EDEKA.items.find(y => y.id === x.id);
      return Math.abs(x.kcal - p.p100.kcal * p.g / 100) < 0.06 && x.g === p.g; })();
})(), true);
check("Werte = Summe der Edeka-Produkte: „Chicken, chicken gyoza & white beans“ 633 kcal / C 64,2 / P 62,3 / F 9,7 (Preis = Summe der Packungspreise)", (() => {
  const r = mealRes().find(x => x.key === "m4");
  return !!r && Math.abs(r.nutrition.kcal - 632.8) < 0.15 && Math.abs(r.nutrition.carbs - 64.2) < 0.15 && Math.abs(r.nutrition.protein - 62.3) < 0.15 &&
    Math.abs(r.nutrition.fat - 9.7) < 0.15 && Math.abs(r.price - r.items.reduce((s, x) => s + x.price, 0)) < 1e-9 && r.items.length === 3;
})(), true);
check("Zielbereiche des Users (600–800 kcal · 55–100 g KH · 5–20 g Fett · 45–70 g Eiweiß): 20 von 29 Gerichten — außerhalb seine erste Idee (24,6 g Fett), die beiden Gerichte mit zwei Sweet-Chili-Sandwiches (20,2 / 22,2 g Fett) und sechs seiner Kombis vom 26.09.2026", (() => {
  const t = rawME._meta.targets, out = mealRes().map(r => ({ id: r.key, miss: Object.entries(t).filter(([k, [lo, hi]]) => r.nutrition[k] < lo || r.nutrition[k] > hi).map(([k]) => k) }));
  const bad = out.filter(x => x.miss.length);
  const miss = Object.fromEntries(bad.map(x => [x.id, x.miss.join("+")]));
  return out.length === 29 && bad.length === 9 && ["m1", "m18", "m20", "m22"].every(id => miss[id] === "fat") && miss.m24 === "kcal" && miss.m25 === "kcal+carbs" &&
    miss.m26 === "carbs" && miss.m27 === "kcal+carbs+fat" && miss.m28 === "carbs" && !miss.m23;
})(), true);
check("Sortierung nach Passung zum Ziel, alle 29 Gerichte sichtbar (showAll), Kategorie-Chips filtern warm/kalt", (() => {
  const all = mealRes(), sorted = all.every((r, i) => i === 0 || all[i - 1].score <= r.score);
  const st = T.defaultRestoState(ME);
  const coldOnly = mealRes(tDef, { ...st, cats: { warm: false, cold: true } });
  return all.length === 29 && sorted && coldOnly.length === 14 && coldOnly.every(r => r.meal.cat === "cold");
})(), true);
check("Einkaufsliste: je Produkt eine Zeile mit Kategorie, zuletzt der Behälter-Hinweis", (() => {
  const sel = mealRes().find(x => x.key === "m16"), steps = T.orderStepsFor(ME, sel);
  const sel2 = mealRes().find(x => x.key === "m2"), steps2 = T.orderStepsFor(ME, sel2);
  return steps.length === 4 && steps[3].l === "Container" && /^No container needed — Everything can be eaten/.test(steps[3].v) &&
    steps[0].v === "Exquisa Milder Skyr Natur laktosefrei 375 g" && steps2.length === 4 && /^Container needed — Heat the rice/.test(steps2[3].v);
})(), true);
check("Nicht in All/Accurate, aber als Gericht im Such-Index von „Add own order“", (() => {
  const all = T.optimizeAll(tDef, "macros", {}, 5, false);
  return !all.some(r => r._resto === "meals") && T.SEARCH_INDEX.some(x => x.resto === "Pre-selected meals" && /Skyr, oat rolls & chicken breast slices \(meal\)/.test(x.name) && Math.abs(x.kcal - 685.5) < 0.15);
})(), true);

check("Vier neue Gerichte (User 24.09.2026): Werte = Summe der Packungen, dieselbe Packung darf mehrfach stehen (2× Sandwich, 2× Gyoza), der Burrito hat keinen Preis → „+ ?“", (() => {
  const R = id => mealRes().find(x => x.key === id), near = (a, b) => Math.abs(a - b) < 0.15;
  const r18 = R("m18"), r19 = R("m19"), r20 = R("m20"), r21 = R("m21");
  const sw = T.EDEKA.items.find(p => p.name === "EDEKA Herzstücke Sandwich Sweet Chili Chicken 175 g"), ex = T.EDEKA.items.find(p => p.name === "Exquisa Körnige Frischkäsezubereitung Fitline 0,3 % 200 g");
  return near(r18.nutrition.kcal, 776) && near(r18.nutrition.carbs, 91.8) && near(r18.nutrition.protein, 53.8) && near(r18.nutrition.fat, 20.2) &&
    r18.items.filter(x => x.id === sw.id).length === 2 && T.mealProductList(r18.items) === "2× EDEKA Herzstücke Sandwich Sweet Chili Chicken 175 g + GUT&GÜNSTIG Körniger Frischkäse Leicht 200 g" &&
    near(r19.nutrition.kcal, 680) && near(r19.nutrition.protein, 49.9) && near(r19.nutrition.fat, 19.5) &&
    r19.items.some(x => x.price === null && /no price online/.test(x.priceNote)) && Math.abs(r19.price - ex.price) < 1e-9 &&
    near(r20.nutrition.kcal, 782) && near(r20.nutrition.carbs, 92.8) && near(r20.nutrition.protein, 49.8) && near(r20.nutrition.fat, 22.2) && near(r20.nutrition.salt, 4.8) &&
    near(r21.nutrition.kcal, 716) && near(r21.nutrition.carbs, 89.9) && near(r21.nutrition.protein, 57.6) && near(r21.nutrition.fat, 11.2) && near(r21.nutrition.fibre, 7.8) && near(r21.nutrition.salt, 6.5) &&
    r21.items.length === 4 && T.orderStepsFor(ME, r21).length === 5 &&
    T.mealProductList(r21.items) === "2× EDEKA Herzstücke Gyoza Hähnchen 150 g + EDEKA Herzstücke Gemüsenudeln Karotte 250 g + EDEKA Herzstücke Hähnchenbrust-Filetstück Klassik 150 g";
})(), true);
check("Schnappschuss bleibt beim Ergänzen (User 19.09.2026: „so bleiben wie aktuell“): bestehende Gerichte behalten Werte und Stand, nur neue bekommen die aktuellen Edeka-Daten; --refresh erneuert alle, --refresh=<ids> nur diese; Quelle der Werte wie im Edeka-Tab", (() => {
  const keep = updME.buildData(rawME, rawTAB, { old: MED }), all = updME.buildData(rawME, rawTAB, { old: MED, refresh: true });
  const only = updME.buildData(rawME, rawTAB, { old: MED, refresh: ["m19"] });
  const one = updME.buildData(rawME, rawTAB, { old: { updated: "2026-09-19", meals: MED.meals.filter(m => m.id !== "m18") }, today: "2030-01-01" });
  let tooMany = false;
  try { updME.buildData({ meals: [{ id: "x", name: "x", temp: "cold", items: rawME.meals[0].items.concat(rawME.meals[1].items.slice(1)) }] }, rawTAB); } catch (e) { tooMany = /verschiedene Produkte/.test(e.message); }
  return keep.kept.length === 29 && keep.fresh.length === 0 && keep.meals.every((m, i) => m.items === MED.meals[i].items) &&
    all.fresh.length === 29 && only.fresh.join() === "m19" && only.kept.length === 28 &&
    one.fresh.join() === "m18" && one.meals.find(m => m.id === "m18").asOf === "2030-01-01" && one.updated === "2030-01-01" &&
    ["m1", "m4", "m16"].every(id => meal(id).asOf === "2026-09-20") && ["m18", "m19", "m20", "m21"].every(id => meal(id).asOf === "2026-09-24") &&
    ["m22", "m23", "m24", "m25", "m26", "m27", "m28"].every(id => meal(id).asOf === MED.updated) &&
    MED.meals.every(m => /^\d{4}-\d{2}-\d{2}$/.test(m.asOf) && m.asOf <= MED.updated) && T.MEALS_ASOF === "2026-09-20 / 2026-09-24 / " + MED.updated && tooMany &&
    meal("m19").items[0].ref === "edeka.de (manufacturer)" && meal("m21").items[2].ref === "EDEKA Herzstücke Gemüse Pur Karottenstifte 250 g";
})(), true);

check("Behälter-Filter (User 25.09.2026): Chips „Container needed“ und „No container needed“, beide Default an; zusammen mit Warm/Cold", (() => {
  const st0 = T.defaultRestoState(ME), box = (need, none, cats) => ({ ...st0, cats: { ...st0.cats, ...(cats || {}) }, extra: { box: { need, none } } });
  const onlyNone = mealRes(tDef, box(false, true)), onlyNeed = mealRes(tDef, box(true, false)), neither = mealRes(tDef, box(false, false));
  const coldNeed = mealRes(tDef, box(true, false, { warm: false })), warmNone = mealRes(tDef, box(false, true, { cold: false }));
  // die Chips stehen in der Config-Karte (Chip-Labels im gerenderten Baum)
  global.__h = (type, props, ...children) => ({ type, props: props || {}, children });
  const labels = []; const walk = n => { if (n == null || typeof n !== "object") return; if (Array.isArray(n)) return n.forEach(walk); if (n.props && n.props.label) labels.push({ label: n.props.label, active: n.props.active }); walk(n.children); };
  walk(T.mealsConfigCard({ st: box(true, false), update: () => {} }));
  global.__h = null;
  return JSON.stringify(st0.extra.box) === JSON.stringify({ need: true, none: true }) && mealRes().length === 29 &&
    onlyNone.length === 9 && onlyNone.every(r => !r.meal.container) && onlyNeed.length === 20 && onlyNeed.every(r => r.meal.container) && neither.length === 0 &&
    coldNeed.length === 5 && coldNeed.every(r => r.meal.cat === "cold" && r.meal.container) && warmNone.length === 0 &&
    onlyNone.map(r => r.key).sort().join() === "m12,m16,m18,m19,m20,m22,m23,m27,m3" &&
    T.MEALS_BOXES.map(b => b.name).join(" | ") === "🥣 Container needed | 📦 No container needed" &&
    labels.filter(l => /container/i.test(l.label)).map(l => l.label + ":" + l.active).join() === "🥣 Container needed:true,📦 No container needed:false";
})(), true);

check("Suche (User 25.09.2026): findet Gerichte über Namen, Produkte und Marken — umlaut-tolerant, alle Wörter, zusammen mit den Chips; ohne Treffer ein eigener Hinweis", (() => {
  const st0 = T.defaultRestoState(ME), withQ = (q, extra) => ({ ...st0, ...(extra || {}), extra: { ...st0.extra, q } });
  const ids = q => mealRes(tDef, withQ(q)).map(r => r.key).sort().join();
  const expect = re => MED.meals.filter(m => re.test(T.mealSearchText(m))).map(m => m.id).sort().join();
  const cold = mealRes(tDef, withQ("gyoza", { cats: { ...st0.cats, warm: false } }));
  global.__h = (type, props, ...children) => ({ type, props: props || {}, children });
  const inputs = [], texts = []; const walk = n => { if (n == null || n === false) return; if (Array.isArray(n)) return n.forEach(walk); if (typeof n !== "object") return texts.push(String(n)); if (n.type === "input") inputs.push(n.props); walk(n.children); };
  walk(T.mealsConfigCard({ st: withQ("gyoza"), update: () => {} }));
  global.__h = null;
  return JSON.stringify(st0.extra) === JSON.stringify({ box: { need: true, none: true }, q: "" }) &&
    ids("gyoza") === "m21,m24,m25,m26,m28,m4,m5,m6" && ids("gyoza") === expect(/gyoza/i) &&
    ids("skyr") === expect(/skyr/i) && ids("skyr").split(",").length >= 5 &&
    ids("hähnchen") === ids("haehnchen") && ids("hähnchen") === ids("hahnchen") && ids("hähnchen").split(",").length >= 8 &&
    ids("skyr bulgur") === "m12,m13" && ids("burrito") === "m19" && ids("Sweet Chili") === "m14,m18,m20" && ids("GUT&GÜNSTIG") === expect(/GUT&GÜNSTIG/) &&
    ids("") === MED.meals.map(m => m.id).sort().join() && ids("   ") === ids("") &&
    cold.length === 0 && /No meal with “gyoza”/.test(cold.empty) && mealRes(tDef, withQ("")).empty === undefined &&
    inputs.length === 1 && inputs[0].value === "gyoza" && /Search meals or products/.test(inputs[0].placeholder) && texts.includes("✕");
})(), true);

check("Sieben Kombis des Users aus Build order (User 26.09.2026): Werte und Preise = seine eingefügten Summen; bis zu vier verschiedene Produkte, 2× Frühlingsquark, Kulturheidelbeeren ohne Preis → „+ ?“", (() => {
  const R = id => mealRes().find(x => x.key === id), near = (a, b) => Math.abs(a - b) < 0.15, cents = (a, b) => Math.abs(a - b) < 0.005;
  // [id, kcal, KH, Eiweiß, Fett, Ballaststoffe, Salz, Preis] wie in den Picks des Users
  const USER = [["m22", 788.1, 92, 57.4, 20.1, 0, 6.7, 11.98], ["m23", 781.1, 97, 55.4, 17.9, 0, 7.8, 11.48], ["m24", 804.5, 93, 59.2, 17.6, 14.5, 6.5, 7.17],
    ["m25", 910.9, 137.5, 58, 13, 1.1, 6.3, 9.16], ["m26", 770.7, 116.9, 49.1, 10.7, 4.1, 4.5, 6.97], ["m27", 878.7, 107.1, 58, 22.2, 0, 6.4, 13.07],
    ["m28", 793, 100.5, 47.4, 18.1, 14.5, 5.3, 5.33]];
  const valuesOk = USER.every(([id, kcal, c, p, f, fib, salt, price]) => { const r = R(id), n = r.nutrition;
    return near(n.kcal, kcal) && near(n.carbs, c) && near(n.protein, p) && near(n.fat, f) && near(n.fibre, fib) && near(n.salt, salt) && cents(r.price, price); });
  const r26 = R("m26"), r27 = R("m27");
  return valuesOk && ["m22", "m23", "m27"].every(id => meal(id).cat === "cold") && ["m24", "m25", "m26", "m28"].every(id => meal(id).cat === "warm") &&
    rawME.meals.filter(m => /^m2[2-8]$/.test(m.id)).every(m => m.origin === "user") &&
    T.mealProductList(r27.items) === "Eat Happy Donburi Lachs Avocado + 2× MILRAM Frühlingsquark Activ 14 % Fett 185 g" && r27.items.length === 3 &&
    r27.items[0].name === "Eat Happy Donburi Lachs Avocado (362 g typ.)" && r27.items[0].g === 362 && r27.items[0].variable === true &&
    meal("m23").items[1].name === "Eat Happy Chicken Karaage Donburi (341 g typ.)" &&
    r26.items.length === 4 && r26.items.some(x => x.offline && x.price === null && x.url === null && /no price online/.test(x.priceNote)) &&
    T.mealProductList(meal("m25").items) === "EDEKA Herzstücke Gyoza Gemüse 150 g + EDEKA Herzstücke Hähnchenbrust-Filetstück Klassik 150 g + Ben's Original Express Basmatireis 220 g + EDEKA Herzstücke Gyoza Hähnchen 150 g" &&
    T.orderStepsFor(ME, R("m25")).length === 5 && T.orderStepsFor(ME, r27).length === 4 && /^Container needed/.test(T.orderStepsFor(ME, r26)[4].v);
})(), true);
check("Schalter „Must include Eat Happy“ (User 26.09.2026, Default AUS): nur Gerichte mit einer Eat-Happy-Box — zusammen mit Suche und Chips", (() => {
  const st0 = T.defaultRestoState(ME), on = { ...st0, sw: { ...st0.sw, mustEatHappy: true } };
  const res = mealRes(tDef, on), ehItems = MED.meals.flatMap(m => m.items).filter(x => x.eathappy);
  return st0.sw.mustEatHappy === false && mealRes(tDef, st0).length === 29 &&
    res.map(r => r.key).sort().join() === "m22,m23,m27" && res.every(r => r.items.some(x => x.eathappy && x.brand === "Eat Happy")) &&
    ehItems.length === 3 && ehItems.every(x => x.variable === true && /\(\d+ g typ\.\)$/.test(x.name)) &&
    mealRes(tDef, { ...on, extra: { ...st0.extra, q: "karaage" } }).map(r => r.key).join() === "m23" &&
    mealRes(tDef, { ...on, cats: { warm: true, cold: false } }).length === 0 &&
    mealRes(tDef, { ...on, extra: { ...st0.extra, box: { need: true, none: false } } }).length === 0 &&
    // der Schalter steht nur in diesem Tab, das Menü der übrigen Tabs bleibt unberührt
    !T.RESTAURANTS.some(r => r.key !== "meals" && (r.switches || []).some(x => x.id === "mustEatHappy"));
})(), true);
check("Produkt-Panel (Meals und Edeka): jeder Hinweis ein eigenes Element — „weight varies daily“ und „values: eathappy.de (manufacturer)“ verschmelzen nicht mehr zu „dailyvalues:“", (() => {
  global.__h = (type, props, ...children) => ({ type, props: props || {}, children });
  const spans = []; const walk = n => { if (n == null || typeof n !== "object") return; if (Array.isArray(n)) return n.forEach(walk); if (n.type === "span") spans.push(n.children.filter(c => typeof c === "string").join("")); walk(n.children); };
  walk(ME.renderPanel(mealRes().find(x => x.key === "m27"), {}));
  global.__h = null;
  return spans.includes("weight varies daily") && spans.includes("values: eathappy.de (manufacturer)") && !spans.some(t => /dailyvalues/.test(t));
})(), true);

// ── Kopier-Text für die Tracking-App des Users (User 26.09.2026) ──
sect("Kopier-Text „Genaue Daten der Mahlzeit“");
check("Format exakt wie die Vorlage des Users: deutsche Kopfzeile, dann Kalorien, Protein, Kohlenhydrate, Fett — je eine Dezimale mit Punkt, „g“ direkt an der Zahl", (() => {
  const tpl = "Genaue Daten der Mahlzeit, bitte exakt so übernehmen:\nKalorien 1037.8\nProtein 79.7g\nKohlenhydrate 150.9g\nFett 28.5g";
  return T.nutritionCopyText({ kcal: 1037.8, protein: 79.7, carbs: 150.9, fat: 28.5, fibre: 9, salt: 3 }) === tpl &&
    T.nutritionCopyText({ kcal: 633, protein: 62.34, carbs: 64.25, fat: 9.75 }) === "Genaue Daten der Mahlzeit, bitte exakt so übernehmen:\nKalorien 633.0\nProtein 62.3g\nKohlenhydrate 64.3g\nFett 9.8g" &&
    T.nutritionCopyText({ kcal: 0, protein: 0, carbs: 0, fat: 0 }) === "Genaue Daten der Mahlzeit, bitte exakt so übernehmen:\nKalorien 0.0\nProtein 0.0g\nKohlenhydrate 0.0g\nFett 0.0g" &&
    T.nutritionCopyText({ kcal: 878.66, protein: 58.04, carbs: 107.1, fat: 22.2 }).split("\n").length === 5;
})(), true);
check("Ein Pre-selected meal als Kopier-Text: die Werte der Bestellung, gerundet wie im Panel (m27: 878.7 kcal / 58 g Eiweiß / 107.1 g KH / 22.2 g Fett)", (() => {
  const r = mealRes().find(x => x.key === "m27");
  return T.nutritionCopyText(r.nutrition) === "Genaue Daten der Mahlzeit, bitte exakt so übernehmen:\nKalorien 878.7\nProtein 58.0g\nKohlenhydrate 107.1g\nFett 22.2g";
})(), true);
check("Textfeld + „📋 Copy“: schreibgeschützt, enthält genau den Kopier-Text; steht unter jeder Bestellung (Detail-Panel aller Tabs), unter „Order total“ (Add own order), unter Warenkorb/Picks im Edeka-Tab und unter der eigenen Bestellung in „Build my order“ (Compleat, seit 29.11.2026 auch Block House, seit 06.12.2026 McDonald's (all products), seit 10.12.2026 Knuspr, seit 22.12.2026 Eat Happy)", (() => {
  global.__h = (type, props, ...children) => ({ type, props: props || {}, children });
  const find = (n, pred, out = []) => { if (n == null || typeof n !== "object") return out; if (Array.isArray(n)) { n.forEach(x => find(x, pred, out)); return out; } if (pred(n)) out.push(n); find(n.children, pred, out); return out; };
  const texts = n => { const out = []; const walk = x => { if (x == null || x === false || x === true) return; if (Array.isArray(x)) return x.forEach(walk); if (typeof x !== "object") return out.push(String(x)); walk(x.children); }; walk(n); return out; };
  const n = { kcal: 716.2, protein: 57.64, carbs: 89.9, fat: 11.2 };
  const tree = T.CopyNutrition({ n });
  const ta = find(tree, x => x.type === "textarea"), btn = find(tree, x => x.type === "button");
  const basket = T.edekaExtra({ st: edState({ mode: "track", basket: [{ id: U.slugId("Bonduelle Kidney Bohnen 400 g"), g: 250, qty: 2 }] }), tg: {}, update: () => {} });
  const copyInBasket = find(basket, x => x.type === T.CopyNutrition);
  const picks = T.edekaExtra({ st: edState({ picks: [{ id: U.slugId("Bonduelle Kidney Bohnen 400 g"), g: 250, qty: 1 }] }), tg: {}, update: () => {} });
  const copyInPicks = find(picks, x => x.type === T.CopyNutrition);
  const empty = T.edekaExtra({ st: edState({ mode: "track" }), tg: {}, update: () => {} });
  global.__h = null;
  return ta.length === 1 && ta[0].props.readOnly === true && ta[0].props.value === T.nutritionCopyText(n) && ta[0].props.rows === 6 &&
    btn.length === 1 && typeof btn[0].props.onClick === "function" && texts(btn[0]).join("") === "📋 Copy" && texts(tree).includes("Meal data for your app") &&
    copyInBasket.length === 1 && Math.abs(copyInBasket[0].props.n.kcal - 460) < 0.05 && copyInPicks.length === 1 && Math.abs(copyInPicks[0].props.n.kcal - 230) < 0.05 &&
    find(empty, x => x.type === T.CopyNutrition).length === 0 &&
    // Platzierung im App-Code: Detail-Panel (nach den MacroBars der Bestellung), Order total, Edeka-Summe
    (SCRIPT.match(/h\(CopyNutrition,/g) || []).length === 8 && (SCRIPT.match(/h\(MacroBars, \{ n, tg: ctx\.tg \}\),\s*h\(CopyNutrition, \{ n \}\)/g) || []).length === 4 && /h\(MacroBars,\{n:sel\.nutrition,tg\}\),\s*h\(CopyNutrition,\{n:sel\.nutrition\}\)/.test(SCRIPT) &&
    /h\(MacroBars,\{n:moTotal,tg,mb:0\}\),\s*h\(CopyNutrition,\{n:moTotal/.test(SCRIPT) && /h\(MacroBars, \{ n:total, tg, mb:0 \}\),\s*h\(CopyNutrition, \{ n:total/.test(SCRIPT);
})(), true);

// ── Screenshot-Import-Parser (OCR-Text → verbleibende Makros C/P/F + "Übrig"-kcal) — Fälle aus dem London-Tool ──
sect("parseMacroScreenshot");
const OCR_CASES = [
  { name: "main_example", t: "Ubersicht\nGegessen        Ubrig        Verbrannt\n533            2.267            0\nKohlenhydrate   54 / 341 g\nEiweiss         52 / 184 g\nFett            9 / 69 g\n\nFruhstuck       533 / 840 kcal\nMittagessen     0 / 1.120 kcal\nAbendessen      0 / 0 kcal", e: { carbs: 287, protein: 132, fat: 60, kcal: 2267 } },
  { name: "missing_verbrannt_zero", t: "Ubersicht\nGegessen     Ubrig\n533         2.267\nKohlenhydrate 54 / 341 g\nEiweiss       52 / 184 g\nFett          9 / 69 g\nFruhstuck 533 / 840 kcal", e: { carbs: 287, protein: 132, fat: 60, kcal: 2267 } },
  { name: "thousands_dot_calories", t: "Gegessen   Ubrig    Verbrannt\n1.045     1.755     120\nKohlenhydrate 120 / 250 g\nEiweiss 80 / 150 g\nFett 30 / 70 g\nMittagessen 600 / 1.200 kcal", e: { carbs: 130, protein: 70, fat: 40, kcal: 1755 } },
  { name: "slash_as_pipe_I_paren", t: "Gegessen   Ubrig   Verbrannt\n533   2.267   0\nKohlenhydrate 54 | 341 g\nEiweiss 52 I 184 g\nFett 9 ) 69 g\nAbendessen 0 / 900 kcal", e: { carbs: 287, protein: 132, fat: 60, kcal: 2267 } },
  { name: "over_eaten_clamp_zero", t: "Gegessen   Ubrig   Verbrannt\n900   100   0\nKohlenhydrate 400 / 341 g\nEiweiss 200 / 184 g\nFett 80 / 69 g\nFruhstuck 900 / 840 kcal", e: { carbs: 0, protein: 0, fat: 0, kcal: 100 } },
  { name: "many_meal_rows_below", t: "Ubersicht\nGegessen   Ubrig   Verbrannt\n533   2.267   0\nKohlenhydrate 54 / 341 g\nEiweiss 52 / 184 g\nFett 9 / 69 g\nFruhstuck 533 / 840 kcal\nMittagessen 0 / 1.120 kcal\nAbendessen 0 / 700 kcal\nSnacks 0 / 300 kcal\nSport 0 / 0 kcal", e: { carbs: 287, protein: 132, fat: 60, kcal: 2267 } },
  { name: "jumbled_spacing", t: "Gegessen    Ubrig    Verbrannt\n533     2.267     0\nKohlenhydrate    54/341g\nEiweiss   52  /  184   g\nFett 9/ 69 g\nMittagessen  0/1.120 kcal", e: { carbs: 287, protein: 132, fat: 60, kcal: 2267 } },
  { name: "ubrig_misspelled_Obrig", t: "Gegessen   Obrig   Verbrannt\n533   2.267   0\nKohlenhydrate 54 / 341 g\nEiweiss 52 / 184 g\nFett 9 / 69 g\nFruhstuck 533 / 840 kcal", e: { carbs: 287, protein: 132, fat: 60, kcal: 2267 } },
  { name: "ubrig_dropped_U_brig", t: "Gegessen   brig   Verbrannt\n533   2.267   0\nKohlenhydrate 54 / 341 g\nEiweiss 52 / 184 g\nFett 9 / 69 g\nFruhstuck 533 / 840 kcal", e: { carbs: 287, protein: 132, fat: 60, kcal: 2267 } },
  { name: "macro_pair_split_across_lines", t: "Gegessen   Ubrig   Verbrannt\n533   2.267   0\nKohlenhydrate 54 /\n341 g\nEiweiss 52 /\n184 g\nFett 9 / 69 g\nFruhstuck 533 / 840 kcal", e: { carbs: 287, protein: 132, fat: 60, kcal: 2267 } },
  { name: "ubrig_unreadable_computed_fallback", t: "Gegessen   Verbrannt\nKohlenhydrate 54 / 341 g\nEiweiss 52 / 184 g\nFett 9 / 69 g\nFruhstuck 533 / 840 kcal", e: { carbs: 287, protein: 132, fat: 60, kcal: 2216 } },
  { name: "ubrig_same_line_stacked_labels", t: "Ubersicht\nGegessen 533\nUbrig 2.267\nVerbrannt 0\nKohlenhydrate 54 / 341 g\nEiweiss 52 / 184 g\nFett 9 / 69 g\nFruhstuck 533 / 840 kcal", e: { carbs: 287, protein: 132, fat: 60, kcal: 2267 } },
  { name: "real_umlauts_present", t: "Übersicht\nGegessen   Übrig   Verbrannt\n533   2.267   0\nKohlenhydrate 54 / 341 g\nEiweiß 52 / 184 g\nFett 9 / 69 g\nFrühstück 533 / 840 kcal\nMittagessen 0 / 1.120 kcal", e: { carbs: 287, protein: 132, fat: 60, kcal: 2267 } },
  { name: "kg_decoy_line_first", t: "Gegessen   Ubrig   Verbrannt\n533   2.267   0\nGewicht 80 / 75 kg\nKohlenhydrate 54 / 341 g\nEiweiss 52 / 184 g\nFett 9 / 69 g\nMittagessen 0 / 1.120 kcal", e: { carbs: 287, protein: 132, fat: 60, kcal: 2267 } },
  // OCR zerlegt den Ring (533 / 2.267 / 0) in einzelne Zeilen -> Sicherheitsnetz muss 2267 finden (nicht 0)
  { name: "ring_numbers_split_lines", t: "Ubersicht\n533\n2.267\n0\nGegessen Ubrig Verbrannt\nKohlenhydrate 54 / 341 g\nEiweiss 52 / 184 g\nFett 9 / 69 g\nFruhstuck 533 / 840 kcal", e: { carbs: 287, protein: 132, fat: 60, kcal: 2267 } },
  // "g" von der OCR verschluckt (nur Slash da) -> Pass A nimmt die ersten 3 Nicht-kcal/kg-Slashpaare
  { name: "g_unit_dropped", t: "Gegessen Ubrig Verbrannt\n533 2.267 0\nKohlenhydrate 54 / 341\nEiweiss 52 / 184\nFett 9 / 69\nFruhstuck 533 / 840 kcal", e: { carbs: 287, protein: 132, fat: 60, kcal: 2267 } },
  // Slash verschluckt (aber "g" da) -> Pass B (durch "g" verankert)
  { name: "slash_dropped_g_present", t: "Gegessen Ubrig Verbrannt\n533 2.267 0\nKohlenhydrate 54 341 g\nEiweiss 52 184 g\nFett 9 69 g\nFruhstuck 533 840 kcal", e: { carbs: 287, protein: 132, fat: 60, kcal: 2267 } },
  // OCR liest das Einheiten-"g" als "9" ("341 g" -> "3419") -> g→9-Korrektur rechnet via Übrig (2267) auf 287/132/60 zurück
  { name: "g_merged_as_9_recovery", t: "Gegessen Ubrig Verbrannt\n533 2.267 0\nKohlenhydrate 54 / 3419\nEiweiss 52 / 1849\nFett 9 / 69 g\nFruhstuck 533 / 840 kcal\nMittagessen 0 / 1.120 kcal", e: { carbs: 287, protein: 132, fat: 60, kcal: 2267 } },
  // Fett-Angleichung: Rest-Makros ergeben mehr kcal als "Übrig" (1250 > 1000) -> Fett auf (1000-400-400)/9 = 22.2
  { name: "fat_trimmed_to_fit_kcal", t: "Gegessen Ubrig Verbrannt\n50 1.000 0\nKohlenhydrate 0 / 100 g\nEiweiss 0 / 100 g\nFett 0 / 50 g", e: { carbs: 100, protein: 100, fat: 22.2, kcal: 1000 } },
  // Carbs + Protein allein schon über "Übrig" (1600 > 1000) -> Fett auf 0
  { name: "fat_trimmed_to_zero", t: "Gegessen Ubrig Verbrannt\n50 1.000 0\nKohlenhydrate 0 / 200 g\nEiweiss 0 / 200 g\nFett 0 / 50 g", e: { carbs: 200, protein: 200, fat: 0, kcal: 1000 } },
  // Ring auf EINER Zeile -> Übrig (1112) statt Gegessen (1688)
  { name: "ring_one_line_picks_ubrig_not_gegessen", t: "Heute\nWoche 64\nUbersicht  Details\n1.688 Gegessen 1.112 Ubrig 0 Verbrannt\nKohlenhydrate\nEiweiss\nFett\n187 / 341 g\n126 / 184 g\n44 / 69 g\nErnahrung\nFruhstuck 533 / 840 kcal\nMittagessen 819 / 1.120 kcal", e: { carbs: 154, protein: 58, fat: 25, kcal: 1112 } },
  // dasselbe Layout, Ring-Zahlen je auf eigener Zeile (mit Labels verschachtelt)
  { name: "ring_separate_lines_eaten_total_macros", t: "Heute\n1.688\nGegessen\n1.112\nUbrig\n0\nVerbrannt\nKohlenhydrate\n187 / 341 g\nEiweiss\n126 / 184 g\nFett\n44 / 69 g\nFruhstuck 533 / 840 kcal\nMittagessen 819 / 1.120 kcal", e: { carbs: 154, protein: 58, fat: 25, kcal: 1112 } },
];
for (const c of OCR_CASES) {
  const r = T.parseMacroScreenshot(c.t) || {};
  const ok = r.carbs === c.e.carbs && r.protein === c.e.protein && r.fat === c.e.fat && r.kcal === c.e.kcal;
  check("OCR parse: " + c.name, ok, true);
}
check("OCR parse: Müll-Text → null", T.parseMacroScreenshot("hello world, nothing here") === null, true);
check("OCR parse: non-string → null", T.parseMacroScreenshot(null) === null, true);
check("OCR parse: nur 2 Makros → null", T.parseMacroScreenshot("54 / 341 g\n52 / 184 g") === null, true);
check("OCR parse: absurd + nicht korrigierbar → null", T.parseMacroScreenshot("Gegessen Ubrig Verbrannt\n500 300 0\nKohlenhydrate 99 / 8888\nEiweiss 88 / 7777\nFett 77 / 6666") === null, true);

// ── update-lib.js (LMIV-Parsing, Plausibilität, Marker-Block) ──
sect("update-lib.js");
check("parseNum '12,5' → 12.5", U.parseNum("12,5"), 12.5);
check("parseNum '1.234' → 1234 (Tausenderpunkt)", U.parseNum("1.234"), 1234);
check("parseNum '1.234,5' → 1234.5", U.parseNum("1.234,5"), 1234.5);
check("parseNum '<0,5' → 0.5", U.parseNum("<0,5"), 0.5);
check("parseNum '-' und '--' → 0", U.parseNum("-") === 0 && U.parseNum("--") === 0, true);
check("parseNum '0,05 g' → 0.05 (Einheit ignoriert)", U.parseNum("0,05 g"), 0.05);
check("parseNum '2.267 kJ' → 2267", U.parseNum("2.267 kJ"), 2267);
check("parseNum '12.5' (Dezimalpunkt) → 12.5", U.parseNum("12.5"), 12.5);
check("parseNum: Zahl bleibt Zahl", U.parseNum(7.3), 7.3);
check("parseNum: leer / 'Spuren' / null / negativ → Fehler", throws(() => U.parseNum("")) && throws(() => U.parseNum("Spuren")) && throws(() => U.parseNum(null)) && throws(() => U.parseNum(-1)), true);
check("saltFromSodium: 0,4 g Natrium → 1 g Salz", U.saltFromSodium("0,4"), 1);
check("scalePer100: 150 g Portion (200 kcal/100 g → 300)", U.scalePer100({ kcal: 200, fat: 10, sat: 2, carbs: 20, sugars: 5, fibre: 3, protein: 8, salt: 1.2 }, 150).kcal, 300);
check("scalePer100: ohne Portionsgewicht → Fehler", throws(() => U.scalePer100({ kcal: 1 }, 0)), true);
check("slugId: Umlaute + Sonderzeichen", U.slugId("Süßkartoffel-Pommes (groß)") === "suesskartoffel_pommes_gross", true);
check("checkItem: stimmiges Item ok", U.checkItem({ kcal: 542, fat: 14, sat: 3, carbs: 62, sugars: 7, fibre: 6, protein: 42, salt: 2 }).length, 0);
check("checkItem: kcal passt nicht zu den Makros", U.checkItem({ kcal: 900, fat: 14, sat: 3, carbs: 62, sugars: 7, fibre: 6, protein: 42, salt: 2 }).length, 1);
check("checkItem: sat > fat und sugars > carbs", U.checkItem({ kcal: 100, fat: 2, sat: 3, carbs: 20, sugars: 25, fibre: 0, protein: 3.5, salt: 0 }).length, 2);
check("checkItem: angegebene Polyole zählen 2,4 statt 4 kcal/g (LMIV) — Premier Protein Deluxe 367 kcal bei 30 g KH, davon 26 g Polyole: ohne Angabe auffällig, mit Angabe stimmig; eine echte Abweichung bleibt auffällig", (() => {
  const deluxe = { kcal: 367, fat: 14, sat: 9, carbs: 30, sugars: 3.2, fibre: 0, protein: 40, salt: 0.6 };
  return U.checkItem(deluxe).length === 1 && U.checkItem({ ...deluxe, polyols: 26 }).length === 0 && U.checkItem({ ...deluxe, polyols: 0 }).length === 1 &&
    U.checkItem({ kcal: 900, fat: 14, sat: 3, carbs: 62, sugars: 7, fibre: 6, protein: 42, salt: 2, polyols: 10 }).length === 1;
})(), true);
const blk = U.wrapBlock("TEST", "node test.js", ["const TEST = 1;"]);
const htmlLF = "a\n// __TEST_DATA_START__ alt\nconst TEST = 0;\n// __TEST_DATA_END__\nb";
check("replaceBlock: ersetzt Block inkl. Marker (LF)", U.replaceBlock(htmlLF, "TEST", blk) === "a\n// __TEST_DATA_START__ (generiert via: node test.js — nicht von Hand editieren)\nconst TEST = 1;\n// __TEST_DATA_END__\nb", true);
const outCRLF = U.replaceBlock(htmlLF.replace(/\n/g, "\r\n"), "TEST", blk);
check("replaceBlock: CRLF-Datei bleibt durchgehend CRLF", outCRLF.includes("const TEST = 1;\r\n// __TEST_DATA_END__") && !/[^\r]\n/.test(outCRLF), true);
check("replaceBlock: fehlende Marker → null", U.replaceBlock("ohne marker", "TEST", blk) === null, true);
check("replaceBlock: '$&' im Inhalt bleibt wörtlich", U.replaceBlock(htmlLF, "TEST", U.wrapBlock("TEST", "x", ['const N = "A$&B";'])).includes('"A$&B"'), true);
const dl = U.acDataLines("X", [{ id: "k", name: "K", on: true }, { id: "d", name: "D", on: true, drink: true }], [{ id: "i", name: "I", cat: "k", kcal: 1, fat: 0, sat: 0, carbs: 0, sugars: 0, fibre: 0, protein: 0, salt: 0, sauce: true }], ["sauce"]);
check("acDataLines: drink- und Flag-Felder im Block", dl.some(l => l.includes("drink:true")) && dl.some(l => l.includes("sauce:true")), true);
check("buildAcItems: unbekannte Kategorie → Fehler", throws(() => U.buildAcItems([{ name: "X", cat: "nope", kcal: 1, fat: 0, sat: 0, carbs: 0, sugars: 0, fibre: 0, protein: 0, salt: 0 }], [{ id: "k" }])), true);

// ── Knuspr (Lieferdienst, Frankfurt; User 10.12.2026) ──
sect("Knuspr (Lieferdienst, Frankfurt)");
{
  const KR = T.RESTO_BY_KEY.knuspr, KB = T.KNUSPR;
  const rawKN = U.readJSON(__dirname + "/data/knuspr-raw.json");
  const knUpd = require("./knuspr-update.js"), knRef = require("./knuspr-ref.js"), knCrawl = require("./knuspr-crawl.js");
  const knSt = patch => { const s = T.defaultRestoState(KR); return Object.assign(s, patch || {}, { extra: Object.assign({}, s.extra, (patch && patch.extra) || {}), sw: Object.assign({}, s.sw, (patch && patch.sw) || {}), cats: Object.assign({}, s.cats, (patch && patch.cats) || {}) }); };
  const knRun = (t, md, pp, st, ex, inc) => T.runOptimize(KR, t, md || "macros", pp || {}, st || knSt(), ex || new Set(), inc || new Set());
  const kcalT2 = (kcal, more) => T.buildTargets("calories", 0, 0, 0, kcal, more || {});
  const tm2 = (P, C, F, more) => T.buildTargets("macros", P, C, F, 0, more || {});
  // reproduzierbarer Zufall (mulberry32)
  const rng = seed => () => { seed |= 0; seed = seed + 0x6D2B79F5 | 0; let t = Math.imul(seed ^ seed >>> 15, 1 | seed); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };

  check("Registry: Knuspr als letzter Tab (nach den Pre-selected meals) — Build-Your-Own, Plattform „Knuspr“, offizielle Daten, nicht in All/Accurate, Einkaufsliste; Schalter „No tuna“ (AN) und „No fish“ (AUS) wie im Edeka-Tab; Speicher fra_knuspr (Baukasten) und fra_knuspr_saved (gespeicherte Gerichte); keine eigenen Startwerte, keine „Must include“-Liste (seit 10.12.2026, abends)", (() => {
    const i = T.RESTAURANTS.indexOf(KR);
    return !!KR && i === T.RESTAURANTS.length - 1 && T.RESTAURANTS[i - 1].key === "meals" && KR.kind === "byo" && KR.platform === "Knuspr" && KR.accurate === true && KR.skipAll === true &&
      KR.guideLabel === "🛒 Shopping list (Knuspr)" && JSON.stringify(T.defaultRestoState(KR).sw) === '{"noTuna":true,"noFish":false}' && T.LS.knuspr === "knuspr" && T.LS.knusprSaved === "knuspr_saved" &&
      !KR.includables && T.includablesFor(KR).length === 0 && typeof KR.showAll === "function" && typeof KR.resultsLabel === "function" && typeof KR.optimizeKey === "function" &&
      !KR.targetDefaults && KR.validate().length === 0 && T.validateRegistry(T.RESTAURANTS).length === 0 &&
      /grams used/.test(KR.priceHint) && T.RESTAURANTS.filter(r => r.priceHint).map(r => r.key).join() === "eathappy,knuspr" && /R&&R\.priceHint/.test(SCRIPT);
  })(), true);
  check("Freunde-Version: Knuspr in keinem Freundes-Link (User 10.12.2026, abends: „Aus allen Freunde-Version bitte Knuspr raus“) — auch nicht im Such-Index von „Add own order“; die übrigen Tabs der Freunde-Version bleiben; „Build my order“ nur in der vollen App", (() => {
    const keys = v => T.visibleTabs(T.SHARE_VIEWS[v]).restos.map(r => r.key), views = Object.keys(T.SHARE_VIEWS);
    return views.length === 3 && views.every(v => !keys(v).includes("knuspr")) && !T.viewSearchIndex(T.SHARE_VIEWS.friends).some(e => e.resto === KR.name) && T.SEARCH_INDEX.some(e => e.resto === KR.name) &&
      JSON.stringify(T.SHARE_VIEWS.friends.without) === '["compleatuber","compleatwinteruber","knuspr"]' && keys("friends").length === T.RESTAURANTS.length - 3 && keys("friends").includes("meals") && keys("friends").includes("blockhouse") &&
      T.compleatBuilderAvailable(null) === true && T.compleatBuilderAvailable("friends") === false;
  })(), true);

  // ── Daten ──
  check("KNUSPR-Block = knuspr-update.js(data/knuspr-raw.json): Produkte, Kategorien, BLS-Referenzen, Stand", (() => {
    const b = knUpd.build(rawKN);
    return JSON.stringify(b.rows) === JSON.stringify(KB.items) && JSON.stringify(b.cats) === JSON.stringify(KB.cats) && JSON.stringify(b.refs) === JSON.stringify(KB.refs) &&
      KB.asOf === rawKN._meta.fetchedAt.slice(0, 10) && KB.blocked === rawKN._meta.blocked.length && KB.noData === rawKN._meta.noData.length;
  })(), true);
  check("Jedes Produkt in der App = Rohdaten: Name, Kategorie, Werte je 100 g bzw. 100 ml, Packung, Preis, Merkmale (nicht vorrätig, Fisch, Thunfisch, Würzgemüse, Weizengluten/Erbsenprotein, Koriander/Minze, kcal aus kJ, nicht angegebene Werte)", (() => {
    const byId = new Map(rawKN.items.map(d => [d.id, d]));
    return T.KNUSPR_ITEMS.length === rawKN.items.length && rawKN.items.length > 8000 && T.KNUSPR_ITEMS.every(x => {
      const d = byId.get(x.kid);
      return d && x.id === "kn" + d.id && x.name === d.name && x.cat === d.cat && T.KEYS.every(k => Math.abs(x.p100[k] - d.per100[k]) <= 5e-4) && x.price === d.price && Math.abs(x.pack - d.pack) < 1e-6 &&
        x.unit === (d.packUnit === "piece" ? "pc" : d.packUnit) && !!x.out === !d.inStock && !!x.fish === !!d.fish && !!x.tuna === !!d.tuna && !!x.aromatic === !!d.aromatic &&
        !!x.gluten === !!d.wheatGluten && !!x.pea === !!d.pea && !!x.dislike === !!d.dislike && !!x.herbs === !!d.herbs && !!x.fromKJ === !!d.kcalFromKJ && !!x.ml === (d.basis === "ml") &&
        x.nd.slice().sort().join() === (d.notDeclared || []).slice().sort().join() && x.slot === (T.KN_CAT[d.cat].slot || null);
    });
  })(), true);
  check("Sortiment (User 10.12.2026: „Alle Lebensmittel“): 44 Kategorien; Plätze Protein/Basis/Gemüse/Fett-Sauce; Getränke, Süßes, Brot, Hülsenfrüchte, Quark, Aufschnitt, Innereien, Fischstäbchen und Obst starten aus; ohne Alkohol, Wasser, Kaffee/Tee, Baby, Drogerie, Tier, Haushalt", (() => {
    const c = id => KB.cats.find(x => x.id === id), ex = rawKN._meta.excluded;
    return KB.cats.length === 44 && ["poultry", "beef", "pork", "mince", "lamb", "meat_ready", "fish", "fish_tins", "eggs", "vegan_protein"].every(id => c(id).slot === "protein" && c(id).on) &&
      ["offal", "fish_breaded", "legumes", "dairy_protein", "coldcuts"].every(id => c(id).slot === "protein" && !c(id).on) &&
      ["rice", "pasta", "potatoes", "grains"].every(id => c(id).slot === "base" && c(id).on) && ["bread", "oats"].every(id => c(id).slot === "base" && !c(id).on) &&
      ["veg_fresh", "salad", "veg_frozen", "veg_tins"].every(id => c(id).slot === "veg" && c(id).on) && c("fruit").slot === "veg" && !c("fruit").on &&
      ["oils", "cheese", "nuts", "sauces", "cream"].every(id => c(id).slot === "fat" && c(id).on) && ["drinks", "sweets", "snacks", "spices", "herbs", "ready"].every(id => !c(id).slot) &&
      ex.alcohol.count > 0 && ex.water.count > 0 && ex["coffee/tea"].count > 0 && !T.KNUSPR_ITEMS.some(x => /\b(bier|wein|wodka|whisky|rum|gin|sekt|prosecco)\b/i.test(x.name) && !/alkoholfrei|0,0/i.test(x.name) && x.cat === "drinks");
  })(), true);
  check("Schalentier (User 13.09.2026): keins im Block — Name, Zutaten oder Allergenliste „enthält“ (auch unplausible Angaben der Liste bleiben sicherheitshalber draußen, mit Grund in _meta.shellfish)", (() => {
    const sh = rawKN._meta.shellfish, names = new Set(sh.map(s => s.name));
    return T.KNUSPR_ITEMS.every(x => !T.isShellfish(x) && !names.has(x.name)) && sh.length > 0 && sh.every(s => s.name && s.by) && sh.some(s => s.by.startsWith("Allergenliste")) && sh.some(s => s.by === "Name/Zutaten");
  })(), true);
  check("Spurenhinweise zählen nicht (User 13.09.2026) — auch mit Tippfehler „Kanns Spuren“, langen Listen „Kann GERSTE, KREBSTIERE … enthalten“ und „könnte … Spuren“; eine echte Zutat vor dem Hinweis bleibt", (() => {
    const sh = s => knCrawl.SHELLFISH_RE.test(knCrawl.stripTraces(s));
    return !sh("Lachsfilet, Salz, Zucker, Rauch Kanns Spuren von Krebstieren, Senf, Sulfiten und Weichtieren enthalten.") &&
      !sh("Zwiebeln. Kann GERSTE, KREBSTIERE, EIER, ERDNÜSSE, MILCH, SELLERIE, SENF, SESAM und SOJA enthalten.") &&
      !sh("Kurkuma. Daher könnte dieses Gericht Spuren von Gerste, Krebstieren, Fisch und Weichtieren enthalten.") &&
      sh("Zutaten: Garnelen (Krustentiere), Salz. Kann Spuren von Sellerie enthalten.") && sh("Zutaten: Weizen, getrocknete GARNELEN, Salz, kann Spuren von Sellerie enthalten");
  })(), true);
  check("Unstimmige offizielle Werte (kcal ≠ 4·KH + 4·E + 9·F, gesättigte > Fett, Zucker > KH) gesperrt — mit Grund in _meta.blocked, nicht im Block; Polyole erklären zu niedrige kcal (dann nur Auffälligkeit)", (() => {
    const bl = rawKN._meta.blocked;
    return bl.length > 0 && bl.every(b => b.issues.length && !T.KN_BY_ID["kn" + b.id]) && T.KNUSPR_ITEMS.filter(x => !x.ref).every(x => {
      const issues = U.checkItem(Object.assign({ name: x.name }, x.p100));
      return !issues.length || rawKN._meta.anomalies.some(a => a.name === x.name && /Polyole/.test(a.note));
    });
  })(), true);
  check("Trockenware mit den Werten der zubereiteten Ware gesperrt (Knuspr zeigt „pro 100 g“, übernimmt aber bei manchen trocken verkauften Produkten die Spalte „zubereitet“): alle Ben's-Original-Kochbeutel und 10-Minuten-Reise, Kölln Hafer-Porridge, Clusters, M&S Eiernudeln, PPURA Lasagne aus Mais & Reis; verzehrfertig Verkauftes bleibt (Express-Reis, Gnocchi, Spätzle, Udon, frische Ramen); im Tracker kein Reis, keine Nudeln, kein Getreide und keine Flocken unter 250 kcal je 100 g außer verzehrfertiger Ware", (() => {
    const dry = rawKN._meta.blocked.filter(b => b.issues.some(i => i.startsWith("dry")));
    const names = dry.map(b => b.name).join(" | ");
    const kept = n => T.KNUSPR_ITEMS.some(x => x.name === n);
    return dry.length >= 13 && dry.every(b => knCrawl.DRY_CATS.includes(b.cat)) && dry.filter(b => /^Ben's Original/.test(b.name) && /Kochbeutel|10-? ?Min/.test(b.name)).length >= 8 &&
      /Kölln Hafer-Porridge feine Basis/.test(names) && /Clusters Mandel Cerealien/.test(names) && /Mittelbreite Eiernudeln/.test(names) && /PPURA BIO Lasagne aus Mais & Reis/.test(names) &&
      !T.KNUSPR_ITEMS.some(x => /^Ben's Original/.test(x.name) && /Kochbeutel/.test(x.name)) &&
      kept("Ben's Original Express Basmati-Reis") && kept("Kitchin Gnocchi") && kept("Just Taste Bio Udon Nudeln") && kept("Miyako Japan Ramen Nudeln japanisch") && kept("Henglein Eierspätzle pfannenfertig") &&
      kept("Kitchin Langkorn Reis Kochbeutel") && T.KNUSPR_ITEMS.find(x => x.name === "Kitchin Langkorn Reis Kochbeutel").p100.kcal > 300 &&
      T.KNUSPR_ITEMS.filter(x => knCrawl.DRY_CATS.includes(x.cat) && !x.ref && x.p100.kcal < knCrawl.DRY_MIN_KCAL).every(x => knCrawl.READY_RE.test(x.name) || !knCrawl.dryIssue({ valuesFrom: "knuspr", cat: x.cat, per100: x.p100, name: x.name }, "Wasser")) &&
      knCrawl.dryIssue({ valuesFrom: "knuspr", cat: "rice", name: "Test Kochbeutel", per100: { kcal: 150 } }, "Basmatireis") !== null &&
      knCrawl.dryIssue({ valuesFrom: "knuspr", cat: "pasta", name: "Test Nudeln", per100: { kcal: 150 } }, "Weizenmehl, Trinkwasser, Ei") === null &&
      knCrawl.dryIssue({ valuesFrom: "knuspr", cat: "rice", name: "Test Express Reis", per100: { kcal: 150 } }, "Reis") === null &&
      knCrawl.dryIssue({ valuesFrom: "knuspr", cat: "rice", name: "Test Reis", per100: { kcal: 350 } }, "Reis") === null;
  })(), true);
  check("Produkte ohne Nährwerte: Referenzwerte aus dem BLS 4.0 (Max Rubner-Institut; User 10.12.2026: „offizielle … von sehr seriösen Quellen“) — je Produkt Code, Name, foodId und Werte = abgerufene BLS-Werte; nur für Produkte ohne eigene Werte", (() => {
    const foods = rawKN._meta.references.foods, refs = T.KNUSPR_ITEMS.filter(x => x.ref);
    return refs.length === rawKN._meta.counts.bls && refs.length > 300 && refs.every(x => {
      const f = foods[x.ref[1]], d = rawKN.items.find(y => y.id === x.kid);
      return f && /^[A-Z][0-9A-Z]{6}$/.test(x.ref[0]) && f.code === x.ref[0] && f.foodId === x.ref[2] && d.valuesFrom.startsWith("BLS 4.0") && T.KEYS.every(k => Math.abs(f.per100[k] - x.p100[k]) < 1e-6);
    });
  })(), true);
  check("BLS-Regeln (knuspr-ref.js) treffen das Richtige: Granatapfel ≠ Apfel, Knoblauch ≠ Lauch, frische Ananas/Pfirsiche ja, aus der Dose nein, Kochbanane eigener Eintrag, Johannisbeeren nur mit Farbe, kein Trüffel, kein Saibling, keine Mischungen, Käse nur mit Fettstufe, kein Iberico", (() => {
    const m = (name, cat) => (knRef.match({ name, cat }) || {}).bls || null;
    return m("Granatapfel, 1 Stk.", "fruit") === "Granatapfel roh" && m("Apfel Kanzi, 1 Stk.", "fruit") === "Apfel roh" && m("BIO Knoblauch, Netz", "veg_fresh") === "Knoblauch roh" &&
      m("Reinheimer`s Lauch, Bund", "veg_fresh") === "Porree/Lauch, roh" && m("Karotten, 2kg Beutel", "veg_fresh") === "Karotte/Möhre, roh" &&
      m("Reinheimer's Karotten ganz, geschält & gegart", "veg_fresh") === "Karotte/Möhre, gekocht" && m("Plantain - Kochbanane, 1 Stk.", "fruit") === "Kochbanane roh" &&
      m("SanLucar Ananas, 1 Stk.", "fruit") === "Ananas roh" && m("Fairtrade Original Ananasstücke in eigenem Saft", "fruit") === null && m("Libby's Pfirsiche natursüß", "fruit") === null &&
      m("SanLucar Pfirsiche gelb, 1 Stk.", "fruit") === "Pfirsich roh" && m("Johannisbeeren, Schale", "fruit") === null && m("Weißer Alba Trüffel", "veg_fresh") === null &&
      m("Fischzucht Rameil Hessisches BIO Saiblingsfilet", "fish") === null && m("Paprika Mix, 1 Beutel", "veg_fresh") === null && m("Miil Gouda 48%", "cheese") === "Gouda 48 % Fett i. Tr." &&
      m("Miil Emmentaler in Scheiben", "cheese") === null && m("Thüringer Duroc Schweine-Karree", "pork") === "Schwein Kotelett (Rücken/caudal) roh" &&
      m("Spanisches Iberico Schwein Filet im Ganzen", "pork") === null && m("Trauben Mix hell/dunkel, kernlos, Schale", "fruit") === "Weintraube roh";
  })(), true);
  check("BLS-Werte stimmig nach den LMIV-Faktoren des BLS: Zitronen (6 g organische Säuren, 3 kcal/g) im Tracker; Kochbanane (gesättigte > Fett im BLS) gesperrt", (() => {
    const lem = T.KNUSPR_ITEMS.filter(x => /Zitronen, Netz$/.test(x.name));
    return lem.length >= 2 && lem.every(x => x.ref && x.ref[1] === "Zitrone roh") && rawKN._meta.blocked.some(b => /Kochbanane/.test(b.name) && /sat/.test(b.issues.join()));
  })(), true);

  // ── Mengen-Löser: exakt (gegen alle Ecken des LPs) ──
  const knBrute = (free, fix, terms) => {
    const n = free.length, lines = [];
    for (const tmx of terms.L1) lines.push([free.map(f => f.v[tmx.k]), tmx.target - fix[tmx.k]]);
    for (const o of terms.one) lines.push([free.map(f => f.v[o.k]), o.bound - fix[o.k]]);
    for (let j = 0; j < n; j++) { const e = new Array(n).fill(0); e[j] = 1; lines.push([e, free[j].lo]); lines.push([e.slice(), free[j].hi]); }
    const solve = (A, b) => {
      const M = A.map((r, i) => r.concat([b[i]]));
      for (let c = 0; c < n; c++) {
        let p = c; for (let r = c + 1; r < n; r++) if (Math.abs(M[r][c]) > Math.abs(M[p][c])) p = r;
        if (Math.abs(M[p][c]) < 1e-12) return null;
        [M[c], M[p]] = [M[p], M[c]];
        for (let r = 0; r < n; r++) if (r !== c) { const f = M[r][c] / M[c][c]; for (let k = c; k <= n; k++) M[r][k] -= f * M[c][k]; }
      }
      return M.map((r, i) => r[n] / r[i]);
    };
    let best = Infinity;
    const rec = (start, chosen) => {
      if (chosen.length === n) {
        const x = solve(chosen.map(i => lines[i][0].slice()), chosen.map(i => lines[i][1]));
        if (!x || x.some((v, j) => !(v >= free[j].lo - 1e-7 && v <= free[j].hi + 1e-7))) return;
        best = Math.min(best, T.knObjective(free, x.map((v, j) => Math.min(free[j].hi, Math.max(free[j].lo, v))), fix, terms));
        return;
      }
      for (let i = start; i < lines.length; i++) { chosen.push(i); rec(i + 1, chosen); chosen.pop(); }
    };
    rec(0, []);
    return best;
  };
  const randProblem = (r, n, mode) => {
    const free = [];
    for (let j = 0; j < n; j++) {
      const P = r() * 30, C = r() * 80, F = r() * 30, fib = r() * 8, salt = r() * 2;
      const v = new Float64Array([(4 * P + 4 * C + 9 * F + 2 * fib) / 100, F / 100, F / 300, C / 100, C / 400, fib / 100, P / 100, salt / 100, r() * 0.03]);
      const lo = r() < 0.3 ? 0 : 5 + r() * 60, hi = lo + 20 + r() * 400;
      free.push({ v, lo, hi, c: r() < 0.2 ? r() * 0.05 : r() * 0.0005 });
    }
    const fix = new Float64Array(9); if (r() < 0.6) { const g = 100 + r() * 200; fix[0] = 0.4 * g; fix[1] = 0.003 * g; fix[3] = 0.06 * g; fix[5] = 0.025 * g; fix[6] = 0.025 * g; fix[7] = 0.0005 * g; fix[8] = 0.004 * g; }
    const more = {};
    if (r() < 0.35) more.fibMin = 5 + r() * 20;
    if (r() < 0.2) more.sMax = 0.5 + r() * 3;
    const t = mode === "macros" ? tm2(Math.round(20 + r() * 90), Math.round(r() < 0.15 ? 0 : 20 + r() * 150), Math.round(5 + r() * 50), more) : kcalT2(Math.round(300 + r() * 900), more);
    const p = mode === "macros" ? {} : { hp: r() < 0.5, lf: r() < 0.4, lc: r() < 0.2 };
    if (p.hp && r() < 0.3) { p.hp = false; p.lp = true; }
    // Preislimit (Stelle 8: € je g) in einem Drittel der Fälle, irgendwo zwischen den Kosten bei lo und bei hi
    let budget;
    if (r() < 0.35) { const at = side => fix[8] + free.reduce((s2, f2) => s2 + f2.v[8] * f2[side], 0); budget = at("lo") + r() * (at("hi") - at("lo")); }
    return { free, fix, terms: T.knTerms(t, mode, p, budget) };
  };
  check("Mengen-Löser knFit exakt: 600 Zufallsfälle (1–4 freie Produkte; Makro- und Kalorien-Modus mit Präferenzen; Fibre-/Salt-Grenzen; Kosten; Preislimit als einseitige Grenze auf die Kosten) — Zielwert = Minimum über alle Ecken des linearen Programms", (() => {
    const r = rng(20261210); let ok = 0, bad = [];
    for (let i = 0; i < 600; i++) {
      const pr = randProblem(r, 1 + Math.floor(r() * 4), r() < 0.6 ? "macros" : "calories");
      const x = T.knFit(pr.free, pr.fix, pr.terms), got = T.knObjective(pr.free, x, pr.fix, pr.terms), want = knBrute(pr.free, pr.fix, pr.terms);
      const inBox = Array.from(x).every((v, j) => v >= pr.free[j].lo - 1e-9 && v <= pr.free[j].hi + 1e-9);
      if (inBox && Math.abs(got - want) <= 1e-7 * (1 + Math.abs(want))) ok++; else if (bad.length < 3) bad.push(i + ": " + got + " vs " + want);
    }
    if (bad.length) console.log("    " + bad.join(" | "));
    return ok === 600;
  })(), true);
  check("Schnelle Wege des Lösers: Makro-Modus mit 3 Produkten trifft das Ziel exakt (Gleichungen + Dualwerte), Kalorien-Modus ohne Grenzen per Greedy — beide = Simplex", (() => {
    const r = rng(7); let n = 0, ok = 0;
    for (let i = 0; i < 300; i++) {
      const pr = randProblem(r, 3, i % 2 ? "macros" : "calories"); pr.terms.one = [];
      const cl = new Float64Array(3); for (let j = 0; j < 3; j++) { cl[j] = pr.free[j].c; for (let k = 0; k < 8; k++) cl[j] += pr.terms.lin[k] * pr.free[j].v[k]; }
      const fast = pr.terms.L1.length === 3 ? T.knExact3(pr.free, pr.fix, pr.terms, cl) : pr.terms.L1.length <= 1 ? T.knGreedy(pr.free, pr.fix, pr.terms.L1[0] || null, cl) : null;
      if (!fast) continue;
      n++;
      const slow = T.knSimplexFit(pr.free, pr.fix, pr.terms, cl);
      if (Math.abs(T.knObjective(pr.free, fast, pr.fix, pr.terms) - T.knObjective(pr.free, slow, pr.fix, pr.terms)) <= 1e-7) ok++;
    }
    return n > 100 && ok === n;
  })(), true);

  // ── Gerichte: Generator ──
  const fake = (id, cat, P, C, F, price, more) => {
    const fib = (more && more.fibre) || 0, p100 = { kcal: 4 * P + 4 * C + 9 * F + 2 * fib, fat: F, sat: F / 3, carbs: C, sugars: C / 5, fibre: fib, protein: P, salt: (more && more.salt) || 0.2 };
    return Object.assign({ id: "kn" + id, kid: id, name: "Test " + id, cat, slot: T.KN_CAT[cat].slot || null, pack: 500, unit: "g", price, p100, nd: [], packG: 500, cpg: price / 500,
      v: Float64Array.from(T.KEYS, k => p100[k] / 100), fam: "t" + id }, more || {});
  };
  const FP = [fake(1, "poultry", 23, 0, 2, 6), fake(2, "beef", 21, 0, 9, 9), fake(3, "eggs", 13, 1, 10, 3, { pack: 10, unit: "pc", packG: 600, cpg: 3 / 600 }), fake(4, "vegan_protein", 15, 3, 8, 2.5)];
  const FB = [fake(11, "rice", 7, 78, 1, 2), fake(12, "pasta", 13, 70, 2, 1.5), fake(13, "potatoes", 2, 15, 0.1, 2.5, { fibre: 2 })];
  const FV = [fake(21, "veg_fresh", 3, 4, 0.4, 2, { fibre: 3 }), fake(22, "veg_tins", 3, 12, 1, 1.2, { fibre: 4 })];
  const FF = [fake(31, "oils", 0, 0, 100, 5), fake(32, "cheese", 25, 0, 30, 12), fake(33, "sauces", 2, 10, 4, 3)];
  const knBruteDish = (t, mode, p, pools, vegG) => {
    const T0 = T.knTargetKcal(t, mode), terms = T.knTerms(t, mode, p);
    let best = Infinity;
    for (const pc of pools.protein) for (const bc of [null, ...pools.base]) for (const fc of [null, ...pools.fat]) for (const vc of (pools.veg.length ? pools.veg : [null])) {
      const free = [[pc, "protein"], [bc, "base"], [fc, "fat"]].filter(([it]) => it).map(([it, s]) => { const [lo, hi] = T.knBounds(it, s, T0); return T.knCand(it, s, lo, hi); });
      const fix = new Float64Array(8); if (vc) for (let k = 0; k < 8; k++) fix[k] = vc.v[k] * vegG;
      const x = T.knFit(free, fix, terms);
      const parts = free.map((f, j) => ({ it: f.it, slot: f.slot, g: Math.min(Math.floor(f.hi), Math.max(Math.ceil(f.lo), Math.round(x[j]))) }));
      if (vc) parts.push({ it: vc, slot: "veg", g: vegG });
      best = Math.min(best, T.knDish(parts, t, mode, p).score);
    }
    return best;
  };
  check("Generator exakt (Suche ohne Strahl-Grenze): bestes Gericht = vollständige Durchrechnung aller Kombinationen (Protein × Basis oder keine × Fett/Sauce oder keins × Gemüse) — Makro- und Kalorien-Modus, mit Fibre-Grenze, 12 Fälle", (() => {
    const pools = { protein: FP, base: FB, veg: FV, fat: FF }, cases = [[tm2(65, 85, 20), "macros", {}], [tm2(40, 100, 25), "macros", {}], [tm2(50, 40, 15), "macros", {}], [tm2(90, 120, 30), "macros", {}],
      [tm2(65, 85, 20, { fibMin: 15 }), "macros", {}], [tm2(30, 0, 10), "macros", {}], [kcalT2(450), "calories", { hp: true, lf: true }], [kcalT2(800), "calories", {}], [kcalT2(600), "calories", { lc: true }],
      [kcalT2(700, { sMax: 1 }), "calories", { hp: true }], [tm2(65, 85, 20), "macros", {}, 0], [tm2(65, 85, 20), "macros", {}, 300]];
    return cases.every(([t, md, pp, vg]) => {
      const vegG = vg == null ? 200 : vg, res = T.knDishes(t, md, pp, { pools: vg === 0 ? { ...pools, veg: [] } : pools, vegG, beam: Infinity, maxMs: Infinity });
      return res.length > 0 && Math.abs(res[0].score - knBruteDish(t, md, pp, vg === 0 ? { ...pools, veg: [] } : pools, vegG)) < 1e-9;
    });
  })(), true);
  check("Generator: Mengen auf ganze Gramm in den Grenzen ihres Platzes (Protein ab 50 g, Fett/Sauce je Kategorie, Eier höchstens 5 Stück), Gemüse mit der gewählten Menge; Preis = Gramm × Grundpreis, Stück-Packungen ohne Grammzahl mit dem Packungspreis", (() => {
    const T0 = T.knTargetKcal(tm2(65, 85, 20), "macros");
    const res = T.knDishes(tm2(65, 85, 20), "macros", {}, { pools: { protein: FP, base: FB, veg: FV, fat: FF }, vegG: 150, beam: Infinity, maxMs: Infinity });
    return res.length >= 4 && res.every(d => d.items.every(x => {
      const it = [...FP, ...FB, ...FV, ...FF].find(y => y.id === x.id), [lo, hi] = x.slot === "veg" ? [150, 150] : T.knBounds(it, x.slot, T0);
      return Number.isInteger(x.g) && x.g >= Math.ceil(lo) && x.g <= Math.floor(hi) && (x.slot !== "veg" || x.g === 150);
    }) && Math.abs(d.price - Math.round(d.items.reduce((s, x) => s + T.knCost([...FP, ...FB, ...FV, ...FF].find(y => y.id === x.id), x.g), 0) * 100) / 100) < 1e-9) &&
      T.knBounds(FP[2], "protein", 5000)[1] === 300 && T.knBounds(FF[0], "fat", 5000)[1] === 40 && T.knBounds(FF[1], "fat", 5000)[1] === 60 && T.knBounds(FF[2], "fat", 5000)[1] === 150;
  })(), true);
  check("Höchstens 3 g Salz je Produkt im Gericht (ohne Salz-Ziel bestraft der Score Salz nicht — sonst würde Fischsauce zur Eiweißquelle): Obergrenze 300 / Salz je 100 g; bringt schon die Mindestmenge mehr, taugt das Produkt nicht für den Platz", (() => {
    const fishSauce = fake(41, "sauces", 10, 5, 0, 3, { salt: 26 }), soy = fake(42, "sauces", 8, 5, 0, 3, { salt: 10 });
    return T.knPoolOk(fishSauce, "fat") === false && T.knPoolOk(soy, "fat") === true && Math.abs(T.knBounds(soy, "fat", 800)[1] - 30) < 1e-9 && T.knBounds(soy, "fat", 800)[0] === 15 &&
      Math.abs(T.knBounds(FF[0], "fat", 800)[1] - 0.35 * 800 / 9) < 1e-9 && T.knBounds(FF[0], "fat", 5000)[1] === 40 && T.knLo(FB[2], "base") === 100 && T.knLo(FF[1], "fat") === 10;
  })(), true);

  // ── Echte Daten: der Generator hinter „✨ Complete to my macros“ (leerer Baukasten = ganze Gerichte; bis 10.12.2026 abends „Suggest dishes“) ──
  const genSt = patch => knSt(Object.assign({}, patch || {}, { extra: Object.assign({ mode: "build", complete: true, picks: [] }, (patch && patch.extra) || {}) }));
  const knGen = (t, md, pp, st, ex) => knRun(t, md, pp, st || genSt(), ex);
  const KRES = knGen(tm2(65, 85, 20));
  const itemOf = x => T.KN_BY_ID[x.id];
  check("Standardziele C85/P65/F20 (Complete to my macros, leerer Baukasten): 20 Gerichte aus Protein + Basis + Gemüse (200 g) + Fett/Sauce, jedes Protein höchstens einmal; was die Abwechslung auswählt, ist höchstens 0,25 schlechter als das beste (schwächere füllen nur auf) — die ersten 8 treffen das Ziel auf ± 1 g je Makro", (() => {
    const fams = KRES.map(d => itemOf(d.items.find(x => x.slot === "protein")).fam), best = Math.min(...KRES.map(d => d.score));
    return KRES.length === 20 && !KRES.approx && KRES.every(d => d.items.filter(x => x.slot === "protein").length === 1 && d.items.filter(x => x.slot === "veg").every(x => x.g === 200)) && new Set(fams).size === 20 &&
      KRES[0].score === best && KRES.slice(0, 8).every(d => Math.abs(d.nutrition.protein - 65) <= 1 && Math.abs(d.nutrition.carbs - 85) <= 1 && Math.abs(d.nutrition.fat - 20) <= 1 && d.score <= best + 0.25 + 1e-9);
  })(), true);
  check("Abwechslung: unter den ersten 8 je Protein-Kategorie höchstens 3, je Basis und Gemüse höchstens 3, je Fett/Sauce höchstens 4 (wertgleiche Produkte zählen zusammen)", (() => {
    const top = KRES.slice(0, 8), cnt = f => { const m = {}; for (const d of top) for (const k of f(d)) m[k] = (m[k] || 0) + 1; return Math.max(0, ...Object.values(m)); };
    const fam = slot => d => d.items.filter(x => x.slot === slot).map(x => itemOf(x).fam);
    return cnt(d => d.items.filter(x => x.slot === "protein").map(x => x.cat)) <= 3 && cnt(fam("base")) <= 3 && cnt(fam("veg")) <= 3 && cnt(fam("fat")) <= 4;
  })(), true);
  check("Was nie ins Gericht kommt: Thunfisch (Schalter „No tuna“ AN), Weizengluten- und reine Erbsenprotein-Alternativen, ganze Tiere/Fische (Brathähnchen, Suppenhuhn, „im Ganzen“, Haxe), Würzgemüse als Gemüse, Koriander/Minze im Namen; je Produkt höchstens 3 g Salz", (() => {
    const all = [...KRES, ...knGen(kcalT2(450), "calories", { hp: true, lf: true }), ...knGen(tm2(40, 100, 25))];
    return all.every(d => d.items.every(x => {
      const it = itemOf(x);
      return !it.tuna && !it.dislike && x.salt <= 3.05 && (x.slot !== "protein" || (!it.gluten && !it.pea && !T.KN_WHOLE_RE.test(it.name))) && (x.slot !== "veg" || !it.aromatic);
    }));
  })(), true);
  check("Kalorien-Modus 450 kcal mit High Protein + Low Fat: alle Gerichte 450 ± 15 kcal; die ersten 8 mit Eiweiß ≥ 60 % und Fett ≤ 15 % der kcal", (() => {
    const res = knGen(kcalT2(450), "calories", { hp: true, lf: true });
    return res.length === 20 && res.every(d => Math.abs(d.nutrition.kcal - 450) <= 15) && res.slice(0, 8).every(d => d.nutrition.protein * 4 >= 0.6 * d.nutrition.kcal && d.nutrition.fat * 9 <= 0.15 * d.nutrition.kcal);
  })(), true);
  check("Schalter: „No tuna“ AUS lässt Thunfisch zu (nur Fisch-Dosen an), „No fish“ AN nimmt allen Fisch heraus; Kategorie-Chips: alle Fett/Sauce-Kategorien aus = Gerichte ohne Fett/Sauce, Gemüse „none“ = ohne Gemüse", (() => {
    const only = ids => Object.fromEntries(KB.cats.map(c => [c.id, c.slot !== "protein" ? T.defaultRestoState(KR).cats[c.id] : ids.includes(c.id)]));
    const tuna = knGen(tm2(65, 85, 20), "macros", {}, genSt({ cats: only(["fish_tins"]), sw: { noTuna: false } }));
    const noFish = knGen(tm2(65, 85, 20), "macros", {}, genSt({ sw: { noFish: true } }));
    const noFat = knGen(tm2(65, 85, 20), "macros", {}, genSt({ cats: { oils: false, cheese: false, nuts: false, sauces: false, cream: false } }));
    const noVeg = knGen(tm2(65, 85, 20), "macros", {}, genSt({ extra: { vegG: 0 } }));
    return tuna.some(d => d.items.some(x => itemOf(x).tuna)) && noFish.every(d => d.items.every(x => !itemOf(x).fish)) && noFat.length > 0 && noFat.every(d => !d.items.some(x => x.slot === "fat")) &&
      noVeg.length > 0 && noVeg.every(d => !d.items.some(x => x.slot === "veg"));
  })(), true);
  check("Beim Ergänzen gilt „Exclude items“ (ausgeschlossene Produkte nie), eigene Produkte bleiben — ein Gewürz ohne Platz als Extra mit freien Gramm (5 g bis 50 % des Ziels), ein Gemüse mit seinen Gramm; eine „Must include“-Liste gibt es nicht mehr (seit 10.12.2026, abends)", (() => {
    const veg = T.knSlotItems("veg").find(x => x.cat === "veg_fresh"), spice = T.KNUSPR_ITEMS.find(x => x.cat === "spices" && x.p100.kcal > 50);
    const r2 = knGen(tm2(65, 85, 20), "macros", {}, genSt({ extra: { picks: [{ id: veg.id, g: 180 }, { id: spice.id, g: 10 }] } }));
    const banned = KRES[0].items.find(x => x.slot === "protein").id;
    const r3 = knGen(tm2(65, 85, 20), "macros", {}, null, new Set([banned]));
    return r2.length > 0 && r2.every(d => d.items.some(x => x.id === veg.id && x.g === 180) && d.items.some(x => x.id === spice.id && x.slot === "extra" && x.g >= 5 && x.g <= 300)) &&
      r3.length > 0 && r3.every(d => d.items.every(x => x.id !== banned)) && !KR.includables && T.includablesFor(KR).length === 0;
  })(), true);
  check("Preislimit als Grenze im Mengen-Löser (nicht nur ein Filter am Ende): mit 1,50 € (das beste Gericht ohne Limit kostet 1,68 €) trotzdem 20 Gerichte, alle bis 1,50 €, das beste mit ≥ 60 g Eiweiß; im Kalorien-Modus mit 1 € ebenso; 3 € ändert das beste Gericht nicht; ohne Protein-Kategorie → Hinweis statt leerer Liste", (() => {
    const lim = knGen(tm2(65, 85, 20, { maxPrice: 1.5 })), lim3 = knGen(tm2(65, 85, 20, { maxPrice: 3 })), limK = knGen(kcalT2(450, { maxPrice: 1 }), "calories", { hp: true, lf: true });
    if (!(lim.length === 20 && lim[0].nutrition.protein >= 60 && lim3[0].key === KRES[0].key && limK.length === 20 && limK.every(d => d.price <= 1 + 1e-9 && Math.abs(d.nutrition.kcal - 450) <= 15))) return false;
    const none = knGen(tm2(65, 85, 20), "macros", {}, genSt({ cats: Object.fromEntries(KB.cats.filter(c => c.slot === "protein").map(c => [c.id, false])) }));
    return lim.every(d => d.price <= 1.5 + 1e-9) && none.length === 0 && /protein/i.test(none.empty || "");
  })(), true);
  check("Laufzeit (Node): Standardziele, Kalorien-Modus und große Ziele je unter 1,5 s, ohne Abbruch", (() => {
    const t0 = Date.now(), a = knGen(tm2(65, 85, 20)), t1 = Date.now(), b = knGen(kcalT2(450), "calories", { hp: true, lf: true }), t2 = Date.now(), c = knGen(tm2(150, 200, 60)), t3 = Date.now();
    console.log("    Knuspr-Laufzeit: " + (t1 - t0) + " / " + (t2 - t1) + " / " + (t3 - t2) + " ms");
    return t1 - t0 < 1500 && t2 - t1 < 1500 && t3 - t2 < 1500 && !a.approx && !b.approx && !c.approx;
  })(), true);

  // ── Bestellung, Einkaufsliste, Suche ──
  check("Einkaufsliste: je Produkt „use X g · buy n× Packung (Preis)“ — 250 g aus 500 g = 1×, 600 g = 2×, Stück-Packungen 1×, Eier über 60 g je Ei; Link knuspr.de/<id>", (() => {
    const it = T.KNUSPR_ITEMS.find(x => x.unit === "g" && x.pack === 500 && !x.weighted), egg = T.KNUSPR_ITEMS.find(x => x.cat === "eggs" && x.unit === "pc" && x.pack === 10);
    const pc = T.KNUSPR_ITEMS.find(x => x.unit === "pc" && x.cat !== "eggs");
    const steps = T.knusprOrderSteps({ items: [T.knScale(it, 250, { slot: "base" }), T.knScale(it, 600, { slot: "base" })] });
    return T.knPackCount(it, 250) === 1 && T.knPackCount(it, 600) === 2 && T.knPackCount(pc, 900) === 1 && egg.packG === 600 && T.knPackCount(egg, 120) === 1 && T.knPackCount(egg, 700) === 2 &&
      steps[0].v.includes("use 250 g · buy 1× 500 g") && steps[1].v.includes("buy 2× 500 g (" + T.bowlEuro(2 * it.price) + ")") && T.knLink(it) === "https://www.knuspr.de/" + it.kid &&
      T.knAmountText({ unit: "g", pack: 1500 }) === "1.5 kg" && T.knAmountText({ unit: "ml", pack: 330 }) === "330 ml" && T.knAmountText({ unit: "pc", pack: 6 }) === "6 pcs";
  })(), true);
  check("Such-Index von „Add own order“ (volle App): jedes Knuspr-Produkt je 100 g bzw. 100 ml; „Exclude items“: alle Produkte außer Koriander/Minze im Namen", (() => {
    const se = T.knusprSearchEntries(), le = T.knusprListEntries();
    const x0 = T.KNUSPR_ITEMS.find(x => !x.ml);
    const e0 = se.find(e => e.id === x0.id);
    return se.length === T.KNUSPR_ITEMS.length && e0.name === x0.name + " (100 g)" && T.KEYS.every(k => e0[k] === x0.p100[k]) && T.SEARCH_INDEX.some(e => e.resto === KR.name && e.name === x0.name + " (100 g)") &&
      le.length === T.KNUSPR_ITEMS.filter(x => !x.dislike).length && T.excludablesFor(KR).length === le.length;
  })(), true);
  check("Suche im Baukasten umlaut-tolerant („hahnchen“ = „Hähnchen“), kürzeste Namen zuerst; Stöbern je Kategorie", (() => {
    const a = T.knSearch("hahnchen brust", 10), b = T.knSearch("hähnchen brust", 10), br = T.knBrowse("rice", 5);
    return a.total > 0 && a.total === b.total && a.list.every(x => /hähnchen/i.test(x.name + " " + T.KN_CAT[x.cat].name) || /hahnchen/i.test(x.name)) && a.list[0].name.length <= a.list[a.list.length - 1].name.length &&
      br.list.length === 5 && br.list.every(x => x.cat === "rice") && br.total === T.KNUSPR_ITEMS.filter(x => x.cat === "rice").length;
  })(), true);

  // ── „Build my order“ ──
  check("Baukasten: Auswahl bereinigt (unbekannte raus, Gramm gerundet), gespeichert in fra_knuspr (Auswahl + Ergänzen, nicht der Modus — die App startet mit „📋 Saved dishes“)", (() => {
    const it = T.KNUSPR_ITEMS[0];
    const cl = T.knClean([{ id: it.id, g: 123.6, lock: 1 }, { id: "kn0", g: 5 }, { id: it.id, g: -3 }, null]);
    T.knusprSave({ mode: "build", picks: [{ id: it.id, g: 80, lock: false }], complete: true });
    const back = T.knusprLoad();
    return cl.length === 1 && cl[0].g === 124 && cl[0].lock === true && lsStore.has("fra_knuspr") && back.picks.length === 1 && back.picks[0].g === 80 && back.complete === true && back.mode === "saved";
  })(), true);
  check("Baukasten: „⚖️ Fit grams“ passt Protein, Basis und Fett/Sauce ans Ziel (Gemüse und 🔒 bleiben); nichts frei → null", (() => {
    const T0 = 780, p = T.knSlotItems("protein").find(x => x.cat === "poultry"), b = T.knSlotItems("base").find(x => x.cat === "rice"), v = T.knSlotItems("veg")[0], f = T.knSlotItems("fat").find(x => x.cat === "oils");
    const picks = [{ id: p.id, g: 100 }, { id: b.id, g: 50 }, { id: v.id, g: 200 }, { id: f.id, g: 5 }];
    const fit = T.knFitPicks(picks, tm2(65, 85, 20), "macros", {}), n = T.sumN(fit.map(e => T.knScale(T.KN_BY_ID[e.id], e.g)), 1);
    const locked = T.knFitPicks(picks.map((e, i) => i === 0 ? { ...e, lock: true } : e), tm2(65, 85, 20), "macros", {});
    return fit[2].g === 200 && Math.abs(n.protein - 65) <= 2 && Math.abs(n.carbs - 85) <= 2 && Math.abs(n.fat - 20) <= 2 && locked[0].g === 100 &&
      T.knFitPicks([{ id: v.id, g: 200 }], tm2(65, 85, 20), "macros", {}) === null && fit.every((e, i) => e.id === picks[i].id) && T0 === T.knTargetKcal(tm2(65, 85, 20), "macros");
  })(), true);
  check("Build my order: ohne „Complete to my macros“ keine Ergebnisliste, keine Schalter und Listen; mit Ergänzen behält jede Vorschlag die eigene Auswahl (🔒 mit Gramm) und füllt die fehlenden Plätze; Schalter und „Exclude items“ nur dann", (() => {
    const p = T.knSlotItems("protein").find(x => x.cat === "beef");
    const stB = knSt({ extra: { mode: "build", picks: [{ id: p.id, g: 160, lock: true }], complete: false } }), stC = knSt({ extra: { mode: "build", picks: [{ id: p.id, g: 160, lock: true }], complete: true } });
    const res = knRun(tm2(65, 85, 20), "macros", {}, stC);
    // mit eigenem Gemüse (fester Platz) trotzdem 20 Vorschläge: die Abwechslungs-Grenze je Gemüse zählt das vorgegebene Gemüse nicht
    const veg = T.knSlotItems("veg").find(x => x.cat === "veg_frozen");
    const res2 = knRun(tm2(65, 85, 20), "macros", {}, knSt({ extra: { mode: "build", picks: [{ id: p.id, g: 160 }, { id: veg.id, g: 200 }], complete: true } }));
    if (!(res2.length === 20 && res2.every(d => d.items.some(x => x.id === veg.id && x.g === 200)) && new Set(res2.map(d => (d.items.find(x => x.slot === "base") || {}).id)).size >= 3)) return false;
    return T.knusprMode(stB) === "build" && KR.hideResults(stB) === true && KR.hideResults(stC) === false && JSON.stringify(KR.controls(stB)) === '{"switches":false,"include":false,"exclude":false}' &&
      JSON.stringify(KR.controls(stC)) === '{"include":false}' && JSON.stringify(KR.controls(knSt({ extra: { mode: "saved" } }))) === '{"switches":false,"include":false,"exclude":false}' && res.length > 0 &&
      res.every(d => d.items.some(x => x.id === p.id && x.g === 160 && x.lock) && d.items.filter(x => x.slot === "protein").length === 1 && d.items.some(x => x.slot === "base" || x.slot === "veg"));
  })(), true);

  // ── „📋 Saved dishes“ (User 10.12.2026, abends: „Suggest dishes bitte löschen. Ersetzen durch "Saved dishes", wo ich durch ein Anklicken eines Knopfes bei Build my Order Gerichte speichern kann mit Namen, den ich vergeben kann“) ──
  const savedBefore = lsStore.get("fra_knuspr_saved"), buildBefore = lsStore.get("fra_knuspr");
  lsStore.delete("fra_knuspr_saved");
  const P1 = T.knSlotItems("protein").find(x => x.cat === "poultry" && !x.ref), B1 = T.knSlotItems("base").find(x => x.cat === "rice"), V1 = T.knSlotItems("veg").find(x => x.cat === "veg_frozen"), F1 = T.knSlotItems("fat").find(x => x.cat === "oils");
  const picks1 = [{ id: P1.id, g: 150, lock: true }, { id: B1.id, g: 80 }, { id: V1.id, g: 200 }, { id: F1.id, g: 10 }];
  const GONE = { id: "kn999999999", g: 50, name: "Verschwundener Tofu", cat: "vegan_protein", pack: 200, unit: "g", price: 2.49, v: [120, 7, 1, 2, 1, 1, 13, 0.5] };
  const txtK = n => { if (n == null || n === false || n === true) return ""; if (typeof n !== "object") return String(n); if (Array.isArray(n)) return n.map(txtK).join(" "); return txtK(n.children); };
  const findK = (n, pred, out = []) => { if (n == null || typeof n !== "object") return out; if (Array.isArray(n)) { n.forEach(x => findK(x, pred, out)); return out; } if (pred(n)) out.push(n); findK(n.children, pred, out); return out; };
  check("Speichern (knSavedAdd): Name getrimmt (Leerzeichen zusammengefasst) und auf 60 Zeichen gekürzt, Produkte mit Gramm und 🔒 als Schnappschuss (Name, Kategorie, Packung, Preis, Werte je 100 g wie in den Daten); ohne Namen oder ohne Produkte nicht; gleicher Name (ohne Groß-/Kleinschreibung) nur nach Rückfrage — dann an derselben Stelle mit derselben id; neue ids d1, d2 …; höchstens 300 Gerichte", (() => {
    const a = T.knSavedAdd([], "  Hähnchen   Reis  ", picks1, "2026-12-10"), s0 = a.dish.items[0];
    const long = T.knSavedAdd([], "x".repeat(80), picks1, "2026-12-10");
    const b = T.knSavedAdd(a.list, "Lachs Bowl", picks1.slice(1), "2026-12-11");
    const dup = T.knSavedAdd(b.list, "hähnchen reis", picks1.slice(0, 2), "2026-12-12");
    const rep = T.knSavedAdd(b.list, "hähnchen reis", picks1.slice(0, 2), "2026-12-12", true);
    const full = Array.from({ length: 300 }, (_, i) => ({ id: "d" + (i + 1), name: "n" + i, savedAt: null, items: a.dish.items }));
    return !a.error && a.dish.name === "Hähnchen Reis" && a.dish.id === "d1" && a.dish.savedAt === "2026-12-10" && a.list.length === 1 && a.replaced === false &&
      a.dish.items.length === 4 && s0.id === P1.id && s0.g === 150 && s0.lock === true && s0.name === P1.name && s0.cat === P1.cat && s0.pack === P1.pack && s0.unit === P1.unit && s0.price === P1.price &&
      JSON.stringify(s0.v) === JSON.stringify(T.KEYS.map(k => P1.p100[k])) && a.dish.items[1].lock === undefined && T.knSnapOk(s0) &&
      long.dish.name.length === 60 && T.knSavedAdd([], "   ", picks1, "x").error === "name" && T.knSavedAdd([], "Leer", [], "x").error === "empty" && T.knSavedAdd([], "Unbekannt", [{ id: "kn0", g: 100 }], "x").error === "empty" &&
      b.dish.id === "d2" && b.list.length === 2 && dup.error === "exists" && dup.dish === a.dish &&
      !rep.error && rep.replaced === true && rep.list.length === 2 && rep.list[0].id === "d1" && rep.list[0].name === "hähnchen reis" && rep.list[0].items.length === 2 && rep.list[1] === b.dish &&
      T.knSavedAdd(full, "Neu", picks1, "x").error === "full" && T.knSavedAdd(full, "n5", picks1, "x", true).list.length === 300 && T.knNewId(full) === "d301";
  })(), true);
  check("Umbenennen und Löschen: neuer Name nicht leer und nicht schon vergeben (ohne Groß-/Kleinschreibung; derselbe Name in anderer Schreibweise geht), id bleibt; Löschen nimmt genau das Gericht raus", (() => {
    const a = T.knSavedAdd([], "Hähnchen Reis", picks1, "2026-12-10"), b = T.knSavedAdd(a.list, "Lachs Bowl", picks1.slice(1), "2026-12-10");
    const r1 = T.knSavedRename(b.list, "d1", "  Mittag  1 "), r2 = T.knSavedRename(b.list, "d1", "LACHS bowl"), r3 = T.knSavedRename(b.list, "d1", " "), r4 = T.knSavedRename(b.list, "d9", "X"), r5 = T.knSavedRename(b.list, "d2", "lachs BOWL");
    const del = T.knSavedDelete(b.list, "d1");
    return r1.dish.name === "Mittag 1" && r1.dish.id === "d1" && r1.list[0] === r1.dish && r1.list[1] === b.dish && r2.error === "exists" && r3.error === "name" && r4.error === "missing" &&
      r5.dish.name === "lachs BOWL" && del.length === 1 && del[0].id === "d2" && b.list.length === 2;
  })(), true);
  check("Laden (knSavedClean): kaputte Einträge raus (ohne Namen, ohne Produkte, doppelte Namen), Gramm gerundet (1–5000), kaputte Schnappschüsse aus den aktuellen Daten neu, Schnappschüsse von Produkten, die es nicht mehr gibt, bleiben; fehlende oder doppelte ids neu; nur bekannte Felder", (() => {
    const a = T.knSavedAdd([], "A", picks1, "2026-12-10").dish;
    const raw = [a, { id: "d1", name: "a", items: a.items }, { name: "", items: a.items }, { id: "d7", name: "Leer", items: [] },
      { id: "dx", name: "B", savedAt: "gestern", junk: 1, items: [{ id: P1.id, g: 123.4 }, GONE, { id: "kn0", g: 5 }, { ...GONE, v: [1, 2] }, { id: B1.id, g: 99999, name: "x" }] }, null, "kaputt"];
    const out = T.knSavedClean(raw), b = out[1];
    return out.length === 2 && out[0].id === "d1" && out[0].name === "A" && JSON.stringify(out[0].items) === JSON.stringify(a.items) &&
      b.name === "B" && b.id === "d2" && b.savedAt === null && !("junk" in b) && b.items.length === 3 && b.items[0].g === 123 && b.items[0].name === P1.name && JSON.stringify(b.items[1]) === JSON.stringify(GONE) &&
      b.items[2].id === B1.id && b.items[2].g === 5000 && b.items[2].name === B1.name && T.knSavedClean("kaputt").length === 0 && T.knSavedClean(null).length === 0 &&
      T.knSnapItem({ ...GONE, cat: "weg" }).slot === null && T.knSnapItem({ ...GONE, cat: "weg" }).cat === "weg" && T.knSnapItem(GONE).slot === "protein";
  })(), true);
  check("Gespeichertes Gericht als Ergebnis: Werte = Summe der Produkte mit ihren Gramm (wie im Baukasten), Kosten und Packungen aus den aktuellen Daten, score = Passung zum Ziel; ein Produkt, das es nicht mehr gibt, zählt mit seinem Schnappschuss (gone); 🔒 nur im gespeicherten Gericht, nicht in Anzeige und Einkaufsliste", (() => {
    const d = T.knSavedAdd([], "A", picks1, "2026-12-10").dish;
    const r = T.knSavedDish(d, tm2(65, 85, 20), "macros", {}), want = T.sumN(picks1.map(e => T.knScale(T.KN_BY_ID[e.id], e.g)), 1);
    const r2 = T.knSavedDish(Object.assign({}, d, { items: d.items.concat([GONE]) }), tm2(65, 85, 20), "macros", {}), g = r2.items[4];
    return r.key === "knsaved:d1" && r.saved === d && T.KEYS.every(k => Math.abs(r.nutrition[k] - want[k]) < 1e-9) && Math.abs(r.score - T.score(r.nutrition, tm2(65, 85, 20), "macros", {})) < 1e-12 &&
      Math.abs(r.price - Math.round(picks1.reduce((s, e) => s + T.knCost(T.KN_BY_ID[e.id], e.g), 0) * 100) / 100) < 1e-9 &&
      Math.abs(r.packPrice - Math.round(picks1.reduce((s, e) => s + T.knPackCount(T.KN_BY_ID[e.id], e.g) * T.KN_BY_ID[e.id].price, 0) * 100) / 100) < 1e-9 &&
      r.items.every(x => !x.lock && !x.gone) && r.items.map(x => x.id).join() === picks1.map(e => e.id).join() &&
      g.gone === true && g.name === "Verschwundener Tofu" && g.kcal === 60 && g.protein === 6.5 && g.price === Math.round(2.49 / 200 * 50 * 100) / 100 && T.knItemOf(g) === g.snap && g.slot === "protein" &&
      T.knItemOf(r.items[0]) === T.KN_BY_ID[P1.id] && Math.abs(r2.nutrition.kcal - (r.nutrition.kcal + 60)) < 0.11;
  })(), true);
  check("Liste „Saved dishes“: alle gespeicherten Gerichte, beste Passung zum Ziel zuerst (wechselt mit dem Ziel); ohne Gericht ein Hinweis statt leerer Liste", (() => {
    const a = T.knSavedAdd([], "Viel Eiweiß", [{ id: P1.id, g: 300 }], "2026-12-10"), b = T.knSavedAdd(a.list, "Viel Reis", [{ id: B1.id, g: 250 }], "2026-12-10");
    const hp = T.knSavedResults(b.list, tm2(80, 10, 10), "macros", {}), hc = T.knSavedResults(b.list, tm2(10, 150, 5), "macros", {}), none = T.knSavedResults([], tm2(65, 85, 20), "macros", {});
    return hp.length === 2 && hp[0].saved.name === "Viel Eiweiß" && hc[0].saved.name === "Viel Reis" && hp[0].score <= hp[1].score && none.length === 0 && /Build my order/.test(none.empty) && /Save dish/.test(none.empty);
  })(), true);
  check("Tab im Modus „📋 Saved dishes“ (Start): runOptimize liefert die gespeicherten Gerichte (alle sichtbar, Überschrift „Saved dishes“), keine Schalter, Kategorien und Listen; optimizeKey ändert sich mit Auswahl, Ergänzen, Gemüse-Menge und gespeicherten Gerichten, nicht mit Suchfeld, Stöbern und Meldungen", (() => {
    const list = T.knSavedAdd(T.knSavedAdd([], "A", picks1, "2026-12-10").list, "B", picks1.slice(0, 2), "2026-12-10").list;
    const st = knSt({ extra: { saved: list } }), stB = knSt({ extra: { mode: "build", saved: list } });
    const res = knRun(tm2(65, 85, 20), "macros", {}, st);
    const k = s => KR.optimizeKey(knSt({ extra: s }));
    const base = { mode: "build", picks: picks1, complete: true, vegG: 200, saved: list };
    return T.knusprMode(knSt()) === "saved" && T.knusprLoad().mode === "saved" && res.length === 2 && res.every(r => r.saved) && res[0].score <= res[1].score &&
      KR.showAll(st) === true && KR.showAll(stB) === false && KR.resultsLabel(st) === "Saved dishes" && KR.resultsLabel(stB) === null && KR.hideResults(st) === false &&
      JSON.stringify(KR.controls(st)) === '{"switches":false,"include":false,"exclude":false}' && KR.inputHint(st) === "Knuspr: your saved dishes" &&
      k(base) === k({ ...base, q: "lachs", more: 30, bcat: "rice", fitMsg: "x", msg: "y", editName: "A" }) && k(base) !== k({ ...base, picks: picks1.slice(1) }) && k(base) !== k({ ...base, complete: false }) &&
      k(base) !== k({ ...base, vegG: 150 }) && k({ mode: "saved", saved: list }) !== k({ mode: "saved", saved: list.slice(1) }) && k({ mode: "saved", saved: list }) === k({ mode: "saved", saved: list, q: "x" }) &&
      /R && st && R\.optimizeKey \? R\.optimizeKey\(st\) : st && st\.extra/.test(SCRIPT) && /typeof R\.showAll==="function"\?R\.showAll\(st\):R\.showAll/.test(SCRIPT) && /R\.resultsLabel&&R\.resultsLabel\(st\)\)\|\|"Top results"/.test(SCRIPT);
  })(), true);
  check("Im App-Ablauf: „💾 Save dish“ (knDoSave) schreibt Zustand und fra_knuspr_saved, gleicher Name → Rückfrage, „Replace“ ersetzt; Laden (knLoadSaved) setzt die Auswahl (mit 🔒), Modus „build“, Ergänzen aus, den Namen fürs erneute Speichern und eine Meldung (verschwundene Produkte genannt und weggelassen), schließt das Panel; Umbenennen aktualisiert Liste, Speicher und das offene Gericht; nach einem Neustart sind die Gerichte wieder da", (() => {
    const box = { st: knSt({ extra: { saved: [] } }) };
    const ctx = { get st() { return box.st; }, update: fn => { box.st = Object.assign({}, box.st, fn(box.st)); } };
    const r1 = T.knDoSave(ctx, picks1, "Mittag", false), r2 = T.knDoSave(ctx, picks1.slice(0, 2), "mittag", false), r3 = T.knDoSave(ctx, picks1.slice(0, 2), "mittag", true);
    const afterSave = box.st.extra.saved, stored = JSON.parse(lsStore.get("fra_knuspr_saved"));
    box.st = Object.assign({}, box.st, { sel: { key: "x" } });
    T.knLoadSaved(ctx, Object.assign({}, afterSave[0], { items: afterSave[0].items.concat([GONE]) }));
    const loaded = box.st.extra, selAfterLoad = box.st.sel, storedPicks = JSON.parse(lsStore.get("fra_knuspr")).picks;
    box.st = Object.assign({}, box.st, { extra: Object.assign({}, box.st.extra, { mode: "saved" }), sel: T.knSavedDish(afterSave[0], tm2(65, 85, 20), "macros", {}) });
    const rn = T.knRenameSaved(ctx, afterSave[0].id, "Abendessen"), rnBad = T.knRenameSaved(ctx, afterSave[0].id, "  ");
    const reload = T.knusprLoad();
    return !r1.error && r2.error === "exists" && r3.replaced === true && afterSave.length === 1 && afterSave[0].name === "mittag" && afterSave[0].items.length === 2 && afterSave[0].items[0].lock === true &&
      stored.length === 1 && stored[0].name === "mittag" && loaded.mode === "build" && loaded.complete === false && loaded.editName === "mittag" && selAfterLoad === null &&
      JSON.stringify(loaded.picks) === JSON.stringify(T.knClean(afterSave[0].items)) && loaded.picks[0].lock === true && JSON.stringify(storedPicks) === JSON.stringify(loaded.picks) &&
      /Loaded “mittag”/.test(loaded.msg) && /left out: Verschwundener Tofu/.test(loaded.msg) &&
      !rn.error && box.st.sel.saved.name === "Abendessen" && box.st.extra.saved[0].name === "Abendessen" && rnBad.error === "name" &&
      reload.saved.length === 1 && reload.saved[0].name === "Abendessen" && reload.saved[0].id === afterSave[0].id && T.LS.knusprSaved === "knuspr_saved";
  })(), true);
  check("Darstellung „Saved dishes“: Modus-Knöpfe „📋 Saved dishes (n)“ und „🛠 Build my order“, Hinweis; Karte mit dem Namen (⚠ bei verschwundenem Produkt), Panel mit Zutaten, Kosten und der Leiste „Edit in Build my order · Rename · Delete“ (Löschen schließt das Panel); im Baukasten „💾 Save dish“ (nach dem Laden mit dem Namen) und im Panel eines ergänzten Vorschlags „Save this dish“ — beide speichern; Einkaufsliste nennt verschwundene Produkte, ohne 🔒", (() => {
    global.__h = (type, props, ...children) => ({ type, props: props || {}, children });
    const list = T.knSavedAdd([], "Mittag", picks1, "2026-12-10").list, d2 = Object.assign({}, list[0], { items: list[0].items.concat([GONE]) });
    let st2 = knSt({ extra: { saved: [d2] } });
    const ctx = st => ({ R: KR, st, tg: { kcal: 780, carbs: 85, protein: 65, fat: 20, fibre: 0, salt: 0 }, targets: tm2(65, 85, 20), mode: "macros", prefs: {}, update: fn => { st2 = Object.assign({}, st2, fn(st2)); }, selected: false, onSelect: () => {} });
    const stS = st2, res = T.knSavedDish(d2, tm2(65, 85, 20), "macros", {});
    const cfg = T.knusprConfigCard(ctx(stS)), card = T.knusprCard(res, ctx(stS)), panel = T.knusprPanel(res, ctx(stS));
    const act = findK(panel, x => x.type === T.KnSavedActions)[0];
    act.props.onDelete();
    const deleted = st2.extra.saved.length === 0 && st2.sel === null;
    const steps = T.knusprOrderSteps(res);
    st2 = knSt({ extra: { mode: "build", picks: picks1, editName: "Mittag", saved: [] } });
    const build = T.knusprBuilder(ctx(st2)), form = findK(build, x => x.type === T.KnSaveForm);
    const savedB = form[0].props.onSave("Aus dem Baukasten", false), afterB = st2.extra.saved;
    const stC = knSt({ extra: { mode: "build", complete: true, picks: picks1.slice(0, 1), saved: [] } });
    st2 = stC;
    const sug = knRun(tm2(65, 85, 20), "macros", {}, stC)[0], panelC = T.knusprPanel(sug, ctx(stC)), formC = findK(panelC, x => x.type === T.KnSaveForm);
    const savedC = formC[0].props.onSave("Vorschlag", false), afterC = st2.extra.saved;
    const formTree = T.KnSaveForm({ label: "💾 Save dish", onSave: () => ({ error: "name" }) });
    const actTree = T.KnSavedActions({ dish: list[0], hasPicks: false, canBuild: true, onLoad: () => {}, onRename: () => ({}), onDelete: () => {} });
    global.__h = null;
    const tc = txtK(cfg);
    return /Saved dishes \(1\)/.test(tc) && /Build my order/.test(tc) && /Saved on this device only/.test(tc) && /BLS 4\.0/.test(tc) && !/Vegetables per dish/.test(tc) && !/Suggest dishes/.test(tc) &&
      card.type === T.ResultCard && card.props.title === "Mittag" && /⚠ 1 product no longer at Knuspr/.test(card.props.sub) && card.props.price === res.price &&
      /Ingredients/.test(txtK(panel)) && /not in the Knuspr data of/.test(txtK(panel)) && /values as saved on 10\.12\.2026/.test(txtK(panel)) && act.props.dish === d2 && act.props.canBuild === true && deleted &&
      /no longer in the Knuspr data/.test(steps[4].v) && !/🔒/.test(steps.map(s => s.v).join()) && T.knusprSummary(res) === "Mittag" && /saved 10\.12\.2026/.test(KR.panelSubtitle(res)) &&
      form.length === 1 && form[0].props.initial === "Mittag" && form[0].props.label === "💾 Save dish" && !savedB.error && afterB.length === 1 && afterB[0].name === "Aus dem Baukasten" && afterB[0].items.length === 4 &&
      formC.length === 1 && /Save/.test(formC[0].props.label) && !savedC.error && afterC[0].name === "Vorschlag" && JSON.stringify(afterC[0].items.map(x => [x.id, x.g])) === JSON.stringify(sug.items.map(x => [x.id, x.g])) &&
      findK(formTree, x => x.type === "input").length === 1 && /💾 Save dish/.test(txtK(formTree)) && /Edit in Build my order/.test(txtK(actTree)) && /Rename/.test(txtK(actTree)) && /Delete/.test(txtK(actTree));
  })(), true);
  if (savedBefore == null) lsStore.delete("fra_knuspr_saved"); else lsStore.set("fra_knuspr_saved", savedBefore);
  if (buildBefore == null) lsStore.delete("fra_knuspr"); else lsStore.set("fra_knuspr", buildBefore);

  // ── Darstellung ──
  check("Darstellung beim Ergänzen: Config-Karte (Modi, Plätze mit Kategorie-Chips, Gemüse-Menge, Hinweis), Karte (Produkte mit Gramm, Preis), Panel (Zutaten mit Quelle und Link, Kosten), Baukasten (Kopier-Text, Einkaufsliste, „💾 Save dish“)", (() => {
    global.__h = (type, props, ...children) => ({ type, props: props || {}, children });
    const ctx = st => ({ R: KR, st, tg: { kcal: 780, carbs: 85, protein: 65, fat: 20, fibre: 0, salt: 0 }, targets: tm2(65, 85, 20), mode: "macros", prefs: {}, update: () => {}, selected: false, onSelect: () => {} });
    const cfg = T.knusprConfigCard(ctx(genSt())), card = T.knusprCard(KRES[0], ctx(genSt())), panel = T.knusprPanel(KRES[0], ctx(genSt()));
    const ref = KRES.flatMap(d => d.items).find(x => T.KN_BY_ID[x.id].ref);
    const panelRef = ref ? txtK(T.knusprPanel({ items: [ref], price: 1, packPrice: 2 }, ctx(genSt()))) : "values: BLS 4.0";
    const p = T.knSlotItems("protein")[0];
    const build = T.knusprBuilder(ctx(knSt({ extra: { mode: "build", picks: [{ id: p.id, g: 150 }] } })));
    global.__h = null;
    const tc = txtK(cfg);
    return /Saved dishes/.test(tc) && /Build my order/.test(tc) && /Protein/.test(tc) && /Vegetables per dish/.test(tc) && /Fat or sauce/.test(tc) && /BLS 4\.0/.test(tc) && /wheat gluten or pea protein/.test(tc) &&
      card.type === T.ResultCard && card.props.title === T.knusprSummary(KRES[0]) && card.props.price === KRES[0].price && /\(\d+ (g|ml)\)/.test(card.props.title) &&
      /Ingredients/.test(txtK(panel)) && /Dish cost/.test(txtK(panel)) && /values: BLS 4\.0/.test(panelRef) && findK(panel, x => x.type === T.KnSaveForm).length === 1 &&
      findK(build, x => x.type === T.CopyNutrition).length === 1 && findK(build, x => x.type === T.OrderGuide).length === 1 && findK(build, x => x.type === T.KnSaveForm).length === 1 && /Fit grams/.test(txtK(build));
  })(), true);
  check("Edeka-Fußzeile mit dem Stand des letzten Abrufs (EDEKA.asOf aus edeka-update.js, seit 10.12.2026; vorher stand ein festes Datum im Code)", T.EDEKA.asOf === rawED._meta.fetchedAt.slice(0, 10) &&
    T.RESTO_BY_KEY.edeka.footer.endsWith(" · " + T.deDate(T.EDEKA.asOf)), true);
}

asyncChain.then(() => {
  console.log(`\n${passes} bestanden, ${failures} fehlgeschlagen`);
  if (failures) { console.log(failures + " Test(s) fehlgeschlagen"); process.exit(1); }
  console.log("Alle Tests bestanden");
});

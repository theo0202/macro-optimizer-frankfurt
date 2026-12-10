// Holt die offiziellen Produktdaten des EDEKA-Graf-Onlineshops (graf-ffm.edeka.shop) → data/edeka-raw.json: node edeka-crawl.js
// Quelle je Produkt: die Produktseite des Marktes. Sie liefert alles maschinenlesbar:
//   · <title> „EDEKA | <Name> | online kaufen“ · itemprop="price" · itemprop="sku" (Artikelnummer)
//   · <dl class="attributes"> mit „Nährwertinformationen“ (Bezugsgröße) und den LMIV-Werten **je 100 g**
//   · Info-Liste <span class="listTitle"> mit Abtropfgewicht, Allergenen, Zutatenverzeichnis, Aufbewahrungshinweis
// Rechenbasis (User 19.09.2026): Werte je 100 g × Menge; **bei Konserven zählt das Abtropfgewicht**, sonst die Packungsmenge laut Name
// (Bohnen in Soße nennen kein Abtropfgewicht → ganzer Inhalt, die Soße isst man mit).
// robots.txt des Shops: „Crawl-delay: 2“ und keine Suche (/index.php?cl=search) → der Crawl wartet 2 s zwischen zwei Abrufen eines Hosts;
// neue Produkte über die Kategorie-Seiten /<Kategorie-Pfad>/?pgNr=N suchen, nicht über die Shop-Suche.
// Kuratierung steht in den Tabellen unten (CATS, PRODUCTS, BRANDS, VARIABLE, NO_FIBRE_OK). Abbruch bei fehlenden/unlesbaren Werten.
"use strict";
const fs = require("fs");
const path = require("path");
const U = require("./update-lib.js");

const OUT = path.join(__dirname, "data", "edeka-raw.json");
const SHOP = "https://graf-ffm.edeka.shop";
const STORE = "EDEKA Graf, Frankfurt am Main";

// Kategorien des Users (Reihenfolge = Reihenfolge der Chips; alle Default an)
const CATS = [
  { id: "carbs", name: "Carbs & bases" },
  { id: "chicken", name: "Cooked chicken & meat" },
  { id: "fish", name: "Fish" },
  { id: "cottage", name: "Cottage cheese" },
  { id: "vegan", name: "Vegan protein & tofu" },
  { id: "skyr", name: "Skyr & quark" },
  { id: "herbquark", name: "Herb quark" },
  { id: "desserts", name: "Protein puddings & desserts" },
  { id: "bars", name: "Protein bars" },   // ESN, Barebells, Premier Protein (User 30.10.2026)
  { id: "beans", name: "Beans, chickpeas & lentils (tins)" },   // bis 18.10.2026 „Beans & chickpeas (tins)“ — seit 19.10.2026 auch Linsen
  { id: "veg_tins", name: "Edamame, peas & veg (tins)" },
  { id: "fresh_veg", name: "Fresh vegetables" },
  { id: "berries", name: "Berries" },     // „Beeren“ (User 24.09.2026)
  { id: "gyoza", name: "Gyoza" },
  { id: "eh_bowls", name: "Bowls" },      // Eat Happy (User 24.09.2026)
  { id: "eh_sushi", name: "Sushi" },      // Eat Happy (User 24.09.2026)
  { id: "maultaschen", name: "Maultaschen" },
  { id: "tkmeals", name: "Frozen ready meals" },
  { id: "salads", name: "Fresh salads" },
  { id: "sandwiches", name: "Sandwiches & Wraps" },   // umbenannt, seit die Burritos dazukamen (User 24.09.2026)
  { id: "bread", name: "Bread & rolls" },
  { id: "coldcuts", name: "Chicken breast slices" },
  { id: "waffles", name: "Waffles" },
];

// Produktliste des Users (19.09.2026). Pfad = Produktseite ohne Such-Parameter.
const PRODUCTS = [
  // 1. Carbs and Bases
  ["carbs", "/Nahrungsmittel-EDEKA/Konserven-Feinkost/Gemuesekonserven/Alnatura-Bio-Schnelle-Mischung-Gerste-Kichererbsen-Linsen-250-g.html"],
  ["carbs", "/Nahrungsmittel-EDEKA/Fertiggerichte-Beilagen/Reis/Alnatura-Bio-Schnelle-Mischung-Roter-Quinoa-Bulgur-Langkornreis-250-g.html"],
  ["carbs", "/Nahrungsmittel-EDEKA/Fertiggerichte-Beilagen/Fertiggerichte/Ben-s-Original-Express-Mexikanisch-mit-Quinoa-Bohnen-Bowl-Reis-220-g.html"],
  ["carbs", "/Nahrungsmittel-EDEKA/Fertiggerichte-Beilagen/Reis/Ben-s-Original-Express-Mediterran-220-g.html"],
  ["carbs", "/Angebote/Nahrungsmittel/Fertiggerichte-Beilagen/Reis/reis-fit-Express-Basmati-Reis-250-g.html"],
  ["carbs", "/Nahrungsmittel-EDEKA/Fertiggerichte-Beilagen/Reis/Ben-s-Original-Express-Basmatireis-220-g.html"],
  // Fertige Reis-Mischungen (User 13.10.2026: „Reis-Fertigmischungen, auch mit Bohnen oder Gemüse“): alle verzehrfertigen Beutel
  // (Mikrowelle/Pfanne) der Shop-Kategorien „Reis“ und „Fertiggerichte“, die eine Mischung sind — gewürzt, mit Gemüse/Hülsenfrüchten
  // oder aus mehreren Reissorten. Die sortenreinen Express-Beutel kamen am 26.10.2026 dazu, die alten 250-g-Größen von Ben's Original nur
  // vom 26. bis 28.10.2026 (siehe unten)
  ["carbs", "/Nahrungsmittel-EDEKA/Fertiggerichte-Beilagen/Fertiggerichte/Ben-s-Original-Express-Linsen-Curry-Bowl-Reis-220-g.html"],
  ["carbs", "/Nahrungsmittel-EDEKA/Fertiggerichte-Beilagen/Fertiggerichte/Ben-s-Original-Express-Spicy-Curry-Bowl-Reis-220-g.html"],
  ["carbs", "/Nahrungsmittel-EDEKA/Fertiggerichte-Beilagen/Reis/Ben-s-Original-Express-Griechisch-Djuvec-Reis-220-g.html"],
  ["carbs", "/Nahrungsmittel-EDEKA/Fertiggerichte-Beilagen/Reis/Ben-s-Original-Mexikanisch-220-g.html"],
  ["carbs", "/Nahrungsmittel-EDEKA/Fertiggerichte-Beilagen/Reis/Ben-s-Original-Express-Mexikanisch-scharf-220-g.html"],
  ["carbs", "/Nahrungsmittel-EDEKA/Fertiggerichte-Beilagen/Reis/Ben-s-Original-Express-nach-Art-Risi-Bisi-220-g.html"],
  ["carbs", "/Nahrungsmittel-EDEKA/Fertiggerichte-Beilagen/Reis/Ben-s-Original-Express-nach-Art-gebratener-Reis-220-g.html"],
  ["carbs", "/Nahrungsmittel-EDEKA/Fertiggerichte-Beilagen/Reis/Ben-s-Original-Express-bunter-Paprika-Reis-220-g.html"],
  ["carbs", "/Nahrungsmittel-EDEKA/Fertiggerichte-Beilagen/Reis/Ben-s-Original-Express-Curryreis-220-g.html"],
  ["carbs", "/Nahrungsmittel-EDEKA/Fertiggerichte-Beilagen/Reis/Ben-s-Original-Express-Langkorn-Wildreis-220-g.html"],
  ["carbs", "/Nahrungsmittel-EDEKA/Fertiggerichte-Beilagen/Reis/Ben-s-Original-Express-Basmati-Jasminreis-220-g.html"],
  ["carbs", "/Nahrungsmittel-EDEKA/Fertiggerichte-Beilagen/Reis/reis-fit-Express-Burrito-Bowl-Reis-250-g.html"],
  ["carbs", "/Nahrungsmittel-EDEKA/Fertiggerichte-Beilagen/Reis/reis-fit-Expres-Mediterran-Reis-250-g.html"],
  ["carbs", "/Nahrungsmittel-EDEKA/Fertiggerichte-Beilagen/Reis/reis-fit-Express-griechischer-Reis-nach-Djuvec-Art-250-g.html"],
  ["carbs", "/Nahrungsmittel-EDEKA/Fertiggerichte-Beilagen/Reis/GUT-GUeNSTIG-Expressreis-Djuvec-250-g.html"],
  ["carbs", "/Nahrungsmittel-EDEKA/Fertiggerichte-Beilagen/Reis/GUT-GUeNSTIG-Expressreis-Asia-250-g.html"],
  ["carbs", "/Nahrungsmittel-EDEKA/Fertiggerichte-Beilagen/Reis/Tilda-Pure-Basmatireis-gedaempft-mit-Kokosnuss-Chili-und-Zitronengras-250-g.html"],
  // Express-Reis (User 26.10.2026: „alle Ben's und weitere Express-Reis und Express-Reis/Bohnen-Mischungen, die noch nicht eingebaut sind —
  // keine Kochbeutel und nichts, was noch Zubereitung braucht“): alle verzehrfertigen Beutel der Shop-Kategorie „Reis“, die noch fehlten —
  // auch die sortenreinen (Natur-Reis, Langkorn, Jasmin, Sticky, Basmati, Parboiled) und die 250-g-Größen von Ben's Original neben den
  // 220-g-Beuteln (Kategorie-Seiten „Reis“, „Fertiggerichte“, „Hülsenfrüchte“, „Gemüsekonserven“ und Kühl-„Convenience“ durchgesehen).
  // Nicht aufgenommen: Kochbeutel (Ben's Original 6×, 10–20 Min. kochen), reis-fit 8 Minuten, Ebly vorgegarte Weizenkörner (kochen),
  // trockener Reis; Ben's Original Express Basmatireis 250 g führt der Shop nicht mehr.
  // Auf Wunsch wieder raus (User 29.10.2026: „im Edeka gibt es von Ben's Original nur die 220-g-Versionen“): die 250-g-Beutel von Ben's
  // Original (Express Langkornreis, Express nach Art Risi Bisi, Express Reis Mexikanisch); die 250-g-Beutel anderer Marken bleiben
  ["carbs", "/Nahrungsmittel-EDEKA/Fertiggerichte-Beilagen/Reis/Ben-s-Original-Express-Natur-Reis-Vollkorn-220-g.html"],
  ["carbs", "/Nahrungsmittel-EDEKA/Fertiggerichte-Beilagen/Reis/Ben-s-Original-Express-Langkornreis-220-g.html"],
  ["carbs", "/Nahrungsmittel-EDEKA/Fertiggerichte-Beilagen/Reis/Ben-s-Original-Express-Jasminreis-220-g.html"],
  ["carbs", "/Nahrungsmittel-EDEKA/Fertiggerichte-Beilagen/Reis/Ben-s-Original-Sticky-Bowl-Reis-220-g.html"],
  ["carbs", "/Nahrungsmittel-EDEKA/Fertiggerichte-Beilagen/Reis/reis-fit-Express-Parboiled-Reis-250-g.html"],
  ["carbs", "/Nahrungsmittel-EDEKA/Fertiggerichte-Beilagen/Reis/GUT-GUeNSTIG-Expressreis-Basmati-250-g.html"],
  ["carbs", "/Nahrungsmittel-EDEKA/Fertiggerichte-Beilagen/Reis/Tilda-Pure-Basmatireis-gedaempft-250-g.html"],
  // 2. Gegartes Chicken / Fleisch
  ["chicken", "/Bernard-Matthews-Oldenburg-Haehnchen-Filetstreifen-125-g.html"],
  ["chicken", "/Bernard-Matthews-Oldenburg-Puten-Filetstreifen-125-g.html"],
  ["chicken", "/EDEKA-Herzstuecke-Haehnchenbrust-Filetstuecke-Pikant-150-g-EDEKA.html"],
  ["chicken", "/EDEKA-Herzstuecke-Haehnchenbrust-Filetstueck-Klassik-150-g.html"],
  // 2b. Fisch (User 22.09.2026) — die Krone-Forelle mit den Werten der verlinkten Herstellerseite (MANUFACTURER)
  ["fish", "/Kuehlprodukte-EDEKA/Fleisch-Wurst-Fisch/Fisch-Meeresfruechte/Krone-ASC-Forellen-Filets-100-g.html"],
  ["fish", "/Kuehlprodukte-EDEKA/Fleisch-Wurst-Fisch/Fisch-Meeresfruechte/EDEKA-Bio-Raeucherlachs-100-g.html"],
  ["fish", "/Kuehlprodukte-EDEKA/Fleisch-Wurst-Fisch/Fisch-Meeresfruechte/Krone-Fisch-ASC-Mein-Lieblings-Lachs-100-g.html"],
  ["fish", "/Nahrungsmittel-EDEKA/Konserven-Feinkost/Fischkonserven/EDEKA-Herzstuecke-Thunfischfilets-in-eigenem-Saft-und-Aufguss-185-g.html"],
  ["fish", "/Nahrungsmittel-EDEKA/Konserven-Feinkost/Fischkonserven/Saupiquet-Thunfisch-Filets-Naturale-ohne-Oel-185-g.html"],
  // 3. Hüttenkäse
  ["cottage", "/Kuehlprodukte-EDEKA/Eier-Kaese-Molkereiprodukte/GERVAIS-Huetten-Kaese-Original-200-g.html"],
  ["cottage", "/Kuehlprodukte-EDEKA/Eier-Kaese-Molkereiprodukte/Exquisa-Koernige-Frischkaesezubereitung-Fitline-0-3-200-g.html"],
  ["cottage", "/Kuehlprodukte-EDEKA/Eier-Kaese-Molkereiprodukte/GUT-GUeNSTIG-Koerniger-Frischkaese-Leicht-200-g.html"],
  // 4. Veganer Proteinersatz & Tofu
  ["vegan", "/Taifun-Bio-Raeuchertofu-Mandel-Sesam-200-g.html"],
  ["vegan", "/Kuehlprodukte-EDEKA/Pflanzliche-Kuehlprodukte/Pflanzliche-Fertiggerichte/LIKE-Like-Grilled-Chicken-180-g.html"],
  ["vegan", "/Kuehlprodukte-EDEKA/Pflanzliche-Kuehlprodukte/Pflanzliche-Fertiggerichte/LIKE-Like-Hack-180-g.html"],
  ["vegan", "/Nahrungsmittel-EDEKA/Fertiggerichte-Beilagen/Fertiggerichte/Bioasia-Tofu-200-g.html"],
  ["vegan", "/Kuehlprodukte-EDEKA/Pflanzliche-Kuehlprodukte/Pflanzliche-Fertiggerichte/Like-MEAT-Like-Chicken-180-g.html"],
  ["vegan", "/Kuehlprodukte-EDEKA/Pflanzliche-Kuehlprodukte/Pflanzliche-Fertiggerichte/LIKE-Like-Gyros-180-g.html"],
  ["vegan", "/Kuehlprodukte-EDEKA/Pflanzliche-Kuehlprodukte/Pflanzliche-Fertiggerichte/LIKE-Like-Doener-180-g.html"],
  ["vegan", "/Kuehlprodukte-EDEKA/Pflanzliche-Kuehlprodukte/Pflanzliche-Fertiggerichte/planted-Pulled-BBQ-160-g.html"],
  ["vegan", "/Nahrungsmittel-EDEKA/Fertiggerichte-Beilagen/Fertiggerichte/Alnatura-Bio-Tofu-natur-haltbar-200-g.html"],
  // User 10.12.2026: weitere vegane Fleischalternativen zum Zusammenwerfen mit Reis und Konserve — nur mit guter Proteinqualität
  // (alle auf Sojabasis, siehe VEGAN_PROTEIN); Erbsenprotein (planted) grenzwertig → beim User nachgefragt, Weizengluten nicht
  ["vegan", "/Kuehlprodukte-EDEKA/Pflanzliche-Kuehlprodukte/Pflanzliche-Fertiggerichte/LIKE-Like-Beef-Strips-180-g.html"],
  ["vegan", "/Kuehlprodukte-EDEKA/Pflanzliche-Kuehlprodukte/Pflanzliche-Fertiggerichte/EDEKA-Herzstuecke-Veganes-Geschnetzeltes-Haehnchen-Art-185-g-EDEKA.html"],
  ["vegan", "/Kuehlprodukte-EDEKA/Pflanzliche-Kuehlprodukte/Pflanzliche-Fertiggerichte/EDEKA-Herzstuecke-Veganes-Geschnetzeltes-Gyros-Art-185-g.html"],
  ["vegan", "/Kuehlprodukte-EDEKA/Pflanzliche-Kuehlprodukte/Pflanzliche-Wurst-Fleisch/Ruegenwalder-Muehle-Veganes-Muehlen-Geschnetzeltes-Typ-Haehnchen-180-g.html"],
  ["vegan", "/Kuehlprodukte-EDEKA/Pflanzliche-Kuehlprodukte/Pflanzliche-Wurst-Fleisch/Ruegenwalder-Muehle-Veganes-Muehlen-Hack-180-g.html"],
  ["vegan", "/Kuehlprodukte-EDEKA/Pflanzliche-Kuehlprodukte/Pflanzliche-Wurst-Fleisch/Ruegenwalder-Muehle-Vegane-Muehlen-Frikadellen-Minis-165-g.html"],
  ["vegan", "/Kuehlprodukte-EDEKA/Pflanzliche-Kuehlprodukte/Pflanzliche-Fertiggerichte/EDEKA-Herzstuecke-Vegane-Frikadellen-165-g.html"],
  ["vegan", "/Kuehlprodukte-EDEKA/Pflanzliche-Kuehlprodukte/Pflanzliche-Wurst-Fleisch/Taifun-Bio-Tofu-Japanische-Bratfilets-160-g.html"],
  ["vegan", "/Nahrungsmittel-EDEKA/Fertiggerichte-Beilagen/Fertiggerichte/Alnatura-Bio-Raeucher-Tofu-200-g.html"],
  // 5. Skyr / Magerquark
  ["skyr", "/Kuehlprodukte-EDEKA/Eier-Kaese-Molkereiprodukte/Quark-Quarkerzeugnisse/Schwarzwaldmilch-Protein-Quark-Creme-0-2-Fett-250-g.html"],
  ["skyr", "/Kuehlprodukte-EDEKA/Eier-Kaese-Molkereiprodukte/Quark-Quarkerzeugnisse/Andechser-Natur-Bio-Speisequarkzubereitung-0-Fett-250-g.html"],
  ["skyr", "/Kuehlprodukte-EDEKA/Eier-Kaese-Molkereiprodukte/Quark-Quarkerzeugnisse/GUT-GUeNSTIG-Speisequark-Magerstufe-250g-250-g-EDEKA.html"],
  ["skyr", "/Kuehlprodukte-EDEKA/Eier-Kaese-Molkereiprodukte/Quark-Quarkerzeugnisse/GUT-GUeNSTIG-Speisequark-Magerstufe-500g-500-g-EDEKA.html"],
  ["skyr", "/Kuehlprodukte-EDEKA/Joghurt-Desserts-Snacks/Fruchtjoghurt/Arla-SKYR-Natur-0-2-Fett-450-g.html"],
  ["skyr", "/Kuehlprodukte-EDEKA/Eier-Kaese-Molkereiprodukte/Quark-Quarkerzeugnisse/GUT-GUeNSTIG-Skyr-Natur-500-g.html"],
  ["skyr", "/Kuehlprodukte-EDEKA/Eier-Kaese-Molkereiprodukte/Quark-Quarkerzeugnisse/EDEKA-Herzstuecke-High-Protein-Skyr-Natur-350-g.html"],
  ["skyr", "/Kuehlprodukte-EDEKA/Eier-Kaese-Molkereiprodukte/Quark-Quarkerzeugnisse/Exquisa-Milder-Skyr-Natur-laktosefrei-375-g.html"],
  ["skyr", "/Kuehlprodukte-EDEKA/Eier-Kaese-Molkereiprodukte/Quark-Quarkerzeugnisse/LAC-Speisequark-mager-500-g.html"],
  ["skyr", "/Kuehlprodukte-EDEKA/Eier-Kaese-Molkereiprodukte/Quark-Quarkerzeugnisse/LAC-Speisequark-Magerstufe-250-g.html"],
  // 6. Kräuterquark
  ["herbquark", "/Kuehlprodukte-EDEKA/Eier-Kaese-Molkereiprodukte/Quark-Quarkerzeugnisse/GUT-GUeNSTIG-Kraeuterquark-leicht-200g.html"],
  ["herbquark", "/Kuehlprodukte-EDEKA/Eier-Kaese-Molkereiprodukte/Quark-Quarkerzeugnisse/MILRAM-Fruehlingsquark-Activ-14-Fett-185-g.html"],
  // 7. Bohnen / Kichererbsen Konserven
  ["beans", "/Nahrungsmittel-EDEKA/Konserven-Feinkost/Gemuesekonserven/Bonduelle-Weisse-Bohnen-400-g.html"],
  ["beans", "/Nahrungsmittel-EDEKA/Konserven-Feinkost/Gemuesekonserven/Bonduelle-Kidney-Bohnen-400-g.html"],
  ["beans", "/Nahrungsmittel-EDEKA/Konserven-Feinkost/Gemuesekonserven/GUT-GUeNSTIG-Kidneybohnen-400-g.html"],
  ["beans", "/Nahrungsmittel-EDEKA/Konserven-Feinkost/Gemuesekonserven/Bonduelle-Kichererbsen-310-g.html"],
  ["beans", "/Nahrungsmittel-EDEKA/Konserven-Feinkost/Gemuesekonserven/Rapunzel-Bio-Kichererbsen-400-g.html"],
  ["beans", "/Nahrungsmittel-EDEKA/Konserven-Feinkost/Gemuesekonserven/Rapunzel-Bio-Rote-Kidney-Bohnen-400-g.html"],
  // Bohnen-Konserven (User 19.10.2026: „Bohnen in der Dose …, müssen sofort verzehrbar sein“): die Dosen mit gegarten Bohnen der
  // Shop-Kategorie „Gemüsekonserven“. In Wasser/Aufguss zählt das Abtropfgewicht — die Werte je 100 g gelten fürs abgetropfte
  // Erzeugnis (bezogen auf den Doseninhalt mit Aufguss hätten die Bohnen 10,6–12,9 g Eiweiß je 100 g, mehr als gekochte Bohnen) —,
  // in Soße der ganze Inhalt (die Seite nennt kein Abtropfgewicht, die Soße isst man mit). Nicht aufgenommen: Trockenbohnen
  // (ungekocht), grüne Bohnen (Gemüse → „Edamame, peas & veg“), Gemüsemischungen mit wenig Bohnen (Chili Mix, Goldmais Texas Mix),
  // Bohnen-Eintöpfe (Fertiggerichte), GUT&GÜNSTIG Kidneybohnen 3 × 200 g (gerade nicht verfügbar; dieselben Bohnen wie die 400-g-Dose).
  // Auf Wunsch wieder raus (User 19.10.2026, später): die 800-g-Dosen (EDEKA Herzstücke Kidneybohnen, Bonduelle Kidney Bohnen,
  // GUT&GÜNSTIG Weiße Bohnen) und die Baked Beans mit mehr als 4 g Zucker je 100 g (EDEKA Herzstücke mit Ahornsirup 4,1 g,
  // HEINZ 4,3 g, Rapunzel 5,31 g)
  ["beans", "/Nahrungsmittel-EDEKA/Konserven-Feinkost/Gemuesekonserven/EDEKA-Bio-Kidney-Bohnen-400-g.html"],
  ["beans", "/Nahrungsmittel-EDEKA/Konserven-Feinkost/Gemuesekonserven/EDEKA-Herzstuecke-Kidneybohnen-400-g.html"],
  ["beans", "/Nahrungsmittel-EDEKA/Konserven-Feinkost/Gemuesekonserven/Alnatura-Bio-Kidney-Bohnen-360-g.html"],
  ["beans", "/Nahrungsmittel-EDEKA/Konserven-Feinkost/Gemuesekonserven/Bonduelle-Kidney-Bohnen-200-g.html"],
  ["beans", "/Nahrungsmittel-EDEKA/Konserven-Feinkost/Gemuesekonserven/EDEKA-Herzstuecke-Schwarze-Bohnen-400-g.html"],   // bis 25.10.2026 in WAITING
  ["beans", "/Nahrungsmittel-EDEKA/Konserven-Feinkost/Gemuesekonserven/EDEKA-Bio-Cannellini-Bohnen-400g.html"],   // bis 25.10.2026 in WAITING
  ["beans", "/Nahrungsmittel-EDEKA/Konserven-Feinkost/Gemuesekonserven/EDEKA-Herzstuecke-Weisse-Riesenbohnen-400-g.html"],   // User 30.10.2026 (am 26.10. noch nicht gelistet)
  ["beans", "/Nahrungsmittel-EDEKA/Konserven-Feinkost/Gemuesekonserven/Rapunzel-Bio-Schwarze-Bohnen-400-g.html"],   // User 03.11.2026
  ["beans", "/Nahrungsmittel-EDEKA/Konserven-Feinkost/Gemuesekonserven/Rapunzel-Bio-Weisse-Canellini-Bohnen-400-g.html"],   // User 03.11.2026
  ["beans", "/Nahrungsmittel-EDEKA/Konserven-Feinkost/Gemuesekonserven/HAK-Schwarze-Bohnen-225-g.html"],   // User 04.11.2026 (am 02.11. noch nicht gelistet; 200 von 225 g abgetropft)
  ["beans", "/Nahrungsmittel-EDEKA/Konserven-Feinkost/Gemuesekonserven/Rapunzel-Bio-Bohnen-Mix-400-g.html"],   // User 22.11.2026 (am 17.11. temporär nicht verfügbar; Kidney, Feuerbohnen, Kichererbsen, Navy-Bohnen; 240 von 400 g abgetropft)
  // … in Soße (ganzer Inhalt)
  ["beans", "/Nahrungsmittel-EDEKA/Konserven-Feinkost/Gemuesekonserven/EDEKA-Herzstuecke-Chili-Bohnen-400-g.html"],
  ["beans", "/Nahrungsmittel-EDEKA/Konserven-Feinkost/Gemuesekonserven/EDEKA-Bio-Baked-Beans-350g.html"],
  ["beans", "/Nahrungsmittel-EDEKA/Konserven-Feinkost/Gemuesekonserven/Alnatura-Bio-Baked-Beans-360-g.html"],
  ["beans", "/Nahrungsmittel-EDEKA/Konserven-Feinkost/Gemuesekonserven/Rapunzel-Bio-Gigantes-Riesenbohnen-in-Tomatensauce-230-g.html"],
  ["beans", "/Nahrungsmittel-EDEKA/Konserven-Feinkost/Gemuesekonserven/Bazar-Weisse-Bohnen-Mediterraner-Art-300-g.html"],
  // Kichererbsen und Linsen (User 19.10.2026: „ähnliche Dosengemüse oder Hülsenfrüchte, die man gut zur Bowl mit Reis und Huhn
  // hineinschmeißen kann“): alle Dosen der Shop-Kategorie „Gemüsekonserven“ bis 400 g — in Aufguss, also mit Abtropfgewicht
  ["beans", "/Nahrungsmittel-EDEKA/Konserven-Feinkost/Gemuesekonserven/Alnatura-Bio-Kichererbsen-330-g.html"],
  ["beans", "/Nahrungsmittel-EDEKA/Konserven-Feinkost/Gemuesekonserven/EDEKA-Bio-Kichererbsen-350-g.html"],
  ["beans", "/Nahrungsmittel-EDEKA/Konserven-Feinkost/Gemuesekonserven/EDEKA-Herzstuecke-Kichererbsen-300-g.html"],
  ["beans", "/Nahrungsmittel-EDEKA/Konserven-Feinkost/Gemuesekonserven/EDEKA-Herzstuecke-Kichererbsen-400-g.html"],
  ["beans", "/Nahrungsmittel-EDEKA/Konserven-Feinkost/Gemuesekonserven/GUT-GUeNSTIG-Kichererbsen-400-g.html"],
  ["beans", "/Nahrungsmittel-EDEKA/Konserven-Feinkost/Gemuesekonserven/Bonduelle-Linsen-400-g.html"],
  ["beans", "/Nahrungsmittel-EDEKA/Konserven-Feinkost/Gemuesekonserven/EDEKA-Bio-Braune-Linsen-400-g.html"],
  ["beans", "/Nahrungsmittel-EDEKA/Konserven-Feinkost/Gemuesekonserven/EDEKA-Herzstuecke-Braune-Linsen-400-g.html"],
  ["beans", "/Nahrungsmittel-EDEKA/Konserven-Feinkost/Gemuesekonserven/Rapunzel-Bio-Gruene-Linsen-400-g.html"],   // User 03.11.2026
  // 8. Edamame / Erbsen / Gemüse Konserven
  ["veg_tins", "/Nahrungsmittel-EDEKA/Konserven-Feinkost/Gemuesekonserven/ITA-SAN-Edamame-Sojabohnen-400-g.html"],
  ["veg_tins", "/Nahrungsmittel-EDEKA/Konserven-Feinkost/Gemuesekonserven/Bonduelle-Junge-Erbsen-feine-Auslese-200-g.html"],
  ["veg_tins", "/Nahrungsmittel-EDEKA/Konserven-Feinkost/Gemuesekonserven/Bonduelle-Erbsen-mit-Moehrchen-dampfgegart-305-g.html"],
  ["veg_tins", "/Nahrungsmittel-EDEKA/Konserven-Feinkost/Gemuesekonserven/GUT-GUeNSTIG-Junge-Moehrchen-extra-fein-400-g.html"],
  ["veg_tins", "/Proteinreicher-Genuss/EDEKA-Herzstuecke-Edamame-Dampfgegart-140-g.html"],
  ["veg_tins", "/Nahrungsmittel-EDEKA/Konserven-Feinkost/Gemuesekonserven/GUT-GUeNSTIG-Junge-Erbsen-mit-Moehrchen-extra-fein-800-g.html"],
  ["veg_tins", "/Nahrungsmittel-EDEKA/Konserven-Feinkost/Gemuesekonserven/GUT-GUeNSTIG-Junge-Prinzessbohnen-400-g.html"],
  ["veg_tins", "/Nahrungsmittel-EDEKA/Konserven-Feinkost/Gemuesekonserven/Bonduelle-Moehrchen-zart-extra-fein-400-g.html"],
  ["veg_tins", "/Nahrungsmittel-EDEKA/Konserven-Feinkost/Gemuesekonserven/Bonduelle-Junge-Erbsen-feine-Auslese-400-g.html"],
  ["veg_tins", "/Nahrungsmittel-EDEKA/Konserven-Feinkost/Gemuesekonserven/Bonduelle-Erbsen-mit-Moehrchen-feine-Auslese-200-g.html"],
  ["veg_tins", "/Nahrungsmittel-EDEKA/Konserven-Feinkost/Gemuesekonserven/Bonduelle-Goldmais-Bunter-Mix-400-g.html"],
  // Bowl-Zutaten aus Dose und Glas (User 19.10.2026, wie oben): Mais, Mais-Mischungen, Erbsen, Edamame, grüne Bohnen, asiatisches Gemüse und
  // Artischocken in Lake — alles gegart bzw. verzehrfertig, mit Abtropfgewicht. Am 20.10.2026 wieder raus (User): die 10 Pilz-Dosen und -Gläser
  // (samt Kategorie „Mushrooms (tins)“) und alles mit mehr als 2 g Salz je ganzer Packung (Korean Street Kimchi 160 g: 3,4 g). Nach den Wünschen des
  // Users vom selben Tag nicht aufgenommen: Dosen ab 600 g und Mehrfachpacks (ganze Packung = zu viel für eine Bowl) und alles mit
  // Zuckerzusatz und mehr als 4 g Zucker je 100 g (Rote Bete, geröstete Paprika, Paprikastreifen, Maiskölbchen süß-sauer, Chili Mix).
  // Außerdem nicht: Artischocken in Öl (7–10 g Fett je 100 g), Oliven, getrocknete Tomaten, Gurken, Sauerkraut, Rotkohl, Kapern,
  // Pfefferonen (Würze statt Bowl-Gemüse), Spargel, Kartoffeln, Bohnen-Eintöpfe. Mais hat 5–7,5 g Zucker je 100 g ohne Zuckerzusatz
  ["veg_tins", "/Nahrungsmittel-EDEKA/Konserven-Feinkost/Gemuesekonserven/Bonduelle-Goldmais-150-g.html"],
  ["veg_tins", "/Nahrungsmittel-EDEKA/Konserven-Feinkost/Gemuesekonserven/Bonduelle-Goldmais-300-g.html"],
  ["veg_tins", "/Nahrungsmittel-EDEKA/Konserven-Feinkost/Gemuesekonserven/Bonduelle-Bio-Goldmais-300-g.html"],
  ["veg_tins", "/Nahrungsmittel-EDEKA/Konserven-Feinkost/Gemuesekonserven/Bonduelle-Goldmais-Junge-Ernte-300-g.html"],
  ["veg_tins", "/Nahrungsmittel-EDEKA/Konserven-Feinkost/Gemuesekonserven/EDEKA-Herzstuecke-Supersweet-Mais-150-g.html"],
  ["veg_tins", "/Nahrungsmittel-EDEKA/Konserven-Feinkost/Gemuesekonserven/EDEKA-Herzstuecke-Supersweet-Mais-330-g.html"],
  ["veg_tins", "/Nahrungsmittel-EDEKA/Konserven-Feinkost/Gemuesekonserven/GUT-GUeNSTIG-Sonnenmais-330-g.html"],
  ["veg_tins", "/Nahrungsmittel-EDEKA/Konserven-Feinkost/Gemuesekonserven/Alnatura-Bio-Mais-340-g.html"],
  ["veg_tins", "/Nahrungsmittel-EDEKA/Konserven-Feinkost/Gemuesekonserven/Bonduelle-Goldmais-Mexiko-Mix-300-g.html"],
  ["veg_tins", "/Nahrungsmittel-EDEKA/Konserven-Feinkost/Gemuesekonserven/EDEKA-Herzstuecke-Mexiko-Mix-300g.html"],
  ["veg_tins", "/Nahrungsmittel-EDEKA/Konserven-Feinkost/Gemuesekonserven/Bonduelle-Goldmais-Texas-Mix-300-g.html"],
  ["veg_tins", "/Nahrungsmittel-EDEKA/Konserven-Feinkost/Gemuesekonserven/EDEKA-Herzstuecke-Junge-Erbsen-330-g.html"],
  ["veg_tins", "/Nahrungsmittel-EDEKA/Konserven-Feinkost/Gemuesekonserven/EDEKA-Bio-Erbsen-340-g.html"],
  ["veg_tins", "/Nahrungsmittel-EDEKA/Konserven-Feinkost/Gemuesekonserven/GUT-GUeNSTIG-Junge-Erbsen-sehr-fein-400-g.html"],
  ["veg_tins", "/Nahrungsmittel-EDEKA/Konserven-Feinkost/Gemuesekonserven/EDEKA-Bio-Erbsen-mit-Moehren-340-g.html"],
  ["veg_tins", "/Nahrungsmittel-EDEKA/Konserven-Feinkost/Gemuesekonserven/GUT-GUeNSTIG-Junge-Erbsen-mit-Moehrchen-sehr-fein-400-g.html"],
  ["veg_tins", "/Nahrungsmittel-EDEKA/Konserven-Feinkost/Gemuesekonserven/Bonduelle-Edamame-155-g.html"],
  ["veg_tins", "/Nahrungsmittel-EDEKA/Konserven-Feinkost/Gemuesekonserven/Bonduelle-Gruene-Bohnen-feine-Auslese-400-g.html"],
  ["veg_tins", "/Nahrungsmittel-EDEKA/Konserven-Feinkost/Gemuesekonserven/EDEKA-Herzstuecke-Brechbohnen-sehr-fein-530-g.html"],
  ["veg_tins", "/Nahrungsmittel-EDEKA/Konserven-Feinkost/Gemuesekonserven/Diamond-Bambusstreifen-330-g.html"],
  ["veg_tins", "/Nahrungsmittel-EDEKA/Konserven-Feinkost/Gemuesekonserven/Diamond-Mungobohnenkeimlinge-fein-330-g.html"],
  ["veg_tins", "/Nahrungsmittel-EDEKA/Konserven-Feinkost/Gemuesekonserven/Diamond-China-Gemuese-330-g.html"],
  ["veg_tins", "/Nahrungsmittel-EDEKA/Konserven-Feinkost/Sauerkonserven/EDEKA-Herzstuecke-Artischockenherzen-400-g.html"],
  ["veg_tins", "/Nahrungsmittel-EDEKA/Konserven-Feinkost/Sauerkonserven/FEINKOST-DITTMANN-Spanische-Artischockenherzen-Natur-390-g.html"],
  ["veg_tins", "/Nahrungsmittel-EDEKA/Konserven-Feinkost/Sauerkonserven/FEINKOST-DITTMANN-Spanische-Artischockenboeden-390-g.html"],
  // 9. Frisches Gemüse
  ["fresh_veg", "/Obst-Gemuese-EDEKA/EDEKA-Herzstuecke-Gemuese-Pur-Karottenstifte-250-g.html"],
  ["fresh_veg", "/Obst-Gemuese-EDEKA/EDEKA-Herzstuecke-Gemuesenudeln-Zucchini-250-g.html"],
  ["fresh_veg", "/Obst-Gemuese-EDEKA/EDEKA-Herzstuecke-Gemuesenudeln-Karotte-250-g.html"],
  ["fresh_veg", "/Obst-Gemuese-EDEKA/Gemuese/Gurken/EDEKA-Herzstuecke-Minigurken-Klasse-I-230g.html"],
  // User 24.09.2026: „Mini Möhren, 200 g“ (ohne Link — im Onlineshop gibt es genau diese 200-g-Packung) und die verlinkten Mini-Pflaumentomaten
  ["fresh_veg", "/Obst-Gemuese-EDEKA/Gemuese/Wurzelgemuese/EDEKA-Bio-Moehren-Mini-Bio-Klasse-II-200g.html"],
  ["fresh_veg", "/Obst-Gemuese-EDEKA/Gemuese/Tomaten/EDEKA-Herzstuecke-Mini-Pflaumen-Tomaten-Klasse-I-250g.html"],
  // 9b. Beeren (User 24.09.2026)
  ["berries", "/Obst-Gemuese-EDEKA/Obst/Beeren-Trauben/Driscoll-s-Himbeeren-Klasse-I-125g-EDEKA.html"],
  // 6b. Süße Quarkspeisen / Protein-Desserts (User 19.09.2026)
  ["desserts", "/Angebote/Kuehlprodukte/Ehrmann-High-Protein-Chocolate-Pudding-200-g.html"],
  ["desserts", "/Kuehlprodukte-EDEKA/Joghurt-Desserts-Snacks/Dessert/mueller-Milchreis-High-Protein-Schoko-180-g.html"],
  ["desserts", "/Kuehlprodukte-EDEKA/Joghurt-Desserts-Snacks/Dessert/mueller-Milchreis-High-Protein-Klassik-180-g.html"],
  ["desserts", "/Kuehlprodukte-EDEKA/Joghurt-Desserts-Snacks/Dessert/mueller-High-Protein-Pudding-Schoko-200-g.html"],
  ["desserts", "/Kuehlprodukte-EDEKA/Joghurt-Desserts-Snacks/Dessert/Ehrmann-High-Protein-Chocolate-Mousse-200-g.html"],
  ["desserts", "/Kuehlprodukte-EDEKA/Joghurt-Desserts-Snacks/Dessert/mueller-Milchreis-High-Protein-Zimt-180-g.html"],
  ["desserts", "/Angebote/Kuehlprodukte/Ehrmann-High-Protein-Joghurt-Chocballs-Classic-200-g.html"],
  ["desserts", "/Kuehlprodukte-EDEKA/Joghurt-Desserts-Snacks/Dessert/EDEKA-Herzstuecke-High-Protein-Triple-Dessert-Pudding-200-g.html"],
  ["desserts", "/Angebote/Kuehlprodukte/Ehrmann-High-Protein-Pudding-Schokolade-mit-Topping-200-g.html"],
  ["desserts", "/Angebote/Kuehlprodukte/Ehrmann-High-Protein-Pudding-mit-Double-Choc-mit-Topping-200-g.html"],
  // 10. Gyoza
  ["gyoza", "/Kuehlprodukte-EDEKA/Convenience/Pasta-Schupfnudeln-Kartoffeln/EDEKA-Herzstuecke-Gyoza-Haehnchen-150-g.html"],
  ["gyoza", "/Kuehlprodukte-EDEKA/Convenience/Pasta-Schupfnudeln-Kartoffeln/EDEKA-Herzstuecke-Gyoza-Gemuese-150-g.html"],
  // 10b. Maultaschen (User 19.09.2026)
  ["maultaschen", "/Kuehlprodukte-EDEKA/Convenience/Pasta-Schupfnudeln-Kartoffeln/Buerger-Maultaschen-mit-Haehnchenfleisch-300-g.html"],
  ["maultaschen", "/Kuehlprodukte-EDEKA/Convenience/Pasta-Schupfnudeln-Kartoffeln/Buerger-Protein-Maultaschen-300-g.html"],
  // 10c. TK-Fertiggerichte (User 20.09.2026, FRoSTA — Nährwerte von der Herstellerseite, siehe MANUFACTURER)
  ["tkmeals", "/Tiefkuehl-EDEKA/Fertiggerichte-TK/Nudel-Reisgerichte-TK/FRoSTA-Haehnchen-Geschnetzeltes-500-g.html"],
  ["tkmeals", "/Tiefkuehl-EDEKA/Fertiggerichte-TK/Nudel-Reisgerichte-TK/FRoSTA-Haehnchen-Curry-500-g.html"],
  ["tkmeals", "/Tiefkuehl-EDEKA/Fertiggerichte-TK/Nudel-Reisgerichte-TK/FRoSTA-Nasi-Goreng-500-g.html"],
  ["tkmeals", "/Tiefkuehl-EDEKA/Fertiggerichte-TK/Nudel-Reisgerichte-TK/FRoSTA-Bami-Goreng-500-g.html"],
  ["tkmeals", "/Tiefkuehl-EDEKA/Fertiggerichte-TK/Nudel-Reisgerichte-TK/FRoSTA-Haehnchen-Paella-500-g.html"],
  // 11. Frische Salate (der Cube Salat stand beim User in „Gyoza“ und hier — er ist ein Salat)
  ["salads", "/Kuehlprodukte-EDEKA/Convenience/Salate-to-go/GUT-GUeNSTIG-Roter-Bulgursalat-mit-Suesskartoffel-200-g.html"],
  ["salads", "/Kuehlprodukte-EDEKA/Convenience/Salate-to-go/GUT-GUeNSTIG-Bulgursalat-mit-Kraeutern-200-g.html"],
  ["salads", "/Obst-Gemuese-EDEKA/EDEKA-Herzstuecke-Cube-Salat-Vegan-175-g.html"],
  // 12. Sandwiches
  ["sandwiches", "/Kuehlprodukte-EDEKA/Convenience/Pizza-Sandwich-Baguette/EDEKA-Herzstuecke-Sandwich-Sweet-Chili-Chicken-175-g.html"],
  ["sandwiches", "/Kuehlprodukte-EDEKA/Convenience/Pizza-Sandwich-Baguette/EDEKA-Herzstuecke-Sandwich-Lachs-175-g.html"],
  ["sandwiches", "/Kuehlprodukte-EDEKA/Convenience/Pizza-Sandwich-Baguette/EDEKA-Herzstuecke-Sandwich-Farmerschinken-Mozzarella-175-g.html"],
  // 13. Brot (Poensgen Körnerbrötchen stand zweimal in der Liste)
  ["bread", "/Nahrungsmittel-EDEKA/Brot-Backzutaten/Brot-Gebaeck/Mestemacher-Westfaelischer-Pumpernickel-250-g.html"],
  ["bread", "/Nahrungsmittel-EDEKA/Brot-Backzutaten/Brot-Gebaeck/Poensgen-Koernerbroetchen-glutenfrei-2x75-g.html"],
  ["bread", "/Nahrungsmittel-EDEKA/Brot-Backzutaten/Brot-Gebaeck/Poensgen-Haferbroetchen-glutenfrei-2x75-g.html"],
  ["bread", "/Nahrungsmittel-EDEKA/Brot-Backzutaten/Brot-Gebaeck/EDEKA-Herzstuecke-glutenfreie-Weltmeisterbroetchen-240-g.html"],
  // 14. Hühnerbrustaufschnitt
  ["coldcuts", "/Kuehlprodukte-EDEKA/Fleisch-Wurst-Fisch/Salami-Schinken/GUT-GUeNSTIG-Haehnchenbrust-100-g.html"],
  ["coldcuts", "/Kuehlprodukte-EDEKA/Fleisch-Wurst-Fisch/Salami-Schinken/GUT-GUeNSTIG-Haehnchenbrustfilet-150-g.html"],
  ["coldcuts", "/Kuehlprodukte-EDEKA/Fleisch-Wurst-Fisch/Salami-Schinken/Herta-Finesse-Haehnchenbrust-ofengebacken-100-g.html"],
  ["coldcuts", "/Kuehlprodukte-EDEKA/Fleisch-Wurst-Fisch/Salami-Schinken/Herta-Finesse-Haehnchenbrust-feinwuerzig-100-g.html"],
  ["coldcuts", "/Kuehlprodukte-EDEKA/Fleisch-Wurst-Fisch/Salami-Schinken/GUT-GUeNSTIG-Haehnchenbrust-Filetroulade-150-g-EDEKA.html"],
  ["coldcuts", "/Kuehlprodukte-EDEKA/Fleisch-Wurst-Fisch/Salami-Schinken/EDEKA-Herzstuecke-Haehnchenbrust-ofengebacken-100-g.html"],
  // 15. Waffeln (User 19.09.2026)
  ["waffles", "/Suesswaren-Gebaeck-EDEKA/Knabberartikel/Popcorn-Puffreis/EDEKA-Bio-High-Protein-Linsen-Waffeln-90-g.html"],
  ["waffles", "/Suesswaren-Gebaeck-EDEKA/Knabberartikel/Popcorn-Puffreis/EDEKA-Bio-High-Protein-Kichererbsen-Waffel-100-g.html"],
  ["waffles", "/Suesswaren-Gebaeck-EDEKA/Knabberartikel/Popcorn-Puffreis/Alnatura-Bio-Dinkel-Waffeln-natur-100-g.html"],
  ["waffles", "/Suesswaren-Gebaeck-EDEKA/Knabberartikel/Popcorn-Puffreis/Alnatura-Bio-Kichererbsenwaffeln-100-g.html"],
  // Proteinriegel (User 30.10.2026: „alle ESN, Barebells und Premier Protein Proteinriegel, die bei Edeka Graf zu kaufen sind, als eigene
  // Kategorie“): alle Riegel der drei Marken — sie stehen in der Shop-Kategorie „Cerealienriegel“ (durchgesehen außerdem „Schokoriegel“,
  // „Weitere Süßwaren“, Kühl-„Riegel“, „Nahrungsergänzungsmittel“ und „Sportgetränke“: dort keine Riegel dieser Marken; ESN All-in-One
  // Men/Women sind Kapseln). Je Riegel = ganze Packung. Gerade nicht verfügbare Riegel blendet die Kategorie-Liste aus — die fehlen hier
  ["bars", "/Suesswaren-Gebaeck-EDEKA/Kuchen-Kekse/Cerealienriegel/ESN-Designer-Bar-Almond-Coconut-45-g.html"],
  ["bars", "/Suesswaren-Gebaeck-EDEKA/Kuchen-Kekse/Cerealienriegel/ESN-Designer-Bar-Dark-Chocolate-Raspberry-45-g.html"],
  ["bars", "/Suesswaren-Gebaeck-EDEKA/Kuchen-Kekse/Cerealienriegel/ESN-Designer-Bar-Fudge-Brownie-45-g.html"],
  ["bars", "/Suesswaren-Gebaeck-EDEKA/Kuchen-Kekse/Cerealienriegel/ESN-Designer-Bar-Hazelnut-Nougat-45-g.html"],
  ["bars", "/Suesswaren-Gebaeck-EDEKA/Kuchen-Kekse/Cerealienriegel/ESN-Designer-Bar-Peanut-Caramel-45-g.html"],
  ["bars", "/Suesswaren-Gebaeck-EDEKA/Kuchen-Kekse/Cerealienriegel/ESN-Designer-Protein-Bar-Cinnamon-Cereal-Flavor-45-g.html"],
  ["bars", "/Suesswaren-Gebaeck-EDEKA/Kuchen-Kekse/Cerealienriegel/ESN-Designer-Protein-Bar-Dark-Chocolate-Salted-Almond-Flavor-45-g.html"],
  ["bars", "/Suesswaren-Gebaeck-EDEKA/Kuchen-Kekse/Cerealienriegel/ESN-Designer-Protein-Bar-Dark-Cookie-White-Choc-Flavor-45-g.html"],
  ["bars", "/Suesswaren-Gebaeck-EDEKA/Kuchen-Kekse/Cerealienriegel/ESN-Designer-Protein-Bar-White-Chocolate-Pistachio-Flavor-45-g.html"],
  ["bars", "/Suesswaren-Gebaeck-EDEKA/Kuchen-Kekse/Cerealienriegel/Barebells-Protein-Bar-Cookies-Cream-55-g.html"],
  ["bars", "/Suesswaren-Gebaeck-EDEKA/Kuchen-Kekse/Cerealienriegel/Barebells-Protein-Bar-Peanut-Butter-55-g.html"],
  ["bars", "/Suesswaren-Gebaeck-EDEKA/Kuchen-Kekse/Cerealienriegel/Barebells-Protein-Bar-Salty-Caramel-Crunch-55-g.html"],
  ["bars", "/Suesswaren-Gebaeck-EDEKA/Kuchen-Kekse/Cerealienriegel/Barebells-Proteinriegel-Caramel-Choco-55-g.html"],
  ["bars", "/Suesswaren-Gebaeck-EDEKA/Kuchen-Kekse/Cerealienriegel/Barebells-Proteinriegel-Soft-Lemon-Cheesecake-55-g.html"],
  ["bars", "/Suesswaren-Gebaeck-EDEKA/Kuchen-Kekse/Cerealienriegel/Barebells-Soft-Proteinriegel-Salted-Peanut-Caramel-55-g.html"],
  ["bars", "/Suesswaren-Gebaeck-EDEKA/Kuchen-Kekse/Cerealienriegel/Premier-Protein-Chocolate-Brownie-Karamell-Bar-50-g.html"],
  ["bars", "/Suesswaren-Gebaeck-EDEKA/Kuchen-Kekse/Cerealienriegel/Premier-Protein-Chocolate-Caramel-Proteinriegel-40-g.html"],
  ["bars", "/Suesswaren-Gebaeck-EDEKA/Kuchen-Kekse/Cerealienriegel/Premier-Protein-Chocolate-Peanut-Butter-Energieriegel-50-g.html"],
  ["bars", "/Suesswaren-Gebaeck-EDEKA/Kuchen-Kekse/Cerealienriegel/Premier-Protein-Deluxe-White-Chocolate-Vanille-Energieriegel-50-g.html"],
  ["bars", "/Suesswaren-Gebaeck-EDEKA/Kuchen-Kekse/Cerealienriegel/Premier-Protein-Double-Chocolate-Cookie-Proteinriegel-40-g.html"],
];

// Vom Shop gelistet, aber beim Aufnehmen gerade nicht verfügbar — dann zeigt die Seite weder Preis noch Nährwerte (19.10.2026).
// Solange es noch keinen Lauf mit Werten gab, überspringt der Crawl sie (_meta.waiting) statt abzubrechen; sobald der Shop sie wieder
// führt, kommen sie mit ihren Werten in den Tracker (danach gilt die normale Regel: letzter Preis + letzte Werte) — dann hier streichen
// Aktuell keine: EDEKA Herzstücke Schwarze Bohnen 400 g und EDEKA Bio Cannellini Bohnen 400 g (Bohnen-Konserven vom 19.10.2026) standen hier,
// bis der Shop am 26.10.2026 Preis und Werte zeigte — seitdem sind sie im Tracker
const WAITING = new Set([]);

// Marken (längster Treffer am Namensanfang gewinnt) — für „Marke · Produkt“ in der Einkaufsliste
const BRANDS = ["Alnatura", "Andechser Natur", "Arla", "Barebells", "Bazar", "Ben's Original", "Bernard Matthews Oldenburg", "Bioasia", "Bonduelle", "Diamond", "FEINKOST DITTMANN",
  "BIOE", "Bürger", "Driscoll's", "EDEKA Bio", "EDEKA Herzstücke", "Eat Happy", "Ehrmann", "ESN", "FRoSTA", "Exquisa", "Krone Fisch", "Krone", "GERVAIS", "G&G", "GUT&GÜNSTIG", "HAK", "Herta Finesse", "ITA-SAN", "LAC",
  "Like MEAT", "LIKE", "Mestemacher", "MILRAM", "müller", "Müller", "planted", "Poensgen", "Premier Protein", "Rapunzel", "reis-fit", "Rügenwalder Mühle", "Saupiquet",
  "Schwarzwaldmilch", "Taifun", "Tilda"];

// Vegane Fleischalternativen nur mit guter Proteinqualität (User 10.12.2026: „nur solche bei denen das Protein eine gute Wertigkeit hat …
// andere Proteinbasen sind auch erlaubt aber hauptsache gute Wertigkeit. recherchiere also vorher immer wertigkeit / verdauung proteine
// … für jedes bevor du einbaust“). Maß: DIAAS (FAO 2013 — Aminosäuren und ihre Verdaulichkeit am Ende des Dünndarms), Bezugsmuster
// ältere Kinder, Jugendliche, Erwachsene; Stufen laut FAO: ≥ 100 „excellent“, 75–99 „good“, < 75 keine Qualitätsangabe.
// Jedes vegane Produkt braucht hier einen Eintrag (Pfad aus PRODUCTS → Proteinbasis); fehlt er oder nennen die Zutaten die Basis
// nicht mehr (Rezeptur geändert), bricht der Crawl ab → erst recherchieren, dann eintragen.
const PROTEIN_BASES = {
  soja: { name: "Soja (Sojaproteinkonzentrat/-isolat, texturiertes Soja, Tofu)", diaas: "98–107", verdict: "gut",
    re: /soja ?(protein|eiwei|bohnen|mehl)|texturiert\w* soja/i,
    evidence: "Sojaproteinisolat 98 und Sojamehl 105 (Mathai et al. 2017, Br J Nutr 117:490, Schwein, Tab. 7), Impossible Burger aus Sojaproteinkonzentrat 107 (Fanelli et al. 2022, Eur J Nutr 61:461, Schwein, Tab. 8); mit dem strengeren Muster für Kinder von 6 Monaten bis 3 Jahren 84 / 89 / 91; Tofu 97 (Reynaud et al. 2021, Food Chem, Minischwein); erste limitierende Aminosäure Methionin + Cystein" },
  "erbse-soja-sonnenblume": { name: "Mischung aus Erbsen-, Soja- und Sonnenblumenprotein (Anteile nicht angegeben)", diaas: "nicht gemessen",
    verdict: "seit 26.10.2026 im Tracker (planted. Pulled BBQ); Erbse ist arm an Methionin + Cystein, Sonnenblume reich daran — die Mischung ergänzt sich, gemessen ist sie nicht",
    re: /erbse.*soja.*sonnenblume/i, evidence: "Erbse siehe NOT_ADDED; Soja siehe oben" },
};
const VEGAN_PROTEIN = {
  "/Taifun-Bio-Raeuchertofu-Mandel-Sesam-200-g.html": "soja",
  "/Kuehlprodukte-EDEKA/Pflanzliche-Kuehlprodukte/Pflanzliche-Fertiggerichte/LIKE-Like-Grilled-Chicken-180-g.html": "soja",
  "/Kuehlprodukte-EDEKA/Pflanzliche-Kuehlprodukte/Pflanzliche-Fertiggerichte/LIKE-Like-Hack-180-g.html": "soja",
  "/Nahrungsmittel-EDEKA/Fertiggerichte-Beilagen/Fertiggerichte/Bioasia-Tofu-200-g.html": "soja",
  "/Kuehlprodukte-EDEKA/Pflanzliche-Kuehlprodukte/Pflanzliche-Fertiggerichte/Like-MEAT-Like-Chicken-180-g.html": "soja",
  "/Kuehlprodukte-EDEKA/Pflanzliche-Kuehlprodukte/Pflanzliche-Fertiggerichte/LIKE-Like-Gyros-180-g.html": "soja",
  "/Kuehlprodukte-EDEKA/Pflanzliche-Kuehlprodukte/Pflanzliche-Fertiggerichte/LIKE-Like-Doener-180-g.html": "soja",
  "/Kuehlprodukte-EDEKA/Pflanzliche-Kuehlprodukte/Pflanzliche-Fertiggerichte/planted-Pulled-BBQ-160-g.html": "erbse-soja-sonnenblume",
  "/Nahrungsmittel-EDEKA/Fertiggerichte-Beilagen/Fertiggerichte/Alnatura-Bio-Tofu-natur-haltbar-200-g.html": "soja",
  "/Kuehlprodukte-EDEKA/Pflanzliche-Kuehlprodukte/Pflanzliche-Fertiggerichte/LIKE-Like-Beef-Strips-180-g.html": "soja",
  "/Kuehlprodukte-EDEKA/Pflanzliche-Kuehlprodukte/Pflanzliche-Fertiggerichte/EDEKA-Herzstuecke-Veganes-Geschnetzeltes-Haehnchen-Art-185-g-EDEKA.html": "soja",
  "/Kuehlprodukte-EDEKA/Pflanzliche-Kuehlprodukte/Pflanzliche-Fertiggerichte/EDEKA-Herzstuecke-Veganes-Geschnetzeltes-Gyros-Art-185-g.html": "soja",
  "/Kuehlprodukte-EDEKA/Pflanzliche-Kuehlprodukte/Pflanzliche-Wurst-Fleisch/Ruegenwalder-Muehle-Veganes-Muehlen-Geschnetzeltes-Typ-Haehnchen-180-g.html": "soja",
  "/Kuehlprodukte-EDEKA/Pflanzliche-Kuehlprodukte/Pflanzliche-Wurst-Fleisch/Ruegenwalder-Muehle-Veganes-Muehlen-Hack-180-g.html": "soja",
  "/Kuehlprodukte-EDEKA/Pflanzliche-Kuehlprodukte/Pflanzliche-Wurst-Fleisch/Ruegenwalder-Muehle-Vegane-Muehlen-Frikadellen-Minis-165-g.html": "soja",
  "/Kuehlprodukte-EDEKA/Pflanzliche-Kuehlprodukte/Pflanzliche-Fertiggerichte/EDEKA-Herzstuecke-Vegane-Frikadellen-165-g.html": "soja",
  "/Kuehlprodukte-EDEKA/Pflanzliche-Kuehlprodukte/Pflanzliche-Wurst-Fleisch/Taifun-Bio-Tofu-Japanische-Bratfilets-160-g.html": "soja",
  "/Nahrungsmittel-EDEKA/Fertiggerichte-Beilagen/Fertiggerichte/Alnatura-Bio-Raeucher-Tofu-200-g.html": "soja",
};
// Am 10.12.2026 recherchiert und (noch) nicht aufgenommen — mit Grund (dokumentiert in _meta.veganProtein)
const NOT_ADDED = [
  "planted. chicken Natur 160 g, planted. chicken Kräuter & Zitrone 160 g, planted. Kebab 160 g — nur Erbsenprotein: DIAAS 73 (Erbsenproteinkonzentrat, Mathai et al. 2017), 83 (Beyond Burger aus Erbsenproteinisolat, Fanelli et al. 2022), 88 (Erbsenproteinisolat, Guillin et al. 2021, Br J Nutr 125:389, Ratte); limitierend Methionin + Cystein; für Kinder von 6 Monaten bis 3 Jahren 62–71 → grenzwertig, beim User nachgefragt (10.12.2026)",
  "Billie Green Vegane Schinkenwürfel 90 g, Billie Green Veganer Bacon 90 g — Weizengluten (42–43 %): DIAAS 25 (Guillin et al. 2021), Weizen 54 (Mathai et al. 2017); limitierend Lysin → schlechte Proteinqualität",
  "The Green Mountain Plant-Based Hack 250 g — Erbsen- und Weizenprotein, roh „zum Braten“, nach dem Öffnen binnen 1 Tag verbrauchen → nicht zum Zusammenwerfen",
  "Alnatura Bio Veganes Hack 100 g — Trockengranulat aus Erbsen- und Ackerbohnenprotein, muss zubereitet werden (Werte „je 100 g zubereitet“)",
  "Rügenwalder Mühle Vegane Mühlen Frikadellen 180 g — am 10.12.2026 nicht verfügbar, Zutaten und Werte nicht sichtbar → später prüfen",
  "Paniertes (Nuggets, Schnitzel, Cordon bleu, Burger, LIKE Tender Crunch, Big Crunch, Crispies), Würstchen, Aufschnitt und Brotaufstriche — keine Stücke zum Zusammenwerfen",
];

// Eat Happy (Sushi-/Bowl-Theke im Markt, User 24.09.2026): Werte je 100 g, Standardgewicht und Grundpreis von eathappy.de.
// Die Werte umfassen den ganzen Boxinhalt inkl. Saucen (Eat Happy). Das Gewicht schwankt täglich → `variable` (Gramm im Tracker
// änderbar, der Boxpreis bleibt). Preis = Grundpreis je kg × Standardgewicht = der Boxpreis (8,99 €, 9,49 € …; je Abholort ggf. anders)
const EAT_HAPPY = [
  { cat: "eh_bowls", url: "https://www.eathappy.de/produkte/chicken-karaage-donburi/" },
  { cat: "eh_bowls", url: "https://www.eathappy.de/produkte/donburi-lachs-avocado/" },
  { cat: "eh_bowls", url: "https://www.eathappy.de/produkte/chicken-katsu-donburi/" },
  { cat: "eh_bowls", url: "https://www.eathappy.de/produkte/poke-bowl-lachs/" },
  { cat: "eh_bowls", url: "https://www.eathappy.de/produkte/poke-bowl-vegan/" },
  { cat: "eh_sushi", url: "https://www.eathappy.de/produkte/lachs-avocado-trio/" },
  { cat: "eh_sushi", url: "https://www.eathappy.de/produkte/futo-nigiri-box/" },
];

// Produkte aus dem EDEKA-Sortiment (edeka.de), die der Graf-Onlineshop nicht führt (User 24.09.2026: gibt es im Markt).
// Werte je 100 g aus den strukturierten Daten der Seite (schema.org Product), Packung laut „Inhalt“. Kein Preis online →
// price null + priceNote (im Tracker „price n/a“; per Label correction nachtragbar)
const EDEKA_DE = [
  { cat: "sandwiches", gtin: "4311501172391" },   // User: „Burrito Avocado und Tofu“ = Burrito Veggie Avocado
  { cat: "sandwiches", gtin: "4311501172339" },   // User: „Burrito Chicken Tex Mex“ = Burrito TexMex
  { cat: "sandwiches", gtin: "4311501172360" },   // Burrito Chicken BBQ
];

// Nährwerte von der offiziellen **Herstellerseite** statt vom Shop (User 20.09.2026: er hat die FRoSTA-Seiten verlinkt).
// Der Hersteller kennt die aktuelle Rezeptur; der Shop-Datensatz hängt teils hinterher. Preis, Packung und der Tiefkühl-
// Hinweis kommen weiter vom Markt, jede Abweichung steht in `_meta.manufacturerDiffs`.
const MANUFACTURER = {
  "FRoSTA Hähnchen Geschnetzeltes 500 g": "https://www.frosta.de/produkte/schnelle-gerichte/haehnchen-geschnetzeltes/",
  "FRoSTA Hähnchen Curry 500 g": "https://www.frosta.de/produkte/schnelle-gerichte/haehnchen-curry/",
  "FRoSTA Nasi Goreng 500 g": "https://www.frosta.de/produkte/schnelle-gerichte/nasi-goreng/",
  "FRoSTA Bami Goreng 500 g": "https://www.frosta.de/produkte/schnelle-gerichte/bami-goreng/",
  "FRoSTA Hähnchen Paella 500 g": "https://www.frosta.de/produkte/schnelle-gerichte/haehnchen-paella/",
  "Krone ASC Forellen-Filets 100 g": "https://www.krone-fisch.de/produkt/forellen-filets/",   // User 22.09.2026
};

// Gerichte, die dieser Markt (noch) nicht listet: alles von der Herstellerseite, Preis ausdrücklich als Annahme markiert
const MANUFACTURER_ONLY = [
  { cat: "tkmeals", name: "FRoSTA High Protein Hähnchen mit Reis & Brokkoli 500 g", brand: "FRoSTA",
    url: "https://www.frosta.de/produkte/schnelle-gerichte/high-protein-haehnchen-mit-reis-brokkoli/",
    price: 4.79, priceNote: "not sold in this store — price assumed from the 4,79 € the market charges for every other FRoSTA ready meal",
    frozen: true },
];

// Konserven, die der Markt im Laden führt, die der Onlineshop aber nicht listet (User 17.11.2026: Rapunzel Borlotti Bohnen, am 16.11.2026
// im Markt gesehen; graf-ffm.edeka.shop hat keine Produktseite dafür, vom User verlinkt: der Rapunzel-Shop). Alles von der Produktseite
// des Herstellers (parseRapunzel: Werte je 100 g, Inhalt, Abtropfgewicht, Zutaten, Allergene, Preis); wie bei allen Konserven zählt das
// Abtropfgewicht. Der Preis ist der Einzelpreis des Rapunzel-Shops — eine gekennzeichnete Annahme (die übrigen Rapunzel-Dosen kosten dort
// wie im Markt 1,99 €). `storeOnly` → im Tracker „not in the online shop — may not be available“ (User: „mit Hinweis, dass die ggf. nicht
// verfügbar sind“). `page` = Produktname laut Herstellerseite (Kontrolle, dass der Link noch auf dasselbe Produkt zeigt). `seen` = Tag, an
// dem der User das Produkt im Markt gesehen hat; `seenNote` ersetzt „am … im Markt gesehen“, wenn er nur das Produkt genannt hat.
// User 22.11.2026: dazu die Rapunzel Bunte Riesenbohnen (vom User mit Link auf den Rapunzel-Shop für Edeka Graf genannt; der Onlineshop
// listet sie nicht — Markenseite „Gemüsekonserven/_Marke/Rapunzel“ mit 16 Artikeln ohne sie, vier Namensvarianten der Produkt-URL 404)
const STORE_ONLY = [
  { cat: "beans", name: "Rapunzel Bio Borlotti Bohnen 400 g", brand: "Rapunzel", url: "https://shop.rapunzel.de/703495/Borlotti-Bohnen-in-der-Dose/",
    page: "Borlotti Bohnen in der Dose", seen: "2026-11-16" },
  { cat: "beans", name: "Rapunzel Bio Bunte Riesenbohnen 400 g", brand: "Rapunzel", url: "https://shop.rapunzel.de/703550/Bunte-Riesenbohnen-in-der-Dose/",
    page: "Bunte Riesenbohnen in der Dose", seen: "2026-11-22", seenNote: "am 2026-11-22 vom User für Edeka Graf genannt" },
];

// Vom User verlinkt, aber nicht im Tracker (mit Grund) — steht in `_meta.notInTracker`
const NOT_IN_TRACKER = [
  { name: "FRoSTA ASC Paella 450 g", url: "https://www.frosta.de/produkte/schnelle-gerichte/paella/",
    reason: "enthält laut Zutatenverzeichnis Krustentierfond mit GARNELEN → Krebstier (Allergie des Users, 13.09.2026). Statt ihrer ist die FRoSTA Hähnchen Paella 500 g im Tracker, die keine Krebs-/Weichtiere enthält" },
];

// Produkte, deren Seite keine Nährwerte nennt (unverarbeitetes Obst/Gemüse braucht keine Kennzeichnung) — User 19.09.2026:
// „nimm doch einfach jeweils die Nährwerte des jeweiligen Gemüses“. Quelle je Produkt benannt, nichts geschätzt:
//   · `like` = ein Produkt DIESES Shops mit derselben Ware und offiziellen Werten (steht selbst im Tracker)
//   · `per100` = USDA FoodData Central (staatliche Referenzdatenbank), Kohlenhydrate „by difference“ minus Ballaststoffe (EU-Konvention), Salz = Natrium × 2,5
const FALLBACK = {
  "EDEKA Herzstücke Gemüsenudeln Karotte 250 g": {
    like: "EDEKA Herzstücke Gemüse Pur Karottenstifte 250 g",
    from: "EDEKA Herzstücke Gemüse Pur Karottenstifte 250 g — dieselbe Ware (Zutaten: Karotten, geschält, roh), offizielle Werte des Shops",
  },
  "EDEKA Herzstücke Gemüsenudeln Zucchini 250 g": {
    per100: { kcal: 17, fat: 0.32, sat: 0.08, carbs: 2.11, sugars: 2.5, fibre: 1, protein: 1.21, salt: 0.02 },
    from: "USDA FoodData Central, SR Legacy #169291 „Squash, summer, zucchini, includes skin, raw“ (rohe Zucchini mit Schale)",
  },
  "EDEKA Herzstücke Snackster, Minigurken Klasse I 230g": {   // bis 12.10.2026 „EDEKA Herzstücke Minigurken Klasse I 230g“ (RENAMED)
    per100: { kcal: 15, fat: 0.11, sat: 0.04, carbs: 3.13, sugars: 1.67, fibre: 0.5, protein: 0.65, salt: 0.01 },
    from: "USDA FoodData Central, SR Legacy #168409 „Cucumber, with peel, raw“ (rohe Gurke mit Schale)",
  },
  // User 24.09.2026 („einfach klassische Nährwerte nehmen“)
  "EDEKA Bio Möhren Mini, Bio Klasse II 200g": {   // vom 22.11. bis 09.12.2026 im Shop „BIOE MOEHREN MINI DK II 200G“, seit 10.12.2026 wieder der ursprüngliche Name
    like: "EDEKA Herzstücke Gemüse Pur Karottenstifte 250 g",
    from: "EDEKA Herzstücke Gemüse Pur Karottenstifte 250 g — dieselbe Ware (Möhren, roh), offizielle Werte des Shops",
  },
  "EDEKA Herzstücke Snackster, Mini Pflaumen Tomaten Klasse I 250g": {   // bis 12.10.2026 ohne „Snackster,“ (RENAMED)
    // Foundation Foods: Zucker und gesättigte Fettsäuren veröffentlicht USDA für Grape Tomatoes nicht → 0 (steht in `gaps`)
    per100: { kcal: 27, fat: 0.63, sat: 0, carbs: 3.41, sugars: 0, fibre: 2.1, protein: 0.83, salt: 0.02 },
    gaps: ["sugars", "sat"],
    from: "USDA FoodData Central, Foundation #321360 „Tomatoes, grape, raw“ (Mini-/Grape-Tomaten, roh; Zucker und gesättigte Fettsäuren nennt USDA dafür nicht → 0)",
  },
  // User 26.09.2026: allgemeine Werte für Himbeeren, nicht die der tiefgefrorenen Himbeeren des Shops
  "Driscoll's Himbeeren Klasse I 125g": {
    per100: { kcal: 52, fat: 0.65, sat: 0.02, carbs: 5.44, sugars: 4.42, fibre: 6.5, protein: 1.2, salt: 0 },
    from: "USDA FoodData Central, SR Legacy #167755 „Raspberries, raw“ (Himbeeren, roh)",
  },
};

// Im Shop umbenannte Produkte (dieselbe Produktseite, neuer Name): aktueller Shop-Name → ursprünglicher Name. Der Tracker zeigt den
// aktuellen Namen, die Produkt-id entsteht aber weiter aus dem ursprünglichen (`idName`) — gespeicherte Warenkörbe, Picks,
// Ausschlüsse, Pflicht-Produkte und Label corrections (alle über die id) und die Produktnamen in data/meals.json gelten damit weiter.
// Der Crawl bricht ab, wenn eine Produktseite seit dem letzten Lauf anders heißt und hier fehlt. Bei erneuter Umbenennung nur den
// Schlüssel ersetzen — der Wert (ursprünglicher Name) bleibt.
const RENAMED = {
  "EDEKA Herzstücke Snackster, Minigurken Klasse I 230g": "EDEKA Herzstücke Minigurken Klasse I 230g",                        // 13.10.2026
  "EDEKA Herzstücke Snackster, Mini Pflaumen Tomaten Klasse I 250g": "EDEKA Herzstücke Mini Pflaumen Tomaten Klasse I 250g",  // 13.10.2026
  "LIKE Like Chicken 180 g": "Like MEAT Like Chicken 180 g",                                                                  // 13.10.2026 (Marke jetzt „LIKE“)
  "G&G EXPRESSREIS ASIA 250G": "GUT&GÜNSTIG Expressreis Asia 250 g",                                                       // 29.10.2026 (Marke jetzt „G&G“)
  // „BIOE MOEHREN MINI DK II 200G“ (22.11.2026, Marke „BIOE“ = EDEKA Bio) heißt seit 10.12.2026 wieder „EDEKA Bio Möhren Mini, Bio Klasse II 200g“ → kein Eintrag mehr
};

// Produkte, die der Markt führt, die aber weder im Onlineshop noch auf edeka.de stehen (User 24.09.2026): Werte aus einer
// benannten Referenz, kein Preis (per Label correction nachtragbar), keine Produktseite (`offline`)
const OFFLINE = [
  { cat: "berries", name: "Kulturheidelbeeren 125 g", packG: 125,
    per100: { kcal: 57, fat: 0.33, sat: 0.03, carbs: 12.09, sugars: 9.96, fibre: 2.4, protein: 0.74, salt: 0 },
    from: "USDA FoodData Central, SR Legacy #171711 „Blueberries, raw“ (Kulturheidelbeeren, roh; die gefrorenen „Heidelbeeren“ des Shops sind Wildheidelbeeren)" },
];

// Produkte ohne Ballaststoff-Angabe sind erlaubt (LMIV: freiwillig) → 0 und in _meta dokumentiert
const NO_FIBRE_OK = true;

const SHELLFISH_RE = /garnele|shrimp|scampi|gambas|prawn|krabbe|crab|krebs|hummer|lobster|langust|crayfish|muschel|mussel|clam|auster|oyster|scallop|tintenfisch|calamar|squid|sepia|oktopus|octopus|pulpo|meeresfr|surimi/i;
const SHELLFISH_ALLERGEN_RE = /krebstier|weichtier/i;
// Wortteile, die vor dem Schalentier-Test entfernt werden (wie SHELLFISH_SAFE in der App). Das Süßungsmittel
// „Cyclamat“ enthält „clam“ (Venusmuschel), „Austernpilz“ enthält „Auster“ — beides sind keine Schalentiere
const SHELLFISH_SAFE = [/(natrium-?)?cyclamat/gi, /austernpilz(e|en)?/gi, /austern-?pilz/gi, /austernseitling(e)?/gi, /oyster mushroom/gi, /muschelnudel(n)?/gi, /muschelpasta/gi];
const HERB_RE = /koriander|cilantro|minze|\bmint\b/i;
// Süßungs- und Feuchthaltemittel aus der Gruppe der Polyole (Proteinriegel, 30.10.2026). Sie zählen laut LMIV (Anhang XIV) nur 2,4 kcal/g,
// Erythrit 0 kcal/g — nennt die Seite ihre Menge nicht, liegen die deklarierten kcal unter 4·KH + 4·E + 9·F
const POLYOL_RE = /maltit|glycerin|sorbit|xylit|erythrit|isomalt|lactit|mannit/gi;
// Fisch und Thunfisch (Schalter „No fish“ / „No tuna“, User 22.09.2026): Fisch laut Allergenangabe („Fische und daraus
// hergestellte Erzeugnisse“ = enthalten, Spuren stehen dort nicht) oder laut Name; Thunfisch laut Name, Bezeichnung oder Zutaten
const FISH_ALLERGEN_RE = /\bFisch(e)?\b/i;
const FISH_NAME_RE = /lachs|forelle|thunfisch|seelachs|hering|makrele|kabeljau|sardine|dorsch|scholle|\btuna\b|\bsalmon\b/i;
const TUNA_RE = /thunfisch|\btuna\b|\btonno\b/i;
// Tiefkühl erkennt man am Aufbewahrungshinweis („bei -18 °C“) — Schalter „No frozen food“
const FROZEN_RE = /-\s?18\s?°|tiefgefroren|tiefkühl|gefrierfach/i;

const H = { "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126 Safari/537.36", "Accept-Language": "de-DE", Accept: "text/html" };
const ENT = { nbsp: " ", amp: "&", quot: '"', apos: "'", szlig: "ß", auml: "ä", ouml: "ö", uuml: "ü", Auml: "Ä", Ouml: "Ö", Uuml: "Ü", euro: "€", deg: "°" };
const decode = s => String(s).replace(/&#(\d+);/g, (_, d) => String.fromCharCode(+d)).replace(/&([a-zA-Z]+);/g, (m, n) => (ENT[n] !== undefined ? ENT[n] : m));
const strip = s => decode(String(s).replace(/<[^>]*>/g, " ")).replace(/\s+/g, " ").trim();
const norm = s => String(s).normalize("NFC").replace(/\s+/g, " ").trim();

// robots.txt des Shops: „Crawl-delay: 2“ → mindestens 2 s zwischen zwei Abrufen desselben Hosts (für alle Hosts des Crawls).
// Netzwerkfehler („fetch failed“, abgebrochene Übertragung) bis zu zweimal wiederholen (19.10.2026: ein Abbruch nach 140 Seiten);
// HTTP-Fehler (404 …) nicht — die bleiben ein Problem
const CRAWL_DELAY_MS = 2000, lastHit = new Map();
async function get(url) {
  for (let attempt = 1; ; attempt++) {
    const host = new URL(url).host, wait = (lastHit.get(host) || 0) + CRAWL_DELAY_MS - Date.now();
    if (wait > 0) await new Promise(res => setTimeout(res, wait));
    lastHit.set(host, Date.now());
    let r;
    try {
      r = await fetch(url, { headers: H });
      if (r.ok) return await r.text();
    } catch (e) {
      if (attempt >= 3) throw e;
      await new Promise(res => setTimeout(res, 3000 * attempt));
      continue;
    }
    throw new Error("HTTP " + r.status + " für " + url);
  }
}

// „250,000“ → 250 · „2,5“ → 2.5
const num = (s, what, problems) => {
  const v = String(s).replace(/\./g, "").replace(",", ".").replace(/[^\d.]/g, "");
  const n = Number(v);
  if (!isFinite(n)) { problems.push(what + ": Zahl unlesbar („" + s + "“)"); return null; }
  return n;
};

// Menge laut Produktname: „400 g“ · „2x75 g“ · „250g“ · „0,5 l“
function packSize(name, problems) {
  const m = name.match(/(\d+)\s*x\s*(\d+(?:[.,]\d+)?)\s*(g|kg|ml|l)\b/i) || name.match(/(\d+(?:[.,]\d+)?)\s*(g|kg|ml|l)\b(?!\s*Fett)/i);
  if (!m) { problems.push(name + ": keine Packungsmenge im Namen"); return null; }
  const unit = (m[3] || m[2]).toLowerCase();
  const val = m[3] ? Number(m[1]) * Number(String(m[2]).replace(",", ".")) : Number(String(m[1]).replace(",", "."));
  const g = unit === "kg" || unit === "l" ? val * 1000 : val;
  return U.round(g, 1);
}

const NUTRIENTS = [
  ["kcal", /^Brennwert in kcal$/],
  ["fat", /^Fett in g$/],
  ["sat", /^Fett, davon gesättigte Fettsäuren in g$/],
  ["carbs", /^Kohlenhydrate in g$/],
  ["sugars", /^Kohlenhydrate, davon Zucker in g$/],
  ["fibre", /^Ballaststoffe in g$/],
  ["protein", /^Eiweiß in g$/],
  ["salt", /^Salz in g$/],
];

// Nährwerttabelle einer Herstellerseite (FRoSTA, Krone …): Werte je 100 g, Label für Label gelesen.
// Ein Label ohne Zahl (Krone lässt z.B. Kohlenhydrate/Zucker leer) → null; der Aufrufer behält dann den Shop-Wert
// und dokumentiert das. Dazu Packungsgröße und Zutaten ohne Spuren-Hinweis („Kann Spuren enthalten“ zählt NICHT).
function parseManufacturer(html, url, problems) {
  const txt = html.replace(/<script[\s\S]*?<\/script>/g, " ").replace(/<style[\s\S]*?<\/style>/g, " ").replace(/<[^>]+>/g, " ")
    .replace(/&amp;/g, "&").replace(/&nbsp;/g, " ").replace(/\s+/g, " ");
  const start = txt.search(/Energie[^\d]{0,25}[\d.,]+\s*kJ/);
  if (start < 0) { problems.push(url + ": Nährwerttabelle der Herstellerseite nicht lesbar"); return null; }
  const tab = txt.slice(start, start + 600);
  const grab = re => { const m = tab.match(re); return m ? U.parseNum(m[1], url) : null; };
  const per100 = {
    kcal: grab(/([\d.,]+)\s*kcal/),
    fat: grab(/Fett:?\s+([\d.,]+)\s*g/),
    sat: grab(/gesättigte Fettsäuren:?\s+([\d.,]+)\s*g/),
    carbs: grab(/Kohlenhydrate:?\s+([\d.,]+)\s*g/),
    sugars: grab(/davon Zucker:?\s+([\d.,]+)\s*g/),
    fibre: grab(/Ballaststoffe:?\s+([\d.,]+)\s*g/),
    protein: grab(/(?:Eiwei(?:ß|ss)|Protein):?\s+([\d.,]+)\s*g/),
    salt: grab(/Salz:?\s+([\d.,]+)\s*g/),
  };
  for (const k of ["kcal", "fat", "protein", "salt"]) if (per100[k] == null) problems.push(url + ": Herstellerseite nennt keinen Wert für " + k);
  const name = ((html.match(/<title>([^<]*)<\/title>/) || [])[1] || "").replace(/\s*[|–-]\s*(FRoSTA|Krone).*$/i, "").replace(/&amp;/g, "&").trim();
  const packG = (txt.match(/Packungsgröße[^\d]{0,40}(\d{3,4})\s?g/) || [])[1];
  const zi = txt.search(/Alle Zutaten/), di = txt.search(/Kann Spuren enthalten|Distributor:/);
  const ingredients = zi >= 0 && di > zi ? txt.slice(zi, di).replace(/^Alle Zutaten/, "").trim() : null;
  const traces = (txt.match(/Kann Spuren enthalten von[^.]{0,200}/) || [])[0] || null;
  return { name, per100, packG: packG ? Number(packG) : null, ingredients, traces, url };
}

// „Kann Spuren enthalten …“-Sätze zählen laut Regel nicht als enthalten → vor jedem Schalentier-/Fisch-Test entfernen
const stripTraces = s => String(s || "").replace(/kann (?:folgende )?spuren[^.]*(?:\.|$)/gi, " ");

// eathappy.de: Name (h1), Beschreibung, Gewicht, Grundpreis je kg, Werte je 100 g (inkl. Saucen), Eigenschaften, Allergene, Spuren
function parseEatHappy(html, url, problems) {
  const name = strip((html.match(/<h1[^>]*>([\s\S]*?)<\/h1>/) || [])[1] || "");
  if (!name) { problems.push(url + ": kein Produktname"); return null; }
  const lines = html.replace(/<script[\s\S]*?<\/script>/g, " ").replace(/<style[\s\S]*?<\/style>/g, " ").replace(/<[^>]+>/g, "\n")
    .replace(/&nbsp;/g, " ").replace(/&amp;/g, "&").split("\n").map(x => x.replace(/\s+/g, " ").trim()).filter(Boolean);
  const flat = lines.join(" ");
  const gram = flat.match(/Gewicht:\s*([\d.,]+)\s*g\b/), perKg = flat.match(/Grundpreis:\s*([\d.,]+)\s*€\s*\/\s*kg/);
  if (!gram) problems.push(name + ": kein Gewicht auf eathappy.de");
  if (!perKg) problems.push(name + ": kein Grundpreis auf eathappy.de");
  const nut = parseManufacturer(html, url, problems);
  if (!nut || !gram || !perKg) return null;
  const packG = U.parseNum(gram[1], name + " Gewicht"), pricePerKg = U.parseNum(perKg[1], name + " Grundpreis");
  const pi = lines.indexOf("PRODUKTINFORMATIONEN");
  return {
    name, url, packG, pricePerKg, price: U.round(pricePerKg * packG / 1000, 2), per100: nut.per100,
    description: pi >= 0 ? lines.slice(pi + 1).join(" ").split(/\s*Gewicht:/)[0].trim() : null,
    properties: (flat.match(/Eigenschaften:\s*(.*?)\s*Allergene und Zusatzstoffe:/) || [])[1] || null,
    allergens: (flat.match(/Allergene und Zusatzstoffe:\s*(.*?)\s*Spurenhinweise:/) || [])[1] || null,
    traces: (flat.match(/Kann Spuren enthalten von:\s*(.*?)\s*(?:Zu beachten:|$)/) || [])[1] || null,
  };
}

// edeka.de/sortiment/<GTIN>: schema.org-Product (Name, Marke, GTIN, Werte je 100 g), „Inhalt: 300 g“, Zutaten, Allergene (ohne Spuren)
function parseEdekaDe(html, url, problems) {
  const prod = [...html.matchAll(/<script[^>]*ld\+json[^>]*>([\s\S]*?)<\/script>/g)]
    .map(m => { try { return JSON.parse(m[1]); } catch (e) { return null; } }).find(o => o && o["@type"] === "Product");
  if (!prod) { problems.push(url + ": kein Product-Datensatz (schema.org)"); return null; }
  const P = Object.fromEntries((prod.additionalProperty || []).map(p => [p.propertyID, p.value]));
  const IDS = { kcal: ["energy-kcal-per-100g"], fat: ["fat-per-100g"], sat: ["saturated-fat-per-100g"], carbs: ["carbohydrates-per-100g"],
    sugars: ["sugars-per-100g"], fibre: ["fibre-per-100g", "fiber-per-100g"], protein: ["protein-per-100g"], salt: ["salt-per-100g"] };
  const per100 = {};
  let fibreDeclared = true;
  for (const [k, ids] of Object.entries(IDS)) {
    const id = ids.find(i => P[i] != null);
    if (id == null) {
      if (k === "fibre") { per100.fibre = 0; fibreDeclared = false; continue; }
      problems.push(url + ": " + k + " fehlt"); per100[k] = 0; continue;
    }
    per100[k] = U.round(Number(P[id]), 2);
  }
  const text = html.replace(/<script[\s\S]*?<\/script>/g, " ").replace(/<[^>]+>/g, " ").replace(/&nbsp;/g, " ").replace(/&amp;/g, "&").replace(/\s+/g, " ");
  const inhalt = text.match(/Inhalt:\s*([\d.,]+)\s*(g|kg)\b/);
  if (!inhalt) { problems.push(url + ": kein „Inhalt“"); return null; }
  const packG = U.parseNum(inhalt[1], url + " Inhalt") * (inhalt[2] === "kg" ? 1000 : 1);
  const brand = (prod.brand && prod.brand.name) || null;
  const zi = text.indexOf("Zutaten:");
  const ingredients = zi >= 0 ? text.slice(zi + 8).split(/\s+Allergene\s+/)[0].trim() : null;
  const allergens = (text.slice(zi >= 0 ? zi : 0).match(/\sAllergene\s+(.*?)\s+(?:Kann folgende Spuren enthalten|$)/) || [])[1] || null;
  return { name: [brand, prod.name, packG + " g"].filter(Boolean).join(" "), brand, gtin: prod.gtin13 || null, url, packG, per100, fibreDeclared, ingredients, allergens };
}

// shop.rapunzel.de (Shopware, User 17.11.2026): schema.org-Product (Name, Marke, GTIN, Angebote), „<Preis> € /St. … Inhalt: 400 g …
// Abtropfgewicht: 0,25 Kilogramm“ direkt vor „Artikel-Nr.: <sku>“ (weiter unten stehen dieselben Angaben der anderen Sorten — die zählen
// nicht), die Nährwerttabelle „Nährwerte Unzubereitet pro 100 g“, „Zutaten …“ und die Allergenliste: jedes der 14 Hauptallergene mit
// „enthalten“ oder „nicht enthalten“ → nur die enthaltenen zählen (sonst schlüge „Krebstiere … nicht enthalten“ beim Schalentier-Test an)
function parseRapunzel(html, url, problems) {
  const prod = [...html.matchAll(/<script[^>]*ld\+json[^>]*>([\s\S]*?)<\/script>/g)]
    .map(m => { try { return JSON.parse(m[1]); } catch (e) { return null; } }).flat().find(o => o && o["@type"] === "Product");
  if (!prod) { problems.push(url + ": kein Product-Datensatz (schema.org)"); return null; }
  const txt = decode(html.replace(/<script[\s\S]*?<\/script>/g, " ").replace(/<style[\s\S]*?<\/style>/g, " ").replace(/<[^>]+>/g, " ")
    .replace(/&#x([0-9a-f]+);/gi, (_, x) => String.fromCharCode(parseInt(x, 16)))).replace(/\s+/g, " ");
  const sku = String(prod.sku || "");
  const ai = sku ? txt.indexOf("Artikel-Nr.: " + sku) : -1;
  if (ai < 0) { problems.push(url + ": „Artikel-Nr.: " + sku + "“ nicht gefunden"); return null; }
  const head = txt.slice(Math.max(0, ai - 400), ai);
  const pm = [...head.matchAll(/([\d.,]+)\s*€\s*\/St\./g)].pop(), im = [...head.matchAll(/Inhalt:\s*([\d.,]+)\s*(g|kg)\b/g)].pop();
  const dm = [...head.matchAll(/Abtropfgewicht:\s*([\d.,]+)\s*(Kilogramm|Gramm|kg|g)\b/g)].pop();
  if (!pm || !im) { problems.push(url + ": Einzelpreis oder Inhalt nicht lesbar"); return null; }
  const price = U.round(U.parseNum(pm[1], url + " Preis"), 2);
  const offers = [].concat(prod.offers || []).flatMap(o => o.offers ? o.offers : [o]).map(o => Number(o.price)).filter(p => p > 0);
  if (!offers.some(p => Math.abs(p - price) < 0.005)) problems.push(url + ": Einzelpreis " + price + " € steht nicht in den Angeboten der Seite (" + offers.join(", ") + ")");
  const packG = U.parseNum(im[1], url + " Inhalt") * (im[2] === "kg" ? 1000 : 1);
  const drainedG = dm ? U.round(U.parseNum(dm[1], url + " Abtropfgewicht") * (/^(Kilogramm|kg)$/.test(dm[2]) ? 1000 : 1), 1) : null;
  // Nährwerttabelle: bevorzugt „Nährwerte Unzubereitet pro 100 g“, sonst die erste „pro 100 g“-Tabelle
  const ni = txt.search(/Nährwerte Unzubereitet pro 100 g/) >= 0 ? txt.search(/Nährwerte Unzubereitet pro 100 g/) : txt.search(/Nährwerte pro 100 g/);
  if (ni < 0) { problems.push(url + ": Nährwerttabelle nicht gefunden"); return null; }
  const tab = txt.slice(ni, ni + 400);
  const grab = (re, k) => { const m = tab.match(re); if (!m) { problems.push(url + ": Nährwert " + k + " fehlt"); return null; } return U.parseNum(m[1], url + " " + k); };
  const per100 = {
    kcal: grab(/Brennwert kcal\s+([\d.,]+)\s*kcal/, "kcal"), fat: grab(/\bFett\s+([\d.,]+)\s*g/, "Fett"),
    sat: grab(/gesättigte Fettsäuren\s+([\d.,]+)\s*g/, "gesättigte Fettsäuren"), carbs: grab(/Kohlenhydrate\s+([\d.,]+)\s*g/, "Kohlenhydrate"),
    sugars: grab(/davon Zucker\s+([\d.,]+)\s*g/, "Zucker"), fibre: (tab.match(/Ballaststoffe\s+([\d.,]+)\s*g/) || [])[1],
    protein: grab(/Eiweiß\s+([\d.,]+)\s*g/, "Eiweiß"), salt: grab(/Salz\s+([\d.,]+)\s*g/, "Salz"),
  };
  const fibreDeclared = per100.fibre != null;
  per100.fibre = fibreDeclared ? U.parseNum(per100.fibre, url + " Ballaststoffe") : 0;
  const ingredients = (txt.match(/Zutaten\s+(.+?)\s+\*aus kontrolliert/) || txt.match(/Zutaten\s+(.+?)\s+Allgemein\b/) || [])[1] || null;
  if (!ingredients) problems.push(url + ": keine Zutaten");
  // Allergene: „<Allergen> oder <Allergen>erzeugnisse [nicht] enthalten“ bis „Nährwertangaben herunterladen“
  const ae = txt.indexOf("Allergene Eier"), az = ae >= 0 ? txt.indexOf("Nährwertangaben herunterladen", ae) : -1;
  const seg = ae >= 0 && az > ae ? txt.slice(ae + "Allergene ".length, az) : "";
  const entries = [...seg.matchAll(/(.+?)\s+(nicht enthalten|enthalten)(?=\s|$)/g)].map(m => ({ name: m[1].trim(), contained: m[2] === "enthalten" }));
  if (entries.length < 14 || !entries.some(e => /^Krebstiere/.test(e.name)) || !entries.some(e => /^Weichtiere/.test(e.name)))
    problems.push(url + ": Allergenliste unvollständig (" + entries.length + " Einträge) — Krebs- und Weichtiere müssen dabei sein");
  const contained = entries.filter(e => e.contained).map(e => e.name);
  const storage = (String(prod.description || "").match(/Lagerhinweis\s*([^\n]*?)\s*(?:Lebensmittelrechtliche|$)/) || [])[1] || null;
  const legal = (String(prod.description || "").match(/Lebensmittelrechtliche Verkehrsbezeichnung\s*(.+)$/) || [])[1] || null;
  return { name: decode(prod.name || ""), brand: (prod.brand && prod.brand.name) || null, gtin: prod.gtin13 || null, sku, url, price, offers, packG, drainedG,
    per100, fibreDeclared, ingredients, allergens: contained.length ? contained.join(", ") : null,
    allergenInfo: entries.length ? (contained.length ? "enthalten: " + contained.join(", ") : "alle " + entries.length + " Hauptallergene laut Herstellerseite nicht enthalten") : null,
    storage: storage && decode(storage), legal: legal && decode(legal).trim() };
}

function parsePage(html, url, problems) {
  const title = strip((html.match(/<title>([\s\S]*?)<\/title>/) || [])[1] || "");
  const name = norm(title.replace(/^EDEKA\s*\|\s*/, "").replace(/\s*\|\s*online kaufen.*$/, ""));
  if (!name) { problems.push(url + ": kein Produktname"); return null; }
  const where = name;

  const attrs = {};
  const re = /<dt[^>]*>([\s\S]*?)<\/dt>\s*<dd[^>]*>([\s\S]*?)<\/dd>/g;
  let m;
  while ((m = re.exec(html))) attrs[norm(strip(m[1]))] = norm(strip(m[2]));

  const info = {};
  const li = /<span class="listTitle">([\s\S]*?)<\/span>([\s\S]*?)<\/li>/g;
  while ((m = li.exec(html))) { const k = norm(strip(m[1])).replace(/:$/, ""); if (!info[k]) info[k] = norm(strip(m[2])); }

  const basis = attrs["Nährwertinformationen"] || "";
  // Unverarbeitetes Obst/Gemüse braucht keine Nährwertkennzeichnung → die Seite nennt keine Werte. Kein Abbruch, aber nicht im Tracker
  const noData = basis ? null : "die Produktseite nennt keine Nährwerte (unverarbeitetes Gemüse ist von der Kennzeichnungspflicht ausgenommen)";
  if (basis && !/je\s*100\s*(g|ml)/i.test(basis)) problems.push(where + ": Bezugsgröße ist nicht „je 100 g“ („" + basis + "“)");

  const per100 = {}, missing = [];
  for (const [key, rx] of NUTRIENTS) {
    const k = Object.keys(attrs).find(x => rx.test(x));
    if (k === undefined) { missing.push(key); per100[key] = 0; continue; }
    const v = num(attrs[k], where + " " + k, problems);
    per100[key] = v == null ? 0 : v;
  }
  if (!noData && missing.some(k => k !== "fibre")) problems.push(where + ": Nährwerte fehlen (" + missing.join(", ") + ")");
  if (!noData && missing.includes("fibre") && !NO_FIBRE_OK) problems.push(where + ": keine Ballaststoffe angegeben");
  // Polyole („davon mehrwertige Alkohole“, freiwillige Angabe — z.B. Proteinriegel mit Maltit und Glycerin): nur für die Plausibilitätsprüfung
  // (LMIV: 2,4 statt 4 kcal/g), im Tracker zählen sie wie auf der Packung zu den Kohlenhydraten
  const polK = Object.keys(attrs).find(x => /^Kohlenhydrate, davon mehrwertige Alkohole in g$/.test(x));
  const polyols = polK === undefined ? null : num(attrs[polK], where + " " + polK, problems);

  const priceRaw = (html.match(/itemprop="price"[^>]*>\s*([\d.,]+)/) || [])[1];
  const price = priceRaw == null ? null : U.round(Number(String(priceRaw).replace(",", ".")), 2);
  const unavailable = /temporär nicht verfügbar/i.test(html);
  if ((price == null || !(price > 0)) && !unavailable) problems.push(where + ": kein Preis");
  const sku = (html.match(/itemprop="sku"[^>]*content="([^"]+)"/) || [])[1] || null;

  // Abtropfgewicht (Konserven): „Abtropfgewicht: 250,000“ + „Abtropfgewicht Mengeneinheit: g“
  let drained = null;
  if (info["Abtropfgewicht"]) {
    const unit = (info["Abtropfgewicht Mengeneinheit"] || "g").toLowerCase();
    const v = num(info["Abtropfgewicht"], where + " Abtropfgewicht", problems);
    if (v != null) drained = U.round(unit === "kg" ? v * 1000 : v, 1);
  }
  return {
    name, url, sku, price, per100, basis, noData,
    packG: packSize(name, problems), drainedG: drained, unavailable,
    fibreDeclared: !missing.includes("fibre"),
    polyols,
    allergens: info["Allergene"] || null,
    ingredients: info["Zutatenverzeichnis"] || null,
    legal: info["Rechtliche Bezeichnung"] || null,
    storage: info["Aufbewahrungshinweis"] || null,
    company: info["Anschrift des Unternehmens"] || null,
  };
}

async function main() {
  const problems = [], anomalies = [], infos = [], noFibre = [], coriander = [], shellfish = [], frozen = [], noData = [];
  const manufacturerDiffs = [], fish = [], tuna = [], unavailable = [], waiting = [];
  let PREV = null; try { PREV = U.readJSON(OUT); } catch (e) {}   // voriger Lauf: letzter bekannter Preis für gerade nicht verfügbare Produkte
  const items = [], seen = new Set();
  const fetchedAt = new Date().toISOString();

  for (const [cat, p] of PRODUCTS) {
    if (!CATS.some(c => c.id === cat)) { problems.push("Unbekannte Kategorie „" + cat + "“ (" + p + ")"); continue; }
    const url = SHOP + p;
    if (seen.has(url)) { infos.push("Doppelt in der Liste, einmal übernommen: " + p); continue; }
    seen.add(url);
    let html;
    try { html = await get(url); } catch (e) { problems.push(p + ": " + e.message); continue; }
    // Produktseite gibt es nicht mehr: der Shop leitet auf die Startseite um (26.10.2026: Alnatura Bio Kichererbsenwaffeln, seit 20.10.2026
    // nicht verfügbar, auch nicht mehr in ihrer Kategorie-Liste). Nicht still streichen — im Markt gibt es das Produkt vielleicht weiter —,
    // sondern wie eine gerade nicht verfügbare Seite ohne Preis und Werte behandeln: letzter Stand aus dem vorigen Lauf, markiert als
    // „nicht mehr im Onlineshop“ (gone = Datum der ersten Umleitung) und in _meta.unavailable genannt → dem User melden
    const isStart = /<title>\s*(?:EDEKA\s*\|\s*)?Startseite\b/i.test(html);   // Titel „EDEKA | Startseite | EDEKA Abholservice“
    const prevGone = isStart ? PREV && (PREV.items || []).find(x => x.url === url) : null;
    if (isStart && !(prevGone && prevGone.price > 0)) { problems.push(p + ": die Produktseite gibt es nicht mehr (Umleitung auf die Startseite) und kein früherer Stand ist bekannt"); continue; }
    const d = prevGone
      ? { name: prevGone.name, url, sku: null, price: null, per100: Object.fromEntries(U.KEYS.map(k => [k, 0])), basis: prevGone.basis, noData: "die Produktseite gibt es nicht mehr",
          packG: prevGone.packG, drainedG: null, unavailable: true, fibreDeclared: false, allergens: null, ingredients: null, legal: null, storage: null, company: null,
          gone: prevGone.gone || fetchedAt.slice(0, 10) }
      : parsePage(html, url, problems);
    if (!d) continue;
    // Umbenennung im Shop: die id bleibt beim ursprünglichen Namen (RENAMED); eine nicht eingetragene Umbenennung bricht ab
    if (RENAMED[d.name]) { d.formerName = RENAMED[d.name]; d.idName = RENAMED[d.name]; }
    const prevAtUrl = PREV && (PREV.items || []).find(x => x.url === url);
    if (prevAtUrl && (prevAtUrl.idName || prevAtUrl.name) !== (d.idName || d.name))
      problems.push("Im Shop umbenannt: „" + prevAtUrl.name + "“ heißt jetzt „" + d.name + "“ → in RENAMED eintragen (id bleibt) und FALLBACK/MANUFACTURER-Schlüssel anpassen");
    // „Der Artikel ist temporär nicht verfügbar“: die Seite nennt keinen Preis → letzter bekannter Preis, sichtbar markiert
    // Solange ein Artikel nicht verfügbar ist, blendet der Shop auch die Nährwerttabelle aus (22.09.2026, Karottenstifte)
    // → Preis UND Werte aus dem vorigen Lauf übernehmen; beides steht in _meta.unavailable
    if (d.unavailable && d.price == null) {
      const old = prevAtUrl || (PREV && (PREV.items || []).find(x => x.name === d.name));
      if (old && old.price > 0) {
        d.price = old.price;
        // Mit Preis und Nährwerttabelle fehlen auf der Seite auch Abtropfgewicht, Aufbewahrungshinweis (Tiefkühl), Allergene, Zutaten und
        // Bezeichnung (13.10.2026: Kidneybohnen ohne Abtropfgewicht → 400 statt 255 g, FRoSTA Nasi/Bami Goreng ohne Tiefkühl-Hinweis)
        // → alles, was die Seite gerade nicht nennt, aus dem vorigen Lauf
        for (const f of ["drainedG", "storage", "allergens", "ingredients", "legal", "company", "sku"]) if (d[f] == null && old[f] != null) d[f] = old[f];
        d.priceNote = d.gone ? "no longer listed in the online shop (since " + d.gone + ") — last known price"
          : "temporarily not available in the online shop (" + fetchedAt.slice(0, 10) + ") — last known price";
        let what = "Preis " + old.price.toFixed(2) + " €";
        if (d.noData && old.per100 && !old.noData && U.KEYS.some(k => old.per100[k] > 0)) {
          d.per100 = { ...old.per100 };
          d.noData = null;
          d.fibreDeclared = !!old.fibreDeclared;
          if (old.valuesFrom) d.valuesFrom = old.valuesFrom;
          // Referenzwerte (FALLBACK) mit Lücken: der Vermerk kommt mit (10.12.2026: sonst fehlten die Mini-Pflaumentomaten in _meta.referenceGaps)
          const fbGaps = FALLBACK[d.name] && FALLBACK[d.name].gaps;
          if (fbGaps || old.refGaps) d.refGaps = fbGaps || old.refGaps;
          // die Bezugsgröße („je 100 g (unzubereitet)“) steht in der ausgeblendeten Nährwerttabelle → kommt mit den Werten (29.10.2026)
          if (old.basis) d.basis = old.basis;
          if (old.polyols != null) d.polyols = old.polyols;
          // Stand der Werte: vom Produkt selbst (valuesAsOf), sonst aus dem Hinweis des vorigen Laufs, sonst dessen Abrufdatum
          const prevNote = ((PREV._meta && PREV._meta.unavailable) || []).find(x => x.indexOf(d.name + " — ") === 0) || "";
          d.valuesAsOf = old.valuesAsOf || (prevNote.match(/Nährwerte \((\d{4}-\d{2}-\d{2})\)/) || [])[1] || (PREV._meta.fetchedAt || "").slice(0, 10) || "voriger Lauf";
          what += " und Nährwerte (" + d.valuesAsOf + ")";
        }
        unavailable.push(d.name + " — " + (d.gone ? "nicht mehr im Onlineshop (die Produktseite leitet seit " + d.gone + " auf die Startseite um); " : "") + "letzter bekannter " + what);
      } else if (WAITING.has(p)) {
        waiting.push(d.name + " — gerade nicht verfügbar (" + fetchedAt.slice(0, 10) + "), noch nie mit Werten gelesen → kommt in den Tracker, sobald der Shop Preis und Nährwerte zeigt");
        continue;
      } else problems.push(d.name + ": temporär nicht verfügbar und kein früherer Preis bekannt (neues Produkt → in WAITING eintragen)");
    } else d.unavailable = false;
    if (WAITING.has(p) && !d.unavailable) infos.push("Aus WAITING jetzt mit Werten im Tracker: " + d.name + " → Eintrag in WAITING streichen");
    if (items.some(x => x.name === d.name)) { infos.push("Produkt doppelt (gleicher Name), einmal übernommen: " + d.name); continue; }

    d.cat = cat;
    d.brand = BRANDS.filter(b => d.name.toLowerCase().startsWith(b.toLowerCase())).sort((a, b) => b.length - a.length)[0] || null;
    if (!d.brand) problems.push(d.name + ": Marke nicht erkannt (BRANDS ergänzen)");

    // Menge im Tracker (User 19.09.2026: IMMER die ganze Packung): Abtropfgewicht der Konserve, sonst die Packungsmenge laut Name
    d.portionG = d.drainedG != null ? d.drainedG : d.packG;
    d.portionNote = d.drainedG != null ? "Abtropfgewicht laut Produktseite (ganze Dose)" : "ganze Packung laut Produktname";
    if (!d.noData && !(d.portionG > 0)) problems.push(d.name + ": keine Menge bestimmbar");

    // Keine Werte auf der Seite → Referenzwerte laut FALLBACK (Quelle wird am Produkt vermerkt)
    if (d.noData && FALLBACK[d.name]) {
      const fb = FALLBACK[d.name];
      let per = fb.per100;
      if (fb.like) {
        const src = items.find(x => x.name === fb.like);
        if (!src) { problems.push(d.name + ": Referenzprodukt „" + fb.like + "“ steht nicht (davor) in PRODUCTS"); }
        else if (src.noData || !U.KEYS.some(k => src.per100[k] > 0)) { problems.push(d.name + ": Referenzprodukt „" + fb.like + "“ hat keine Nährwerte"); per = null; }
        else per = src.per100;
      }
      if (per) {
        d.per100 = { ...per };
        d.valuesFrom = fb.from;
        d.noData = null;
        d.fibreDeclared = true;
        if (fb.gaps) d.refGaps = fb.gaps;
      }
    }
    // Nährwerte von der Herstellerseite (User 20.09.2026): Shop-Werte werden ersetzt, Abweichungen dokumentiert
    if (MANUFACTURER[d.name]) {
      let mh = null;
      try { mh = await get(MANUFACTURER[d.name]); } catch (e) { problems.push(d.name + " (Herstellerseite): " + e.message); }
      const mp = mh && parseManufacturer(mh, MANUFACTURER[d.name], problems);
      if (mp) {
        // Fehlt auf der Herstellerseite ein Wert (Krone lässt Kohlenhydrate/Zucker leer), bleibt der Shop-Wert — dokumentiert
        const gaps = U.KEYS.filter(k => mp.per100[k] == null && k !== "fibre");
        const per = Object.fromEntries(U.KEYS.map(k => [k, mp.per100[k] == null ? (d.per100[k] || 0) : mp.per100[k]]));
        const diff = U.KEYS.filter(k => mp.per100[k] != null && Math.abs((d.per100[k] || 0) - mp.per100[k]) > 0.05)
          .map(k => k + " Shop " + (d.per100[k] || 0) + " ≠ Hersteller " + mp.per100[k]);
        if (diff.length || gaps.length) manufacturerDiffs.push({ name: d.name, diffs: diff,
          gaps: gaps.map(k => k + ": Herstellerseite ohne Wert → Shop-Wert " + (d.per100[k] || 0)),
          note: "der Tracker rechnet mit den Werten der Herstellerseite" });
        if (mp.packG != null && d.packG != null && Math.abs(mp.packG - d.packG) > 1) problems.push(d.name + ": Packung Shop " + d.packG + " g ≠ Hersteller " + mp.packG + " g");
        d.per100 = per;
        d.fibreDeclared = mp.per100.fibre != null || d.fibreDeclared;
        d.valuesFrom = "offizielle Herstellerseite " + MANUFACTURER[d.name];
        d.manufacturerUrl = MANUFACTURER[d.name];
        if (mp.ingredients) d.ingredients = mp.ingredients;   // vollständige Zutatenliste des Herstellers (ohne „Kann Spuren enthalten“)
        if (mp.traces) d.traces = mp.traces;                  // nur Info: Spuren zählen laut Regel nicht als enthalten
      }
    }
    if (d.noData) noData.push(d.name + " (" + (CATS.find(c => c.id === cat) || {}).name + ", " + (d.price == null ? "?" : d.price.toFixed(2)) + " €) — " + d.noData);
    if (!d.noData && !d.fibreDeclared) noFibre.push(d.name);
    let text = stripTraces(d.name + " " + (d.legal || "") + " " + (d.ingredients || ""));
    for (const re of SHELLFISH_SAFE) text = text.replace(re, " ");
    if (SHELLFISH_RE.test(text) || SHELLFISH_ALLERGEN_RE.test(stripTraces(d.allergens || ""))) { d.shellfish = true; shellfish.push(d.name); }
    if (HERB_RE.test(text)) { d.herbs = (text.match(HERB_RE) || [])[0]; coriander.push(d.name + " (" + d.herbs + ")"); }
    if (FROZEN_RE.test(d.storage || "")) { d.frozen = true; frozen.push(d.name); }
    if (FISH_ALLERGEN_RE.test(d.allergens || "") || FISH_NAME_RE.test(d.name)) { d.fish = true; fish.push(d.name); }
    if (TUNA_RE.test(d.name + " " + (d.legal || "") + " " + (d.ingredients || ""))) { d.tuna = true; tuna.push(d.name); }

    if (!d.noData) {
      const issues = U.checkItem({ ...d.per100, fibre: d.per100.fibre || 0, polyols: d.polyols || 0 });
      if (issues.length) {
        // kcal zu niedrig, Polyole laut Zutaten, aber ohne Mengenangabe → erklärt, nicht korrigiert (die Werte bleiben die der Packung)
        const pol = [...new Set(((d.ingredients || "").match(POLYOL_RE) || []).map(s => s.toLowerCase()))];
        const low = d.per100.kcal < 4 * d.per100.carbs + 4 * d.per100.protein + 9 * d.per100.fat;
        anomalies.push(pol.length && d.polyols == null && low && issues.every(i => /^kcal /.test(i))
          ? { name: d.name, issues, note: "enthält laut Zutaten Polyole (" + pol.join(", ") + "), die laut LMIV nur 2,4 kcal/g zählen (Erythrit 0 kcal/g); die Seite nennt ihre Menge („davon mehrwertige Alkohole“) nicht → weniger kcal als 4·KH + 4·E + 9·F, Werte unverändert übernommen" }
          : { name: d.name, issues });
      }
    }
    items.push(d);
    process.stdout.write(".");
  }

  // Kuratierte Namen müssen ein Produkt treffen — sonst hat der Shop umbenannt und das Produkt verlöre still seine Referenz- bzw. Herstellerwerte
  for (const k of [...Object.keys(FALLBACK), ...Object.keys(MANUFACTURER)]) if (!items.some(x => x.name === k)) problems.push("Kuratierter Produktname ohne Produkt: „" + k + "“ (im Shop umbenannt? → FALLBACK/MANUFACTURER anpassen)");
  for (const k of Object.keys(RENAMED)) if (!items.some(x => x.name === k)) problems.push("RENAMED: „" + k + "“ heißt im Shop nicht (mehr) so → Schlüssel anpassen");
  for (const w of WAITING) if (!PRODUCTS.some(([, p]) => p === w)) problems.push("WAITING: " + w + " steht nicht in PRODUCTS");

  // Gerichte, die dieser Markt nicht führt: alles von der Herstellerseite, Preis als Annahme markiert (User 20.09.2026)
  for (const p of MANUFACTURER_ONLY) {
    if (!CATS.some(c => c.id === p.cat)) { problems.push("Unbekannte Kategorie „" + p.cat + "“ (" + p.name + ")"); continue; }
    let mh = null;
    try { mh = await get(p.url); } catch (e) { problems.push(p.name + ": " + e.message); continue; }
    const mp = parseManufacturer(mh, p.url, problems);
    if (!mp) continue;
    const packG = packSize(p.name, problems);
    if (mp.packG != null && packG != null && Math.abs(mp.packG - packG) > 1) problems.push(p.name + ": Packung laut Name " + packG + " g ≠ Herstellerseite " + mp.packG + " g");
    const d = { name: p.name, url: p.url, sku: null, price: p.price, per100: mp.per100, basis: "je 100 g Packungsinhalt (Herstellerseite)",
      noData: null, packG, drainedG: null, portionG: packG, portionNote: "ganze Packung laut Herstellerseite",
      fibreDeclared: true, allergens: null, ingredients: mp.ingredients, traces: mp.traces, legal: null, storage: null, company: null,
      cat: p.cat, brand: p.brand, frozen: !!p.frozen, valuesFrom: "offizielle Herstellerseite " + p.url, manufacturerUrl: p.url,
      priceNote: p.priceNote, notInStore: true };
    if (!d.brand) problems.push(d.name + ": Marke fehlt");
    if (!(d.portionG > 0)) problems.push(d.name + ": keine Menge bestimmbar");
    let text2 = d.name + " " + (d.ingredients || "");
    for (const re of SHELLFISH_SAFE) text2 = text2.replace(re, " ");
    if (SHELLFISH_RE.test(text2)) { d.shellfish = true; shellfish.push(d.name); }
    if (HERB_RE.test(text2)) { d.herbs = (text2.match(HERB_RE) || [])[0]; coriander.push(d.name + " (" + d.herbs + ")"); }
    if (d.frozen) frozen.push(d.name);
    const issues2 = U.checkItem({ ...d.per100, fibre: d.per100.fibre || 0 });
    if (issues2.length) anomalies.push({ name: d.name, issues: issues2 });
    items.push(d);
    process.stdout.write(".");
  }

  // Weitere Quellen ohne Graf-Shopseite (User 24.09.2026): Eat Happy (Theke im Markt) und EDEKA-Sortiment von edeka.de.
  // Dieselben Prüfungen wie bei den Shop-Produkten; „Kann Spuren enthalten“ zählt nicht (stripTraces)
  const addExtra = d => {
    for (const k of U.KEYS) if (k !== "fibre" && d.per100[k] == null) problems.push(d.name + ": " + k + " fehlt");
    let text = stripTraces(d.name + " " + (d.description || "") + " " + (d.ingredients || ""));
    for (const re of SHELLFISH_SAFE) text = text.replace(re, " ");
    if (SHELLFISH_RE.test(text) || SHELLFISH_ALLERGEN_RE.test(stripTraces(d.allergens || ""))) { d.shellfish = true; shellfish.push(d.name); }
    if (HERB_RE.test(text)) { d.herbs = (text.match(HERB_RE) || [])[0]; coriander.push(d.name + " (" + d.herbs + ")"); }
    if (FISH_ALLERGEN_RE.test(stripTraces(d.allergens || "")) || FISH_NAME_RE.test(d.name)) { d.fish = true; fish.push(d.name); }
    if (TUNA_RE.test(text)) { d.tuna = true; tuna.push(d.name); }
    if (!d.fibreDeclared) noFibre.push(d.name);
    const issues = U.checkItem({ ...d.per100, fibre: d.per100.fibre || 0 });
    if (issues.length) anomalies.push({ name: d.name, issues });
    if (items.some(x => x.name === d.name)) { problems.push(d.name + ": doppelt"); return; }
    items.push(d);
    process.stdout.write(".");
  };
  for (const e of EAT_HAPPY) {
    if (!CATS.some(c => c.id === e.cat)) { problems.push("Unbekannte Kategorie „" + e.cat + "“ (" + e.url + ")"); continue; }
    let html;
    try { html = await get(e.url); } catch (err) { problems.push(e.url + ": " + err.message); continue; }
    const p = parseEatHappy(html, e.url, problems);
    if (!p) continue;
    const fibreDeclared = p.per100.fibre != null;
    addExtra({ name: "Eat Happy " + p.name, url: e.url, sku: null, price: p.price, pricePerKg: p.pricePerKg,
      per100: { ...p.per100, fibre: fibreDeclared ? p.per100.fibre : 0 }, basis: "je 100 g laut eathappy.de (ganzer Boxinhalt inkl. Saucen)",
      noData: null, packG: p.packG, drainedG: null, portionG: p.packG, portionNote: "Standardgewicht laut eathappy.de — schwankt täglich",
      fibreDeclared, description: p.description, properties: p.properties, allergens: p.allergens, traces: p.traces,
      ingredients: null, legal: null, storage: "bei max. 7 °C (eathappy.de)", cat: e.cat, brand: "Eat Happy",
      valuesFrom: "offizielle Herstellerseite " + e.url, manufacturerUrl: e.url, eathappy: true, variable: true });
  }
  for (const e of EDEKA_DE) {
    if (!CATS.some(c => c.id === e.cat)) { problems.push("Unbekannte Kategorie „" + e.cat + "“ (" + e.gtin + ")"); continue; }
    const url = "https://www.edeka.de/sortiment/" + e.gtin + "/";
    let html;
    try { html = await get(url); } catch (err) { problems.push(url + ": " + err.message); continue; }
    const p = parseEdekaDe(html, url, problems);
    if (!p) continue;
    addExtra({ name: p.name, url, sku: p.gtin, price: null, priceNote: "not in the EDEKA Graf online shop — no price online (enter it via Label correction)",
      per100: p.per100, basis: "je 100 g laut edeka.de (schema.org-Produktdaten)", noData: null, packG: p.packG, drainedG: null,
      portionG: p.packG, portionNote: "ganze Packung laut edeka.de", fibreDeclared: p.fibreDeclared, allergens: p.allergens,
      ingredients: p.ingredients, legal: null, storage: null, cat: e.cat, brand: p.brand,
      valuesFrom: "offizielle Produktseite " + url, manufacturerUrl: url, noOnlinePrice: true });
  }
  for (const e of OFFLINE) {
    if (!CATS.some(c => c.id === e.cat)) { problems.push("Unbekannte Kategorie „" + e.cat + "“ (" + e.name + ")"); continue; }
    addExtra({ name: e.name, url: null, sku: null, price: null, priceNote: "not in the EDEKA Graf online shop — no price online (enter it via Label correction)",
      per100: { ...e.per100 }, basis: "Referenzwerte je 100 g — " + e.from, noData: null, packG: e.packG, drainedG: null,
      portionG: e.packG, portionNote: "Packungsgröße laut User", fibreDeclared: true, allergens: null, ingredients: null, legal: null, storage: null,
      cat: e.cat, brand: null, valuesFrom: e.from, noOnlinePrice: true, offline: true });
  }
  // Im Laden, aber nicht im Onlineshop (User 17.11.2026): alles von der Herstellerseite, Abtropfgewicht wie bei allen Konserven,
  // Preis des Herstellers als gekennzeichnete Annahme, Hinweis „may not be available“ (storeOnly)
  for (const e of STORE_ONLY) {
    if (!CATS.some(c => c.id === e.cat)) { problems.push("Unbekannte Kategorie „" + e.cat + "“ (" + e.name + ")"); continue; }
    let html;
    try { html = await get(e.url); } catch (err) { problems.push(e.url + ": " + err.message); continue; }
    const p = parseRapunzel(html, e.url, problems);
    if (!p) continue;
    if (p.name !== e.page) problems.push(e.name + ": die Herstellerseite heißt jetzt „" + p.name + "“ statt „" + e.page + "“ → Link prüfen");
    if (p.brand !== e.brand) problems.push(e.name + ": Marke laut Herstellerseite „" + p.brand + "“");
    const packG = packSize(e.name, problems);
    if (packG != null && Math.abs(p.packG - packG) > 1) problems.push(e.name + ": Inhalt laut Name " + packG + " g ≠ Herstellerseite " + p.packG + " g");
    if (p.drainedG == null) problems.push(e.name + ": Herstellerseite nennt kein Abtropfgewicht");
    addExtra({ name: e.name, url: e.url, sku: p.gtin, price: p.price,
      priceNote: "not in the EDEKA Graf online shop — price assumed: " + p.price.toFixed(2).replace(".", ",") + " € in " + e.brand + "'s own shop",
      per100: p.per100, basis: "je 100 g (unzubereitet) laut Herstellerseite", noData: null, packG: p.packG, drainedG: p.drainedG,
      portionG: p.drainedG, portionNote: "Abtropfgewicht laut Herstellerseite (ganze Dose)", fibreDeclared: p.fibreDeclared,
      allergens: p.allergens, allergenInfo: p.allergenInfo, ingredients: p.ingredients, legal: p.legal, storage: p.storage, company: null,
      cat: e.cat, brand: e.brand, valuesFrom: "offizielle Herstellerseite " + e.url, manufacturerUrl: e.url, articleNo: p.sku,
      storeOnly: true, seenInStore: e.seen, seenNote: e.seenNote || null });
  }
  console.log("");

  // Proteinqualität der veganen Produkte (User 10.12.2026): jede Basis recherchiert, Zutaten müssen sie weiter nennen
  const veganProducts = {};
  for (const d of items.filter(x => x.cat === "vegan")) {
    const p = d.url ? decodeURIComponent(new URL(d.url).pathname) : null;
    const base = p && VEGAN_PROTEIN[p];
    if (!base || !PROTEIN_BASES[base]) { problems.push(d.name + ": Proteinbasis fehlt in VEGAN_PROTEIN — vor dem Einbau die Proteinqualität recherchieren (User 10.12.2026)"); continue; }
    const ingr = d.ingredients || "";
    if (!PROTEIN_BASES[base].re.test(ingr)) problems.push(d.name + ": die Zutaten nennen „" + PROTEIN_BASES[base].name + "“ nicht mehr — Rezeptur geändert? Proteinqualität neu prüfen");
    const wheat = ingr.search(/weizen ?(gluten|protein|eiwei)/i), main = ingr.search(PROTEIN_BASES[base].re);
    if (wheat >= 0 && (main < 0 || wheat < main)) problems.push(d.name + ": Weizenprotein steht in den Zutaten vor der Proteinbasis — Proteinqualität neu prüfen");
    d.proteinBase = base;
    veganProducts[d.name] = base;
  }
  for (const p of Object.keys(VEGAN_PROTEIN)) if (!PRODUCTS.some(([, q]) => q === p)) problems.push("VEGAN_PROTEIN: " + p + " steht nicht in PRODUCTS");

  const out = {
    _meta: {
      source: "Produktseiten des EDEKA-Graf-Onlineshops " + SHOP + " (" + STORE + "): Name, Preis, Artikelnummer, Nährwerte je 100 g, Abtropfgewicht, Allergene, Zutaten",
      fetchedAt,
      basis: "Offizielle Werte **je 100 g** laut Produktseite × Menge. Die Menge ist **immer die ganze Packung** (User 19.09.2026) — bei Konserven das **Abtropfgewicht** (Bohnen in Soße nennen keins → ganzer Inhalt, die Soße isst man mit). Ballaststoffe sind freiwillig → fehlen sie, steht 0. Frisches Obst und Gemüse ohne Nährwertangabe bekommt Referenzwerte (FALLBACK/OFFLINE, Quelle je Produkt in _meta.referenceValues)",
      rules: [
        "Produkte des Onlineshops, Namen exakt wie dort; dazu wenige, die der Markt führt, die online fehlen (Burritos von edeka.de, Kulturheidelbeeren) — ohne Preis; Rapunzel Borlotti Bohnen (seit 17.11.2026) und Rapunzel Bunte Riesenbohnen (seit 22.11.2026) (STORE_ONLY) mit Werten und Preis der Herstellerseite, der Preis als Annahme, im Tracker mit dem Hinweis „may not be available“",
        "Der Tracker rechnet mit Gramm: jedes Produkt startet mit seiner Portion, das Gramm ist im Warenkorb änderbar",
        "Preise = Onlineshop-Preise des Marktes (im Laden können sie abweichen, Angebote wechseln)",
      ],
      decisions: [
        "User 19.09.2026: Supermarkt-Tracker „Edeka Graf (In-Store)“ nach dem Muster des Waitrose-Tabs im London-Tool (Build order + Track basket, Kategorien, Max products, eigene Picks sperren, Must include / Exclude)",
        "User 19.09.2026: Schalter „No frozen food“ (Default AN) — aktuell trägt kein Produkt der Liste einen Tiefkühl-Hinweis",
        "User 19.09.2026: falls relevant immer das Abtropfgewicht rechnen",
        "User 19.09.2026: immer die ganze Packung rechnen (auch 500-g-Becher und Brötchen-Packs)",
        "User 19.09.2026: Gemüse ohne Nährwertangabe bekommt die Werte des jeweiligen Gemüses (gleiches Shop-Produkt bzw. USDA-Referenz), Quelle je Produkt dokumentiert",
        "User 19.09.2026: jedes Produkt verlinkt seine Produktseite (Bild + Wiederfinden im Laden)",
        "User 20.09.2026: TK-Fertiggerichte von FRoSTA als eigene Kategorie; Nährwerte von den verlinkten Herstellerseiten (frosta.de), Preis und Packung vom Markt",
        "User 24.09.2026: Eat Happy (Sushi-/Bowl-Theke im Markt) mit Kategorien Bowls und Sushi, Schalter „No Eat Happy“ (Default AN); Standardgewicht von eathappy.de, im Tracker änderbar (das Gewicht schwankt täglich, wie Sushi Daily im London-Tool)",
        "User 24.09.2026: drei EDEKA-Burritos (edeka.de) in „Sandwiches & Wraps“ (vorher „Sandwiches“); der Graf-Onlineshop führt sie nicht → kein Preis",
        "User 24.09.2026: neue Kategorie „Beeren“ (UI „Berries“) mit Kulturheidelbeeren 125 g (weder im Onlineshop noch auf edeka.de → USDA-Werte, kein Preis, kein Link) und Driscoll's Himbeeren 125 g (Seite ohne Nährwerte → Werte der reinen EDEKA-Himbeeren (TK) desselben Shops); frisches Gemüse dazu: EDEKA Bio Möhren Mini 200 g (Werte der Karottenstifte) und EDEKA Herzstücke Mini Pflaumen Tomaten 250 g (USDA „Tomatoes, grape, raw“)",
        "User 26.09.2026: Driscoll's Himbeeren mit allgemeinen Himbeer-Werten (USDA FoodData Central #167755) statt der Werte der tiefgefrorenen EDEKA-Himbeeren",
        "User 22.09.2026: neue Kategorie „Fisch“ (Forelle, 2× Räucherlachs, 2× Thunfisch in Dosen); Schalter „No tuna“ (Default AN) und „No fish“ (Default AUS — ausdrücklich gegen die „No …“-Regel vom 13.09.2026); die Krone-Forelle mit den Werten der verlinkten Herstellerseite",
        "User 19.10.2026: Bohnen in der Dose, sofort verzehrbar, in „Beans & chickpeas (tins)“ — alle Bohnen-Konserven der Shop-Kategorie „Gemüsekonserven“: in Wasser mit Abtropfgewicht (EDEKA Bio Kidney Bohnen, EDEKA Herzstücke Kidneybohnen 400 und 800 g, Alnatura Bio Kidney Bohnen, Bonduelle Kidney Bohnen 200 und 800 g, GUT&GÜNSTIG Weiße Bohnen 800 g), in Soße mit dem ganzen Inhalt (EDEKA Herzstücke Chili-Bohnen, Baked Beans von EDEKA Bio, EDEKA Herzstücke, Alnatura, Rapunzel und HEINZ, Rapunzel Gigantes Riesenbohnen, Bazar Weiße Bohnen mediterran). Gerade nicht verfügbar und deshalb noch ohne Werte (WAITING): EDEKA Herzstücke Schwarze Bohnen, EDEKA Bio Cannellini Bohnen. Nicht aufgenommen: Trockenbohnen (ungekocht), grüne Bohnen, Gemüsemischungen mit wenig Bohnen, Bohnen-Eintöpfe, GUT&GÜNSTIG Kidneybohnen 3 × 200 g",
        "User 19.10.2026 (später): „Die 800 g und Baked Beans mit über 4 g Zucker pro 100 g können raus“ → nicht mehr im Tracker: EDEKA Herzstücke Kidneybohnen 800 g, Bonduelle Kidney Bohnen 800 g, GUT&GÜNSTIG Weiße Bohnen 800 g, EDEKA Herzstücke Baked Beans mit Ahornsirup (4,1 g Zucker je 100 g), HEINZ Baked Beanz (4,3 g), Rapunzel Bio Baked Beans (5,31 g). Es bleiben die Baked Beans von EDEKA Bio (3,2 g) und Alnatura (3,4 g); die EDEKA Herzstücke Chili-Bohnen (4,5 g Zucker) sind keine Baked Beans und bleiben",
        "User 19.10.2026 (Bowl-Zutaten): „Gibt es noch ähnliche Dosengemüse oder Hülsenfrüchte, die man gut zur Bowl mit Reis und Huhn hineinschmeißen kann? Wenn ja, füge sie hinzu“ → aus „Gemüsekonserven“ und „Sauerkonserven“: 5 Kichererbsen- und 3 Linsen-Dosen (Kategorie heißt jetzt „Beans, chickpeas & lentils (tins)“), 8 Mais-Dosen, 3 Mais-Mischungen, 5 Erbsen-Dosen, Bonduelle Edamame, 2 grüne Bohnen, 3 asiatische Gemüse (Diamond), 3 Artischocken in Lake, Kimchi und 10 Pilz-Dosen/-Gläser (neue Kategorie „Mushrooms (tins)“). Nach den Regeln vom selben Tag nicht: Dosen ab 600 g, Mehrfachpacks, Zuckerzusatz mit mehr als 4 g Zucker je 100 g (Rote Bete, geröstete Paprika, Paprikastreifen, Maiskölbchen, Chili Mix); dazu Artischocken in Öl, Oliven, getrocknete Tomaten, Gurken, Sauerkraut, Rotkohl, Kapern, Pfefferonen, Spargel, Kartoffeln",
        "User 20.10.2026 (Bowl-Zutaten, später): „Die Pilze können alle wieder raus und alles, was in der letzten Nachricht dazugekommen ist und pro ganzer Artikel mehr als 2 g Salz hat, soll auch raus“ → nicht mehr im Tracker: die 10 Pilz-Dosen und -Gläser (Kategorie „Mushrooms (tins)“ entfällt) und Korean Street Kimchi 160 g (3,4 g Salz je Glas) — als einzige der 44 Bowl-Zutaten über 2 g Salz je ganzer Packung (gezählt wie im Tracker: bei Konserven das Abtropfgewicht; knapp darunter EDEKA Herzstücke Artischockenherzen 400 g mit 1,9 g)",
        "User 13.10.2026: fertige Reis-Mischungen (auch mit Bohnen oder Gemüse) in „Carbs & bases“ — alle verzehrfertigen Beutel der Shop-Kategorien „Reis“ und „Fertiggerichte“, die eine Mischung sind (gewürzt, mit Gemüse/Hülsenfrüchten oder aus mehreren Reissorten): 11× Ben's Original, 3× reis-fit, 2× GUT&GÜNSTIG, 1× Tilda. Nicht aufgenommen: sortenreine Express-Beutel und die alten 250-g-Größen von Ben's Original",
        "User 26.10.2026: Express-Reis — „alle Ben's und weitere Express-Reis und Express-Reis/Bohnen-Mischungen, die noch nicht eingebaut sind; keine Kochbeutel und nichts, was noch Zubereitung braucht“ → 10 verzehrfertige Beutel (Mikrowelle 2 Min. bzw. Pfanne) in „Carbs & bases“: Ben's Original Express Natur-Reis Vollkorn, Langkornreis und Jasminreis je 220 g, Sticky Bowl-Reis 220 g, Express Langkornreis, nach Art Risi Bisi und Reis Mexikanisch je 250 g, reis-fit Express Parboiled-Reis 250 g, GUT&GÜNSTIG Expressreis Basmati 250 g, Tilda Pure Basmatireis gedämpft 250 g (damit auch die sortenreinen Beutel und die 250-g-Größen, die am 13.10.2026 draußen blieben). Nicht aufgenommen: Kochbeutel, reis-fit 8 Minuten, Ebly, trockener Reis",
        "User 30.10.2026: „alle ESN, Barebells und Premier Protein Proteinriegel, die bei Edeka Graf zu kaufen sind, als eigene Kategorie“ → neue Kategorie „Protein bars“ mit allen 20 Riegeln der drei Marken aus der Shop-Kategorie „Cerealienriegel“ (9 ESN Designer Bar à 45 g, 6 Barebells à 55 g, 5 Premier Protein à 40 bzw. 50 g), je Riegel die ganze Packung. Nicht aufgenommen: ESN All-in-One Men/Women (Kapseln). Gerade nicht verfügbare Riegel zeigt die Kategorie-Liste des Shops nicht — sie fehlen, bis der Shop sie wieder listet",
        "User 30.10.2026 (Riesenbohnen): „Baue noch die EDEKA Herzstücke Weiße Riesenbohnen ein“ → EDEKA Herzstücke Weiße Riesenbohnen 400 g in „Beans, chickpeas & lentils (tins)“ hinter den übrigen Bohnen in Wasser (Weiße Riesenbohnen, Wasser, Speisesalz; Abtropfgewicht 240 von 400 g). Die Shop-Kategorie „Gemüsekonserven“ listet sie seit Ende Oktober (am 26.10.2026 noch nicht)",
        "User 03.11.2026 (Rapunzel-Dosen): „Baue diese Lebensmittel bei Edeka Graf im Tracker ein. Check vorher nochmal die Nährwerte bei Edeka Graf“ → Rapunzel Bio Schwarze Bohnen 400 g, Rapunzel Bio Weiße Canellini Bohnen 400 g und Rapunzel Bio Grüne Linsen 400 g in „Beans, chickpeas & lentils (tins)“, je 1,99 €, Abtropfgewicht 240 von 400 g (Hülsenfrucht, Wasser, Salz); Nährwerte vorher auf den Produktseiten im Browser abgelesen",
        "User 04.11.2026 (HAK): „Mach HAK schwarze Bohnen rein“ → HAK Schwarze Bohnen 225 g in „Beans, chickpeas & lentils (tins)“ hinter den übrigen Bohnen in Wasser (schwarze Bohnen, Wasser, Meersalz; Abtropfgewicht 200 von 225 g laut Produktseite); Nährwerte vorher auf der Produktseite im Browser abgelesen. Die Eiweiß-Probe „Werte gelten fürs Abgetropfte“ der übrigen Bohnen-Dosen trennt hier nicht (wenig Aufguss: 8,1 g deklariert, bezogen auf den Inhalt samt Aufguss 9,1 g; gekochte schwarze Bohnen laut USDA 8,86 g) → es zählt wie bei allen Konserven das Abtropfgewicht, der ganze Inhalt wären höchstens 35 kcal mehr",
        "User 29.10.2026: „bitte bei Ben's Original Express-Reis-Mischungen alle 250-g-Versionen raus, im Edeka gibt es nur die 220-g-Versionen (nur auf Marke Ben's bezogen)“ → nicht mehr im Tracker: Ben's Original Express Langkornreis 250 g, Express nach Art Risi Bisi 250 g und Express Reis Mexikanisch 250 g; dieselben Sorten gibt es als 220-g-Beutel. Die 250-g-Beutel von reis-fit, GUT&GÜNSTIG und Tilda bleiben",
        "User 17.11.2026 (Borlotti): „Es gibt neue Bohnen in Konserve bei Edeka … nicht so normale oder weiße, sondern glaube vllt Borlotti oder sowas, so Muster hatten die“ → im Graf-Onlineshop keine Borlotti-, Wachtel- oder Pintobohnen in der Dose (Regale Gemüsekonserven, Hülsenfrüchte, Fertiggerichte, Kühl-Feinkost und rund 40 Produkt-URLs geprüft; gefunden nur Rapunzel Bio Bohnen-Mix 400 g, gerade nicht verfügbar). Dann mit Link auf shop.rapunzel.de: „Baue die hier ein, aber mit Hinweis, dass die ggf. nicht verfügbar sind“ → Rapunzel Bio Borlotti Bohnen 400 g in „Beans, chickpeas & lentils (tins)“ mit allen Werten von der Herstellerseite (Borlotti Bohnen, Wasser, Meersalz; Abtropfgewicht 250 von 400 g, gezählt wie bei allen Konserven), Preis = Einzelpreis im Rapunzel-Shop (2,49 €) als Annahme — die übrigen Rapunzel-Dosen kosten dort wie im Markt 1,99 € —, im Tracker „not in the online shop — may not be available“ (storeOnly). Bezug der Werte auf Rückfrage geklärt (User 17.11.2026: „Recherchiere nochmal genau“): sie gelten für die abgetropften Bohnen — (1) das Etikett überschreibt die Nährwerttabelle mit „Durchschnittliche Nährwerte für … (abgetropft, sgocciolato, égoutté, uitgedropen, po odkapání …)“ (Etikettenfotos bei Open Food Facts von 2020 und 2021, die Zahlen-Spalte ist darauf nicht zu sehen; der Rapunzel-Shop schreibt nur „Unzubereitet pro 100 g“), (2) die 7 übrigen Hülsenfrucht-Dosen des Rapunzel-Shops mit Abtropfgewicht stehen unter derselben Überschrift und beziehen sich nachweislich aufs Abtropfgewicht (bezogen auf den Inhalt samt Aufguss hätten ihre abgetropften Hülsenfrüchte 10,6–12,9 g Eiweiß je 100 g), (3) die Werte je 100 g passen zu frisch gegarten Borlotti (CREA 004115 „Fagioli, Borlotti, freschi, cotti, bolliti“: 78 kcal / 5,7 g Eiweiß; Rapunzel: „frisch vom Feld in die Dose“) und zu abgetropften Dosen-Borlotti (CREA 004130: 102 kcal / 6,7 g), nicht zu den 134 kcal / 9,1 g Eiweiß, die sich bezogen auf den ganzen Inhalt für die abgetropften Bohnen ergäben. Die Eiweiß-Probe gegen getrocknete, gekochte Borlotti (USDA: 9,34 g) trennt hier nicht, weil die Bohnen frisch verarbeitet werden. Für den ganzen Inhalt hätte die Dose 336 statt 210 kcal und 22,8 statt 14,3 g Eiweiß",
        "User 22.11.2026 (Rapunzel Bunte Riesenbohnen + Bohnen-Mix): Links auf shop.rapunzel.de/703550 („Bunte Riesenbohnen in der Dose“) und auf die Graf-Produktseite „Rapunzel Bio Bohnen-Mix 400 g“, „Baue diese bei edeka graf ein“ → Rapunzel Bio Bohnen-Mix 400 g aus dem Onlineshop (am 17.11.2026 noch temporär nicht verfügbar, jetzt mit Preis und Werten; Kidney Bohnen rot, Feuerbohnen, Kichererbsen, Navy Bohnen weiß, Wasser, Salz; Abtropfgewicht 240 von 400 g; die Werte je 100 g sind identisch mit denen des Rapunzel-Shops für „Kichererbsen-Bohnen-Mix in der Dose“) hinter der HAK-Dose; Rapunzel Bio Bunte Riesenbohnen 400 g wie die Borlotti (STORE_ONLY): der Onlineshop listet sie nicht (Markenseite „Gemüsekonserven/_Marke/Rapunzel“ mit 16 verfügbaren Artikeln ohne sie, vier Namensvarianten der Produkt-URL 404) → alle Werte von der Herstellerseite (Bunte Riesenbohnen, Wasser, Salz; alle 14 Hauptallergene nicht enthalten; Abtropfgewicht 240 von 400 g), Preis 2,49 € des Rapunzel-Shops als Annahme, Hinweis „may not be available“. Beide Tabellen gelten fürs Abgetropfte: Etikettenfoto der Riesenbohnen bei Open Food Facts (2021) mit „… po odkapání, lé nélkül, drænet, în stare scursă“ über der Tabelle (wie bei den Borlotti); bezogen auf den Inhalt samt Aufguss hätten die abgetropften Hülsenfrüchte 10,6 (Riesenbohnen) bzw. 10,8 g (Mix) Eiweiß je 100 g, mehr als gekochte Bohnen",
        "User 10.12.2026 (vegane Fleischalternativen): „baue noch weitere vegane Fleischalternativen ein, die man einfach so mit Reis und Konserve gut zusammenwerfen kann, wie bspw. die Like Chicken, Gyros etc. ABER nur solche, bei denen das Protein eine gute Wertigkeit hat … recherchiere also vorher immer Wertigkeit / Verdauung … für jedes, bevor du einbaust“ → 9 Produkte auf Sojabasis in „Vegan protein & tofu“: LIKE Like Beef Strips 180 g, EDEKA Herzstücke Veganes Geschnetzeltes Hähnchen Art 185 g und Gyros Art 185 g, Rügenwalder Mühle Veganes Mühlen Geschnetzeltes Typ Hähnchen 180 g, Veganes Mühlen Hack 180 g und Vegane Mühlen Frikadellen Minis 165 g, EDEKA Herzstücke Vegane Frikadellen 165 g, Taifun Bio Tofu Japanische Bratfilets 160 g, Alnatura Bio Räucher Tofu 200 g (Soja: DIAAS 98–107 für Erwachsene). Nicht aufgenommen bzw. nachgefragt: siehe _meta.veganProtein.notAdded",
        "User 20.09.2026 (Folge der Allergie-Regel vom 13.09.2026): die verlinkte FRoSTA Paella enthält GARNELEN → nicht im Tracker, stattdessen die FRoSTA Hähnchen Paella ohne Krebs-/Weichtiere",
      ],
      store: STORE,
      shop: SHOP,
      cats: CATS,
      referenceValues: Object.fromEntries(items.filter(x => x.valuesFrom && !x.manufacturerUrl).map(x => [x.name, x.valuesFrom])),
      manufacturer: Object.fromEntries(items.filter(x => x.manufacturerUrl).map(x => [x.name, x.manufacturerUrl])),
      manufacturerDiffs: manufacturerDiffs.length ? manufacturerDiffs : "keine Abweichung zwischen Shop- und Herstellerangaben",
      notInStore: Object.fromEntries(items.filter(x => x.notInStore).map(x => [x.name, x.priceNote])),
      // im Markt gesehen, im Onlineshop nicht gelistet (STORE_ONLY): Werte und Preis von der Herstellerseite, Hinweis „may not be available“
      storeOnly: Object.fromEntries(items.filter(x => x.storeOnly).map(x => [x.name, (x.seenNote || "am " + x.seenInStore + " im Markt gesehen") + ", im Onlineshop nicht gelistet — " + x.priceNote + "; Allergene: " + (x.allergenInfo || "?")])),
      notInTracker: NOT_IN_TRACKER,
      eatHappy: { source: "eathappy.de (Produktseiten)", note: "Nährwerte je 100 g für den ganzen Boxinhalt inkl. Saucen (Eat Happy); Standardgewicht schwankt täglich → im Tracker änderbar; Preis = Grundpreis je kg × Standardgewicht = Boxpreis, je Abholort ggf. anders",
        products: items.filter(x => x.eathappy).map(x => x.name + " — " + x.packG + " g, " + x.pricePerKg.toFixed(2) + " €/kg → " + x.price.toFixed(2) + " €") },
      noOnlinePrice: items.filter(x => x.noOnlinePrice).map(x => x.name),
      offline: items.filter(x => x.offline).map(x => x.name + " — weder im Onlineshop noch auf edeka.de; Werte: " + x.valuesFrom),
      referenceGaps: Object.fromEntries(items.filter(x => x.refGaps).map(x => [x.name, x.refGaps.join(", ") + " nennt die Referenz nicht → 0"])),
      renamed: Object.fromEntries(items.filter(x => x.formerName).map(x => [x.name, "hieß im Shop bis zur Umbenennung „" + x.formerName + "“ — die Produkt-id bleibt"])),
      drained: Object.fromEntries(items.filter(x => x.drainedG != null).map(x => [x.name, x.drainedG + " g von " + x.packG + " g"])),
      noData,
      noFibre,
      polyols: Object.fromEntries(items.filter(x => x.polyols != null).map(x => [x.name, x.polyols])),   // „davon mehrwertige Alkohole“ je 100 g (Plausibilität)
      frozen: frozen.length ? frozen : "kein Produkt mit Tiefkühl-Hinweis",
      unavailable,   // im Onlineshop gerade nicht verfügbar → letzter bekannter Preis
      waiting,   // neu aufgenommen, aber noch nie mit Werten gelesen (WAITING) → noch nicht im Tracker
      fish,   // Schalter „No fish“: Allergen „Fische“ oder Fisch im Namen
      tuna,   // Schalter „No tuna“
      shellfish: shellfish.length ? shellfish : "kein Produkt mit Krebs- oder Weichtieren (Lachs = Fisch, erlaubt)",
      coriander: coriander.length ? coriander : "kein Produkt mit Koriander oder Minze in Name, Bezeichnung oder Zutaten",
      veganProtein: { rule: "User 10.12.2026: vegane Fleischalternativen nur mit guter Proteinqualität — DIAAS (FAO 2013), Bezugsmuster ältere Kinder, Jugendliche, Erwachsene; ≥ 100 „excellent“, 75–99 „good“, < 75 keine Qualitätsangabe",
        bases: Object.fromEntries(Object.entries(PROTEIN_BASES).map(([k, b]) => [k, { name: b.name, diaas: b.diaas, verdict: b.verdict, evidence: b.evidence }])),
        products: veganProducts, notAdded: NOT_ADDED },
      anomalies,
      infos,
    },
    cats: CATS,
    items,
  };

  if (problems.length) { console.error("\nPROBLEME — raw.json wird NICHT geschrieben:\n  " + [...new Set(problems)].join("\n  ")); process.exit(1); }
  fs.writeFileSync(OUT, JSON.stringify(out, null, 2) + "\n", "utf8");
  console.log(items.filter(x => !x.noData).length + " Produkte mit Werten (von " + items.length + ") → " + path.relative(__dirname, OUT));
  for (const c of CATS) {
    const list = items.filter(x => x.cat === c.id && !x.noData);
    console.log("  " + c.name + " (" + list.length + "): " + list.map(x => x.name + " " + x.portionG + " g · " + Math.round(x.per100.kcal * x.portionG / 100) + " kcal · " + (x.price == null ? "Preis ?" : x.price.toFixed(2) + " €")).join(" · "));
  }
  console.log("Abtropfgewicht genutzt (" + Object.keys(out._meta.drained).length + "): " + Object.entries(out._meta.drained).map(([k, v]) => k + " " + v).join(" · "));
  console.log("Referenzwerte (" + Object.keys(out._meta.referenceValues).length + "):\n  " + Object.entries(out._meta.referenceValues).map(([k, v]) => k + " ← " + v).join("\n  "));
  console.log("Ohne Nährwerte auf der Seite (" + noData.length + "): " + (noData.join(" · ") || "keine"));
  console.log("Ohne Ballaststoff-Angabe (" + noFibre.length + "): " + (noFibre.join(" · ") || "keine"));
  if (Array.isArray(out._meta.manufacturerDiffs)) console.log("Shop ≠ Hersteller (" + out._meta.manufacturerDiffs.length + "):\n  " + out._meta.manufacturerDiffs.map(d => d.name + ": " + d.diffs.join(", ")).join("\n  "));
  if (Object.keys(out._meta.storeOnly).length) console.log("Nur im Laden (STORE_ONLY): " + Object.entries(out._meta.storeOnly).map(([k, v]) => k + " — " + v).join(" · "));
  if (Object.keys(out._meta.notInStore).length) console.log("Nicht im Markt gelistet: " + Object.keys(out._meta.notInStore).join(" · "));
  console.log("Nicht im Tracker: " + NOT_IN_TRACKER.map(x => x.name + " — " + x.reason).join(" · "));
  if (waiting.length) console.log("Wartet auf Werte (WAITING, " + waiting.length + "): " + waiting.join(" · "));
  console.log("Tiefkühl: " + (Array.isArray(out._meta.frozen) ? out._meta.frozen.join(" · ") : out._meta.frozen));
  console.log("Schalentier: " + (Array.isArray(out._meta.shellfish) ? out._meta.shellfish.join(" · ") : out._meta.shellfish));
  console.log("Koriander/Minze: " + (Array.isArray(out._meta.coriander) ? out._meta.coriander.join(" · ") : out._meta.coriander));
  console.log("Auffälligkeiten (" + anomalies.length + "):" + (anomalies.length ? "\n  " + anomalies.map(a => a.name + ": " + a.issues.join("; ") + (a.note ? " — " + a.note : "")).join("\n  ") : " keine"));
  if (infos.length) console.log("Hinweise:\n  " + infos.join("\n  "));
}

module.exports = { parseRapunzel };

if (require.main === module) main().catch(e => { console.error(e); process.exit(1); });

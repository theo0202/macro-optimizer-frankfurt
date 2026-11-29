# Block House: offizielle Nährwerttabelle und Speisekarte (PDFs vom User, 29.11.2026) → Text-Dateien in data/
# Aufruf: py -3.9 -I blockhouse-pdf.py "<Nährwerttabelle.pdf>" "<Speisekarte.pdf>"   (pdfplumber gibt es nur in Python 3.9)
#
# Nährwerttabelle: je Seite ein Abschnitt (z.B. „UNSERE STEAK-MENÜS“), darunter Blöcke mit bis zu drei Produkten nebeneinander
# (Spalten ab x ≈ 36 / 227 / 417): Namenszeile, „Nährwert Portion“ bzw. „Nährwert 100 ml“, dann 8 Wertezeilen (kJ, kcal, Fett, davon
# gesättigte Fettsäuren, Kohlenhydrate, davon Zucker, Eiweiß, Salz). Die Spalten werden über die x-Position getrennt — der reine
# Seitentext mischt die Spalten. Ausgabe data/blockhouse-naehrwerte.txt, eine Zeile je Produkt:
#   Abschnitt | Produkt | Bezug | kJ | kcal | Fett | ges. Fettsäuren | Kohlenhydrate | Zucker | Eiweiß | Salz   (Zahlen wie gedruckt)
# dazu „! Abschnitt | Hinweis“ (Sätze unter der Abschnitts-Überschrift) und „? Abschnitt | Produkt | Wert | Beschriftung“, wenn eine
# Beschriftung mehr als das Label enthält (z.B. „Fett [g]1“ beim BLOCK HOUSE Brot). Bricht ab, wenn ein Produkt nicht genau 9 Werte hat.
#
# Speisekarte: Seiten mit zwei Spalten (links x < 285, rechts ab x ≈ 289) bzw. eine Spalte (Steak-Menüs). Ausgabe
# data/blockhouse-speisekarte.txt: je Zeile „Seite | top | L: <linke Spalte> | R: <rechte Spalte>“ (Wörter in x-Reihenfolge, NFC)
import os, re, sys, unicodedata
import pdfplumber

HERE = os.path.dirname(os.path.abspath(__file__))
NUM = re.compile(r"^\d+(?:\.\d{3})*(?:,\d+)?$")  # „1.191,60“, „1457,00“ (Apfelstrudel ohne Tausenderpunkt), „4,4“
COLS = [(0, 200), (200, 400), (400, 10000)]
SKIP = ("UNSERE NÄHRWERTE", "Hier finden Sie alle Nährwertangaben zu unseren Gerichten.", "6202/80")
LABELS = [  # Reihenfolge in der Tabelle
    ("kJ", lambda s: s.startswith("Brennwert") and "kj" in s.lower() and "kcal" not in s.lower()),
    ("kcal", lambda s: s.startswith("Brennwert") and "kcal" in s.lower()),
    ("fat", lambda s: s.startswith("Fett")),
    ("sat", lambda s: s.startswith("davon gesättigte Fettsäuren")),
    ("carbs", lambda s: s.startswith("Kohlenhydrate")),
    ("sugars", lambda s: s.startswith("davon Zucker")),
    ("protein", lambda s: s.startswith("Eiweiß")),
    ("salt", lambda s: s.startswith("Salz")),
]
CLEAN = {"kJ": ("Brennwert [kJ]", "Brennwert [kj]"), "kcal": ("Brennwert [kcal]", "Brennwert [kcal"), "fat": ("Fett [g]",),
         "sat": ("davon gesättigte Fettsäuren [g]",), "carbs": ("Kohlenhydrate [g]",), "sugars": ("davon Zucker [g]",),
         "protein": ("Eiweiß [g]",), "salt": ("Salz [g]",)}


def nfc(s):
    return unicodedata.normalize("NFC", s)


def rows_of(page, tol=2.5):
    words = page.extract_words(x_tolerance=1.5, keep_blank_chars=False, use_text_flow=False)
    rows = []
    for w in sorted(words, key=lambda w: (w["top"], w["x0"])):
        w = dict(w, text=nfc(w["text"]))
        if rows and abs(rows[-1]["top"] - w["top"]) <= tol:
            rows[-1]["words"].append(w)
        else:
            rows.append({"top": w["top"], "words": [w]})
    for r in rows:
        r["words"].sort(key=lambda w: w["x0"])
        r["text"] = " ".join(w["text"] for w in r["words"])
    return rows


def col_of(x):
    for i, (a, b) in enumerate(COLS):
        if a <= x < b:
            return i
    raise ValueError("x außerhalb der Spalten: %s" % x)


def split_cols(row):
    cols = {}
    for w in row["words"]:
        cols.setdefault(col_of(w["x0"]), []).append(w)
    return cols


def naehrwerte(src, out):
    lines, problems = [], []
    with pdfplumber.open(src) as pdf:
        lines.append("# Quelle: %s · %d Seiten · Kennung 6202/80 (Fußzeile jeder Seite)" % (os.path.basename(src), len(pdf.pages)))
        for pn, page in enumerate(pdf.pages, 1):
            rows = [r for r in rows_of(page) if r["text"] not in SKIP]
            if not rows:
                problems.append("Seite %d: leer" % pn)
                continue
            section = rows[0]["text"]
            lines.append("## %s" % section)
            block, basis, values, raw_labels = None, None, None, None
            i = 1
            while i < len(rows):
                r = rows[i]
                nxt = rows[i + 1] if i + 1 < len(rows) else None
                if nxt is not None and nxt["text"].startswith("Nährwert"):
                    # Namenszeile eines Blocks: Namen je Spalte
                    if block:
                        problems.append("Seite %d: Block %s ohne Abschluss" % (pn, block))
                    cols = split_cols(r)
                    block = {c: " ".join(w["text"] for w in ws) for c, ws in cols.items()}
                    bcols = split_cols(nxt)
                    basis = {c: " ".join(w["text"] for w in ws[1:]) for c, ws in bcols.items()}
                    if set(basis) != set(block):
                        problems.append("Seite %d: Bezugs-Spalten passen nicht zu den Namen: %s / %s" % (pn, block, basis))
                    values = {c: {} for c in block}
                    raw_labels = {c: {} for c in block}
                    i += 2
                    continue
                if block is None:
                    lines.append("! %s | %s" % (section, r["text"]))  # Hinweis unter der Überschrift
                    i += 1
                    continue
                cols = split_cols(r)
                for c, ws in cols.items():
                    if c not in block:
                        problems.append("Seite %d: Wert ohne Produkt-Spalte: %s" % (pn, r["text"]))
                        continue
                    label = " ".join(w["text"] for w in ws[:-1])
                    val = ws[-1]["text"]
                    key = next((k for k, f in LABELS if f(label)), None)
                    if key is None or not NUM.match(val):
                        problems.append("Seite %d: unlesbare Zeile in Spalte %d: %s" % (pn, c, " ".join(w["text"] for w in ws)))
                        continue
                    if key in values[c]:
                        problems.append("Seite %d: %s doppelt bei %s" % (pn, key, block[c]))
                    values[c][key] = val
                    raw_labels[c][key] = label
                if all(len(values[c]) == 8 for c in block):
                    for c in sorted(block):
                        v = values[c]
                        lines.append(" | ".join([section, block[c], basis[c]] + [v[k] for k, _ in LABELS]))
                        for k, _ in LABELS:
                            if raw_labels[c][k] not in CLEAN[k]:
                                lines.append("? %s | %s | %s | %s" % (section, block[c], k, raw_labels[c][k]))
                    block = None
                i += 1
            if block:
                problems.append("Seite %d: Block %s unvollständig: %s" % (pn, block, values))
    if problems:
        print("ABBRUCH — Nährwerttabelle:\n  " + "\n  ".join(problems))
        sys.exit(1)
    with open(out, "w", encoding="utf-8", newline="\n") as f:
        f.write("\n".join(lines) + "\n")
    return sum(1 for l in lines if l and l[0] not in "#!?" and not l.startswith("##"))


def speisekarte(src, out):
    lines = []
    with pdfplumber.open(src) as pdf:
        lines.append("# Quelle: %s · %d Seiten" % (os.path.basename(src), len(pdf.pages)))
        for pn, page in enumerate(pdf.pages, 1):
            rows = rows_of(page, tol=1.0)
            two = any(w["x0"] >= 285 and w["x0"] < 300 for r in rows for w in r["words"]) and pn != 3
            for r in rows:
                if two:
                    left = " ".join(w["text"] for w in r["words"] if w["x0"] < 285)
                    right = " ".join(w["text"] for w in r["words"] if w["x0"] >= 285)
                    lines.append("%d | %d | L: %s | R: %s" % (pn, round(r["top"]), left, right))
                else:
                    lines.append("%d | %d | M: %s" % (pn, round(r["top"]), r["text"]))
    with open(out, "w", encoding="utf-8", newline="\n") as f:
        f.write("\n".join(lines) + "\n")
    return len(lines)


if __name__ == "__main__":
    if len(sys.argv) != 3:
        print('Aufruf: py -3.9 -I blockhouse-pdf.py "<Nährwerttabelle.pdf>" "<Speisekarte.pdf>"')
        sys.exit(2)
    n = naehrwerte(sys.argv[1], os.path.join(HERE, "data", "blockhouse-naehrwerte.txt"))
    m = speisekarte(sys.argv[2], os.path.join(HERE, "data", "blockhouse-speisekarte.txt"))
    print("data/blockhouse-naehrwerte.txt: %d Produkte · data/blockhouse-speisekarte.txt: %d Zeilen" % (n, m))

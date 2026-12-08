# Lern-Boost – Anleitung
(früher „Vokabel-Boost“ – Adresse, Fortschritt und XP sind gleich geblieben)

## Fächer 🇬🇧 📖 🌿
Oben auf der Startseite wählt man das Fach: **Englisch** (Vokabeln & Übungen wie bisher), **Deutsch** oder **Biologie**. Die App merkt sich das zuletzt gewählte Fach.
XP, 🔥-Serie, Tagesziel und Level gelten **für alle Fächer gemeinsam**.

- **Deutsch:** Wortarten, Groß oder klein?, das oder dass?, Zeitformen, die 4 Fälle, Richtig schreiben (mit Hör-Diktat).
  Beim Tippen **zählt Groß-/Kleinschreibung** – falsche Buchstaben werden orange markiert.
  - **Ansage: Erzählwörter** (aus „Ansagen und Konjugieren.xlsx“): Ein kurzer Satz mit einem Erzählwort (Plötzlich, Danach, Zum Schluss …) wird vorgesprochen und muss vollständig geschrieben werden. 10 Sätze pro Runde.
  - **Verben konjugieren** (aus derselben Datei): z. B. „gehen · 2. Person Mehrzahl“ in Präsens (Gegenwart) oder Präteritum (Mitvergangenheit). „ihr geht“ und „geht“ zählen beide. 12 Fragen pro Runde.
  - Neue Wörter im Excel werden **nicht automatisch** übernommen (die Sätze und Verbformen sind von Hand geschrieben) – Claude Bescheid geben.
- **Biologie:** Kennzeichen des Lebens, Wirbeltiere, Hund/Katze/Nutztiere, Skelett/Zähne/Sinne, Blütenpflanzen.
  Nach vielen Aufgaben erscheint eine kurze Erklärung 💡. Groß-/Kleinschreibung ist hier egal.

Die Inhalte stehen in `uebungen-deutsch.js` und `uebungen-biologie.js` (Aufbau oben in der Datei). Es sind erste Themen zum Stoff der 1. Klasse – für passende Übungen zur nächsten Schularbeit oder zum nächsten Test Themenliste oder Fotos in den Ordner `Übungen/` legen und Claude Bescheid geben.

> **Icon am iPad:** Der Name unter dem Icon bleibt „Vokabeln“, bis das Icon einmal gelöscht und über Safari → Teilen → „Zum Home-Bildschirm" neu angelegt wird. Fortschritt bleibt dabei erhalten. Das ist nur kosmetisch – die App funktioniert auch so.

**App-Adresse:** https://m-hoellerer.github.io/vokabel-boost/
**Code:** https://github.com/m-hoellerer/vokabel-boost

## Auf das iPad bringen
Adresse in **Safari** öffnen → **Teilen-Symbol** (Quadrat mit Pfeil) → **„Zum Home-Bildschirm"** → Hinzufügen.
Danach startet die App per Icon, im Vollbild und auch offline.

> **Hinweis Schul-iPad:** Manche Schul-iPads sind von der Schule verwaltet. Falls Safari die Seite blockiert oder „Zum Home-Bildschirm" fehlt, kurz bei der IT-Betreuung bzw. der Klassenlehrkraft nachfragen.

## Vokabeln aus der Excel-Datei aktualisieren
`Vokabel.xlsx`: Spalte A = Englisch, Spalte B = Deutsch. **Leerzeilen trennen die Vokabel-Sets.**
Optional: Eine Zeile mit `# Unit 4` in Spalte A gibt dem darunterliegenden Set einen Namen.

Nach dem Ändern der Excel-Datei im Ordner `Vokabel` in PowerShell:
```
powershell -ExecutionPolicy Bypass -File tools\excel-import.ps1
git add -A
git commit -m "Vokabeln aktualisiert"
git push
```
Nach ca. 1 Minute ist die neue Version online. Das iPad übernimmt die neuen Vokabeln beim nächsten Öffnen mit WLAN – XP, Serien, Fortschritt und eigene Sets bleiben erhalten. Sets, die am iPad gelöscht wurden, kommen nicht wieder.

## Was gehört zur App?
```
index.html            ← die App (React-Komponente <App/>)
vokabeln.js           ← Vokabeln, automatisch erzeugt aus Vokabel.xlsx
uebungen.js           ← Englisch-Übungen (Grammatik, Sätze, Dialoge, Hören)
uebungen-deutsch.js   ← Deutsch-Übungen
uebungen-biologie.js  ← Biologie-Übungen
sw.js                 ← Offline-Speicher
manifest.webmanifest  ← App-Name & Icon für den Home-Bildschirm
icon-180.png, icon-512.png
vendor/               ← React + Babel (lokal, kein externer Server nötig)
tools/excel-import.ps1 ← wandelt Vokabel.xlsx in vokabeln.js um
```
`Vokabel.xlsx` selbst wird nicht auf GitHub hochgeladen.

## Zusätzliche Vokabeln direkt am iPad
In der App: **Zahnrad ⚙️ → „+ Neues Set einfügen"**.
- Eine Vokabel pro Zeile: `school bag - Schultasche`
- Mehrere Bedeutungen mit `/` oder `;` trennen: `happy - glücklich / fröhlich` (jede gilt als richtig)
- Optionale Teile in Klammern: `to be (good) at - gut sein in`
- Zwei Spalten aus Excel kopieren und einfügen funktioniert auch.

## Englisch-Übungen ✏️
Oben auf der Startseite umschalten zwischen **📚 Vokabeln** und **✏️ Übungen**. Unter „Übungen" gibt es Themen-Karten (z. B. „be: am / is / are", „Kurzformen", „Sätze & Dialoge") – antippen und los. „🔀 Bunt gemischt" nimmt 15 Aufgaben aus allen Themen.

Aufgaben-Arten: richtige Form antippen · Lücke/Satz selbst tippen · Wörter in die richtige Reihenfolge bringen · Dialog ordnen · Satzhälften verbinden · Hör-Aufgaben (Wort hören, Buchstabieren verstehen).

**Strenge Bewertung beim Tippen:** Groß-/Kleinschreibung, Beistriche und der Punkt am Satzende sind egal – **Apostroph (I'm, he's …), Fragezeichen und Wortreihenfolge zählen** wie bei der Schularbeit.

| | Punkte |
|---|---|
| Richtig angetippt | +5 XP |
| Richtig getippt / geordnet / verbunden | +10 XP (−2 XP pro Tipp) |
| Übung geschafft | +10 XP |

XP aus Übungen und Vokabeln zählen **gemeinsam** für Tagesziel, Serie und Level. Falsche Aufgaben kommen in der Fehler-Runde wieder; beim Verbinden zählt die Aufgabe nur ohne Fehlversuch als richtig.

Die Übungen stehen in `uebungen.js` (Aufbau ist oben in der Datei beschrieben). Neue Übungen: Screenshots aus dem Arbeitsbuch an Claude schicken.

### 📝 Test-Training & Probetest
Unter Englisch → ✏️ Übungen gibt es den Abschnitt **Test-Training** – aufgebaut wie der „English Vocabulary Test“ aus der Schule:
Wo ist der Ball? (Bilder + Word Bank) · Deutsch → Englisch · Welcher Raum ist das? · Buchstabensalat · Wie fühlen sie sich? (Gesichter) · Lückentext mit Wortliste · Das richtige Wort ankreuzen. Die Sätze sind neu, die Wörter dieselben wie im Test.

Der **📝 Probetest** stellt jedes Mal neu 53 Aufgaben in 7 Teilen zusammen (so viele wie im echten Test). Wie in der Schule gibt es **keine Tipps und keine Rückmeldung** zwischendurch – erst am Ende: Punkte gesamt, Punkte pro Teil und alle Fehler mit der richtigen Lösung. Mit „💪 Fehler nachüben" kommen genau diese Aufgaben als normale Übung. Die Ergebnisse stehen auch in der Statistik.

## Kein Ton?
Ist das iPhone/iPad **stumm geschaltet** (Schalter an der Seite bzw. Aktionstaste/Kontrollzentrum), bleiben Ansagen, Buchstabieren und Effekt-Töne still – **lauter drehen hilft dann nicht**. Stummschaltung aufheben, dann funktioniert es.

## Britische Aussprache
Die App nutzt die Stimmen des iPads. Falls die Aussprache amerikanisch klingt:
**Einstellungen → Bedienungshilfen → Gesprochene Inhalte → Stimmen → Englisch → Englisch (UK)** → z. B. „Daniel" oder „Kate" laden. Im Zahnrad-Menü der App lässt sich die Stimme dann auswählen und testen.
Für die Hör-Diktate in Deutsch nimmt die App automatisch eine deutsche Stimme (am iPad z. B. „Anna“); „▶ Deutsch testen“ im Zahnrad-Menü spielt sie ab.

## Statistik 📊
Das Balken-Symbol oben rechts (neben dem Zahnrad) öffnet die Statistik – wahlweise für die letzten 7 oder 30 Tage, für **🌟 alle Fächer** oder ein einzelnes Fach (bei Englisch zusätzlich **📚 nur Vokabeln** oder **✏️ nur Übungen**):
- **Kennzahlen:** XP, Trefferquote, geübte Vokabeln, Lernzeit, Lerntage und Lektionen – mit Vergleich zum Zeitraum davor (▲/▼).
- **Verlauf pro Tag:** umschaltbar zwischen XP (mit Tagesziel-Linie), Geübt, Treffer %, Minuten und Sichere Wörter. Antippen eines Tages zeigt die Details.
- **Fortschritt pro Set:** wie viele Wörter je Set schon sicher sitzen und wie viele noch nie geübt wurden.
- **Fortschritt Übungen:** wie viele Aufgaben je Thema zuletzt richtig gelöst wurden.
- **Die kniffligsten Wörter / Aufgaben** und eine **Tagesübersicht** als Tabelle.

Lernzeit = aktive Zeit pro Frage (höchstens 1 Minute pro Frage, damit Pausen nicht mitzählen). Die Statistik beginnt mit dem Tag dieses Updates.

## Fortschritt sichern
Alles wird nur auf dem iPad gespeichert. Im Zahnrad-Menü gibt es **„Backup speichern"** / **„Backup laden"**, z. B. um Vokabel-Sets vom PC auf das iPad zu übertragen.

## Wie die App bewertet
| | Aufwärmen (Multiple Choice) | Schularbeits-Training (Tippen) |
|---|---|---|
| Richtig | +5 XP | +10 XP |
| Tipp-Button | – | −2 XP pro Tipp |
| 5 richtige in Folge | +5 Bonus-XP | +5 Bonus-XP |
| Lektion geschafft | +10 XP | +10 XP |

- Groß-/Kleinschreibung und Leerzeichen am Anfang/Ende sind egal.
- Englisch→Deutsch: ä/ae, ö/oe, ü/ue, ß/ss, Bindestriche und der/die/das sind egal.
- „Anhören" gibt es vor der Antwort nur bei Englisch→Deutsch (sonst würde die Lösung vorgesagt). Nach jeder Antwort kann man das Wort anhören; bei richtiger Antwort wird es automatisch vorgesprochen.
- **🔀 Alle Vokabeln** wählt alle Sets auf einmal – die Vokabeln kommen dann bunt gemischt. Mit „Wie viele?" lässt sich die Menge auf 10 oder 20 begrenzen.
- Falsche Wörter kommen am Ende in einer **Fehler-Runde** wieder, bis alle sitzen.
- Wer mehr als die Hälfte des Wortes über Tipps aufdeckt, bekommt das Wort am Ende nochmal.
- „Sicher ✍️" auf der Unit-Karte = zuletzt im Schularbeits-Training richtig geschrieben.

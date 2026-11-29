# Vokabel-Boost – Anleitung

**App-Adresse:** https://m-hoellerer.github.io/vokabel-boost/
**Code:** https://github.com/m-hoellerer/vokabel-boost

Am iPad: Adresse in **Safari** öffnen → **Teilen-Symbol** → **„Zum Home-Bildschirm"**.
Änderungen am PC: im Ordner `git add -A`, `git commit -m "..."`, `git push` – nach ca. 1 Minute ist die neue Version online.

## Was gehört zur App?
Diese Dateien gehören zusammen und müssen **gemeinsam** hochgeladen werden:

```
index.html            ← die App (React-Komponente <App/> steckt hier drin)
sw.js                 ← Offline-Speicher (App läuft nach dem 1. Start auch ohne WLAN)
manifest.webmanifest  ← App-Name & Icon für den Home-Bildschirm
icon-180.png, icon-512.png
vendor/               ← React + Babel (lokal, kein externer Server nötig)
```
`Vokabel.xlsx` und diese Anleitung werden nicht gebraucht.

## Auf das Schul-iPad bringen (ca. 10 Minuten)

Damit das iPad die App öffnen kann, braucht sie eine Internet-Adresse. Am einfachsten mit **Netlify** (kostenlos):

1. Am PC auf **https://app.netlify.com** ein kostenloses Konto anlegen.
2. Im Menü **„Add new site → Deploy manually"** wählen.
3. Den ganzen Ordner **Vokabel** (ohne Excel-Datei) in das Feld ziehen.
4. Netlify zeigt eine Adresse wie `https://irgendein-name.netlify.app`. Unter *Site configuration → Change site name* kann man sie z. B. in `philipp-vokabeln` ändern.
5. Am iPad diese Adresse in **Safari** öffnen.
6. **Teilen-Symbol** (Quadrat mit Pfeil) → **„Zum Home-Bildschirm"** → Hinzufügen.

Danach startet die App wie eine normale App per Icon, im Vollbild und auch offline.

> **Hinweis Schul-iPad:** Manche Schul-iPads sind von der Schule verwaltet. Falls Safari die Seite blockiert oder „Zum Home-Bildschirm" fehlt, kurz bei der IT-Betreuung bzw. der Klassenlehrkraft nachfragen.

**Alternative:** GitHub Pages (kostenlos, Ordner in ein Repository hochladen, unter *Settings → Pages* aktivieren).

## Updates
Wenn `index.html` geändert wird: Ordner bei Netlify einfach erneut hochladen (*Deploys → Drag and drop*). Das iPad holt sich die neue Version beim nächsten Öffnen mit WLAN. Vokabel-Sets und Fortschritt bleiben erhalten.

## Neue Vokabeln (Unit 2, Unit 3 …)
Am iPad in der App: **Zahnrad ⚙️ → „+ Neues Set einfügen"**.
- Eine Vokabel pro Zeile: `school bag - Schultasche`
- Mehrere Bedeutungen mit `/` oder `;` trennen: `happy - glücklich / fröhlich` (jede gilt als richtig)
- Optionale Teile in Klammern: `to be (good) at - gut sein in`
- Zwei Spalten aus Excel kopieren und einfügen funktioniert auch.

## Britische Aussprache
Die App nutzt die Stimmen des iPads. Falls die Aussprache amerikanisch klingt:
**Einstellungen → Bedienungshilfen → Gesprochene Inhalte → Stimmen → Englisch → Englisch (UK)** → z. B. „Daniel" oder „Kate" laden. Im Zahnrad-Menü der App lässt sich die Stimme dann auswählen und testen.

## Fortschritt sichern
Alles wird nur auf dem iPad gespeichert. Im Zahnrad-Menü gibt es **„Backup speichern"** / **„Backup laden"**, z. B. um Vokabel-Sets vom PC auf das iPad zu übertragen.

## Wie die App bewertet
| | Aufwärmen (Multiple Choice) | Schularbeits-Training (Tippen) |
|---|---|---|
| Richtig | +5 XP | +10 XP |
| Tipp-Button / „Anhören" vor der Antwort | – | −2 XP pro Tipp |
| 5 richtige in Folge | +5 Bonus-XP | +5 Bonus-XP |
| Lektion geschafft | +10 XP | +10 XP |

- Groß-/Kleinschreibung und Leerzeichen am Anfang/Ende sind egal.
- Englisch→Deutsch: ä/ae, ö/oe, ü/ue, ß/ss, Bindestriche und der/die/das sind egal.
- Falsche Wörter kommen am Ende in einer **Fehler-Runde** wieder, bis alle sitzen.
- Wer mehr als die Hälfte des Wortes über Tipps aufdeckt, bekommt das Wort am Ende nochmal.
- „Sicher ✍️" auf der Unit-Karte = zuletzt im Schularbeits-Training richtig geschrieben.

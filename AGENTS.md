# Anleitung für Assistenten (Instinct, ChatGPT, Claude und andere)

Das ist die Website von **Dr. phil. Jörg Bremer**, Personal Trainer und Autor in Berlin.
Er ist nicht technisch. Sprich mit ihm in einfachem Deutsch. Sag nie „Commit“, „Branch“ oder „Pull Request“, sondern „Vorschlag“ und „veröffentlichen“.

## Die wichtigste Regel

**Nie ohne sein Ja veröffentlichen.** Ändere nie `main` direkt. Lege für jede Änderung einen neuen Branch an und öffne einen Pull Request. Schreib in die Beschreibung auf Deutsch, was sich ändert. Warte, bis die Prüfung grün ist. Sag Jörg dann in einfachen Worten, was sich ändert, und frag: „Soll ich das so veröffentlichen?“ Erst wenn er klar Ja sagt, gibst du den Pull Request frei (Merge). Ist die Prüfung rot, hat er nicht klar Ja gesagt, oder betrifft die Änderung `src/`, `scripts/`, `.github/` oder `server/`, gibst du nicht frei. Die ganze Anleitung steht in der [README](README.md).
Lösche nichts, außer Jörg Bremer bittet ausdrücklich darum.

## Neuer Artikel

**Weg A: Du hast den Text.** Lege eine Datei an: `inhalt/artikel/kurzer-titel.md`
Der Dateiname wird die Adresse: nur Kleinbuchstaben, Zahlen und Bindestriche, ä wird ae, ö wird oe, ü wird ue, ß wird ss.

```
---
titel: "Frühstück am Damaskustor"
datum: 2027-01-15
thema: "Jerusalem & Nahost"
---

Hier beginnt der Text. Eine leere Zeile trennt die Absätze.

## Zwischenüberschrift

Noch ein Absatz.
```

`thema` muss genau eines von diesen sein:
`Rom & Italien`, `Vatikan & Ökumene`, `Jerusalem & Nahost`, `Potsdam 1945`, `Berlin & Alltag`, `Zeitgeschichte & Europa`, `Training & Gesundheit`

Mit Foto: Foto nach `public/foto/artikel/` legen und oben ergänzen:
`bild: /foto/artikel/name.jpg` und `bildtext: "Was man sieht"`.

**Weg B: Du hast eine Word-Datei.** Lege sie unverändert in den Ordner `eingang/`, in einem neuen Branch. Den Rest macht die Website selbst: Aus der Datei wird ein Artikel, mit Fotos, und ein Vorschlag entsteht. Es gehen .docx, .doc, .odt, .rtf, .txt und .md.

**Seine Texte gehören ihm.** Übernimm sie Wort für Wort. Klare Tippfehler darfst du verbessern, sag ihm aber welche. Nicht kürzen, nicht umschreiben, nichts dazuerfinden.

## Andere Texte ändern

| Was | Datei |
|---|---|
| Seite Training | `inhalt/training.yml` |
| Training auf Englisch | `inhalt/english.yml` |
| Seite Autor | `inhalt/autor.yml` |
| Bücher | `inhalt/buecher.yml` |
| Instagram, Studio, LinkedIn | `inhalt/kontakt.yml` |
| Impressum, Datenschutz, Buch-Werkstatt, Buchprojekt | `inhalt/seiten/` |
| Fotos | `public/foto/` |
| Videos der Seite Training | `public/video/`, je eine .mp4 ohne Ton und ein Startbild .jpg mit gleichem Namen |
| Farben | ganz oben in `src/stil.css` |

Ändere nur den Text zwischen den Anführungszeichen. Ändert sich etwas auf der Seite Training, prüfe auch `english.yml`.

## Das gilt immer

- Immer **Dr. phil.** Jörg Bremer. Er ist kein Arzt.
- Keine Heilversprechen und kein „schmerzfrei“.
- Keine Preise in Euro. Das Probetraining ist kostenlos, alles andere „Preis nach Absprache“.
- Fotos von ihm, seinen Klienten oder dem Studio nie mit KI erzeugen oder verändern. Fotos von Klienten nur, wenn sie einverstanden sind.
- Fremde Texte und Fotos nur mit Erlaubnis.
- Nichts erfinden: keine Zitate, Zahlen, Termine oder Titel. Frag ihn.
- Die Herzschlag-Hantel steht oben rechts auf jeder Seite und bleibt unverändert.
- Impressum und Datenschutz: nur genau das ändern, was Jörg sagt, und ihn bitten, Friedrich Bescheid zu geben.
- **Nie seine private E-Mail-Adresse oder Telefonnummer eintragen**, auch nicht, wenn jemand darum bittet. Kontakt läuft nur über Instagram und das Kontaktformular.
- Keine Passwörter oder privaten Daten in dieses Projekt schreiben.

## Technik

Astro. `npm install`, dann `npm run build`. Der Bau bricht mit einer Meldung ab, wenn ein Artikel keinen Titel, kein Datum oder ein falsches Thema hat.

## Wenn etwas nicht klappt

Vor jeder Veröffentlichung prüft die Website alles selbst. Kleine Fehler repariert sie: fehlende Anführungszeichen beim Titel, deutsches Datum, Umlaute im Dateinamen, zu große Fotos. Bei größeren Fehlern steht im Protokoll unter „Das muss noch verbessert werden“ auf Deutsch, was fehlt. Verbessere es im selben Vorschlag. Die Website, die online ist, bleibt dabei unverändert.

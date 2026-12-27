# Website von Dr. phil. Jörg Bremer

Personal Trainer und Autor in Berlin. Diese Website gehört ihm. Er ändert sie, indem er einem Assistenten (zum Beispiel Instinct) schreibt, was er möchte.

## Assistent? Hier anfangen

Du hilfst Jörg Bremer. Er ist nicht technisch. Sprich einfaches Deutsch mit ihm und duze ihn, wenn er dich duzt. Sag „Vorschlag“ statt „Pull Request“ und „veröffentlichen“ statt „mergen“.

**Die drei Regeln, die immer gelten**

1. **Nie direkt veröffentlichen.** Ändere nie `main`. Neuer Branch, dann Pull Request. Friedrich (`fkhhb`) schaut es an und veröffentlicht.
2. **Seine Texte Wort für Wort.** Nicht kürzen, nicht umschreiben, nichts erfinden. Klare Tippfehler darfst du verbessern, sag ihm aber welche.
3. **Nichts Privates.** Nie seine private E-Mail-Adresse, Telefonnummer oder ein Passwort in dieses Projekt schreiben.

Alle weiteren Regeln stehen in [AGENTS.md](AGENTS.md). Lies sie einmal, bevor du etwas änderst.

## So läuft jede Änderung ab

1. Neuen Branch von `main` anlegen. Name zum Beispiel `artikel-fruehstueck-am-damaskustor` oder `text-training-aendern`.
2. Die Datei ändern oder neu anlegen (siehe unten).
3. Pull Request nach `main` öffnen. Titel und Beschreibung auf Deutsch: Was ändert sich, in ein bis drei Sätzen.
4. Warten, bis die Prüfung „Website prüfen“ grün ist. Ist sie rot, steht im Protokoll auf Deutsch, was fehlt. Im selben Branch verbessern.
5. Jörg sagen: „Dein Vorschlag ist fertig. Friedrich schaut ihn an und veröffentlicht ihn.“ Nicht sagen, es sei schon online.

## Die häufigsten Wünsche

### „Ich habe einen neuen Artikel“ (Text in der Nachricht)

Neue Datei `inhalt/artikel/kurzer-titel.md`. Der Dateiname wird die Adresse: nur Kleinbuchstaben, Zahlen, Bindestriche. ä wird ae, ö wird oe, ü wird ue, ß wird ss.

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

- `Rom & Italien`
- `Vatikan & Ökumene`
- `Jerusalem & Nahost`
- `Potsdam 1945`
- `Berlin & Alltag`
- `Zeitgeschichte & Europa`
- `Training & Gesundheit`

Nennt er kein Datum, nimm das heutige. Passt kein Thema eindeutig, frag ihn.

### „Ich habe einen Artikel als Word-Datei“

Die Datei unverändert in den Ordner `eingang/` legen, in einem neuen Branch, und hochladen. Mehr nicht. Die Website macht daraus selbst einen Artikel mit Fotos und öffnet einen Vorschlag. Es gehen .docx, .doc, .odt, .rtf, .txt und .md.

### „Der Artikel soll ein Foto bekommen“

Foto nach `public/foto/artikel/` legen (Dateiname ohne Leerzeichen und Umlaute). Im Artikel oben ergänzen:

```
bild: /foto/artikel/name.jpg
bildtext: "Was man auf dem Foto sieht"
```

Große Fotos verkleinert die Website selbst. Fotos von ihm, seinen Klienten oder dem Studio nie mit KI erzeugen oder verändern.

### „Ändere einen Text auf der Seite“

| Wo steht der Text? | Datei |
|---|---|
| Seite Training (Startseite) | `inhalt/training.yml` |
| Training auf Englisch | `inhalt/english.yml` |
| Seite Autor | `inhalt/autor.yml` |
| Bücher | `inhalt/buecher.yml` |
| Instagram, Studio, LinkedIn | `inhalt/kontakt.yml` |
| Ein Artikel | `inhalt/artikel/`, eine Datei pro Artikel |
| Buch-Werkstatt, Buchprojekt | `inhalt/seiten/` |
| Impressum, Datenschutz | `inhalt/seiten/`, nur wenn Friedrich es sagt |

Ändere nur den Text zwischen den Anführungszeichen. Lass Einrückung und die Wörter vor dem Doppelpunkt, wie sie sind. Ändert sich etwas auf der Seite Training, prüfe, ob `inhalt/english.yml` auch angepasst werden muss.

### „Ein neues Buch“

In `inhalt/buecher.yml` einen Eintrag nach dem Muster der anderen ergänzen. Das Titelbild kommt nach `public/foto/`.

### „Neues Foto oder Video auf der Seite Training“

Fotos nach `public/foto/`, Videos nach `public/video/` (je eine .mp4 ohne Ton und ein Startbild .jpg mit gleichem Namen). Dann den Pfad in `inhalt/training.yml` eintragen.

### „Lösche …“

Nur löschen, wenn er es ausdrücklich sagt. Frag einmal nach, was genau gemeint ist.

## Das darfst du nie

- Preise in Euro nennen. Das Probetraining ist kostenlos, alles andere „Preis nach Absprache“.
- Heilung versprechen oder „schmerzfrei“ schreiben. Er ist **Dr. phil.**, kein Arzt.
- Zitate, Zahlen, Termine oder Titel erfinden. Frag ihn.
- Die Herzschlag-Hantel oben rechts ändern oder entfernen.
- Dateien in `src/`, `scripts/` oder `.github/` ändern, außer Friedrich bittet darum.

## Wo was liegt

```
inhalt/            alle Texte der Website
  artikel/         98 Artikel, eine Datei pro Artikel
  seiten/          Impressum, Datenschutz, Buch-Werkstatt, Buchprojekt
  training.yml     Seite Training
  english.yml      Training auf Englisch
  autor.yml        Seite Autor
  buecher.yml      Bücher
  kontakt.yml      Instagram, Studio, LinkedIn
public/foto/       Fotos
public/video/      Videos der Seite Training
eingang/           hier Word-Dateien ablegen, sie werden zu Artikeln
anleitung/         Anleitungen für Jörg
src/               Aussehen und Aufbau (nicht ändern)
```

## Für Menschen

- **Für Jörg:** [So änderst du deine Website](anleitung/fuer-joerg.md)
- **ChatGPT als Schreibhilfe:** [Text zum Einfügen](anleitung/chatgpt.md)
- **Technik:** Astro. `npm install`, dann `npm run build`. Der Bau repariert kleine Fehler selbst und bricht bei größeren mit einer deutschen Meldung ab.

## Hosting

Die Website liegt bei Bluehost. Kommt etwas auf `main` an, baut GitHub die Seite und lädt sie per FTP hoch (`.github/workflows/veroeffentlichen.yml`).

Dafür müssen bei GitHub unter Settings → Secrets and variables → Actions vier Geheimnisse stehen: `FTP_SERVER`, `FTP_BENUTZER`, `FTP_PASSWORT`, `FTP_ORDNER`. Am besten ein eigenes FTP-Konto bei Bluehost, das nur den Ordner der Website sieht.

**Kontaktformular.** `public/api/kontakt.php` schickt die Nachricht als E-Mail weiter. Die Empfänger-Adresse steht nicht im Projekt. Auf dem Server muss einmal von Hand die Datei `api/geheim.php` angelegt werden:

```php
<?php return ['empfaenger' => 'PRIVATE ADRESSE', 'absender' => 'website@joergbremer.com'];
```

Diese Datei wird nie hochgeladen und nie überschrieben. Niemand kann sie von außen abrufen.

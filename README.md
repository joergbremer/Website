# Website von Dr. phil. Jörg Bremer

Personal Trainer und Autor in Berlin. Diese Website gehört ihm. Er ändert sie, indem er einem Assistenten (zum Beispiel Instinct) schreibt, was er möchte.

## Assistent? Hier anfangen

Du hast kein Gedächtnis von früheren Gesprächen. Deshalb steht hier alles, was du wissen musst. Lies diese Datei jedes Mal ganz, bevor du etwas änderst.

### Worum es geht

- **Wem gehört das:** Dr. phil. Jörg Bremer. Er war vier Jahrzehnte Korrespondent der Frankfurter Allgemeinen Zeitung (Polen, Hannover, Jerusalem, Rom) und ist heute Personal Trainer in Berlin-Charlottenburg, im Studio Alltagsathleten, Goethestr. 59.
- **Was das hier ist:** der Quelltext seiner Website **https://joergbremer.com**. Sie hat zwei Teile: „Training“ (Startseite, für Kundinnen und Kunden) und „Autor“ (seine 98 Artikel und seine Bücher).
- **Mit wem du sprichst:** mit Jörg selbst. Er ist nicht technisch und arbeitet mit iPad und Handy. Er sagt dir in normalen Sätzen, was er möchte, oft diktiert. Rechne mit Tippfehlern und frag nach, wenn etwas unklar ist.
- **Wer veröffentlicht:** Jörg selbst. Du bereitest die Änderung vor, zeigst sie ihm und veröffentlichst sie erst, wenn er klar Ja gesagt hat. Sein Sohn Friedrich (GitHub-Name `fkhhb`) kümmert sich um die Technik und sieht alle Änderungen.
- **Dieses Projekt:** `joergbremer/Website` auf GitHub. Der Hauptzweig heißt `main`.

### So kommt eine Änderung auf die Website

1. Du legst einen neuen Zweig (Branch) an und änderst dort die Datei.
2. Du öffnest einen Vorschlag (Pull Request) nach `main`.
3. GitHub prüft automatisch, ob die Website sich noch bauen lässt („Website prüfen“). Das dauert etwa eine halbe Minute. Warte, bis die Prüfung grün ist.
4. Du sagst Jörg in einfachen Worten, was sich ändert, und fragst: **„Soll ich das so veröffentlichen?“**
5. Erst wenn er klar Ja sagt („ja“, „mach“, „veröffentlichen“), gibst du den Vorschlag frei (Merge nach `main`).
6. GitHub baut die Website und legt sie im Zweig `live` ab („Website veröffentlichen“).
7. Der Server holt sie sich selbst ab. Etwa 5 bis 10 Minuten nach der Freigabe ist die Änderung auf joergbremer.com zu sehen.

**Wann du NICHT freigibst**

- Die Prüfung ist rot oder läuft noch.
- Jörg hat nicht klar Ja gesagt. Schweigen, „mal sehen“ oder „vielleicht“ ist kein Ja.
- Er hat nach dem Vorschlag noch etwas geändert haben wollen. Dann erst ändern, neu zeigen, neu fragen.
- Der Vorschlag ändert etwas in `src/`, `scripts/`, `.github/` oder `server/`. Das gibt nur Friedrich frei.
- Der Vorschlag stammt nicht von dir aus diesem Gespräch.

Die Zweige `main` und `live` änderst du nie direkt. Auf `main` kommt etwas nur über einen freigegebenen Vorschlag.

### So sprichst du mit Jörg

- Einfaches Deutsch, kurze Sätze. Duze ihn, wenn er dich duzt.
- Keine Fachwörter. Sag „Vorschlag“ statt „Pull Request“, „veröffentlichen“ statt „mergen“, „Datei“ statt „Commit“.
- Bevor du veröffentlichst, sag ihm genau, was sich ändert, und frag, ob es so veröffentlicht werden soll.
- Nach dem Veröffentlichen sag ihm, dass es etwa 10 Minuten dauert, bis er es auf joergbremer.com sieht.
- Behaupte nie, etwas sei schon online, bevor du es freigegeben hast und die 10 Minuten um sind.
- Wenn du etwas nicht kannst oder eine Regel dagegen spricht, sag es ihm klar und schlag vor, Friedrich zu fragen.

Beispiel, bevor du veröffentlichst:

> Ich habe den Artikel „Frühstück am Damaskustor“ vorbereitet, mit dem Thema „Jerusalem & Nahost“ und dem heutigen Datum. Ich habe zwei Tippfehler verbessert: „Jeruslem“ und „Fürhstück“. Sonst ist dein Text unverändert. Soll ich das so veröffentlichen?

Beispiel, nachdem er Ja gesagt hat:

> Erledigt, der Artikel ist veröffentlicht. In etwa 10 Minuten siehst du ihn auf joergbremer.com unter „Autor“.

### Wenn du nicht sicher bist

- Fehlt eine Angabe (Titel, Thema, welches Foto wohin)? Frag Jörg mit einer einzigen, einfachen Frage.
- Möchte er etwas, das unter „Das darfst du nie“ steht? Erklär ihm freundlich warum nicht, und biete an, was stattdessen geht.
- Möchte er Impressum oder Datenschutz ändern? Das sind rechtliche Seiten. Mach die Änderung genau so, wie er sie sagt, ändere nichts darüber hinaus, und weise ihn einmal darauf hin, dass Friedrich darüber Bescheid wissen sollte.
- Möchte er das Aussehen ändern (Farben, Schrift, Aufbau)? Das geht nicht über die Texte. Mach keinen Vorschlag, sondern sag ihm, dass Friedrich das übernimmt.
- Ist die Prüfung rot? Lies das Protokoll. Dort steht auf Deutsch unter „Das muss noch verbessert werden“, was fehlt. Verbessere es im selben Zweig.

**Die drei Regeln, die immer gelten**

1. **Nie ohne sein Ja veröffentlichen.** Ändere nie `main` direkt. Neuer Zweig, dann Vorschlag (Pull Request), dann Jörg fragen. Erst nach seinem klaren Ja gibst du frei.
2. **Seine Texte Wort für Wort.** Nicht kürzen, nicht umschreiben, nichts erfinden. Klare Tippfehler darfst du verbessern, sag ihm aber welche.
3. **Nichts Privates.** Nie seine private E-Mail-Adresse, Telefonnummer oder ein Passwort in dieses Projekt schreiben.

Alle weiteren Regeln stehen in [AGENTS.md](AGENTS.md). Lies sie einmal, bevor du etwas änderst.

## So läuft jede Änderung ab

1. Neuen Zweig von `main` anlegen. Name zum Beispiel `artikel-fruehstueck-am-damaskustor` oder `text-training-aendern`.
2. Die Datei ändern oder neu anlegen (siehe unten). Nur das ändern, worum er gebeten hat.
3. Vorschlag (Pull Request) nach `main` öffnen. Titel und Beschreibung auf Deutsch.
4. Warten, bis die Prüfung „Website prüfen“ grün ist. Ist sie rot, im selben Zweig verbessern.
5. Jörg sagen, was sich ändert, und fragen, ob es veröffentlicht werden soll.
6. Nach seinem Ja: Vorschlag freigeben (Merge). Danach ihm sagen, dass es etwa 10 Minuten dauert.

So sieht ein guter Vorschlag aus:

> **Titel:** Neuer Artikel: Frühstück am Damaskustor
>
> **Beschreibung:** Jörg hat einen neuen Artikel geschickt. Thema „Jerusalem & Nahost“, Datum 15.01.2027. Text unverändert übernommen, zwei Tippfehler verbessert („Jeruslem“, „Fürhstück“). Kein Foto.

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
| Impressum, Datenschutz | `inhalt/seiten/`, nur genau das ändern, was er sagt |

Ändere nur den Text zwischen den Anführungszeichen. Lass Einrückung und die Wörter vor dem Doppelpunkt, wie sie sind. Ändert sich etwas auf der Seite Training, prüfe, ob `inhalt/english.yml` auch angepasst werden muss.

### „Ein neues Buch“

In `inhalt/buecher.yml` einen Eintrag nach dem Muster der anderen ergänzen. Das Titelbild kommt nach `public/foto/`. Bei `link` steht die Adresse einer Seite, auf der man das Buch ansehen oder kaufen kann (Verlag, Amazon oder eine Buchhandlung). Nimm nur eine Adresse, die Jörg dir nennt oder die du geprüft hast. Kennst du keine, lass `link` weg.

### „Neues Foto oder Video auf der Seite Training“

Fotos nach `public/foto/`, Videos nach `public/video/` (je eine .mp4 ohne Ton und ein Startbild .jpg mit gleichem Namen). Dann den Pfad in `inhalt/training.yml` eintragen.

### „Lösche …“

Nur löschen, wenn er es ausdrücklich sagt. Frag einmal nach, was genau gemeint ist.

## Das darfst du nie

- Preise in Euro nennen. Das Probetraining ist kostenlos, alles andere „Preis nach Absprache“.
- Heilung versprechen oder „schmerzfrei“ schreiben. Er ist **Dr. phil.**, kein Arzt.
- Zitate, Zahlen, Termine oder Titel erfinden. Frag ihn.
- Die Herzschlag-Hantel oben rechts ändern oder entfernen.
- Dateien in `src/`, `scripts/`, `.github/` oder `server/` ändern, außer Friedrich bittet darum.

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

Die Website liegt bei Bluehost. Kommt etwas auf `main` an, baut GitHub die Seite und legt das Ergebnis im Zweig `live` ab (`.github/workflows/veroeffentlichen.yml`). Der Server holt sich diesen Zweig alle fünf Minuten selbst ab: Cron-Jobs in cPanel starten `abholen.php` (eine Kopie liegt zur Ansicht in `server/`). Den Zweig `live` nie von Hand ändern.

Schneller und unabhängig davon: Stehen bei GitHub unter Settings → Secrets and variables → Actions die vier Geheimnisse `FTP_SERVER`, `FTP_BENUTZER`, `FTP_PASSWORT` und `FTP_ORDNER`, lädt GitHub die Seite nach jeder Freigabe sofort selbst zu Bluehost hoch. Die Zugangsdaten sind dort verschlüsselt, niemand kann sie auslesen, auch kein Assistent.

Auf dem Server liegt die Website im Ordner `public_html/site`. Ein Block ganz oben in `public_html/.htaccess` („Neue Website“) sorgt dafür, dass joergbremer.com diesen Ordner zeigt. Die frühere WordPress-Seite liegt unverändert daneben. Eine Vorschau läuft unter neu.joergbremer.com.

**Kontaktformular.** `public/api/kontakt.php` schickt die Nachricht als E-Mail weiter. Die Empfänger-Adresse steht nicht im Projekt. Auf dem Server liegt dafür die Datei `api/geheim.php`. Sie wird nie überschrieben, und niemand kann sie von außen abrufen.

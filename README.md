# Website von Dr. phil. Jörg Bremer

- **Für Assistenten wie Instinct:** [AGENTS.md](AGENTS.md)
- **Für Jörg:** [So änderst du deine Website](anleitung/fuer-joerg.md)
- **ChatGPT als Schreibhilfe:** [Text zum Einfügen](anleitung/chatgpt.md)

Die Texte liegen in `inhalt/`, die Fotos in `public/foto/`. Eine Word-Datei in `eingang/` wird automatisch zum Artikel.

## Hosting

Die Website liegt bei Bluehost. Kommt etwas auf `main` an, baut GitHub die Seite und lädt sie per FTP hoch (`.github/workflows/veroeffentlichen.yml`).

Dafür müssen bei GitHub unter Settings → Secrets and variables → Actions vier Geheimnisse stehen: `FTP_SERVER`, `FTP_BENUTZER`, `FTP_PASSWORT`, `FTP_ORDNER`. Am besten ein eigenes FTP-Konto bei Bluehost, das nur den Ordner der Website sieht.

**Kontaktformular.** `public/api/kontakt.php` schickt die Nachricht als E-Mail weiter. Die Empfänger-Adresse steht nicht im Projekt. Auf dem Server muss einmal von Hand die Datei `api/geheim.php` angelegt werden:

```php
<?php return ['empfaenger' => 'PRIVATE ADRESSE', 'absender' => 'website@joergbremer.com'];
```

Diese Datei wird nie hochgeladen und nie überschrieben. Niemand kann sie von außen abrufen.

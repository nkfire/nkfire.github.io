# nkfire.github.io

Personal software projects and documentation • Astro, TypeScript, German and English.

## Lokal testen

Node.js 24 verwenden. Mit `npm ci` installieren und mit `npm run dev` starten.
`npm run build` erzeugt die statischen Seiten in `dist/`. Mit `npm run preview` prüfen.

## Pflege

- `src/projects.ts` enthält Projektdaten in der Reihenfolge Deutsch, Englisch.
- `src/pages/[...path].astro` erzeugt die Startseite und die Projektseiten in beiden Sprachen.
- Bei neuen Projekten die Zuordnung für Grafik und Demo ergänzen.
- Die Demos in `Incidents.astro` und `Heating.astro` verwenden ausschließlich Beispieldaten. Die simulierte Heizkurve dient der Illustration.
- Der Farbmodus folgt zunächst dem System. Eine manuelle Auswahl bleibt im Browser gespeichert.

## Veröffentlichung

Entwicklung auf `develop`. Der Workflow baut dort nur. Bei einem Push auf `main` wird nach erfolgreichem Build auf GitHub Pages veröffentlicht. In Settings → Pages muss GitHub Actions ausgewählt sein.
Vor der ersten Freigabe Inhalt, Impressum und Datenschutz prüfen. Keine privaten Konfigurationsdateien oder Messdaten einchecken.

## Projektinformationen

Bei jedem Build liest Astro die Versionsnummer aus der öffentlichen ext_emconf.php von rescue_reports/main. Bei Netzwerkfehlern zeigt die Seite den gekennzeichneten Dokumentationsstand. Änderungen im Quellprojekt werden beim nächsten Website-Build sichtbar.

Für die private Integration kann die zur Anzeige bestimmte Versionsnummer als GitHub-Actions-Variable HEATING_VERSION (Format 0.13.0) gesetzt werden. Ohne Variable erscheint der dokumentierte Stand. Keine privaten Tokens oder Dateien einbinden. Versionsnotizen und Voraussetzungen in src/components/ProjectInfo.astro redaktionell pflegen. Die vier Screenshots unter public/ zeigen die interaktiven Beispieldaten der Website.

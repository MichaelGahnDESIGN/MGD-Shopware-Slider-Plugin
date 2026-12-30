# Änderungen

## [2.5.13] - 2026-12-30

- Der Knopf „Jetzt aktualisieren“ bringt das Update jetzt sicher zu Ende, auch wenn automatische Updates aus sind (Baukasten 1.37.1).

## [2.5.12] - 2026-12-30

- Baukasten 1.37.0: Updates kommen jetzt direkt von theme.michael-gahn.de. Automatische Updates sind aus, bis du sie mit deinem Konto einschaltest. Von Hand aktualisieren geht immer ohne Konto.

## [2.5.11] - 2026-12-26

- Baukasten 1.34.0: Updates tragen jetzt ein digitales Wasserzeichen, damit Originaldateien erkennbar bleiben. Dein Plugin läuft wie bisher ohne Konto weiter.

## [2.5.10] - 2026-12-24

- Baukasten 1.33.0: Die freiwillige Integritätsmeldung sendet nur noch einen Gesamt-Wert der Programmdateien (keine Dateinamen). Neu: Hinweise zu Lizenz und Diensten (MGD-HINWEISE.md). Dein Plugin läuft wie bisher ohne Konto weiter.

## [2.5.9] - 2026-12-16

- Neu: Einmal am Tag wird geprüft, ob die Dateien des Plugins noch dem Original entsprechen. Weicht etwas ab, bekommst du einen Hinweis im Admin und eine E-Mail. Es wird nichts abgeschaltet. Baukasten 1.32.0.

## [2.5.8] - 2026-12-13

- Neuer Baukasten 1.25.0: Wenn der Lizenzserver mal nicht erreichbar ist, bleibt Pro jetzt 7 Tage lang an (vorher 2 Tage). Danach läuft das Plugin mit den Free-Funktionen weiter.
- Klarere Hinweise im Lizenzmenü, zum Beispiel bei zu vielen Domains.

## [2.5.7] - 2026-12-13

- Neues Design für MGD Tools: übersichtliche Lizenz-Karte mit Dein Stand, Free-Lizenz einklappbar. Baukasten 1.24.0. Dein Shop (das, was Kunden sehen) ändert sich nicht.

## [2.5.6] - 2026-12-12

- Gemeinsamer MGD-Baukasten 1.23.0: kleine Verbesserungen bei der Konto-Verbindung und bei Link-Farben im Admin. Dein Shop (das, was Kunden sehen) ändert sich nicht.

## [2.5.5] - 2026-12-03

- Einheitlicher Seitenkopf, Lizenzkarte mit Free-Schlüssel, Farben nur Schwarz/Weiß/Rot (Baukasten 1.22.1).
- Rahmenfarbe des Sliders ist jetzt neutrales Grau (passt zu Schwarz/Weiß/Rot).

## [2.5.4] - 2026-12-03

- Ruhigeres MGD-Design ohne KI-Look, eigene Primärfarbe auf Knöpfen und Links hell und dunkel lesbar (Baukasten 1.21.9).

## [2.5.3] - 2026-12-03

- Dunkel-Modus: Fokusrahmen im Katalog gut sichtbar (Baukasten 1.21.6).

## [2.5.2] - 2026-12-03

- Dunkel-Modus: Knöpfe auch unter der Maus gut lesbar (Baukasten 1.21.4).

## [2.5.1] - 2026-12-03

- Dunkel-Modus: alle Knöpfe und Schilder gut lesbar, Umschalter größer (Baukasten 1.21.2).

## [2.5.0] - 2026-12-03

- Einheitliches MGD-Design mit Hell/Dunkel und Umschalter, Konto-Karte ganz oben (Baukasten 1.21.1).

## [2.4.0] - 2026-12-02

- Neue Karte Konto: Shop mit dem Kundenkonto auf theme.michael-gahn.de verbinden (Baukasten 1.20.0).

## [2.2.0] - 2026-11-28

- Baukasten 1.17.0: Anmeldung auch bei Update und Aktivieren, Farbwähler-Verbesserungen.

## [2.1.4] - 2026-11-27

- Kit 1.16.1: inaktive Plugins in der Übersicht, Weitere Plugins vollständig.

## [2.1.3] - 2026-11-26

- MGD Tools: Plugins an- und abschalten, Lizenz je Plugin.

## [2.1.1] - 2026-11-25

- Aktueller Baukasten, einheitliche Version.

## 1.6.0

- Brückenversion: Das Plugin nutzt jetzt den gemeinsamen Baukasten von theme.michael-gahn.de (Ordner `src/Kit`).
- Neue Admin-Seite unter Einstellungen > Erweiterungen > MGD Slider mit Info, Updates (Knopf „Jetzt aktualisieren“), Weitere Plugins und dem Schalter „Installation melden“.
- Die Installation meldet sich bei Installieren, Aktivieren und Update, danach einmal am Tag über eine geplante Aufgabe. Beim Deinstallieren wird der Eintrag auf der Plattform gelöscht.
- Ohne Shop-Cron meldet sich die Installation auch beim Öffnen der Administration (höchstens einmal am Tag).
- Die alte eigene Meldung (Dienst, Aufgabe, Einstellungskarte) wird nicht mehr angemeldet. Die Dateien bleiben noch liegen und fliegen in der Endversion raus.
- Nach dem Update: `bin/console cache:clear`, dann `bin/console scheduled-task:register`.
- Der Slider selbst ist unverändert.

## 1.5.1

- Fix: Der Schalter „Installation melden“ erkennt jetzt auch Werte, die per Konsole als Text gespeichert wurden („false“, „0“). Vorher hat „false“ als Text wie „an“ gewirkt.

## 1.5.0

- Neu: Install-Meldung (Free-Lizenz). Meldet sich höchstens einmal am Tag bei theme.michael-gahn.de (Plugin, Version, Shopsystem, Domain, zufällige ID). Abschaltbar in den Einstellungen.
- Gemeldet wird beim Installieren, Aktivieren und Aktualisieren, danach täglich per geplanter Aufgabe. Ohne Shop-Cron passiert das beim Öffnen der Administration.
- Schalter „Installation bei Michael Gahn DESIGN melden“ in den Plugin-Einstellungen, ab Werk an. Abgeschaltet wird der Eintrag auf der Plattform gelöscht.
- Der Slider läuft immer voll weiter, auch ohne Plattform.

## 1.4.0

- Neue Versionsnummer 1.4.0: Alle MGD-Produkte haben jetzt die gleiche Version.
- Slider-Kern abgeglichen: Button-Höhe korrigiert, Beschriftungen der Knöpfe lassen sich übersetzen (sonst Deutsch).
- Pro-Lizenz und Update-Kanal: gibt es noch nicht.

## 0.1.2 (Pre-Release)

- Wartungs-Release. Am Slider selbst hat sich nichts geändert.
- Mit `plugin:update` in der MGD-Demo-Shopware eingespielt. Damit ist der Update-Weg in der Demo jetzt geprüft.
- Tests: `tests/run.php` und `tests/slider.test.js` grün.

## 0.1.1 (Pre-Release)

- Das gebaute Admin-Paket ist jetzt im ZIP (0.1.0 hatte es nicht). Gebaut in einer sauberen Umgebung (Shopware 6.7.2.2).
- Admin-Formular lokal getestet: Klassisch-Slider anlegen geht, beim 6. Slider kommt die deutsche Limit-Meldung.
- Zähler "Angelegt: x / 5" im Formular korrigiert.
- Hinweistexte ohne Versionsnummer.
- In der MGD-Demo-Shopware (6.7.15.1) installiert und geprüft: Klassisch und Prime im Browser (breit und schmal), Tastatur, Pause-Knopf, Limit 5.
- Weiter offen: Bearbeiten im Admin, Pro-Lizenz, plugin:update in der Demo.

## 0.1.0 (Pre-Release)

- Läuft in Shopware 6.7.2.2 (lokal getestet): installieren, Slider Klassisch und Prime im Shop anzeigen.
- Neu: Konsolen-Befehle `mgd:slider:create`, `mgd:slider:list`, `mgd:slider:delete`.
- Neu: Admin-Formular im Erlebniswelten-Element zum Anlegen (Klassisch mit Slides, Prime mit Quelle und Anzahl). In 0.1.0 ohne gebautes Admin-Paket, ab 0.1.1 enthalten.
- Neu: Admin-API zum Löschen, Rechteprüfung für die Admin-API.
- Limit von 5 Slidern (Free) wird auf dem Server geprüft, mit deutscher Meldung. Sperre gegen gleichzeitiges Anlegen.
- CSS und JS werden pro Seite nur einmal geladen.
- Handy: feste Höhe, Text wird nicht mehr abgeschnitten. Stärkerer Verlauf unter dem Text (Lesbarkeit).
- Barrierefrei: Tastatur, Pause-Knopf, reduzierte Bewegung, ohne JS bleibt Slide 1 stehen.
- Tests: `tests/run.php` (PHP) und `tests/slider.test.js` (Node).
- Nicht getestet: Admin-Formular, MGD-Demo-Shopware, Pro-Lizenz, Bearbeiten im Admin (kommt 0.2.0).

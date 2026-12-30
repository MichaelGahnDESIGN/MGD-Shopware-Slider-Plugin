# Datenschutz: MGD Slider (Shopware 6)

**Entwurf, bitte anwaltlich prüfen lassen.** Grundlage ist nur der Programmcode. Was auf den Gegenstellen (Servern) passiert, wurde nicht geprüft.

## Kurz gesagt

- Besucher- und Kundendaten werden laut Code nicht an andere Stellen gesendet.
- Automatische Updates sind **ab Werk aus**. Erst wenn du sie einschaltest, meldet sich das Plugin bei theme.michael-gahn.de.

## Welche Daten werden gespeichert?

| Daten | Wo |
|---|---|
| Deine Slider und deren Einstellungen | Tabelle `mgd_slider` in der Shop-Datenbank |
| Zufällige Installations-ID, Schlüssel, Zwischenspeicher | Shopware-Konfiguration |
| Bilder für die Liste „Weitere Plugins“ | Ordner `var/mgd-kit` |

## Was passiert beim Deinstallieren?

- Der Eintrag auf der Plattform wird gelöscht (wenn sie erreichbar ist).
- Mit „Daten behalten“ bleiben deine Slider.
- Ohne „Daten behalten“ werden die Tabelle `mgd_slider` und die Einträge des gemeinsamen Grundbausteins entfernt.

## Was geht wohin?

Alle Verbindungen in dieser Tabelle startet der Server deines Shops. Die Gegenstelle sieht dabei technisch bedingt die IP-Adresse des Servers und eine Programmkennung.

| Zweck und Zeitpunkt | Ziel-Adresse | Gesendete Angaben |
|---|---|---|
| Automatische Updates, nur wenn du sie einschaltest: beim Einschalten, Installieren, Aktivieren, Aktualisieren, dann höchstens 1x am Tag | `https://theme.michael-gahn.de/api/v1/updates/mgd-slider-shopware.json` | Installations-ID, Shopsystem, Shop-Domain, Plugin-Version, später zusätzlich der vergebene Schlüssel |
| Abmelden: Schalter aus oder Deinstallation | `https://theme.michael-gahn.de/api/v1/installs` | Produktname, Installations-ID, Schlüssel |
| Klick auf „Jetzt prüfen“ (geht auch mit ausgeschaltetem Schalter) | `https://theme.michael-gahn.de/plugin-updates/mgd-slider-shopware.json` | keine Shopdaten |
| Update herunterladen, nur auf Klick | `https://theme.michael-gahn.de/download/paket/…`, ersatzweise `github.com` | keine Shopdaten |
| Liste „Weitere Plugins“ samt Bildern | `https://theme.michael-gahn.de/api/v1/recommendations/shopware6.json` | keine Shopdaten |
| Konto verbinden: Statusabfrage, Verbinden und Trennen | `https://theme.michael-gahn.de/api/connect/…` | Produktname, Installations-ID, Schlüssel. Beim Verbinden ruft die Plattform zur Bestätigung deinen Shop auf. |

- Lizenzprüfung (`https://theme.michael-gahn.de/api/license/verify`): Der Grundbaustein kann sie. Ob sie in diesem Plugin eingeschaltet ist, wurde **nicht geprüft**. Wenn ja, werden Lizenzschlüssel und Shop-Domain gesendet.
- Eine Feedback-Funktion wurde im Code nicht gefunden.

**Abschalten:** In der Verwaltung des Plugins den Schalter „Automatische Updates“ ausschalten.

## Cookies und Browser-Speicher

- Shop-Besucher: Im Plugin-Code wurden keine Cookies und kein Browser-Speicher gefunden.

## Textbaustein für die Datenschutzerklärung

> **Bilder- und Produktslider**
> Verantwortlich ist [Name und Anschrift]. Wir nutzen in unserem Shop die Erweiterung „MGD Slider“, um Inhalte als Karussell anzuzeigen. Die Anzeige erfolgt durch unseren eigenen Shop. Dabei werden keine zusätzlichen Daten von Ihnen an den Anbieter der Erweiterung übermittelt.

Prüfe deine Slider-Inhalte: Bindest du selbst Bilder oder Videos von fremden Adressen ein, gehört das zusätzlich in die Erklärung.

## Nicht geprüft

- Speicherdauer, Protokolle und Empfänger auf theme.michael-gahn.de und GitHub.
- Ob die Lizenzprüfung eingeschaltet ist.

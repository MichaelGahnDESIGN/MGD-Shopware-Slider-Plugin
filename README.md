# MGD Slider für Shopware 6

**Release 2.1.4.** Das Plugin läuft in einer Test-Shopware (6.7.2.2, lokal) und in der MGD-Demo-Shopware (6.7.15.1). Bitte trotzdem noch nicht in einem echten Shop einsetzen.

## Neu ab Version 2.5.5

- Jede MGD-Seite hat oben denselben Kopf mit Umschalter **Automatisch · Hell · Dunkel** und dem Knopf **Jetzt prüfen**.
- Es gibt eine **Lizenzkarte**. Dort siehst du deinen kostenlosen Schlüssel (verdeckt, mit Klick auf **Anzeigen** sichtbar).

## Was ist das?

Ein Slider (Bilder zum Durchblättern) für die Erlebniswelten in Shopware. Es gibt zwei Arten:

- **Klassisch:** Du legst die Slides selbst an. Jede Slide hat ein Bild. Text und Button sind freiwillig.
- **Prime:** Die Slides entstehen von allein aus den Artikeln deines Shops. Du sagst nur, wie viele (1 bis 12) und welche Quelle: zufällig oder meistverkauft.

In der kostenlosen Version darfst du **5 Slider** anlegen. Beim sechsten kommt die Meldung: "Das Limit von 5 Slidern ist erreicht." Eine Pro-Version mit unbegrenzten Slidern ist geplant. Die Lizenz-Prüfung gibt es in diesem Release noch nicht.

## Das brauchst du

- Shopware 6.7
- Zugang zum Server (Terminal), um das Plugin zu installieren

## Installation, Schritt für Schritt

1. ZIP von der Release-Seite laden (Datei `MgdSlider-2.1.4.zip`).
2. Prüfsumme prüfen (siehe unten). So weißt du, dass die Datei echt ist.
3. ZIP entpacken. Es entsteht der Ordner `MgdSlider`.
4. Ordner nach `custom/plugins/MgdSlider` im Shop kopieren.
5. Im Shop-Ordner diese Befehle nacheinander ausführen:

```
bin/console plugin:refresh
bin/console plugin:install --activate MgdSlider
bin/console assets:install
bin/console theme:compile
bin/console cache:clear
```

6. Bei einem Update später zusätzlich: `bin/console plugin:update MgdSlider`.

### Prüfsumme prüfen

Auf dem Mac oder Linux: `shasum -a 256 MgdSlider-2.1.4.zip`. Die Zahl muss gleich der Zahl in der Datei `MgdSlider-2.1.4.zip.sha256` sein.

## Slider anlegen

### Variante A: Im Admin (Erlebniswelten)

Das gebaute Admin-Paket liegt im ZIP. Du musst nichts bauen.

1. Erlebniswelt öffnen und das Element "MGD Super-Slider" einfügen.
2. Auf das Zahnrad am Element klicken (Element-Einstellungen). Dort steht "Neuen Slider anlegen".
3. Name eintragen, Art wählen (Klassisch oder Prime) und auf "Slider anlegen" klicken.
4. Bei Klassisch: Bild-Adresse (URL) pro Slide eintragen. Das Bild muss im Netz oder im Shop liegen, zum Beispiel `/media/...`.
5. Der neue Slider ist danach schon im Element ausgewählt. Erlebniswelt speichern.

### Variante B: Per Konsole

```
bin/console mgd:slider:create "Mein Prime Slider" --mode=prime --prime-source=bestseller --prime-count=6
bin/console mgd:slider:create "Mein Slider" --config-file=slider.json
bin/console mgd:slider:list
bin/console mgd:slider:delete <ID>
```

Die Datei `slider.json` enthält die Einstellungen. Beispiel:

```
{"autoplay": true, "interval": 4000, "slides": [
  {"image": "/media/bild1.jpg", "alt": "Beschreibung", "title": "Überschrift", "buttonLabel": "Mehr", "buttonUrl": "/"}
]}
```

## Barrierefreiheit

- Bedienung mit der Tastatur: Pfeil links/rechts, Pos1 und Ende. Alle Knöpfe sind mit Tab erreichbar.
- Wechselt der Slider von selbst, gibt es einen Pause-Knopf.
- Wer im System "Bewegung reduzieren" eingestellt hat, bekommt keinen automatischen Wechsel.
- Auf dem Handy gibt es Wischen statt Pfeile.
- Keine externen Schriften, kein CDN. Alles liegt im Plugin.

## Was geprüft wurde und was nicht

Geprüft in der MGD-Demo-Shopware (6.7.15.1, PHP 8.4): Installieren und aktivieren, Slider Klassisch und Prime per Konsole anlegen, Anzeige im Browser breit und schmal, Tastatur und Pause-Knopf beim Klassisch-Slider, Limit 5 (der 6. wird abgelehnt). Das Update eines schon installierten Plugins (`plugin:update`) wurde dort nicht geprüft.

Zusätzlich geprüft (lokal, Shopware 6.7.2.2 in Docker):

- Installieren und aktivieren, Tabelle wird angelegt.
- Slider Klassisch und Prime werden im Shop angezeigt (breit und schmal im Browser).
- Limit 5: der sechste wird abgelehnt (Konsole und API).
- Admin-Formular: Slider (Klassisch) anlegen und die Limit-Meldung beim 6. Slider. Prime anlegen im Formular und Speichern der Erlebniswelt habe ich nicht im Browser durchgeklickt (Prime per Konsole/API geprüft).
- Tastatur, Pause-Knopf, "Bewegung reduzieren" (letzteres mit simulierter Einstellung).
- Automatische Tests: `php tests/run.php` und `node --test tests/`.

**Nicht geprüft / noch offen:**

- Slider im Admin bearbeiten oder löschen (kommt später, bis dahin Konsole).
- Bilder aus der Shopware-Medienverwaltung auswählen (aktuell nur Bild-Adresse).
- Pro-Lizenz und Lizenz-Prüfung.
- Screenreader-Test mit echtem Gerät.

## Deinstallation

`bin/console plugin:uninstall MgdSlider` löscht auch die Slider-Daten. Willst du die Daten behalten: `bin/console plugin:uninstall MgdSlider --keep-user-data`.

## Hilfe und Fehler melden

Bitte als Issue in diesem Repository melden. Das ist keine Rechtsberatung: Die Lizenzfrage wird noch geprüft (siehe LICENSE).

## MGD-Verwaltung: an- und ausschalten, Lizenz

In der Administration unter **Einstellungen > Erweiterungen > MGD Slider** findest du die MGD-Seite des Plugins:

- **Aktivieren / Deaktivieren:** Du kannst das Plugin dort an- oder ausschalten. Deine Slider bleiben dabei erhalten.
- **Lizenz:** Hier steht, ob du die kostenlose Version (Free) nutzt. Eine Pro-Lizenz für den Slider gibt es noch nicht.

## Datenschutz

Der Slider setzt keine eigenen Cookies und braucht keine Besucherdaten. Bilder und Skripte kommen vom eigenen Shop-Server.

Nur wenn der Schalter "Installation melden" an ist (ab Werk), meldet sich das Plugin höchstens einmal am Tag bei theme.michael-gahn.de: Plugin, Version, Shopsystem, Domain und eine zufällige ID. Die Update-Prüfung ruft ebenfalls theme.michael-gahn.de auf. Abgeschaltet läuft der Slider genauso weiter.

<!-- MGD-RELATED:START -->
## Skill-Empfehlungen

## Verwandte MGD Projekte

<details><summary>Alle MGD-Skills und Werkzeuge anzeigen</summary>

| Projekt | Befehl | Wofür |
|---|---|---|
| [MGD_Todo_SKILL](https://github.com/MichaelGahnDESIGN/MGD_Todo_SKILL) | `/todo` | Aufgabenliste in einer HTML-Datei, dazu /board, /wissen, /fragenkatalog, /prozesse |
| [MGD_DEV_SKILL](https://github.com/MichaelGahnDESIGN/MGD_DEV_SKILL) | `/dev` | Release, Sync, Backup, Cleanup, Tests und Wissensdokumentation |
| [MGD_Autopilot_SKILL](https://github.com/MichaelGahnDESIGN/MGD_Autopilot_SKILL) | `/autopilot` | Projektziele sicher unbeaufsichtigt abarbeiten |
| [MGD_Backup_SKILL](https://github.com/MichaelGahnDESIGN/MGD_Backup_SKILL) | `/backup` | Backups lokal, NAS und Cloud mit Prüfsummen |
| [MGD_AI-Thread](https://github.com/MichaelGahnDESIGN/MGD_AI-Thread) | `/thread` | Ehrliche Übergabe, bevor das Kontextfenster voll ist |
| [MGD_ProjectClean_SKILL](https://github.com/MichaelGahnDESIGN/MGD_ProjectClean_SKILL) | `/projectclean` | Abschluss und Aufräumen: Version, Tests, Commit, Doku, Backup |
| [MGD_Living-Documentation](https://github.com/MichaelGahnDESIGN/MGD_Living-Documentation) | `/doku` | Lebendige Dokumentation: keine Entscheidung geht verloren |
| [MGD_BugReport_SKILL](https://github.com/MichaelGahnDESIGN/MGD_BugReport_SKILL) | `/bugreport` | Handbuch für Bug-Reports, Feedback und QA in Apps |
| [MGD_AI-PlayTest_SKILL](https://github.com/MichaelGahnDESIGN/MGD_AI-PlayTest_SKILL) | `/playtest` | Test aus Nutzerperspektive für KI-gebaute Funktionen |
| [MGD_AI-Testaccount_SKILL](https://github.com/MichaelGahnDESIGN/MGD_AI-Testaccount_SKILL) | `/testaccount` | Testkonten per Plus-Adresse mit klaren Sicherheitsregeln |
| [MGD_Software-Updater_SKILL](https://github.com/MichaelGahnDESIGN/MGD_Software-Updater_SKILL) | `/software-updater` | Update-Systeme planen und umsetzen |
| [MGD_Divi5-Dev_SKILL](https://github.com/MichaelGahnDESIGN/MGD_Divi5-Dev_SKILL) | `/divi` | WordPress und Divi 5: Animationen, Plugins, Child-Themes |
| [MGD_JTL-OPC_SKILL](https://github.com/MichaelGahnDESIGN/MGD_JTL-OPC_SKILL) | `/jtl-opc` | JTL-Shop-5-Seiten im OnPage Composer automatisch befüllen |
| [MGD-SEO](https://github.com/MichaelGahnDESIGN/MGD-SEO) | `/seo` | SEO-Skill mit lokalem Prüfkern |
| [MGD-Motion-Graphics-Video-Skill](https://github.com/MichaelGahnDESIGN/MGD-Motion-Graphics-Video-Skill) | `/mgd-video` | Reels, YouTube, Werbefilme und Animationen |
| [MGD-Foundry-VTT_Skill](https://github.com/MichaelGahnDESIGN/MGD-Foundry-VTT_Skill) | `/vttl-notizbuch` | Foundry VTT und D&D-Notizbücher |
| [MGD_AI-Basic-Projektordner_TOOL](https://github.com/MichaelGahnDESIGN/MGD_AI-Basic-Projektordner_TOOL) | `Vorlage` | Projektordner für ChatGPT Codex, Cowork und Claude Code |
| [MGD_Docker_Projektbuilder](https://github.com/MichaelGahnDESIGN/MGD_Docker_Projektbuilder) | `Generator` | Docker-Plattform-Gerüste aus sechs Fragen |
| [MGD_Claude-Codex_MCP](https://github.com/MichaelGahnDESIGN/MGD_Claude-Codex_MCP) | `MCP` | Lokales MCP für Aufgaben, Chat und Übergaben zwischen KI-Agenten |

</details>

Mit `/skill-update` (im Todo-Skill) holst du alle lokal installierten MGD-Skills auf den neuesten Stand.
<!-- MGD-RELATED:END -->

Alle MGD-Plugins für WordPress, Shopware, JTL und Shopify findest du im Katalog: [theme.michael-gahn.de/plugins](https://theme.michael-gahn.de/plugins).

<!-- MGD-USAGE-SUPPORT:START -->
> [!CAUTION]
> **Nutzung auf eigene Gefahr**
>
> Die Nutzung dieses Projekts erfolgt auf eigene Verantwortung. Prüfe Funktionen, Anleitungen und Ergebnisse für deinen konkreten Einsatzzweck und sichere betroffene Daten vor Änderungen. Tests und Beispiele können nicht alle Systemumgebungen und Anwendungsfälle abdecken.

> [!TIP]
> **Support durch Michael Gahn DESIGN**
>
> Unterstützung bei Einrichtung, individuellen Anpassungen und Fehleranalyse erhältst du bei [Michael Gahn DESIGN](https://michael-gahn.de/kontakt/) oder per E-Mail an [Anfrage@Michael-Gahn.de](mailto:Anfrage@Michael-Gahn.de). Der Support kann kostenpflichtig sein; Umfang und Kosten werden vorab abgestimmt.
<!-- MGD-USAGE-SUPPORT:END -->

<!-- MGD-LEGAL -->
---

## Lizenz

Dieses Plugin ist proprietär (alle Rechte vorbehalten). Die Bedingungen stehen in der Datei [LICENSE](LICENSE).

## Impressum

**Angaben gemäß § 5 DDG (Digitale-Dienste-Gesetz)**

Michael Gahn DESIGN  
Michael Gahn  
Dr.-Theodor-Brugsch Str. 12  
08529 Plauen  
Sachsen  
Deutschland

Tel.: +49 (0) 151 59156639  
E-Mail: Anfrage@Michael-Gahn.de

Umsatzsteuer-Identifikationsnummer gemäß § 27 a Umsatzsteuergesetz:  
Ust-ID: DE288143343

Wir sind zur Teilnahme an einem Streitbeilegungsverfahren vor einer Verbraucherschlichtungsstelle weder verpflichtet noch bereit.

**Redaktionell verantwortlich:**

Michael Gahn DESIGN  
Michael Gahn  
Dr.-Theodor-Brugsch Str. 12  
08529 Plauen  
Sachsen  
Deutschland

Tel.: +49 (0) 151 59156639  
E-Mail: Anfrage@Michael-Gahn.de
<!-- /MGD-LEGAL -->


## Lizenzvertrag und Dienste (Entwurf)

Dieses Produkt ist proprietär und steht unter dem **MGD-Lizenzvertrag**: https://theme.michael-gahn.de/lizenzvertrag (ab Veröffentlichung). Updates und Support: Konto auf https://theme.michael-gahn.de, Bedingungen unter /nutzungsbedingungen. Die kostenlosen Funktionen laufen auch ohne Konto weiter.

_Entwurf, anwaltlich zu prüfen._

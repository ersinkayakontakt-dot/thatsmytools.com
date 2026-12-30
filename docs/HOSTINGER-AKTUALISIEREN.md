# Website bei Hostinger aktualisieren

Kurzfassung: Die Website muss **gebaut** werden, und hochgeladen wird
anschließend **nur der Inhalt von `dist/`** — nicht das Repository.

Das ist der Punkt, an dem es am häufigsten schiefgeht. `src/` enthält
`.astro`-Dateien, die kein Webserver versteht. Erst `npm run build` macht
daraus fertiges HTML.

---

## Was wohin gehört

| Im Repository | Auf dem Server |
|---|---|
| `src/`, `scripts/`, `docs/`, `package.json` | gehört **nicht** auf den Server |
| `public/` | landet über den Build automatisch in `dist/` |
| `dist/` (wird gebaut, nicht versioniert) | **das** kommt in `public_html` |

Und umgekehrt: Zwei Dinge leben nur auf dem Server und dürfen bei keiner
Aktualisierung überschrieben oder gelöscht werden.

| Nur auf dem Server | Warum |
|---|---|
| `sh24-config.php` (oberhalb von `public_html`) | private Einstellungen, seit 30.12.2026 der Speicherort, später SMTP-Zugangsdaten (Rechte 600) |
| `sh24-daten/` (oberhalb von `public_html`) | hochgeladene Wohnungsfotos, eingegangene Anfragen und Nachfrageregister (Rechte 700) |

Beide liegen außerhalb des Zielordners der Deployments. Die alten Orte
`api/config.local.php` und `api/_storage/` schließen beide Wege unten weiter aus.

---

## Weg A: PowerShell vom eigenen Rechner (empfohlen für den Anfang)

Voraussetzung: Node.js ist installiert, das Repository liegt lokal.
Zusätzliche Software wird **nicht** gebraucht, kein FileZilla, kein WinSCP.

### Die geprüften Werte für schnellhelfer24.de (Stand 26.09.2026)

```powershell
.\scripts\deploy.ps1 -Server srv2025.hstgr.io -Benutzer u906625645.schnellhelfer24 -Zielverzeichnis /
```

Drei Fallen stecken in dieser Zeile. Jede hat beim ersten Anlauf zugeschlagen:

**1. Nicht `ftp.schnellhelfer24.de` als Server.** Der Name zeigt zwar auf
einen Hostinger-Rechner, aber dessen FTPS-Zertifikat ist auf `*.hstgr.io`
ausgestellt. Windows lehnt die Verbindung deshalb ab:
„Das Remotezertifikat ist laut Validierungsverfahren ungültig."
Das Zertifikat ist in Ordnung – nur der Name passt nicht dazu.

Den richtigen Namen findet man notfalls im Kopf einer Mail, die der Server
verschickt hat: Dort steht `Received: from srvNNNN.main-hosting.eu`. Der
gleichnamige `hstgr.io`-Eintrag zeigt auf denselben Rechner und passt zum
Zertifikat. Hier: `srv2025.hstgr.io` → `92.113.22.154`.

**Niemals** die Zertifikatsprüfung abschalten, um das zu umgehen. Über diese
Verbindung geht das FTP-Passwort.

**2. `-Zielverzeichnis /`, nicht `/public_html`.** Der domainspezifische
FTP-Zugang startet bereits in `public_html`. Mit `/public_html` landeten die
Dateien in `public_html/public_html`. Im Zweifel vorher auflisten lassen –
sind `index.html` und `api` direkt sichtbar, ist `/` richtig.

**3. Der Benutzername ist nicht der aus der Doku.** Er steht im hPanel unter
Dateien → FTP-Konten und sieht bei jedem Konto anders aus.

### Wenn einzelne Dateien mit „450" scheitern

Hostinger begrenzt gleichzeitige FTP-Verbindungen, und das Skript baut je
Datei eine neue auf. Bei über 200 Dateien läuft man in dieses Limit; der
Server meldet dann „450 Datei nicht verfügbar", obwohl mit der Datei nichts
ist. Am 26.09.2026 traf das 61 von 229 Dateien – einen zusammenhängenden
Block Bilder.

Das Skript versucht seither **jede Datei bis zu dreimal** mit 1 und 3
Sekunden Pause. Damit lief derselbe Stand im zweiten Anlauf vollständig
durch. Bleiben trotzdem Dateien übrig, hilft ein erneuter Aufruf – das
Skript überschreibt und löscht nichts.

Ein Abbruch mitten in der Übertragung macht die Website nicht kaputt: Die
alten Dateien bleiben liegen, und alte HTML-Seiten verweisen auf alte
Bildnamen, die weiterhin vorhanden sind.

### Einmalig: FTP-Zugang im hPanel holen

1. hPanel öffnen → **Dateien** → **FTP-Konten**
2. Dort stehen **FTP-IP / Hostname**, **FTP-Benutzername** und das
   Verzeichnis. Falls noch kein Konto existiert, eines anlegen.
3. Verzeichnis notieren. Bei einer einzelnen Domain ist das meist
   `/public_html`, bei mehreren
   `/domains/schnellhelfer24.de/public_html`.

### Bei jeder Aktualisierung

Zuerst immer ein Probelauf. Der zeigt nur an, was passieren würde:

```powershell
cd C:\Pfad\zum\Projekt

git pull

.\scripts\deploy.ps1 `
  -Server ftp.schnellhelfer24.de `
  -Benutzer u123456789.deploy `
  -Zielverzeichnis /public_html `
  -Probelauf
```

Sieht die Liste richtig aus, dasselbe ohne `-Probelauf`:

```powershell
.\scripts\deploy.ps1 `
  -Server ftp.schnellhelfer24.de `
  -Benutzer u123456789.deploy `
  -Zielverzeichnis /public_html
```

Das Passwort wird abgefragt und nirgends gespeichert. Es steht damit weder
im Skript noch in der PowerShell-Historie.

Das Skript baut vorher automatisch und bricht ab, wenn eine der Prüfungen
fehlschlägt. Es **löscht nichts** auf dem Server, es überschreibt und legt
nur an.

> Falls PowerShell die Ausführung blockiert:
> ```powershell
> Set-ExecutionPolicy -Scope Process -ExecutionPolicy Bypass
> ```
> Das gilt nur für dieses eine Fenster.

---

## Weg B: Auf Knopfdruck über GitHub

Nach der Einrichtung genügt ein Klick im Browser, ohne lokalen Build.
Sinnvoll, sobald mehrere Personen beteiligt sind oder von verschiedenen
Rechnern gearbeitet wird.

### Einmalig einrichten

Auf GitHub: **Settings → Secrets and variables → Actions → New repository
secret**. Vier Einträge anlegen:

| Name | Wert |
|---|---|
| `HOSTINGER_FTP_SERVER` | z. B. `ftp.schnellhelfer24.de` |
| `HOSTINGER_FTP_USER` | FTP-Benutzername aus dem hPanel |
| `HOSTINGER_FTP_PASSWORD` | FTP-Passwort |
| `HOSTINGER_FTP_DIR` | z. B. `/public_html/` |

### Auslösen

**Actions → „Zu Hostinger übertragen" → Run workflow.**

Der Haken **Probelauf** ist standardmäßig gesetzt. Erst einmal so laufen
lassen und das Protokoll ansehen. Sieht es gut aus, den Haken entfernen und
erneut starten.

Der Ablauf prüft Inhalte, baut, prüft die gebauten Seiten und überträgt
erst dann. Schlägt eine Prüfung fehl, wird nichts hochgeladen.

### Warum nicht automatisch bei jedem Push

Der Auslöser ist bewusst nur manuell. Solange in `src/config/site.ts` noch
Platzhalter stehen und Impressum wie Datenschutz nicht geprüft sind, darf
kein Push versehentlich auf die Live-Domain gehen. In
`.github/workflows/deploy.yml` ist der Push-Auslöser vorbereitet und
auskommentiert — er kann später aktiviert werden.

---

## ⚠️ Push auf `hostinger-live` löscht `config.local.php` (28.09.2026)

Hostingers Git-Anbindung ist aktiv und zieht `hostinger-live` binnen
etwa 20 Sekunden nach einem Push nach `public_html`. Dabei war danach
`api/config.local.php` **weg** – die Datei ist nicht versioniert, der
Git-Abgleich hat sie entfernt. Folge: Das Formular antwortete mit
`?fehler=1&grund=nicht-konfiguriert` und nahm keine Anfragen an.

Gemessen, nicht vermutet: `config.example.php` liefert 403,
`config.local.php` lieferte 404, und eine Honeypot-Probe
(`curl -X POST -F webseite=probe …/api/anfrage.php`) endete in
`nicht-konfiguriert`. Die Probe ist gefahrlos – bei vorhandener
Konfiguration landet sie stumm im Spam-Pfad, ohne Mail und ohne Ablage.

**Regeln daraus:**

1. Deployment **nur** über Weg A (`deploy.ps1`) – das Skript löscht nie.
2. Wer doch über `hostinger-live` deployt, legt `config.local.php`
   danach neu an und führt die Honeypot-Probe aus.
3. Dauerhafte Lösung: Konfiguration und `storageDir` **oberhalb**
   von `public_html` ablegen, dann kann kein Deployment sie treffen.
   Der Suchpfad ist seit 28.09.2026 im Code (`api/lib/config.php`,
   OPS-2026-01): Datei `domains/schnellhelfer24.de/sh24-config.php`.
   `storageDir` darin auf `domains/schnellhelfer24.de/sh24-daten` setzen.

**Bestätigt am 30.12.2026 bei zwei Deployments:** Der Abgleich löscht auch
die Ordner in `api/_storage/`, also echte Kundenanfragen samt Fotos.

**Gelöst am 30.12.2026 (OPS-2026-03):** `sh24-config.php` liegt jetzt oberhalb
von `public_html` und setzt `storageDir` auf `sh24-daten` daneben. Anfragen,
Fotos und Nachfrageregister liegen damit außerhalb der Website. Punkt 1 und 2
oben sind nur noch nötig, falls jemand wieder `api/config.local.php` nutzt.

- Weitere private Werte (SMTP, Betriebsbereich) in **dieselbe** Datei
  eintragen und die Zeile `storageDir` stehen lassen. Ohne sie landen neue
  Anfragen wieder in `api/_storage/` und gehen beim nächsten Push verloren.
- Nach dem nächsten Push einmal prüfen, dass `sh24-daten` unverändert ist.
- Speicherort ohne echte Anfrage prüfen: unvollständige Probe an
  `/api/anfrage.php` senden (`-d leistung=`). Sie wird abgelehnt, legt aber
  einen Zähler in `sh24-daten/rate/` an.

## Was Hostingers eigene Git-Funktion nicht kann

Im hPanel gibt es unter **Erweitert → GIT** eine Anbindung an ein
Repository. Die zieht den Quellcode direkt in `public_html` — führt aber
**keinen Build aus**. Für dieses Projekt funktioniert das nicht, weil dann
`.astro`-Dateien statt HTML auf dem Server lägen.

Nutzbar wäre sie nur, wenn man `dist/` mit ins Repository aufnimmt. Davon
ist abzuraten: Der Ordner wird bei jedem Build komplett neu geschrieben und
würde die Versionsgeschichte mit Tausenden unnötiger Änderungen füllen.

---

## Erste Einrichtung auf dem Server

Nur beim allerersten Mal nötig, danach nie wieder:

1. **Nach dem ersten Hochladen** im hPanel-Dateimanager prüfen, dass
   `public_html/.htaccess` wirklich da ist. Punktdateien werden von
   manchen Programmen ausgeblendet. Ohne sie fehlen Weiterleitungen,
   Sicherheitskopfzeilen und der Schutz des Ablageverzeichnisses.

2. **`sh24-config.php` eine Ebene oberhalb von `public_html` anlegen**
   (also `domains/schnellhelfer24.de/sh24-config.php`, Rechte 600). Vorlage
   ist `public_html/api/config.example.php`. Seit OPS-2026-01 (28.09.2026)
   wird dieser Ort zuerst gelesen; `public_html/api/config.local.php` gilt
   nur noch, wenn oben nichts liegt – und kann von einem Deployment
   gelöscht werden. Mindestens eintragen:

   ```php
   <?php
   return [
       // Nicht weglassen: hält Anfragen und Fotos außerhalb der Website.
       'storageDir' => __DIR__ . '/sh24-daten',

       'recipient' => 'hello@schnellhelfer24.de',
       'from'      => 'hello@schnellhelfer24.de',

       // Versand über das echte Postfach. OHNE diesen Block verschickt
       // PHP über mail() – die Mail kommt dann häufig gar nicht an,
       // weil SPF und DKIM nicht passen. Siehe config.example.php.
       'smtpHost'   => 'smtp.hostinger.com',
       'smtpPort'   => 465,
       'smtpUser'   => 'hello@schnellhelfer24.de',
       'smtpPass'   => 'PASSWORT DES POSTFACHS hello@',
       'smtpSecure' => 'ssl',
   ];
   ```

   `smtpUser` und `from` müssen dieselbe Adresse sein – weichen sie ab,
   korrigiert das Skript `from` und vermerkt es in der JSON-Ablage.

   Am 24.09.2026 für die Domain geprüft: MX zeigt auf
   `mx1/mx2.hostinger.com` (Hostinger Mail, nicht Titan), SPF
   (`include:_spf.mail.hostinger.com`) und alle drei DKIM-Selektoren
   (`hostingermail-a/-b/-c`) sind im DNS gesetzt, `smtp.hostinger.com:465`
   ist erreichbar. Am DNS ist also nichts mehr zu tun.

   **Die Datei enthält jetzt ein Passwort.** Rechte auf 600 setzen und
   niemals ins Repository aufnehmen.

   Seit E-014 ist die öffentliche Firmenadresse als Standard im Endpunkt vorhanden.
   Ohne private Datei werden Anfragen gespeichert und über den vorhandenen PHP-mail()-Weg
   versendet. SMTP benötigt weiterhin die private Konfiguration. Eine explizit leere
   Empfängeradresse bleibt ein Fehler. Die tatsächliche Zustellung ist separat zu prüfen.

3. **Ablage:** Mit der Zeile `storageDir` oben legt das Formular `sh24-daten`
   selbst an (0700). Ohne sie gilt `api/_storage`, und jeder Push auf
   `hostinger-live` löscht dort die Anfragen.

4. **PHP-Version prüfen:** hPanel → **Erweitert → PHP-Konfiguration**.
   Nötig ist **8.0 oder neuer**.

---

## Nach jeder Aktualisierung prüfen

- [ ] Startseite mit **Strg + F5** neu laden (der Browser hält HTML sonst kurz fest)
- [ ] `https://schnellhelfer24.de/api/_storage/` muss **403 oder 404** liefern, niemals ein Verzeichnislisting
- [ ] Eine Testanfrage über `/angebot-anfragen/` senden und prüfen, ob die E-Mail ankommt
- [ ] `npm run indexnow` ausführen — meldet geänderte URLs an Bing und die übrigen IndexNow-Dienste

`npm run indexnow` läuft bewusst lokal und nicht im GitHub-Ablauf, weil die
Datei `.indexnow-state.json` danach ins Repository zurückgeschrieben werden
muss. Sie merkt sich, welche Seiten bereits gemeldet wurden.

---

## Wenn etwas nicht stimmt

| Symptom | Ursache |
|---|---|
| Seite sieht unverändert aus | Browser-Cache. Strg + F5. HTML wird laut `.htaccess` nicht zwischengespeichert, CSS und JS dagegen ein Jahr — die tragen aber eine Prüfsumme im Namen. |
| Alles ohne Gestaltung, nur Text | `_assets/` fehlt oder wurde nicht mit übertragen. |
| Unterseiten liefern 404 | `.htaccess` fehlt in `public_html`. |
| Formular meldet einen Fehler | `api/config.local.php` fehlt oder `sh24-daten` ist nicht beschreibbar. |
| Formular meldet Erfolg, aber keine Mail kommt an | Neueste Datei in `sh24-daten/anfragen/` öffnen. `mailWeg: mail()` heißt, der SMTP-Block fehlt. `mailFehler` nennt den gescheiterten Schritt. Steht `mailVersand: ok` und die Mail fehlt trotzdem, liegt es an Zustellung oder Spamfilter – SPF und DKIM im Mailkopf prüfen. |
| `500 Internal Server Error` | Meist eine zu alte PHP-Version. Im hPanel auf 8.0+ stellen. |
| FTPS-Verbindung schlägt fehl | Im hPanel prüfen, ob der Zugang aktiv ist. Manche Firmennetze blockieren Port 21. |

# CLAUDE.md — schnellhelfer24.de

Betriebsanleitung für dieses Projekt. Gilt zusätzlich zu den globalen Regeln
in `~/.claude/CLAUDE.md`, nicht statt ihrer. Wo beide etwas sagen, gewinnt
die globale Datei.

**Stack:** Astro 7 (`^7.3.5`, seit 26.09.2026 – davor 5.6.1), TypeScript,
PHP 8 für zwei Endpunkte. Statisch ausgeliefert bei Hostinger. Node
`>=22.18.0` ist Pflicht – die Prüfskripte importieren TypeScript direkt,
ohne Buildschritt.

Für diesen Stack gibt es **kein Canon** in `~/.claude/`. Die dort liegenden
`REACT_FIREBASE_*.md` gehören zu einem anderen Projekt und gelten hier
nicht. Maßgeblich sind: globale Regeln, diese Datei, die unten genannten
Referenzdokumente, Ingenieursurteil.

---

## Zuerst lesen

| Datei | Wofür | Wann |
|---|---|---|
| `docs/PRODUKT-UND-DESIGN.md` | Gemeinsame Produkt- und Designregeln, Benchmark, Anfragevertrag (E-013) | vor Produkt-/UI-Arbeit |
| `HANDOFF.md` | Was als Nächstes den größten Effekt hat, Deployment-Wahrheit, Testpläne | **immer** |
| `CONTENT-TODO.md` | Der Tracker. Alles Offene steht hier | **vor jedem Plan** |
| `src/lib/publishGuard.ts` | Entscheidet, ob eine Seite überhaupt indexiert wird | vor jeder Inhaltsarbeit |
| `SEO-SYSTEM.md` | Was `npm run seo:all` prüft und warum | vor Änderungen an Metadaten, Links, Schema |
| `SEO-LAUNCH-CHECKLIST.md` | Ablauf bis zum Livegang | vor einem Livegang |
| `docs/ENTSCHEIDUNGEN.md` | Getroffene Architektur- und Produktentscheidungen samt Begründung und Abwägung | **bevor du eine davon umwirfst** |
| `docs/ARCHITEKTUR.md` | Warum Astro, warum PHP fürs Formular, Performance-Budget | vor Architekturentscheidungen |
| `docs/HOSTINGER-AKTUALISIEREN.md` | Deployment, geprüfte FTP-Werte, bekannte Fallen | vor jedem Deployment |
| `docs/KI-CRAWLER.md` | Welche KI-Bots erlaubt sind | vor Änderungen an `robots.txt` / `llms.txt` |
| `IMAGE-SOURCES.md` | Herkunftsnachweis jeder Bilddatei | vor dem Einbinden eines Bildes |

Es gibt **keine** Compliance-Datei. Die rechtlich relevante Oberfläche liegt
in `src/pages/datenschutz.astro` und `src/pages/impressum.astro`. Änderungen
an erhobenen Daten, Speicherfristen oder Empfängern gehören dort hinein –
siehe § Datenschutz unten.

---

## Die drei Regeln, die dieses Projekt tragen

### 1. Nichts wird erfunden

Keine Bewertungen, Preise, Referenzfälle, Zertifikate, Reaktionszeiten,
Mitarbeiterzahlen. Was nicht belegt ist, steht nicht auf der Website.

Das ist technisch abgesichert und darf nicht umgangen werden:

- Bewertungsbereich erscheint nur bei echten Einträgen in `src/data/reviews.ts`
- Preise nur, wenn `priceDataAvailable` in `src/data/costs.ts` auf `true` steht
- Einsatzberichte mit `real: false` lassen sich nicht veröffentlichen
- Einsatzgebiete nur, wenn `plzDataAvailable` in `src/data/serviceAreas.ts` steht
- `npm run audit:build` bricht ab, wenn ein Platzhalter in strukturierte Daten gerät

**Auch keine Beispieldaten „zum Testen" in Datendateien.** Ein Platzhalter in
einer Datei, die über „fahren wir da hin" oder „was kostet das" entscheidet,
wird früher oder später für echt gehalten. Testdaten gehören in die
Selbstprüfungen unter `scripts/`, klar als erfunden markiert.

### 2. Eine Quelle je Angabe

Unternehmensdaten ausschließlich in `src/config/site.ts`. Nie im Markup
wiederholen. Steht dort ein Platzhalter, wird der Kontaktweg überall
ausgeblendet statt einen toten Link zu erzeugen.

PHP-Ausnahme für die öffentlichen Kontaktdaten: recipient/from in anfrage.php sind deployfeste Standardwerte nach E-014. audit:request:selftest gleicht sie mit site.email ab; private SMTP-Konfiguration hat Vorrang. Keine Zugangsdaten versionieren.

### 3. Publish Guard

`src/lib/publishGuard.ts` entscheidet über Indexierbarkeit. Wer `status:
'published'` setzt, ohne die Inhalte zu liefern, bekommt beim Build einen
Fehler, und die Seite bleibt trotzdem `noindex` und aus der Sitemap. Die
Regel lässt sich nicht versehentlich umgehen – und soll nicht absichtlich
umgangen werden.

---

## Pflicht-Gate nach jeder Änderung

```bash
npm run build && npm run check && npm run audit:content && npm run audit:build && npm run seo:all
```

Alle fünf müssen sauber sein. `npm run seo:all` ist der eigentliche
Torwächter: Metadaten, Linkgraph, Kannibalisierung, Schema, Bilder,
Kontrast. **FEHLER blockieren die Veröffentlichung, Warnungen brauchen eine
redaktionelle Entscheidung.**

Stand 02.01.2027 (SEO-2027-01): 0 Fehler, **2 Warnungen** (91 Seiten, 82 indexierbar), unverändert die aus E-018.

Stand 30.12.2026 (REGION-2026-01): 0 Fehler, **2 Warnungen** (91 Seiten, 83 indexierbar).
Beide sind in E-018 begründet: Umzug liegt knapp vor Hausverwaltungen und Messiwohnung,
weil alle Ortsseiten „Entrümpelung und Umzug“ heißen. Jede weitere ist neu.

Stand 02.11.2026 (SEO-2026-08): 0 Fehler, **0 Warnungen** (84 Seiten, 64 indexierbar). Davor 21.10.2026 (SEO-2026-05): 0 Fehler, 0 Warnungen (80 Seiten, 60 indexierbar).
Von 11 auf 0 durch kontextuelle Verweise im Fließtext von Leistungsseiten und
zwei neue Ratgeber – ohne Prioritäten oder Prüfschwellen zu ändern.
Stufenmittel P5 9,2 · P4 6,7 · P3 5,0 · P2 3,8. Jede neue Warnung ist damit
eine Verschlechterung, die begründet werden muss.

Vorheriger Stand 21.10.2026: 0 Fehler, 11 Warnungen (78 Seiten, 58 indexierbar).
Mit der neuen Startseitenführung nach E-013 von 13 auf 11 reduziert, ohne Prioritäten
oder Prüfschwellen zu ändern. Alle Hinweise betreffen weiter die Linkgewichtung.
Der bisherige Bürobild-Hinweis ist durch ein passendes Beispielbild behoben.

Historischer Stand 01.10.2026: 8 Warnungen (73 Seiten, 53 indexierbar).
Von 12 auf 8 durch A11Y-2026-01 (drei Farbtokens mit Reserve) und
SEO-2026-01 (Title der Angebotsseite trägt die Suchanfrage). Übrig: 7
Linkgraph-Umkehrungen gegen die Kellerentrümpelung (bewusst, E-008) und
das fehlende echte Bild der Büroauflösung. Diese Zahl ist die Messlatte –
steigt sie durch eine Änderung, ist die Änderung schuld.

Sie lag bis zum 27.09.2026 bei 16. Vier Warnungen sind durch gezielte
kontextuelle Verlinkung entfallen, nicht durch Nachgeben: Der P4-Durchschnitt
im Linkgraph stieg von 3,8 auf 5,2. Wer die Zahl senkt, schreibt hier den
neuen Stand hin und begründet ihn – wer sie steigen lässt, sucht die Ursache.

**Absolute Linkgraph-Werte sind relativ.** Sie sind auf die stärkste Seite
(`/angebot-anfragen/` = 100) normiert. Seit dem mitlaufenden Kontaktblock
(02.10.2026, 56 Seiten) hat diese mehr Eingänge, und alle anderen Werte
sanken optisch (P5 11,9 → 9,3, P4 5,2 → 4,4, P3 5,8 → 4,6) – bei
unveränderter Reihenfolge und Warnungszahl. Vergleiche nur das Verhältnis
der Stufen und die Warnungen, nicht absolute Werte über so eine Änderung
hinweg. Sprunglinks innerhalb einer Seite (`#…`) zählt der Linkgraph nicht.

### Zusätzlich, je nach Bereich

| Angefasst | Zusätzlich ausführen |
|---|---|
| Prüfregeln oder Ereignisnamen | `npm run seo:selftest` (20 Verletzungen) und `npm run seo:events` |
| `src/data/serviceAreas.ts` | `npm run audit:plz:selftest` (13 Gegenbeispiele + Gegenprobe) |
| `public/api/lib/smtp.php` | `npm run audit:mail:selftest` (19 Fälle, echtes SMTP-Gespräch) und `audit:request:selftest` |
| `public/api/lib/fotos.php` (Fotos an der Mail) | dieselben beiden Selbsttests; braucht PHP mit GD und EXIF |
| `public/api/lib/nachfrage.php`, `betrieb.php`, `src/data/requestSignals.ts` | `npm run audit:demand:selftest` (Listenabgleich TS/PHP, Einheitsfälle, Integration mit Anmeldung/CSRF) |
| `public/api/lib/config.php` | `npm run audit:config:selftest` (16 Fälle: Suchreihenfolge, Tippfehler in der Datei, sicherer Speicherort) |
| `public/api/events.php`, `lib/herkunft.php`, `Analytics.astro` | `npm run audit:herkunft:selftest` (9 Fälle: Kanal, Do Not Track, Roboter, Löschfrist). Nichts im Gerät speichern (E-025) |
| `public/api/mcp.php`, `src/lib/agentInfo.ts` | `npm run audit:mcp:selftest` (14 Fälle, echter PHP-Server) |
| irgendein PHP | `php -l` auf `public/api/anfrage.php`, `events.php`, `betrieb.php`, `mcp.php`, `lib/*.php` |

**Die Selbsttests sind nicht optional.** Zwei von ihnen prüfen Code, der über
leeren Daten läuft: Solange `serviceAreas` leer ist, läuft jede Schleife der
PLZ-Prüfung über nichts und meldet folgenlos „in Ordnung". Und ein Fehler im
Mailversand äußert sich als „die Mail kommt nicht an" – als genau das
Symptom, das der Code beheben soll.

Wer eine neue Prüfregel schreibt, schreibt ihr Gegenbeispiel dazu. Und prüft
den Test selbst, indem er die Regel absichtlich bricht und bestätigt, dass
der Test fehlschlägt.

---

## Cross-Layer-Karte

Die häufigste Fehlerquelle in diesem Projekt: Eine Ebene wird geändert, eine
andere bleibt zurück. Wer eines der folgenden Dinge anfasst, fasst **alle**
genannten Stellen an.

| Änderung | Betroffene Stellen |
|---|---|
| **Formularfeld ergänzen** | `AufwandCheck.astro` (Feld, Zwischenzusammenfassung, `sessionStorage`) · `anfrage-erhalten.astro` (Beschriftung) · `public/api/anfrage.php` (Mailtext, JSON-Ablage, ggf. Betreff) |
| **… und es wird übertragen und gespeichert** | zusätzlich `src/pages/datenschutz.astro` § 4. Ein Feld, das dort fehlt, ist eine unvollständige Auskunft. Rein anzeigende Felder betrifft das nicht |
| **Seite anlegen oder umbenennen** | Eintrag in `src/data/seo-pages.ts`, sonst schlägt `npm run seo:metadata` fehl. Dazu `related`, `focusServices`, `situations.ts`, Navigation, Sitemap |
| **Mess-Ereignis ergänzen** | Name zusätzlich in `ALLOWED_EVENTS` in `public/api/events.php`, sonst verwirft der Endpunkt es stillschweigend. `npm run seo:events` prüft das |
| **PLZ-Muster ändern** | `PLZ_PATTERN` in `src/data/serviceAreas.ts` (speist HTML-`pattern` **und** Client-RegExp) · dazu das eigene `preg_match` in `public/api/anfrage.php`. PHP kann das TS-Modul nicht importieren, und die Serverprüfung darf nicht von der Clientseite abhängen |
| **Übergabe-Anforderung oder offene Frage ändern** | `src/data/requestSignals.ts` **und** `SH24_ANFORDERUNGEN`/`SH24_OFFEN` in `public/api/lib/nachfrage.php`. Schlüssel nie umdeuten (Zeitreihe im Register). `audit:demand:selftest` prüft den Gleichlauf |
| **Herkunftskanal ergänzen** | `detectSource()` in `src/components/Analytics.astro` · `ALLOWED_CHANNELS` in `public/api/events.php` · Kanalliste in `docs/NACHFRAGE-SYSTEM.md` · UTM-Links im Generator `scripts/eintrags-kit.mjs`. Kanalnamen nur `[a-z]{1,12}` (Regex in `lib/nachfrage.php`), nie umdeuten |
| **MCP-Werkzeug oder dessen Felder ändern** | `src/lib/agentInfo.ts` (Definition, Daten, `mcpVersion` erhöhen) · Verzweigung in `public/api/mcp.php` · Beschreibung in `docs/KI-CRAWLER.md`. Nur lesend, keine Kontaktdaten (E-017) |
| **Neue Datendatei unter `src/data/`** | Danach `git status --short src/data/` prüfen. Taucht sie dort nicht als `??` auf, ist sie unsichtbar – siehe § Fallen |

---

## Datenschutz und Sicherheit

- **Anfragen, Fotos und Nachfrageregister** liegen auf dem Server seit
  30.12.2026 in `sh24-daten/` **oberhalb** von `public_html` (`storageDir` in
  `sh24-config.php`, OPS-2026-03). Diese Zeile nie entfernen: Der Standard
  `api/_storage/` wird bei jedem Push auf `hostinger-live` geleert.
- **Löschfrist** der Uploads: `retentionDays` (90). Muss mit der Angabe in
  `datenschutz.astro` übereinstimmen.
- **Fotos hängen verkleinert an der Anfrage-Mail** (E-019) und liegen damit
  auch im Postfach. Dort löscht sie kein Programm, das muss der Betreiber tun.
  Ein Foto darf den Mailversand nie verhindern: Scheitert die Mail an den
  Anhängen, geht sie ohne sie raus.
- **Konfiguration** enthält seit dem SMTP-Versand ein Passwort. Niemals
  einchecken, auf dem Server Rechte 600. Seit 28.09.2026 (OPS-2026-01) sucht
  `public/api/lib/config.php` zuerst `sh24-config.php` **oberhalb** von
  `public_html`, erst danach `api/config.local.php`. Die erste gefundene
  Datei gilt allein, es wird nichts zusammengeführt. Dort oben kann kein
  Deployment sie löschen.
- **Tippfehler in `sh24-config.php` legen das Formular nicht lahm** (E-020).
  Die Datei gilt dann als leer, Mail und JSON-Ablage nennen die Zeile. Nie die
  Fehlermeldung von PHP weiterreichen: Sie kann das Passwort zitieren.
- **Kein Geheimnis in Fehlertexten oder der JSON-Ablage.** Der SMTP-Client
  hält nur die Antwort des Servers fest, nie den gesendeten Befehl – bei
  `AUTH LOGIN` stünde dort sonst das Passwort. Ein Selbsttestfall sichert das ab.
- **Rate Limiting** je pseudonymisiertem IP-Hash, Honeypot, Zeitfalle,
  MIME-Prüfung über den Dateiinhalt. Beim Ändern nicht aufweichen.
- **Zertifikatsprüfung beim Deployment nie abschalten.** Über die Verbindung
  geht das FTP-Passwort.

---

## Deployment

Zwei Branches, die nicht verwechselt werden dürfen:

- Quellbranch (aktuell `operation-5-werktage`, seit 02.01.2027) – Astro-Quellcode
- `hostinger-live` – enthält nur den fertigen Inhalt aus `dist/`

**Den Quellbranch niemals nach `public_html` deployen.** Hostinger führt
dabei keinen Astro-Build aus, und die Domain liefert ohne `index.html` einen
HTTP-403.

Geprüfte Werte für das Skript (Stand 26.09.2026):

```powershell
.\scripts\deploy.ps1 -Server srv2025.hstgr.io -Benutzer u906625645.schnellhelfer24 -Zielverzeichnis /
```

Begründung aller drei Werte und der bekannten Fallen steht in
`docs/HOSTINGER-AKTUALISIEREN.md`. Kurz:

- **Nicht** `ftp.schnellhelfer24.de` – das FTPS-Zertifikat lautet auf
  `*.hstgr.io`, der Name passt nicht dazu
- `-Zielverzeichnis /`, weil der domainspezifische Zugang bereits in
  `public_html` startet
- Das Skript löscht nie, es überschreibt und legt an. Ein Abbruch mitten in
  der Übertragung macht die Website nicht kaputt

`public/api/` wird beim Build nach `dist/api/` kopiert – die PHP-Dateien und
`api/lib/` gehen also beim normalen Deployment automatisch mit.

---

## Was lokal prüfbar ist und was nicht

PHP 8.3 ist seit 24.09.2026 auf dem Entwicklungsrechner installiert.

**Lokal prüfbar:** Syntax (`php -l`), das SMTP-Gespräch
(`npm run audit:mail:selftest`), der gesamte Astro-Build und alle Audits.

**Nur auf dem Server:** tatsächliche Mailzustellung, Datei-Uploads,
`.htaccess`-Verhalten, Rate Limiting unter echten Bedingungen. Wer etwas
davon behauptet, ohne es dort gemessen zu haben, behauptet zu viel.

---

## Fallen, die schon einmal Zeit gekostet haben

- **`.gitignore` und `src/data/`** – das Muster `data/` ohne führenden
  Schrägstrich trifft jede Ebene. Drei Quelldateien waren dadurch nie im
  Repository, ein frischer Klon ließ sich nicht bauen. Korrigiert zu
  `/data/` am 24.09.2026. Nach dem Anlegen einer Datendatei einmal
  `git status --short src/data/` prüfen.
- **`mail()` meldet Erfolg ohne Zustellung.** Es bestätigt nur die Übernahme
  durch das lokale Postprogramm. Ohne passenden SPF-Eintrag verwerfen
  Postfächer die Mail stillschweigend. Deshalb der SMTP-Versand – und
  deshalb stehen `mailWeg` und `mailFehler` in der JSON-Ablage, damit „keine
  Mail da" auf eine Ursache eingrenzbar ist.
- **Ein Push auf `hostinger-live` löscht alles Unversionierte in
  `public_html`.** So wurden gespeicherte Anfragen gelöscht, bis die Ablage
  nach außerhalb umzog (OPS-2026-03, `docs/HOSTINGER-AKTUALISIEREN.md`). Nie etwas
  Erhaltenswertes nur dort ablegen.
- **LiteSpeed ist nicht Apache.** `\"` in `Header set` kommt mit Backslash an.
  Kopfzeilen nach jedem Deployment live nachmessen.
- **Ein grüner Lauf über leeren Daten beweist nichts.** Gilt für die
  PLZ-Prüfung ebenso wie für neue Guards.
- **Astro `is:inline`-Skripte können nichts importieren.** Daten kommen über
  `define:vars` hinein. `astro check` prüft auch `scripts/` – ungenutzte
  Parameter dort mit `_` präfixen.
- **Zeilenenden sind CRLF.** Mehrzeilige Suchmuster in Skripten scheitern
  sonst stillschweigend.

---

## Offene Punkte

Stehen **nicht hier**, sondern im Tracker `CONTENT-TODO.md` und in
`HANDOFF.md`. Diese Datei beschreibt den Dauerzustand, der Tracker den
wechselnden.

Vor jedem Plan: Tracker lesen und in der Antwort sagen, was dort gefunden
wurde – auch wenn es nichts war.

## SEO-Ausbaustufe 22.10.2026 (E-015 (Flächenplanung, 22.10.))

Gemeinsame Quelle für Codex/Claude: docs/SEO-AUSBAU-2026-10-22.md. Vor SEO-/Rechner-/Messarbeit lesen; Handwerksgrenzen in docs/HANDWERKSRECHT.md beachten. Lokal 80 HTML/60 indexierbar, 12 redaktionell bewertete Linkwarnungen; Live-Basis weiterhin 78/58 und 11. Veröffentlichung am 22.10.2026 mit „go“ freigegeben. Zusätzlich audit:area:selftest und seo:events:report:selftest ausführen; bei Ereignisänderungen seo:events und seo:selftest. Versuche/Empfang/qualifizierte Leads/Aufträge getrennt halten.

Aktueller gemeinsamer Release-Stand 22.10.2026: Remote 873bde6 und Rechnerentwurf ecc6da4 zusammengeführt, 82 Seiten/62 indexierbar, 0 Fehler und drei redaktionell bewertete Linkhinweise. Datierte E-015-Verweise unterscheiden parallele Entscheidungen ohne historische IDs umzunummerieren. Betreiberfreigabe mit „go“ liegt vor.

Live-Abschluss 22.10.2026: Quelle 9b63dd3 / Build 3b64b49, 62 indexierbare URLs exakt live abgeglichen, 33 Live-Browserchecks und fünf Bildseiten geprüft; IndexNow 39 URLs HTTP 200 angenommen. Keine erneute echte Mailtest-Anfrage. Aktueller Status in HANDOFF.md und SEO-AUSBAU-2026-10-22.md.

SEO-2026-06 am 22.10.2026 freigegeben („ok gop“) und live bestätigt: Quelle af6200a / Build 844ba7b. 82/62 Seiten, 0 Fehler/0 Warnungen, Prioritäten/Regeln unverändert. Alle 62 indexierbaren URLs Build-identisch live, 20 Browser-/Linkchecks bestanden, IndexNow fünf geänderte URLs HTTP 200 angenommen. Keine Aussage über Rankings oder neue Anfragen.

## Wachstumsphase 22.10.2026 (E-016)

Nachfrageregister und Übergabe zum festen Termin: docs/NACHFRAGE-SYSTEM.md. Das Register speichert nie Kontaktdaten, Freitext, Datum oder volle PLZ – Einträge werden aus einer Allowlist neu aufgebaut. `/api/betrieb.php` ist der einzige Ort, an dem Ergebnisse erfasst werden; Zugang über `betriebPasswortHash`/`betriebGeheimnis` in `sh24-config.php`. Keine öffentliche Angebotsseite für eine Versorgungslücke, solange niemand sie ausführt.

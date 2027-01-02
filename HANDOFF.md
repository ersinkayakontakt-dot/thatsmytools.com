# 02.01.2027: SEO-2027-01, Positionierung und Vertrauensseiten

E-024 und E-025, Details im Tracker. 91/82 Seiten, 0 Fehler, 2 begründete Hinweise. Quellbranch `operation-5-werktage`, setzt auf 32f5cbd auf. Größter offener Hebel bleibt das Google-Profil: Dort steht weiter die nicht mehr erreichbare Nummer 0176 86066817 (LEAD-2026-01).

# Live seit 30.12.2026: FILM-2026-01, Quelle 47431b0, hostinger-live f1345c8

Markenfilm auf der Startseite. Quellzweig `claude/wonderful-franklin-3itcjz` (enthält `claude/trusting-carson-yh5vn7`); wer von einem älteren Zweig veröffentlicht, nimmt den Film wieder heraus. 83 Adressen bytegleich mit dem Build, Film live am Desktop und in Handybreite abgespielt, IndexNow angenommen. Zurück: `hostinger-live` 91bd166. Neu: `src/components/MarkenFilm.astro`, `public/film/`, zwei Regeln in `.htaccess`. Details E-021. Offen: Beleg für die Zahl 700, echte Aufnahmen.

# Live seit 30.12.2026: OPS-2026-04, Quelle 882b3ba, hostinger-live 91bd166

Tippfehler in `sh24-config.php` und ein abgelehntes Postfach kosten keine Anfrage mehr (E-020). Offen: Positivliste im Postfach hello@ (MAIL-2026-01).

# Vorheriger Stand 30.12.2026: MAIL-2026-02, Quelle a821dd6, hostinger-live 99e3f45

Fotos hängen an der Anfrage-Mail: verkleinerte Kopien im Anhang, Originale weiter in `sh24-daten/` (E-019). Neue Datei `public/api/lib/fotos.php`, Datenschutzerklärung § 5 und § 8 angepasst. 83 Adressen bytegleich mit dem Build, `sh24-daten/` unverändert. Offen: bei der ersten echten Anfrage mit Fotos `mailFotos` in der JSON-Ablage und die Mail im Postfach prüfen. Seit 30.12.2026 geht die Mail über SMTP (`website@schnellhelfer24.de`), siehe MAIL-2026-01.

# Vorheriger Stand 30.12.2026: REGION-2026-01, Quelle 5a352a8, hostinger-live eb28d09

15 Ortsseiten, vier Leistungsseiten, neue Umland-Übersicht und die Einsatzregel auf allen Kernseiten (E-018, Quellen in docs/QUELLEN-ORTSSEITEN.md). 91/83 Seiten, 0 Fehler, 2 begründete Hinweise. Live geprüft: 83 Adressen bytegleich mit dem Build, `sh24-daten/` unverändert, IndexNow mit 78 Adressen angenommen. Offen: neue Seiten in der Search Console einreichen, Google-Profil angleichen.

# Vorheriger Stand 30.12.2026: Quelle d8e5dc1, hostinger-live d32dc52

AGENT-2026-01, LEAD-2026-01, SEO-2026-08 und GROW-2026-03 mit Betreiberfreigabe veröffentlicht. 64 Sitemap-Adressen HTTP 200, Honeypot-Probe in Ordnung, Agent-Readiness-Scan 96/100. Keine echte Testanfrage gesendet, kein IndexNow.

**Speicherort:** Anfragen und Fotos liegen seit OPS-2026-03 in `sh24-daten/` oberhalb von `public_html` und sind damit nicht mehr Ziel der Deployments. Nach dem nächsten Push einmal prüfen. Offen bleibt der SMTP-Versand (MAIL-2026-01): Zugangsdaten trägt der Betreiber in dieselbe `sh24-config.php` ein, ohne `storageDir` zu entfernen.

# LEAD-2026-01 · 17.11.2026 · keine Anfragen: Ursachen und Sofortmaßnahmen

Betreiber: weiterhin keine Anfragen. Reihenfolge nach Wirkung: (1) Deploy freigeben – seit c524549 ist nichts live, darunter der neue WhatsApp-Eingangsweg und der Fehler auf der Bestätigungsseite. (2) Spamordner von hello@schnellhelfer24.de durchsehen und Filter „nie als Spam“ für Betreff „Anfrage“ setzen; JSON-Ablage auf dem Server sichten (`api/_storage`). (3) Rufnummer im Google-Profil und allen Verzeichnissen prüfen: Die Suche zeigt noch 0176 86066817. (4) Search Console und Bing Webmaster: Sitemap einreichen, Startseite neu indexieren lassen; `npm run indexnow`. (5) SMTP-Zugang in sh24-config.php (MAIL-2026-01). Details: CONTENT-TODO.md LEAD-2026-01.

# SEO-2026-08 · 02.11.2026 · zwei Kündigungsratgeber, live seit 30.12.2026

Neue Ratgeber „Mietvertrag nach einem Todesfall kündigen“ und „Wohnung kündigen bei Umzug ins Pflegeheim“ führen Suchende vor der Nachlass- bzw. Wohnungsauflösung auf die Leistungsseiten. 84/64 Seiten, 0/0. Zusammen mit GROW-2026-03 (Kanalmessung) bereit fürs Deployment; der Push auf `hostinger-live` braucht die Freigabe des Betreibers. Danach: `npm run indexnow`, beide URLs in der Search Console zur Indexierung einreichen. Rechtliche Aussagen bei Gesetzesänderung (BGB §§ 563–564, 573c/d, 1833) nachprüfen.

# GROW-2026-03 · 28.10.2026 · Kanalmessung und Eintragsunterlagen

Kanal-Attribution (`profile`/`directory`/`portal`/`partner`) im Code, dazu Eintrags-Kit mit Profiltext und Links mit Kennung, Anzeigenentwurf, Partner- und Bewertungsvorlagen, Verzeichnis-Checkliste. Nächster Schritt liegt beim Betreiber, in dieser Reihenfolge: (1) Google-Profil: Beschreibung, Dienstleistungen und Link mit Kennung aus docs/EINTRAGS-KIT.md übernehmen, Bewertungslink melden; (2) Bing Places und Apple Business Connect nach docs/VERZEICHNIS-CHECKLISTE.md, URLs melden; (3) Verzeichnisse Stufe 2 inkl. Cylex-Korrektur; (4) Partnerbriefe nach docs/VORLAGEN-ANSPRACHE.md; (5) Anzeigen erst nach MAIL-2026-01. Neue Kanäle wirken erst nach Deployment.

# Deployment 28.10.2026: hostinger-live c524549 (Quelle 51ee42f), Live-Prüfung offen

Betreiberfreigabe „Deploy“. Enthält BILD-2026-04 (13 Titelbilder, Bildschema) und SEO-2026-07 (Kostenseite deckt Wohnungsauflösung ab) zusätzlich zum Stand 0a6afbd. Domain aus der Cloud-Umgebung nicht erreichbar: **nicht live geprüft, kein IndexNow.** Offen: `/kosten/kosten-haushaltsaufloesung-berlin/` zeigt die neue H1 und ein Titelbild; `npm run indexnow`; Neuindexierung der Kostenseite in der Search Console beantragen.

# Wachstumsphase 22.10.2026 · bereitgestellt, Live-Prüfung offen

Betreiberfreigabe „go“ am 22.10.2026. Quelle c2610ca, hostinger-live 0a6afbd. Aus der Cloud-Umgebung war die Domain nicht erreichbar: **nicht live geprüft, kein IndexNow gesendet.** Offen in dieser Reihenfolge: (1) Übernahme prüfen – `/leistungen/wohnungsaufloesung-berlin/` zeigt „Wohnung zum festen Termin übergeben“, `/anfrage-erhalten/` mobil ohne Ein-Wort-Zeilen, `/api/betrieb.php` liefert 503 „nicht eingerichtet“ bis zur Einrichtung, `/api/lib/nachfrage.php` 403; (2) Zugang einrichten (docs/NACHFRAGE-SYSTEM.md § 6) und eine markierte Testanfrage senden; (3) `npm run indexnow`, `.indexnow-state.json` committen.

GROW-2026-01 Nachfrageregister + Betriebsbereich, GROW-2026-02 Übergabe zum festen Termin, UX-2026-02 Bestätigungsseite. Gemeinsame Quelle: docs/NACHFRAGE-SYSTEM.md (Hypothesen, Betrieb, Entscheidungskriterien), E-016. Vor Veröffentlichung: Betreiberfreigabe, danach Zugang einrichten (§ 6). Zusätzlicher Pflicht-Selbsttest: `npm run audit:demand:selftest`.

# SEO-Folgestand live bestätigt · 22.10.2026

SEO-2026-06 am 22.10.2026 nach Betreiberfreigabe „ok gop“ veröffentlicht: Quelle af6200a, hostinger-live 844ba7b. Vier Inhalte plus automatisch aktualisierte Ratgeberübersicht/Sitemap übertragen; keine API-Datei geändert und keine versionierte Datei gelöscht. Alle 62 indexierbaren URLs HTTP 200 und exakt gegen den geprüften Build abgeglichen, keine noindex-Sperre in Produktion. 20 Live-Browser-/Linkprüfungen bestanden: vier geänderte Seiten bei 320/375/768/1440 px ohne Überlauf, Inhalte ohne JavaScript lesbar, neue Linkziele HTTP 200. Build, Check, Inhalts-/Buildaudit, SEO, sieben Anfragefälle, 29 Rechenfälle und sechs Berichtschecks bestanden. SEO vollständig 0 Fehler/0 Warnungen, unveränderte Prioritäten und Prüfschwellen. Nach Live-Abgleich fünf geänderte URLs an IndexNow gemeldet, HTTP 200 angenommen; Zustand gespeichert. Keine Aussage über Indexaufnahme, Rankings oder neue Anfragen. Keine echte Anfrage/Mail abgeschickt; Mailarbeit bleibt auf Betreiberwunsch zurückgestellt.

Die folgenden Abschnitte sind historische Zwischenstände.

# SEO-Ausbau live bestätigt · 22.10.2026

Veröffentlicht am 22.10.2026 mit Betreiberfreigabe „go“: Quelle 9b63dd3, hostinger-live 3b64b49. Alle 62 indexierbaren URLs HTTP 200 und nach Normalisierung der Zeilenenden exakt identisch mit dem geprüften Build; Sitemap 62 Ziele, keine Produktions-noindex-Sperre. 33 Live-Browserchecks bestanden, einschließlich Rechnung, einmaliger Planübernahme, Fehlerfällen und fünf Bildschirmbreiten. Fünf übernommene Bildseiten zusätzlich mobil geprüft: Bilder geladen, kein Überlauf. Private Pfade weiterhin 403/404, unbekannte URL 404. Keine echte Anfrage oder Mail in dieser Ausbaustufe gesendet; tatsächlicher Mail-Empfang seit dem Deployment nicht erneut bestätigt. IndexNow erst nach Live-Abgleich: 39 URLs (vier neu, 35 geändert, keine entfernt), HTTP 200 angenommen; Zustand gespeichert. Indexaufnahme, Rankings und Umsatzwirkung nicht nachgewiesen. Keine Aussage über den internen Bestand gespeicherter Anfragen ohne Serverzugriff.

Offen: MAIL-2026-01 (SMTP/Spam, private Serverkonfiguration), echte Such-/Auftragsdaten, LOCAL-2026-01 (Verzeichnistreffer bestätigen), eigene Referenzfotos. Drei redaktionell bewertete Linkgewichtungshinweise im gemeinsamen Stand. Die folgenden Abschnitte sind historische Zwischenstände und Freigaben.

# Veröffentlichung freigegeben · 22.10.2026 · gemeinsamer Stand

Betreiber hat den geprüften Rechner-/SEO-Ausbau mit „go“ freigegeben. Vor Veröffentlichung Remote-Änderungen bis 873bde6 integriert: Ratgeber geerbte Wohnung und Laminat/Vinyl, fünf Beispielbilder, Komplettpakete und Linkpflege bleiben erhalten. Gemeinsamer Build: 82 HTML/62 indexierbar, 0 Fehler, 3 Linkgewichtungshinweise. Letzte Live-Basis 5c0aad0 wurde vor diesem Deployment tatsächlich geprüft: beide zusätzlichen Ratgeber HTTP 200, Rechner noch 404. Veröffentlichung und vollständiger Live-Abgleich folgen in dieser Sitzung. Keine neue echte Anfrage oder Mail gesendet; MAIL-2026-01 bleibt offen.

# Lokaler SEO-Ausbau · 22.10.2026 · noch nicht veröffentlicht

SEO-2026-05/E-015 (Flächenplanung, 22.10.): Wandflächenrechner mit ausdrücklicher Übernahme ins vorhandene Anfrageformular, Angebotsvergleich-Ratgeber und Verbesserungen vorhandener Kernseiten. Dokumentation: docs/SEO-AUSBAU-2026-10-22.md. Lokal 80 HTML/60 indexierbar, 12 redaktionelle Linkwarnungen. Live weiterhin 2a8a55f mit 78/58; E-013-Freigabe gilt nicht automatisch für diese Stufe. Vor Veröffentlichung konkrete neue Freigabe einholen, keine vorzeitige IndexNow-Meldung. Neue Checks: audit:area:selftest, seo:events:report:selftest. Messung unverändert deaktiviert/freigabepflichtig. MAIL-2026-01 offen; LOCAL-2026-01 nur ungeprüfter Suchsnippet-Hinweis. Die darunter stehenden Produktfreigaben sind historische Live-Stände.


# Deployment 21.10.2026: hostinger-live 5c0aad0 (Quelle e6858ad), Live-Prüfung offen

Auf ausdrücklichen Betreiberauftrag („deploy und push“) und in Kenntnis der Falle aus `docs/HOSTINGER-AKTUALISIEREN.md` über `hostinger-live` bereitgestellt: SEO-2026-05 (Linkpflege, 21.10.), E-015 (Komplettpakete, 21.10.), BILD-2026-03 und TOOL-2026-01. Aus der Cloud-Umgebung war die Domain nicht erreichbar, deshalb **nicht live geprüft** und **kein IndexNow** gesendet. Offen: Übernahme durch Hostinger prüfen (neue Ratgeber HTTP 200, Bilder geladen), Honeypot-Probe und eine Testanfrage, im Dateimanager `api/_storage/` auf vorhandene Anfragen prüfen, danach `npm run indexnow` und `.indexnow-state.json` committen, beide Ratgeber in der Search Console einreichen.

# SEO-Runde 21.10.2026 (Quellstand, noch nicht live)

Branch `claude/schnellhelfer24-fortsetzung-w5m31t` (auf Quellstand c506629 aufgesetzt): SEO-2026-05 (Linkgraph 11 → 0 Warnungen, zwei Ratgeber: geerbte Wohnung verkaufsfertig, Laminat oder Vinyl), E-015 (Komplettpakete, 21.10.) (Komplettauftrag-Abschnitte auf Nachlass und Seniorenumzug; Kostenseiten erst mit Preisdaten), TOOL-2026-01 (Eintrags-Kit-Pfad unter Windows) und die korrigierte Handwerksrecht-Bestandsprüfung. 80 Seiten / 60 indexierbar, 0 Fehler, 0 Warnungen. **Vor dem Deployment in den Quellbranch übernehmen**, dann bauen, deployen, IndexNow, und in der Search Console die beiden neuen Ratgeber zur Indexierung einreichen.

# Produktfreigabe und Live-Abgleich · 21.10.2026

Startseite und zentraler Anfrageweg wurden gemäß E-013 überarbeitet. Vom Betreiber am 21.10. mit „ok go“ freigegeben, Quelle ee14bf7 gesichert und Build 676e39e live bestätigt (UX-2026-01). Ergänzung 4e8105b / Quelle e4f5e2d zeigt den verständlichen Versandfehler auf der Live-Seite. 58 indexierbare URLs HTTP 200 und responsive Formularführung geprüft. Konfigurationsabbruch nach E-014 repariert, Quelle 5051448 / Live 2a8a55f. Regulärer Browser-Test mit zusätzlicher Betreiberfreigabe: SH-261021-DAF10, Speicherung und Mailübergabe bestätigt (versand=ok). Betreiber bestätigt tatsächlichen Empfang im Spamordner: OPS-2026-02 erledigt. MAIL-2026-01 bleibt offen: Betreiber-Mailkopf belegt dkim=none und dmarc=fail (SPF nur für Hostinger-Webserverdomain ausgerichtet). Authentifizierter Postfach-SMTP-Versand erforderlich; private Serverkonfiguration fehlt. Gemeinsame Projektregeln in AGENTS.md und CLAUDE.md, Produkt-/Benchmarkdokument docs/PRODUKT-UND-DESIGN.md. FLOW-2026-01 behebt Empfang ohne gespeicherte Anfrage. Pflichtprüfungen plus npm run audit:request:selftest / audit:mail:selftest / seo:events verwenden. 78 Seiten / 58 indexierbar, 0 Fehler, 11 Linkgraph-Hinweise im Entwurf; SEO-2026-04 bleibt offen. Bestehende Rufnummer und allgemeiner WhatsApp-Text unverändert. Nach Live-Abgleich 57 geänderte URLs über IndexNow mit HTTP 200 angenommen; keine Indexierung oder Rankingwirkung zugesagt.

Die folgenden Abschnitte dokumentieren frühere Live-Stände; maßgeblich ist der aktuelle Status oben.

# Handoff: maximale Auffindbarkeit weiterbauen

Kontaktänderung am 21.10.2026 live bestätigt: Telefon und WhatsApp +49 176 44457385, sichtbare Anzeige 0176 44457385. Deployment 26c3c2b. Zentrale Quelle src/config/site.ts; Eintrags-Kit abgeglichen. Details und Generatorhinweis: KONTAKT-2026-01 / TOOL-2026-01 im Tracker.

## Live bestätigt · 21.10.2026

Hostinger übernimmt 3ea7c30. Alle 58 indexierbaren Seiten HTTP 200 und aktuelle Titel, Möbelmontage/Maler/Tapezieren erreichbar, Trockenbau korrigiert. Startseite mit acht Baukarten, Bildprüfung live ohne Fehler, Möbelmontage einmal im Formular. robots.txt und IndexNow-Schlüsseldatei korrekt. 53 neue/geänderte URLs anschließend per IndexNow gemeldet, HTTP 200 angenommen. DEPLOY-2026-02, RENO-2026-01, SEO-2026-03 und SEC-2026-03 im Tracker erledigt. Noch offen: echte Suchdaten, 13 Linkgewichtungs-Hinweise, echte Referenzfotos und weitere bestätigte Unternehmensprofile. Frühere Deployment-Blockaden darunter sind historisch.

## Aktuell 21.10.2026: SEO-2026-03 / SEC-2026-03

Möbelmontage vollständig ergänzt, acht Baukarten auf Startseite, Foto, Formular und Sitemap. Natürliche Kontextlinks in fünf Leistungen und vier Ratgebern; Suchbegriffe, Bildschema und llms.txt präzisiert. Suchbots korrekt auf öffentliche Inhalte begrenzt, Applebot und Apple-Training getrennt. Crawler-Prüfung durch Regelgruppen/Pfadabgleich ersetzt; Gegenbeispiele ergänzt.

78 Seiten / 58 indexierbar, 0 Fehler, 13 Linkgraph-Hinweise statt vorher 26. Build, Check, Inhalt, Buildaudit, SEO, 16/16 SEO-Selbsttests, Ereignisprüfung und 83 Crawlerchecks bestanden. Darstellung bei sechs Breiten ohne Fehler. Vollständiger Status und Quellen: docs/SEO-STATUS-2026-10-21.md.

Live-Zweig 3ea7c30 bereitgestellt. Live-Prüfung und IndexNow inzwischen abgeschlossen, siehe aktuellen Status oben. Suchleistungsdaten aus GSC/Bing fehlen.

## Aktuell 20.10.2026: RENO-2026-01 / DEPLOY-2026-02

Trockenbau-Motiv durch Gipskartonzuschnitt ersetzt, zweites Detailfoto ergänzt. Vollständige Seiten für Malerarbeiten und Tapezieren (Fachbetriebsabstimmung), sechs neue Bilddateien insgesamt, zusätzliche Motive auf Büroauflösung und Umzug. 77 Seiten / 57 indexierbar; alle fünf Prüfungen erfolgreich, 26 Linkgraph-Hinweise in E-011 bewertet. Sieben Seiten bei sechs Breiten ohne Bild-/Layoutfehler. Beide neuen Radiooptionen und Sitemap vorhanden.

Deployment ff010f0 nach hostinger-live gepusht, aber NICHT live bestätigt: Domain liefert noch Stand 19.10., neue Seiten 404. hPanel-Deployment manuell auslösen. GitHub enthält keine FTP-Secrets; Browsersteuerung startet nicht. Alte Live-Meldungen darunter betreffen den vorherigen Stand.

Objektbilder live am 19.10.2026: fünf Motive auf Startseite und Bauleistungsseiten, Deployment 904524d. Live geprüft; Bildquellen in IMAGE-SOURCES.md, Status BILD-2026-01/02 im Tracker.

Live bestätigt: hostinger-live f7c5148; Startseite, Innenausbau, Trockenbau und Sitemap liefern die Erweiterung aus. Alle fünf Prüfungen erfolgreich.

## Innenausbau-Erweiterung am 19.10.2026

Der Betreiber hat die bisher zurückgestellte Innenausbau-Sparte ausdrücklich beauftragt (E-010). Zwei neue Seiten ergänzen Bodenverlegung, Küchenmontage und Rückbau. Startseitenabschnitt direkt nach dem Hero und Navigation führen in den Bereich. Status und offene Schritte: CONTENT-TODO.md, BAU-2026-01. Ältere Aussagen zur ausschließlich ergänzenden Rolle dieser Familie sind historisch.

---

Stand: 30.07.2026, Branch `claude/schnellhelfer24-rebuild-nn7fwd`.
Inhaltsaudit, Typprüfung, Produktionsbuild und Build-Audit sind grün.

Diese Datei sagt, **was als Nächstes den größten Effekt auf die
Auffindbarkeit hat, in welcher Reihenfolge und woran fertig erkennbar ist.**
Sie ersetzt keine der beiden Pflichtdateien: offene Inhalte stehen in
`CONTENT-TODO.md`, der Launchablauf in `SEO-LAUNCH-CHECKLIST.md`.

## Erledigt am 28.09.2026 — Familie „Herrichten" auf drei Leistungen ausgebaut

Die Leistungskette endet nicht mehr bei „besenrein". Zu
`demontage-rueckbau` sind zwei veröffentlichte Leistungen gekommen:

- `/leistungen/bodenbelag-verlegen-berlin/` – Laminat, Klick-Vinyl,
  Teppichboden. Ausdrücklich **nicht**: Parkett, Estrich, Fliesen,
  asbestverdächtige Floor-Flex-Platten
- `/leistungen/kuechenmontage-berlin/` – Einbauküche aus dem Handel
  aufbauen. Ausdrücklich **nicht**: Herdanschluss an der Anschlussdose
  (Elektrofachkraft), neue Leitungen, Arbeitsplatten nach Maß

Beide stehen auf P2 wie der Rückbau. Begründung und die Linkstrategie
dahinter: `docs/ENTSCHEIDUNGEN.md` E-009. Das Anfrageformular hat drei
neue Zusatzleistungen („Rückbau von Einbauten", „Neuen Bodenbelag
verlegen", „Küchenmontage") – der Rückbau fehlte dort seit seiner
Veröffentlichung.

Gate: 73 Seiten (53 indexierbar), 0 Fehler, **unverändert 12 Warnungen**,
P4-Durchschnitt 5,2 → 5,4.

**Noch nicht live.** Deployment nach `docs/HOSTINGER-AKTUALISIEREN.md`,
danach beide URLs in der Search Console zur Indexierung einreichen.

**Hub-Seite `/herrichten/`:** erste Wiedervorlage-Bedingung (drei
Leistungen) erfüllt, zweite (GSC-Nachfrage nach Kombinationsanfragen)
nicht belegt – es liegt kein Export vor. Bleibt `hub: false`.

---

## ⚠️ Befund 24.09.2026 — drei Quelldateien waren nie im Repository

> ✅ Erledigt: Alle drei Dateien sind inzwischen versioniert
> (`git ls-files` am 28.09.2026 geprüft).

`.gitignore` enthielt das Muster `data/` ohne führenden Schrägstrich.
In dieser Form trifft es **jede** Ebene, also auch `src/data/`. Dadurch
standen drei Dateien nie unter Versionskontrolle:

- `src/data/seo-pages.ts` — ohne sie bricht `npm run seo:metadata` ab
- `src/data/images.ts`
- `src/data/serviceAreas.ts` (am 24.09.2026 neu)

**Ein frischer Klon dieses Repositorys ließ sich nicht bauen.** Die
Live-Website ist davon nicht betroffen: Sie wird aus `dist/` über den
Branch `hostinger-live` ausgeliefert, und `dist/` entsteht lokal, wo die
Dateien vorhanden sind. Betroffen war der Quellstand.

Das Muster steht jetzt als `/data/` und ist damit an das
Wurzelverzeichnis gebunden. **Die drei Dateien müssen noch committet
werden** – ohne das bleibt der Quellstand unvollständig:

```bash
git add src/data/seo-pages.ts src/data/images.ts src/data/serviceAreas.ts
```

Lehre für künftige Datendateien: Nach dem Anlegen einmal
`git status --short src/data/` prüfen. Eine Datei, die dort nicht als
`??` auftaucht, ist unsichtbar – und fällt erst beim nächsten frischen
Klon auf.

---

## Live-Deployment bei Hostinger

Die Domain `schnellhelfer24.de` ist in Hostinger mit dem Repository
`ersinkayakontakt-dot/thatsmytools.com` verbunden. Hostinger muss den Branch
`hostinger-live` nach `public_html` deployen. Dieser Branch enthält nur den
fertigen Inhalt aus `dist/`.

Den Astro-Quellbranch
`claude/schnellhelfer24-rebuild-nn7fwd` niemals direkt nach `public_html`
deployen: Hostinger führt dabei keinen Astro-Build aus und die Domain liefert
ohne `index.html` einen HTTP-403-Fehler.

Vor einem künftigen Livegang zuerst die vier Prüfungen ausführen, danach
`dist/` als neuen Stand von `hostinger-live` veröffentlichen und in Hostinger
neu deployen. Die tatsächlich ausgelieferte Quell- und Build-Version nach
jedem Livegang im Deployment-Protokoll festhalten.

> **Achtung, überholt.** Der folgende Abschnitt beschreibt den Stand vom
> 30.07.2026. Seither wurde das SEO-System ausgebaut (siehe
> `SEO-SYSTEM.md` und `SEO-AUDIT-REPORT.md`). Der aktuelle Quellstand ist
> **nicht** live; vor dem nächsten Deployment gilt die erweiterte
> Prüfliste oben.

**Live-Stand am 30.07.2026:** Quellcommit `173c3c9`, Buildcommit
`684c333`. 50 indexierbare URLs sind live. Alle zwölf Kosten- und
Ratgeberseiten haben mobil geprüfte, gegliederte Direktantworten ohne
horizontalen Überlauf. Der auf einem echten Mobilgerät gemeldete Spaltenfehler
in nummerierten Schrittlisten ist ebenfalls behoben und live auf 375 Pixel
Breite geprüft. Die drei neuen Ratgeber, der PDF-Download, Sitemap,
404-Verhalten und geschützte API-Pfade wurden von außen geprüft. IndexNow
nahm nach dem Layout-Fix 13 geänderte URLs mit HTTP 200 an.
Google Search Console erkennt 50 Sitemap-URLs; für die drei neuen Ratgeber
wurde die Indexierung beantragt. Der offizielle Rich-Results-Test erkennt
beim Jobcenter-Ratgeber vier gültige Elementtypen. Der einzige verbleibende
optionale Hinweis ist das bewusst fehlende `priceRange`, solange keine
belastbaren Preisdaten vorliegen.

---

## Zuerst lesen

0. **`CLAUDE.md`** – seit 26.09.2026 die Betriebsanleitung des Projekts:
   die drei tragenden Regeln, das vollständige Pflicht-Gate, die
   Cross-Layer-Karte, die geprüften Deployment-Werte und die Fallen, die
   schon einmal Zeit gekostet haben. Die Regeln unten in dieser Datei
   bleiben gültig; `CLAUDE.md` ordnet sie und ergänzt, was dort fehlte.
1. `CONTENT-TODO.md` § 0 – was beim Umbau auf Komplettaufträge schon
   umgesetzt ist und was offen blieb.
2. `SEO-LAUNCH-CHECKLIST.md` – Kopfabschnitt „Was in KI-Antworten wirklich
   zählt" und die Abschnitte „Strukturierte Daten und KI-Auffindbarkeit"
   sowie „Analytics und Consent".
3. `src/lib/publishGuard.ts` – **die Datei entscheidet, ob eine Seite
   überhaupt indexiert wird.** Wer sie nicht kennt, schreibt Inhalte, die
   danach auf `noindex` stehen.

## Grundregeln, die nicht verhandelbar sind

- **Nichts erfinden.** Keine Bewertungen, Referenzkunden, Einsätze,
  Zertifikate, Partnerlogos, Preisbeispiele, Mitarbeiterzahlen. Unbekannte
  Unternehmensdaten bleiben Platzhalter in eckigen Klammern; `isPlaceholder()`
  blendet sie überall automatisch aus.
- **Eine Quelle pro Angabe.** Unternehmensdaten ausschließlich in
  `src/config/site.ts`. Nie im Markup wiederholen.
- **Cross-Layer prüfen.** Wer ein Formularfeld ergänzt, fasst vier Stellen an:
  `AufwandCheck.astro`, `anfrage-erhalten.astro`, `public/api/anfrage.php`
  und die Zusammenfassung. Wer einen Slug umbenennt, prüft `related`,
  `focusServices`, `situations.ts`, Navigation und Sitemap.

  **Fünfte Stelle seit 24.09.2026:** Wer ein Feld ergänzt, das tatsächlich
  **übertragen und gespeichert** wird, trägt es zusätzlich in
  `src/pages/datenschutz.astro` § 4 ein. Die Seite zählt auf, was
  verarbeitet wird – ein Feld, das dort fehlt, ist kein Schönheitsfehler,
  sondern eine unvollständige Auskunft. Rein anzeigende Felder betrifft
  das nicht.

  **Neu seit 24.09.2026:** Auf der Astro-Seite steht das Muster einer
  Postleitzahl ausschließlich in `PLZ_PATTERN`
  (`src/data/serviceAreas.ts`). Es speist das `pattern`-Attribut des
  Feldes und die RegExp im Formularskript. Wer es dort neu hinschreibt,
  baut die dritte Kopie wieder auf, die gerade entfernt wurde.

  **Zweite, unvermeidbare Kopie:** `public/api/anfrage.php` prüft die PLZ
  serverseitig mit einem eigenen `preg_match('/^\d{5}$/')`. PHP kann das
  TypeScript-Modul nicht importieren, und die Serverprüfung darf ohnehin
  nicht von der Clientseite abhängen. Wer das Muster ändert, ändert beide
  Stellen.

  **Neu seit 06.08.2026 – zwei weitere Schichten:**
  Wer eine Seite anlegt oder umbenennt, braucht auch einen Eintrag in
  `src/data/seo-pages.ts`; ohne ihn schlägt `npm run seo:metadata` fehl.
  Wer ein Mess-Ereignis ergänzt, trägt den Namen zusätzlich in
  `ALLOWED_EVENTS` in `public/api/events.php` ein – sonst verwirft der
  Endpunkt es stillschweigend. `npm run seo:events` prüft genau das.
  Diese Prüfung existiert, weil die Namen bereits einmal auseinanderliefen.
- **Nach jeder Änderung:** 

  ```bash
  npm run build && npm run check && npm run audit:content && npm run audit:build && npm run seo:all
  ```

  Alle fünf müssen sauber sein. `npm run seo:all` ist seit dem 06.08.2026
  der eigentliche Torwächter: Er bündelt Metadaten-, Linkgraph-,
  Kannibalisierungs-, Schema-, Bild- und Kontrastprüfung. Was er als
  FEHLER meldet, blockiert die Veröffentlichung; Warnungen brauchen eine
  redaktionelle Entscheidung.

  Zusätzlich, wenn Prüfregeln oder Ereignisnamen angefasst wurden:
  `npm run seo:selftest` (14 absichtliche Verletzungen müssen alle
  erkannt werden) und `npm run seo:events`.

  Wer `validateServiceAreas()` in `src/data/serviceAreas.ts` anfasst,
  führt zusätzlich `npm run audit:plz:selftest` aus – 13 Gegenbeispiele
  plus eine Gegenprobe mit sauberen Daten. Diese Prüfung ist nicht
  optional: Solange `serviceAreas` leer ist, läuft jede Schleife der
  Prüffunktion über nichts und meldet folgenlos „in Ordnung".

  Wer `public/api/lib/smtp.php` anfasst, führt
  `npm run audit:mail:selftest` aus – 19 Fälle, die ein echtes
  SMTP-Gespräch gegen einen Testserver fahren. Ebenfalls nicht optional:
  Ein Fehler im Versand äußert sich als „die Mail kommt nicht an", also
  als genau das Symptom, das dieser Code beheben soll. Dazu
  `php -l public/api/anfrage.php` und `php -l public/api/lib/smtp.php`.

  Die vollständige Beschreibung des Systems steht in `SEO-SYSTEM.md`.

---

## Erledigt am 30.07.2026 — Neun Bezirksseiten veröffentlicht

Alle **12 von 12** Berliner Bezirken sind nun indexierbar. Die neun neuen,
eigenständigen Inhalte liegen in `src/data/additionalDistricts.ts`. Sie
behaupten keine konkreten Einsätze, sondern erklären objektive Gebäude-,
Zugangs- und Verkehrssituationen. Der Berlin-Hub verlinkt alle Bezirke.

Reihenfolge nach Auftragswert:

1. `steglitz-zehlendorf` (Dahlem, Nikolassee, Wannsee, Zehlendorf)
2. `mitte` (Mitte, Moabit, Wedding, Tiergarten)
3. `tempelhof-schoeneberg`
4. `friedrichshain-kreuzberg`
5. `treptow-koepenick`
6. `reinickendorf`
7. `spandau`
8. `lichtenberg`
9. `neukoelln`

**Der verschärfte Publish Guard verlangt je Seite:**

| Feld | Anforderung |
|---|---|
| `intro` | mindestens 2 Absätze, zusammen ≥ 350 Zeichen |
| `quarters` | ≥ 2 Ortsteile |
| `buildings` | ≥ 3 Angaben zur Gebäudesituation |
| `access` | ≥ 3 Angaben zu Zufahrt und Zugang |
| `faq` | ≥ 3 eigene Fragen, nicht kopiert |
| `focusServices` | ≥ 2 Slugs vorhandener Leistungen |
| `differentiator` | nicht leer – worin sich der Bezirk unterscheidet |
| `answer` | ≥ 120 Zeichen, 40–100 Wörter (Kurzantwort unter der H1) |
| `metaDescription` | ≥ 80 Zeichen, projektweit eindeutig |
| Gesamtinhalt | ≥ 1.800 Zeichen und mindestens 2 Inhaltsblöcke |

`scripts/content-audit.mjs` vergleicht veröffentlichte Standorttexte
zusätzlich auf starke Wortmengen-Überschneidung. Dadurch werden spätere
Ortstausch-Templates als Fehler gemeldet.

## Priorität 1 — Zehn Umlandorte, gleiche Regeln

**Erledigt am 30.12.2026 (REGION-2026-01, E-018).** Alle zehn sind
veröffentlichungsreif, fünf weitere Orte kamen dazu. Ursprünglicher Stand:

`src/data/towns.ts`, 2 von 12 veröffentlicht. Entwürfe:
`teltow`, `kleinmachnow`, `hennigsdorf`, `oranienburg`, `bernau-bei-berlin`,
`ahrensfelde`, `hoppegarten`, `schoenefeld`, `koenigs-wusterhausen`,
`ludwigsfelde`.

**Vorher eine betriebliche Entscheidung einholen:** Welche Orte werden
tatsächlich angefahren und bis wohin? Eine Seite für einen Ort, den niemand
bedient, ist eine Doorway Page. Lieber vier ehrliche Orte als zehn leere.

## Priorität 2 — Erste echte Einsatzberichte

`src/data/cases.ts` – Struktur steht, es gibt drei Muster (`real: false`,
korrekt auf `noindex`). **Null echte Fälle.** Für lokale KI-Antworten und für
Vertrauen ist das der größte Hebel, den kein technischer Kniff ersetzt.

Pro Fall nötig: Leistung, Bezirk, Objektgröße, Räume, Etage, Aufzug,
Besonderheit, enthaltene Leistungen, Dauer, Personenzahl, realer Preis oder
Preisrahmen, Bilder, **schriftliche Kundenzustimmung**, Datum.
`checkCase()` blockiert die Veröffentlichung, solange `real: false` ist oder
noch Platzhalter im Text stehen.

Drei belegte Fälle schlagen dreißig erfundene. Ohne Zustimmung: nicht
veröffentlichen, auch nicht anonymisiert erfinden.

## Priorität 3 — Postleitzahlen als Datei

**Stand 24.09.2026: `src/data/serviceAreas.ts` ist angelegt, an den
Content-Audit und an das Anfrageformular angeschlossen.** Modell,
Abfragen und Prüffunktion stehen; `validateServiceAreas()` läuft bei
jedem `npm run audit:content` mit und ist durch
`npm run audit:plz:selftest` abgesichert.

`serviceAreas` ist leer und `plzDataAvailable` steht auf `false`. Der
Audit weist das in der Zusammenfassung aus, damit der Zustand nicht
unbemerkt bleibt, und das Formular zeigt in diesem Zustand keinen
Gebietshinweis an. **Es fehlen nur noch Daten, kein Code.**

**Zwei Abweichungen von der ursprünglichen Beschreibung, bewusst:**

1. `districts` ist ein **Array**, kein Einzelwert `bezirk`.
   Postleitzahlgebiete folgen Zustellrouten, nicht Verwaltungsgrenzen; in
   Berlin überschreitet ein erheblicher Teil der PLZ die Bezirksgrenze. Ein
   Einzelwert würde jede solche PLZ still falsch zuordnen, und die
   ursprünglich geforderte Prüfung auf „widersprüchliche Bezirkszuordnung"
   würde die Realität als Fehler melden statt echte Tippfehler. Für die
   Anzeige gibt es `primaryDistrict`.
2. `bedient` und `umlandpruefungNoetig` sind zu einem Aufzählungstyp
   `service: 'regulaer' | 'nach-pruefung' | 'nicht-bedient'` zusammengefasst.
   Zwei Flags ergäben vier Kombinationen, von denen zwei sinnlos sind
   („nicht bedient, aber Prüfung nötig").

**Offen, in dieser Reihenfolge:**

1. Amtliche PLZ-Liste beschaffen und `dataSource` ausfüllen (Herausgeber,
   URL, Abrufdatum). Ohne Herkunftsnachweis keine Daten – `plzDataAvailable`
   lässt sich dann nicht setzen, ohne dass die Prüfung Fehler meldet.
2. **Betriebliche Entscheidung:** `service` und `priority` je Gebiet.
   Dieselbe Frage wie bei den Umlandorten – wohin wird tatsächlich gefahren?
Mehr ist nicht offen. Sobald beides vorliegt, wirkt es ohne weitere
Codeänderung: Der Audit prüft die Tabelle, und das Formular zeigt den
Gebietshinweis an.

**✅ Erledigt am 24.09.2026 — Formular angeschlossen.**
Das PLZ-Muster steht nur noch an einer Stelle: `PLZ_PATTERN` in
`serviceAreas.ts` speist das `pattern`-Attribut des Feldes **und** die
RegExp im Skript. Vorher stand dasselbe Muster dreimal im Projekt.

Sobald eine erfasste PLZ eingetippt wird, erscheint unter dem Feld ein
Hinweis zum Einsatzgebiet (`aria-live="polite"`). Er ist **rein
informativ und blockiert das Absenden nie** – auch `nicht-bedient` nicht.
Wer dort wohnt, bekommt trotzdem eine Antwort. Die Texte stehen als
`plzTexts` im Frontmatter von `AufwandCheck.astro` und sind über
`satisfies Record<ServiceLevel, string>` an den Aufzählungstyp gebunden:
Kommt ein Status dazu, schlägt die Typprüfung fehl, statt dass der neue
Fall im Browser stillschweigend nichts anzeigt.

Das Skript läuft als `is:inline` und kann deshalb nichts importieren. Es
bekommt seine Daten über `define:vars` aus `serviceLevelMap()` – nur PLZ
und Status, keine Ortsteile, keine Bezirke. Im heutigen Zustand steht
dort `{}`, das Client-Bündel bleibt bei 2,2 kB.

**Der Status wird mitgesendet** – verstecktes Feld `gebiet`, vom Skript
gesetzt. Übertragen wird der **Schlüssel** (`regulaer` / `nach-pruefung` /
`nicht-bedient`), nicht der Anzeigetext: So bleibt die Leitung stabil,
wenn eine der beiden Seiten ihre Formulierung ändert. Alle fünf Schichten
sind gepflegt:

| Schicht | Was dort steht |
|---|---|
| `AufwandCheck.astro` | verstecktes Feld, `plzShort` für die Zwischenzusammenfassung, `sessionStorage` |
| `anfrage-erhalten.astro` | Beschriftung „Einsatzgebiet" |
| `public/api/anfrage.php` | `$gebietsLabels`, Mailzeile, JSON-Ablage über `$fields` |
| `datenschutz.astro` § 4 | Absatz zur abgeleiteten Gebietsangabe |

Das PHP prüft den Wert **gegen eine feste Liste** und verwirft alles
andere. Das widerspricht nicht der Regel bei den Zusatzleistungen: Die
sind eine wachsende Auswahl, die am Server nicht scheitern soll; das
Einsatzgebiet ist ein abgeleiteter Status mit genau drei möglichen
Werten. Ein leerer Wert ist gültig – ohne JavaScript, bei unbekannter PLZ
oder solange keine Daten gepflegt sind. Die Anfrage geht trotzdem durch.

**✅ Erledigt am 24.09.2026 — Prüfung angeschlossen.**
`scripts/content-audit.mjs` ruft `validateServiceAreas()` auf und prüft
damit bei jedem Build Dubletten, ungültige PLZ, unbekannte Slugs,
`primaryDistrict` außerhalb der eigenen Liste, Ort gegen Nummernbereich
und fehlende Gebiete. Fehler blockieren, Warnungen erscheinen als
Hinweise. Übergeben werden **alle** Bezirks- und Ortsslugs, nicht nur die
veröffentlichten: Eine PLZ darf auf einen Ortsentwurf zeigen.

Der dritte, optionale Parameter von `validateServiceAreas()` existiert
ausschließlich für die Selbstprüfung – im Audit bleibt er weg, dann
gelten die Modulwerte. Die Prüfung selbst ist durch
`npm run audit:plz:selftest` abgesichert (13 Gegenbeispiele plus
Gegenprobe, `scripts/service-areas-selftest.mjs`).

`getServiceLevel()` antwortet 'unbekannt', solange keine Daten vorliegen.
Dieser Fall muss behandelt werden und darf **nicht** auf 'nicht-bedient'
abgebildet werden: Eine Anfrage abzuweisen, weil eine Tabelle unvollständig
ist, wäre schlechter als gar keine Prüfung.

**Keine eigene Seite je PLZ.** Postleitzahlen dienen der
Verfügbarkeitsprüfung, nicht der Seitenerzeugung.

## Priorität 4 — Sammelseite für Kleinaufträge

`/moebel-sperrmuell-abholung-berlin/` als eine starke Seite für Sofa,
Matratze, Schrank, Waschmaschine, Kühlschrank, Kellerreste – mit den
Qualifizierungsfragen (weitere Möbel? ganzer Raum? Keller? Übergabe geplant?).

**Achtung Konflikt:** `/leistungen/sperrmuellabholung-berlin/` bedient
dieselbe Suchintention. Entweder die alte Seite per `redirects` in
`astro.config.mjs` auf die neue leiten und alle internen Verweise umhängen
(`related` in `services.ts`, `situations.ts`, Startseite, Footer), oder die
neue Seite gar nicht bauen. Zwei konkurrierende Seiten sind schlechter als
eine.

---

## Was fertig ist und nicht angefasst werden muss

- Positionierung auf Komplettaufträge: Hero, Startseitenreihenfolge,
  Situationseinstiege, Meta-Daten
- `/hausverwaltungen-immobilienpartner/` inklusive Schema und Verlinkung
- Anfrageformular mit Umfang, Größe, Anlass und Zusatzleistungen über alle
  vier Schichten
- Kostenträger-Abschnitt auf `/kosten/` mit Prüfdatum
- `robots.txt`: Suchbots erlaubt (OAI-SearchBot, ChatGPT-User,
  PerplexityBot, Claude-SearchBot, Claude-User, DuckAssistBot,
  Applebot-Extended), Trainingssammler gesperrt
- `llms.txt` auf die neue Positionierung umgestellt, mit Anlässen und
  Kostenträger-Abschnitt
- Kontaktdaten, Anschrift, Firmierung vollständig in `src/config/site.ts`
- Impressum ohne Platzhalter; interne Hinweiskästen nur noch im Dev-Modus

## Offene Punkte, die niemand aus dem Code beantworten kann

Diese brauchen eine Antwort vom Betreiber, nicht Recherche:

- ✅ **Mailversand erledigt (28.09.2026).** Der Betreiber hat bestätigt,
  dass Anfragen per Mail ankommen. Der SMTP-Block in `config.local.php`
  steht damit auf dem Server.
- AV-Vertrag mit Hostinger nach Art. 28 DSGVO abgeschlossen?
- Logfile-Speicherdauer beim Hoster
- USt-IdNr., Steuernummer oder Kleinunternehmerregelung nach § 19 UStG
- Echte Erreichbarkeitszeiten (`openingHours` steht auf Platzhaltern)
- Fahrzeuge über 3,5 t? Dann Erlaubnis nach § 3 GüKG ins Impressum
- Betriebshaftpflicht vorhanden? Nur dann darf sie erwähnt werden
- ~~Welche Umlandorte werden wirklich bedient?~~ Beantwortet: 120 km (E-018)
- Ist die Lindenstraße für Kundschaft aufsuchbar? Dann
  `hasVisitableAddress: true`

## Testanfrage vor dem Livegang

`public/api/anfrage.php` wurde um `umfang`, `flaeche`, `anlass` und
`zusatzleistungen[]` erweitert, am 24.09.2026 zusätzlich um `gebiet` und
den SMTP-Versand.

**Seit 24.09.2026 ist PHP auf dem Entwicklungsrechner installiert**
(PHP 8.3, `winget install --id PHP.PHP.8.3`). Die frühere Aussage „kein
PHP auf dem Entwicklungsrechner" gilt nicht mehr. Lokal prüfbar sind
damit **Syntax** (`php -l`) und das **SMTP-Gespräch**
(`npm run audit:mail:selftest`).

Weiterhin **nicht** lokal prüfbar und nur auf dem Server zu belegen:
tatsächliche Mailzustellung, Datei-Uploads, `.htaccess`-Verhalten,
Rate Limiting unter echten Bedingungen.

Auf dem Server eine echte Anfrage senden und prüfen, ob alle Angaben in
der Mail und in der JSON-Ablage unter `api/_storage/anfragen/` ankommen
und ob der Betreff den Umfang enthält.

**DNS-Stand, am 24.09.2026 gemessen — hier ist nichts mehr zu tun:**

| Prüfung | Befund |
|---|---|
| MX | `mx1/mx2.hostinger.com` → Hostinger Mail, nicht Titan |
| SPF | `v=spf1 include:_spf.mail.hostinger.com ~all` |
| DKIM | `hostingermail-a`, `-b`, `-c` alle im DNS |
| `smtp.hostinger.com:465` | erreichbar |

Der SPF-Eintrag deckt Hostingers **Mailserver** ab – nicht den Webserver,
über den `mail()` verschickt. Genau darin liegt die Ursache: Die Domain
ist sauber eingerichtet, nur nahm der bisherige Versandweg einen Weg
daran vorbei.

**Zum Versandweg (der Grund, warum bisher keine Mail ankam):**

1. Mail angekommen? Auch den Spam-Ordner ansehen.
2. Neueste JSON-Datei öffnen: `mailWeg` muss `smtp` sein. Steht dort
   `mail()`, greift der SMTP-Block in `config.local.php` nicht.
   `mailVersand` muss `ok` sein; `mailFehler` nennt sonst den
   gescheiterten Schritt.
3. Im Kopf der angekommenen Mail `spf=pass` und `dkim=pass` prüfen. Das
   ist der eigentliche Beweis – eine angekommene Mail allein kann Glück sein.
4. Rückfallebene: `smtpHost` testweise leeren, Anfrage senden. `mailWeg`
   muss wieder `mail()` sein und die Anfrage trotzdem durchgehen.

**Wenn weiterhin keine Mail ankommt, grenzt die JSON-Ablage ein:**

| Befund | Bedeutung |
|---|---|
| keine Datei | Anfrage erreicht PHP nicht – Routing, 403 oder Deployment |
| `mailWeg: mail()` | `config.local.php` greift nicht oder der SMTP-Block fehlt |
| `mailVersand: fehlgeschlagen` + `mailFehler` | SMTP-Problem, der Text nennt den Schritt |
| `mailVersand: ok`, Mail fehlt | Zustellung/Spamfilter – SPF und DKIM prüfen |
| `mailHinweis` vorhanden | `from` wich von `smtpUser` ab und wurde korrigiert |

**Zusätzlich für `gebiet` (erst sinnvoll, wenn PLZ-Daten gepflegt sind):**

1. Mit einer erfassten PLZ absenden – die Mailzeile „Einsatzgebiet:" muss
   den ausgeschriebenen Text zeigen, die JSON-Ablage den Schlüssel.
2. Mit einer unbekannten PLZ absenden – es muss „(nicht ermittelt)"
   dastehen und die Anfrage trotzdem durchgehen.
3. **Adversativ:** mit abgeschaltetem JavaScript oder manipuliertem Feld
   (`gebiet=<beliebiger Text>`) absenden. Erwartet wird „(nicht
   ermittelt)"; es darf kein fremder Text in der Mail landen.

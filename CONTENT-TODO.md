# CONTENT-TODO: Was noch an echten Daten fehlt

## SEO-2027-01 · Operation 5 Werktage, erste Stufe, 02.01.2027

Umgesetzt: Positionierung der Startseite (E-024), Titles, Beschreibungen und Direktantworten für Entrümpelung, Wohnungs-, Haushaltsauflösung und Keller mit Festpreis und kostenloser Besichtigung, Ratgeber um „Matratze entsorgen“ und „Sofa entsorgen“ erweitert, BSR-Gebühren mit Prüfdatum. **Inhaltsfehler behoben:** Kostenseite und Sperrmüllseite behaupteten, Sperrmüll müsse für die BSR bereitgestellt werden. Laut bsr.de (02.01.2027) holt die BSR aus jeder Etage ab. Leere Einsatzberichte aus Index, Navigation, Footer und llms.txt. Link zur eingestellten EU-Streitschlichtungsplattform aus dem Impressum entfernt. Bewertungsstand 28, direkter Bewertungslink aus der Place-ID. Messung siehe E-025. `audit:demand:selftest` an die Eigenleistung aus E-022 angepasst, war seitdem rot.

Live seit 02.01.2027: hostinger-live 4304ef4 (Quelle 3bf2b78), vorher e8b96b2. Live gelesen: Startseite und Sperrmüll-Kostenseite. `sh24-daten/` unverändert. IndexNow für acht URLs per GET gesendet, Annahme nicht bestätigt (Antwort ohne Inhalt); `.indexnow-state.json` nicht fortgeschrieben.

Offen beim Betreiber: Google-Profil (alte Nummer, Name, Hausnummer, Hauptkategorie, Fotos), Freigabe der Messung, Preisrahmen aus echten Aufträgen, erster freigegebener Einsatzbericht, Search-Console-Zugang.

## MEAS-2027-01 · Conversionmessung eingeschaltet, 02.01.2027

Betreiberfreigabe „Ja“. Zählt Einstiege je Kanal, Telefon- und WhatsApp-Klicks und Formularschritte auf dem eigenen Server, ohne Speicherung im Gerät (E-025). Datenschutzerklärung § 4 und § 7 ergänzt: Der Herkunftskanal wurde schon vorher mit jeder Anfrage übertragen, stand dort aber nicht. Öffentlicher Platzhalter zur Speicherdauer in § 3 entfernt. Nicht anwaltlich geprüft.

## SEO-ORGANIC-01 · Nachlass und Todesfall-Ratgeber lokal vorbereitet

Lokaler Entwurf in src/data/services.ts und src/data/guides.ts. Titel und Beschreibung der Nachlassseite sowie zwei kontextuelle Links angepasst. Seitentitel fuer Charlottenburg-Wilmersdorf und Spandau lokal ueberarbeitet. Prüfungen build, check, audit:content, audit:build und seo:all bestanden. Zwei bestehende Hinweise zur Linkgewichtung bleiben offen. Details und Messbasis in docs/ORGANIC-DOMINATION.md.

Live freigegeben und veröffentlicht. Release 13a4907: vier Seiten öffentlich mit dem freigegebenen Stand verglichen, jeweils HTTP 200. IndexNow: vier URLs, HTTP 200. Tatsächliche Indexierung und Suchleistung nach 7, 14, 30, 60 und 90 Tagen vergleichen. Kein Rankinggewinn gemessen.

## Shipped (live) · FILM-2026-01 · Markenfilm auf der Startseite, 30.12.2026

Freigabe des Betreibers vom 30.12.2026. `MarkenFilm.astro` zwischen Vertrauenszeile und Leistungen, Start erst beim Klick, quer ab 48em, darunter hoch, Untertitel, Kennzeichnung als KI-generiert (E-021).

**Offen beim Betreiber:** Beleg für „Über 700 positive Kundenerfahrungen“ bereithalten; echte Einsatzaufnahmen liefern, damit die KI-Szenen ersetzt werden können.

## Shipped (live) · OPS-2026-04 · Fehler in `sh24-config.php` kosten keine Anfrage, 30.12.2026

Tippfehler in der Datei beenden das Formular nicht mehr mit HTTP 500, ein abgelehntes Postfach verhindert die Mail nicht mehr (E-020). Die JSON-Ablage hält `configFehler` und `mailErsatz` fest, die Mail beginnt dann mit „ACHTUNG“. Geprüft: `audit:config:selftest` 16 Fälle, `audit:request:selftest` 16 Fälle.

Live seit 30.12.2026 mit Freigabe des Betreibers (Quelle 882b3ba, `hostinger-live` 91bd166): 83 Adressen bytegleich mit dem Build, Testanfrage SH-261230-069FA mit `mailWeg` smtp und `mailVersand` ok, `sh24-daten/` vollständig. Der Fehlerfall selbst ist nur im Selbsttest geprüft, nicht an der Live-Datei.

## Shipped (live) · MAIL-2026-02 · Fotos hängen an der Anfrage-Mail, 30.12.2026

Anlass: Der Betreiber fand die Fotos einer Anfrage nur über den Dateimanager. Neu (E-019): Kopien mit höchstens 1600 Pixeln hängen an der Mail, die Originale bleiben auf dem Server. Zusammen höchstens 12 MB, über `mail()` 7 MB; was nicht passt, nennt die Mail als „NICHT im Anhang“. Nimmt der Mailserver die Mail mit Fotos nicht an, geht sie sofort ohne Fotos raus. Die JSON-Ablage hält `mailFotos` und gegebenenfalls `mailFotosFehler` fest. Abschalten mit `'mailFotos' => false` in `sh24-config.php`.

Datenschutzerklärung: § 5 nennt die Kopie im Postfach und deren Löschung, § 8 den Mailanbieter (vorher Platzhalter).

**Offen beim Betreiber:** Anfrage-Mails mit Fotos spätestens nach 90 Tagen löschen, das Datum steht in jeder Mail. ~~SMTP-Zugang eintragen~~ ✅ 30.12.2026 (MAIL-2026-01). Das Postfach fasst 1 GB; bei zwölf Fotos kommen je Anfrage etwa 5 bis 10 MB dazu.

Live seit 30.12.2026 mit Freigabe des Betreibers (Quelle a821dd6, `hostinger-live` 99e3f45): 83 Sitemap-Adressen HTTP 200 und bytegleich mit dem Build, Endpunkt nimmt an und weist unvollständige Anfragen ab, `api/lib/` gesperrt, `sh24-daten/` unverändert. Testanfrage SH-261230-B0AB2 am selben Tag: Der Mailserver hat die Mail mit zwei Bildern angenommen.

## Shipped (live) · REGION-2026-01 · Umland bis 120 km und Großaufträge darüber, 30.12.2026

Vorgabe des Betreibers: bis 120 km um Berlin jede Auftragsgröße, darüber nur Großaufträge (E-018). Neu: 15 Ortsseiten (`src/data/additionalTowns.ts`), vier Leistungsseiten (`src/data/additionalServices.ts`: Fernumzug, Großaufträge über 120 km, Dachboden, Möbeltransport), Übersicht `/brandenburg/` neu geschrieben. Die Regel steht jetzt auch in Startseite, Berlin, Kontakt, Leistungen, Über uns, Footer, llms.txt und MCP-Daten. Ortsseiten öffnen das Formular mit eingetragenem Ort, Umzug und Transport fragen nach der Zieladresse. Quellen: docs/QUELLEN-ORTSSEITEN.md.

Geprüft: 91 Seiten, 83 indexierbar (vorher 84/64), 0 Fehler, zwei begründete Linkgraph-Hinweise (E-018). `seo:selftest` 20/20; ein Fall hatte `/brandenburg/teltow/` fest als Entwurf eingetragen und sucht seinen Entwurf jetzt selbst.

**Offen beim Betreiber:** Ortstexte gegenlesen, Erlaubnis nach GüKG bei Fahrzeugen über 3,5 t prüfen, „Großauftrag“ bei Bedarf enger fassen. Neue Seiten in der Search Console einreichen, Einsatzgebiet im Google-Unternehmensprofil auf dieselbe Regel stellen.

Live seit 30.12.2026 mit Freigabe des Betreibers (Quelle 5a352a8, `hostinger-live` eb28d09): alle 83 Sitemap-Adressen HTTP 200 und bytegleich mit dem Build, Formular übernimmt Ort und Leistung, Honeypot-Probe in Ordnung, `sh24-daten/` unverändert. IndexNow: 78 Adressen angenommen (HTTP 200).

## Shipped (live) · AGENT-2026-01 · Zugang für KI-Agenten, 30.12.2026

Anlass: Hostinger-Scan „Agent Readiness“, Stand 30.12.2026 80/100. Umgesetzt (E-017, Übersicht in docs/KI-CRAWLER.md): Content-Signal in der robots.txt, Startseite als Markdown bei `Accept: text/markdown`, `Link`-Kopfzeile auf `/llms.txt`, lesender MCP-Server `/api/mcp.php` mit Server Card, Startseitenformular als WebMCP-Werkzeug. Kontakt, Impressum und Über uns waren bereits verlinkt (Scan: bestanden).

Geprüft: Gate 0/0 (84 Seiten, 64 indexierbar), `seo:selftest` 20/20, `audit:mcp:selftest` 14/14, offizielle MCP-Clients gegen lokalen Apache, Server Card gegen das v1-Schema, Formularwerkzeug in Chromium 159 erkannt, Startseite oben bei 390 und 1280 px pixelgleich zum Stand davor.

Live seit 30.12.2026 (Quelle d8e5dc1, `hostinger-live` d32dc52): Browser erhalten HTML, Agenten Markdown, alle 64 Sitemap-Adressen 200, Scan 96/100 (A). Nach dem ersten Deployment korrigiert: LiteSpeed gab maskierte Anführungszeichen in der `Link`-Kopfzeile mit Backslash aus.

**Bewusst offen:** Freigabe für Trainingsbots (−4 Punkte) und `ai-input` im Content-Signal – beides entscheidet der Betreiber. Die beiden Kündigungsratgeber sind seit REGION-2026-01 per IndexNow gemeldet; Search Console steht noch aus.

## Shipped (live) · OPS-2026-03 · Anfragen überstehen Deployments, 30.12.2026

Jeder Push auf `hostinger-live` löschte `api/_storage/` mit Anfragen, Fotos und Nachfrageregister (am 30.12.2026 zweimal gemessen, Inhalte vollständig zurückgespielt). Seitdem setzt `sh24-config.php` oberhalb von `public_html` den Speicherort auf `sh24-daten/` daneben. Geprüft: vorhandene Daten vollständig umgezogen und lesbar, Probe über die echte Website schreibt nur noch am neuen Ort, von außen nicht abrufbar. Keine Codeänderung. Offen: nach dem nächsten Push einmal prüfen, dass `sh24-daten` unverändert ist.

## Shipped (live seit 30.12.2026) · LEAD-2026-01 · Anfragen dürfen nicht unbemerkt bleiben, 17.11.2026

Betreiber meldet: weiterhin keine Anfragen. Befunde: (1) Formularmails landen nachweislich im Spam (MAIL-2026-01), eine Anfrage kann also eingegangen sein, ohne gesehen zu werden. (2) Fehler auf der Bestätigungsseite: `.btn` überschrieb das `hidden`-Attribut, nach erfolgreichem Absenden blieb „Vorhaben anfragen“ sichtbar – wirkt wie „nicht angekommen“. (3) Eine Websuche am 17.11. zeigt für schnellhelfer24.de noch den alten Seitenstand (Titel „Stressfreie Umzüge & Entrümpelungen“, „ab 69,99 €“, „24/7“) mit der **alten Nummer 0176 86066817**; site:-Abfrage ohne Treffer. Betreiber bestätigt am 17.11.: einzig gültige Nummer ist 0176 44457385 – Anrufe über die alte Nummer gehen verloren. Google-Profil und Verzeichnisse müssen geprüft und umgestellt werden (Anleitung oben in docs/VERZEICHNIS-CHECKLISTE.md). (4) Seit c524549 nichts mehr live (Deploy-Freigabe offen).
Umgesetzt: globale Regel `[hidden] { display: none !important; }`; auf der Bestätigungsseite Knopf „Referenz per WhatsApp senden“ (nur Referenz und Leistung, Hinweis auf Datenschutz § 6), damit jede Anfrage zusätzlich auf dem Telefon erscheint. Geprüft: 83 Seiten ohne sichtbares `hidden`-Element beim Laden (alt/neu gleich), Formular in vier Varianten alt/neu identisch (Schritte, Datenmenge), Bestätigungsseite jetzt ohne „Vorhaben anfragen“ und mit WhatsApp-Knopf; Gate 0/0, audit:request:selftest 7/7.

## Shipped (live seit 30.12.2026) · SEO-2026-08 · Zwei Ratgeber zur Kündigung der Mietwohnung, 02.11.2026

Lücke vor den Stufe-A-Leistungen: Wer eine Nachlass- oder Wohnungsauflösung braucht, sucht vorher, wie die Wohnung gekündigt wird. Neu: `/ratgeber/mietvertrag-kuendigen-todesfall/` (Eintritt §§ 563/563a, Monatsfrist § 564, Frist § 573d, Form, Originalvollmacht § 174, Musterschreiben) und `/ratgeber/wohnung-kuendigen-pflegeheim/` (kein Sonderkündigungsrecht, § 573c, Vollmacht, Betreuer mit Genehmigung nach § 1833 Abs. 3, Ablauf, Hilfe zur Pflege). Rechtsangaben mit Gesetzesquellen (gesetze-im-internet.de, geprüft 02.11.2026), Hinweis „keine Rechtsberatung“, keine Preise, keine Leistungsversprechen über die bestehenden Seiten hinaus. Je ein Pexels-Beispielbild (IMAGE-SOURCES.md; ein Kandidat mit lesbarem englischem Abschiedsbrief verworfen). Eingehende Links von Nachlassauflösung, Seniorenumzug, Ratgeber Todesfall und Kosten Seniorenumzug. Gate: 84 Seiten / 64 indexierbar, 0 Fehler, 0 Warnungen, Kannibalisierung 0. Browser: beide Seiten bei 375/1280 px ohne Überlauf, Bild geladen, Article- und FAQPage-Schema, keine JavaScript-Fehler. **Offen:** Deployment, danach IndexNow und Search-Console-Einreichung beider URLs.

## Shipped (live seit 30.12.2026) · GROW-2026-03 · Herkunft der Anfragen nach Kanal + Unterlagen für Profile, Verzeichnisse, Anzeigen, Partner, 28.10.2026

Umsetzung von docs/WACHSTUMSPLAN-ANFRAGEN.md, soweit ohne Betreiber möglich. **Code:** `detectSource()` (Analytics.astro) und `ALLOWED_CHANNELS` (events.php) kennen neu `profile`, `directory`, `portal`, `partner` (über `utm_medium` oder Verweis bekannter Verzeichnisse/Portale); das Nachfrageregister übernimmt den Kanal über das Feld `quelle`. Browserprüfung: acht Fälle inkl. Seitenwechsel liefern den erwarteten Kanal. **Unterlagen:** Eintrags-Kit mit Profilbeschreibung (`site.profileDescription`, 616/750 Zeichen, Kit bricht über 750 ab), Dienstleistungsliste ohne Maler/Tapezieren und Links mit Kennung je Portal; docs/GOOGLE-ADS-ENTWURF.md (Stufe A, Ausschlüsse, Texte, `npm run ads:laengen` prüft die Zeichengrenzen); docs/VORLAGEN-ANSPRACHE.md (Partnerbriefe, Gesprächsleitfaden, Bewertungsbitten, Antworten; § 7 UWG: keine Kalt-E-Mails); docs/VERZEICHNIS-CHECKLISTE.md (Anmeldewege, Abzockwarnung). **Nichts versendet, kein Profil angelegt, keine Anzeige geschaltet.** Offen beim Betreiber: Profile anlegen und URLs melden (→ `site.profiles`), Bewertungslink melden (→ `site.reviewLink`), Anzeigen erst nach MAIL-2026-01.

## Shipped (bereitgestellt c524549, Live-Prüfung offen) · SEO-2026-07 · „Wohnungsauflösung Kosten“ abgedeckt, 28.10.2026

Keine Seite zielte auf die Kostenfrage zur Wohnungsauflösung (P5). Statt einer neuen URL, die mit Leistungsseite und Haushaltsauflösungs-Kosten konkurriert hätte, deckt `/kosten/kosten-haushaltsaufloesung-berlin/` jetzt beide Begriffe ab: H1, Title, Description und Direktantwort, dazu ein neuer Abschnitt „Was bei einer Wohnungsauflösung zusätzlich in den Preis eingeht“ (Übergabezustand, Termin) mit Verweis auf den Übergabe-Einstieg und eine neue FAQ. Keine Preise, keine neuen Rechtsaussagen. Die Leistungsseite verlinkt mit dem Ankertext „Was eine Wohnungsauflösung kostet“. URL unverändert. Gate 0/0, Kannibalisierung 0.

## Shipped (bereitgestellt c524549, Live-Prüfung offen) · BILD-2026-04 · Titelbilder für alle Ratgeber- und Kostenseiten, 23.10.2026

13 Seiten hatten kein Bild: 9 Ratgeber und 4 Kostenseiten. Jede hat jetzt ein geprüftes Pexels-Beispielbild (Auswahl und Aussortiertes in IMAGE-SOURCES.md). Kostenseiten melden das Bild jetzt als `primaryImageOfPage`. `Article.image` nennt bei allen Ratgebern und Kostenseiten zuerst das inhaltliche Titelbild und danach das Vorschaubild (vorher nur das allgemeine Vorschaubild). Die Bild-Sitemap nimmt die Bilder automatisch auf (76 Bildeinträge). Gate 0 Fehler/0 Warnungen; 13 Seiten bei 375 und 1280 px: Bild als AVIF geladen, sofort statt verzögert, Kennzeichnung sichtbar, kein Überlauf, keine JavaScript-Fehler. Damit hat jede indexierbare Leistungs-, Ratgeber- und Kostenseite ein Inhaltsbild.

## Shipped (bereitgestellt 0a6afbd, Live-Prüfung offen) · GROW-2026-01 · Nachfrageregister und Betriebsbereich, 22.10.2026

Personenfreier Registereintrag je Anfrage (`lib/nachfrage.php`), freiwillige Frage „Ist vor Ihrer Entscheidung noch etwas offen?“, Betriebsbereich `/api/betrieb.php` mit Ergebniserfassung, Nachfrageverzeichnis und CSV. Anonymisierung nach 180 Tagen. Datenschutzerklärung § 4 ergänzt. `audit:demand:selftest` (Listenabgleich, 53 Einheitsfälle, Integration) und 33 Browserprüfungen bestanden. **Offen:** Betreiberfreigabe und Deployment; Zugang einrichten (`php scripts/betrieb-passwort.php`, docs/NACHFRAGE-SYSTEM.md § 6); Datenschutzabschnitt anwaltlich mitprüfen (A5). Erfolg: ≥ 80 % Ergebnisse binnen 14 Tagen, ≥ 2 Entscheidungen aus ≥ 5 Anfragen in 8 Wochen.

## Shipped (bereitgestellt 0a6afbd, Live-Prüfung offen) · GROW-2026-02 · Übergabe zum festen Termin, 22.10.2026

Baustein `HandoverOffer.astro` auf Wohnungs-, Nachlass-, Haushaltsauflösung und Partnerseite; Formularschalter bei Räumungsleistungen mit Pflicht-Übergabetermin und Anforderungsliste (Zuständigkeit eigen/Fachbetrieb/nicht angeboten); Mail gruppiert, Betreff „Übergabe“; Bestätigungsseite mit Ablauf ohne Termin-/Preiszusage. Messung im Verzeichnis gegen alle übrigen Anfragen. Entscheidung nach 10 Pilotfällen oder 12 Wochen (Kriterien docs/NACHFRAGE-SYSTEM.md § 4). Ereignis `handover_cta_click` ergänzt (wirksam erst mit aktivierter Messung). **Offen:** Fachbetrieb für Übergaben benennen.

## Shipped (bereitgestellt 0a6afbd, Live-Prüfung offen) · UX-2026-02 · Bestätigungsseite: Schritttext in schmaler Spalte

„Wie es weitergeht“ auf `/anfrage-erhalten/` brach mobil Wort für Wort um (Absatz fiel in die Ziffernspalte; 3.694 → 853 px). Eine CSS-Regel in `.steps`; betraf auch Einsatzberichte. Ratgeber-Schritte unverändert.

## Shipped · SEO-2026-06 · Nutzerwege zwischen Ausbau, Wohnwechsel und Objekträumung

Betreiber am 22.10.2026: erst mit SEO weiterarbeiten; Mailarbeit ausdrücklich zurückgestellt. Vier vorhandene Seiten gezielt ergänzt: Ausbau-Angebote nach Räumung/Transport/Ausbau abgrenzen, Erbratgeber mit Objektkoordination verbinden, Partnerseite um einzelne Sperrmöbel statt pauschaler Komplettauflösung ergänzen; Foto-Ratgeber mit passender Büroauflösung und Schutz lesbarer Akten/Bildschirme. Keine neue URL, Preise, Leistungszusage oder Analyseaktivierung. Ausgangsbasis 82/62 Seiten, drei Linkgewichtungshinweise. Lokal umgesetzt und geprüft: weiterhin 82/62 Seiten, jetzt 0 Fehler/0 Warnungen in allen SEO-Prüfungen, keine Prioritäten oder Schwellen geändert. Build, Check, Inhalts-/Buildaudit und 20 Browser-/Linkprüfungen bestanden. Betreiberfreigabe am 22.10.2026 „ok gop“. Live über 844ba7b (Quelle af6200a) bestätigt: alle 62 indexierbaren URLs HTTP 200 und Build identisch, 20 Live-Browser-/Linkprüfungen bestanden. IndexNow fünf geänderte URLs HTTP 200 angenommen. Keine neue echte Testanfrage, keine zusätzliche Mailarbeit.

## Shipped · SEO-2026-05 (Flächenplanung, 22.10.) · Organische Kundengewinnung, erste Ausbaustufe 22.10.2026

Im gemeinsamen Stand mit Remote 873bde6 umgesetzt, geprüft und live bestätigt (3b64b49): Wandflächenrechner mit geometrischer Planung und ausdrücklicher Übernahme in Anfrage, individueller Angebotsvergleich für Innenausbau, Verbesserungen vorhandener kaufnaher Seiten und leistungsbezogene Anfrage-Links. Keine neuen Ortsserien, Fantasiepreise oder Referenzfälle. Fehlende GSC/Bing-/Conversion-Exporte und Margen verhindern datenbasierte Aussage zu Rankingpotenzial, Rückfragenquote und Profitabilität. Quellen-/Prioritäten-/Messplan ist unter docs/SEO-AUSBAU-2026-10-22.md geführt. Betreiberfreigabe am 22.10.2026 mit „go“ erhalten; Zusammenführung abgeschlossen (82/62, drei bewertete Linkhinweise); alle 62 indexierbaren URLs live HTTP 200 und Build-Abgleich bestanden. 33 Live-Browserchecks und zusätzliche Bildprüfung bestanden. IndexNow 39 URLs, HTTP 200 angenommen.

## Shipped · MEAS-2026-01 · Absendeversuche, Empfang und Auftrag trennen

Befund 22.10.: Ereignisbericht bezeichnet Absendeversuche als Anfragen und fragt nach beauftragten Leistungen, obwohl nur Anfrage-Empfang gemessen wird. In dieser Ausbaustufe im Bericht korrigiert und mit isolierten Testdaten geprüft; keine Aktivierung der serverseitigen Messung oder neue Einwilligungsentscheidung. Rechnerereignisse enthalten nur feste Positionsnamen und keinen Plan, keine Maße oder Kontaktdaten.


## Offen · LOCAL-2026-01 · Unternehmensadresse im Verzeichnistreffer prüfen

Am 22.10. nennt ein Cylex-Suchsnippet Lindenstraße 14, während zentrale Website/Impressum Lindenstr. 16 führen. Direkte Verzeichnisseite nicht abrufbar; möglicher veralteter Treffer, keine bestätigte aktuelle Abweichung. Betreiber-/Eintragsprüfung und Korrekturentwurf in docs/SEO-AUSBAU-2026-10-22.md. Keine externe Nachricht oder Stammdatenänderung erfolgt.

## Shipped · UX-2026-01 · Neue Startseite und Anfrageführung live

Startseite und Anfrageweg am 21.10.2026 lokal überarbeitet. Umsetzung und Quellen: docs/PRODUKT-UND-DESIGN.md, Entscheidung E-013. Betreiberfreigabe am 21.10.2026 mit „ok go“ erhalten. Live über 676e39e bestätigt: 58 indexierbare URLs HTTP 200, drei adaptive Formularzweige bei 375/768/1440 px ohne Überlauf oder JavaScript-Fehler, alle Bilder geladen. Der zunächst beobachtete Konfigurationsabbruch wurde anschließend unter OPS-2026-02 repariert. Lokale Tests ersetzen den Posteingang nicht. Richtwerte für Nutzungsmetriken sind Ziele, keine nachgewiesenen Steigerungen. Authentifizierter Projektstatus und direkte Montagebuchung bleiben bis zu echten Kapazitäts-/Preis-/Prozessdaten zurückgestellt.

## Shipped · FLOW-2026-01 · Empfang nur nach Speicherung

Anfrage vor Mailversand gespeichert, Speicherfehler führen zum Fehlerweg, Statusaktualisierung erhält ursprünglichen Datensatz. Entwurf bleibt bei Fehler erhalten. Antwortweg E-Mail erfordert Adresse. Bestätigung zeigt tatsächliche angenommene Fotozahl und Hinweis bei fehlenden Fotos. Sechs lokale Endpoint-Szenarien und bestehende 14 SMTP-Fälle bestanden; Code mit UX-2026-01 veröffentlicht; tatsächlicher Formularempfang anschließend unter OPS-2026-02 nachgewiesen.


## Shipped · OPS-2026-02 · Formularannahme und Mail-Empfang wiederhergestellt

Am 21.10.2026 nach Deployment 676e39e eine regulär ausgefüllte, ausdrücklich als technischer Test markierte Anfrage ohne Honeypot und mit gültigen Betreiber-Kontaktdaten abgeschickt. Ergebnis: HTTP 302 auf /angebot-anfragen/?fehler=1&grund=nicht-konfiguriert. Keine Empfangsreferenz, kein Nachweis einer gespeicherten Anfrage oder Mailzustellung. Dies ist ein anderer Befund als die unter OPS-2026-01 als unzuverlässig dokumentierte Honeypot-Probe; die damalige Betreiberbestätigung bleibt als historische Aussage bestehen.

Reparatur nach E-014: Öffentliche Empfänger-/Absenderadresse als deployfester Standard, vorhandene private SMTP-Konfiguration gewinnt. Ohne sie bestehender mail()-Transport; Mailfehler auf Empfangsseite ausdrücklich sichtbar. Sieben lokale Anfragefälle einschließlich fehlender privater Kontaktwerte und zentralem Adressabgleich bestanden. Live über 2a8a55f / Quelle 5051448: Nach zusätzlicher ausdrücklicher Testfreigabe reguläres Browserformular abgeschickt (leerer Honeypot, über zehn Sekunden ausgefüllt). Erfolgreiche Empfangsweiterleitung mit SH-261021-DAF10 und versand=ok; Bestätigungsüberschrift korrekt, kein Mailwarnhinweis. Dies belegt Speicherung und Mailübergabe, nicht tatsächliche Inbox-Zustellung. Betreiber bestätigt den tatsächlichen Eingang der Testmail im Spamordner. Formularannahme und Mail-Empfang sind damit nachgewiesen; verbleibende Spam-Einstufung gesondert MAIL-2026-01. Früherer erster schneller Browsertest endete ohne Referenz und wurde nicht als Erfolg gezählt.

Keine Hostinger-/FTP-Zugangsdaten in den vorgesehenen Umgebungsvariablen, keine lokalen Konfigurationsdateien und keine GitHub-Deploy-Secrets verfügbar. Browsersteuerung startet nicht. Für eine gegebenenfalls nötige SMTP-Nachkonfiguration wird autorisierter Serverzugang benötigt, um domains/schnellhelfer24.de/sh24-config.php nach config.example.php mit echtem SMTP-Postfach und privater Ablage einzurichten. Keine Geheimnisse ins Repository oder in Chat-/Befehlsausgaben übernehmen. Danach reguläre Testanfrage, JSON-Ablage und tatsächlichen Posteingang prüfen. Der Fehlerweg zeigt jetzt einen verständlichen Hinweis und verweist auf Telefon/WhatsApp; Entwurf bleibt erhalten.

## Offen · MAIL-2026-01 · Testmail landet im Spam

**Stand 30.12.2026:** Versand läuft jetzt über das eigene Postfach `website@schnellhelfer24.de` (SMTP mit Anmeldung, vom Betreiber in `sh24-config.php` eingetragen). Testanfrage SH-261230-B0AB2 mit zwei erzeugten Bildern: `mailWeg` smtp, `mailVersand` ok, `mailFotos` 2. Diese Mail kam im Posteingang an. Eine weitere Anfrage kurz danach sortierte Hostinger trotz SMTP in den Spam; sie trug anders als die Testmail eine Antwortadresse. Zusammenhang vermutet, nicht belegt. Abhilfe im Postfach hello@: Absender `website@schnellhelfer24.de` auf die Positivliste (Webmail, Einstellungen, Allow / Block Lists). Die beim Einrichten beobachteten Schwachstellen behebt OPS-2026-04.

Ergänzung 22.10.: Browsersteuerung und Windows-Steuerung starten mit technischem Kernel-/Sandboxfehler nicht; keine vorgesehenen Hostinger-/FTP-/SMTP-Umgebungsvariablen vorhanden (nur Namen geprüft). Betreiber wählt ausdrücklich „Erst mit SEO weiterarbeiten“. Eine zu diesem Zeitpunkt ausstehende DNS-Abfrage wurde von der automatischen Freigabeprüfung deshalb abgelehnt und nicht ausgeführt; keine Umgehung, Mailarbeit zurückgestellt.

Betreiber bestätigt am 21.10.2026 den Eingang von SH-261021-DAF10 im Spamordner. Keine Inbox-Zustellung behaupten. Öffentliche DNS-Prüfung: SPF enthält _spf.mail.hostinger.com, DMARC p=none und DKIM-CNAME hostingermail-a sind vorhanden; dies beweist keine erfolgreiche Authentifizierung dieser konkreten Nachricht. Authentication-Results am 21.10. vom Betreiber geliefert: dkim=none, dmarc=fail wegen nicht ausgerichtetem SPF; SPF besteht nur für noreply@srv2025.main-hosting.eu, während Header-From schnellhelfer24.de ist. Damit ist die Absender-Authentifizierung der konkreten Nachricht fehlerhaft. ARC-Signatur ist kein ursprünglicher DKIM-Pass. Nicht die SPF-Regel aufweiten oder den sichtbaren Absender auf den fremden Servernamen umstellen; authentifizierten SMTP-Weg des echten Postfachs konfigurieren. Zugangsdaten und Serverzugang fehlen weiterhin. Die vollständigen Mailkopfzeilen einschließlich Reply-To und Inhalt werden aus Datenschutzgründen nicht ins Repository übernommen. Bestehende Absender-/Envelope-Prüfung nicht blind verändern, keine DNS-Einträge ohne konkreten Befund aufweiten. Hostinger empfiehlt authentifizierten SMTP-Versand für bessere Zustellbarkeit: https://www.hostinger.com/support/11393648-php-mail-limitation-explained-how-to-improve-email-delivery-with-smtp/ (abgerufen 21.10.2026). Für notwendige private SMTP-Konfiguration fehlt weiterhin Serverzugang; keine Passwörter in Quellcode oder Chat übernehmen. Funktionierende Anfrageannahme erhalten.

## Shipped · BAU-2026-01 · Innenausbau-Bereich, 19.10.2026

Umgesetzt im Quellstand: Startseitenbereich mit fünf Einstiegen, Menüeintrag Innenausbau, neue Leistungsseiten innenausbau-berlin und trockenbau-berlin. Bodenverlegung, Küchenmontage und Rückbau bleiben erhalten und sind gemeinsam verlinkt. Leistungen werden automatisch in Anfrageformular und Sitemap übernommen.

Veröffentlicht über hostinger-live (f7c5148). Live-Prüfung am 19.10.2026: Startseite, beide neuen Leistungsseiten und Sitemap mit HTTP 200 und neuen Inhalten. Build, Check, Inhaltsaudit, Buildaudit und SEO-Prüfung bestanden (0 Fehler; 20 redaktionell bewertete Warnungen, siehe E-010). Responsive-Prüfung von 320 bis 1920 px ohne horizontalen Überlauf. Betriebliche Zuständigkeiten und Nachweise gemäß docs/HANDWERKSRECHT.md bleiben vor konkreten Auftragszusagen zu klären; die Seiten behaupten keine pauschale Eigenleistung sämtlicher Gewerke. Der frühere Mailversand-Auftrag wird durch diese Inhaltsänderung nicht als erledigt markiert.

## Shipped · BILD-2026-01 · Objektbilder für Bauleistungen

Fünf lizenzierte Beispielbilder für Startseite und die Seiten Innenausbau, Trockenbau, Rückbau, Boden und Küche ergänzt. Quellen in IMAGE-SOURCES.md. Live über hostinger-live 904524d. Alle fünf Projektprüfungen erfolgreich, 0 Fehler und unverändert 20 dokumentierte Hinweise. Bild- und Layoutprüfung auf sechs Seiten in fünf Breiten (320 bis 1920 px) ohne Fehler. Anschließende Live-Prüfung: sechs Seiten HTTP 200, alle Bilder geladen, sichtbare Beispielbild-Kennzeichnung, kein horizontaler Überlauf.

## Shipped · BILD-2026-03 · Stockfotos für Seiten ohne Bild, 21.10.2026

Fünf Pexels-Beispielbilder eingebaut: Messiwohnung, Sperrmüllabholung, Kellerentrümpelung sowie die Ratgeber „Laminat oder Vinyl" und „Geerbte Wohnung verkaufsfertig". Die Ratgeber-Vorlage (`GuideArticle.astro`) zeigt jetzt ein Titelbild aus `images.ts` (`guide:<slug>`) und meldet es als `primaryImageOfPage`. Auswahl, Aussortiertes und Lizenz in `IMAGE-SOURCES.md`. Gate 0 Fehler / 0 Warnungen; alle fünf Seiten bei 375 und 1280 px ohne Überlauf, Bilder geladen, Beispiel- und Symbolbild-Kennzeichnung sichtbar. Die übrigen Ratgeber und Kostenseiten haben weiterhin kein Bild. Der Pexels-Schlüssel liegt nur lokal in `.env.local`. Node braucht hinter dem Proxy `NODE_USE_ENV_PROXY=1`. Live am 22.10.2026 über 3b64b49 geprüft: fünf Bildseiten HTTP 200, Motive geladen, mobil ohne Überlauf.

## Offen · BILD-2026-02 · Eigene Referenzfotos

Für Innenausbau, Trockenbau, Rückbau, Boden und Küche fehlen eigene, zur Veröffentlichung freigegebene Auftragsfotos. Nach Bereitstellung ersetzen sie die jeweils als Beispielbild gekennzeichneten Stockfotos. Keine fremden Objekte als eigene Referenz ausgeben.

## Shipped · RENO-2026-01 · Trockenbau korrigieren, Maler und Tapezieren ergänzen

Betreiberauftrag vom 20.10.2026: fachlich erkennbaren Trockenbau statt unfertigem Raum zeigen; Malerarbeiten und Tapezieren als eigene Seiten und Startseitenkarten ergänzen. Facharbeiten werden ausdrücklich gesondert über geeignete Fachbetriebe abgestimmt (Leistungsgrenzen A1/B1 aus docs/HANDWERKSRECHT.md). Weitere Fotos für Büroauflösung und Umzug sowie Ausbau-Details auf Innenausbau und Trockenbau. Umsetzung geprüft: Build, Check, Inhaltsaudit, Buildaudit und SEO ohne Fehler; 26 Linkgraph-Hinweise redaktionell in E-011 bewertet. Sieben Seiten bei sechs Breiten von 320 bis 1920 px ohne defekte Bilder oder horizontalen Überlauf geprüft. Am 20.10. zunächst auf hostinger-live ff010f0 bereitgestellt, aber Live-Übernahme damals noch ausstehend. Am 21.10. mit 3ea7c30 vollständig live bestätigt: neue Leistungsseiten HTTP 200, korrigierte Trockenbau-Fotos und neue Bilder geladen. DEPLOY-2026-02 erledigt. Eigene Auftragsfotos bleiben unter BILD-2026-02 offen.

## Shipped · DEPLOY-2026-02 · Hostinger übernimmt aktuellen Live-Zweig

Am 21.10.2026 Live-Übernahme von hostinger-live 3ea7c30 bestätigt. Alle 58 indexierbaren Seiten HTTP 200 mit aktuellen Titeln; Möbelmontage, Malerarbeiten und Tapezieren erreichbar, Trockenbau-Motive korrekt. Live-Browserprüfung ohne defekte Bilder oder Überlauf. IndexNow-Schlüsseldatei korrekt; anschließende Meldung von 53 neuen/geänderten URLs mit HTTP 200 angenommen. Vorherige 404- und Altstandsbeobachtungen vom 20./21.10. sind damit behoben.

## Shipped · SEO-2026-03 · Möbelmontage und Auffindbarkeit, 21.10.2026

Möbelmontage als vollständige Leistungsseite mit Foto und Startseitenkarte ergänzen; mit Umzug, Seniorenumzug, Küche und Innenausbau verbinden. Suchbegriffe der Bauseiten präzisieren, primäres Inhaltsbild im WebPage-Schema ausweisen, llms.txt um Ausbau und Leistungsgrenzen ergänzen. Kontextuelle Verweise aus passenden vorhandenen Leistungen stärken. Keine Rang- oder KI-Nennungsgarantie. Quellstand geprüft: 78 HTML-Seiten, 58 indexierbar, 0 Fehler, 13 Linkgraph-Hinweise statt vorher 26. Build, Check, Inhalt, Buildaudit, SEO, 16/16 SEO-Gegenbeispiele und Ereignisabgleich bestanden. 83 semantische Crawlerchecks und Darstellung auf sechs Breiten erfolgreich, genau eine Möbelmontage-Formularoption. Live über hostinger-live 3ea7c30 bestätigt: alle 58 indexierbaren URLs mit HTTP 200 und aktuellen Titeln, robots.txt aktuell, Fotos geladen, Möbelmontage genau einmal im Formular. IndexNow hat anschließend 53 URLs mit HTTP 200 angenommen; Zustandsdatei aktualisiert. Keine Aussage über tatsächliche Rankings oder Indexaufnahme.

## Shipped · SEC-2026-03 · Spezifische Crawlergruppen

Gefunden: Einzelne spezifische Suchbots erhielten Allow: / ohne die Ausschlüsse der allgemeinen Gruppe; Applebot-Extended war fälschlich als Suchkennung behandelt. Korrektur im Quellstand vorbereitet: private Pfade je erlaubter Gruppe ausschließen, Applebot-Suche erlauben und Apple-Training entsprechend bestehender Betreiberpolitik sperren. Semantische Prüfung bestanden (83 Fälle); zusätzlich erkennt die Buildprüfung eine vollständige OAI-Sperre und einen verlorenen API-Ausschluss als echte Fehler (16/16 SEO-Gegenbeispiele). Live-Übernahme am 21.10. bestätigt, robots.txt entspricht exakt dem geprüften Quellstand. Keine Änderung an tatsächlichen Serverberechtigungen.

## Shipped · SEO-2026-05 (Linkpflege, 21.10.) · Linkgewichtung und Ausbau-Ratgeber, 21.10.2026

Alle 11 Linkgraph-Hinweise ohne Prioritäts- oder Regeländerung aufgelöst: kontextuelle Verweise dort, wo der Text die Folgefrage ohnehin stellt (Wohnungs-, Nachlass-, Haushaltsauflösung, Seniorenumzug, Keller, Büro, Rückbau, Boden, Küche, Möbelmontage, Trockenbau, zwei bestehende Ratgeber). Maler- und Tapezierverweise tragen durchgängig den Fachbetriebshinweis (E-011). Zwei neue Ratgeber: `/ratgeber/geerbte-wohnung-verkaufsfertig-machen/` (Reihenfolge Räumung → Rückbau → Trockenbau → Wände → Boden → Küche/Möbel → Übergabe) und `/ratgeber/laminat-oder-vinyl-mietwohnung/` (vertieft den Vergleich der Leistungsseite um Kernaufbau, Nutzungsklasse, Fußbodenheizung, Reserve; keine Preise). Keine neuen Rechtsbehauptungen ohne Quelle. 80 Seiten / 60 indexierbar, 0 Fehler, 0 Warnungen, Kannibalisierung 0, 16/16 Selbsttests. Live am 22.10.2026 mit 3b64b49 bestätigt, beide Ratgeber HTTP 200, Bilder geladen; IndexNow nach Live-Abgleich angenommen. Individueller GSC-Indexierungsantrag ohne Kontozugang nicht erfolgt.

## Offen · SEO-2026-04 · Messdaten und nächste Gewichtungsrunde

Keine Exporte aus Google Search Console oder Bing Webmaster Tools vorhanden; kein belegter Ranking-/Klickverlauf. Erst reale Daten importieren, dann Suchbegriffe, Klickrate und indexierte URLs datenbasiert priorisieren. Im gemeinsamen Live-Stand vom 22.10.2026 drei redaktionell bewertete Linkgewichtungshinweise (E-015 Flächenplanung), nach zuvor zwölf im isolierten Rechnerentwurf und null im parallelen Linkpflege-Zweig; keine isolierten Seiten, keine defekten Links, keine Metadaten-, Schema-, Bild- oder Kontrastfehler. Ranking-/KI-Nennungen bleiben außerhalb technischer Zusagen. Einzelheiten: docs/SEO-STATUS-2026-10-21.md.

## Shipped · KONTAKT-2026-01 · Neue Rufnummer, 21.10.2026

Telefon, sichtbare Nummer und WhatsApp zentral auf +49 176 44457385 umgestellt. Build, Check, Inhaltsaudit, Buildaudit und SEO bestanden (0 Fehler, unverändert 13 Linkhinweise). Alle 78 HTML-Seiten geprüft: 436 Telefon- und 353 WhatsApp-Verweise mit korrektem Ziel, alte Nummer nicht vorhanden. Live-Deployment 26c3c2b auf Startseite, Kontakt, Impressum, Formular und llms.txt mit neuer Nummer bestätigt. Vorhandenes Eintrags-Kit ebenfalls manuell abgeglichen. Keine Änderung von Schema-Struktur, Formularfeldern oder Datenbank.

## Shipped (Quelle) · TOOL-2026-01 · Eintrags-Kit unter Windows

Ursache: `scripts/eintrags-kit.mjs` schrieb nach `file:///C:/…` minus `file://`, also `/C:/…`; Windows macht daraus `C:\C:\…`. Jetzt wird der Dateisystempfad über `path.join` gebildet und per `JSON.stringify` in das generierte Modul geschrieben (Backslashes maskiert). Unter Linux geprüft: `npm run kit` läuft und hat `docs/EINTRAGS-KIT.md` neu erzeugt – die acht seit Juli ergänzten Leistungen standen dort noch nicht. **Unter Windows noch nicht ausgeführt**; beim nächsten `npm run kit` auf dem Rechner bestätigen. Hinweis: Das Kit führt jetzt auch „Malerarbeiten“ und „Tapezieren“ als Leistung – in Portalprofilen nur mit dem Fachbetriebs-Zusatz eintragen (E-011, `docs/HANDWERKSRECHT.md`).

## Shipped · KONTAKT-2026-02 · Allgemeiner WhatsApp-Text

Am 21.10.2026 den zentralen Nachrichtentext auf „Hallo, ich interessiere mich für Ihre Dienstleistungen und möchte mein Vorhaben mit Ihnen besprechen.“ geändert. Alle fünf Projektprüfungen bestanden; alle 353 WhatsApp-Links führen mit dem neuen Text zur aktuellen Nummer. Deployment 270dc20 auf Startseite, Kontakt und Möbelmontage live bestätigt.

---

Diese Website ist inhaltlich vollständig gebaut, aber sie enthält bewusst
**keine erfundenen Unternehmensdaten**. Bestätigte Kontaktdaten stehen zentral in src/config/site.ts; fehlende Bewertungen, Preise und Referenzfälle werden nicht erfunden.

Was fehlt, steht hier. Alles, was in eckigen Klammern steht, ist ein
Platzhalter.

**Wichtigster Hinweis:** Die meisten Angaben werden an genau einer Stelle
gepflegt, nämlich in `src/config/site.ts`. Von dort speisen sich Kopfbereich,
Fußbereich, Kontaktseite, Impressum, alle Telefon- und WhatsApp-Links und
sämtliche strukturierten Daten. Solange dort ein Platzhalter steht, wird der
betreffende Kontaktweg überall automatisch ausgeblendet, statt einen toten
Link zu erzeugen.

Die Reihenfolge unten ist nach Dringlichkeit sortiert.

---

## 0. Umbau auf Komplettaufträge (Stand 30.07.2026)

Die Website wurde von „günstiger Einzeltransport" auf „Komplettservice für
Wohnungsauflösung, Nachlass und Seniorenumzug" umgestellt. Umgesetzt sind:

- ✅ Hero, Startseiten-Reihenfolge und Meta-Daten auf Komplettaufträge
  ausgerichtet; Einzelabholungen stehen weiter unten als Nebensektion
- ✅ Sechs Situationseinstiege auf der Startseite (`src/data/situations.ts`)
- ✅ `/hausverwaltungen-immobilienpartner/` als eigener Einstieg für
  Verwaltungen, Eigentümer und Makler, in Navigation und Sitemap verlinkt
- ✅ Abschnitt „Kostenvoranschläge für Behörden und Kostenträger" auf
  `/kosten/` inklusive Prüfdatum
- ✅ Besichtigungszusage präzisiert (telefonische Ersteinschätzung kostenlos,
  Besichtigung bei geeigneten Komplettaufträgen)
- ✅ Alle zwölf Kosten- und Ratgeberseiten redaktionell auf mobile Lesbarkeit
  geprüft. Die Direktantworten sind in kurze Absätze gegliedert, zwei lange
  H1 gekürzt und der Content-Audit verhindert neue Textwände. Der anschließend
  auf einem echten Mobilgerät gefundene Spaltenfehler in nummerierten
  Schrittlisten ist ebenfalls behoben: Überschrift und Absatz liegen nun
  gemeinsam in der breiten Textspalte.

**Offen aus dem Umbauauftrag – nach Wirkung sortiert:**

1. ✅ **Anfrageformular qualifiziert.** Neu: Umfang (Raum / Wohnung / Haus /
   Gewerbe), Größe in Zimmern oder m², Anlass und sieben Zusatzleistungen.
   Gepflegt in **vier** Schichten, die zusammenpassen müssen:
   `AufwandCheck.astro` (Felder, Zwischenzusammenfassung, sessionStorage),
   `anfrage-erhalten.astro` (Bestätigungsseite) und `public/api/anfrage.php`
   (Mailtext, JSON-Ablage, Betreff). Umfang und Anlass sind Pflichtfelder im
   Browser, serverseitig optional – so scheitert eine zwischengespeicherte
   alte Seite nicht am Absenden.
   **Offen:** Seit 24.09.2026 ist PHP lokal installiert, Syntax und
   SMTP-Gespräch sind damit prüfbar (`php -l`,
   `npm run audit:mail:selftest`). Die tatsächliche Verarbeitung einer
   Anfrage bleibt ungeprüft – vor dem Livegang eine Testanfrage über den
   echten Server senden und kontrollieren, ob Umfang, Anlass, Größe und
   Zusatzleistungen in der Mail und in der JSON-Ablage ankommen.
2. ✅ **Sperrmüll-Informationscluster ergänzt.** Der Ratgeber
   `/ratgeber/sperrmuell-moebel-entsorgen-berlin/` beantwortet die
   Informationssuche zu Sofa, Matratze, Möbeln und Elektrogeräten und verweist
   für die Beauftragung auf die bestehende Leistungsseite
   `/leistungen/sperrmuellabholung-berlin/`. So bleiben Informations- und
   Transaktionsintention getrennt, ohne eine zweite konkurrierende
   Leistungsseite anzulegen.
3. **Postleitzahlen.** `src/data/serviceAreas.ts` ist seit 24.09.2026
   angelegt: Modell, Abfragen und `validateServiceAreas()` stehen, die
   Prüffunktion ist durch `npm run audit:plz:selftest` abgesichert. Der
   Audit ruft sie bei jedem Lauf auf und weist den inaktiven Zustand in
   der Zusammenfassung aus; das Anfrageformular ist ebenfalls
   angeschlossen: Es zeigt bei erfasster PLZ einen Gebietshinweis und
   sendet den Status als Feld `gebiet` mit, über alle fünf Schichten
   einschließlich Datenschutzerklärung.
   Die Tabelle ist **leer** und `plzDataAvailable` steht auf `false` –
   deshalb wirkt beides derzeit nicht.
   **Offen, und nur noch Daten:** amtliche Berliner PLZ-Liste beschaffen
   und `dataSource` belegen; danach je Gebiet die betriebliche
   Entscheidung `service` (regulär / nach Prüfung / nicht bedient) und
   `priority` eintragen; `plzDataAvailable` auf true setzen. Eine
   Codeänderung ist dafür nicht mehr nötig. Abweichungen vom
   ursprünglichen Modell (Bezirke als Array, `service` statt zweier
   Flags) sind in `HANDOFF.md` § Priorität 3 begründet. Keine eigene
   Seite je PLZ.
4. ✅ **Alle Berliner Bezirke veröffentlicht.** Seit 30.07.2026 bestehen für
   alle 12 Bezirke eigenständige, indexierbare Seiten. Neun neue Inhalte
   liegen in `src/data/additionalDistricts.ts`; der Publish Guard verlangt
   zusätzlich mindestens zwei Inhaltsblöcke und 1.800 Zeichen Gesamtinhalt.
   Die zehn Umlandorte folgten am 30.12.2026 mit REGION-2026-01.
5. ✅ **Drei Hauptprodukte – umgesetzt als Abschnitt statt eigener URL (E-015, 21.10.2026).**
   Baustein-Tabellen „Komplettauftrag" auf Nachlass und Seniorenumzug; die
   übergabefertige Immobilie über Partnerseite und Ratgeber. Ursprünglicher Punkt:
   **Drei Hauptprodukte als eigene Seiten** (Nachlass-Komplettservice,
   Senioren-Wohnwechsel, Immobilie übergabefertig). Die Leistungsseiten decken
   die Themen ab, sind aber als Einzelleistungen aufgebaut, nicht als
   Komplettpakete mit Zusatzleistungen.
6. **Unterseiten auf das Niveau der Startseite heben.** Leistungs-, Standort-
   und Ratgeberseiten nutzen noch das ältere Kartenlayout. Wiederverwendbare
   Bausteine (Hero, Direktantwort, Prozess, Szenarien, Fallbeispiel, Sprung-
   navigation) fehlen als gemeinsames System.
   **Teilweise erledigt 02.10.2026:**
   - ✅ Sprungnavigation als `Toc.astro`, gemeinsam für Ratgeber und
     Leistungsseiten; Anker-Regel nur noch in `headingId()`
     (`src/lib/text.ts`). 29 Seiten, 162 Sprunglinks, alle auflösbar.
   - ✅ Mitlaufender Kontaktblock am Desktop (`ContactCard follow`) auf
     Leistungs-, Standort-, Ratgeber- und Einsatzberichtseiten. Ersetzt ein
     nie wirksames `sticky` auf der oberen Box: Die Seitenspalte war nur so
     hoch wie ihr Inhalt, rechts blieben auf einer Leistungsseite rund
     2.500 px leer.
   - ✅ Tabellen auf dem Handy gestapelt (`.table-stack`, global.css), seit
     02.10.2026. Vorher scrollten alle Tabellen unter 40em seitlich, und die
     dritte Spalte („Warum" bei jedem Preisfaktor, „Grenzen" im
     Belagvergleich) lag ohne Hinweis hinter dem Rand. Gemessen per
     Geräteemulation (390 px): keine Tabelle versteckt mehr eine Spalte; am
     Desktop unverändert. ARIA-Rollen im Markup erhalten die
     Tabellensemantik. **Neue Tabellen:** Wrapper `table-scroll table-stack`
     und je `td` ein `data-label` mit der Spaltenüberschrift.
   - ✅ Ablauf-Baustein auf Leistungsseiten (`ProcessInline.astro`), seit
     02.10.2026: „So kommen Sie zu einem festen Preis" direkt nach den
     Preisfaktoren, ohne eigenen Knopf (keine CTA-Wiederholung, siehe
     NextStepPanel). Texte aus `src/data/process.ts`, dieselbe Quelle wie der
     Ablauf der Startseite; Schritt 3 dort in neutraler Fassung.
   - Formular-Tippflächen gemessen (390 px): in Ordnung. Die Auswahlkarten
     sind die Ziele, die nativen Felder sind bewusst 1×1 versteckt.
   - ✅ Startseite mobil (02.10.2026): Hero-Knöpfe volle Breite statt
     274/312/286 px; Situationskarten mit Symbol und Pfeil in der Titelzeile,
     1.497 → 1.268 px. Desktop gemessen unverändert.
   - ✅ Kicker-Abstand (02.10.2026): `.kicker + h2` ohne oberen Rand. Vorher
     60 px Lücke zwischen Kicker und Überschrift auf Leistungs-, Bezirks-,
     Ratgeber-, Kosten- und Einsatzberichtsübersicht (83 Stellen, 66 Seiten);
     jetzt 12 px, mobil und Desktop gemessen.
   - ✅ Bezirks-Schnellauswahl auf `/berlin/` (02.10.2026): 12 Chips,
     alphabetisch, 44 px hoch, springen zur Bezirkskarte (markiert per
     `:target`). Bewusst Sprunglinks statt direkter Links – siehe Kommentar
     in `src/pages/berlin/index.astro`.
   - ✅ Knopfreihen (`.btn-row`) mobil global gleich breit; Leistungskarten
     der Hausverwaltungsseite mit Symbol in der Titelzeile, 1.170 → 1.031 px
     (02.10.2026). Handy-Menü geprüft: Links 48 px, Panel passt auf den
     Bildschirm – keine Änderung nötig.
   - ✅ Barrierefreiheit geprüft (02.10.2026), 9 Seitentypen: Sprache, eine h1,
     keine übersprungenen Ebenen, Alt-Texte, Feldbeschriftungen, Sprunglink,
     eindeutige Linktexte – alles in Ordnung. Fokusrahmen 3 px überall.
     **Behoben:** auf dem Handy verdeckte die StickyBar den Tastaturfokus
     (WCAG 2.2, 2.4.11; 15 von 135 Tab-Schritten) – `scroll-padding-bottom`.
     Danach 0 verdeckt, mobil und Desktop.
   - ✅ Formular-Fehlerführung (02.10.2026): Bei leeren Pflichtfeldern blieb man
     unten beim Knopf stehen, die Fehlerübersicht lag außerhalb des Bildes, der
     Fokus blieb auf BODY. Jetzt Sprung zur Übersicht unter dem Header, Fokus
     dorthin. Feldfehler waren nie rot (scoped Style gegen zur Laufzeit
     erzeugte Elemente) – jetzt `:global`. **Merksatz:** Was ein Skript per
     createElement erzeugt, erreichen scoped Astro-Styles nicht.
   - Formular Schritte 1–6 mobil durchgespielt (02.10.2026, ohne Absenden): ohne
     weiteren Befund. Einwilligung 22 px, aber in klickbarer Beschriftung
     292 × 130 px – erfüllt WCAG 2.5.8. Schritt 3 ist mit 25 Feldern und
     2.027 px dreimal so lang wie die anderen; **nicht** eigenmächtig geteilt,
     weil die Schrittzahl in SEO-LAUNCH-CHECKLIST.md als A/B-Test vorgesehen
     ist (Abschlussquote) und Fortschritt sowie `estimate_step_completed`
     an der Nummerierung hängen.
   - Geprüft 21.10.2026: Der Szenario-Baustein ist auf Leistungsseiten durch
     „Wann diese Leistung passt" und seit E-015 durch die Komplettauftrag-
     Tabellen abgedeckt; ein weiterer Baustein brächte keinen eigenen Inhalt.
     Offen bleibt allein das Fallbeispiel – es braucht echte, freigegebene
     Einsatzberichte (§ E), sonst bleibt es leer. Kein Codeauftrag mehr.
7. ✅ **Bildsystem und erste Bildsprache umgesetzt.** Sieben dokumentierte
   Stockfotos sind zentral in `src/data/images.ts` zugeordnet und vollständig
   in `IMAGE-SOURCES.md` nachgewiesen. Offen bleiben das Bild für die
   Büroauflösung und der schrittweise Austausch gegen echte, freigegebene
   Einsatzbilder; siehe Abschnitt 0a.
8. **Einsatzberichte.** Datenstruktur steht (`src/data/cases.ts`), es gibt
   drei Muster, die korrekt auf noindex stehen. Echte, freigegebene Fälle
   fehlen vollständig.

---

## 0b. Innenausbau als zweite Leistungsfamilie (Stand 26.09.2026)

> **Überholt (28.09.2026).** Die Familie heißt `herrichten` (E-006), die
> Rechtsfrage hat der Betreiber übernommen (E-007), und sie hat drei
> veröffentlichte Leistungen: `demontage-rueckbau`,
> `bodenbelag-verlegen-berlin`, `kuechenmontage-berlin` (E-009).
> **Offen bleibt nur:** Hub-Seite erst mit GSC-Beleg für
> Kombinationsanfragen – siehe § 0b Daten, Punkt 8. Der Text unten ist
> der historische Stand.

Die Kategorie-Ebene ist angelegt (`src/data/categories.ts`). Die drei
bestehenden Gruppen sind aus `leistungen/index.astro` ins Datenmodell
gewandert; die Übersichtsseite rendert unverändert (byte-gleich geprüft).
`innenausbau` existiert als **Entwurf ohne Leistungen** – die Struktur
steht, der Inhalt fehlt.

**Zwei Fragen blockieren den Inhalt. Beide kann kein Code beantworten:**

1. **Welche Gewerke darf das Unternehmen anbieten?**
   Mehrere in Frage kommende Arbeiten dürften nach Anlage A der
   Handwerksordnung zulassungspflichtig sein – unter anderem Maler-,
   Fliesenleger- und Parkettlegerarbeiten. Zulassungsfrei wären wohl
   Trockenbaumontage, Bodenlegen und Möbelmontage.
   **Diese Einordnung ist UNGEPRÜFT** und muss gegen die aktuelle
   Anlage A belegt werden, bevor eine Seite eine Leistung bewirbt.
   Gesetzt ist bislang nur die Konstruktion: eigene Leistung, wobei
   zulassungspflichtige Arbeiten über eingetragene Nachunternehmer
   erbracht werden. Was die Seiten daraufhin versprechen dürfen, ist
   ebenfalls offen.

2. **Verdient die Familie eine eigene Hub-Seite?**
   `hub: true` ist gesetzt, `status: 'draft'`. Ob sich eine Hub-Seite
   lohnt, entscheidet die Suchintention, nicht der Wunsch – zu klären in
   der Marktrecherche. Eine Hub-Seite, die mit den Leistungsseiten um
   dieselbe Intention konkurriert, schadet; `npm run seo:cannibalization`
   würde das melden.

Solange `services` leer ist, erscheint die Familie nirgends. Der
Content-Audit meldet sie als Hinweis, nicht als Fehler.

**Noch nicht gebaut:** die Hub-Route `/<slug>/`, die Breadcrumb-Ebene auf
Leistungsseiten und die Einträge in `seo-pages.ts`. Das folgt, sobald die
Taxonomie steht – vorher wäre es Arbeit auf Verdacht.

---

## 0a. Offene Entscheidungen aus dem SEO-Ausbau (Stand 06.08.2026)

Diese Punkte hat der technische Ausbau aufgedeckt. Sie lassen sich **nicht
aus dem Code beantworten** – sie brauchen eine Entscheidung oder eine
Prüfung durch den Betreiber. Keiner davon wurde eigenmächtig geändert.

### Dringend, weil rechtlich oder sicherheitsrelevant

1. **Erledigt am 30.12.2026 (OPS-2026-03):** Ablage liegt außerhalb der Website. Ursprüngliche Frage: **Ist die Ablage auf dem Server wirklich geschützt?**
   `public/api/_storage/` enthält hochgeladene Wohnungsfotos und künftig
   Messdaten. Der Schutz hängt allein daran, dass Apache die dortige
   `.htaccess` auswertet. Setzt Hostinger `AllowOverride None`, wären die
   **Fotos öffentlich abrufbar**.
   *Prüfen:* Eine hochgeladene Datei direkt im Browser aufrufen. Es muss
   403 oder 404 kommen.
   *Bessere Lösung:* `storageDir` in `config.local.php` auf einen Pfad
   **oberhalb** des Webverzeichnisses setzen. Dann greift die `.htaccess`
   gar nicht erst.

2. **Datenschutzerklärung um die Reichweitenmessung ergänzen.**
   Der Endpunkt `public/api/events.php` ist gebaut, aber **abgeschaltet**
   (`'eventsEnabled' => false`). Vor dem Einschalten:
   Zweck, Datenkategorien, Aufbewahrung und Rechtsgrundlage aufnehmen und
   anwaltlich prüfen lassen, ob die Messung ohne Einwilligung zulässig ist.
   Technische Datensparsamkeit allein genügt dafür nicht.

3. **Ist die Lindenstraße für Kundschaft aufsuchbar?**
   `site.hasVisitableAddress` steht auf `false`. Seit dem 03.08.2026 wird
   das Flag auch ausgewertet: Das Schema gibt dann **keine Straßenanschrift**
   aus, nur Ort und Region. Das Impressum zeigt sie weiterhin vollständig.
   Ist die Adresse tatsächlich aufsuchbar, das Flag auf `true` setzen.

### Bewertungsangabe

4. **„5,0 aus 27 Google-Bewertungen" – Stand halten.**
   Die Angabe steht sichtbar auf der Startseite mit Prüfdatum aus
   `site.ratings.checked`. Beim nächsten Abgleich mit dem Google-Profil
   Wert, Anzahl **und Datum** dort aktualisieren.
   Im Schema wird bewusst **kein** `aggregateRating` ausgegeben: Google
   untersagt selbstvergebene Bewertungen für das eigene Unternehmen.

### Inhalte

5. **Bild für `/leistungen/bueroaufloesung-berlin/`.**
   Als einzige Seite mit Priorität 4 hat sie ein hinterlegtes Bildmotiv,
   aber noch kein Bild. `npm run seo:images` weist darauf hin.

6. **Sieben Stockfotos durch echte Einsatzbilder ersetzen.**
   Alle sind in `IMAGE-SOURCES.md` mit `Austausch: offen` verzeichnet.
   Jedes echte Bild aus einem freigegebenen Auftrag ist besser als das
   beste Stockfoto. Ersetzen heißt: Datei in `src/assets/` tauschen,
   `imageOrigin` in `src/data/images.ts` auf `'company'` oder
   `'customer-approved'` stellen, Zeile in `IMAGE-SOURCES.md` anpassen.
   Keine Seitenvorlage wird angefasst.

7. **Alte URLs der Vorgängerseite sammeln.**
   `public/.htaccess`, Abschnitt 3, enthält nur auskommentierte Beispiele.
   Ohne echte Weiterleitungen verliert jede alte Adresse ihre Signale.
   Quellen: Search Console, Bing Webmaster Tools, alte Sitemap, Serverlogs.

## 0b. Technikstatus und verbleibende Prüfwarnungen (Stand 26.09.2026)

- ✅ **TECH-2026-01 – Buildquelle wieder vollständig versioniert.**
  `src/data/seo-pages.ts` und `src/data/images.ts` sind wiederhergestellt.
  Die Ursache war die zu breite Ignore-Regel `data/`; sie ignoriert jetzt
  nur noch `/data/` im Projektstamm. Build, Typprüfung und alle SEO-Guards
  laufen wieder durch.
- ✅ **SEC-2026-01 – Abhängigkeiten aktualisiert.** Astro 7.3.5,
  `@astrojs/check` 0.9.10 und TypeScript 6.0.3; `npm audit` meldet keine
  bekannten Schwachstellen.
- ✅ **SEO-2026-01 – Suchintention der Angebotsseite (erledigt 01.10.2026).**
  Title jetzt „Angebot für Entrümpelung in Berlin anfordern", H1 bleibt
  „Kostenlose Einschätzung anfordern". Das Formular spricht selbst von
  schriftlichen Angeboten, der Begriff ist also gedeckt.
- **SEO-2026-02 – Interne Autorität der Priorität-4-Seiten stärken.**
  Seniorenumzug, Büroauflösung, Messiwohnung und die Partnerseite liegen im
  Linkgraph teilweise hinter weniger wichtigen Leistungsseiten. Zusätzliche
  sinnvolle Kontextlinks erst nach redaktioneller Prüfung setzen.
- ✅ **A11Y-2026-01 – Kontrastreserve (erledigt 01.10.2026).**
  `--ink-4` = `--ink-3` (#666660, 4,87:1 auf Karten), `--line-contrast`
  #7f7f77 (3,40:1), `--accent` #c93c0d (Weiß darauf 5,08:1). Begründung
  in `src/styles/global.css`. Kontrastprüfung ohne Warnung.

- ✅ **OPS-2026-01 – erledigt laut Betreiber (02.10.2026): Anfragen werden angenommen.**
  Der Betreiber hat ausdrücklich bestätigt, dass das Formular funktioniert,
  und angewiesen, das Thema nicht weiter anzusprechen. Die Honeypot-Probe
  unten meldete trotzdem `nicht-konfiguriert` – sie ist als Messmethode
  damit **nicht verlässlich** und soll nicht mehr als Alarmgrundlage dienen.
  Der Text darunter ist der historische Stand.
- *(historisch)* **OPS-2026-01 – `config.local.php` außerhalb von `public_html` (Code live seit 01.10.2026 über `hostinger-live` 8a0ebea).**
  **01.10.2026 nach dem Deploy gemessen:** Honeypot-Probe weiterhin
  `nicht-konfiguriert` – `sh24-config.php` liegt noch nicht in
  `domains/schnellhelfer24.de/`. Sobald sie dort liegt, ist jeder weitere
  Push auf `hostinger-live` ungefährlich für die Konfiguration.
  Ein Push auf `hostinger-live` hat am 28.09.2026 die Datei gelöscht und
  das Formular lahmgelegt. **Live erneut gemessen am 28.09.2026 abends:**
  `config.local.php` 404, Honeypot-Probe → `grund=nicht-konfiguriert` –
  das Formular nimmt weiterhin **keine** Anfragen an.
  Code: `public/api/lib/config.php` sucht zuerst
  `domains/schnellhelfer24.de/sh24-config.php`, dann den alten Ort; genutzt
  von `anfrage.php` und `events.php`; `npm run audit:config:selftest`
  (6 Fälle, Gegenprobe mit vertauschter Reihenfolge schlägt fehl).
  **Betreiber:** Datei mit Empfänger und SMTP-Zugang dort anlegen (Rechte
  600), per `deploy.ps1` deployen, Honeypot-Probe muss danach auf die
  Bestätigungsseite statt auf `nicht-konfiguriert` führen. Das Passwort
  kennt nur der Betreiber. Details: `docs/HOSTINGER-AKTUALISIEREN.md`.

- **PERF-2026-01 – Messgröße des HTML-Budgets klären (offen, niedrig).**
  `docs/ARCHITEKTUR.md` § 8 verlangt HTML < 60 KB unkomprimiert; Leistungsseiten
  liegen bei rund 80 KB, das Formular bei 94 KB – seit dem 06.08.2026. Über die
  Leitung gehen 15–17 KB, LCP 0,55–0,76 s, CLS 0 (gemessen 02.10.2026). Entweder
  das Budget auf die übertragene Größe umstellen oder Rohgröße senken. Der
  größte Hebel wäre `scopedStyleStrategy` in `astro.config.mjs` (rund 11 KB
  `data-astro-cid` je Seite) – ändert aber die Spezifität aller scoped Styles
  und braucht deshalb einen eigenen, visuell geprüften Schritt.

### Daten, die die Werkzeuge brauchen

8. **Search-Console-Export** nach `data/gsc/`, **Bing-Export** nach
   `data/bing/`. Dann liefert `npm run seo:opportunities` konkrete
   Aufgaben. Ohne Daten gibt das Werkzeug ausdrücklich nichts aus.

9. **Hostinger-Zugriffsprotokolle** nach `data/logs/`. Dann zeigt
   `npm run logs:analyze`, was die Bots tatsächlich holen.

10. **Search-Console-API-Zugang** (optional, aber deutlich aussagekräftiger):
    Nur über die API kommen Suchanfrage und Seite in derselben Zeile –
    die Voraussetzung, um Kannibalisierung aus echten Daten zu erkennen.
    Einrichtung in `scripts/seo/search-data/gsc-api.mjs`.

---

## A. Ohne diese Angaben kann die Website nicht online gehen

### A1. Kontaktdaten
`src/config/site.ts`

| Feld | Was gebraucht wird |
|---|---|
| ~~`phone` / `phoneDisplay`~~ ✅ | **Überholt:** seit 21.10.2026 `+49 176 44457385` / `0176 44457385` (KONTAKT-2026-01); die alte `0176 86066817` ist nicht mehr erreichbar. Ursprünglich eingetragen: `+49 176 86066817` / `0176 86066817`. Muss **identisch** im Google-Unternehmensprofil hinterlegt werden. |
| ~~`whatsapp`~~ ✅ | **Überholt:** seit 21.10.2026 `+49 176 44457385`. Ursprünglich eingetragen: `+49 176 86066817` (identisch mit der Telefonnummer). |
| ~~`email`~~ ✅ | Eingetragen: `hello@schnellhelfer24.de`. Postfach muss unter der Domain tatsächlich empfangen – vor Launch mit einer Testmail prüfen. |
| ~~`address.street`, `address.postalCode`~~ ✅ | Eingetragen: Lindenstr. 16, 10969 Berlin. `hasVisitableAddress` steht weiterhin auf `false` (Service Area Business) – umstellen, falls Kundschaft die Adresse aufsuchen kann. |

Ohne Telefonnummer fehlt der zweitwichtigste Conversion-Weg der ganzen Seite.

### A2. Firmierung und Rechtliches
`src/config/site.ts`, erscheint im Impressum

- ~~`legalName`~~ ✅ `Schnellhelfer24 – Inhaber Ersin Kaya` – gegen die
  Gewerbeanmeldung prüfen, die Schreibweise muss exakt übereinstimmen
- ~~`legalForm`~~ ✅ `Einzelunternehmen`
- ~~`owner`~~ ✅ `Ersin Kaya`
- ~~`contentResponsible`~~ ✅ `Ersin Kaya` (§ 18 Abs. 2 MStV; identisch mit
  dem Inhaber – ändern, falls eine andere Person verantwortlich zeichnet)
- `register.vatId` **oder** `register.taxNumber`. Bei Kleinunternehmerregelung
  nach § 19 UStG stattdessen einen entsprechenden Hinweis
- ~~`register.court` / `register.number`~~ – entfällt, da Einzelunternehmen.
  ✅ Die Impressum-Vorlage blendet den Abschnitt ohne echte Werte aus
  (geprüft 26.09.2026: `dist/impressum/` enthält weder „Registereintrag"
  noch „Registergericht")
- `register.supervisoryAuthority`: **prüfen.** Güterkraftverkehr mit Fahrzeugen
  über 3,5 t zulässigem Gesamtgewicht ist nach § 3 GüKG erlaubnispflichtig.
  Falls einschlägig, gehört die Erlaubnis ins Impressum.

### A3. Erreichbarkeit
`src/config/site.ts` → `openingHours`, `openingHoursNote`

Nur **echte** Zeiten eintragen. Solange dort Platzhalter stehen, zeigt die
Kontaktseite einen ehrlichen Hinweis statt erfundener Öffnungszeiten.

Keine „24/7"-Angabe ohne echten Bereitschaftsdienst. Das ist die Behauptung,
an der Kundschaft eine Firma am schnellsten als unseriös einstuft, weil sie
sich sofort überprüfen lässt.

### A4. Formular-Empfänger
`public/api/config.local.php` anlegen (Vorlage: `config.example.php`)

Ohne diese Datei nimmt das Formular keine Anfragen an, sondern leitet mit
einer Fehlermeldung zurück. Das ist Absicht: besser ein sichtbarer Fehler als
Anfragen, die still verschwinden.

### A5. Rechtliche Prüfung
- Impressum durch eine Anwältin oder einen Anwalt prüfen lassen
- Datenschutzerklärung ergänzen und prüfen lassen:
  - ~~Hostingunternehmen mit Anschrift~~ ✅ HOSTINGER operations, UAB,
    Švitrigailos str. 34, LT-03230 Vilnius, Litauen. Quelle: Hostinger
    Privacy Policy (Stand 30.07.2026). **Gegen die eigene Rechnung und den
    AV-Vertrag prüfen** – Hostinger nennt daneben auch `HOSTINGER, UAB` und
    `Hostinger International Ltd` (Zypern); maßgeblich ist die Firmierung
    auf dem eigenen Vertrag
  - AV-Vertrag nach Art. 28 DSGVO tatsächlich abschließen (in hPanel
    verfügbar) – die Erklärung behauptet ihn bereits
  - Speicherdauer der Logfiles beim Hoster erfragen und eintragen
  - ~~E-Mail-Anbieter~~ ✅ Hostinger, geprüft 30.12.2026 (MX-Einträge, aktives
    Postfach, keine Weiterleitung). Bei Umzug des Postfachs § 8 anpassen
  - ~~konkrete Löschfristen~~ ✅ festgelegt: Anfragen 6 Monate nach dem
    letzten Kontakt, Fotos 90 Tage nach dem Upload. Die 90 Tage stimmen mit
    `retentionDays => 90` in `public/api/anfrage.php` überein – bei Änderung
    beide Stellen anfassen. Für die 6 Monate gibt es **noch keinen
    technischen Löschlauf**: Anfragen liegen im Postfach und müssen
    organisatorisch gelöscht werden, sonst verspricht die Erklärung etwas,
    was nicht passiert
  - prüfen, ob ein Datenschutzbeauftragter zu benennen ist (§ 38 BDSG)
- Verzeichnis von Verarbeitungstätigkeiten nach Art. 30 DSGVO anlegen

---

## B. Aussagen der bisherigen Website prüfen

Die bisherige Seite wirbt mit sozial geförderten Umzügen und einer möglichen
Kostenübernahme durch Jobcenter, Sozialamt oder Pflegekasse. Das ist ein
starkes Alleinstellungsmerkmal und im Text der neuen Website vorsichtig
formuliert übernommen worden („Beteiligung möglich", „wir unterstützen bei der
Antragstellung", „über die Bewilligung entscheidet die zuständige Stelle").

Zu klären, bevor daraus mehr gemacht wird:

- [ ] Wird **direkt** mit Jobcenter, Sozialamt oder Pflegekasse abgerechnet,
      oder wird nur ein Kostenvoranschlag erstellt?
      → `costCoverage.directBilling` in `src/config/site.ts`
- [x] Eigener Ratgeber zu Berliner Jobcenter-Umzugskosten veröffentlicht:
      `/ratgeber/umzugskosten-jobcenter-berlin/`. Er stützt sich auf
      veröffentlichte Vorgaben von Bundesagentur und Berliner Jobcentern,
      verspricht keine Bewilligung und keine garantierte Direktabrechnung.
- [ ] Wird weiterhin **Gartenpflege** angeboten? Die neue Website führt sie
      nicht mehr, weil sie thematisch nicht zur Positionierung Räumung,
      Auflösung und Umzug passt und die Autorität verwässert. Wenn sie
      betrieblich wichtig ist, sollte sie als eigener Bereich zurückkommen,
      nicht als Nebensatz.

**Niemals ohne Beleg verwenden:**
„Kostenübernahme garantiert", „zertifizierte Entsorgung", „24/7",
„garantierter Festpreis", „DSGVO-konform mit Nachweis", eine Zahl wie „288+"
zufriedene Kunden, „ab 69,99 €".

---

## C. Vertrauensinhalte, die den größten Unterschied machen

### C1. Echte Bewertungen
`src/data/reviews.ts` (aktuell leer)

Solange die Liste leer ist, erscheint auf der Website **kein**
Bewertungsbereich und es wird **kein** AggregateRating in die strukturierten
Daten geschrieben. Das ist technisch aneinander gekoppelt und lässt sich
nicht versehentlich umgehen.

So werden Bewertungen ergänzt:

1. Nur Bewertungen übernehmen, die öffentlich nachlesbar sind
   (Google-Unternehmensprofil, Bing Places, ProvenExpert).
2. `sourceUrl` muss zur Bewertungsübersicht führen.
3. Autorennamen exakt so übernehmen, wie sie öffentlich stehen.
4. Text nicht glätten oder kürzen. Auszüge kennzeichnen.
5. Zusätzlich in `src/config/site.ts` unter `ratings` `verified: true` setzen
   und `ratingValue` sowie `reviewCount` aus der Quelle übernehmen.

**Wie man an Bewertungen kommt:** Nach jedem abgeschlossenen Einsatz fragen,
solange die Erleichterung noch frisch ist. Am besten mit einem kurzen Link
per WhatsApp direkt nach der Übergabe. Zwei Sätze reichen:
„Wenn Sie zufrieden waren, hilft uns eine kurze Bewertung sehr. Hier ist der
Link." Bei Nachlassaufträgen zurückhaltend sein und erst nach ein paar Tagen
fragen.

### C2. Echte Fotos
Die Website ist so gebaut, dass sie **ohne** Fotos funktioniert. Das ist eine
Notlösung, keine Absicht. Fotos sind der stärkste Vertrauensfaktor in dieser
Branche.

Gebraucht werden, in dieser Reihenfolge:

- [ ] **Team vor dem Fahrzeug**, in Arbeitskleidung, an einem echten
      Einsatzort. Ersetzt die rechte Spalte im Hero.
- [ ] **Fahrzeug mit Beschriftung**, wenn vorhanden.
- [ ] **Einsatzfotos**: beladenes Fahrzeug, Tragesituation im Treppenhaus,
      geräumter Raum. Ohne erkennbare Personen Dritter, ohne Hausnummern.
- [ ] **Vorher/Nachher** eines geräumten Raums, nur mit schriftlicher Freigabe.
- [ ] **Porträt der Person, die ans Telefon geht**, für die Über-uns-Seite.

Regeln:

- Keine Stockfotos von Menschen. Man erkennt sie, und sie zerstören genau das
  Vertrauen, das sie erzeugen sollen.
- **Keine KI-generierten Mitarbeiterbilder.**
- Keine drastischen Bilder aus stark vermüllten Wohnungen. Für Betroffene
  beschämend, für die Einschätzung eines Auftrags wertlos.
- Jedes Bild braucht eine echte Bildunterschrift und einen Alternativtext.
- Vor dem Einbau auf das Performance-Budget achten, siehe
  `docs/ARCHITEKTUR.md`, Abschnitt 8.

### C3. Nachweise
`src/config/site.ts` → `credentials`. Alles steht auf `held: false` und wird
deshalb nirgends erwähnt. Erst wenn ein Nachweis tatsächlich vorliegt, auf
`true` setzen.

- [ ] Betriebshaftpflichtversicherung: Versicherer und Deckungssumme
- [ ] Transportversicherung für Umzugsgut: besteht sie, in welchem Umfang?
- [ ] Entsorgungsweg: eigener Nachweis nach § 56 KrWG oder Name des
      Entsorgungspartners
- [ ] Anzeige oder Erlaubnis als Sammler nach §§ 53/54 KrWG
- [ ] Partnerbetrieb für Aktenvernichtung nach DIN 66399 samt Schutzklasse

Der Versicherungsschutz ist die Frage, die aufmerksame Kundschaft **immer**
stellt. Eine konkrete Antwort darauf ist mehr wert als jedes Werbeversprechen.

### C4. Zahlungsarten und Preisspanne
`src/config/site.ts` → `paymentAccepted`, `priceRange`

---

## D. Preisdaten aktivieren

`src/data/costs.ts`, aktuell `priceDataAvailable = false`

Der gesamte Kostenbereich erklärt bislang nur die Rechenlogik, ohne Zahlen.
Das ist ehrlich, aber es ist nicht das Ziel. **Echte, belegte Preisspannen
wären der stärkste Inhalt der gesamten Website**, weil kein Wettbewerber sie
abschreiben kann und weil danach am häufigsten gesucht wird.

So wird die Datei gefüllt:

1. Aus den abgerechneten Aufträgen die **tatsächlich berechneten Endpreise**
   je Kategorie zusammenstellen, nicht die Angebotspreise.
2. Mindestens 20 Fälle je Kategorie, sonst ist die Spanne nicht belastbar.
3. Statt eines Einzelwerts eine Spanne (`from`, `to`) und die Fallzahl
   (`cases`) eintragen.
4. `basis` ausfüllen: Zeitraum, Gesamtzahl der Fälle, was in diesen Aufträgen
   enthalten war, Grenzen der Aussage.
5. `priceDataAvailable` auf `true` setzen.

Vorbereitete Kategorien:

- Entrümpelung nach Wohnungsgröße (Keller, 1 bis 4+ Zimmer, Einfamilienhaus)
- Mehraufwand ohne Aufzug nach Etage

**Was zu erheben ist, damit das in einigen Monaten möglich ist:**
Volumen in Kubikmetern, Etage, Aufzug ja/nein, Trageweg in Metern,
Arbeitsstunden mal Personen, Materialarten und Mengen, Wertanrechnung,
Endpreis, Bezirk. Ein Feld pro Auftrag in einer Tabelle genügt.

---

## E. Einsatzberichte: der Berliner Einsatzatlas

`src/data/cases.ts`

Aktuell enthalten: drei **Musterberichte**. Sie sind `real: false` und
`status: 'draft'`, also noindex, nicht in der Sitemap und öffentlich nirgends
verlinkt. Sichtbar sind sie nur im Entwicklungsmodus. Sie zeigen die Struktur
und enthalten ausschließlich Platzhalter, keine erfundenen Zahlen.

So entsteht ein echter Bericht:

1. **Freigabe einholen.** Formulierungsvorschlag für nach dem Einsatz:

   > „Wir schreiben manchmal kurz auf, wie ein Einsatz abgelaufen ist, damit
   > andere in einer ähnlichen Lage besser einschätzen können, was auf sie
   > zukommt. Ohne Namen, ohne Adresse, ohne erkennbare Fotos. Wären Sie damit
   > einverstanden? Wenn ja, schicke ich Ihnen den Text vorher zum Lesen."

   Zustimmung schriftlich festhalten, per E-Mail oder WhatsApp genügt.

2. Eintrag in `src/data/cases.ts` anlegen, `real: true` setzen, alle
   Platzhalter durch echte Daten ersetzen.
3. Anonymisieren: kein Name, keine Hausnummer, keine erkennbaren Details auf
   Fotos. Straßenname nur, wenn ausdrücklich freigegeben.
4. `status: 'published'` setzen und beim jeweiligen Bezirk unter `cases`
   verknüpfen.

Der Publish Guard verhindert die Veröffentlichung, solange noch Platzhalter im
Text stehen oder `real: false` gesetzt ist.

**Ziel:** drei Berichte je veröffentlichtem Bezirk. Danach lassen sich daraus
die Auswertungen je Bezirk erzeugen, die für Antwortsysteme zitierfähig sind.

---

## F. Standortseiten freischalten

**Stand 30.07.2026:** Alle zwölf Berliner Bezirke sind veröffentlicht und
werden intern verlinkt.

**Stand 30.12.2026:** Das Einsatzgebiet ist bestätigt (E-018). 17 Orte im
Umland haben eine eigene Seite, keiner ist mehr Entwurf. Weitere Orte nur,
wenn es dort Anfragen oder einen echten Einsatz gibt.

Die neuen Berliner Seiten beschreiben objektive Gebäude-, Zugangs- und
Verkehrssituationen und behaupten keine konkreten Einsätze. Der Audit prüft
zusätzlich auf stark ähnliche Standorttexte, damit spätere Erweiterungen
nicht zu Doorway Pages werden.

Eine Standortseite geht online, wenn sie hat:

- eigene Einleitung, mindestens zwei Absätze und 350 Zeichen
- mindestens zwei Ortsteile (Friedrichshain-Kreuzberg hat amtlich nur zwei)
- mindestens drei eigene Angaben zur Gebäudesituation
- mindestens drei eigene Angaben zu Zufahrt, Parken und Tragewegen
- mindestens drei eigene FAQ
- eigenen Title, eigene Meta Description, eigene Kurzantwort
- einen notierten Unterschied zu den anderen Standortseiten
  (`differentiator`)
- mindestens zwei individuelle Inhaltsblöcke und 1.800 Zeichen Gesamtinhalt
- idealerweise mindestens einen echten Einsatzbericht aus der Gegend

`npm run audit:content` prüft das und meldet auch, wenn ein Entwurf
inzwischen vollständig ist und veröffentlicht werden könnte.

**Für spätere Aktualisierungen:** objektive Ortsinformationen dürfen
recherchiert werden; Aussagen über eigene Erfahrung nur aus dokumentierter
Arbeit. Nach jedem Einsatz notieren: Treppenhaus, Fahrzeugposition, Aufzug,
Trageweg und unerwartete Besonderheiten. Echte Fälle kommen ausschließlich
mit Freigabe in `cases.ts`.

---

## G. Sonstiges

- [x] `foundingYear` auf 2019 gesetzt (Quelle: Google-Unternehmensprofil,
      geprüft 30.07.2026). `employeeCount` bleibt mangels bestätigter Angabe
      `null` und wird nicht ausgegeben.
- [ ] Über-uns-Seite: echte Geschichte des Betriebs, Namen der
      Ansprechpartner. Der Abschnitt „Woher wir kommen" ist bewusst kurz
      gehalten und wartet auf echte Angaben.
- [x] Google-Unternehmensprofil und YouTube in `profiles` eingetragen.
      Die URLs fließen als `sameAs` in die strukturierten Daten.
- [ ] Restliche `profiles` in `src/config/site.ts`: Bing Places, Apple
      Business Connect, Branchenverzeichnisse, weitere eigene Kanäle. Ohne
      mehrere übereinstimmende Nennungen kann kein Suchsystem den Betrieb von
      ähnlich benannten Anbietern unterscheiden — Begründung und Reihenfolge
      stehen in `docs/ENTITY-UND-RANKING.md`.
- [ ] `founder` in `src/config/site.ts`: Name der Gründerin oder des
      Gründers, falls öffentlich genannt werden soll. Sonst Platzhalter
      stehen lassen, dann wird das Feld nicht ausgegeben.
- [ ] `reviewLink` in `src/config/site.ts`: Direktlink zum Google-
      Bewertungsformular. Im Unternehmensprofil unter „Rezensionen" →
      „Mehr Rezensionen erhalten"; Google erzeugt einen Link der Form
      `https://g.page/r/…/review`. Bis dahin öffnet `/bewerten/` nur den
      Karteneintrag, was zwei zusätzliche Klicks und damit Bewertungen
      kostet.
- [ ] Google-Unternehmensprofil nach den vorgenommenen Änderungen erneut
      verifizieren. Bis Google freigibt, kann im öffentlichen Panel noch die
      alte Anschrift Lindenstraße 14 erscheinen; auf Website und im Profil
      ist der Betrieb als Dienstleistungsgebiet ohne Kundenstandort geführt.
- [ ] Steuerstatus bestätigen (USt-Ausweis oder Kleinunternehmerhinweis).
      Bis dahin verspricht die Website nur eine ordnungsgemäße Rechnung,
      keinen Umsatzsteuerausweis.
- [ ] Exakte Erreichbarkeitszeiten bestätigen. Sonder- und
      Wochenendtermine werden bis dahin nur als individuell prüfbar
      beschrieben.
- [ ] Für `bau-renovierungsabfaelle` zulässige Abfallarten und tatsächliche
      Entsorgungswege bestätigen; die Seite bleibt bis dahin Entwurf.
- [x] `areaServed.note`: bestätigt am 30.12.2026, rund 120 km für jede
      Auftragsgröße, darüber nur Großaufträge (E-018).
- [ ] Alte URLs der bisherigen Website aus Google Search Console oder
      Serverlogs sammeln und in `public/.htaccess` weiterleiten. Öffentliche
      Websuche und Wayback-CDX fanden am 30.07.2026 keine belegten alten
      Unterseiten; deshalb wurden bewusst keine geratenen Redirects angelegt.

---

## Prüfliste vor dem Livegang

```bash
npm run audit:content   # Inhalte, Publish Guard, Platzhalter
npm run build
npm run audit:build     # Titles, Descriptions, H1, Links, Sitemap, Schema
```

Zusätzlich von Hand:

- [ ] Auf der Website nach `[` suchen: kein Platzhalter darf öffentlich
      sichtbar sein außer in Impressum und Datenschutz, wo sie absichtlich
      markiert sind, bis die echten Angaben eingetragen wurden.
- [ ] Telefonnummer auf einem echten Smartphone antippen: wählt sie?
- [ ] WhatsApp-Link auf einem echten Smartphone antippen: öffnet er den Chat
      mit der richtigen Nummer?
- [ ] Testanfrage über das Formular mit zwei Fotos: kommt die E-Mail an?
- [ ] Impressum und Datenschutz gegen die eingetragenen Daten prüfen.

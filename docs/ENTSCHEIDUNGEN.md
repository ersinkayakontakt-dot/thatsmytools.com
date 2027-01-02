# Entscheidungsprotokoll

## E-025 · Messung sendet erst nach Freigabe, dann nur Kontaktereignisse (02.01.2027)

Befund: `Analytics.astro` schickte jedes Ereignis an `/api/events.php`, der Endpunkt verwarf es (`eventsEnabled` aus). Die Datenschutzerklärung § 7 sagt aber „nicht an einen Server übertragen“. Seitdem entscheidet `site.conversionMeasurement` im Browser; steht der Wert auf `false`, verlässt nichts das Gerät.

Nach Freigabe gehen nur Telefon, WhatsApp, Rückruf, Partneranfrage und die Formularschritte raus, mit Seite, Position, Gerätekategorie und Kanal. Keine Seitenaufrufe, keine Web Vitals. Einschalten: `conversionMeasurement: true` in `site.ts` und `'eventsEnabled' => true` in `sh24-config.php`. Der Text in § 7 schaltet mit um. Die Freigabe samt rechtlicher Prüfung liegt beim Betreiber.

**Eingeschaltet am 02.01.2027** nach Betreiberfreigabe („Ja“), ohne anwaltliche Prüfung. Alte Tagesdateien löscht `events.php` seitdem beim ersten Ereignis eines Tages statt zufällig.

**Ohne Speicherung im Gerät:** Der Herkunftskanal lag bisher im `sessionStorage`, auf jeder Seite und ohne Hinweis in der Datenschutzerklärung. Zugriff auf das Endgerät kann nach § 25 TDDDG eine Einwilligung erfordern. Jetzt meldet der Browser beim Einstieg einmal `visit_start` mit Kanal; Klicks und Anfragen ordnet der Server über das Tageskürzel zu (`lib/herkunft.php`). Kein Banner, kein Anbieter, organische Einstiege werden gezählt. Grenzen: geteilte IP-Adressen können falsch zuordnen, ein Besuch über Mitternacht verliert den Kanal. Wer später doch etwas im Gerät ablegt, braucht vorher eine Einwilligung. Selbsttest: `npm run audit:herkunft:selftest`.

## E-024 · Startseite führt mit Entrümpelung und Wohnungsauflösung, leere Übersichten raus (02.01.2027)

Betreiberauftrag: klare Positionierung, falsche Strategie verwerfen. Ersetzt für die Startseite die Reihenfolge aus E-010 und die Markenintention aus E-013. Innenausbau, Montage und Umzug bleiben auf der Startseite und in der Navigation, aber nach den Räumungen.

Grund: Title und H1 nannten Montage und Innenausbau, nicht die Kernleistungen mit der weitaus größten Suchnachfrage. Bei den Räumungsbegriffen ranken überwiegend Startseiten. `primaryQuery` ist „entrümpelungsfirma berlin“; „entrümpelung berlin“ bleibt bei der Leistungsseite (`seo:cannibalization` ohne Befund).

„Festpreis“ steht in Titles, weil die FAQ ihn zusagt: schriftlich, nach vollständigen Fotos oder Besichtigung. „Garantierter Festpreis“ bleibt verboten.

`/einsatzberichte/` ist `noindex` und nirgends verlinkt, solange `hasPublishedCases` falsch ist; der wortgleiche Hinweis auf fehlende Berichte entfällt auf allen Bezirksseiten. Mit dem ersten freigegebenen Bericht in `cases.ts` schaltet sich alles von selbst wieder ein.

## E-023 · Tapezierarbeiten als Eigenleistung

Der Betreiber bestätigt, dass Schnellhelfer24 auch Tapezierarbeiten selbst ausführt. Die bisherigen Hinweise auf gesonderte Fachbetriebskoordination gelten für diese Leistung nicht mehr. Umfang, Material und Termin werden vor dem Auftrag vereinbart. Andere Gewerke bleiben unverändert.

## E-022 · Malerarbeiten und Trockenbau als Eigenleistung

Der Betreiber bestätigt, dass Schnellhelfer24 Malerarbeiten und Trockenbau selbst ausführt und die erforderliche Eintragung oder Berechtigung für Malerarbeiten besitzt. Die Darstellung als reine Fachbetriebskoordination aus E-011 wird für Malerarbeiten aufgehoben. Die eigene Ausführung von Tapezierarbeiten wurde nicht bestätigt und bleibt gesondert abgestimmt. Andere Gewerke bleiben unverändert.

Die Bestätigung stammt vom Betreiber. Ein Nachweis der Kammer wurde für diese Änderung nicht eingesehen. Leistungsumfang und Termine werden weiterhin vor dem Auftrag vereinbart.

---

## E-021 · Markenfilm auf der Startseite, selbst gehostet, Start erst beim Klick (30.12.2026)

Vorgabe des Betreibers vom 30.12.2026: Der Markenfilm (59 Sekunden, quer und hoch) kommt auf die Website und wird veröffentlicht.

**Platz.** Direkt nach Hero und Vertrauenszeile, nur auf der Startseite. Formular und Leistungsauswahl im Hero bleiben die erste Handlung.

**Laden erst beim Klick.** Vorher kommt nur ein Vorschaubild (unter 100 KB, `loading="lazy"`). Der Film hat rund 9 MB. Kein YouTube: kein Drittanbieter, keine Einwilligung, Datenschutzerklärung § 2 bleibt richtig.

**Ausnahme von zwei eigenen Regeln.** `CONTENT-TODO.md` schließt KI-generierte Mitarbeiterbilder aus, `IMAGE-SOURCES.md` KI-generierte Personen. Der Betreiber hat den Film in Kenntnis der KI-Szenen freigegeben. Die Ausnahme gilt nur für diesen Film: Er ist im Bild und unter dem Player als KI-generiert gekennzeichnet, das Vorschaubild zeigt keine Personen. Alle anderen Bilder folgen weiter der Regel.

**Aussagen des Betreibers im Film.** „Über 700 positive Kundenerfahrungen“ und „auf Wunsch am selben Tag ein erster Kostenvorschlag“ stammen vom Betreiber, ein Beleg liegt im Repository nicht vor. Sie stehen nur im Film, nicht in Seitentext oder strukturierten Daten. Die Google-Angabe im Film (5/5 aus 27, Stand 30.07.2026) altert und muss bei einer neuen Fassung angepasst werden.

**Dateinamen mit Version.** Film und Untertitel werden sechs Monate zwischengespeichert. Beim Austausch `v1` hochzählen.

---

## E-020 · Fehler in der Serverkonfiguration kosten keine Anfrage (30.12.2026)

Anlass: Beim Eintragen des SMTP-Zugangs hat ein Komma zu viel in `sh24-config.php` jede Anfrage mit HTTP 500 beendet. Kurz davor führte ein falscher Benutzername dazu, dass gar keine Mail mehr kam. Die Datei wird von Hand im Dateimanager bearbeitet, solche Fehler kommen also wieder. Mit Freigabe des Betreibers vom 30.12.2026.

**Fehlerhafte Datei gilt als leer.** Das Formular läuft mit den Standardwerten weiter, die Mail geht über `mail()`. Mail und JSON-Ablage nennen den Fehler mit Zeilennummer, sonst bliebe er unbemerkt. Die Meldung von PHP selbst wird nie weitergereicht, weil sie die Umgebung des Fehlers zitiert und das Passwort enthalten kann. Fehlt `<?php`, würde PHP die Datei als Text ausgeben; diese Ausgabe wird verworfen.

**Sicherer Speicherort ohne Konfiguration.** Gibt es `sh24-daten/` oberhalb von `public_html` und nennt die Konfiguration keinen Ort, gilt dieser Ordner. Sonst lägen Anfragen ausgerechnet im Fehlerfall in `api/_storage/`, das jedes Deployment leert.

**Ersatzweg für die Mail.** Lehnt das Postfach ab, geht die Nachricht über `mail()` raus und nennt den Grund am Anfang. Solche Mails landen leicht im Spam; das ist besser als keine. Verworfen: eine zweite Mailadresse als Ersatz (weiteres Passwort, weiterer Ort für Kundendaten).

**Vier Hüte.** Staff: kein stiller Fehler, jeder steht in Mail und Ablage. Architektur: nur `lib/config.php` und die Versandstelle in `anfrage.php`, keine neue Datei. Daten: kein neuer Empfänger, Passwort weder in Mail, Ablage noch Browser. QA: Tippfehler-Fälle samt dem vom 30.12.2026 im Selbsttest, dazu falsches Postfach und Ausfall beider Wege über das ganze Formular.

## E-019 · Fotos hängen verkleinert an der Anfrage-Mail (30.12.2026)

Vorgabe des Betreibers vom 30.12.2026: Die Fotos einer Anfrage sollen direkt an der Mail hängen, statt nur auf dem Server zu liegen.

**Kopien statt Originale.** Höchstens 1600 Pixel, JPEG. Zwölf Handyfotos haben leicht 50 MB; das nimmt kaum ein Mailserver an und füllt ein Postfach mit 1 GB nach rund zwanzig Anfragen. Ein volles Postfach verliert die nächste Anfrage. Nebenbei fallen die Metadaten weg, darunter der Aufnahmeort. Nicht verkleinerbare Bilder (HEIC) hängen im Original an, solange Platz ist.

**Die Mail geht immer raus.** Erst speichern, dann senden bleibt. Scheitert der Versand an einer Stelle, an der die Größe schuld sein kann, folgt genau ein Versuch ohne Fotos. Bei falschem Passwort oder nicht erreichbarem Server gibt es keinen zweiten: Er scheitert genauso, und die Kundschaft wartet. Hat der Server die erste Mail doch noch angenommen, kommt sie doppelt an; das ist hingenommen.

**Verworfen.** Ein Link zum Foto auf dem Server: Er bräuchte eine neue, von außen erreichbare Adresse für Wohnungsfotos samt Anmeldung. Eine zweite Mail nur mit Fotos: Sie trennt, was zusammengehört, und kann einzeln im Spam landen. Eine Mailbibliothek: Text und Anhang brauchen rund vierzig Zeilen.

**Preis der Lösung.** Die Fotos liegen jetzt an zwei Orten. Den Server räumt das Formular nach 90 Tagen auf, das Postfach nicht. Jede Mail nennt deshalb das Datum, bis zu dem sie zu löschen ist.

**Vier Hüte.** Staff: kein Foto geht unbemerkt verloren, jedes steht im Text als angehängt oder nicht angehängt. Architektur: eigene Datei `lib/fotos.php`, ein gemeinsamer Aufbau für SMTP und `mail()`, keine neue Abhängigkeit. Daten: kein neues Feld und kein neuer Empfänger, aber eine zweite Kopie; § 5 und § 8 der Datenschutzerklärung nennen sie. QA: Selbsttests mit erzeugten Bildern über beide Versandwege, darunter Drehung, Speichergrenze, Größenablehnung und eingeschleuste Kopfzeilen. Die Zustellung selbst ist damit nicht belegt (MAIL-2026-01).

## E-018 · Einsatzgebiet: 120 Kilometer jede Größe, darüber nur Großaufträge (30.12.2026)

Vorgabe des Betreibers vom 30.12.2026: im Umkreis von 120 km um Berlin alle Aufträge, weiter entfernt nur Großaufträge; alle offenen Seiten fertigstellen. Damit ist die Bedingung aus § F des Trackers („tatsächliches Einsatzgebiet bestätigt“) erfüllt.

**Eine Quelle.** Radius und Regel stehen in `site.areaServed` (`src/config/site.ts`). Formularhinweis, Footer, Kontakt, llms.txt, MCP-Daten und strukturierte Daten folgen daraus. „Rund“ 120 km ist gewollt: Am Rand entscheidet die Adresse, nicht der Zirkel.

**Was als Großauftrag gilt (Auslegung, nicht Vorgabe).** Komplette Häuser und Nachlässe, Betriebe, mehrere Einheiten, vollständige Fernumzüge. Keine Mindestsumme und kein Mindestvolumen genannt, weil keine Angabe vorliegt; im Zweifel entscheidet die Anfrage.

**Welche Seiten entstanden sind.** 15 Orte (zehn Entwürfe am Stadtrand, dazu Strausberg, Eberswalde, Fürstenwalde, Brandenburg an der Havel, Frankfurt (Oder)) und vier Leistungen: Fernumzug, Großaufträge über 120 km, Dachboden, Möbeltransport. Weitere Orte stehen nur als Namen auf `/brandenburg/`: Für jeden eigene Seiten mit denselben Sätzen wären Doorway Pages. Auch für Städte jenseits von 120 km gibt es bewusst keine Ortsseiten.

**Was Entwurf bleibt.** `besenreine-wohnungsuebergabe`: gleiche Suchabsicht wie Wohnungsauflösung und der Ratgeber zur Übergabe. `bau-renovierungsabfaelle`: angenommene Abfallarten und Entsorgungswege sind nicht bestätigt, und eine falsche Zusage wäre abfallrechtlich heikel.

**Prioritäten.** Dachboden und Möbeltransport stehen auf P2 (kleine Aufträge, Regel „Kleinauftrag nie vor Hauptleistung“), Fernumzug und Großaufträge auf P3. Prüfschwellen unverändert. Zwei Hinweise im Linkgraph bleiben und sind gewollt: Umzug (P3) liegt mit 9,5 Punkten knapp vor Hausverwaltungen (9,1) und Messiwohnung (8,6). Grund: Alle Ortsseiten heißen „Entrümpelung und Umzug in …“ und verlinken deshalb die Umzugsseite. Den Link dort zu entfernen, würde Suchenden schaden.

**Vier Hüte.** Staff: Regel an einer Stelle, keine erfundenen Einsätze, Preise oder Fahrzeiten. Architektur: vorhandene Vorlagen und Publish Guard unverändert, neue Daten in zwei eigenen Dateien. Daten: keine neuen Formularfelder, `?ort=` füllt nur ein leeres Feld und wird auf 80 Zeichen begrenzt, kein neuer Empfänger. QA: Ähnlichkeitsprüfung, SEO-Prüfungen, Browseransichten schmal und breit.

**Rechtlich offen:** Bei gewerblichem Gütertransport mit Fahrzeugen über 3,5 t (samt Anhänger) ist eine Erlaubnis nach § 3 GüKG nötig. Der Betreiber muss Fahrzeuge und Erlaubnis selbst bestätigen; die Seiten sagen dazu nichts zu.

## E-017 · Zugang für KI-Agenten: lesender MCP-Server, Markdown-Startseite, WebMCP-Formular (30.12.2026)

Auftrag: Punkte des Hostinger-Scans „Agent Readiness“ beheben (Stand vorher 80/100). Umgesetzt ist nur, was es tatsächlich gibt.

**MCP-Server statt bloßer Server Card.** Eine Card ohne Server wäre eine erfundene Angabe. Deshalb gibt es `public/api/mcp.php`: drei lesende Werkzeuge (Unternehmen, Leistungsliste, Leistungsdetails), zustandslos, eine JSON-Antwort je POST. Inhalte und Werkzeuge stehen nur in `src/lib/agentInfo.ts`; der Build schreibt daraus `/api/mcp-daten.json` (für PHP) und `/.well-known/mcp/server-card.json`. Kein Werkzeug nimmt Anfragen oder Kontaktdaten an – dafür bleibt das Formular mit Einwilligung, Zeitfalle und Rate Limiting der einzige Weg. Keine Preise, Termine oder PLZ-Zusagen.

**WebMCP über das vorhandene Formular.** Das Startseitenformular trägt `toolname`/`tooldescription`. Ein eigenes `registerTool()`-Skript wurde verworfen: Es bräuchte zusätzliches JavaScript, und die Schnittstelle heißt je nach Entwurfsstand `navigator.modelContext` oder `document.modelContext`. Das Anfrageformular mit Kontaktdaten ist bewusst nicht als Werkzeug ausgezeichnet.

**Markdown nur für die Startseite.** `scripts/homepage-markdown.mjs` wandelt die fertig gebaute Startseite um (Entwicklungsabhängigkeit `turndown`), damit kein Text doppelt gepflegt wird. `.htaccess` liefert sie bei `Accept: text/markdown`. `no-store`, damit ein CDN sie nie an Menschen ausliefert; Canonical statt `noindex`, weil beides unter `/` gälte.

**Datenschutz.** Der MCP-Server speichert und protokolliert nichts; es bleibt bei den Server-Logfiles nach `datenschutz.astro` § 3. Kein neues Feld, kein neuer Empfänger.

**Nicht geändert:** Trainingsbots bleiben gesperrt (KI-CRAWLER.md), auch wenn der Scan dafür vier Punkte abzieht. Impressum, Kontakt und Über uns waren bereits verlinkt.

## E-016 · Nachfrageregister und Übergabe zum festen Termin statt weiterer Seiten (22.10.2026)

Auftrag: Wachstumsmechanismen mit überprüfbarer Hypothese. Bestandsprüfung: Die einzige echte Datenquelle sind die gespeicherten Anfragen; sie werden nicht gezählt und nie mit dem Ergebnis verbunden. Interne Suche, Abbruchmessung (aus, Rechtsprüfung), Termin- und Projektdaten existieren nicht.

Entschieden: (A) personenfreies Nachfrageregister mit Ergebniserfassung im passwortgeschützten Betriebsbereich, (B) anfragbares Angebot „Wohnung zum festen Termin übergeben“ als Baustein auf bestehenden Seiten und Schalter im Formular, ohne eigene URL (E-015). Zurückgestellt mit Eintrittsbedingung: Partner-Einbettung, Projektakte, Geschäftskunden-Arbeitsbereich, Sammeltermine, veröffentlichte Auswertungen.

Abwägung: Register vor jedem weiteren Angebot, weil sonst jede Entscheidung ohne Evidenz fällt. Übergabe, weil der Anlass auf den stärksten Seiten wiederkehrt und der Nutzen operativ ist (Zielzustand und Termin in der ersten Anfrage, Rückwärtsplanung, ein Ansprechpartner). Grenzen nach HANDWERKSRECHT: Streichen/Tapezieren über Fachbetrieb, Reparaturen ausdrücklich nicht angeboten, aber gezählt. Datenschutz: Allowlist-Neuaufbau, keine Kontaktdaten/Freitext/Datum/volle PLZ, Referenz max. 180 Tage. Betrieb: 20 Sekunden je Anfrage, sonst wertlos – Erfassungsquote wird im Verzeichnis angemahnt.

Hypothesen, Messung, Ausbau-/Änderungs-/Einstellkriterien und Betriebsaufgaben: docs/NACHFRAGE-SYSTEM.md.

Hinweis zur parallelen Bearbeitung: Beide Zweige vergaben E-015 und SEO-2026-05 unabhängig. Bestehende IDs bleiben erhalten; Flächenplanung vom 22.10. und Komplettpakete vom 21.10. werden stets mit Datum/Thema unterschieden.

## E-015 (Flächenplanung, 22.10.) · Nutzbare Flächenplanung und gezielter SEO-Ausbau (22.10.2026)

SEO-2026-05: vorhandene kaufnahe Seiten vor Seitenwachstum; genau ein geometrischer Rechner und ein eigenständiger Angebotsvergleich. Keine Preise ohne Daten, keine Ortskopien, keine erfundenen Referenzen. Quellen, Suchintentionen, Messdefinitionen und 30/60/90-Plan: SEO-AUSBAU-2026-10-22.md. Betreiberfreigabe am 22.10.2026 mit „go“ erhalten.

Ein gemeinsames Rechenmodell validiert Eingaben und den maximal zweistündigen lokalen Transfer. Bestehende Anfragefelder bleiben der Vertrag; bewusste Übernahme erhält vorhandene Texte. Absendeversuch, gespeicherter Empfang und Auftrag bleiben getrennt. Analyse wird nicht aktiviert.

Vier Hüte: Staff – keine Scheingenauigkeit/Preisfiktion, gemeinsame Formel; Architektur – statische Inhalte und Browserergänzung ohne neue API; Daten – begrenzter lokaler Plan, keine Migration/PII-Ereignisse; QA – Rechen- und Manipulationsfälle, bestehender Anfrageweg, Responsive- und SEO-Prüfung. Sicherheit/Compliance: textContent statt HTML-Injektion, begrenzte Pläne, keine Maße im Tracking/URL, Handwerksgrenzen A1/B1 erhalten.

Linkgraph: im isolierten Rechnerentwurf zwölf Hinweise gegenüber elf im damaligen Produktstand. Nach Integration des parallel veröffentlichten SEO-Zweigs (dort null) bleiben drei: Seniorenumzug/Hausverwaltungen knapp hinter Innenausbau, Sperrmüll knapp hinter Boden. Die neuen hilfreichen Kontextlinks verändern die relativen Gewichte; keine verwaisten Seiten oder defekten Links. Für den gemeinsamen Stand redaktionell als begrenzter Tradeoff akzeptiert, unter SEO-2026-04 weiter auswerten; Prioritäten und Prüfschwellen bleiben unverändert. Keine Rankingwirkung aus dem Graphwert ableiten.


## E-015 · Komplettpakete als Abschnitt, Kostenseiten erst mit Preisdaten (21.10.2026)

**Komplettpakete.** Der Tracker (§ 0 Nr. 5) sah drei Hauptprodukte als eigene Seiten vor: Nachlass-Komplettservice, Senioren-Wohnwechsel, Immobilie übergabefertig. Eigene URLs würden mit `/leistungen/nachlassaufloesung-berlin/`, `/leistungen/seniorenumzug-berlin/` und `/hausverwaltungen-immobilienpartner/` um dieselbe Suchabsicht konkurrieren – genau der Fall, den `seo:cannibalization` verhindern soll, und die bestehenden Seiten tragen bereits Linkgewicht. Umgesetzt deshalb als Abschnitt „Was ein Komplettauftrag … umfassen kann" mit Baustein-Tabelle auf Nachlass und Seniorenumzug. Die übergabefertige Immobilie ist durch die Abgrenzung auf der Partnerseite (besenrein / zurückgebaut / übergabefertig) und den Ratgeber `geerbte-wohnung-verkaufsfertig-machen` abgedeckt. Maler- und Tapezierbausteine stehen ausdrücklich als Fachbetriebsleistung (E-011). Wiedervorlage: wenn GSC-Daten eine eigene Paket-Suchanfrage mit Volumen zeigen.

**Kostenseiten für Boden, Küche, Trockenbau, Möbelmontage: zurückgestellt.** `priceDataAvailable` steht auf `false`; jede dieser Leistungsseiten hat bereits ihre Preisfaktoren. Eine Kostenseite ohne Zahlen wäre inhaltlich fast deckungsgleich und würde mit der Leistungsseite konkurrieren – und enttäuscht eine Suche nach „was kostet", die eine Zahl erwartet. Wiedervorlage: sobald echte Preisdaten nach CONTENT-TODO § D vorliegen.

## E-014 · Öffentliche Formular-Grundkonfiguration übersteht Deployment (21.10.2026)

Betreiber meldet vorher funktionierenden Versand und fordert sofortige Reparatur. Der Programmvergleich zeigt unveränderten SMTP-/mail()-Transport und Konfigurationslader; der beobachtete Abbruch erfolgt vorher wegen leerem Empfänger. Hostingers Git-Abgleich kann unversionierte lokale Konfiguration löschen. Die konkrete entfernte Datei lässt sich ohne Serverzugriff nicht rekonstruieren.

Die bereits öffentliche Firmenadresse hello@schnellhelfer24.de ist deshalb jetzt deployfester Standard für Empfänger und Absender im PHP-Endpunkt. Der Anfrage-Selbsttest gleicht beide mit site.email ab. Jede vorhandene private Konfiguration hat unverändert Vorrang; ein dort explizit leer gesetzter Empfänger bleibt ein Konfigurationsfehler. Keine SMTP-Passwörter, neuen Empfänger oder Messfreigaben im Repository. Ohne SMTP-Konfiguration wird der bestehende mail()-Weg genutzt. Das stellt die Anfrageannahme wieder her, ist aber keine Zusage tatsächlicher Inbox-Zustellung.

Die Speicherung vor Versand bleibt verbindlich. Bei abgelehnter Mailübergabe zeigt die Empfangsseite einen Hinweis und direkte Kontaktmöglichkeiten; eine Mailübergabe wird nicht als Inbox-Zustellung ausgegeben. Live-Prüfung nach zusätzlicher Testfreigabe: SH-261021-DAF10 gespeichert, Mailübergabe angenommen (versand=ok). Betreiber bestätigt tatsächlichen Empfang im Spamordner: OPS-2026-02 erledigt, Spam-Einstufung unter MAIL-2026-01 offen.

Vier Hüte: Staff – öffentliche Grundwerte von geheimen Zugangsdaten getrennt; Architektur – vorhandener Endpunkt und Transport, keine neue API; Daten – gleiche geschützte Ablage, Aufbewahrung und Empfänger; QA – sieben lokale Integrationsfälle plus SMTP-, Konfigurations- und Live-Tests. Sicherheitscheck: Empfänger nicht aus Requestdaten, keine Clientkonfiguration und keine Geheimnisse im Status; Restproblem Zustellbarkeit dokumentiert.


## E-013 · Menschliche Startseite und verlässliche Anfrage (21.10.2026)

Betreiberauftrag: warme, hochwertige Gestaltung und zusammenhängender Weg von der Startseite bis zum echten Eingang. Ersetzt die frühere rein eckige Schwarz/Orange-Gestaltungsrichtung; keine Änderung von Geschäftsmodell, URLs oder Technologie. Gemeinsame Regeln, Benchmark mit Quellen und Priorisierung: docs/PRODUKT-UND-DESIGN.md.

Leistungsspezifische Profile verkürzen Montage/Beratung auf vier Schritte und Ausbau auf fünf; Räumungen behalten sechs. Kostenbestandteile werden erklärt, keine Sofortpreise oder Buchungen erfunden. Die Startseite adressiert nun das gesamte vorhandene Angebot; ihre primäre Suchintention ist die Marke Schnellhelfer24 Berlin. Spezifische Leistungsintentionen bleiben bei den bestehenden Leistungsseiten.

Speicherung wird vor Versand zwingend geprüft, Entwurf erst nach Empfangsweiterleitung gelöscht. Referenz und angenommene Fotozahl erlauben eine ehrliche Rückmeldung, ohne öffentliche Kundendatenabfrage. Nachteile: keine automatische Disposition und keine Zustellgarantie; Bearbeitung einer gespeicherten Anfrage bei ausgefallenem Mailversand bleibt betrieblich erforderlich.

Am 21.10.2026 freigegeben und über 676e39e live geprüft. Reguläre Testanfrage meldet fehlende Serverkonfiguration (OPS-2026-02). Neues Pflicht-Selbsttestskript: npm run audit:request:selftest. 78 Seiten / 58 indexierbar; elf redaktionelle Linkgraph-Hinweise bleiben (SEO-2026-04), keine SEO-Prioritäten oder Prüfschwellen geändert. Die Freigabe für diesen Stand liegt vor.


## E-012 · Möbelmontage und überprüfbare Suchauffindbarkeit (21.10.2026)

Möbelmontage erhält eine eigene Leistungsseite für Fertigmöbel nach Anleitung, eine Startseitenkarte, ein lizenziertes Beispielbild sowie Verbindungen zu Umzug, Seniorenwohnen, Küche und Innenausbau. Keine individuelle Tischlerfertigung und keine ungeprüften Anschluss- oder Befestigungszusagen. Bestehende Vorlagen und zentrale Service-/Bild-/SEO-Daten bleiben die Quellen.

SEO wird durch hilfreiche Kontextabschnitte in fünf Leistungen und vier Ratgebern, präzisere Suchintentionen der Bauseiten und das primäre sichtbare Bild im WebPage-Schema verbessert. Die Linkgraph-Hinweise sinken von 26 auf 13, ohne Prioritäten oder Schwellen zu ändern. Verbleibende Umkehrungen zwischen Ausbauleistungen und etablierten Seiten sind als weitere redaktionelle Aufgabe dokumentiert; kein Rankingwert wird behauptet.

Spezifische Suchbot-Gruppen behalten öffentliche Seiten, Bilder und Styles zugänglich, schließen aber API, Bestätigung und Fehlerparameter aus. Applebot-Extended wurde nach Abgleich mit der Apple-Dokumentation als Trainingssteuerung korrigiert; Applebot bleibt für die Suche erlaubt. Die bestehende Trainingspolitik wird beibehalten. Die Buildprüfung prüft nun die tatsächlich wirksamen Gruppen/Pfadregeln statt eines falschen Regex-Präfixtreffers. Zwei zusätzliche Gegenbeispiele und 83 semantische Checks bestätigen öffentliche Zugänglichkeit, interne Ausschlüsse und Vorrangregeln.

Live-Verifikation am 21.10.: Hostinger hat 3ea7c30 übernommen, alle 58 indexierbaren Seiten und Crawlerdatei stimmen. IndexNow erst danach gesendet: 53 URLs mit HTTP 200 angenommen. Es liegen keine GSC-/Bing-Leistungsdaten vor; Einträge und Nennungen werden nicht erfunden. Offizielle Grundlagen siehe docs/SEO-STATUS-2026-10-21.md.

## E-011 · Malerarbeiten, Tapezieren und fachlich passende Fotos (20.10.2026)

Auf ausdrücklichen Betreiberauftrag werden Malerarbeiten und Tapezieren als eigenständige, vollständige Leistungsseiten in der Familie herrichten ergänzt. Es handelt sich um die Aufnahme und Abstimmung von Fachbetriebsleistungen, nicht um das Versprechen eigener Malerausführung oder einer bereits bestätigten Verfügbarkeit. Das führt die bestehende Formulierung über Partnerbetriebe fort; die Einschränkungen aus HANDWERKSRECHT.md (A1/B1) gelten weiter. Kein Nachweis einer eigenen Handwerksrolleneintragung wird behauptet.

Die Trockenbau-Fotos müssen erkennbare Gipskartonarbeiten zeigen. Kein allgemeiner Rohbau als Beleg für Trockenbau. Stockmotive bleiben Beispielbilder, alle Bildnachweise werden zentral geführt. Bestehende Vorlagen, Formularauswahl und Sitemap übernehmen die beiden neuen Seiten.

Prüfstand: 77 HTML-Seiten, 57 indexierbar, 0 Fehler. Der fehlende Bürobild-Hinweis ist erledigt. Die zwei neuen Startseitenkarten und kontextuellen Verbindungen erhöhen die Linkgraph-Hinweise von 19 auf 26; insbesondere Innenausbau erhält durch die beiden neuen Detailseiten mehr Gewicht. Diese Verschiebung zugunsten der ausdrücklich ausgebauten Leistung wird redaktionell akzeptiert. Prioritäten und Prüfregeln bleiben unverändert; keine Abschwächung des Guards.

## E-010 · Bauleistungen und Innenausbau sichtbar auf der Startseite (19.10.2026)

Expliziter Betreiberauftrag: Innenausbau komplett auf der Landingpage auffindbar machen und mehrere Unterseiten anbieten. Dies erweitert die bisherige Entscheidung E-009: Innenausbau und Trockenbau werden eigenständige Leistungsseiten in der vorhandenen Familie herrichten; Boden, Küche und Rückbau bleiben unter ihren bestehenden URLs. Keine zusätzliche Kategorie-URL, keine Duplikate. Die Familie trägt sichtbar den Namen Bauleistungen & Innenausbau. Ein eigener Startseitenabschnitt und ein Menüeintrag machen das Angebot auffindbar.

Die neue Leistungsgruppe nutzt weiterhin Service-Vorlage, Publish Guard, automatische Seitenkarte und Sitemap. Komplett bedeutet einen abgestimmten Leistungsumfang, keine pauschale Eigenleistungszusage für alle Gewerke. Die Grenzen aus docs/HANDWERKSRECHT.md bleiben in den Ausschlüssen und den Antworten sichtbar. Keine Meistertitel, Zertifikate, Preise oder Referenzaufträge erfunden.

Die zusätzliche Startseiten- und Menüverlinkung stärkt bewusst die neue Bauleistungsgruppe. Der SEO-Lauf zeigt dadurch 19 Linkgraph-Warnungen statt bisher 7 (zusätzlich bleibt ein Bildhinweis). Ursache sind mehr Eingänge für Innenausbau und Rückbau sowie die relative Gewichtung gegenüber bisherigen P4-Seiten. Für diesen Betreiberauftrag redaktionell akzeptiert; Prioritäten und Prüfregeln werden nicht künstlich verändert.

---

Architektur- und Produktentscheidungen mit ihrer Begründung. Zweck: dieselbe
Frage nicht zweimal verhandeln.

Eine Entscheidung gehört hierher, wenn sie **später jemanden überraschen
würde**. Reine Umsetzungsdetails nicht — die stehen im Code.

Format je Eintrag: Entscheidung / Grund / Beleg / Abwägung / Datum.
Neueste zuerst.

---

## E-009 · Zweite und dritte Herrichten-Leistung: Boden und Küche, nicht Trockenbau und Möbelmontage

**Entscheidung:** `bodenbelag-verlegen-berlin` und `kuechenmontage-berlin`
werden veröffentlicht, beide P2. Trockenbau und allgemeine Möbelmontage
werden **nicht** angelegt.

**Grund:** Beide Leistungen setzen die Kette nach der Räumung direkt fort
(E-005): räumen → zurückbauen → Boden → Küche → übergeben. Der
Familienteaser versprach „Böden … in den Zustand bringen", ohne dass es
dafür eine Leistung gab. Trockenbau bedient die SERP der
Objekt-Spezialisten (dasselbe Argument wie gegen „Innenausbau", E-006).
Allgemeine Möbelmontage hätte mit `/leistungen/umzug-berlin/`
konkurriert, dessen Meta Description „Möbelmontage" bereits nennt.

**Leistungsgrenzen:** Beide Seiten bleiben innerhalb der Liste A in
`docs/HANDWERKSRECHT.md` (A2 Bodenlegen ohne Parkett/Estrich, A3 Montage
genormter Fertigteile ohne Änderung daran). Das steht als `notIncluded`
im Datensatz, nicht als rechtlicher Vorbehalt im Text – im Einklang mit
E-007. Der Herdanschluss ist aus Sicherheitsgründen ausgenommen, nicht
aus handwerksrechtlichen.

**Linkstrategie – und warum zwei Links wieder entfernt wurden:** Der
erste Entwurf verlinkte aus beiden neuen Seiten im Fließtext auf den
Rückbau. Das hob den Rückbau (P2) auf 5,0 Punkte, über drei P4-Seiten
und eine P3-Seite: 12 → 16 Warnungen. Die Verweise auf den Rückbau stehen
jetzt nur noch in `related` (navigational, zählt nicht). Stattdessen
verweist die Bodenseite im Fließtext auf `messiwohnung-raeumen`,
`bueroaufloesung-berlin` und `/hausverwaltungen-immobilienpartner/` –
jeweils dort, wo der Zusammenhang sachlich trägt. Ergebnis: 12 Warnungen
wie vorher, P4-Durchschnitt 5,2 → 5,4.

**Lehre für die nächste Leistung:** Eine neue P2-Seite darf ihre
Geschwister nicht im Fließtext verlinken, sonst überholt die Familie die
P4-Ebene. Fließtextverweise aus neuen Seiten gehören an P4-Seiten.

**Datum:** 28.09.2026

---

## E-008 · P4-Ebene wird durch Fließtext gestärkt, nicht durch Umpriorisierung

**Entscheidung:** Die vier P4-Seiten (`messiwohnung`, `bueroaufloesung`,
`seniorenumzug`, `hausverwaltungen`) bekommen kontextuelle Verweise aus dem
Fließtext starker Seiten. Prioritäten bleiben unverändert.

**Grund:** Der Linkgraph erwartet fallende Autorität von P5 über P4 zu P3.
Tatsächlich lag P4 bei 3,8 und P3 bei 5,8 — die vier Seiten, die das
Unternehmen selbst als wertvoll einstuft, waren intern schwächer angebunden
als Nebenleistungen. `hausverwaltungen` hatte genau **einen** kontextuellen
Eingang.

**Beleg:** Vier Verweise, alle inhaltlich begründet — Nachlass → B2B-Einstieg,
Wohnungsauflösung → B2B als Hinweiskasten, Haushaltsauflösung → Seniorenumzug
als Abgrenzung, Rückbau → Büroauflösung bei Gewerbeflächen. Ergebnis:
Warnungen 16 → 12, P4-Durchschnitt 3,8 → 5,2.

**Wichtig für die Wiederholung:** Nur **Fließtextverweise** zählen.
`related`-Einträge und Seitenleisten wertet der Linkgraph als navigational;
sie bewegen den Score nicht. Das wurde erst nach mehreren wirkungslosen
Versuchen klar.

**Abwägung — warum hier Schluss ist:** Die verbleibenden sieben Umkehrungen
richten sich überwiegend gegen `kellerentruempelung` mit 7,7 Punkten. Die
Seite ist so stark, weil alle zwölf Bezirksseiten den Keller erwähnen. Das
aufzuholen bräuchte so viele weitere Verweise, dass es in Linkstopfen
umschlüge. Ihre Priorität zu senken wäre schlechter: Als P2 mit 7,7 stünde
sie gegen jede P3-Seite.

**Datum:** 27.09.2026

---

## E-007 · Rechtliche Absicherung liegt beim Betreiber

**Entscheidung:** Der Betreiber hat am 26.09.2026 erklärt, die Rechtslage sei
geprüft und der Betrieb abgesichert, und angewiesen, keine weiteren
handwerksrechtlichen Vorbehalte in die Arbeit einzubauen.

**Grund:** Der Betreiber verfügt über Informationen zum eigenen Betrieb, die
aus dem Code nicht hervorgehen. Die Recherche in `docs/HANDWERKSRECHT.md`
bleibt als Sachstand erhalten, steuert die Umsetzung aber nicht mehr.

**Zutreffend an der Einordnung des Betreibers:** „Mietwohnung neu vermietbar"
benennt ein Ergebnis, kein Gewerk. Die Recherche kam zum selben Schluss — die
Anlass-Sprache ist handwerksrechtlich die unbedenklichere.

**Abwägung:** Die Empfehlungen aus der Recherche werden weiterhin befolgt,
wo sie aus SEO- oder Produktgründen tragen — etwa `hub: false` für die neue
Familie. Diese Entscheidungen stehen auf eigenen Füßen und nicht auf dem
Rechtsargument.

**Datum:** 26.09.2026

---

## E-006 · Vierte Familie heißt `herrichten`, nicht `innenausbau`

**Entscheidung:** Die Familie heißt `herrichten` („Herrichten und instand
setzen"), `hub: false`, erste Leistung `demontage-rueckbau`.

**Grund:** Drei Befunde aus der Marktrecherche vom 26.09.2026.
Erstens gehört die SERP zu „innenausbau berlin" Spezialisten im
Objektgeschäft und bedient eine andere Zielgruppe. Zweitens passt ein Verb
zur Systematik der drei bestehenden Familien. Drittens behauptet
„Herrichten" kein Gewerk.

Keine Hub-Seite, weil die Suchintention fehlt — der Einstieg läuft über
Gewerk+Stadt oder über Ratgeber zum Anlass. Ihre Aufgabe ist zudem doppelt
vergeben: B2B über `/hausverwaltungen-immobilienpartner/`, B2C über die
Leistungsseiten.

**Beleg:** SERP-Zusammensetzung, dokumentiert in der Recherche. **Keine
Suchvolumina** — nicht erhoben, deshalb nicht behauptet.

**Abwägung:** „Herrichten" ist als Suchbegriff schwächer als „Renovierung".
Die Familie trägt aber nicht den Einstieg — das tun die Leistungsseiten.
**Wiedervorlage für die Hub-Seite:** drei veröffentlichte Leistungen plus
Nachfragebeleg aus dem GSC-Export.

**Datum:** 26.09.2026

---

## E-005 · Innenausbau ist die Fortsetzung des Bestandsgeschäfts, nicht eine zweite Sparte

**Entscheidung (vorläufig, Recherche läuft):** Die Erweiterung zielt auf den
**Anlass** („Wohnung übergabefertig machen"), nicht auf das **Gewerk**
(„Malerarbeiten Berlin"). Die Gewerke werden Leistungen *unter* der Familie
für gezielte Suchen, tragen aber nicht den Einstieg.

**Grund:** Die bestehende Leistungskette endet bei
`/leistungen/besenreine-wohnungsuebergabe/` — leer und besenrein. Genau dort
beginnt der Bedarf von Erben, Hausverwaltungen und Eigentümern: verkaufsfertig,
vermietbar, bezugsfertig. Die Erweiterung schließt eine Lücke im eigenen
Ablauf, statt eine neue Front gegen Handwerkerplattformen zu eröffnen.

**Beleg — Recherche vom 26.09.2026, TEILWEISE WIDERLEGT:**
Die Kombination als Thema ist **bestätigt**: „entrümpelung und renovierung aus
einer hand" ist 9/9 kommerziell, ausschließlich Räumungsfirmen mit eigener
Renovierungsseite.
Der Anlass als **Leistungsseite** ist **widerlegt**: „besenrein übergeben +
Renovierung" 9/9 juristisch, „Mietwohnung vor Neuvermietung" 9/9
Mietrechtsratgeber, „Nachlassimmobilie verkaufsfertig" gehört Home Stagern.
**Folge:** Der Anlass trägt als Ratgeber und als Formularlogik, nicht als
Angebotsseite. Siehe E-006.

**Abwägung:** Anlass-Einstieg bedient die Suchanfrage „laminat verlegen lassen
berlin" schlechter als eine reine Gewerkeseite. Deshalb beides — Familie
verkauft das Bündel, Leistungen bedienen die Einzelsuche. Falls die Recherche
zeigt, dass die Kombination nicht gesucht wird, wird der Anlass zum
Verkaufsargument auf bestehenden Seiten degradiert und nicht zum Seitenthema.

**Datum:** 26.09.2026

---

## E-004 · Eigenausführung, keine Vermittlung

**Entscheidung:** Schnellhelfer24 führt alle Leistungen selbst aus. Kein
Marktplatz, keine Anbietervermittlung, keine Nachunternehmer-Konstruktion.

**Grund:** Betreiberentscheidung vom 26.09.2026. Produktseitig ist das der
strukturelle Vorteil gegenüber MyHammer und CHECK24: ein Ansprechpartner, ein
Qualitätsmaßstab, eine Rechnung. Diesen Vorteil kann eine Vermittlungsplattform
nicht nachbauen.

**Beleg:** Aussage des Betreibers. Die Website bildet das bereits ab — eine
`LocalBusiness`-`@id`, ein Postfach, kein Anbieter- oder Nutzermodell.

**Abwägung:** Begrenzt das Leistungsspektrum auf das, was das Unternehmen
handwerksrechtlich selbst erbringen darf. Damit wird die Frage nach der
Handwerksrolle zur harten Grenze der Produktplanung, nicht zur Randnotiz.
Siehe offener Punkt in `CONTENT-TODO.md` § 0b.

**Nicht abgeleitet:** Eine Betriebshaftpflicht wurde vom Betreiber erwähnt.
Sie darf auf der Website **erst genannt werden**, wenn die Police vorliegt —
so steht es seit jeher in `HANDOFF.md` unter den offenen Punkten, und daran
ändert eine mündliche Zusage nichts.

**Datum:** 26.09.2026

---

## E-003 · Kategorie-Ebene als Daten, mit zwei Arten von Kategorie

**Entscheidung:** Leistungsfamilien stehen in `src/data/categories.ts`.
`hub: false` ist reine Gruppierung auf `/leistungen/` ohne eigene Seite,
`hub: true` bekommt eine eigene Seite und muss dann dieselbe inhaltliche Tiefe
liefern wie eine Standortseite.

**Grund:** Die Gruppierung existierte bereits, aber als fest verdrahtete
Konstante in `src/pages/leistungen/index.astro`. Damit war sie für jede Prüfung
unsichtbar und nicht erweiterbar. Die zwei Arten verhindern das Naheliegende
und Falsche: dass jede Gruppe automatisch eine Seite bekommt.

**Beleg:** `validateCategories()` in `categories.ts`; `/leistungen/index.html`
rendert nach der Umstellung byte-identisch.

**Abwägung:** Eine Familie ohne eigenständige Suchintention bekommt keine
Seite. „Räumen und auflösen" bleibt deshalb ohne — wer das sucht, sucht
„Entrümpelung", und dafür gibt es bereits eine starke Leistungsseite. Eine
Hub-Seite dazwischen würde mit ihr konkurrieren; `npm run seo:cannibalization`
würde es melden.

**Datum:** 26.09.2026

---

## E-002 · Leistungs-URLs bleiben flach, Hub-Seiten liegen auf oberster Ebene

**Entscheidung:** Leistungen behalten `/leistungen/<slug>/`. Kategorie-Hubs
bekommen `/<slug>/` auf oberster Ebene, **nicht** `/innenausbau/trockenbau/`.
Die Hierarchie trägt der Breadcrumb, nicht der Pfad.

**Grund:** Eine Verschachtelung würde die URLs der zehn veröffentlichten
Leistungsseiten ändern. Das kostet Weiterleitungen, Rankinggeschichte und
Risiko — gegen einen Pfadbestandteil, der als Rankingfaktor schwach ist.

**Beleg:** 50 indexierbare URLs sind live und in der Search Console erfasst.
`BreadcrumbList` im Schema kann eine Hierarchie abbilden, die vom Pfad
abweicht; `Breadcrumbs.astro` ist vorhanden.

**Abwägung:** Pfad und Hierarchie laufen auseinander — für Menschen an der URL
nicht mehr ablesbar. Dafür null Migrationsrisiko. Revidierbar, falls später ein
Relaunch ohnehin URLs anfasst.

**Datum:** 26.09.2026

---

## E-001 · `leistungen/[slug].astro` wird nicht in eine Artikelkomponente zerlegt

**Entscheidung:** Die 287-Zeilen-Datei bleibt, obwohl Standort- und
Ratgeberseiten mit 63 bzw. 71 Zeilen auskommen, weil sie `LocationArticle`
und `GuideArticle` nutzen. Ein `ServiceArticle` wird **nicht** angelegt.

**Grund:** Die Kategorie-Ebene erzwingt dort genau drei Zeilen Breadcrumb.
Eine funktionierende Datei ohne Anlass umzubauen ist ein Rewrite ohne Evidenz.

**Abwägung:** Der Aufwand für Änderungen am Leistungs-Seitentyp bleibt höher
als bei den anderen beiden. **Auslöser zum Nachholen:** sobald die
Innenausbau-Leistungen echte Darstellungsvarianz in dieser Datei erzwingen —
dann mit Grund und in einem eigenen Schritt.

**Datum:** 26.09.2026

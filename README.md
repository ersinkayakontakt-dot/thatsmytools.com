# schnellhelfer24.de

Website für Schnellhelfer24: Entrümpelung, Auflösung und Umzug in Berlin und
im Berliner Umland.

Astro 7, TypeScript, statisch ausgeliefert. Eine einzige Laufzeitabhängigkeit. Kein
Framework im Browser, keine externen Schriften, keine Drittanbieter-Skripte.

---

## Schnellstart

```bash
npm install
npm run dev        # http://localhost:4321
```

Im Entwicklungsmodus sind rot umrandete Redaktionshinweise sichtbar. Sie
zeigen, welche echten Daten an der jeweiligen Stelle noch fehlen. In der
Produktionsausgabe erscheinen sie nicht.

---

## Wichtigste Dateien

| Datei | Wofür |
|---|---|
| `src/config/site.ts` | **Zentrale Unternehmensdaten.** Telefon, Adresse, E-Mail, Öffnungszeiten, Profile, Nachweise. Alles andere zieht sich die Werte von hier. |
| `src/data/services.ts` | Leistungen samt Texten, FAQ und Preisfaktoren |
| `src/data/districts.ts` | Berliner Bezirke |
| `src/data/towns.ts` | Orte im Umland |
| `src/data/guides.ts` | Ratgeber und Kostenseiten |
| `src/data/cases.ts` | Einsatzberichte |
| `src/data/reviews.ts` | Bewertungen (leer, bis echte vorliegen) |
| `src/data/costs.ts` | Preisdaten (inaktiv, bis echte vorliegen) |
| `src/data/serviceAreas.ts` | Einsatzgebiete nach PLZ (inaktiv, bis amtliche Daten und Gebietsentscheidung vorliegen) |
| `src/data/seo-pages.ts` | Zentrale Seitenkarte für Metadaten, Indexierung und SEO-Prüfungen |
| `src/data/images.ts` | Zentrale Zuordnung der dokumentierten Inhaltsbilder |
| `src/lib/publishGuard.ts` | Entscheidet, welche Seite indexiert werden darf |
| `public/api/anfrage.php` | Endpunkt für das Anfrageformular |

---

## Befehle

```bash
npm run dev            # Entwicklungsserver
npm run build          # baut nach dist/
npm run preview        # gebaute Website ansehen
npm run check          # TypeScript- und Astro-Prüfung

npm run audit:content  # prüft die Inhalte vor dem Build
npm run audit:build    # prüft die gebaute Website

npm run audit:plz:selftest   # beweist, dass die Einsatzgebiets-Prüfung anschlägt
                             # (13 Gegenbeispiele + 1 Gegenprobe mit sauberen Daten)
npm run audit:mail:selftest  # fährt ein echtes SMTP-Gespräch gegen einen
                             # Testserver (14 Fälle). Braucht PHP im PATH.
npm run indexnow       # meldet geänderte URLs an IndexNow
npm run kit            # erzeugt docs/EINTRAGS-KIT.md für Portale und Verzeichnisse

node scripts/make-images.mjs   # erzeugt og-default.png, apple-touch-icon.png und logo.png
```

Aktualisierung der Live-Website (Windows, PowerShell):

```powershell
.\scripts\deploy.ps1 -Server srv2025.hstgr.io -Benutzer u906625645.schnellhelfer24 -Zielverzeichnis /
```

Diese Werte sind geprüft. **Nicht** `ftp.schnellhelfer24.de` verwenden – dessen
FTPS-Zertifikat lautet auf `*.hstgr.io` und die Verbindung wird abgelehnt. Und
`-Zielverzeichnis /`, weil der Zugang bereits in `public_html` startet.

Mit `-Probelauf` wird nichts übertragen, nur angezeigt. Begründung aller Werte
und die bekannten Fallen in `docs/HOSTINGER-AKTUALISIEREN.md`.

---

## Drei Regeln, die dieses Projekt trägt

### 1. Nichts wird erfunden

Keine Bewertungen, keine Preise, keine Referenzfälle, keine Zertifikate, keine
Reaktionszeiten. Was nicht belegt ist, steht nicht auf der Website.

Das ist nicht nur eine Haltung, es ist technisch abgesichert:

- Der Bewertungsbereich erscheint nur, wenn `src/data/reviews.ts` echte
  Einträge enthält. `AggregateRating` wird nur ausgegeben, wenn zusätzlich
  `ratings.verified` gesetzt ist. Beides ist aneinander gekoppelt.
- Preise erscheinen nur, wenn `priceDataAvailable` in `src/data/costs.ts` auf
  `true` steht, und dann immer mit Fallzahl, Zeitraum und den Grenzen der
  Aussage.
- Einsatzberichte mit `real: false` oder mit Platzhaltern im Text lassen sich
  nicht veröffentlichen.
- `npm run audit:build` schlägt fehl, wenn ein Platzhalter in die
  strukturierten Daten gerät.

### 2. Der Publish Guard

Eine Standortseite geht erst online, wenn sie eigenständigen Inhalt hat:
eigene Einleitung, mindestens vier Ortsteile, eigene Angaben zu Bebauung und
Zufahrt, mindestens drei eigene FAQ, ein notierter Unterschied zu den anderen
Standortseiten.

Wer `status: 'published'` setzt, ohne die Inhalte zu ergänzen, bekommt beim
Build eine Fehlermeldung, und die Seite bleibt trotzdem `noindex` und aus der
Sitemap heraus. Die Regel lässt sich nicht versehentlich umgehen.

So entstehen keine zwölf fast identischen Bezirksseiten.

Aktuell veröffentlicht: 12 Bezirke und 17 Orte im Umland (Einsatzgebiet
rund 120 km, E-018). Quellen der Ortstexte: `docs/QUELLEN-ORTSSEITEN.md`.

### 3. Eine Quelle für Unternehmensdaten

Telefonnummer, Adresse, Öffnungszeiten und Profile stehen ausschließlich in
`src/config/site.ts`. Von dort speisen sich Kopfbereich, Fußbereich,
Kontaktseite, Impressum, alle Telefon- und WhatsApp-Links und sämtliche
strukturierten Daten.

Solange dort ein Platzhalter steht, wird der betreffende Kontaktweg überall
ausgeblendet, statt einen toten Link zu erzeugen. Widersprüchliche Angaben
zwischen Seiten sind dadurch ausgeschlossen.

---

## Weiterführende Dokumentation

| Datei | Inhalt |
|---|---|
| `CLAUDE.md` | **Betriebsanleitung.** Die drei tragenden Regeln, das Pflicht-Gate, die Cross-Layer-Karte, Deployment-Werte, bekannte Fallen. Zuerst lesen. |
| `CONTENT-TODO.md` | Alle noch fehlenden echten Angaben, nach Dringlichkeit sortiert |
| `SEO-LAUNCH-CHECKLIST.md` | Schritt für Schritt zum Livegang, plus Contentplan für 90 Tage |
| `docs/ENTITY-UND-RANKING.md` | Warum „Schnellhelfer24" noch nicht gefunden wird, und in welcher Reihenfolge das behoben wird |
| `docs/EINTRAGS-KIT.md` | **Wird erzeugt.** Alle Unternehmensangaben in der Form, in der sie in Portale und Verzeichnisse kopiert werden |
| `docs/HOSTINGER-AKTUALISIEREN.md` | Website bei Hostinger aktualisieren: PowerShell-Skript und GitHub-Ablauf |
| `docs/ARCHITEKTUR.md` | Warum Astro, warum PHP fürs Formular, Deployment, Performance-Budget |
| `docs/QUELLEN-ORTSSEITEN.md` | Woher die Angaben auf den Umlandseiten stammen |
| `docs/KI-CRAWLER.md` | Welche KI-Bots erlaubt sind und warum |

---

## Stand

83 indexierbare Seiten, zwei Leistungen als Entwurf (Stand 30.12.2026).

Was fehlt, sind keine Funktionen, sondern echte Unternehmensdaten. Die Liste
steht in `CONTENT-TODO.md`, Abschnitt A.

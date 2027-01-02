#!/usr/bin/env node
/**
 * EINTRAGS-KIT
 * ============
 * Erzeugt `docs/EINTRAGS-KIT.md`: die Unternehmensangaben in genau der
 * Form, in der sie in Google, Bing, Apple und die Branchenverzeichnisse
 * eingetragen werden.
 *
 *   npm run kit
 *
 * WOZU DAS GUT IST:
 * Der größte Hebel für die lokale Auffindbarkeit sind übereinstimmende
 * Nennungen (Citations). Der häufigste Grund, warum sie nicht wirken, ist
 * banal: Beim Abtippen entsteht auf Portal 3 eine andere Schreibweise als
 * auf Portal 1. „Schnellhelfer 24" statt „Schnellhelfer24", eine alte
 * Hausnummer, eine zweite Telefonnummer. Damit ist die Zuordnung kaputt,
 * und niemand merkt es.
 *
 * Deshalb wird nichts abgetippt. Alles in dieser Datei stammt aus
 * `src/config/site.ts` und wird kopiert.
 *
 * WAS DIE DATEI NICHT TUT:
 * Sie füllt keine Lücken. Steht in der Konfiguration ein Platzhalter,
 * erscheint hier eine sichtbare Fehlstelle statt eines erfundenen Werts.
 * Ein Portal mit erfundenen Öffnungszeiten zu füllen wäre schlimmer, als
 * das Feld leer zu lassen.
 *
 * Hintergrund und Reihenfolge: docs/ENTITY-UND-RANKING.md
 */
import { mkdirSync, writeFileSync, rmSync } from 'node:fs';
import { spawnSync } from 'node:child_process';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { dirname, join, resolve } from 'node:path';

const here = dirname(fileURLToPath(import.meta.url));
const root = resolve(here, '..');

// Siehe scripts/content-audit.mjs: ein roher Windows-Pfad ist in einem
// Importstring keine gültige Zeichenkette.
const mod = (rel) => pathToFileURL(join(root, rel)).href;

const tmpDir = join(root, '.astro');
mkdirSync(tmpDir, { recursive: true });
const tmpFile = join(tmpDir, 'eintrags-kit.mts');

writeFileSync(
  tmpFile,
  `
import { writeFileSync } from 'node:fs';
import { site, realValue, isPlaceholder, addressLine } from '${mod('src/config/site.ts')}';
import { publishedServices } from '${mod('src/data/services.ts')}';
import { publishedDistricts } from '${mod('src/data/districts.ts')}';
import { publishedTowns } from '${mod('src/data/towns.ts')}';

const fehlend: string[] = [];

/** Gibt den echten Wert zurück oder markiert die Fehlstelle sichtbar. */
function v(wert: string | undefined | null, name: string): string {
  const echt = realValue(wert);
  if (echt) return echt;
  fehlend.push(name);
  return '**FEHLT — ' + name + ' in src/config/site.ts eintragen**';
}

const zeiten = site.openingHours
  .map((h) => {
    const tage: Record<string, string> = {
      Monday: 'Mo', Tuesday: 'Di', Wednesday: 'Mi', Thursday: 'Do',
      Friday: 'Fr', Saturday: 'Sa', Sunday: 'So',
    };
    const spanne = h.days.length > 1
      ? tage[h.days[0]] + '–' + tage[h.days[h.days.length - 1]]
      : tage[h.days[0]];
    const auf = realValue(h.opens);
    const zu = realValue(h.closes);
    if (!auf || !zu) return spanne + ': **FEHLT**';
    return spanne + ': ' + auf + '–' + zu + ' Uhr';
  })
  .join('  \\n');

const zeitenEcht = site.openingHours.every(
  (h) => !isPlaceholder(h.opens) && !isPlaceholder(h.closes),
);
if (!zeitenEcht) fehlend.push('openingHours (Erreichbarkeitszeiten)');

const gebiet = [
  ...publishedDistricts.map((d) => d.name),
  ...publishedTowns.map((t) => t.name),
].join(', ');

const leistungen = publishedServices
  .map((s) => '| ' + s.h1 + ' | ' + s.teaser + ' |')
  .join('\\n');

const profileEcht = Object.entries(site.profiles)
  .filter(([, url]) => !isPlaceholder(url))
  .map(([k, url]) => '- ' + k + ': ' + url);

const profileOffen = Object.entries(site.profiles)
  .filter(([, url]) => isPlaceholder(url))
  .map(([k]) => '- [ ] ' + k);


// Langbeschreibung für die Kartenprofile (Google-Limit 750 Zeichen).
const profilText = site.profileDescription;
if (profilText.length > 750) {
  console.error('site.profileDescription hat ' + profilText.length + ' Zeichen, Google erlaubt 750.');
  process.exit(1);
}

// Dienstleistungen fürs Google-Profil: dieselben Namen wie auf der Website,
// ohne Ortszusatz. Streichen/Tapezieren gibt es hier bewusst nicht
// (docs/HANDWERKSRECHT.md) – sie sind keine eigene Leistung.
const profilLeistungen = publishedServices
  .filter((s) => !/maler|tapez/.test(s.slug))
  .map((s) => '- ' + s.h1.split(' in Berlin')[0].replace(/ lassen$/, ''))
  .join('\\n');

// Links mit Kennung. Der Kanal (utm_medium) landet über detectSource() in
// Analytics.astro im Nachfrageregister; die Kanalnamen müssen dort und in
// ALLOWED_CHANNELS (public/api/events.php) existieren.
const mitKennung = (pfad: string, source: string, medium: string, campaign?: string) =>
  site.url + pfad + '?utm_source=' + source + '&utm_medium=' + medium + (campaign ? '&utm_campaign=' + campaign : '');
const kennungsZeilen: [string, string, string][] = [
  ['Google-Profil: Website', mitKennung('/', 'google', 'profile', 'gbp'), 'profile'],
  ['Google-Profil: Link „Angebot/Termin"', mitKennung('/angebot-anfragen/', 'google', 'profile', 'gbp-anfrage'), 'profile'],
  ['Bing Places: Website', mitKennung('/', 'bing', 'profile'), 'profile'],
  ['Apple Business Connect: Website', mitKennung('/', 'apple', 'profile'), 'profile'],
  ['Gelbe Seiten', mitKennung('/', 'gelbeseiten', 'directory'), 'directory'],
  ['Das Örtliche', mitKennung('/', 'dasoertliche', 'directory'), 'directory'],
  ['11880', mitKennung('/', 'elf1880', 'directory'), 'directory'],
  ['Cylex', mitKennung('/', 'cylex', 'directory'), 'directory'],
  ['GoLocal', mitKennung('/', 'golocal', 'directory'), 'directory'],
  ['Yelp', mitKennung('/', 'yelp', 'directory'), 'directory'],
  ['KennstDuEinen', mitKennung('/', 'kennstdueinen', 'directory'), 'directory'],
  ['werkenntdenBESTEN', mitKennung('/', 'wkdb', 'directory'), 'directory'],
  ['Portal (z. B. MyHammer, Check24)', mitKennung('/', '<portal>', 'portal'), 'portal'],
  ['Partner (Hausverwaltung, Bestatter …)', site.url + '/angebot-anfragen/?leistung=wohnungsaufloesung-berlin&vorhaben=uebergabe&utm_source=<kürzel>&utm_medium=partner', 'partner'],
];
const kennungsTabelle = kennungsZeilen
  .map(([wo, url, kanal]) => '| ' + wo + ' | ' + url + ' | ' + String.fromCharCode(96) + kanal + String.fromCharCode(96) + ' |')
  .join('\\n');

const adresse = addressLine() ?? '**FEHLT — Anschrift in src/config/site.ts**';

const md = \`# Eintrags-Kit: dieselben Angaben für alle Portale

> **Diese Datei wird erzeugt.** Sie nicht von Hand ändern —
> \\\`npm run kit\\\` überschreibt sie. Quelle ist \\\`src/config/site.ts\\\`.
>
> Erzeugt am \${new Date().toLocaleDateString('de-DE')}.

Beim Anlegen eines Profils **nichts abtippen, sondern von hier kopieren.**
Eine einzige abweichende Schreibweise macht die Nennung wertlos: Sie wird
dann nicht als Bestätigung gelesen, sondern als Hinweis auf ein anderes
Unternehmen.

Warum das der zweitgrößte Hebel überhaupt ist, steht in
\\\`docs/ENTITY-UND-RANKING.md\\\`.

---

## Der Datenblock

| Feld | Wert zum Kopieren |
|---|---|
| Name (überall identisch) | \${site.name} |
| Vollständige Firmierung | \${v(site.legalName, 'legalName')} |
| Rechtsform | \${v(site.legalForm, 'legalForm')} |
| Inhaber | \${v(site.owner, 'owner')} |
| Telefon (international) | \${v(site.phone, 'phone')} |
| Telefon (Anzeigeform) | \${v(site.phoneDisplay, 'phoneDisplay')} |
| WhatsApp | \${v(site.whatsapp, 'whatsapp')} |
| E-Mail | \${v(site.email, 'email')} |
| Anschrift | \${adresse} |
| Website | \${site.url} |
| Gründungsjahr | \${v(site.foundingYear, 'foundingYear')} |

**Zur Anschrift:** \\\`hasVisitableAddress\\\` steht auf \\\`\${site.hasVisitableAddress}\\\`.
\${site.hasVisitableAddress
  ? 'Die Adresse darf öffentlich angezeigt werden.'
  : 'Der Betrieb ist ein Dienstleistungsgebiet-Unternehmen. Die Adresse wird in Google und Bing **hinterlegt, aber nicht öffentlich angezeigt**. Stattdessen wird das Einsatzgebiet gepflegt. Beide Portale müssen dieselbe Aussage ergeben wie die Website.'}

### Erreichbarkeit

\${zeiten}

\${zeitenEcht ? '' : '> Solange hier **FEHLT** steht, in keinem Portal Zeiten eintragen. Erfundene Öffnungszeiten sind die Angabe, an der Kundschaft eine Firma am schnellsten als unseriös einstuft, weil sie sich sofort überprüfen lässt.'}

### Kurzbeschreibung (bis ca. 200 Zeichen)

> \${site.shortDescription}

### Namensvarianten

\${site.alternateNames.map((n) => '- ' + n).join('\\n')}

Diese Schreibweisen **nicht** als Profilnamen verwenden. Der Profilname ist
überall \\\`\${site.name}\\\`, ohne Zusatz und ohne Suchbegriffe. Keywords im
Namen verstoßen gegen die Richtlinien von Google und kosten im Zweifel das
Profil.

### Abgrenzung zu ähnlichen Namen

Für Profilfelder, die einen längeren Text erlauben:

> \${site.disambiguation}

---

## Google-, Bing- und Apple-Profil

### Beschreibung (\${profilText.length} von 750 Zeichen)

> \${profilText}

Keine URLs, Telefonnummern, Preise oder Aktionen in dieses Feld. Google
lehnt sie ab oder sperrt das Profil.

### Dienstleistungen

Einzeln unter „Dienstleistungen" anlegen, je mit dem Kurztext aus der
Tabelle „Leistungen" unten:

\${profilLeistungen}

Streichen und Tapezieren **nicht** als Leistung oder Kategorie anlegen –
sie laufen nur über einen Fachbetrieb (docs/HANDWERKSRECHT.md).

### Links mit Kennung

In jedes Profil **diesen** Link statt der nackten Domain eintragen. Dann
erscheint jede Anfrage im Nachfrageregister mit ihrem Kanal, und es lässt
sich zählen, welches Profil Aufträge bringt. Die Suchmaschine wertet den
Link trotzdem als Verweis auf die Startseite (kanonische Adresse).

| Wo | Link | Kanal im Register |
|---|---|---|
\${kennungsTabelle}

\\\`<portal>\\\` und \\\`<kürzel>\\\` durch einen kurzen Namen aus Kleinbuchstaben
ersetzen (z. B. \\\`myhammer\\\`, \\\`hv-mitte\\\`).

---

## Einsatzgebiet

\${gebiet}

Nur Gebiete eintragen, die tatsächlich bedient werden.
\${realValue(site.areaServed.note) ? '' : '**Offen:** Das tatsächliche Einsatzgebiet ist in \\\`areaServed.note\\\` noch nicht bestätigt.'}

## Leistungen

Mit **denselben Bezeichnungen** wie auf der Website eintragen, einzeln, nicht
als Fließtext.

| Leistung | Kurztext |
|---|---|
\${leistungen}

## Bilder

| Zweck | Datei |
|---|---|
| Logo (quadratisch, 512 × 512) | \${site.url}/logo.png |
| Vorschaubild | \${site.url}/og-default.png |

Echte Fotos von Fahrzeugen und Team haben Vorrang, sobald es welche gibt.
Profile mit echten Fotos werden deutlich häufiger angeklickt. Keine
Stockfotos, keine KI-Bilder.

---

## Bewertungen einsammeln

Der kurze Weg für Rechnung, Visitenkarte und QR-Code:

**\${site.url}/bewerten/**

Die Seite ist \\\`noindex\\\` und leitet auf das Google-Bewertungsformular
weiter. Ändert sich der Google-Link, ändert sich nur
\\\`site.reviewLink\\\` — nicht das bereits gedruckte Material.

\${realValue(site.reviewLink)
  ? 'Direktlink hinterlegt: ' + realValue(site.reviewLink)
  : '**Noch nicht hinterlegt.** Im Google-Unternehmensprofil unter „Rezensionen" auf „Mehr Rezensionen erhalten" gehen. Google erzeugt dort einen Link der Form https://g.page/r/…/review, der mit einem Klick direkt ins Bewertungsfenster führt. Diesen in \\\`site.reviewLink\\\` eintragen. Bis dahin öffnet /bewerten/ nur den Karteneintrag — das kostet zwei Klicks, und jeder Klick kostet Bewertungen.'}

Keine Gutscheine, keine Rabatte, keine Gewinnspiele als Gegenleistung. Das
ist nach UWG abmahnfähig, und Google löscht solche Bewertungen.

---

## Reihenfolge der Portale

Nach Wirkung sortiert. Nach jedem angelegten Profil die URL in
\\\`src/config/site.ts\\\` unter \\\`profiles\\\` eintragen — sie wird dann
automatisch als \\\`sameAs\\\` ausgezeichnet, und der Kreis schließt sich:
Die Website nennt die Profile, die Profile nennen die Website.

Anmeldewege, Fallstricke und Kennung je Portal: \\\`docs/VERZEICHNIS-CHECKLISTE.md\\\`.

### Stufe 1 — Karten und Suche

- [ ] **Google-Unternehmensprofil** — Kategorien: *Entrümplungsservice* (Hauptkategorie)
      (primär), *Umzugsunternehmen*, *Entsorgungsunternehmen*. Die genauen
      Bezeichnungen aus der Auswahlliste des Portals übernehmen.
- [ ] **Bing Webmaster Tools** — Sitemap \${site.url}/sitemap.xml einreichen
- [ ] **Bing Places** — Import aus dem Google-Profil möglich, Angaben danach
      trotzdem gegen diese Datei prüfen
- [ ] **Apple Business Connect** — kostenlos, speist Apple Karten und Siri

### Stufe 2 — Branchenverzeichnisse

- [ ] Gelbe Seiten
- [ ] Das Örtliche
- [ ] 11880
- [ ] Cylex
- [ ] GoLocal
- [ ] OpenStreetMap
- [ ] wlw (nur B2B sinnvoll)

### Stufe 3 — Eigene Kanäle

- [ ] LinkedIn-Unternehmensseite
- [ ] Facebook-Seite
- [ ] Instagram-Profil

---

## Stand der Profile

Bereits eingetragen und als \\\`sameAs\\\` ausgezeichnet:

\${profileEcht.length ? profileEcht.join('\\n') : '- noch keines'}

Noch offen in \\\`site.profiles\\\`:

\${profileOffen.length ? profileOffen.join('\\n') : '- keines'}
\`;

// Zielpfad als Dateisystempfad, nicht als URL: Aus 'file:///C:/…' wurde
// nach dem Abschneiden von 'file://' unter Windows '/C:/…' und daraus
// 'C:\\C:\\…' (TOOL-2026-01). JSON.stringify maskiert die Backslashes.
writeFileSync(${JSON.stringify(join(root, 'docs', 'EINTRAGS-KIT.md'))}, md, 'utf8');

console.log('erzeugt: docs/EINTRAGS-KIT.md');
if (fehlend.length) {
  console.log('');
  console.log('Fehlstellen, die im Kit sichtbar markiert sind (' + fehlend.length + '):');
  for (const f of [...new Set(fehlend)]) console.log('  ' + f);
  console.log('');
  console.log('Diese Felder in keinem Portal raten. Siehe CONTENT-TODO.md.');
}
`,
  'utf8',
);

const result = spawnSync(process.execPath, ['--experimental-strip-types', '--no-warnings', tmpFile], {
  stdio: 'inherit',
  cwd: root,
});

rmSync(tmpFile, { force: true });
process.exit(result.status ?? 1);

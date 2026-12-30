/**
 * AGENTENZUGANG (E-017)
 * =====================
 * Gemeinsame Quelle für den MCP-Server (public/api/mcp.php) und seine
 * Server Card (/.well-known/mcp/server-card.json). Der PHP-Endpunkt kann
 * TypeScript nicht importieren; er liest die beim Build erzeugte Datei
 * /api/mcp-daten.json. Werkzeuge und Inhalte stehen deshalb nur hier.
 *
 * Nur bereits veröffentlichte Angaben und nur lesend: keine Preise, keine
 * Termine, keine PLZ-Zusage, keine Entgegennahme von Kontaktdaten.
 * Anfragen laufen weiter ausschließlich über das Formular.
 */
import { site, realValue, addressLine, absoluteUrl } from '../config/site.ts';
import { publishedServices } from '../data/services.ts';
import { publishedCategories } from '../data/categories.ts';
import { publishedDistricts } from '../data/districts.ts';
import { publishedTowns } from '../data/towns.ts';

/** Bei geänderten Werkzeugen oder Feldern erhöhen (SemVer). */
export const mcpVersion = '1.0.0';
export const mcpEndpoint = absoluteUrl('/api/mcp.php');
/** Neueste zuerst; mcp.php antwortet auf unbekannte Versionen mit der ersten. */
export const mcpProtocolVersions = ['2025-11-25', '2025-06-18'];
export const mcpCapabilities = { tools: { listChanged: false } };

/** Name im umgekehrten Domainformat, wie ihn die Server Card verlangt. */
export const mcpServerInfo = {
  name: 'de.schnellhelfer24/website',
  title: site.name,
  version: mcpVersion,
  description: 'Leistungen, Einsatzgebiet und Kontaktwege von Schnellhelfer24 in Berlin. Nur lesend.',
  websiteUrl: absoluteUrl('/'),
};

const requestUrl = (slug: string) => absoluteUrl(`/angebot-anfragen/?leistung=${slug}`);
const readOnly = { readOnlyHint: true, destructiveHint: false, idempotentHint: true, openWorldHint: false };
const emptyInput = { type: 'object', properties: {}, additionalProperties: false };

export const mcpTools = [
  {
    name: 'unternehmen_info',
    title: 'Unternehmen und Kontakt',
    description:
      'Liefert Firmierung, Kontaktwege, Anschrift, Einsatzgebiet und den Link zum Anfrageformular von Schnellhelfer24. Enthält keine Preise und keine freien Termine.',
    inputSchema: emptyInput,
    annotations: readOnly,
  },
  {
    name: 'leistungen_auflisten',
    title: 'Leistungen auflisten',
    description:
      'Listet alle angebotenen Leistungen mit Kennung, Kurzbeschreibung und Link. Die Kennung ist die Eingabe für leistung_details.',
    inputSchema: emptyInput,
    annotations: readOnly,
  },
  {
    name: 'leistung_details',
    title: 'Leistung im Detail',
    description:
      'Beschreibt eine Leistung: was enthalten ist, was nicht, wovon der Preis abhängt, häufige Fragen und der Link zum vorausgewählten Anfrageformular.',
    inputSchema: {
      type: 'object',
      properties: {
        leistung: {
          type: 'string',
          enum: publishedServices.map((s) => s.slug),
          description: 'Kennung der Leistung aus leistungen_auflisten',
        },
      },
      required: ['leistung'],
      additionalProperties: false,
    },
    annotations: readOnly,
  },
];

/** Alles, was mcp.php zum Antworten braucht. */
export function mcpData() {
  return {
    ursprung: site.url,
    protokollversionen: mcpProtocolVersions,
    capabilities: mcpCapabilities,
    serverInfo: mcpServerInfo,
    instructions:
      'Auskunft über Schnellhelfer24, einen Dienstleistungsbetrieb in Berlin. Preise und Termine gibt es nur nach persönlicher Abstimmung; bitte keine schätzen. Eine Anfrage stellt die Kundschaft selbst über das verlinkte Formular, per Telefon, WhatsApp oder E-Mail.',
    tools: mcpTools,
    unternehmen: {
      name: site.name,
      firmierung: realValue(site.legalName),
      beschreibung: site.shortDescription,
      abgrenzung: site.disambiguation,
      telefon: realValue(site.phone),
      whatsapp: realValue(site.whatsapp),
      email: realValue(site.email),
      anschrift: addressLine(),
      einsatzgebiet: {
        berlin: publishedDistricts.map((d) => d.name),
        umland: publishedTowns.map((t) => t.name),
        hinweis: `Aufgeführt sind Orte mit eigener Seite, weitere Orte gehören ebenfalls dazu. ${realValue(site.areaServed.note) ?? ''}`.trim(),
      },
      anfrageformular: absoluteUrl('/angebot-anfragen/'),
      ueberUns: absoluteUrl('/ueber-uns/'),
      kontakt: absoluteUrl('/kontakt/'),
      impressum: absoluteUrl('/impressum/'),
      datenschutz: absoluteUrl('/datenschutz/'),
    },
    leistungen: publishedServices.map((s) => ({
      kennung: s.slug,
      name: s.navLabel,
      bereich: publishedCategories.find((c) => c.services.includes(s.slug))?.title,
      kurz: s.teaser,
      url: absoluteUrl(`/leistungen/${s.slug}/`),
      details: {
        beschreibung: s.answer,
        enthalten: s.includes,
        nichtEnthalten: s.notIncluded ?? [],
        preisfaktoren: s.priceFactors.map((f) => ({ faktor: f.name, wirkung: f.effect })),
        haeufigeFragen: s.faq.map((f) => ({ frage: f.q, antwort: f.a })),
        anfrage: requestUrl(s.slug),
      },
    })),
  };
}

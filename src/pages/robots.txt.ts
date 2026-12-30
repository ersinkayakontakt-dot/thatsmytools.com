import type { APIRoute } from 'astro';
import { site } from '../config/site';

/**
 * robots.txt
 *
 * Zu den KI-Crawlern (ausführlich in docs/KI-CRAWLER.md):
 *
 *  OAI-SearchBot  Sorgt dafür, dass die Website in ChatGPT Search
 *                 gefunden und als Quelle genannt werden kann.
 *                 -> ERLAUBT, weil genau das gewünscht ist.
 *
 *  ChatGPT-User   Ruft eine Seite ab, wenn eine Nutzerin oder ein Nutzer
 *                 im Gespräch danach fragt. Das ist ein Besuch im
 *                 Auftrag eines Menschen.
 *                 -> ERLAUBT.
 *
 *  GPTBot         Sammelt Daten für das Training von Modellen. Das ist
 *                 etwas völlig anderes als Auffindbarkeit und bringt
 *                 keinen unmittelbaren Nutzen für die Sichtbarkeit.
 *                 -> GESPERRT, bis der Betreiber ausdrücklich anders
 *                    entscheidet. Diese Entscheidung wird bewusst nicht
 *                    stillschweigend getroffen.
 *
 * Dieselbe Unterscheidung gilt sinngemäß für andere Anbieter:
 * Suchbots erlaubt, Trainingsbots gesperrt, solange nichts anderes
 * entschieden wurde.
 *
 * Content-Signal sagt dasselbe über die Verwendung der Inhalte: für die
 * Suche ja, für Modelltraining nein. Eine eigene Botgruppe erbt nichts von
 * der Stern-Gruppe, deshalb steht die Zeile in jeder erlaubten Gruppe.
 */
export const GET: APIRoute = () => {
  const contentSignal = 'Content-Signal: search=yes, ai-train=no';
  const privateRules = 'Disallow: /api/\nDisallow: /anfrage-erhalten/\nDisallow: /*?fehler=\nDisallow: /*?grund=';
  const body = `# robots.txt für ${site.domain}

# ------------------------------------------------------------------
# Klassische Suchmaschinen
# ------------------------------------------------------------------
User-agent: *
${contentSignal}
Allow: /

# Endpunkte und Laufzeitdaten gehören nicht in den Index
Disallow: /api/
Disallow: /anfrage-erhalten/

# Keine indexierbaren Such- oder Filterseiten, keine Parameter-URLs
Disallow: /*?fehler=
Disallow: /*?grund=

# ------------------------------------------------------------------
# KI-Suche und Antwortsysteme
# ------------------------------------------------------------------

# ChatGPT Search: soll die Seite finden und als Quelle nennen können
User-agent: OAI-SearchBot
${contentSignal}
Allow: /
${privateRules}

# Abruf im Auftrag eines Menschen im Gespräch
User-agent: ChatGPT-User
${contentSignal}
Allow: /
${privateRules}

# Perplexity
User-agent: PerplexityBot
${contentSignal}
Allow: /
${privateRules}

# Claude: Suchindex und Abruf im Auftrag eines Menschen
User-agent: Claude-SearchBot
${contentSignal}
Allow: /
${privateRules}

User-agent: Claude-User
${contentSignal}
Allow: /
${privateRules}

# DuckDuckGo-Antworten
User-agent: DuckAssistBot
${contentSignal}
Allow: /
${privateRules}

# Apple-Suche / Siri
User-agent: Applebot
${contentSignal}
Allow: /
${privateRules}

# Nutzung zum Training von Apples Modellen bleibt ausgeschlossen
User-agent: Applebot-Extended
Disallow: /

# ------------------------------------------------------------------
# Trainingsdaten-Sammler
# ------------------------------------------------------------------
# Bewusst gesperrt. Diese Bots verbessern die Auffindbarkeit nicht.
# Wenn die Inhalte für das Training freigegeben werden sollen, ist das
# eine eigene Entscheidung des Betreibers, siehe docs/KI-CRAWLER.md.

User-agent: GPTBot
Disallow: /

User-agent: ClaudeBot
Disallow: /

User-agent: CCBot
Disallow: /

User-agent: Google-Extended
Disallow: /

User-agent: meta-externalagent
Disallow: /

User-agent: Bytespider
Disallow: /

# ------------------------------------------------------------------
# Sitemap
# ------------------------------------------------------------------
Sitemap: ${site.url}/sitemap.xml
`;

  return new Response(body, {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
      'Cache-Control': 'public, max-age=3600',
    },
  });
};

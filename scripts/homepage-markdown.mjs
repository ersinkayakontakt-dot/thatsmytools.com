/**
 * MARKDOWN-FASSUNG DER STARTSEITE (E-017)
 * =======================================
 * Schreibt nach dem Build dist/index.md aus dist/index.html. Umgewandelt
 * wird die fertige Seite, damit kein Text doppelt gepflegt wird.
 *
 * Ausgeliefert wird die Datei über public/.htaccess (§ 3), wenn ein Client
 * auf der Startseite `Accept: text/markdown` sendet.
 */
import { readFileSync, writeFileSync } from 'node:fs';
import TurndownService from 'turndown';

/** @param {string} html @param {string} siteUrl */
export function homepageMarkdown(html, siteUrl) {
  const service = new TurndownService({ headingStyle: 'atx', bulletListMarker: '-', emDelimiter: '*' });

  // Bedienelemente, Beispielbilder und reine Zierzeichen tragen keinen Inhalt.
  service.remove(['script', 'style', 'select', 'button', 'label', 'figure']);
  service.addRule('decorative', {
    filter: (node) => node.nodeName === 'svg' || node.getAttribute('aria-hidden') === 'true',
    replacement: () => '',
  });
  // Fragen im FAQ-Bereich stehen in <summary> und sind dort die Überschrift.
  service.addRule('question', {
    filter: 'summary',
    replacement: (content) => `\n\n**${content.trim()}**\n\n`,
  });
  // Umbrüche in Überschriften sind Gestaltung, keine Absätze.
  service.addRule('lineBreak', { filter: 'br', replacement: () => ' ' });
  // Links können ganze Karten umschließen; ihr Text muss einzeilig bleiben.
  service.addRule('link', {
    filter: (node) => node.nodeName === 'A' && Boolean(node.getAttribute('href')),
    replacement: (content, node) => {
      const text = content.replace(/\s+/g, ' ').trim();
      const href = /** @type {Element} */ (node).getAttribute('href') ?? '';
      return text ? `[${text}](${new URL(href, siteUrl).href})` : '';
    },
  });

  /** @param {RegExp} pattern */
  const part = (pattern) => {
    const match = html.match(pattern);
    if (!match) throw new Error(`Startseite: Abschnitt ${pattern} nicht gefunden.`);
    // Direkt aneinanderstehende Elemente trennt auf der Seite nur das Layout.
    return service
      .turndown(match[0].replace(/<\/(strong|span|a)><(strong|span|a)\b/g, '</$1> <$2'))
      .replace(/[ \t]+$/gm, '')
      .replace(/\n{3,}/g, '\n\n')
      .trim();
  };
  const main = part(/<main[\s\S]*<\/main>/);
  const footer = part(/<footer[\s\S]*<\/footer>/);

  return `${main}\n\n---\n\n${footer}\n\n---\n\nÜbersicht aller Seiten: [llms.txt](${new URL('/llms.txt', siteUrl).href})\n`;
}

/** @returns {import('astro').AstroIntegration} */
export default function homepageMarkdownIntegration() {
  let siteUrl = '';
  return {
    name: 'startseite-markdown',
    hooks: {
      'astro:config:done': ({ config }) => {
        if (!config.site) throw new Error('astro.config.mjs: site fehlt.');
        siteUrl = config.site;
      },
      'astro:build:done': ({ dir }) => {
        const html = readFileSync(new URL('index.html', dir), 'utf8');
        writeFileSync(new URL('index.md', dir), homepageMarkdown(html, siteUrl));
      },
    },
  };
}

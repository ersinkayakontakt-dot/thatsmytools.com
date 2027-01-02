#!/usr/bin/env node
/**
 * SELBSTTEST: HERKUNFT OHNE SPEICHERUNG IM BROWSER (E-025)
 * Aufruf: npm run audit:herkunft:selftest
 *
 * Echter PHP-Server, erfundene Daten in einem Wegwerfordner. Prüft den
 * Einstieg mit Kanal, die Zuordnung zum Klick, Do Not Track, Suchroboter,
 * verworfene Felder und das Löschen nach 90 Tagen.
 */
import assert from 'node:assert/strict';
import { spawn, spawnSync } from 'node:child_process';
import { cpSync, existsSync, mkdirSync, mkdtempSync, readFileSync, readdirSync, rmSync, utimesSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const tmp = mkdtempSync(join(tmpdir(), 'sh24-herkunft-'));
const store = join(tmp, 'sh24-daten');
const port = 20000 + Math.floor(Math.random() * 20000);
const origin = `http://127.0.0.1:${port}`;
mkdirSync(join(store, 'events'), { recursive: true });
cpSync(join(root, 'public/api'), join(tmp, 'web/api'), { recursive: true });
writeFileSync(join(tmp, 'sh24-config.php'), `<?php\nreturn ['storageDir' => '${store}', 'eventsEnabled' => true, 'siteUrl' => '${origin}'];\n`);
const alt = join(store, 'events/2000-01-01.jsonl');
writeFileSync(alt, '{}\n');
utimesSync(alt, new Date(0), new Date(0));

const php = spawn('php', ['-S', `127.0.0.1:${port}`, '-t', join(tmp, 'web')], { stdio: 'ignore' });
const send = (events, headers = {}) =>
  fetch(`${origin}/api/events.php`, { method: 'POST', headers: { Origin: origin, 'User-Agent': 'Mozilla/5.0 (iPhone)', ...headers }, body: JSON.stringify({ events }) });
const rows = () => {
  const f = readdirSync(join(store, 'events')).find((n) => n !== '2000-01-01.jsonl');
  return f ? readFileSync(join(store, 'events', f), 'utf8').trim().split('\n').map((l) => JSON.parse(l)) : [];
};
const kanal = () =>
  spawnSync('php', ['-r', `$_SERVER['REMOTE_ADDR']='127.0.0.1'; require '${join(root, 'public/api/lib/herkunft.php')}'; echo sh24_kanal_von_heute('${store}');`], { encoding: 'utf8' }).stdout;

let ok = 0;
const pruefe = (name, fn) => { fn(); ok++; console.log('  in Ordnung  ' + name); };
try {
  for (let i = 0; i < 40; i++) { try { await fetch(origin + '/'); break; } catch { await new Promise((r) => setTimeout(r, 50)); } }
  pruefe('Ohne Einstieg kein Kanal', () => assert.equal(kanal(), ''));

  await send([{ event: 'visit_start', page: '/', source: { channel: 'organic' } }], { DNT: '1' });
  pruefe('Do Not Track speichert nichts', () => assert.equal(rows().length, 0));
  await send([{ event: 'visit_start', page: '/', source: { channel: 'organic' } }], { 'User-Agent': 'Googlebot/2.1' });
  pruefe('Suchroboter zählen nicht als Besuch', () => assert.equal(rows().length, 0));

  await send([{ event: 'visit_start', page: '/', source: { channel: 'direct' } }]);
  pruefe('Direktaufruf erkannt', () => assert.equal(kanal(), 'direct'));
  await send([{ event: 'visit_start', page: '/?mail=erfunden@example.test', source: { channel: 'profile' } }]);
  await send([{ event: 'phone_click', page: '/kontakt/', detail: { location: 'hero', telefon: '0309999999' }, source: { channel: 'intern' } }]);
  pruefe('Echter Kanal schlägt Direktaufruf', () => assert.equal(kanal(), 'profile'));
  pruefe('Klick und Einstieg tragen dasselbe Tageskürzel', () => assert.equal(new Set(rows().map((r) => r.visitor)).size, 1));
  pruefe('Keine IP, Parameter oder Rufnummer gespeichert', () => assert.doesNotMatch(JSON.stringify(rows()), /127\.0\.0\.1|example\.test|0309999999|iPhone/));
  pruefe('Geräteart aus der Kennung', () => assert.equal(rows()[0].device, 'mobile'));
  pruefe('Alte Tagesdatei gelöscht', () => assert.equal(existsSync(alt), false));
  console.log(`${ok} Herkunftsfälle bestanden.`);
} finally {
  php.kill();
  rmSync(tmp, { recursive: true, force: true });
}

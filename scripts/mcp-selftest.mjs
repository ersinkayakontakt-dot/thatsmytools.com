/**
 * Selbstprüfung des MCP-Servers (E-017): echtes public/api/mcp.php in einem
 * lokalen PHP-Server, Daten aus src/lib/agentInfo.ts, kein externer Aufruf.
 * Aufruf: npm run audit:mcp:selftest
 */
import { spawn, spawnSync } from 'node:child_process';
import { copyFileSync, mkdtempSync, renameSync, rmSync, writeFileSync } from 'node:fs';
import { createServer } from 'node:net';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';
import assert from 'node:assert/strict';
import { mcpData, mcpProtocolVersions } from '../src/lib/agentInfo.ts';

const php = [
  'php',
  join(process.env.LOCALAPPDATA || '', 'Microsoft/WinGet/Packages/PHP.PHP.8.3_Microsoft.Winget.Source_8wekyb3d8bbwe/php.exe'),
].find((p) => spawnSync(p, ['-r', 'echo 1;']).status === 0);
assert.ok(php, 'PHP 8 wird benötigt');

const data = mcpData();
const web = mkdtempSync(join(tmpdir(), 'sh24-mcp-'));
const dataFile = join(web, 'mcp-daten.json');
copyFileSync(resolve(import.meta.dirname, '../public/api/mcp.php'), join(web, 'mcp.php'));
writeFileSync(dataFile, JSON.stringify(data));

const probe = createServer();
await new Promise((r) => probe.listen(0, '127.0.0.1', () => r(undefined)));
const { port } = /** @type {import('node:net').AddressInfo} */ (probe.address());
await new Promise((r) => probe.close(r));
const url = `http://127.0.0.1:${port}/mcp.php`;
const server = spawn(php, ['-S', `127.0.0.1:${port}`, '-t', web], { stdio: 'ignore' });

/** @param {unknown} body @param {Record<string, string>} [headers] */
const post = (body, headers = {}) =>
  fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Accept: 'application/json, text/event-stream', ...headers },
    body: typeof body === 'string' ? body : JSON.stringify(body),
  });
/** @param {string} method @param {object} [params] */
const rpc = async (method, params) => {
  const res = await post({ jsonrpc: '2.0', id: 7, method, params });
  const json = await res.json();
  assert.equal(json.id, 7);
  return json;
};
/** @param {string} name @param {object} [args] */
const call = async (name, args) => (await rpc('tools/call', { name, arguments: args })).result;

/** @type {[string, () => Promise<void>][]} */
const cases = [
  ['initialize bestätigt eine unterstützte Version', async () => {
    for (const protocolVersion of mcpProtocolVersions) {
      const { result } = await rpc('initialize', { protocolVersion, capabilities: {}, clientInfo: { name: 't', version: '1' } });
      assert.equal(result.protocolVersion, protocolVersion);
      assert.deepEqual(result.serverInfo, data.serverInfo);
      assert.deepEqual(result.capabilities, data.capabilities);
    }
  }],
  ['initialize bietet bei unbekannter Version die neueste an', async () => {
    const { result } = await rpc('initialize', { protocolVersion: '1999-01-01' });
    assert.equal(result.protocolVersion, mcpProtocolVersions[0]);
  }],
  ['tools/list liefert die Definitionen unverändert', async () => {
    assert.deepEqual((await rpc('tools/list')).result.tools, data.tools);
  }],
  ['Jedes gelistete Werkzeug antwortet', async () => {
    for (const tool of data.tools) {
      const result = await call(tool.name, tool.name === 'leistung_details' ? { leistung: data.leistungen[0].kennung } : {});
      assert.ok(!result.isError, tool.name);
      assert.deepEqual(JSON.parse(result.content[0].text), result.structuredContent);
    }
  }],
  ['Alle Leistungen sind einzeln abrufbar', async () => {
    const { leistungen } = (await call('leistungen_auflisten')).structuredContent;
    assert.equal(leistungen.length, data.leistungen.length);
    for (const { kennung } of leistungen) {
      const details = (await call('leistung_details', { leistung: kennung })).structuredContent;
      assert.equal(details.kennung, kennung);
      assert.ok(details.beschreibung && details.anfrage.endsWith(`?leistung=${kennung}`));
    }
  }],
  ['Unbekannte Leistung und falscher Typ sind ein Werkzeugfehler', async () => {
    for (const args of [{ leistung: 'gibt-es-nicht' }, { leistung: ['umzug-berlin'] }, {}]) {
      assert.equal((await call('leistung_details', args)).isError, true);
    }
  }],
  ['Unbekanntes Werkzeug und unbekannte Methode', async () => {
    assert.equal((await rpc('tools/call', { name: 'loeschen' })).error.code, -32602);
    assert.equal((await rpc('resources/list')).error.code, -32601);
  }],
  ['ping liefert ein leeres Objekt', async () => {
    assert.equal(JSON.stringify((await rpc('ping')).result), '{}');
  }],
  ['Benachrichtigung wird ohne Inhalt quittiert', async () => {
    const res = await post({ jsonrpc: '2.0', method: 'notifications/initialized' });
    assert.equal(res.status, 202);
    assert.equal(await res.text(), '');
  }],
  ['Fremder Origin 403, eigener und fehlender Origin erlaubt', async () => {
    const ping = { jsonrpc: '2.0', id: 1, method: 'ping' };
    assert.equal((await post(ping, { Origin: 'https://example.test' })).status, 403);
    assert.equal((await post(ping, { Origin: 'null' })).status, 403);
    assert.equal((await post(ping, { Origin: data.ursprung })).status, 200);
    assert.equal((await post(ping)).status, 200);
  }],
  ['GET und DELETE 405', async () => {
    for (const method of ['GET', 'DELETE']) assert.equal((await fetch(url, { method })).status, 405);
  }],
  ['Ungültige Nachrichten 400, zu große 413', async () => {
    assert.equal((await (await post('{kaputt')).json()).error.code, -32700);
    for (const body of ['[]', '"x"', '{}', { jsonrpc: '2.0', id: null, method: 'ping' }, { jsonrpc: '2.0', id: 1, method: 'ping', params: 'x' }]) {
      assert.equal((await post(body)).status, 400, JSON.stringify(body));
    }
    assert.equal((await post({ jsonrpc: '2.0', id: 1, method: 'ping', params: { x: 'x'.repeat(20000) } })).status, 413);
  }],
  ['Nicht unterstützte Protokollversion im Kopf 400', async () => {
    const ping = { jsonrpc: '2.0', id: 1, method: 'ping' };
    assert.equal((await post(ping, { 'MCP-Protocol-Version': '1999-01-01' })).status, 400);
    assert.equal((await post(ping, { 'MCP-Protocol-Version': mcpProtocolVersions[0] })).status, 200);
  }],
  ['Fehlende Daten ergeben 500 ohne Serverpfad', async () => {
    renameSync(dataFile, dataFile + '.weg');
    const res = await post({ jsonrpc: '2.0', id: 1, method: 'ping' });
    const text = await res.text();
    renameSync(dataFile + '.weg', dataFile);
    assert.equal(res.status, 500);
    assert.ok(!text.includes(web), text);
  }],
];

try {
  for (let i = 0; i < 50; i++) {
    try {
      await fetch(url);
      break;
    } catch {
      await new Promise((r) => setTimeout(r, 100));
    }
  }
  for (const [name, run] of cases) {
    await run();
    console.log(`  in Ordnung  ${name}`);
  }
  console.log(`\n${cases.length} MCP-Fälle bestanden.`);
} finally {
  const stopped = new Promise((r) => server.once('exit', r));
  server.kill();
  await stopped;
  rmSync(web, { recursive: true, force: true });
}

<?php
/**
 * SCHNELLHELFER24 – MCP-SERVER (E-017)
 * ====================================
 *
 * Öffentlicher, rein lesender Endpunkt für KI-Agenten nach dem Model
 * Context Protocol (Transport „Streamable HTTP“, zustandslos: eine
 * JSON-RPC-Nachricht je POST, eine JSON-Antwort, keine Sitzung).
 *
 * Werkzeuge und Inhalte kommen vollständig aus mcp-daten.json. Die Datei
 * entsteht beim Build aus src/lib/agentInfo.ts; hier steht kein Inhalt.
 *
 * Der Endpunkt speichert und protokolliert nichts, liest keine
 * Konfiguration und nimmt keine Kontaktdaten entgegen.
 *
 * VORAUSSETZUNG: PHP 8.0 oder neuer.
 */

declare(strict_types=1);

const MCP_MAX_BYTES = 16384;

// Jede der folgenden Funktionen antwortet und beendet das Skript (exit).

/** @param array<string, mixed>|null $body */
function mcp_send(int $status, ?array $body = null): void
{
    http_response_code($status);
    header('Cache-Control: no-store');
    if ($body !== null) {
        header('Content-Type: application/json; charset=utf-8');
        echo json_encode($body, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES | JSON_THROW_ON_ERROR);
    }
    exit;
}

function mcp_error(int $status, mixed $id, int $code, string $message): void
{
    mcp_send($status, ['jsonrpc' => '2.0', 'id' => $id, 'error' => ['code' => $code, 'message' => $message]]);
}

/** @param array<string, mixed> $result */
function mcp_result(mixed $id, array $result): void
{
    mcp_send(200, ['jsonrpc' => '2.0', 'id' => $id, 'result' => $result]);
}

/** @param array<string, mixed> $data */
function mcp_tool_result(mixed $id, array $data): void
{
    $text = json_encode($data, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES | JSON_THROW_ON_ERROR);
    mcp_result($id, ['content' => [['type' => 'text', 'text' => $text]], 'structuredContent' => $data]);
}

$raw = @file_get_contents(__DIR__ . '/mcp-daten.json');
$data = is_string($raw) ? json_decode($raw, true) : null;
if (!is_array($data)) {
    mcp_error(500, null, -32603, 'Server data unavailable');
}

// Fremde Websites sollen den Endpunkt nicht über den Browser ihrer
// Besucher ansprechen. MCP-Clients senden in der Regel keinen Origin.
$origin = $_SERVER['HTTP_ORIGIN'] ?? '';
if ($origin !== '' && $origin !== $data['ursprung']) {
    mcp_error(403, null, -32600, 'Origin not allowed');
}

if (($_SERVER['REQUEST_METHOD'] ?? '') !== 'POST') {
    header('Allow: POST');
    mcp_error(405, null, -32600, 'Use POST with a JSON-RPC message');
}

$version = $_SERVER['HTTP_MCP_PROTOCOL_VERSION'] ?? '';
if ($version !== '' && !in_array($version, $data['protokollversionen'], true)) {
    mcp_error(400, null, -32600, 'Unsupported protocol version. Supported: ' . implode(', ', $data['protokollversionen']));
}

$body = (string) file_get_contents('php://input', false, null, 0, MCP_MAX_BYTES + 1);
if (strlen($body) > MCP_MAX_BYTES) {
    mcp_error(413, null, -32600, 'Request too large');
}

$message = json_decode($body, true, 32);
if (json_last_error() !== JSON_ERROR_NONE) {
    mcp_error(400, null, -32700, 'Parse error');
}
if (!is_array($message) || ($message['jsonrpc'] ?? null) !== '2.0') {
    mcp_error(400, null, -32600, 'Invalid request');
}

// Benachrichtigungen (ohne id) und Antworten (ohne method) nur quittieren.
if (!array_key_exists('id', $message) || !array_key_exists('method', $message)) {
    mcp_send(202);
}

$id = $message['id'];
$method = $message['method'];
$params = $message['params'] ?? [];
if (!(is_string($id) || is_int($id)) || !is_string($method) || !is_array($params)) {
    mcp_error(400, null, -32600, 'Invalid request');
}

switch ($method) {
    case 'initialize':
        $requested = $params['protocolVersion'] ?? null;
        mcp_result($id, [
            'protocolVersion' => in_array($requested, $data['protokollversionen'], true)
                ? $requested
                : $data['protokollversionen'][0],
            'capabilities' => $data['capabilities'],
            'serverInfo' => $data['serverInfo'],
            'instructions' => $data['instructions'],
        ]);

    case 'ping':
        mcp_send(200, ['jsonrpc' => '2.0', 'id' => $id, 'result' => new stdClass()]);

    case 'tools/list':
        // Als Objekt gelesen: `"properties": {}` würde als PHP-Array zu `[]`.
        mcp_result($id, ['tools' => json_decode($raw)->tools]);

    case 'tools/call':
        $arguments = $params['arguments'] ?? [];
        switch ($params['name'] ?? null) {
            case 'unternehmen_info':
                mcp_tool_result($id, $data['unternehmen']);

            case 'leistungen_auflisten':
                mcp_tool_result($id, ['leistungen' => array_map(
                    static fn (array $s): array => array_diff_key($s, ['details' => true]),
                    $data['leistungen'],
                )]);

            case 'leistung_details':
                $slug = is_array($arguments) ? ($arguments['leistung'] ?? null) : null;
                foreach ($data['leistungen'] as $service) {
                    if ($service['kennung'] === $slug) {
                        $details = $service['details'];
                        unset($service['details']);
                        mcp_tool_result($id, $service + $details);
                    }
                }
                mcp_result($id, [
                    'content' => [[
                        'type' => 'text',
                        'text' => 'Unbekannte Leistung. Gültige Kennungen liefert leistungen_auflisten.',
                    ]],
                    'isError' => true,
                ]);
        }
        mcp_error(200, $id, -32602, 'Unknown tool');
}

mcp_error(200, $id, -32601, 'Method not found');

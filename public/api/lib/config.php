<?php
/**
 * Lokale Konfiguration finden (OPS-2026-01).
 *
 * Ein Push auf `hostinger-live` hat am 28.09.2026 `api/config.local.php`
 * gelöscht, weil Hostingers Git-Abgleich alles Unversionierte in
 * public_html entfernt. Deshalb wird zuerst eine Ebene OBERHALB des
 * Webverzeichnisses gesucht – dort kann kein Deployment die Datei treffen:
 *
 *   /home/<benutzer>/domains/schnellhelfer24.de/sh24-config.php   (bevorzugt)
 *   /home/<benutzer>/domains/schnellhelfer24.de/public_html/api/config.local.php
 *
 * Die erste gefundene Datei gilt allein; sie werden NICHT zusammengeführt.
 * Sonst könnte eine vergessene alte Datei neben der API unbemerkt Werte
 * der neuen überschreiben oder ergänzen.
 *
 * Ein Tippfehler in der Datei darf das Formular nicht lahmlegen (OPS-2026-04):
 * Am 30.12.2026 hat ein Komma zu viel jede Anfrage mit HTTP 500 beendet.
 * Eine fehlerhafte Datei gilt als leer, der Fehler wird gemeldet.
 */

declare(strict_types=1);

/** @return list<string> Kandidaten in Suchreihenfolge. */
function sh24_config_candidates(string $apiDir): array
{
    return [
        dirname($apiDir, 2) . '/sh24-config.php',
        $apiDir . '/config.local.php',
    ];
}

/**
 * Liest die Datei, ohne dass ein Schreibfehler die Seite abbrechen lässt.
 *
 * Die Fehlermeldung von PHP wird bewusst nie weitergereicht: Sie zitiert die
 * Stelle, an der es hakt, und das kann das Passwort sein.
 *
 * @return array{0: array<string, mixed>, 1: string} Werte und Fehlertext ('' = in Ordnung)
 */
function sh24_read_config(string $path): array
{
    // Zwei Kommas hintereinander sind der eine übliche Schreibfehler, den PHP
    // nicht abfangen lässt. Deshalb vor dem Einbinden danach suchen.
    $vorher = '';
    foreach (PhpToken::tokenize((string) @file_get_contents($path)) as $token) {
        if ($token->is([T_WHITESPACE, T_COMMENT, T_DOC_COMMENT])) {
            continue;
        }
        if ($token->text === ',' && in_array($vorher, [',', '['], true)) {
            return [[], 'Komma zu viel in Zeile ' . $token->line];
        }
        $vorher = $token->text;
    }

    // Ausgabe verwerfen: Ohne "<?php" am Anfang gäbe PHP die Datei samt
    // Passwort als Text an den Browser weiter.
    ob_start();
    try {
        $local = require $path;
    } catch (Throwable $e) {
        return [[], 'Schreibfehler in oder kurz vor Zeile ' . $e->getLine()];
    } finally {
        ob_end_clean();
    }
    return is_array($local) ? [$local, ''] : [[], 'Datei liefert keine Einstellungen, Anfang "<?php" und "return [" pruefen'];
}

/**
 * @return array{0: array<string, mixed>, 1: string, 2: string}
 *   Werte, gefundener Pfad ('' = keiner) und Fehlertext ('' = in Ordnung).
 */
function sh24_load_local_config(string $apiDir): array
{
    $local  = [];
    $found  = '';
    $fehler = '';
    foreach (sh24_config_candidates($apiDir) as $path) {
        // @: außerhalb von open_basedir meldet is_file eine Warnung und liefert false.
        if (@is_file($path)) {
            [$local, $fehler] = sh24_read_config($path);
            $found = $path;
            break;
        }
    }

    // Ohne diese Angabe lägen Anfragen in api/_storage, und das leert das
    // nächste Deployment. Der sichere Ordner gilt deshalb auch dann, wenn die
    // Datei fehlt, fehlerhaft ist oder die Zeile verloren ging.
    $sicher = dirname($apiDir, 2) . '/sh24-daten';
    if (!isset($local['storageDir']) && @is_dir($sicher)) {
        $local['storageDir'] = $sicher;
    }
    return [$local, $found, $fehler];
}

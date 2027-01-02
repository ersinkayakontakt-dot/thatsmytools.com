<?php
/**
 * HERKUNFT EINER ANFRAGE OHNE SPEICHERUNG IM BROWSER (E-025)
 *
 * Beim Einstieg meldet die Seite einmal `visit_start` mit dem Kanal. Spätere
 * Klicks und die Anfrage selbst werden hier auf dem Server über das
 * Tageskürzel zugeordnet. Im Gerät wird dafür nichts abgelegt.
 *
 * Grenze: Teilen sich mehrere Menschen am selben Tag eine IP-Adresse, kann
 * die Zuordnung falsch sein. Für Kanalanteile genügt das, für Aussagen über
 * einzelne Personen ist es weder gedacht noch geeignet.
 */

declare(strict_types=1);

/** Geheimnis des heutigen Tages; ältere werden gelöscht. '' = nicht verfügbar. */
function sh24_daily_secret(string $storage, bool $create = true): string
{
    $dir  = $storage . '/salt';
    $file = $dir . '/' . gmdate('Y-m-d') . '.key';
    if (is_file($file)) {
        $secret = @file_get_contents($file);
        if (is_string($secret) && $secret !== '') {
            return $secret;
        }
    }
    if (!$create || (!is_dir($dir) && !@mkdir($dir, 0700, true) && !is_dir($dir))) {
        return '';
    }
    $secret = bin2hex(random_bytes(32));
    @file_put_contents($file, $secret, LOCK_EX);
    @chmod($file, 0600);
    foreach (glob($dir . '/*.key') ?: [] as $old) {
        if ($old !== $file) {
            @unlink($old);
        }
    }
    return $secret;
}

/** Tageskürzel. Ohne Geheimnis keines – lieber keine Zuordnung als eine gespeicherte IP. */
function sh24_visitor_hash(string $secret): string
{
    return $secret === '' ? '' : substr(hash('sha256', ($_SERVER['REMOTE_ADDR'] ?? '') . '|' . $secret), 0, 16);
}

/** Kanal des ersten Einstiegs von heute, '' = nicht ermittelbar. */
function sh24_kanal_von_heute(string $storage): string
{
    $hash = sh24_visitor_hash(sh24_daily_secret($storage, false));
    $file = $storage . '/events/' . gmdate('Y-m-d') . '.jsonl';
    if ($hash === '' || !is_file($file) || !($fh = @fopen($file, 'rb'))) {
        return '';
    }
    $kanal = '';
    while (($line = fgets($fh)) !== false) {
        if (!str_contains($line, $hash) || !str_contains($line, '"visit_start"')) {
            continue;
        }
        $row = json_decode($line, true);
        $fund = is_array($row) && ($row['visitor'] ?? '') === $hash ? (string) ($row['channel'] ?? '') : '';
        // Ein echter Kanal schlägt „direct“ (etwa nach erneutem Öffnen des Tabs).
        if ($fund !== '' && ($kanal === '' || $kanal === 'direct')) {
            $kanal = $fund;
        }
    }
    fclose($fh);
    return preg_match('/^[a-z]{1,12}$/', $kanal) ? $kanal : '';
}

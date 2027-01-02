<?php
/**
 * SCHNELLHELFER24 – ANFRAGE-ENDPUNKT
 * ==================================
 *
 * Nimmt das Anfrageformular entgegen, prüft die Eingaben serverseitig,
 * speichert Fotos sicher, verschickt die Anfrage mit verkleinerten
 * Fotokopien per E-Mail und leitet auf die Bestätigungsseite weiter.
 *
 * WARUM PHP: Die Website wird statisch ausgeliefert und läuft damit auf
 * jedem Hosting. PHP ist auf klassischen Webhosting-Tarifen (unter anderem
 * bei Hostinger) ohne Zusatzkosten vorhanden, während Node.js dort
 * entweder fehlt oder einen teureren Tarif erfordert. Siehe
 * docs/ARCHITEKTUR.md.
 *
 * EINRICHTUNG (siehe SEO-LAUNCH-CHECKLIST.md):
 *   1. config.local.php neben dieser Datei anlegen (Vorlage:
 *      config.example.php) und die Empfängeradresse eintragen.
 *   2. Verzeichnis _storage/ beschreibbar machen (0700 genügt).
 *   3. Testanfrage senden und prüfen, ob die E-Mail ankommt.
 *
 * SICHERHEIT
 *   - Nur POST, nur multipart/form-data
 *   - Honeypot-Feld und Zeitfalle gegen automatisierte Einsendungen
 *   - Rate Limiting je IP-Hash
 *   - Bildprüfung über den tatsächlichen Inhalt, nicht über die Endung
 *   - Zufällige Dateinamen, kein Verzeichnislisting, .htaccess-Sperre
 *   - Header-Injection in der E-Mail ausgeschlossen
 *   - Keine Zugangsdaten im Frontend
 *
 * VORAUSSETZUNG: PHP 8.0 oder neuer.
 */

declare(strict_types=1);

/* ------------------------------------------------------------------ */
/* Konfiguration                                                       */
/* ------------------------------------------------------------------ */

$config = [
    // Öffentliche Firmenadresse als deployfester Standard. Private Konfiguration
    // hat Vorrang; SMTP-Zugangsdaten bleiben ausschließlich dort.
    'recipient'      => 'hello@schnellhelfer24.de',

    // Absender. Sollte eine Adresse der eigenen Domain sein, sonst
    // landen die Mails im Spam (SPF/DKIM).
    'from'           => 'hello@schnellhelfer24.de',
    'fromName'       => 'Schnellhelfer24 Website',

    'siteUrl'        => 'https://schnellhelfer24.de',
    'successPath'    => '/anfrage-erhalten/',
    'errorPath'      => '/angebot-anfragen/?fehler=1',

    // Ablage. Auf Wunsch auf einen Pfad OBERHALB des Webverzeichnisses
    // zeigen lassen, das ist die sicherste Variante.
    'storageDir'     => __DIR__ . '/_storage',

    'maxFiles'       => 12,
    'maxFileBytes'   => 8 * 1024 * 1024,
    'maxTotalBytes'  => 60 * 1024 * 1024,

    /*
     * Versandweg.
     *
     * Solange 'smtpHost' leer ist, wird PHPs mail() verwendet. Das
     * übergibt die Mail dem lokalen Postprogramm des Hosters. Auf Shared
     * Hosting kommt sie damit häufig nicht an: Der Server ist im
     * SPF-Eintrag der Domain oft nicht genannt und signiert nicht mit
     * DKIM, also stufen Postfächer die Mail als Fälschung ein und
     * verwerfen sie – ohne Fehlermeldung, denn mail() meldet nur, dass
     * die Mail übernommen wurde, nicht dass sie zugestellt wurde.
     *
     * Mit gesetztem 'smtpHost' wird stattdessen am echten Postfach
     * angemeldet und darüber versendet. Dann stimmen SPF und DKIM, weil
     * der Mailanbieter selbst verschickt.
     *
     * Die Zugangsdaten gehören ausschließlich in config.local.php.
     */
    'smtpHost'       => '',
    'smtpPort'       => 465,
    'smtpUser'       => '',
    'smtpPass'       => '',
    'smtpSecure'     => 'ssl',  // 'ssl' = Port 465, 'tls' = STARTTLS auf Port 587
    'smtpTimeout'    => 15,     // Sekunden je Schritt

    // Verkleinerte Fotos an die Anfrage-Mail hängen (MAIL-2026-02). Die
    // Obergrenze gilt für alle zusammen, vor der Kodierung (+37 %). Was
    // nicht passt, liegt nur auf dem Server und steht so in der Mail.
    'mailFotos'         => true,
    'mailFotosMaxBytes' => 12 * 1024 * 1024,

    // Rate Limiting
    'rateWindow'     => 3600,   // Sekunden
    'rateMax'        => 5,      // Anfragen je IP im Zeitfenster

    // Zeitfalle: schneller als das kann ein Mensch das Formular nicht
    // ausfüllen. Wert in Millisekunden.
    'minFillMs'      => 4000,

    // Aufbewahrung der Uploads in Tagen. Ältere Dateien werden bei
    // Gelegenheit automatisch gelöscht. Muss zur Datenschutzerklärung passen.
    'retentionDays'  => 90,
];

// Sucht zuerst oberhalb von public_html, dann neben dieser Datei (OPS-2026-01).
require_once __DIR__ . '/lib/config.php';
[$local, $configPath, $configFehler] = sh24_load_local_config(__DIR__);
if ($configFehler !== '') {
    error_log('[schnellhelfer24] ' . basename($configPath) . ' nicht gelesen: ' . $configFehler);
}
$config = array_merge($config, $local);

/*
 * Absender an das SMTP-Konto koppeln.
 *
 * Beim Versand über ein Postfach muss der Absender dieses Postfach sein.
 * Viele Mailserver weisen ein abweichendes MAIL FROM zurück oder schreiben
 * es still um – im zweiten Fall passt die DKIM-Signatur nicht mehr zur
 * Kopfzeile und die Mail landet wieder im Spam. Genau das Problem, das der
 * SMTP-Versand lösen soll.
 *
 * Kein Abbruch: Eine Anfrage darf nicht an einer Konfigurationsunsauberkeit
 * scheitern. Die Korrektur wird in der JSON-Ablage vermerkt, damit sie
 * auffindbar ist.
 */
$fromKorrigiert = '';
if ((string) $config['smtpHost'] !== '' && (string) $config['smtpUser'] !== ''
    && $config['from'] !== $config['smtpUser']) {
    $fromKorrigiert = 'from war ' . $config['from'] . ', auf smtpUser gesetzt';
    $config['from'] = $config['smtpUser'];
}

/* ------------------------------------------------------------------ */
/* Hilfsfunktionen                                                     */
/* ------------------------------------------------------------------ */

/** Bricht ab und leitet mit einer Fehlermeldung zurück. */
function fail(string $reason, array $config, int $status = 400)
{
    error_log('[schnellhelfer24] Anfrage abgelehnt: ' . $reason);
    http_response_code($status);
    $sep = str_contains($config['errorPath'], '?') ? '&' : '?';
    header('Location: ' . $config['siteUrl'] . $config['errorPath'] . $sep . 'grund=' . rawurlencode($reason));
    exit;
}

/**
 * Beendet die Verarbeitung stillschweigend mit einer Erfolgsmeldung.
 * Wird bei erkanntem Spam verwendet: Der Absender soll nicht erfahren,
 * dass die Erkennung gegriffen hat.
 */
function silentOk(array $config)
{
    header('Location: ' . $config['siteUrl'] . $config['successPath']);
    exit;
}

/** Entfernt Steuerzeichen und begrenzt die Länge. */
function clean(?string $value, int $maxLength = 500): string
{
    if ($value === null) {
        return '';
    }
    $value = str_replace(["\0"], '', $value);
    $value = preg_replace('/[\x00-\x08\x0B\x0C\x0E-\x1F\x7F]/u', '', $value) ?? '';
    $value = trim($value);
    if (mb_strlen($value) > $maxLength) {
        $value = mb_substr($value, 0, $maxLength);
    }
    return $value;
}

/*
 * Kopfzeilen-Hygiene und SMTP-Versand liegen in einer eigenen Datei,
 * damit die Selbstprüfung sie aufrufen kann, ohne diese Verarbeitung
 * auszulösen. Siehe lib/smtp.php.
 */
require_once __DIR__ . '/lib/smtp.php';
require_once __DIR__ . '/lib/fotos.php';

// Nachfrageregister ohne Kontaktdaten (GROW-2026-01, docs/NACHFRAGE-SYSTEM.md).
require_once __DIR__ . '/lib/nachfrage.php';
require_once __DIR__ . '/lib/herkunft.php';

/** Pseudonymisierter IP-Schlüssel für das Rate Limiting. */
function ipKey(): string
{
    $ip = $_SERVER['REMOTE_ADDR'] ?? '0.0.0.0';
    // Gehasht und gesalzen: Damit lässt sich zählen, ohne die IP-Adresse
    // im Klartext zu speichern.
    return substr(hash('sha256', $ip . '|sh24-rate-limit'), 0, 32);
}

/** Legt ein Verzeichnis mit restriktiven Rechten an. */
function ensureDir(string $dir): bool
{
    if (is_dir($dir)) {
        return true;
    }
    return @mkdir($dir, 0700, true) || is_dir($dir);
}

/* ------------------------------------------------------------------ */
/* 1. Methode und Grundprüfungen                                       */
/* ------------------------------------------------------------------ */

header('X-Robots-Tag: noindex, nofollow');
header('Referrer-Policy: same-origin');

if (($_SERVER['REQUEST_METHOD'] ?? '') !== 'POST') {
    http_response_code(405);
    header('Allow: POST');
    header('Location: ' . $config['siteUrl'] . '/angebot-anfragen/');
    exit;
}

if ($config['recipient'] === '') {
    // Ohne Empfänger würde die Anfrage ins Leere laufen. Lieber ein
    // klarer Fehler als eine stille Datenvernichtung.
    error_log('[schnellhelfer24] Kein Empfänger konfiguriert. sh24-config.php oberhalb von public_html anlegen (Vorlage: api/config.example.php).' . ($configPath !== '' ? ' Gelesen: ' . basename($configPath) : ''));
    fail('nicht-konfiguriert', $config, 500);
}

/* ------------------------------------------------------------------ */
/* 2. Spam-Erkennung                                                   */
/* ------------------------------------------------------------------ */

// Honeypot: Das Feld ist für Menschen unsichtbar. Ist es gefüllt,
// war ein Programm am Werk.
if (clean($_POST['webseite'] ?? '') !== '') {
    silentOk($config);
}

// Zeitfalle
$started = (int) ($_POST['gestartet'] ?? 0);
if ($started > 0) {
    $elapsed = (int) round(microtime(true) * 1000) - $started;
    if ($elapsed < $config['minFillMs']) {
        silentOk($config);
    }
}

/* ------------------------------------------------------------------ */
/* 3. Rate Limiting                                                    */
/* ------------------------------------------------------------------ */

$storage = $config['storageDir'];
$rateDir = $storage . '/rate';

if (!ensureDir($storage) || !ensureDir($rateDir)) {
    error_log('[schnellhelfer24] Ablageverzeichnis nicht beschreibbar: ' . $storage);
    fail('speicher-nicht-verfuegbar', $config, 500);
}

$rateFile = $rateDir . '/' . ipKey() . '.json';
$now      = time();
$hits     = [];

if (is_file($rateFile)) {
    $decoded = json_decode((string) @file_get_contents($rateFile), true);
    if (is_array($decoded)) {
        $hits = array_values(array_filter(
            $decoded,
            static fn($t) => is_int($t) && $t > $now - $config['rateWindow']
        ));
    }
}

if (count($hits) >= $config['rateMax']) {
    http_response_code(429);
    header('Retry-After: ' . $config['rateWindow']);
    echo 'Zu viele Anfragen in kurzer Zeit. Bitte rufen Sie uns an oder versuchen Sie es später erneut.';
    exit;
}

$hits[] = $now;
@file_put_contents($rateFile, json_encode($hits), LOCK_EX);

/* ------------------------------------------------------------------ */
/* 4. Eingaben prüfen                                                  */
/* ------------------------------------------------------------------ */

$fields = [
    'leistung'    => clean($_POST['leistung'] ?? '', 120),
    'plz'         => clean($_POST['plz'] ?? '', 5),
    'ort'         => clean($_POST['ort'] ?? '', 120),
    'objektart'   => clean($_POST['objektart'] ?? '', 120),
    'umfang'      => clean($_POST['umfang'] ?? '', 60),
    'flaeche'     => clean($_POST['flaeche'] ?? '', 60),
    'anlass'      => clean($_POST['anlass'] ?? '', 80),
    'fuellgrad'   => clean($_POST['fuellgrad'] ?? '', 60),
    'etage'       => clean($_POST['etage'] ?? '', 60),
    'aufzug'      => clean($_POST['aufzug'] ?? '', 30),
    'zeitraum'    => clean($_POST['zeitraum'] ?? '', 80),
    'stichtag'    => clean($_POST['stichtag'] ?? '', 20),
    'beschreibung'=> clean($_POST['beschreibung'] ?? '', 2000),
    'name'        => clean($_POST['name'] ?? '', 120),
    'telefon'     => clean($_POST['telefon'] ?? '', 40),
    'mail'        => clean($_POST['mail'] ?? '', 190),
    'kontaktart'  => clean($_POST['kontaktart'] ?? '', 30),
    'quelle'      => clean($_POST['quelle'] ?? '', 120),
];

/*
 * Herkunft: Der Browser kennt nur den Kanal der Formularseite selbst. Kam die
 * Person über andere Seiten, steht dort „intern“ – dann hilft der Einstieg von
 * heute (lib/herkunft.php). Ohne Messung bleibt es bei „unbekannt“.
 */
if ($fields['quelle'] === '' || preg_match('/^(intern|direct)\b/', $fields['quelle'])) {
    $einstieg = sh24_kanal_von_heute($storage);
    if ($einstieg !== '') {
        $fields['quelle'] = $einstieg;
    } elseif (str_starts_with($fields['quelle'], 'intern')) {
        $fields['quelle'] = '';
    }
}

/*
 * Einsatzgebiet zur Postleitzahl.
 *
 * Der Wert kommt aus dem Formular und ist damit NICHT vertrauenswürdig.
 * Anders als bei den Zusatzleistungen wird hier gegen eine feste Liste
 * geprüft, und das ist kein Widerspruch: Zusatzleistungen sind eine
 * wachsende Auswahl, die am Server nicht scheitern soll. Das Einsatzgebiet
 * ist kein Nutzereintrag, sondern ein abgeleiteter Status mit genau drei
 * möglichen Werten. Alles andere wird verworfen, damit manipulierter Text
 * nicht in die Benachrichtigung gelangt.
 *
 * Die Schlüssel stammen aus ServiceLevel in src/data/serviceAreas.ts. Wer
 * dort einen Status ergänzt, trägt ihn hier nach – sonst verschwindet er
 * stillschweigend.
 *
 * Leer ist ein gültiger Zustand: ohne JavaScript, bei unbekannter PLZ oder
 * solange keine PLZ-Daten gepflegt sind. Die Anfrage wird trotzdem
 * angenommen.
 */
$gebietsLabels = [
    'regulaer'      => 'im regelmäßigen Einsatzgebiet',
    'nach-pruefung' => 'erreichbar, Anfahrt wird abgestimmt',
    'nicht-bedient' => 'AUSSERHALB des Einsatzgebiets',
];
$gebietRoh = clean($_POST['gebiet'] ?? '', 20);
$fields['gebiet'] = isset($gebietsLabels[$gebietRoh]) ? $gebietRoh : '';

$nebenraeume = [];
if (isset($_POST['nebenraeume']) && is_array($_POST['nebenraeume'])) {
    foreach (array_slice($_POST['nebenraeume'], 0, 10) as $raum) {
        $value = clean(is_string($raum) ? $raum : '', 40);
        if ($value !== '') {
            $nebenraeume[] = $value;
        }
    }
}

/*
 * Zusatzleistungen kommen wie die Nebenräume als Array. Begrenzt auf 12
 * Einträge und 60 Zeichen, damit ein manipuliertes Formular die Mail nicht
 * aufblähen kann. Es wird bewusst nicht gegen eine feste Liste geprüft:
 * neue Auswahlmöglichkeiten im Formular sollen nicht am Server scheitern.
 */
$zusatzleistungen = [];
if (isset($_POST['zusatzleistungen']) && is_array($_POST['zusatzleistungen'])) {
    foreach (array_slice($_POST['zusatzleistungen'], 0, 12) as $extra) {
        $value = clean(is_string($extra) ? $extra : '', 60);
        if ($value !== '') {
            $zusatzleistungen[] = $value;
        }
    }
}

/*
 * Übergabe-Einstieg und Signale aus festen Listen (GROW-2026-01/02).
 * Unbekannte Schlüssel werden verworfen, nicht übernommen: Diese Werte
 * landen im Nachfrageregister und müssen zählbar bleiben.
 */
$fields['vorhaben'] = (($_POST['vorhaben'] ?? '') === 'uebergabe') ? 'uebergabe' : '';
$anforderungen = sh24_pick_keys($_POST['anforderungen'] ?? [], SH24_ANFORDERUNGEN);
$offen = sh24_pick_keys($_POST['offen'] ?? [], SH24_OFFEN);
if ($fields['vorhaben'] === '') {
    $anforderungen = [];
}

$errors = [];

if ($fields['kontaktart'] === 'E-Mail' && $fields['mail'] === '') { $errors[] = 'mail'; }

if ($fields['leistung'] === '')            { $errors[] = 'leistung'; }
if (!preg_match('/^\d{5}$/', $fields['plz'])) { $errors[] = 'plz'; }
if ($fields['objektart'] === '')           { $errors[] = 'objektart'; }
if ($fields['etage'] === '')               { $errors[] = 'etage'; }
if ($fields['aufzug'] === '')              { $errors[] = 'aufzug'; }
if ($fields['zeitraum'] === '')            { $errors[] = 'zeitraum'; }
if ($fields['name'] === '')                { $errors[] = 'name'; }
if ($fields['kontaktart'] === '')          { $errors[] = 'kontaktart'; }
if (($_POST['datenschutz'] ?? '') !== 'ja'){ $errors[] = 'datenschutz'; }

// Eine erreichbare Telefonnummer ist Pflicht: Für eine belastbare
// Einschätzung muss in der Regel nachgefragt werden.
$digits = preg_replace('/\D/', '', $fields['telefon']) ?? '';
if (strlen($digits) < 7) {
    $errors[] = 'telefon';
}

if ($fields['mail'] !== '' && !filter_var($fields['mail'], FILTER_VALIDATE_EMAIL)) {
    $errors[] = 'mail';
}

if ($errors !== []) {
    fail('unvollstaendig:' . implode(',', $errors), $config, 422);
}

/* ------------------------------------------------------------------ */
/* 5. Fotos entgegennehmen                                             */
/* ------------------------------------------------------------------ */

/**
 * Erlaubte Bildtypen. Geprüft wird der tatsächliche Dateiinhalt,
 * nicht die vom Browser gemeldete Endung oder der MIME-Typ.
 */
$allowed = [
    'image/jpeg' => 'jpg',
    'image/png'  => 'png',
    'image/webp' => 'webp',
    'image/heic' => 'heic',
    'image/heif' => 'heif',
];

$uploadDir = $storage . '/uploads/' . date('Y-m');
$saved     = [];
$rejected  = [];
$totalSize = 0;

if (!empty($_FILES['fotos']['name'][0])) {
    if (!ensureDir($uploadDir)) {
        error_log('[schnellhelfer24] Upload-Verzeichnis nicht anlegbar: ' . $uploadDir);
        fail('speicher-nicht-verfuegbar', $config, 500);
    }

    $finfo = finfo_open(FILEINFO_MIME_TYPE);
    $count = min(count($_FILES['fotos']['name']), $config['maxFiles']);
    $token = bin2hex(random_bytes(6));

    for ($i = 0; $i < $count; $i++) {
        if (($_FILES['fotos']['error'][$i] ?? UPLOAD_ERR_NO_FILE) !== UPLOAD_ERR_OK) {
            continue;
        }

        $tmp  = $_FILES['fotos']['tmp_name'][$i];
        $size = (int) ($_FILES['fotos']['size'][$i] ?? 0);

        if (!is_uploaded_file($tmp)) {
            continue;
        }
        if ($size <= 0 || $size > $config['maxFileBytes']) {
            $rejected[] = clean((string) $_FILES['fotos']['name'][$i], 100) . ' (zu groß)';
            continue;
        }
        if ($totalSize + $size > $config['maxTotalBytes']) {
            $rejected[] = clean((string) $_FILES['fotos']['name'][$i], 100) . ' (Gesamtgröße überschritten)';
            continue;
        }

        // Typ anhand des Inhalts bestimmen
        $mime = $finfo ? (finfo_file($finfo, $tmp) ?: '') : '';
        if (!isset($allowed[$mime])) {
            $rejected[] = clean((string) $_FILES['fotos']['name'][$i], 100) . ' (kein unterstütztes Bildformat)';
            continue;
        }

        // Zusätzliche Prüfung für die klassischen Formate: Lässt sich das
        // Bild überhaupt als Bild lesen? Verhindert als Bild getarnte Dateien.
        if (in_array($mime, ['image/jpeg', 'image/png', 'image/webp'], true)) {
            $info = @getimagesize($tmp);
            if ($info === false) {
                $rejected[] = clean((string) $_FILES['fotos']['name'][$i], 100) . ' (beschädigt)';
                continue;
            }
        }

        // Zufälliger Dateiname. Der Originalname wird nicht übernommen:
        // Er kann Pfadanteile, Steuerzeichen oder personenbezogene
        // Angaben enthalten.
        $target = sprintf('%s/%s-%02d.%s', $uploadDir, $token, $i + 1, $allowed[$mime]);
        if (@move_uploaded_file($tmp, $target)) {
            @chmod($target, 0600);
            $saved[] = $target;
            $totalSize += $size;
        }
    }

    if ($finfo) {
        finfo_close($finfo);
    }
}

/* ------------------------------------------------------------------ */
/* 6. Alte Uploads aufräumen (Löschfrist einhalten)                    */
/* ------------------------------------------------------------------ */

// Läuft nur gelegentlich, um jede Anfrage schnell zu halten.
if (random_int(1, 20) === 1) {
    $cutoff = $now - ($config['retentionDays'] * 86400);
    foreach (glob($storage . '/uploads/*/*') ?: [] as $old) {
        if (is_file($old) && @filemtime($old) < $cutoff) {
            @unlink($old);
        }
    }
    foreach (glob($rateDir . '/*.json') ?: [] as $oldRate) {
        if (is_file($oldRate) && @filemtime($oldRate) < $now - $config['rateWindow'] * 2) {
            @unlink($oldRate);
        }
    }
}

/* ------------------------------------------------------------------ */
/* 7. Anfrage zustellen                                                */
/* ------------------------------------------------------------------ */

$ref = sprintf('SH-%s-%s', date('ymd'), strtoupper(substr(bin2hex(random_bytes(3)), 0, 5)));

$inboxDir = $storage . '/anfragen';
$recordFile = $inboxDir . '/' . date('Y-m-d') . '-' . $ref . '.json';
$record = $fields;
$record['nebenraeume'] = $nebenraeume;
$record['zusatzleistungen'] = $zusatzleistungen;
$record['anforderungen'] = $anforderungen;
$record['offen'] = $offen;
$record['referenz'] = $ref;
$record['zeit'] = date('c');
$record['fotos'] = array_map('basename', $saved);
$photoCount = isset($_FILES['fotos']['name']) && is_array($_FILES['fotos']['name']) ? count(array_filter($_FILES['fotos']['name'], static fn($name) => $name !== '')) : 0;
$record['fotosAbgelehnt'] = max(0, $photoCount - count($saved));
$record['mailVersand'] = 'ausstehend';
$record['mailWeg'] = (string) $config['smtpHost'] !== '' ? 'smtp' : 'mail()';
$encodedRecord = json_encode($record, JSON_PRETTY_PRINT | JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES | JSON_INVALID_UTF8_SUBSTITUTE);
if (!ensureDir($inboxDir) || $encodedRecord === false || @file_put_contents($recordFile, $encodedRecord, LOCK_EX) !== strlen($encodedRecord)) {
    foreach ($saved as $uploadedFile) { @unlink($uploadedFile); }
    fail('speicher-nicht-verfuegbar', $config, 500);
}

// Registereintrag ohne Kontaktdaten. Ein Fehler hier darf die gespeicherte
// Anfrage nicht gefährden – er wird nur protokolliert.
if (!sh24_ledger_append($storage, sh24_ledger_entry($fields, $zusatzleistungen, $nebenraeume, $anforderungen, $offen, count($saved), $ref, $now))) {
    error_log('[schnellhelfer24] Nachfrageregister nicht beschreibbar fuer ' . $ref);
}

$uebergabeZeilen = [];
if ($fields['vorhaben'] === 'uebergabe') {
    $uebergabeZeilen[] = '';
    $uebergabeZeilen[] = '--- Übergabe zum festen Termin --------------------';
    $uebergabeZeilen[] = 'Übergabetermin:  ' . ($fields['stichtag'] !== '' ? $fields['stichtag'] : '(nicht angegeben – zuerst erfragen)');
    foreach (SH24_ZUSTAENDIG as $zust => $zustLabel) {
        $items = array_values(array_filter($anforderungen, static fn($k) => SH24_ANFORDERUNGEN[$k][1] === $zust));
        if ($items !== []) {
            $uebergabeZeilen[] = $zustLabel . ':';
            foreach ($items as $k) {
                $uebergabeZeilen[] = '  - ' . SH24_ANFORDERUNGEN[$k][0];
            }
        }
    }
    if ($anforderungen === []) {
        $uebergabeZeilen[] = 'Anforderungen:   (keine gewählt – im Erstgespräch klären)';
    }
    $uebergabeZeilen[] = 'Planung rückwärts vom Termin, mit Puffer zwischen Räumung und Übergabe.';
}
$offenZeilen = [];
if ($offen !== []) {
    $offenZeilen[] = '';
    $offenZeilen[] = '--- Vor der Entscheidung offen (zuerst beantworten)';
    foreach ($offen as $k) {
        $offenZeilen[] = '  - ' . SH24_OFFEN[$k];
    }
}

$lines = [
    'Neue Anfrage über schnellhelfer24.de',
    'Referenz: ' . $ref,
    'Eingegangen: ' . date('d.m.Y H:i'),
    '',
    '--- Kontakt ---------------------------------------',
    'Name:            ' . $fields['name'],
    'Telefon:         ' . $fields['telefon'],
    'E-Mail:          ' . ($fields['mail'] !== '' ? $fields['mail'] : '(nicht angegeben)'),
    'Antwort bitte per:' . ' ' . $fields['kontaktart'],
    '',
    '--- Auftrag ---------------------------------------',
    'Leistung:        ' . $fields['leistung'],
    'Umfang:          ' . ($fields['umfang'] !== '' ? $fields['umfang'] : '(nicht angegeben)'),
    'Anlass:          ' . ($fields['anlass'] !== '' ? $fields['anlass'] : '(nicht angegeben)'),
    'PLZ / Ort:       ' . $fields['plz'] . ($fields['ort'] !== '' ? ' ' . $fields['ort'] : ''),
    'Einsatzgebiet:   ' . ($fields['gebiet'] !== '' ? $gebietsLabels[$fields['gebiet']] : '(nicht ermittelt)'),
    'Objektart:       ' . $fields['objektart'],
    (in_array($fields['leistung'], ['Malerarbeiten', 'Tapezieren'], true) ? 'Wand-/Deckenfläche: ' : 'Größe / Umfang:  ') . ($fields['flaeche'] !== '' ? $fields['flaeche'] : '(nicht angegeben)'),
    'Zusatzleistungen:' . ' ' . ($zusatzleistungen !== [] ? implode(', ', $zusatzleistungen) : '(keine gewählt)'),
    'Füllgrad:        ' . $fields['fuellgrad'],
    'Etage:           ' . $fields['etage'],
    'Aufzug:          ' . $fields['aufzug'],
    'Nebenräume:      ' . ($nebenraeume !== [] ? implode(', ', $nebenraeume) : '(keine angegeben)'),
    'Zeitraum:        ' . $fields['zeitraum'],
    'Fester Termin:   ' . ($fields['stichtag'] !== '' ? $fields['stichtag'] : '(keiner)'),
    ...$uebergabeZeilen,
    ...$offenZeilen,
    '',
    '--- Beschreibung ----------------------------------',
    $fields['beschreibung'] !== '' ? $fields['beschreibung'] : '(keine)',
    '',
    '--- Fotos -----------------------------------------',
];

$schlussZeilen = [];
if ($rejected !== []) {
    $schlussZeilen[] = 'Abgelehnt:';
    foreach ($rejected as $r) {
        $schlussZeilen[] = '  ' . $r;
    }
}

$schlussZeilen[] = '';
$schlussZeilen[] = 'Ablage: ' . $uploadDir;
$schlussZeilen[] = 'Herkunft: ' . ($fields['quelle'] !== '' ? $fields['quelle'] : '(unbekannt)');
$schlussZeilen[] = '';
$schlussZeilen[] = 'Löschfrist der Fotos: ' . $config['retentionDays'] . ' Tage nach Eingang, also bis '
    . date('d.m.Y', $now + $config['retentionDays'] * 86400) . '.';

/*
 * Der Text nennt, welche Fotos anhängen. Er hängt also vom Versuch ab: Geht
 * die Mail beim zweiten Mal ohne Fotos raus, darf dort kein Anhang stehen.
 */
$mailText = static function (array $anhaenge, array $fehlend, array $hinweise) use ($lines, $schlussZeilen): string {
    $loeschen = $anhaenge === [] ? [] : [
        'Auf dem Server geschieht das automatisch. Diese E-Mail bitte bis dahin selbst',
        'löschen: Die Fotos im Anhang sind eine zweite Kopie.',
    ];
    return implode("\r\n", [...$hinweise, ...$lines, ...sh24_foto_zeilen($anhaenge, $fehlend), ...$schlussZeilen, ...$loeschen]);
};

$anhaenge = [];
$fehlend  = array_map('basename', $saved);
if (!empty($config['mailFotos']) && $saved !== []) {
    // Die Anfrage ist gespeichert. Ein Fehler bei den Fotos darf die
    // Benachrichtigung nicht verhindern.
    try {
        ['anhaenge' => $anhaenge, 'fehlend' => $fehlend] = sh24_fotos_fuer_mail($saved, $ref, (int) $config['mailFotosMaxBytes']);
    } catch (Throwable $e) {
        error_log('[schnellhelfer24] Fotos nicht angehaengt fuer ' . $ref . ': ' . $e->getMessage());
    }
}

/*
 * Der Umfang steht im Betreff, weil danach priorisiert wird: eine
 * vollständige Wohnung oder ein Haus ist im Posteingang sofort von einer
 * Einzelabholung zu unterscheiden, ohne die Mail zu öffnen.
 */
$subject = sprintf(
    '[Anfrage %s]%s%s %s, %s %s',
    $ref,
    $fields['vorhaben'] === 'uebergabe' ? ' Übergabe' . ($fields['stichtag'] !== '' ? ' ' . $fields['stichtag'] : '') . ' -' : '',
    $fields['umfang'] !== '' ? ' ' . $fields['umfang'] . ' -' : '',
    $fields['leistung'],
    $fields['plz'],
    $fields['ort'] !== '' ? $fields['ort'] : ''
);

$from = $config['from'] !== '' ? $config['from'] : $config['recipient'];

/*
 * Versand. SMTP, sobald ein Host konfiguriert ist – sonst mail().
 *
 * mail() bleibt bestehen, für Installationen ohne SMTP-Zugangsdaten und als
 * Ersatz, wenn das Postfach ablehnt. Welcher Weg genommen wurde,
 * steht in der JSON-Ablage: Ohne diese Angabe lässt sich später nicht
 * unterscheiden, ob eine fehlende Mail am Versandweg oder an der
 * Zustellung lag.
 *
 * Die Kopfzeilen baut jeder Weg selbst. Bei mail() steuert PHP To und
 * Subject bei, bei SMTP müssen sie im Datenteil stehen – ein gemeinsamer
 * Satz Kopfzeilen wäre für beide Wege falsch.
 */
$senden = static function (string $weg, array $anhaenge, array $fehlend, array $hinweise) use ($config, $subject, $from, $fields, $ref, $mailText): array {
    $body = $mailText($anhaenge, $fehlend, $hinweise);

    if ($weg === 'smtp') {
        return sendViaSmtp(
            $config,
            headerSafe($config['recipient']),
            $subject,
            $body,
            $from,
            (string) $config['fromName'],
            $fields['mail'],
            $ref,
            $anhaenge
        );
    }

    // Ohne Anhänge bleibt die Mail, wie sie immer war.
    $inhalt = $anhaenge !== [] ? mimeNachricht($body, $anhaenge) : [
        'headers' => ['Content-Type: text/plain; charset=UTF-8', 'Content-Transfer-Encoding: 8bit'],
        'content' => $body,
    ];
    $headers = [
        'From: ' . headerSafe($config['fromName']) . ' <' . headerSafe($from) . '>',
        'MIME-Version: 1.0',
        ...$inhalt['headers'],
        'X-Anfrage-Referenz: ' . $ref,
    ];

    // Antwort-an nur setzen, wenn eine gültige Adresse vorliegt.
    if ($fields['mail'] !== '') {
        $headers[] = 'Reply-To: ' . headerSafe($fields['mail']);
    }

    // Envelope-Absender nur setzen, wenn es eine saubere Adresse ist.
    // Ungeprüft in die Kommandozeile von sendmail zu reichen wäre riskant.
    $envelope = filter_var($from, FILTER_VALIDATE_EMAIL) ? '-f' . $from : '';

    $ok = @mail(
        headerSafe($config['recipient']),
        headerSafe($subject),
        $inhalt['content'],
        implode("\r\n", $headers),
        $envelope
    );
    return ['ok' => $ok, 'error' => $ok ? '' : 'mail() hat die Nachricht nicht uebernommen'];
};

/*
 * Lieber eine Mail ohne Fotos als keine Mail. Ein zweiter Versuch lohnt nur,
 * wenn die Größe schuld sein kann: Bei falschem Passwort oder nicht
 * erreichbarem Server scheitert er genauso und lässt die Kundschaft warten.
 * Hat der Server die erste Mail doch noch angenommen, kommt sie doppelt an;
 * das ist der kleinere Schaden.
 */
$zustellen = static function (string $weg, array $hinweise) use ($senden, $anhaenge, $fehlend, $saved, &$record): array {
    if ($weg === 'mail()') {
        [$anhaenge, $fehlend] = sh24_fotos_begrenzen($anhaenge, $fehlend, SH24_FOTO_MAX_MAILFUNKTION);
    }
    $ergebnis = $senden($weg, $anhaenge, $fehlend, $hinweise);
    if (!$ergebnis['ok'] && $anhaenge !== []
        && ($weg === 'mail()' || preg_match('/^(Annahme|Uebertragung):/', $ergebnis['error']) === 1)) {
        $record['mailFotosFehler'] = $ergebnis['error'];
        $anhaenge = [];
        $ergebnis = $senden($weg, [], array_map('basename', $saved), $hinweise);
    }
    $record['mailFotos'] = $ergebnis['ok'] ? count($anhaenge) : 0;
    return $ergebnis;
};

$transport = (string) $config['smtpHost'] !== '' ? 'smtp' : 'mail()';
$hinweise  = $configFehler === '' ? [] : [
    'ACHTUNG: ' . basename($configPath) . ' auf dem Server ist fehlerhaft und wird nicht gelesen:',
    $configFehler . '. Bis das behoben ist, landen diese Mails leicht im Spam.',
    '',
];
['ok' => $sent, 'error' => $sendError] = $zustellen($transport, $hinweise);

/*
 * Ersatzweg: Nimmt das Postfach die Mail nicht an, etwa nach einem geänderten
 * Passwort, geht sie über mail() raus. Dort landet sie leicht im Spam, aber
 * das ist besser als gar keine Nachricht. Die Mail nennt den Grund selbst,
 * sonst bliebe der Fehler unbemerkt.
 */
if (!$sent && $transport === 'smtp') {
    $record['mailErsatz'] = $sendError;
    error_log('[schnellhelfer24] SMTP fehlgeschlagen fuer ' . $ref . ', Ersatzweg mail(): ' . $sendError);
    $transport = 'mail()';
    ['ok' => $sent, 'error' => $sendError] = $zustellen($transport, [
        'ACHTUNG: Der Versand über das eigene Postfach klappt nicht mehr. Diese Mail',
        'kam über den Ersatzweg, solche Mails landen leicht im Spam.',
        'Grund: ' . $record['mailErsatz'],
        'Bitte Benutzer und Passwort in sh24-config.php auf dem Server prüfen.',
        '',
    ]);
}

// Empfang ist bereits gespeichert. Den Benachrichtigungsstatus anschließend aktualisieren.
$record['mailVersand'] = $sent ? 'ok' : 'fehlgeschlagen';
$record['mailWeg'] = $transport;
if ($sendError !== '') { $record['mailFehler'] = $sendError; }
if ($fromKorrigiert !== '') { $record['mailHinweis'] = $fromKorrigiert; }
if ($configFehler !== '') { $record['configFehler'] = $configFehler; }
$statusJson = json_encode($record, JSON_PRETTY_PRINT | JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES | JSON_INVALID_UTF8_SUBSTITUTE);
$statusFile = $recordFile . '.tmp-' . bin2hex(random_bytes(4));
if ($statusJson === false || @file_put_contents($statusFile, $statusJson, LOCK_EX) !== strlen($statusJson) || !@rename($statusFile, $recordFile)) {
    @unlink($statusFile);
    error_log('[schnellhelfer24] Benachrichtigungsstatus nicht aktualisiert fuer ' . $ref);
}

if (!$sent) {
    error_log('[schnellhelfer24] Mailversand fehlgeschlagen für ' . $ref . '. Anfrage liegt unter ' . $inboxDir);
}

/* ------------------------------------------------------------------ */
/* 8. Weiterleiten                                                     */
/* ------------------------------------------------------------------ */

$successUrl = $config['siteUrl'] . $config['successPath'];
$separator = str_contains($successUrl, '?') ? '&' : '?';
header('Location: ' . $successUrl . $separator . 'fotos=' . count($saved) . '&fotoHinweis=' . ($record['fotosAbgelehnt'] > 0 ? '1' : '0') . '&versand=' . ($sent ? 'ok' : 'fehlgeschlagen') . '&ref=' . rawurlencode($ref), true, 303);
exit;

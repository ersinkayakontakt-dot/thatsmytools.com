<?php
/**
 * MAILVERSAND
 * ===========
 * Kopfzeilen-Hygiene und ein schlanker SMTP-Client.
 *
 * WARUM EINE EIGENE DATEI:
 * `anfrage.php` führt beim Einbinden sofort Code aus – Rate Limit,
 * `$_POST`, Weiterleitungen. Eine Selbstprüfung könnte die Datei also gar
 * nicht einbinden, ohne die ganze Verarbeitung auszulösen. Hier liegen nur
 * Funktionen, nichts läuft beim Einbinden. Dadurch lässt sich der
 * SMTP-Ablauf gegen einen Testserver fahren:
 *
 *   npm run audit:mail:selftest
 *
 * Dieselbe Begründung wie beim dritten Parameter von
 * `validateServiceAreas()` in src/data/serviceAreas.ts: Was sich nicht
 * isoliert aufrufen lässt, lässt sich nicht gegen Gegenbeispiele laufen
 * lassen – und prüft damit nichts.
 *
 * WARUM OHNE FREMDBIBLIOTHEK:
 * Das Projekt hat genau eine Abhängigkeit. Gebraucht werden nur Text und
 * angehängte Fotos (MAIL-2026-02), dafür genügt der kleine Aufbau in
 * `mimeNachricht()`. Kein HTML, keine eingebetteten Bilder.
 *
 * VORAUSSETZUNG: PHP 8.0 oder neuer.
 */

declare(strict_types=1);

/** Verhindert Header-Injection in E-Mail-Kopfzeilen. */
function headerSafe(string $value): string
{
    return trim(str_replace(["\r", "\n", "\0"], ' ', $value));
}

/**
 * Kodiert einen Kopfzeilenwert nach RFC 2047, wenn er nicht rein ASCII ist.
 * Ohne das stehen Umlaute im Betreff als rohe Bytes in der Kopfzeile, was
 * nicht zulässig ist und je nach Postfach als Buchstabensalat ankommt.
 */
function mimeHeader(string $value): string
{
    $value = headerSafe($value);
    return preg_match('/^[\x20-\x7E]*$/', $value) === 1
        ? $value
        : '=?UTF-8?B?' . base64_encode($value) . '?=';
}

/**
 * Baut Kopfzeilen und Inhalt der Nachricht, mit oder ohne Anhänge.
 *
 * base64 statt 8bit aus zwei Gründen: SMTP erlaubt höchstens 998 Zeichen je
 * Zeile, und eine lange Beschreibung hat keine Zeilenumbrüche. Ein Umbruch
 * nach Bytes würde Umlaute zerreißen. Der base64-Zeichenvorrat enthält
 * außerdem weder Punkt noch Bindestrich: Ein versehentlicher Schlusspunkt
 * oder eine Trennzeile mitten im Foto sind damit ausgeschlossen.
 *
 * @param list<array{name: string, type: string, data: string}> $anhaenge
 * @return array{headers: list<string>, content: string}
 */
function mimeNachricht(string $body, array $anhaenge = []): array
{
    $kodiert = static fn(string $daten): string => rtrim(chunk_split(base64_encode($daten), 76, "\r\n"), "\r\n");
    $text    = ['Content-Type: text/plain; charset=UTF-8', 'Content-Transfer-Encoding: base64'];

    if ($anhaenge === []) {
        return ['headers' => $text, 'content' => $kodiert($body)];
    }

    $trenner = 'sh24-' . bin2hex(random_bytes(16));
    $content = '--' . $trenner . "\r\n" . implode("\r\n", $text) . "\r\n\r\n" . $kodiert($body) . "\r\n";
    foreach ($anhaenge as $anhang) {
        // Name und Typ erzeugt der Server selbst. Trotzdem nur harmlose
        // Zeichen durchlassen: Beides steht in einer Kopfzeile.
        $name = preg_replace('/[^A-Za-z0-9._-]/', '_', $anhang['name']);
        $typ  = preg_match('#^[a-z]+/[a-z0-9.+-]+$#', $anhang['type']) === 1 ? $anhang['type'] : 'application/octet-stream';
        $content .= '--' . $trenner . "\r\n"
            . 'Content-Type: ' . $typ . '; name="' . $name . "\"\r\n"
            . "Content-Transfer-Encoding: base64\r\n"
            . 'Content-Disposition: attachment; filename="' . $name . "\"\r\n\r\n"
            . $kodiert($anhang['data']) . "\r\n";
    }
    return [
        'headers' => ['Content-Type: multipart/mixed; boundary="' . $trenner . '"'],
        'content' => $content . '--' . $trenner . '--',
    ];
}

/**
 * Schreibt alles auf die Verbindung. Ein einzelnes fwrite() darf bei einer
 * Netzverbindung weniger schreiben als verlangt; bei einer Mail mit Fotos
 * käme dann nur ein Teil an.
 */
function smtpSchreiben($socket, string $daten): bool
{
    $laenge = strlen($daten);
    for ($pos = 0; $pos < $laenge; $pos += $geschrieben) {
        $geschrieben = @fwrite($socket, substr($daten, $pos, 65536));
        if ($geschrieben === false || $geschrieben === 0) {
            return false;
        }
    }
    return true;
}

/**
 * Liest eine vollständige SMTP-Antwort.
 * Mehrzeilige Antworten erkennt man am Bindestrich an vierter Stelle
 * ("250-" geht weiter, "250 " ist die letzte Zeile).
 */
function smtpRead($socket): string
{
    $response = '';
    while (($line = fgets($socket, 515)) !== false) {
        $response .= $line;
        if (strlen($line) < 4 || $line[3] !== '-') {
            break;
        }
    }
    return $response;
}

/**
 * Sendet einen Befehl und prüft den Statuscode der Antwort.
 *
 * Ein leerer Befehl liest nur (für die Begrüßung und die Antwort nach dem
 * Schlusspunkt). Im Fehlerfall wird ausschließlich die Antwort des Servers
 * festgehalten, niemals der gesendete Befehl: Bei AUTH stünde dort das
 * Passwort.
 */
function smtpCommand($socket, string $command, string $expected, string $step, string &$error): bool
{
    if ($command !== '') {
        fwrite($socket, $command . "\r\n");
    }
    $response = smtpRead($socket);
    if (strncmp($response, $expected, strlen($expected)) !== 0) {
        $error = $step . ': ' . trim(substr($response, 0, 120));
        return false;
    }
    return true;
}

/**
 * Verschickt die Benachrichtigung über einen authentifizierten SMTP-Server.
 *
 * Der Fehlertext beginnt mit dem Schritt. 'Uebertragung' und 'Annahme' sind
 * die beiden, an denen die Größe der Nachricht schuld sein kann; nur dort
 * lohnt ein zweiter Versuch ohne Anhänge.
 *
 * @param list<array{name: string, type: string, data: string}> $anhaenge
 * @return array{ok: bool, error: string}
 */
function sendViaSmtp(
    array $config,
    string $to,
    string $subject,
    string $body,
    string $fromAddress,
    string $fromName,
    string $replyTo,
    string $ref,
    array $anhaenge = []
): array {
    $error   = '';
    $timeout = max(5, (int) $config['smtpTimeout']);
    $host    = parse_url((string) $config['siteUrl'], PHP_URL_HOST) ?: 'localhost';

    $requested = (string) $config['smtpSecure'];
    $secure    = in_array($requested, ['tls', 'none'], true) ? $requested : 'ssl';

    /*
     * 'none' ist ausschließlich für die Selbstprüfung da und wird hier
     * hart auf die Loopback-Adresse begrenzt.
     *
     * Ohne diesen Riegel wäre die Einstellung eine Falle: Wer sie einmal
     * zum Testen setzt und stehen lässt, schickt das Postfach-Passwort
     * unverschlüsselt durchs Netz. Lieber ein Versand, der abbricht, als
     * einer, der die Zugangsdaten preisgibt.
     */
    $plainHosts = ['127.0.0.1', '::1', 'localhost'];
    if ($secure === 'none' && !in_array((string) $config['smtpHost'], $plainHosts, true)) {
        return [
            'ok'    => false,
            'error' => 'Konfiguration: unverschluesselter Versand ist nur zur Loopback-Adresse erlaubt',
        ];
    }

    /* Zertifikat wird geprüft. Ein Mailserver, dessen Zertifikat nicht
       stimmt, ist keine Verbindung wert – auch nicht für eine Anfrage. */
    $context = stream_context_create([
        'ssl' => ['verify_peer' => true, 'verify_peer_name' => true, 'SNI_enabled' => true],
    ]);

    $socket = @stream_socket_client(
        ($secure === 'ssl' ? 'ssl://' : 'tcp://') . $config['smtpHost'] . ':' . (int) $config['smtpPort'],
        $errno,
        $errstr,
        $timeout,
        STREAM_CLIENT_CONNECT,
        $context
    );
    if (!$socket) {
        return ['ok' => false, 'error' => 'Verbindung: ' . trim((string) $errstr)];
    }
    stream_set_timeout($socket, $timeout);

    $ok = smtpCommand($socket, '', '220', 'Begruessung', $error)
        && smtpCommand($socket, 'EHLO ' . $host, '250', 'EHLO', $error);

    if ($ok && $secure === 'tls') {
        $ok = smtpCommand($socket, 'STARTTLS', '220', 'STARTTLS', $error);
        if ($ok && !@stream_socket_enable_crypto($socket, true, STREAM_CRYPTO_METHOD_TLS_CLIENT)) {
            $ok    = false;
            $error = 'STARTTLS: Verschluesselung konnte nicht aufgebaut werden';
        }
        if ($ok) {
            $ok = smtpCommand($socket, 'EHLO ' . $host, '250', 'EHLO nach STARTTLS', $error);
        }
    }

    if ($ok && (string) $config['smtpUser'] !== '') {
        $ok = smtpCommand($socket, 'AUTH LOGIN', '334', 'AUTH', $error)
            && smtpCommand($socket, base64_encode((string) $config['smtpUser']), '334', 'Benutzer', $error)
            && smtpCommand($socket, base64_encode((string) $config['smtpPass']), '235', 'Anmeldung', $error);
    }

    if ($ok) {
        $ok = smtpCommand($socket, 'MAIL FROM:<' . $fromAddress . '>', '250', 'MAIL FROM', $error)
            && smtpCommand($socket, 'RCPT TO:<' . $to . '>', '250', 'RCPT TO', $error)
            && smtpCommand($socket, 'DATA', '354', 'DATA', $error);
    }

    if ($ok) {
        $nachricht = mimeNachricht($body, $anhaenge);
        $headers   = [
            'Date: ' . date('r'),
            'Message-ID: <' . headerSafe($ref) . '@' . $host . '>',
            'From: ' . mimeHeader($fromName) . ' <' . $fromAddress . '>',
            'To: <' . $to . '>',
            'Subject: ' . mimeHeader($subject),
            'MIME-Version: 1.0',
            ...$nachricht['headers'],
            'X-Anfrage-Referenz: ' . headerSafe($ref),
        ];
        if ($replyTo !== '') {
            $headers[] = 'Reply-To: <' . headerSafe($replyTo) . '>';
        }

        $ok = smtpSchreiben($socket, implode("\r\n", $headers) . "\r\n\r\n" . $nachricht['content'] . "\r\n.\r\n");
        if (!$ok) {
            $error = 'Uebertragung: Verbindung beim Senden abgebrochen';
        }
    }

    if ($ok) {
        // Anhänge prüft der Mailserver auf Schadcode, bevor er antwortet.
        if ($anhaenge !== []) {
            stream_set_timeout($socket, max($timeout, 30));
        }
        $ok = smtpCommand($socket, '', '250', 'Annahme', $error);
    }

    @fwrite($socket, "QUIT\r\n");
    @fclose($socket);

    return ['ok' => $ok, 'error' => $error];
}

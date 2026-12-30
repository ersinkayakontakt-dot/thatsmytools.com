<?php
/**
 * FOTOS FÜR DIE ANFRAGE-MAIL
 * ==========================
 * Bereitet die gespeicherten Fotos als Anhang vor (MAIL-2026-02, E-019).
 *
 * Die Originale bleiben unverändert auf dem Server. An die Mail kommen
 * verkleinerte Kopien, aus drei Gründen:
 *   - Zwölf Handyfotos haben leicht 50 MB, Mailserver nehmen meist
 *     höchstens 10 bis 35 MB an.
 *   - Das Postfach hat begrenzten Platz. Ist es voll, geht die nächste
 *     Anfrage verloren.
 *   - Beim Neuzeichnen fallen die Metadaten weg, darunter der Aufnahmeort.
 *
 * Kein Foto darf den Versand verhindern: Was sich nicht verkleinern lässt
 * (HEIC, sehr große Bilder), kommt im Original mit, solange Platz ist. Der
 * Rest wird in der Mail als fehlend genannt.
 *
 * Hier liegen nur Funktionen, nichts läuft beim Einbinden.
 *
 * VORAUSSETZUNG: PHP 8.0 oder neuer. GD und EXIF sind erwünscht, nicht nötig.
 */

declare(strict_types=1);

/** Längste Kante der Kopie in Pixeln. Reicht, um Räume und Möbel zu beurteilen. */
const SH24_FOTO_KANTE = 1600;
const SH24_FOTO_QUALITAET = 80;

/**
 * Obergrenze beim Versand über mail(). Postfix nimmt ohne eigene Einstellung
 * 10 MB je Nachricht an; base64 macht aus 7 MB rund 9,6 MB. Eine zu große
 * Mail meldet mail() womöglich trotzdem als übergeben – sie wäre dann weg.
 */
const SH24_FOTO_MAX_MAILFUNKTION = 7 * 1024 * 1024;

/** Speichergrenze von PHP in Byte, 0 = unbegrenzt. */
function sh24_speichergrenze(): int
{
    $wert = trim((string) ini_get('memory_limit'));
    $zahl = (int) $wert;
    if ($zahl <= 0) {
        return 0;
    }
    return match (strtolower(substr($wert, -1))) {
        'g' => $zahl * 1024 ** 3,
        'm' => $zahl * 1024 ** 2,
        'k' => $zahl * 1024,
        default => $zahl,
    };
}

/**
 * Passt das entpackte Bild in den Speicher?
 *
 * Ohne diese Prüfung bricht PHP bei einem sehr großen Bild mitten in der
 * Verarbeitung ab, und die Kundschaft sähe einen Serverfehler, obwohl die
 * Anfrage gespeichert ist. Entscheidend sind die Pixel, nicht die Dateigröße:
 * Wenige Kilobyte können entpackt Gigabytes werden.
 */
function sh24_foto_passt_in_speicher(int $breite, int $hoehe): bool
{
    $grenze = sh24_speichergrenze();
    if ($breite < 1 || $hoehe < 1 || $breite * $hoehe > 120_000_000) {
        return false;
    }
    // 5 Byte je Pixel, zwei Kopien in Zielgröße (Verkleinern, Drehen), Reserve.
    $bedarf = $breite * $hoehe * 5 + 2 * SH24_FOTO_KANTE ** 2 * 5 + 32 * 1024 ** 2;
    return $grenze === 0 || memory_get_usage() + $bedarf < $grenze;
}

/** Verkleinerte JPEG-Kopie als Zeichenkette, null wenn das nicht möglich ist. */
function sh24_foto_verkleinern(string $pfad): ?string
{
    if (!function_exists('imagecreatetruecolor') || !function_exists('imagejpeg')) {
        return null;
    }
    $info = @getimagesize($pfad);
    if ($info === false || !sh24_foto_passt_in_speicher((int) $info[0], (int) $info[1])) {
        return null;
    }
    $laden = [
        IMAGETYPE_JPEG => 'imagecreatefromjpeg',
        IMAGETYPE_PNG  => 'imagecreatefrompng',
        IMAGETYPE_WEBP => 'imagecreatefromwebp',
    ][$info[2]] ?? '';
    if ($laden === '' || !function_exists($laden)) {
        return null;
    }
    $quelle = @$laden($pfad);
    if ($quelle === false) {
        return null;
    }

    $breite = imagesx($quelle);
    $hoehe  = imagesy($quelle);
    $faktor = min(1, SH24_FOTO_KANTE / max($breite, $hoehe));
    $zielB  = max(1, (int) round($breite * $faktor));
    $zielH  = max(1, (int) round($hoehe * $faktor));

    $ziel = imagecreatetruecolor($zielB, $zielH);
    if ($ziel === false) {
        return null;
    }
    // JPEG kennt keine Transparenz, ohne Grundfläche würde sie schwarz.
    imagefill($ziel, 0, 0, (int) imagecolorallocate($ziel, 255, 255, 255));
    imagecopyresampled($ziel, $quelle, 0, 0, 0, 0, $zielB, $zielH, $breite, $hoehe);
    unset($quelle);

    // Handys speichern Hochformat oft quer und vermerken die Drehung nur in
    // den Metadaten. Die fallen gleich weg, also hier tatsächlich drehen.
    $lage = 1;
    if ($info[2] === IMAGETYPE_JPEG && function_exists('exif_read_data')) {
        $exif = @exif_read_data($pfad);
        $lage = is_array($exif) ? (int) ($exif['Orientation'] ?? 1) : 1;
    }
    $winkel = [3 => 180, 4 => 180, 5 => 270, 6 => 270, 7 => 90, 8 => 90][$lage] ?? 0;
    if ($winkel !== 0) {
        $gedreht = imagerotate($ziel, $winkel, 0);
        if ($gedreht === false) {
            return null;
        }
        $ziel = $gedreht;
    }
    if (in_array($lage, [2, 4, 5, 7], true)) {
        imageflip($ziel, IMG_FLIP_HORIZONTAL);
    }

    ob_start();
    $ok    = imagejpeg($ziel, null, SH24_FOTO_QUALITAET);
    $daten = (string) ob_get_clean();
    return $ok && $daten !== '' ? $daten : null;
}

/**
 * Stellt die Anhänge zusammen.
 *
 * Nach Ablauf der Zeit wird nicht mehr verkleinert, nur noch angehängt: Die
 * Kundschaft wartet währenddessen auf die Bestätigungsseite.
 *
 * @param list<string> $pfade gespeicherte Originale
 * @return array{anhaenge: list<array{name: string, type: string, data: string, original: string}>, fehlend: list<string>}
 */
function sh24_fotos_fuer_mail(array $pfade, string $ref, int $maxBytes, float $maxSekunden = 20.0): array
{
    $typen    = ['jpg' => 'image/jpeg', 'png' => 'image/png', 'webp' => 'image/webp', 'heic' => 'image/heic', 'heif' => 'image/heif'];
    $anhaenge = [];
    $fehlend  = [];
    $summe    = 0;
    $ende     = microtime(true) + $maxSekunden;

    foreach (array_values($pfade) as $i => $pfad) {
        $datei  = basename($pfad);
        $nummer = preg_match('/-(\d{2})\.[a-z]+$/', $datei, $m) === 1 ? $m[1] : sprintf('%02d', $i + 1);
        $endung = 'jpg';
        $daten  = microtime(true) < $ende ? sh24_foto_verkleinern($pfad) : null;
        if ($daten === null) {
            $endung  = strtolower(pathinfo($datei, PATHINFO_EXTENSION));
            $groesse = (int) @filesize($pfad);
            $daten   = isset($typen[$endung]) && $groesse > 0 && $summe + $groesse <= $maxBytes
                ? (string) @file_get_contents($pfad)
                : '';
        }
        if ($daten === '' || $summe + strlen($daten) > $maxBytes) {
            $fehlend[] = $datei;
            continue;
        }
        $summe += strlen($daten);
        $anhaenge[] = [
            'name'     => $ref . '-' . $nummer . '.' . $endung,
            'type'     => $typen[$endung],
            'data'     => $daten,
            'original' => $datei,
        ];
    }
    return ['anhaenge' => $anhaenge, 'fehlend' => $fehlend];
}

/**
 * Kürzt fertige Anhänge auf eine kleinere Obergrenze, für den Versand über mail().
 *
 * @return array{0: list<array{name: string, type: string, data: string, original: string}>, 1: list<string>} Anhänge und fehlende Dateien
 */
function sh24_fotos_begrenzen(array $anhaenge, array $fehlend, int $maxBytes): array
{
    $behalten = [];
    $summe    = 0;
    foreach ($anhaenge as $anhang) {
        if ($summe + strlen($anhang['data']) > $maxBytes) {
            $fehlend[] = $anhang['original'];
            continue;
        }
        $summe += strlen($anhang['data']);
        $behalten[] = $anhang;
    }
    return [$behalten, $fehlend];
}

/**
 * Abschnitt „Fotos“ der Mail. Nennt jedes gespeicherte Foto genau einmal,
 * damit auffällt, wenn eines nur auf dem Server liegt.
 *
 * @return list<string>
 */
function sh24_foto_zeilen(array $anhaenge, array $fehlend): array
{
    $zeilen = ['Übernommen:      ' . (count($anhaenge) + count($fehlend))];
    if ($anhaenge !== []) {
        $zeilen[] = 'Im Anhang:       ' . count($anhaenge) . ' (verkleinerte Kopien, Originale auf dem Server)';
        foreach ($anhaenge as $anhang) {
            $zeilen[] = '  ' . $anhang['name'] . '  (Server: ' . $anhang['original'] . ')';
        }
    }
    if ($fehlend !== []) {
        $zeilen[] = 'NICHT im Anhang: ' . count($fehlend) . ' (liegen nur auf dem Server)';
        foreach ($fehlend as $datei) {
            $zeilen[] = '  ' . $datei;
        }
    }
    return $zeilen;
}

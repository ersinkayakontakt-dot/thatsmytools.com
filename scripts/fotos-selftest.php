<?php
/**
 * Einheitsfälle für public/api/lib/fotos.php (MAIL-2026-02).
 * Läuft als Teil von: npm run audit:mail:selftest
 *
 * ALLE BILDER SIND ERZEUGT, keine echten Fotos.
 */
declare(strict_types=1);

require __DIR__ . '/../public/api/lib/fotos.php';

$tmp = sys_get_temp_dir() . '/sh24-fotos-' . bin2hex(random_bytes(4));
mkdir($tmp, 0700);
$bestanden = 0;

function pruefe(bool $ok, string $name): void
{
    global $bestanden;
    if (!$ok) {
        fwrite(STDERR, "  FEHLGESCHLAGEN  $name\n");
        exit(1);
    }
    echo "  bestanden       $name\n";
    $bestanden++;
}

/** JPEG mit vier farbigen Vierteln: oben links rot, oben rechts grün, unten links blau, unten rechts weiß. */
function viertel(int $b, int $h): GdImage
{
    $im = imagecreatetruecolor($b, $h);
    $farben = [[200, 0, 0], [0, 200, 0], [0, 0, 200], [255, 255, 255]];
    foreach ($farben as $i => [$r, $g, $bl]) {
        $x = ($i % 2) * intdiv($b, 2);
        $y = intdiv($i, 2) * intdiv($h, 2);
        imagefilledrectangle($im, $x, $y, $x + intdiv($b, 2), $y + intdiv($h, 2), imagecolorallocate($im, $r, $g, $bl));
    }
    return $im;
}

/** Setzt einen EXIF-Block mit Lageangabe und einem auffälligen Text ein. */
function mitExif(string $jpeg, int $lage): string
{
    $text = "GEHEIMER-AUFNAHMEORT\0";
    $tiff = "II*\0" . pack('V', 8) . pack('v', 2)
        . pack('vvVV', 0x010E, 2, strlen($text), 38)
        . pack('vvVV', 0x0112, 3, 1, $lage)
        . pack('V', 0) . $text;
    $app1 = "Exif\0\0" . $tiff;
    return substr($jpeg, 0, 2) . "\xFF\xE1" . pack('n', strlen($app1) + 2) . $app1 . substr($jpeg, 2);
}

function alsJpeg(GdImage $im): string
{
    ob_start();
    imagejpeg($im, null, 95);
    return (string) ob_get_clean();
}

/** Nächste Grundfarbe an einer Stelle: R, G, B oder W. */
function farbe(GdImage $im, int $x, int $y): string
{
    $c = imagecolorat($im, $x, $y);
    [$r, $g, $b] = [($c >> 16) & 255, ($c >> 8) & 255, $c & 255];
    if ($r > 180 && $g > 180 && $b > 180) {
        return 'W';
    }
    return $r > 120 ? 'R' : ($g > 120 ? 'G' : ($b > 120 ? 'B' : '?'));
}

function ecken(GdImage $im): string
{
    [$b, $h] = [imagesx($im), imagesy($im)];
    return farbe($im, 5, 5) . farbe($im, $b - 6, 5) . farbe($im, 5, $h - 6) . farbe($im, $b - 6, $h - 6);
}

pruefe(function_exists('imagecreatetruecolor') && function_exists('exif_read_data'), 'GD und EXIF sind geladen (für diese Prüfung nötig)');

// 1. Verkleinern
file_put_contents("$tmp/gross.jpg", alsJpeg(viertel(4000, 3000)));
$bild = imagecreatefromstring((string) sh24_foto_verkleinern("$tmp/gross.jpg"));
pruefe([imagesx($bild), imagesy($bild)] === [1600, 1200] && ecken($bild) === 'RGBW', 'großes Foto wird auf 1600 Pixel verkleinert, Seitenverhältnis bleibt');

file_put_contents("$tmp/klein.jpg", alsJpeg(viertel(800, 600)));
$bild = imagecreatefromstring((string) sh24_foto_verkleinern("$tmp/klein.jpg"));
pruefe([imagesx($bild), imagesy($bild)] === [800, 600], 'kleines Foto wird nicht vergrößert');

// 2. Alle acht Lagen nach EXIF. Aus dem aufrechten Bild entsteht das gespeicherte.
[$b, $h] = [160, 80];
$aufrecht = viertel($b, $h);
$quelle = [ // Pixel (x,y) des aufrechten Bildes liegt gespeichert an ...
    1 => fn($x, $y) => [$x, $y],
    2 => fn($x, $y) => [$b - 1 - $x, $y],
    3 => fn($x, $y) => [$b - 1 - $x, $h - 1 - $y],
    4 => fn($x, $y) => [$x, $h - 1 - $y],
    5 => fn($x, $y) => [$y, $x],
    6 => fn($x, $y) => [$y, $b - 1 - $x],
    7 => fn($x, $y) => [$h - 1 - $y, $b - 1 - $x],
    8 => fn($x, $y) => [$h - 1 - $y, $x],
];
$falsch = [];
foreach ($quelle as $lage => $ort) {
    $gespeichert = $lage < 5 ? imagecreatetruecolor($b, $h) : imagecreatetruecolor($h, $b);
    for ($x = 0; $x < $b; $x++) {
        for ($y = 0; $y < $h; $y++) {
            [$sx, $sy] = $ort($x, $y);
            imagesetpixel($gespeichert, $sx, $sy, imagecolorat($aufrecht, $x, $y));
        }
    }
    file_put_contents("$tmp/lage$lage.jpg", mitExif(alsJpeg($gespeichert), $lage));
    $bild = imagecreatefromstring((string) sh24_foto_verkleinern("$tmp/lage$lage.jpg"));
    if ([imagesx($bild), imagesy($bild), ecken($bild)] !== [$b, $h, 'RGBW']) {
        $falsch[] = $lage . ':' . imagesx($bild) . 'x' . imagesy($bild) . ' ' . ecken($bild);
    }
}
pruefe($falsch === [], 'gedrehte Handyfotos stehen in allen acht Lagen aufrecht ' . implode(', ', $falsch));

// 3. Metadaten
$original = (string) file_get_contents("$tmp/lage6.jpg");
$kopie = (string) sh24_foto_verkleinern("$tmp/lage6.jpg");
pruefe(str_contains($original, 'GEHEIMER-AUFNAHMEORT') && !str_contains($kopie, 'GEHEIMER-AUFNAHMEORT') && !str_contains($kopie, 'Exif'), 'Metadaten des Originals stehen nicht in der Kopie');
pruefe($original === file_get_contents("$tmp/lage6.jpg"), 'Original bleibt unverändert');

// 4. PNG mit Transparenz
$png = imagecreatetruecolor(100, 100);
imagesavealpha($png, true);
imagefill($png, 0, 0, imagecolorallocatealpha($png, 0, 0, 0, 127));
imagepng($png, "$tmp/durchsichtig.png");
pruefe(farbe(imagecreatefromstring((string) sh24_foto_verkleinern("$tmp/durchsichtig.png")), 50, 50) === 'W', 'durchsichtige Flächen werden weiß, nicht schwarz');

// 5. Kleine Datei, riesige Fläche: nur der Kopf wird gefälscht
$bombe = (string) file_get_contents("$tmp/durchsichtig.png");
$kopf = 'IHDR' . pack('NN', 30000, 30000) . substr($bombe, 24, 5);
file_put_contents("$tmp/a-01.png", substr($bombe, 0, 12) . $kopf . pack('N', crc32($kopf)) . substr($bombe, 33));
pruefe(sh24_foto_verkleinern("$tmp/a-01.png") === null, 'riesiges Bild wird abgelehnt, statt den Speicher zu sprengen');
ini_set('memory_limit', '64M');
pruefe(!sh24_foto_passt_in_speicher(4000, 3000) && sh24_foto_passt_in_speicher(1000, 800), 'Speichergrenze des Servers wird beachtet');
ini_set('memory_limit', '512M');
pruefe(sh24_foto_passt_in_speicher(8064, 6048), '48-Megapixel-Foto passt in die 512 MB des Live-Servers');

// 6. Obergrenze, Reihenfolge, Namen
foreach (['b-01.heic' => 900, 'b-02.heic' => 900, 'b-03.heic' => 900, 'b-04.heic' => 100] as $name => $kb) {
    file_put_contents("$tmp/$name", random_bytes($kb * 1024));
}
$pfade = ["$tmp/b-01.heic", "$tmp/b-02.heic", "$tmp/b-03.heic", "$tmp/b-04.heic"];
$paket = sh24_fotos_fuer_mail($pfade, 'SH-260101-ABCDE', 2000 * 1024);
pruefe(array_column($paket['anhaenge'], 'name') === ['SH-260101-ABCDE-01.heic', 'SH-260101-ABCDE-02.heic', 'SH-260101-ABCDE-04.heic'] && $paket['fehlend'] === ['b-03.heic'], 'Obergrenze gilt für alle zusammen, kleinere Fotos rücken nach');
pruefe($paket['anhaenge'][0]['data'] === file_get_contents($pfade[0]) && $paket['anhaenge'][0]['type'] === 'image/heic', 'HEIC geht unverändert als Original mit');

[$behalten, $rest] = sh24_fotos_begrenzen($paket['anhaenge'], $paket['fehlend'], 1100 * 1024);
pruefe(array_column($behalten, 'original') === ['b-01.heic', 'b-04.heic'] && $rest === ['b-03.heic', 'b-02.heic'], 'Kürzen für den Ersatzweg nennt jedes weggelassene Foto');

copy("$tmp/gross.jpg", "$tmp/c-07.jpg");
$paket = sh24_fotos_fuer_mail(["$tmp/c-07.jpg"], 'SH-X', 50 * 1024 ** 2, 0.0);
pruefe($paket['anhaenge'][0]['data'] === file_get_contents("$tmp/c-07.jpg") && $paket['anhaenge'][0]['name'] === 'SH-X-07.jpg', 'nach Ablauf der Zeit wird das Original angehängt');
$paket = sh24_fotos_fuer_mail(["$tmp/gibt-es-nicht-01.jpg", "$tmp/c-07.jpg"], 'SH-X', 50 * 1024 ** 2);
pruefe($paket['fehlend'] === ['gibt-es-nicht-01.jpg'] && count($paket['anhaenge']) === 1, 'fehlende Datei stört die übrigen nicht');

// 7. Text der Mail
$text = implode("\n", sh24_foto_zeilen($paket['anhaenge'], $paket['fehlend']));
pruefe(str_contains($text, 'Übernommen:      2') && str_contains($text, 'SH-X-07.jpg  (Server: c-07.jpg)') && str_contains($text, 'NICHT im Anhang: 1'), 'Mailtext nennt angehängte und fehlende Fotos');
pruefe(sh24_foto_zeilen([], []) === ['Übernommen:      0'], 'ohne Fotos bleibt es bei einer Zeile');

array_map('unlink', glob("$tmp/*") ?: []);
rmdir($tmp);
echo "$bestanden Fälle zu Fotos bestanden\n";

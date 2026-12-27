<?php
// Läuft auf dem Server bei Bluehost, alle fünf Minuten (Cron-Job in cPanel).
// Holt die fertige Website aus dem Zweig "live" bei GitHub und legt sie in den Ordner der Website.
// Diese Datei liegt auf dem Server AUSSERHALB des Website-Ordners. Hier im Projekt ist sie nur zur Ansicht.
// Aufruf: php abholen.php /home4/joergbre/neu.joergbremer.com
$projekt = 'joergbremer/Website';
$ziel = rtrim($argv[1] ?? '', '/');
if (PHP_SAPI !== 'cli' || $ziel === '' || !is_dir($ziel)) { fwrite(STDERR, "Ordner fehlt\n"); exit(1); }
$bleibt = ['api/geheim.php', '.well-known', 'cgi-bin', '.stand', 'error_log', '.ftpquota'];

function holen($url, $datei = null) {
  $c = curl_init($url);
  curl_setopt_array($c, [CURLOPT_FOLLOWLOCATION => true, CURLOPT_TIMEOUT => 120, CURLOPT_USERAGENT => 'joergbremer-website', CURLOPT_FAILONERROR => true]);
  if ($datei) { $f = fopen($datei, 'w'); curl_setopt($c, CURLOPT_FILE, $f); } else curl_setopt($c, CURLOPT_RETURNTRANSFER, true);
  $r = curl_exec($c); $ok = $r !== false; curl_close($c); if ($datei) fclose($f);
  return $ok ? $r : false;
}
function sag($t) { echo date('d.m. H:i:s') . ' ' . $t . "\n"; }
function weg($p) { if (is_dir($p) && !is_link($p)) { foreach (array_diff(scandir($p), ['.', '..']) as $x) weg("$p/$x"); rmdir($p); } elseif (file_exists($p) || is_link($p)) unlink($p); }
function liste($d, $vor = '') { $l = []; foreach (array_diff(scandir($d), ['.', '..']) as $x) { $r = $vor . $x; if (is_dir("$d/$x")) { $l[$r] = 'd'; $l += liste("$d/$x", "$r/"); } else $l[$r] = 'f'; } return $l; }
function geschuetzt($r, $bleibt) { foreach ($bleibt as $b) if ($r === $b || strpos($r, "$b/") === 0 || strpos($b, "$r/") === 0) return true; return false; }

$stand = trim((string)holen("https://raw.githubusercontent.com/$projekt/live/stand.txt?" . time()));
if (!preg_match('/^[0-9a-f]{40}$/', $stand)) { sag('GitHub nicht erreichbar oder noch nichts da'); exit(0); }                       // noch nichts da oder GitHub nicht erreichbar
if (trim((string)@file_get_contents("$ziel/.stand")) === $stand) exit(0);   // schon aktuell

$tmp = sys_get_temp_dir() . '/jb-live-' . getmypid(); weg($tmp); mkdir($tmp);
// Den Zweig "live" holen. Liefert GitHub noch den vorigen Stand aus, beim nächsten Lauf wieder versuchen.
if (!holen("https://codeload.github.com/$projekt/zip/refs/heads/live?" . $stand, "$tmp/live.zip")) { sag("Herunterladen fehlgeschlagen ($stand)"); weg($tmp); exit(1); }
$zip = new ZipArchive; if ($zip->open("$tmp/live.zip") !== true) { sag('Paket lässt sich nicht öffnen'); weg($tmp); exit(1); }
$zip->extractTo("$tmp/neu"); $zip->close();
$ordner = glob("$tmp/neu/*", GLOB_ONLYDIR); $neu = $ordner[0] ?? '';
// Nur übernehmen, wenn es wirklich die Website ist und zum erwarteten Stand passt.
$imPaket = $neu ? trim((string)@file_get_contents("$neu/stand.txt")) : '';
if (!$neu || !is_file("$neu/index.html") || !preg_match('/^[0-9a-f]{40}$/', $imPaket)) { sag('Paket ist unvollständig'); weg($tmp); exit(1); }
// Das Paket zählt. Weicht es von der Ankündigung ab, ist eine der beiden Quellen kurz veraltet. Dann gilt, was im Paket steht.
if ($imPaket !== $stand) sag("Ankündigung $stand, Paket $imPaket");
$stand = $imPaket;
if (trim((string)@file_get_contents("$ziel/.stand")) === $stand) { weg($tmp); exit(0); }

$neueDateien = liste($neu);
foreach ($neueDateien as $r => $art) {
  if ($r === 'api/geheim.php') continue;   // die geheime Datei nie überschreiben
  if ($art === 'd') { if (!is_dir("$ziel/$r")) { weg("$ziel/$r"); mkdir("$ziel/$r", 0755, true); } }
  else { if (is_dir("$ziel/$r")) weg("$ziel/$r"); copy("$neu/$r", "$ziel/$r.neu~"); rename("$ziel/$r.neu~", "$ziel/$r"); }
}
$alte = liste($ziel); krsort($alte);
foreach ($alte as $r => $art) if (!isset($neueDateien[$r]) && !geschuetzt($r, $bleibt)) weg("$ziel/$r");
file_put_contents("$ziel/.stand", $stand);
sag("Neuer Stand $stand in $ziel");
weg($tmp);

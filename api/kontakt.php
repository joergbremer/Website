<?php
// Nimmt Nachrichten aus dem Kontaktformular an und leitet sie an Jörg Bremer weiter.
// Seine private Adresse steht NICHT in diesem Projekt. Sie liegt nur auf dem Server,
// in der Datei api/geheim.php (siehe README, Abschnitt Hosting).
header('Cache-Control: no-store');
header('X-Robots-Tag: noindex');
$json = strpos($_SERVER['HTTP_ACCEPT'] ?? '', 'application/json') !== false;
function antwort($ok, $text, $status) {
  global $json;
  if ($json) { http_response_code($status); header('Content-Type: application/json; charset=utf-8'); echo json_encode(['ok' => $ok, 'text' => $text]); }
  else { header('Location: ' . ($ok ? '/danke/' : '/#kontakt'), true, 303); }
  exit;
}
function sauber($s, $n) { return mb_substr(trim(preg_replace('/[\x00-\x08\x0b-\x1f\x7f]/u', '', (string)($s ?? ''))), 0, $n); }

if (($_SERVER['REQUEST_METHOD'] ?? '') !== 'POST') { http_response_code(405); exit('Nicht erlaubt'); }
$her = $_SERVER['HTTP_ORIGIN'] ?? '';
if ($her && parse_url($her, PHP_URL_HOST) !== preg_replace('/:\d+$/', '', $_SERVER['HTTP_HOST'] ?? '')) antwort(false, 'Nicht erlaubt.', 403);
if ((int)($_SERVER['CONTENT_LENGTH'] ?? 0) > 20000) antwort(false, 'Die Nachricht ist zu lang.', 413);

$name = preg_replace('/\s+/u', ' ', sauber($_POST['name'] ?? '', 100));
$mail = sauber($_POST['email'] ?? '', 200);
$text = sauber($_POST['nachricht'] ?? '', 5000);
// Spam: verstecktes Feld ausgefüllt, in unter 3 Sekunden abgeschickt oder viele Links. Der Absender merkt nichts.
$dauer = (int)($_POST['dauer'] ?? 99);
if (!empty($_POST['firma']) || $dauer < 3 || preg_match_all('/https?:\/\/|www\./i', $text) > 2) antwort(true, 'Danke!', 200);
if ($name === '' || $text === '') antwort(false, 'Bitte füllen Sie alle Felder aus.', 400);
if (!preg_match('/^[^\s@<>,;:"]+@[^\s@<>,;:"]+\.[^\s@<>,;:"]{2,}$/', $mail)) antwort(false, 'Bitte prüfen Sie Ihre E-Mail-Adresse.', 400);

// Höchstens 3 Nachrichten pro Minute von einer Adresse.
$datei = sys_get_temp_dir() . '/jb-kontakt-' . hash('sha256', $_SERVER['REMOTE_ADDR'] ?? 'x');
$zeiten = array_filter(array_map('intval', @file($datei) ?: []), fn($t) => $t > time() - 60);
if (count($zeiten) >= 3) antwort(false, 'Bitte warten Sie eine Minute und versuchen Sie es noch einmal.', 429);
$zeiten[] = time(); @file_put_contents($datei, implode("\n", $zeiten), LOCK_EX);

$geheim = @include __DIR__ . '/geheim.php';
$an = is_array($geheim) ? ($geheim['empfaenger'] ?? '') : '';
$von = is_array($geheim) ? ($geheim['absender'] ?? '') : '';
if (!$an || !$von) { error_log('Kontaktformular: api/geheim.php fehlt'); antwort(false, 'Das hat nicht geklappt. Bitte schreiben Sie auf Instagram.', 502); }

$betreff = '=?UTF-8?B?' . base64_encode('Website: Nachricht von ' . $name) . '?=';
$kopf = "From: Website Joerg Bremer <$von>\r\nReply-To: $mail\r\nMIME-Version: 1.0\r\nContent-Type: text/plain; charset=UTF-8\r\nContent-Transfer-Encoding: 8bit";
$inhalt = "$name hat über die Website geschrieben.\n\n$text\n\nAntworten an: $mail";
$senden = is_array($geheim) && isset($geheim['test']) ? $geheim['test'] : 'mail';
if (!$senden($an, $betreff, $inhalt, $kopf, "-f$von")) { error_log('Kontaktformular: Senden fehlgeschlagen'); antwort(false, 'Das hat nicht geklappt. Bitte schreiben Sie auf Instagram.', 502); }
antwort(true, 'Danke!', 200);

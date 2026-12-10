<?php

/**
 * Ecomed contact endpoint (S12, after nestos contact.php). The /contact/ request form posts here (JSON or
 * form-encoded, the no-JS fallback); mail goes over SMTP from the domain mailbox to the clinic, Reply-To = patient.
 *
 *   200 { ok: true }                                  sent (or a bot trap: no mail, no signal)
 *   405 { ok: false, error: "method_not_allowed" }
 *   422 { ok: false, error: "validation", fields: { name: "…" } }   Romanian messages
 *   429 { ok: false, error: "rate_limited" }
 *   500 { ok: false, error: "server_config" }   ·   502 { ok: false, error: "send_failed" }
 *
 * A no-JS post (form-encoded, Accept not JSON) is redirected to /contact/?trimis=1 (or ?eroare=1) instead.
 * Anti-spam: honeypot field `website`, a minimum time on the form (`t`, ms when the form was shown), and at most
 * 5 sends per IP per hour (a hashed IP in the system temp dir, dropped after an hour).
 * Secrets: contact.config.php (git-ignored), see deploy/contact.config.example.php in the repo. PHP 8.1+, PHPMailer in lib/.
 */

declare(strict_types=1);

date_default_timezone_set('Europe/Bucharest');   // the "Trimis:" time in the mail (servers often run on UTC)

const NEEDS = ['Medicină de familie', 'Kinetoterapie', 'Terapii beauty', 'Informații', 'Vouchere'];
const MIN_MS = 3000;
const LIMIT = 5;
const WINDOW = 3600;

$wantsJson = str_contains($_SERVER['HTTP_ACCEPT'] ?? '', 'application/json')
    || str_contains($_SERVER['CONTENT_TYPE'] ?? '', 'application/json');

function respond(int $status, array $payload): never
{
    global $wantsJson;
    if (!$wantsJson) {
        header('Location: /contact/?' . ($payload['ok'] ? 'trimis=1' : 'eroare=1') . '#formular', true, 303);
        exit;
    }
    http_response_code($status);
    header('Content-Type: application/json; charset=utf-8');
    header('X-Content-Type-Options: nosniff');
    header('Cache-Control: no-store');
    echo json_encode($payload, JSON_UNESCAPED_UNICODE);
    exit;
}

if (($_SERVER['REQUEST_METHOD'] ?? 'GET') !== 'POST') {
    respond(405, ['ok' => false, 'error' => 'method_not_allowed']);
}

$raw = file_get_contents('php://input') ?: '';
$data = json_decode($raw, true);
if (!is_array($data)) {
    $data = $_POST;
}
$field = static fn(string $k): string => trim((string) ($data[$k] ?? ''));

$need = $field('need');
$name = $field('name');
$email = $field('email');
$phone = $field('phone');
$consent = !empty($data['consent']) && $data['consent'] !== 'false';
$trap = $field('website');
$shownAt = (int) $field('t');

// bots: a filled honeypot, or a form sent faster than a person can (no-JS posts carry no `t`, so only checked when set)
if ($trap !== '' || ($shownAt > 0 && (int) (microtime(true) * 1000) - $shownAt < MIN_MS)) {
    respond(200, ['ok' => true]);
}

$errors = [];
if (!in_array($need, NEEDS, true)) {
    $errors['need'] = 'Alegeți de ce aveți nevoie.';
}
if (mb_strlen($name) < 2 || mb_strlen($name) > 100) {
    $errors['name'] = 'Scrieți numele dumneavoastră.';
}
if (!filter_var($email, FILTER_VALIDATE_EMAIL) || mb_strlen($email) > 150) {
    $errors['email'] = 'Adresa de e-mail nu pare corectă.';
}
$digits = preg_match_all('/\d/', $phone);
if ($digits < 9 || $digits > 15 || !preg_match('/^[\d\s+().-]+$/', $phone)) {
    $errors['phone'] = 'Numărul de telefon nu pare corect.';
}
if (!$consent) {
    $errors['consent'] = 'Avem nevoie de acordul dumneavoastră ca să vă putem răspunde.';
}
if ($errors) {
    respond(422, ['ok' => false, 'error' => 'validation', 'fields' => $errors]);
}

// rate limit: one small file per hashed IP, the send times of the last hour
$ip = $_SERVER['REMOTE_ADDR'] ?? '0';
$rlFile = sys_get_temp_dir() . '/ecomed-rl-' . hash('sha256', 'ecomed' . $ip);
$now = time();
$times = [];
if (is_file($rlFile)) {
    $times = array_filter(array_map('intval', explode(',', (string) file_get_contents($rlFile))), static fn($t) => $t > $now - WINDOW);
}
if (count($times) >= LIMIT) {
    respond(429, ['ok' => false, 'error' => 'rate_limited']);
}

$oneLine = static fn(string $v): string => str_replace(["\r", "\n"], ' ', $v);

$config = is_file(__DIR__ . '/contact.config.php') ? require __DIR__ . '/contact.config.php' : [];
$cfg = static fn(string $k, string $d = ''): string => isset($config[$k]) && $config[$k] !== '' ? (string) $config[$k] : $d;
$host = $cfg('smtp_host');
$user = $cfg('smtp_user');
$from = $cfg('mail_from', $user);
$to = $cfg('mail_to', 'cmgenmed@yahoo.com');
if ($host === '' || $from === '') {
    error_log('[contact.php] SMTP config missing.');
    respond(500, ['ok' => false, 'error' => 'server_config']);
}

if (!is_file(__DIR__ . '/lib/PHPMailer/src/PHPMailer.php')) {
    error_log('[contact.php] PHPMailer not found.');
    respond(500, ['ok' => false, 'error' => 'server_config']);
}
require __DIR__ . '/lib/PHPMailer/src/Exception.php';
require __DIR__ . '/lib/PHPMailer/src/PHPMailer.php';
require __DIR__ . '/lib/PHPMailer/src/SMTP.php';

$body = implode("\n", [
    'Cerere nouă de pe site',
    '',
    'De ce are nevoie: ' . $need,
    'Nume: ' . $name,
    'Telefon: ' . $phone,
    'E-mail: ' . $email,
    '',
    'Trimis: ' . date('d.m.Y H:i'),
    'Răspundeți direct la acest e-mail sau sunați pacientul.',
]);

try {
    $mail = new \PHPMailer\PHPMailer\PHPMailer(true);
    $mail->isSMTP();
    $mail->Host = $host;
    $mail->Port = (int) $cfg('smtp_port', '465');
    $mail->CharSet = 'UTF-8';
    if ($user !== '') {
        $mail->SMTPAuth = true;
        $mail->Username = $user;
        $mail->Password = $cfg('smtp_pass');
    }
    $secure = $cfg('smtp_secure', 'ssl');
    $mail->SMTPSecure = match ($secure) {
        'tls' => \PHPMailer\PHPMailer\PHPMailer::ENCRYPTION_STARTTLS,
        'none' => '',   // local tests against a fake SMTP server only, never on the server
        default => \PHPMailer\PHPMailer\PHPMailer::ENCRYPTION_SMTPS,
    };
    $mail->SMTPAutoTLS = $secure !== 'none';
    $mail->setFrom($from, 'Site Clinica Ecomed');
    foreach (array_filter(array_map('trim', explode(',', $to))) as $addr) {
        $mail->addAddress($addr);
    }
    $mail->addReplyTo($oneLine($email), $oneLine($name));
    $mail->Subject = $need . ' · ' . $oneLine($name);
    $mail->isHTML(false);
    $mail->Body = $body;
    $mail->send();
} catch (\Throwable $e) {
    error_log('[contact.php] send failed: ' . $e->getMessage());
    respond(502, ['ok' => false, 'error' => 'send_failed']);
}

$times[] = $now;
@file_put_contents($rlFile, implode(',', $times), LOCK_EX);
respond(200, ['ok' => true]);

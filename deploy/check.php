<?php

/**
 * One-off server check before the launch. Upload next to contact.php, open https://<host>/check.php,
 * read the result, then DELETE this file. Prints no secrets: only whether the config is there and filled.
 */

header('Content-Type: text/plain; charset=utf-8');
header('X-Robots-Tag: noindex');

$ok = static fn(bool $b): string => $b ? 'OK  ' : 'FAIL';
$cfgFile = __DIR__ . '/contact.config.php';
$cfg = is_file($cfgFile) ? (require $cfgFile) : null;
$tmp = sys_get_temp_dir();

$rows = [
    [version_compare(PHP_VERSION, '8.1.0', '>='), 'PHP ' . PHP_VERSION . ' (needs 8.1+)'],
    [extension_loaded('mbstring'), 'mbstring'],
    [extension_loaded('openssl'), 'openssl (SMTP over ssl/tls)'],
    [function_exists('filter_var'), 'filter'],
    [is_writable($tmp), 'temp dir writable (rate limit): ' . $tmp],
    [is_file(__DIR__ . '/lib/PHPMailer/src/PHPMailer.php'), 'lib/PHPMailer present'],
    [is_array($cfg), 'contact.config.php present'],
];
foreach (['smtp_host', 'smtp_user', 'smtp_pass', 'mail_to'] as $k) {
    $rows[] = [is_array($cfg) && !empty($cfg[$k]), "config '$k' filled"];
}

$host = is_array($cfg) && !empty($cfg['smtp_host']) ? $cfg['smtp_host'] : 'mail.' . preg_replace('/^(www|nou)\./', '', $_SERVER['HTTP_HOST'] ?? '');
$port = is_array($cfg) && !empty($cfg['smtp_port']) ? (int) $cfg['smtp_port'] : 465;
$prefix = $port === 465 ? 'ssl://' : '';
$errno = 0; $errstr = '';
$sock = @stream_socket_client($prefix . $host . ':' . $port, $errno, $errstr, 8);
$greet = $sock ? trim((string) fgets($sock, 512)) : '';
if ($sock) fclose($sock);
$rows[] = [(bool) $sock && str_starts_with($greet, '220'), "SMTP $host:$port reachable" . ($sock ? " ($greet)" : " ($errstr)")];

$fail = 0;
foreach ($rows as [$b, $label]) { echo $ok($b), '  ', $label, "\n"; $fail += $b ? 0 : 1; }
echo "\n", $fail ? "$fail problem(s). Send this page to Claude." : 'All good. Now DELETE check.php.', "\n";

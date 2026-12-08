<?php
/**
 * Contact form handler for bokonseptas.no (static Next.js site on Hostinger).
 *
 * Sends the "Kontakt oss" form to post@bokonseptas.no with PHP mail(),
 * the same way the old Elementor form did. Replies go straight to the visitor.
 *
 * Spam protection: hidden honeypot field, minimum fill-in time, per-IP rate limit.
 */

declare(strict_types=1);

const MAIL_TO      = 'post@bokonseptas.no';
const MAIL_FROM    = 'post@bokonseptas.no';   // must be a mailbox on this domain
const FROM_NAME    = 'BO KONSEPT AS';
const SUBJECT      = 'Ny melding fra "BO KONSEPT AS"';
const MAX_PER_HOUR = 5;
const MIN_SECONDS  = 3;

header('Content-Type: application/json; charset=utf-8');
header('X-Content-Type-Options: nosniff');
header('Cache-Control: no-store');

function respond(int $code, array $body): void
{
    http_response_code($code);
    echo json_encode($body, JSON_UNESCAPED_UNICODE);
    exit;
}

if (($_SERVER['REQUEST_METHOD'] ?? '') !== 'POST') {
    header('Allow: POST');
    respond(405, ['ok' => false, 'error' => 'method']);
}

// Only accept submissions coming from this website
$origin = $_SERVER['HTTP_ORIGIN'] ?? $_SERVER['HTTP_REFERER'] ?? '';
if ($origin !== '') {
    $host = parse_url($origin, PHP_URL_HOST) ?: '';
    $self = $_SERVER['HTTP_HOST'] ?? '';
    if ($host !== $self && !preg_match('/(^|\.)bokonseptas\.no$/', $host)) {
        respond(403, ['ok' => false, 'error' => 'origin']);
    }
}

$field = static function (string $key, int $max): string {
    $value = trim((string)($_POST[$key] ?? ''));
    return mb_substr($value, 0, $max);
};

// Bots: honeypot filled in, or form sent faster than a human can type.
// Answer "ok" so they do not retry.
if ($field('website', 200) !== '' || (int)$field('elapsed', 20) < MIN_SECONDS * 1000) {
    respond(200, ['ok' => true]);
}

$name    = $field('name', 120);
$email   = $field('email', 200);
$phone   = $field('phone', 40);
$message = $field('message', 5000);
$pageUrl = $field('page_url', 300);

if ($name === '' || $email === '' || $phone === '' || $message === '') {
    respond(422, ['ok' => false, 'error' => 'required']);
}
if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
    respond(422, ['ok' => false, 'error' => 'email']);
}

// Rate limit per IP address
$ip = $_SERVER['REMOTE_ADDR'] ?? 'unknown';
$rateFile = sys_get_temp_dir() . '/bk_contact_' . hash('sha256', $ip);
$now = time();
$hits = [];
if (is_file($rateFile)) {
    $hits = array_filter(
        (array)json_decode((string)file_get_contents($rateFile), true),
        static fn($t) => is_int($t) && $t > $now - 3600
    );
}
if (count($hits) >= MAX_PER_HOUR) {
    respond(429, ['ok' => false, 'error' => 'rate']);
}
$hits[] = $now;
@file_put_contents($rateFile, json_encode(array_values($hits)), LOCK_EX);

// No line breaks in header values (header injection)
$clean = static fn(string $v): string => str_replace(["\r", "\n", "%0a", "%0d"], ' ', $v);

$date = (new DateTime('now', new DateTimeZone('Europe/Oslo')));
$body = "Navn: {$name}\n"
      . "E-post: {$email}\n"
      . "Telefon: {$phone}\n"
      . "Melding:\n{$message}\n\n"
      . "---\n"
      . 'Dato: ' . $date->format('d.m.Y') . "\n"
      . 'Tid: ' . $date->format('H:i') . "\n"
      . "Side: {$pageUrl}\n"
      . 'Nettleser: ' . mb_substr((string)($_SERVER['HTTP_USER_AGENT'] ?? ''), 0, 300) . "\n"
      . "IP: {$ip}\n";

$headers = [
    'MIME-Version: 1.0',
    'Content-Type: text/plain; charset=UTF-8',
    'Content-Transfer-Encoding: 8bit',
    'From: =?UTF-8?B?' . base64_encode(FROM_NAME) . '?= <' . MAIL_FROM . '>',
    'Reply-To: =?UTF-8?B?' . base64_encode($clean($name)) . '?= <' . $clean($email) . '>',
    'X-Mailer: bokonseptas.no',
];

$sent = mail(
    MAIL_TO,
    '=?UTF-8?B?' . base64_encode(SUBJECT) . '?=',
    $body,
    implode("\r\n", $headers),
    '-f' . MAIL_FROM
);

if (!$sent) {
    error_log('bokonseptas contact form: mail() failed');
    respond(500, ['ok' => false, 'error' => 'mail']);
}

respond(200, ['ok' => true]);

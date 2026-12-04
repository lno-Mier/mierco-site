<?php
declare(strict_types=1);

/**
 * Contact form endpoint of the Mierco personal website.
 * Requirements: FR-08, FR-13, NFR-04, NFR-05, NFR-10, AC-08. Design: docs/03_design.md §3.4 and §7.
 *
 * Request:  POST /api/contact.php
 *           - JSON from the contact form script (public/js/contact-form.js), or
 *           - a normal form post from browsers without JavaScript.
 *           Fields: name, email, message, lang, website (honeypot), elapsed_ms (time on the page, JS only).
 * Response: JSON {"ok":true} or {"ok":false,"error":"<code>"} for JSON requests;
 *           a small translated HTML page for form posts.
 *           Error codes = keys of contact.result in site/src/i18n/*.json.
 *
 * Configuration: api/config.php (NOT in Git), created from site/server/config.example.php.
 */

ini_set('display_errors', '0');
error_reporting(E_ALL);

const LANGS = ['kk', 'ru', 'en'];
const MAX_BODY_BYTES = 10240;   // 10 KB is far more than 100 + 254 + 2000 characters
const MIN_FILL_MS = 3000;       // a human needs at least 3 s to fill in the form
const PER_IP_PER_HOUR = 5;      // rate limit per hashed IP address
const GLOBAL_PER_DAY = 100;     // protects the free database if many IPs are used
const RETENTION_DAYS = 90;      // privacy statement: messages are deleted after 90 days

header('X-Content-Type-Options: nosniff');
header('Cache-Control: no-store');
header('Referrer-Policy: same-origin');

$isJson = str_starts_with(strtolower((string) ($_SERVER['CONTENT_TYPE'] ?? '')), 'application/json');
$lang = 'en';

function h(string $text): string
{
    return htmlspecialchars($text, ENT_QUOTES | ENT_SUBSTITUTE, 'UTF-8');
}

/** Sends the response and stops. $error === null means success. */
function finish(int $status, ?string $error): void
{
    global $isJson, $lang;
    http_response_code($status);

    if ($isJson) {
        header('Content-Type: application/json; charset=utf-8');
        echo json_encode($error === null ? ['ok' => true] : ['ok' => false, 'error' => $error]);
        exit;
    }

    // Browsers without JavaScript: a minimal page in the visitor's language.
    $messages = [];
    $file = __DIR__ . '/contact-messages.json';
    if (is_readable($file)) {
        $decoded = json_decode((string) file_get_contents($file), true);
        $messages = is_array($decoded) ? $decoded : [];
    }
    $m = $messages[$lang] ?? ($messages['en'] ?? []);
    $text = $m['result'][$error ?? 'ok'] ?? ($error === null ? 'OK' : 'Error');
    $title = $m['title'] ?? 'Contact';
    $back = $m['back'] ?? 'Back';
    $altUrl = $error === null ? '' : (string) ($m['altUrl'] ?? '');
    $alternative = $altUrl === '' ? '' : '<p>' . h((string) ($m['alternative'] ?? '')) . ' <a href="' . h($altUrl) . '">'
        . h((string) preg_replace('~^https://~', '', $altUrl)) . '</a></p>';   // AC-08

    header('Content-Type: text/html; charset=utf-8');
    echo '<!DOCTYPE html><html lang="' . h($lang) . '"><head><meta charset="utf-8">'
        . '<meta name="viewport" content="width=device-width, initial-scale=1">'
        . '<title>' . h($title) . '</title><link rel="icon" href="/favicon.svg" type="image/svg+xml">'
        . '<style>body{margin:0;min-height:100vh;display:grid;place-items:center;padding:24px;'
        . 'background:#0e0f12;color:#f2f3f5;font:18px/1.6 system-ui,sans-serif}main{max-width:34rem}'
        . 'a{color:#c6f432}</style></head><body><main><h1>' . h($title) . '</h1><p>' . h($text) . '</p>'
        . $alternative . '<p><a href="/' . h($lang) . '/contact/">' . h($back) . '</a></p></main></body></html>';
    exit;
}

/** Number of characters in a UTF-8 string (works even if the mbstring extension is missing). */
function utf8_length(string $text): int
{
    return function_exists('mb_strlen') ? mb_strlen($text, 'UTF-8') : (int) preg_match_all('/./us', $text);
}

/** Returns a trimmed string field, or '' when it is missing or not a string. */
function field(array $input, string $key): string
{
    $value = $input[$key] ?? '';
    return is_string($value) ? trim($value) : '';
}

// ---------------------------------------------------------------- 1. Request shape
if (($_SERVER['REQUEST_METHOD'] ?? '') !== 'POST') {
    header('Allow: POST');
    finish(405, 'method');
}

if ((int) ($_SERVER['CONTENT_LENGTH'] ?? 0) > MAX_BODY_BYTES) {
    finish(413, 'validation');
}

if ($isJson) {
    $raw = (string) file_get_contents('php://input', false, null, 0, MAX_BODY_BYTES + 1);
    if (strlen($raw) > MAX_BODY_BYTES) {
        finish(413, 'validation');
    }
    $input = json_decode($raw, true);
    if (!is_array($input)) {
        finish(400, 'validation');
    }
} else {
    $input = $_POST;
}

$requestedLang = field($input, 'lang');
$lang = in_array($requestedLang, LANGS, true) ? $requestedLang : 'en';

// ---------------------------------------------------------------- 2. Anti-spam
if (field($input, 'website') !== '') {
    finish(400, 'spam');                       // honeypot filled: humans never see this field
}
if (array_key_exists('elapsed_ms', $input)) {  // sent only by the JS form; absent for no-JS posts
    $elapsed = filter_var($input['elapsed_ms'], FILTER_VALIDATE_INT);
    if ($elapsed === false || $elapsed < MIN_FILL_MS) {
        finish(400, 'spam');
    }
}

// ---------------------------------------------------------------- 3. Validation (authoritative)
$name = preg_replace('/\s+/u', ' ', preg_replace('/\p{C}/u', '', field($input, 'name')) ?? '') ?? '';
$name = trim($name);
$email = field($input, 'email');
$message = str_replace(["\r\n", "\r"], "\n", field($input, 'message'));
$message = preg_replace('/[^\P{C}\n\t]/u', '', $message) ?? '';   // drop control characters, keep \n and \t

$nameLength = utf8_length($name);
$messageLength = utf8_length($message);
$emailValid = strlen($email) <= 254
    && filter_var($email, FILTER_VALIDATE_EMAIL, FILTER_FLAG_EMAIL_UNICODE) !== false;

if ($nameLength < 2 || $nameLength > 100 || !$emailValid || $messageLength < 10 || $messageLength > 2000) {
    finish(422, 'validation');
}

// ---------------------------------------------------------------- 4. Storage
$configFile = __DIR__ . '/config.php';
$config = is_readable($configFile) ? require $configFile : null;
if (!is_array($config) || !isset($config['dsn'], $config['ip_salt'])) {
    error_log('contact.php: config.php is missing or incomplete');
    finish(500, 'server');
}

try {
    $pdo = new PDO($config['dsn'], $config['user'] ?? null, $config['password'] ?? null, [
        PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION,
        PDO::ATTR_EMULATE_PREPARES => false,
    ]);

    // The IP address itself is never stored: only a salted SHA-256 hash, used for the rate limit.
    $ipHash = hash('sha256', (string) ($_SERVER['REMOTE_ADDR'] ?? '') . '|' . $config['ip_salt']);
    $now = time();

    // Retention (FR-13): runs before the rate limit, so a rejected message also cleans up old rows.
    $purge = $pdo->prepare('DELETE FROM contact_messages WHERE created_at < ?');
    $purge->execute([gmdate('Y-m-d H:i:s', $now - RETENTION_DAYS * 86400)]);

    $count = $pdo->prepare('SELECT COUNT(*) FROM contact_messages WHERE ip_hash = ? AND created_at > ?');
    $count->execute([$ipHash, gmdate('Y-m-d H:i:s', $now - 3600)]);
    if ((int) $count->fetchColumn() >= PER_IP_PER_HOUR) {
        finish(429, 'rate_limited');
    }

    $count = $pdo->prepare('SELECT COUNT(*) FROM contact_messages WHERE created_at > ?');
    $count->execute([gmdate('Y-m-d H:i:s', $now - 86400)]);
    if ((int) $count->fetchColumn() >= GLOBAL_PER_DAY) {
        finish(429, 'rate_limited');
    }

    $insert = $pdo->prepare(
        'INSERT INTO contact_messages (created_at, lang, name, email, message, ip_hash) VALUES (?, ?, ?, ?, ?, ?)'
    );
    $insert->execute([gmdate('Y-m-d H:i:s', $now), $lang, $name, $email, $message, $ipHash]);
} catch (Throwable $e) {
    error_log('contact.php: ' . $e->getMessage());
    finish(500, 'server');
}

finish(201, null);

<?php
// One-time database check for the hosting setup. Upload to htdocs/api/, open it once in the browser.
// It prints only yes/no results and the driver's error number, never names, passwords or messages.
// It deletes itself as soon as everything works.
declare(strict_types=1);
ini_set('display_errors', '0');
header('Content-Type: text/plain; charset=utf-8');
header('Cache-Control: no-store');

$file = __DIR__ . '/config.php';
echo 'php: ', PHP_VERSION, "\n", 'config.php exists: ', is_readable($file) ? 'yes' : 'NO', "\n";
if (!is_readable($file)) {
    exit;
}
try {
    ob_start();
    $config = require $file;
    $leaked = ob_get_clean() !== '';
} catch (Throwable $e) {
    ob_end_clean();
    echo 'config.php: PHP ERROR on line ', $e->getLine(), "\n";
    exit;
}
echo 'text before <?php: ', $leaked ? 'YES (remove it)' : 'no', "\n";
echo 'returns an array: ', is_array($config) ? 'yes' : 'NO', "\n";
if (!is_array($config)) {
    exit;
}
foreach (['dsn', 'user', 'password', 'ip_salt'] as $key) {
    $value = (string) ($config[$key] ?? '');
    echo "$key: ", $value === '' ? 'MISSING' : (preg_match('/CHANGE_ME|XXX|if0_0000/', $value) ? 'STILL THE TEMPLATE VALUE' : 'set'), "\n";
}
try {
    $pdo = new PDO($config['dsn'] ?? '', $config['user'] ?? null, $config['password'] ?? null, [PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION]);
    echo "connection: ok\n";
    $pdo->query('SELECT id, created_at, lang, name, email, message, ip_hash FROM contact_messages LIMIT 1');
    echo "table contact_messages: ok\n";
    echo 'this file deleted: ', @unlink(__FILE__) ? 'yes' : 'NO, delete it by hand', "\n";
} catch (PDOException $e) {
    // 1045/1044 user, password or rights; 1049 database name; 2002 host name; 1146 table missing; 1054 column missing
    echo 'database error number: ', $e->errorInfo[1] ?? $e->getCode(), "\n";
}

<?php
// Template for htdocs/api/config.php on InfinityFree. Copy it, fill in the real values on the server
// (or locally right before uploading), and NEVER commit config.php (it is in .gitignore).
// Direct web access to config*.php is blocked by api/.htaccess; the file only returns an array.

return [
    // InfinityFree → Control Panel → MySQL Databases: host name, database name, user name, password.
    'dsn' => 'mysql:host=sqlXXX.infinityfree.com;dbname=if0_00000000_contact;charset=utf8mb4',
    'user' => 'if0_00000000',
    'password' => 'CHANGE_ME',

    // A long random secret (e.g. 40 random letters and digits) used to hash IP addresses for the rate limit.
    'ip_salt' => 'CHANGE_ME_TO_A_LONG_RANDOM_STRING',
];

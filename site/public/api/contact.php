<?php
// Contact endpoint placeholder for version 1. The real implementation (validation, anti-spam,
// rate limit, MySQL storage) is backlog item B-11 in iteration 2.
declare(strict_types=1);

header('Content-Type: application/json; charset=utf-8');
header('X-Content-Type-Options: nosniff');
http_response_code(501);
echo json_encode(['ok' => false, 'error' => 'not_implemented']);

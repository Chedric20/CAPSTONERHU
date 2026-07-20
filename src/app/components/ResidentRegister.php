<?php
// Alias to ResidentRegistration.php so '/resident/register' maps correctly
if (file_exists(__DIR__ . '/ResidentRegistration.php')) {
    include __DIR__ . '/ResidentRegistration.php';
    return;
}
// fallback
http_response_code(404);
echo "Not Found";

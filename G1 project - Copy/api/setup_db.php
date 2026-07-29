<?php
// G1 INTERNS WORKFORCE MANAGEMENT - AUTOMATED DATABASE SETUP & SEED SCRIPT

header('Content-Type: application/json; charset=UTF-8');
header('Access-Control-Allow-Origin: *');

$db_host = 'localhost';
$db_user = 'root';
$db_pass = '';
$db_name = 'g1_workforce_db';

try {
    // 1. Connect to MySQL server without selecting DB to ensure DB exists
    $pdo_root = new PDO("mysql:host={$db_host};charset=utf8mb4", $db_user, $db_pass, [
        PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION
    ]);

    $pdo_root->exec("CREATE DATABASE IF NOT EXISTS `{$db_name}` DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci");

    // 2. Connect to the database
    $pdo = new PDO("mysql:host={$db_host};dbname={$db_name};charset=utf8mb4", $db_user, $db_pass, [
        PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION,
        PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC
    ]);

    // 3. Read and execute schema.sql
    $schemaFile = __DIR__ . '/../schema.sql';
    if (file_exists($schemaFile)) {
        $sql = file_get_contents($schemaFile);
        $queries = array_filter(array_map('trim', explode(';', $sql)));

        foreach ($queries as $query) {
            if (!empty($query)) {
                $pdo->exec($query);
            }
        }
    }

    echo json_encode([
        'success' => true,
        'message' => 'Database g1_workforce_db and schema initialized successfully.'
    ]);
} catch (Exception $e) {
    http_response_code(500);
    echo json_encode([
        'success' => false,
        'message' => 'Database setup error: ' . $e->getMessage()
    ]);
}

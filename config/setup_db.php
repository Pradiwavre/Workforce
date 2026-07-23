<?php
header('Content-Type: text/html; charset=utf-8');

$host = '127.0.0.1';
$user = 'root';
$pass = '';

try {
    $pdo = new PDO("mysql:host=$host", $user, $pass, [
        PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION
    ]);
    
    $sql = file_get_contents(__DIR__ . '/database.sql');
    $pdo->exec($sql);
    
    echo "<h2 style='color: #207f5c; font-family: sans-serif;'>✓ SiteForge Database Setup Successfully Completed!</h2>";
    echo "<p style='font-family: sans-serif;'>Database <b>siteforge_db</b>, tables, and seed data have been initialized.</p>";
    echo "<p style='font-family: sans-serif;'><a href='index.php' style='padding: 10px 18px; background: #207f5c; color: white; border-radius: 6px; text-decoration: none;'>Launch SiteForge App →</a></p>";
} catch (Exception $e) {
    echo "<h2 style='color: #d9534f; font-family: sans-serif;'>✕ Database Setup Error</h2>";
    echo "<p style='font-family: sans-serif;'>Details: " . htmlspecialchars($e->getMessage()) . "</p>";
}

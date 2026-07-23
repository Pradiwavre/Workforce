<?php
require_once __DIR__ . '/../config/db.php';

$method = $_SERVER['REQUEST_METHOD'];

if ($method === 'GET') {
    $month = $_GET['month'] ?? date('Y-m'); // e.g. 2026-07
    $stmt = $pdo->prepare("SELECT worker_id, date_str, status FROM attendance WHERE date_str LIKE ?");
    $stmt->execute([$month . '-%']);
    $rows = $stmt->fetchAll();
    
    $attendanceMap = [];
    foreach ($rows as $row) {
        $key = $row['worker_id'] . '_' . $row['date_str'];
        $attendanceMap[$key] = $row['status'];
    }
    
    echo json_encode($attendanceMap);
    exit();
}

if ($method === 'POST') {
    $input = json_decode(file_get_contents('php://input'), true);
    $records = $input['attendance'] ?? [];
    
    if (empty($records)) {
        echo json_encode(['success' => true, 'updated' => 0]);
        exit();
    }
    
    $stmt = $pdo->prepare("
        INSERT INTO attendance (worker_id, date_str, status) 
        VALUES (?, ?, ?) 
        ON DUPLICATE KEY UPDATE status = VALUES(status)
    ");
    
    $count = 0;
    foreach ($records as $key => $status) {
        $parts = explode('_', $key, 2);
        if (count($parts) === 2) {
            $workerId = intval($parts[0]);
            $dateStr = $parts[1];
            $stmt->execute([$workerId, $dateStr, $status]);
            $count++;
        }
    }
    
    echo json_encode(['success' => true, 'updated' => $count]);
    exit();
}

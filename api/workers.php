<?php
require_once __DIR__ . '/../config/db.php';

$method = $_SERVER['REQUEST_METHOD'];

if ($method === 'GET') {
    $stmt = $pdo->query("SELECT id, name, phone, project_name AS project, joined, wage, leaves FROM workers ORDER BY id DESC");
    $workers = $stmt->fetchAll();
    echo json_encode($workers);
    exit();
}

$input = json_decode(file_get_contents('php://input'), true);

if ($method === 'POST') {
    $name = trim($input['name'] ?? '');
    $phone = trim($input['phone'] ?? '');
    $project = trim($input['project'] ?? '');
    $wage = floatval($input['wage'] ?? 0);
    $joined = $input['joined'] ?? date('Y-m-d');
    $leaves = intval($input['leaves'] ?? 0);
    
    if (!$name || !$project || $wage <= 0) {
        http_response_code(400);
        echo json_encode(['error' => 'Valid worker name, project, and wage are required.']);
        exit();
    }
    
    if (isset($input['id']) && $input['id'] > 0) {
        // Edit worker
        $stmt = $pdo->prepare("UPDATE workers SET name = ?, phone = ?, project_name = ?, wage = ?, leaves = ? WHERE id = ?");
        $stmt->execute([$name, $phone, $project, $wage, $leaves, $input['id']]);
        echo json_encode(['success' => true, 'id' => $input['id']]);
    } else {
        // Add new worker
        $stmt = $pdo->prepare("INSERT INTO workers (name, phone, project_name, joined, wage, leaves) VALUES (?, ?, ?, ?, ?, ?)");
        $stmt->execute([$name, $phone, $project, $joined, $wage, $leaves]);
        echo json_encode(['success' => true, 'id' => $pdo->lastInsertId()]);
    }
    exit();
}

if ($method === 'DELETE') {
    $id = intval($_GET['id'] ?? 0);
    if ($id > 0) {
        $stmt = $pdo->prepare("DELETE FROM workers WHERE id = ?");
        $stmt->execute([$id]);
        echo json_encode(['success' => true]);
        exit();
    }
    http_response_code(400);
    echo json_encode(['error' => 'Invalid worker ID.']);
    exit();
}

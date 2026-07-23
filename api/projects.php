<?php
require_once __DIR__ . '/../config/db.php';

$method = $_SERVER['REQUEST_METHOD'];

if ($method === 'GET') {
    $stmt = $pdo->query("SELECT id, name, location, progress, color FROM projects ORDER BY id ASC");
    $projects = $stmt->fetchAll();
    echo json_encode($projects);
    exit();
}

$input = json_decode(file_get_contents('php://input'), true);

if ($method === 'POST') {
    $name = trim($input['name'] ?? '');
    $location = trim($input['location'] ?? '');
    $progress = intval($input['progress'] ?? 0);
    $color = $input['color'] ?? '#207f5c';
    
    if (!$name || !$location) {
        http_response_code(400);
        echo json_encode(['error' => 'Project name and location are required.']);
        exit();
    }
    
    $stmt = $pdo->prepare("INSERT INTO projects (name, location, progress, color) VALUES (?, ?, ?, ?)");
    $stmt->execute([$name, $location, $progress, $color]);
    
    echo json_encode(['success' => true, 'id' => $pdo->lastInsertId()]);
    exit();
}

if ($method === 'DELETE') {
    $id = intval($_GET['id'] ?? 0);
    if ($id > 0) {
        $stmt = $pdo->prepare("DELETE FROM projects WHERE id = ?");
        $stmt->execute([$id]);
        echo json_encode(['success' => true]);
        exit();
    }
    http_response_code(400);
    echo json_encode(['error' => 'Invalid project ID.']);
    exit();
}

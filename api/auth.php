<?php
require_once __DIR__ . '/../config/db.php';

$input = json_decode(file_get_contents('php://input'), true);
$action = $_GET['action'] ?? ($input['action'] ?? '');

if ($action === 'register') {
    $fullName = trim($input['fullName'] ?? '');
    $email = strtolower(trim($input['email'] ?? ''));
    $password = $input['password'] ?? '';
    $role = $input['role'] ?? 'Construction Manager';
    
    if (!$fullName || !$email || !$password) {
        http_response_code(400);
        echo json_encode(['error' => 'Please fill in all required fields.']);
        exit();
    }
    
    $stmt = $pdo->prepare("SELECT id FROM users WHERE email = ?");
    $stmt->execute([$email]);
    if ($stmt->fetch()) {
        http_response_code(400);
        echo json_encode(['error' => 'An account with this email already exists.']);
        exit();
    }
    
    $hash = password_hash($password, PASSWORD_DEFAULT);
    $stmt = $pdo->prepare("INSERT INTO users (full_name, email, password_hash, role) VALUES (?, ?, ?, ?)");
    $stmt->execute([$fullName, $email, $hash, $role]);
    
    echo json_encode([
        'success' => true,
        'user' => [
            'id' => $pdo->lastInsertId(),
            'name' => $fullName,
            'email' => $email,
            'role' => $role
        ]
    ]);
    exit();
}

if ($action === 'login') {
    $email = strtolower(trim($input['email'] ?? ''));
    $password = $input['password'] ?? '';
    
    if (!$email || !$password) {
        http_response_code(400);
        echo json_encode(['error' => 'Email and password are required.']);
        exit();
    }
    
    // Check built-in demo accounts first if not in database
    $demoAccounts = [
        'manager@siteforge.com' => ['name' => 'Aarav Mehta', 'role' => 'Construction Manager', 'pass' => 'manager123'],
        'contractor@siteforge.com' => ['name' => 'Vikram Singh', 'role' => 'Contractor', 'pass' => 'contractor123']
    ];
    
    if (isset($demoAccounts[$email]) && $password === $demoAccounts[$email]['pass']) {
        echo json_encode([
            'success' => true,
            'user' => [
                'name' => $demoAccounts[$email]['name'],
                'email' => $email,
                'role' => $demoAccounts[$email]['role']
            ]
        ]);
        exit();
    }
    
    $stmt = $pdo->prepare("SELECT * FROM users WHERE email = ?");
    $stmt->execute([$email]);
    $user = $stmt->fetch();
    
    if ($user && password_verify($password, $user['password_hash'])) {
        echo json_encode([
            'success' => true,
            'user' => [
                'id' => $user['id'],
                'name' => $user['full_name'],
                'email' => $user['email'],
                'role' => $user['role']
            ]
        ]);
        exit();
    }
    
    http_response_code(401);
    echo json_encode(['error' => 'Invalid email or password.']);
    exit();
}

http_response_code(400);
echo json_encode(['error' => 'Invalid action.']);

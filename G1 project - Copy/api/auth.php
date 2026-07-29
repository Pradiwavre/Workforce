<?php
// G1 INTERNS WORKFORCE MANAGEMENT - AUTHENTICATION & USER REGISTRATION ENDPOINT
require_once __DIR__ . '/db.php';

$input = getJsonInput();
$action = $input['action'] ?? ($_GET['action'] ?? 'check');

try {
    if ($action === 'login') {
        $email = trim($input['email'] ?? '');
        $password = trim($input['password'] ?? '');

        if (empty($email) || empty($password)) {
            echo json_encode(['success' => false, 'message' => 'Please provide both email address and password.']);
            exit();
        }

        $stmt = $pdo->prepare("SELECT * FROM users WHERE LOWER(email) = LOWER(:email) LIMIT 1");
        $stmt->execute([':email' => $email]);
        $user = $stmt->fetch();

        if (!$user) {
            echo json_encode(['success' => false, 'message' => 'User account not found with this email address.']);
            exit();
        }

        // Direct password match (or default admin credentials)
        if ($user['password'] !== $password) {
            echo json_encode(['success' => false, 'message' => 'Invalid password. Please check your credentials.']);
            exit();
        }

        // Return user details
        echo json_encode([
            'success' => true,
            'message' => 'Login successful',
            'user' => [
                'id' => $user['user_id'],
                'fullName' => $user['full_name'],
                'email' => $user['email'],
                'role' => $user['role'],
                'department' => $user['department'],
                'companyName' => $user['company_name'],
                'phone' => $user['phone'],
                'profilePhoto' => $user['profile_photo']
            ]
        ]);
        exit();

    } elseif ($action === 'register') {
        $fullName = trim($input['fullName'] ?? '');
        $email = trim($input['email'] ?? '');
        $password = trim($input['password'] ?? '');
        $companyName = trim($input['companyName'] ?? 'G1 INTERNS');
        $role = trim($input['role'] ?? 'Administrator');

        if (empty($fullName) || empty($email) || empty($password)) {
            echo json_encode(['success' => false, 'message' => 'Full Name, Email, and Password are required.']);
            exit();
        }

        // Check if email already exists
        $stmtCheck = $pdo->prepare("SELECT COUNT(*) FROM users WHERE LOWER(email) = LOWER(:email)");
        $stmtCheck->execute([':email' => $email]);
        if ($stmtCheck->fetchColumn() > 0) {
            echo json_encode(['success' => false, 'message' => 'An account with this email address already exists.']);
            exit();
        }

        // Generate user ID
        $userId = 'USR-' . sprintf('%03d', rand(100, 999));

        $stmtIns = $pdo->prepare("INSERT INTO users (user_id, full_name, email, password, role, company_name) VALUES (:user_id, :full_name, :email, :password, :role, :company_name)");
        $stmtIns->execute([
            ':user_id' => $userId,
            ':full_name' => $fullName,
            ':email' => $email,
            ':password' => $password,
            ':role' => $role,
            ':company_name' => $companyName
        ]);

        echo json_encode([
            'success' => true,
            'message' => 'Account registered successfully.',
            'user' => [
                'id' => $userId,
                'fullName' => $fullName,
                'email' => $email,
                'role' => $role,
                'companyName' => $companyName
            ]
        ]);
        exit();

    } elseif ($action === 'check') {
        $stmt = $pdo->query("SELECT * FROM users ORDER BY created_at ASC LIMIT 1");
        $user = $stmt->fetch();
        echo json_encode([
            'success' => true,
            'user' => $user ? [
                'id' => $user['user_id'],
                'fullName' => $user['full_name'],
                'email' => $user['email'],
                'role' => $user['role'],
                'department' => $user['department'],
                'companyName' => $user['company_name'],
                'phone' => $user['phone'],
                'profilePhoto' => $user['profile_photo']
            ] : null
        ]);
        exit();
    } else {
        echo json_encode(['success' => false, 'message' => 'Invalid action requested.']);
    }
} catch (Exception $e) {
    http_response_code(500);
    echo json_encode(['success' => false, 'message' => 'Auth endpoint error: ' . $e->getMessage()]);
}

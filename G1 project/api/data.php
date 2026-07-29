<?php
require_once __DIR__ . '/db.php';

try {
    // Fetch Employees
    $stmtEmp = $pdo->query("SELECT * FROM employees ORDER BY created_at DESC");
    $employees = $stmtEmp->fetchAll();

    // Fetch Projects
    $stmtPrj = $pdo->query("SELECT * FROM projects ORDER BY created_at DESC");
    $projects = $stmtPrj->fetchAll();

    // Fetch Attendance Logs
    $stmtAtt = $pdo->query("SELECT * FROM attendance_logs ORDER BY date DESC, created_at DESC");
    $attendanceLogs = $stmtAtt->fetchAll();

    // Fetch System Logs
    $stmtSys = $pdo->query("SELECT * FROM system_logs ORDER BY timestamp DESC LIMIT 100");
    $systemLogs = $stmtSys->fetchAll();

    // Fetch Settings
    $stmtSet = $pdo->query("SELECT * FROM settings");
    $settingsRows = $stmtSet->fetchAll();
    $settings = [];
    foreach ($settingsRows as $row) {
        $settings[$row['setting_key']] = $row['setting_value'];
    }

    // Fetch User Profile
    $stmtUser = $pdo->query("SELECT * FROM users LIMIT 1");
    $user = $stmtUser->fetch();

    echo json_encode([
        'success' => true,
        'settings' => [
            'companyName' => $settings['company_name'] ?? 'G1 INTERNS',
            'currency' => $settings['currency'] ?? 'INR ₹',
            'currencySymbol' => $settings['currency_symbol'] ?? '₹',
            'theme' => $settings['theme'] ?? 'dark',
            'clockFormat' => $settings['clock_format'] ?? '24',
            'userProfile' => [
                'id' => $user['user_id'] ?? 'USR-001',
                'fullName' => $user['full_name'] ?? 'Administrator',
                'email' => $user['email'] ?? 'admin@g1interns.com',
                'phone' => $user['phone'] ?? '+91 98765 43210',
                'role' => $user['role'] ?? 'System Administrator',
                'department' => $user['department'] ?? 'Executive Operations',
                'profilePhoto' => $user['profile_photo'] ?? null
            ]
        ],
        'employees' => $employees,
        'projects' => $projects,
        'attendanceLogs' => $attendanceLogs,
        'systemLogs' => $systemLogs
    ]);
} catch (Exception $e) {
    http_response_code(500);
    echo json_encode([
        'success' => false,
        'message' => 'Error fetching database records: ' . $e->getMessage()
    ]);
}

<?php
// G1 INTERNS WORKFORCE MANAGEMENT - UNIFIED DATA FETCH ENDPOINT
require_once __DIR__ . '/db.php';

try {
    // 1. Fetch Employees
    $stmtEmp = $pdo->query("SELECT * FROM employees ORDER BY created_at DESC");
    $employees = $stmtEmp->fetchAll();
    foreach ($employees as &$emp) {
        $emp['avatarBg'] = $emp['avatar_bg'] ?? '#06b6d4';
        $emp['avatarUrl'] = $emp['avatar_url'] ?? null;
        $emp['hourlyRate'] = (float)($emp['hourly_rate'] ?? 500.00);
        $emp['joiningDate'] = $emp['joining_date'] ?? null;
        $emp['assignedProject'] = $emp['assigned_project'] ?? 'Unassigned';
    }

    // 2. Fetch Projects
    $stmtPrj = $pdo->query("SELECT * FROM projects ORDER BY created_at DESC");
    $projects = $stmtPrj->fetchAll();
    foreach ($projects as &$prj) {
        $prj['siteLocation'] = $prj['site_location'] ?? '';
        $prj['budget'] = (float)($prj['total_budget'] ?? 0);
        $prj['spent'] = (float)($prj['budget_spent'] ?? 0);
        $prj['leadEngineer'] = $prj['lead_engineer'] ?? 'Site Supervisor';
    }

    // 3. Fetch Attendance Logs
    $stmtAtt = $pdo->query("SELECT * FROM attendance_logs ORDER BY date DESC, created_at DESC");
    $attendanceLogs = $stmtAtt->fetchAll();
    foreach ($attendanceLogs as &$log) {
        $log['empId'] = $log['emp_id'];
        $log['empName'] = $log['emp_name'];
        $log['checkIn'] = $log['check_in'];
        $log['checkOut'] = $log['check_out'];
        $log['totalHours'] = (float)($log['total_hours'] ?? 8.00);
    }

    // 4. Fetch System Logs
    $stmtSys = $pdo->query("SELECT * FROM system_logs ORDER BY timestamp DESC LIMIT 200");
    $systemLogs = $stmtSys->fetchAll();
    foreach ($systemLogs as &$sys) {
        $sys['id'] = $sys['log_id'];
        $sys['user'] = $sys['user_name'] ?? 'Pradip Wavre';
        $sys['date'] = date('Y-m-d', strtotime($sys['timestamp']));
        $sys['time'] = date('H:i:s', strtotime($sys['timestamp']));
    }

    // 5. Fetch Settings
    $stmtSet = $pdo->query("SELECT * FROM settings");
    $settingsRows = $stmtSet->fetchAll();
    $settings = [];
    foreach ($settingsRows as $row) {
        $settings[$row['setting_key']] = $row['setting_value'];
    }

    // 6. Fetch User Profiles & Registered Accounts
    $stmtUsers = $pdo->query("SELECT * FROM users ORDER BY created_at ASC");
    $usersList = $stmtUsers->fetchAll();

    $registeredAccounts = [];
    $primaryUser = null;

    foreach ($usersList as $u) {
        $acc = [
            'fullName' => $u['full_name'],
            'email' => $u['email'],
            'password' => $u['password'],
            'role' => $u['role'],
            'companyName' => $u['company_name']
        ];
        $registeredAccounts[] = $acc;

        if (!$primaryUser) {
            $primaryUser = [
                'id' => $u['user_id'],
                'fullName' => $u['full_name'],
                'email' => $u['email'],
                'phone' => $u['phone'] ?? '+91 98765 43210',
                'role' => $u['role'] ?? 'System Administrator',
                'department' => $u['department'] ?? 'Executive Operations',
                'companyName' => $u['company_name'] ?? 'G1 INTERNS',
                'profilePhoto' => $u['profile_photo'] ?? null
            ];
        }
    }

    echo json_encode([
        'success' => true,
        'settings' => [
            'companyName' => $settings['company_name'] ?? 'G1 INTERNS',
            'currency' => $settings['currency'] ?? 'INR ₹',
            'currencySymbol' => $settings['currency_symbol'] ?? '₹',
            'theme' => $settings['theme'] ?? 'dark',
            'clockFormat' => $settings['clock_format'] ?? '24',
            'userProfile' => $primaryUser ?? [
                'id' => 'USR-001',
                'fullName' => 'Pradip Wavre',
                'email' => 'pradipwavre2008@gamil.com',
                'phone' => '+91 98765 43210',
                'role' => 'System Administrator',
                'department' => 'Executive Operations',
                'companyName' => 'G1 INTERNS'
            ]
        ],
        'registeredAccounts' => $registeredAccounts,
        'employees' => $employees,
        'projects' => $projects,
        'attendanceLogs' => $attendanceLogs,
        'systemLogs' => $systemLogs
    ]);
} catch (Exception $e) {
    http_response_code(500);
    echo json_encode([
        'success' => false,
        'message' => 'Error reading MySQL database records: ' . $e->getMessage()
    ]);
}

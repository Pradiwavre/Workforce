<?php
// G1 INTERNS WORKFORCE MANAGEMENT - SETTINGS & USER PROFILE API ENDPOINT
require_once __DIR__ . '/db.php';

$method = $_SERVER['REQUEST_METHOD'] ?? 'GET';
$input = getJsonInput();
$action = $input['action'] ?? ($_GET['action'] ?? null);

try {
    if ($method === 'GET') {
        $stmtSet = $pdo->query("SELECT * FROM settings");
        $settingsRows = $stmtSet->fetchAll();
        $settings = [];
        foreach ($settingsRows as $row) {
            $settings[$row['setting_key']] = $row['setting_value'];
        }

        $stmtUser = $pdo->query("SELECT * FROM users ORDER BY created_at ASC LIMIT 1");
        $user = $stmtUser->fetch();

        echo json_encode([
            'success' => true,
            'settings' => [
                'companyName' => $settings['company_name'] ?? 'G1 INTERNS',
                'currency' => $settings['currency'] ?? 'INR ₹',
                'currencySymbol' => $settings['currency_symbol'] ?? '₹',
                'theme' => $settings['theme'] ?? 'dark',
                'clockFormat' => $settings['clock_format'] ?? '24',
                'userProfile' => $user ? [
                    'id' => $user['user_id'],
                    'fullName' => $user['full_name'],
                    'email' => $user['email'],
                    'phone' => $user['phone'] ?? '+91 98765 43210',
                    'role' => $user['role'] ?? 'System Administrator',
                    'department' => $user['department'] ?? 'Executive Operations',
                    'companyName' => $user['company_name'] ?? 'G1 INTERNS',
                    'profilePhoto' => $user['profile_photo'] ?? null
                ] : null
            ]
        ]);
        exit();
    }

    if ($method === 'POST') {
        if ($action === 'update_profile' || isset($input['userProfile'])) {
            $profile = $input['userProfile'] ?? $input;
            $fullName = $profile['fullName'] ?? $profile['full_name'] ?? 'Pradip Wavre';
            $email = $profile['email'] ?? 'pradipwavre2008@gmail.com';
            $phone = $profile['phone'] ?? '+91 98765 43210';
            $role = $profile['role'] ?? 'System Administrator';
            $department = $profile['department'] ?? 'Executive Operations';
            $companyName = $profile['companyName'] ?? $profile['company_name'] ?? 'G1 INTERNS';
            $profilePhoto = $profile['profilePhoto'] ?? $profile['profile_photo'] ?? null;

            $stmtUser = $pdo->prepare("UPDATE users SET 
                full_name = :full_name, phone = :phone, role = :role, 
                department = :department, company_name = :company_name, profile_photo = :profile_photo 
                WHERE LOWER(email) = LOWER(:email)");
            $stmtUser->execute([
                ':full_name' => $fullName,
                ':phone' => $phone,
                ':role' => $role,
                ':department' => $department,
                ':company_name' => $companyName,
                ':profile_photo' => $profilePhoto,
                ':email' => $email
            ]);

            echo json_encode(['success' => true, 'message' => 'User profile updated in MySQL database.']);
            exit();
        }

        // Update company settings
        $companyName = $input['companyName'] ?? null;
        $currency = $input['currency'] ?? null;
        $theme = $input['theme'] ?? null;
        $clockFormat = $input['clockFormat'] ?? null;

        $stmtSet = $pdo->prepare("INSERT INTO settings (setting_key, setting_value) VALUES (:key, :val) ON DUPLICATE KEY UPDATE setting_value = VALUES(setting_value)");

        if ($companyName !== null) $stmtSet->execute([':key' => 'company_name', ':val' => $companyName]);
        if ($currency !== null) {
            $stmtSet->execute([':key' => 'currency', ':val' => $currency]);
            $sym = str_contains($currency, '$') ? '$' : (str_contains($currency, '€') ? '€' : (str_contains($currency, '£') ? '£' : (str_contains($currency, 'AED') ? 'AED ' : '₹')));
            $stmtSet->execute([':key' => 'currency_symbol', ':val' => $sym]);
        }
        if ($theme !== null) $stmtSet->execute([':key' => 'theme', ':val' => $theme]);
        if ($clockFormat !== null) $stmtSet->execute([':key' => 'clock_format', ':val' => $clockFormat]);

        echo json_encode(['success' => true, 'message' => 'Settings updated successfully.']);
        exit();
    }
} catch (Exception $e) {
    http_response_code(500);
    echo json_encode(['success' => false, 'message' => 'Settings API error: ' . $e->getMessage()]);
}

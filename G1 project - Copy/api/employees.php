<?php
// G1 INTERNS WORKFORCE MANAGEMENT - EMPLOYEES CRUD API ENDPOINT
require_once __DIR__ . '/db.php';

$method = $_SERVER['REQUEST_METHOD'] ?? 'GET';
$input = getJsonInput();
$action = $input['action'] ?? ($_GET['action'] ?? null);

try {
    if ($method === 'GET') {
        $stmt = $pdo->query("SELECT * FROM employees ORDER BY created_at DESC");
        $employees = $stmt->fetchAll();

        // Format avatar properties for frontend consistency
        foreach ($employees as &$emp) {
            $emp['avatarBg'] = $emp['avatar_bg'] ?? '#06b6d4';
            $emp['avatarUrl'] = $emp['avatar_url'] ?? null;
            $emp['hourlyRate'] = (float)($emp['hourly_rate'] ?? 500.00);
            $emp['joiningDate'] = $emp['joining_date'] ?? null;
            $emp['assignedProject'] = $emp['assigned_project'] ?? 'Unassigned';
        }

        echo json_encode(['success' => true, 'employees' => $employees]);
        exit();
    }

    if ($method === 'POST') {
        if ($action === 'delete' || isset($input['delete_id'])) {
            $id = $input['id'] ?? $input['delete_id'] ?? null;
            if (!$id) {
                echo json_encode(['success' => false, 'message' => 'Employee ID is required for deletion.']);
                exit();
            }

            $stmt = $pdo->prepare("DELETE FROM employees WHERE id = :id");
            $stmt->execute([':id' => $id]);

            echo json_encode(['success' => true, 'message' => 'Employee deleted successfully.']);
            exit();
        }

        if ($action === 'update' || (isset($input['id']) && !empty($input['is_update']))) {
            $id = $input['id'];
            $name = $input['name'] ?? '';
            $email = $input['email'] ?? '';
            $phone = $input['phone'] ?? '+91 98765 43210';
            $role = $input['role'] ?? 'Software Engineer';
            $department = $input['department'] ?? 'Engineering';
            $status = $input['status'] ?? 'Active';
            $hourlyRate = $input['hourlyRate'] ?? $input['hourly_rate'] ?? 500.00;
            $joiningDate = $input['joiningDate'] ?? $input['joining_date'] ?? date('Y-m-d');
            $assignedProject = $input['assignedProject'] ?? $input['assigned_project'] ?? 'Unassigned';
            $avatarBg = $input['avatarBg'] ?? $input['avatar_bg'] ?? '#06b6d4';
            $avatarUrl = $input['avatarUrl'] ?? $input['avatar_url'] ?? null;

            $stmt = $pdo->prepare("UPDATE employees SET 
                name = :name, email = :email, phone = :phone, role = :role, 
                department = :department, status = :status, hourly_rate = :hourly_rate, 
                joining_date = :joining_date, assigned_project = :assigned_project, 
                avatar_bg = :avatar_bg, avatar_url = :avatar_url 
                WHERE id = :id");

            $stmt->execute([
                ':name' => $name,
                ':email' => $email,
                ':phone' => $phone,
                ':role' => $role,
                ':department' => $department,
                ':status' => $status,
                ':hourly_rate' => $hourlyRate,
                ':joining_date' => $joiningDate,
                ':assigned_project' => $assignedProject,
                ':avatar_bg' => $avatarBg,
                ':avatar_url' => $avatarUrl,
                ':id' => $id
            ]);

            echo json_encode(['success' => true, 'message' => 'Employee updated successfully.']);
            exit();
        }

        // Add new employee
        $id = $input['id'] ?? null;
        if (empty($id)) {
            $countStmt = $pdo->query("SELECT COUNT(*) FROM employees");
            $nextNum = $countStmt->fetchColumn() + 1;
            $id = 'EMP-' . sprintf('%03d', $nextNum);
        }

        $name = $input['name'] ?? '';
        $email = $input['email'] ?? '';
        $phone = $input['phone'] ?? '+91 98765 43210';
        $role = $input['role'] ?? 'Software Engineer';
        $department = $input['department'] ?? 'Engineering';
        $status = $input['status'] ?? 'Active';
        $hourlyRate = $input['hourlyRate'] ?? $input['hourly_rate'] ?? 500.00;
        $joiningDate = $input['joiningDate'] ?? $input['joining_date'] ?? date('Y-m-d');
        $assignedProject = $input['assignedProject'] ?? $input['assigned_project'] ?? 'Unassigned';
        $avatarBg = $input['avatarBg'] ?? $input['avatar_bg'] ?? '#06b6d4';
        $avatarUrl = $input['avatarUrl'] ?? $input['avatar_url'] ?? null;

        $stmt = $pdo->prepare("INSERT INTO employees 
            (id, name, email, phone, role, department, status, hourly_rate, joining_date, assigned_project, avatar_bg, avatar_url) 
            VALUES (:id, :name, :email, :phone, :role, :department, :status, :hourly_rate, :joining_date, :assigned_project, :avatar_bg, :avatar_url)
            ON DUPLICATE KEY UPDATE 
            name = VALUES(name), email = VALUES(email), phone = VALUES(phone), role = VALUES(role),
            department = VALUES(department), status = VALUES(status), hourly_rate = VALUES(hourly_rate)");

        $stmt->execute([
            ':id' => $id,
            ':name' => $name,
            ':email' => $email,
            ':phone' => $phone,
            ':role' => $role,
            ':department' => $department,
            ':status' => $status,
            ':hourly_rate' => $hourlyRate,
            ':joining_date' => $joiningDate,
            ':assigned_project' => $assignedProject,
            ':avatar_bg' => $avatarBg,
            ':avatar_url' => $avatarUrl
        ]);

        echo json_encode([
            'success' => true,
            'message' => 'Employee saved successfully.',
            'id' => $id,
            'employee' => [
                'id' => $id,
                'name' => $name,
                'email' => $email,
                'phone' => $phone,
                'role' => $role,
                'department' => $department,
                'status' => $status,
                'hourlyRate' => (float)$hourlyRate,
                'joiningDate' => $joiningDate,
                'assignedProject' => $assignedProject,
                'avatarBg' => $avatarBg,
                'avatarUrl' => $avatarUrl
            ]
        ]);
        exit();
    }
} catch (Exception $e) {
    http_response_code(500);
    echo json_encode(['success' => false, 'message' => 'Employee API error: ' . $e->getMessage()]);
}

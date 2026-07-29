<?php
// G1 INTERNS WORKFORCE MANAGEMENT - ATTENDANCE LOGS CRUD API ENDPOINT
require_once __DIR__ . '/db.php';

$method = $_SERVER['REQUEST_METHOD'] ?? 'GET';
$input = getJsonInput();
$action = $input['action'] ?? ($_GET['action'] ?? null);

try {
    if ($method === 'GET') {
        $stmt = $pdo->query("SELECT * FROM attendance_logs ORDER BY date DESC, created_at DESC");
        $logs = $stmt->fetchAll();

        foreach ($logs as &$log) {
            $log['empId'] = $log['emp_id'];
            $log['empName'] = $log['emp_name'];
            $log['checkIn'] = $log['check_in'];
            $log['checkOut'] = $log['check_out'];
            $log['totalHours'] = (float)($log['total_hours'] ?? 8.00);
        }

        echo json_encode(['success' => true, 'attendanceLogs' => $logs]);
        exit();
    }

    if ($method === 'POST') {
        if ($action === 'delete' || isset($input['delete_id'])) {
            $id = $input['id'] ?? $input['delete_id'] ?? null;
            if (!$id) {
                echo json_encode(['success' => false, 'message' => 'Attendance Log ID is required for deletion.']);
                exit();
            }

            $stmt = $pdo->prepare("DELETE FROM attendance_logs WHERE id = :id");
            $stmt->execute([':id' => $id]);

            echo json_encode(['success' => true, 'message' => 'Attendance log deleted successfully.']);
            exit();
        }

        // Add or Update Attendance Log
        $id = $input['id'] ?? ('ATT-' . time());
        $empId = $input['empId'] ?? $input['emp_id'] ?? 'EMP-001';
        $empName = $input['empName'] ?? $input['emp_name'] ?? 'Pradip Wavre';
        $date = $input['date'] ?? date('Y-m-d');
        $checkIn = $input['checkIn'] ?? $input['check_in'] ?? '09:00 AM';
        $checkOut = $input['checkOut'] ?? $input['check_out'] ?? '05:00 PM';
        $totalHours = (float)($input['totalHours'] ?? $input['total_hours'] ?? 8.00);
        $status = $input['status'] ?? 'Unpaid';

        $stmt = $pdo->prepare("INSERT INTO attendance_logs 
            (id, emp_id, emp_name, date, check_in, check_out, total_hours, status) 
            VALUES (:id, :emp_id, :emp_name, :date, :check_in, :check_out, :total_hours, :status)
            ON DUPLICATE KEY UPDATE 
            emp_id = VALUES(emp_id), emp_name = VALUES(emp_name), date = VALUES(date), 
            check_in = VALUES(check_in), check_out = VALUES(check_out), 
            total_hours = VALUES(total_hours), status = VALUES(status)");

        $stmt->execute([
            ':id' => $id,
            ':emp_id' => $empId,
            ':emp_name' => $empName,
            ':date' => $date,
            ':check_in' => $checkIn,
            ':check_out' => $checkOut,
            ':total_hours' => $totalHours,
            ':status' => $status
        ]);

        echo json_encode([
            'success' => true,
            'message' => 'Attendance log saved successfully.',
            'id' => $id,
            'log' => [
                'id' => $id,
                'empId' => $empId,
                'empName' => $empName,
                'date' => $date,
                'checkIn' => $checkIn,
                'checkOut' => $checkOut,
                'totalHours' => $totalHours,
                'status' => $status
            ]
        ]);
        exit();
    }
} catch (Exception $e) {
    http_response_code(500);
    echo json_encode(['success' => false, 'message' => 'Attendance API error: ' . $e->getMessage()]);
}
